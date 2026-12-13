import { describe, expect, it } from "vitest";
import * as THREE from "three";
import { BiomeId } from "@astro/engine-world";
import {
  DEFAULT_EARTH_PALETTE,
  MATERIALS_IMPLEMENTED,
  TERRAIN_LAYER_COUNT,
  bakeNoiseTile,
  bakeTerrainLayers,
  createFoliageMaterial,
  createProceduralTextures,
  createTerrainBiomeAttributes,
  createTerrainMaterial,
  createWaterMaterial,
  palettes,
  srgbHexToLinear,
  stripGlslComments,
  tileableFbm,
  updateFoliageTime,
  updateTerrainAtmosphere,
  updateWaterTime,
  validatePalette,
  type ProceduralTextureSet,
  SUMMER_SEASON_UNIFORMS,
  SEASON_GLSL_COMMON,
  applySeasonToAll,
  clampSeasonUniforms,
  isSeasonAware,
} from "./index.js";
import * as T from "./terrainMaterial.js";
import * as Wm from "./waterMaterial.js";
import * as F from "./foliageMaterial.js";

const textures: ProceduralTextureSet = createProceduralTextures({ layerSize: 64, noiseSize: 128 });

function fakeShader(): THREE.WebGLProgramParametersWithUniforms {
  const lib = THREE.ShaderLib["standard"];
  if (!lib) throw new Error("ShaderLib.standard missing");
  return {
    vertexShader: lib.vertexShader,
    fragmentShader: lib.fragmentShader,
    uniforms: THREE.UniformsUtils.clone(lib.uniforms),
  } as unknown as THREE.WebGLProgramParametersWithUniforms;
}

function countSin(src: string): number {
  return (stripGlslComments(src).match(/\bsin\s*\(/g) ?? []).length;
}

describe("DEFAULT_EARTH_PALETTE", () => {
  it("is valid linear PBR data", () => {
    expect(validatePalette(DEFAULT_EARTH_PALETTE)).toEqual([]);
    expect(MATERIALS_IMPLEMENTED).toBe(true);
    expect(palettes.get(DEFAULT_EARTH_PALETTE.id)).toBe(DEFAULT_EARTH_PALETTE);
  });

  it("covers every Earth biome with distinct tones", () => {
    for (let id = BiomeId.DeepOcean; id <= BiomeId.Farmland; id++) {
      expect(DEFAULT_EARTH_PALETTE.biomes[id], "biome " + id).toBeDefined();
    }
    const grass = DEFAULT_EARTH_PALETTE.biomes[BiomeId.Grassland]!.ground.albedo;
    const sand = DEFAULT_EARTH_PALETTE.biomes[BiomeId.Beach]!.ground.albedo;
    expect(grass[1]).toBeGreaterThan(grass[0]);
    expect(sand[0]).toBeGreaterThan(sand[2]);
    const w = DEFAULT_EARTH_PALETTE.water;
    const diff = Math.abs(w.shallow[0] - w.deep[0]) + Math.abs(w.shallow[1] - w.deep[1]) + Math.abs(w.shallow[2] - w.deep[2]);
    expect(diff).toBeGreaterThan(0.3);
    expect(w.shallow[1]).toBeGreaterThan(w.deep[1]);
    expect(w.absorption[0]).toBeGreaterThan(w.absorption[2]);
  });

  it("converts sRGB to linear correctly", () => {
    expect(srgbHexToLinear("#ffffff")).toEqual([1, 1, 1]);
    expect(srgbHexToLinear("#000000")).toEqual([0, 0, 0]);
    expect(srgbHexToLinear("#808080")[0]).toBeCloseTo(0.2158, 3);
  });
});

describe("procedural textures", () => {
  it("bakes 5 deterministic layers with unit normals", () => {
    const a = bakeTerrainLayers({ size: 32, seed: 3 });
    const b = bakeTerrainLayers({ size: 32, seed: 3 });
    expect(a.layers).toBe(TERRAIN_LAYER_COUNT);
    expect(a.albedo.length).toBe(32 * 32 * 4 * 5);
    expect(a.roughness.length).toBe(32 * 32 * 5);
    expect(a.albedo).toEqual(b.albedo);
    const px = 32 * 32;
    for (let layer = 0; layer < 5; layer++) {
      const slice = a.albedo.subarray(layer * px * 4, (layer + 1) * px * 4);
      let min = 255, max = 0;
      for (let i = 0; i < px; i++) {
        const v = slice[i * 4 + 1]!;
        min = Math.min(min, v);
        max = Math.max(max, v);
      }
      expect(max - min, "layer " + layer + " not constant").toBeGreaterThan(4);
    }
    for (let i = 0; i < px * 5; i++) {
      const x = a.normal[i * 4]! / 127.5 - 1;
      const y = a.normal[i * 4 + 1]! / 127.5 - 1;
      const z = a.normal[i * 4 + 2]! / 127.5 - 1;
      expect(Math.abs(Math.hypot(x, y, z) - 1)).toBeLessThan(0.03);
      expect(z).toBeGreaterThan(0.5);
    }
  });

  it("creates mipmapped, repeating texture arrays", () => {
    expect(textures.albedoArray).toBeInstanceOf(THREE.DataArrayTexture);
    expect(textures.albedoArray.image.width).toBe(64);
    expect(textures.albedoArray.image.depth).toBe(5);
    for (const t of [textures.albedoArray, textures.normalArray, textures.roughnessArray, textures.noise]) {
      expect(t.generateMipmaps).toBe(true);
      expect(t.minFilter).toBe(THREE.LinearMipmapLinearFilter);
      expect(t.magFilter).toBe(THREE.LinearFilter);
      expect(t.wrapS).toBe(THREE.RepeatWrapping);
      expect(t.wrapT).toBe(THREE.RepeatWrapping);
      expect(t.anisotropy).toBe(4);
    }
    expect(textures.albedoArray.colorSpace).toBe(THREE.LinearSRGBColorSpace);
    expect(textures.normalArray.colorSpace).toBe(THREE.NoColorSpace);
    expect(textures.roughnessArray.format).toBe(THREE.RedFormat);
    const set = createProceduralTextures({ layerSize: 16, anisotropy: 8 });
    expect(set.noise.anisotropy).toBe(8);
    set.dispose();
    expect(set.disposed).toBe(true);
  });

  it("bakes a seamless 128x128 noise tile", () => {
    expect(textures.noise.image.width).toBe(128);
    expect(textures.noise.image.height).toBe(128);
    const data = bakeNoiseTile();
    expect(data.length).toBe(128 * 128 * 4);
    // Wrap continuity: the jump across the tile edge is no bigger than inside.
    let edge = 0, inner = 0;
    for (let y = 0; y < 128; y++) {
      const row = y * 128 * 4;
      edge = Math.max(edge, Math.abs(data[row + 127 * 4]! - data[row]!));
      inner = Math.max(inner, Math.abs(data[row + 64 * 4]! - data[row + 63 * 4]!));
    }
    expect(edge).toBeLessThanOrEqual(Math.max(inner, 1) * 1.5 + 2);
    // Underlying fBm is exactly periodic.
    for (const [u, v] of [[0.13, 0.7], [0.5, 0.01], [0.99, 0.42]] as const) {
      expect(tileableFbm(u + 1, v, 4, 5, 9)).toBeCloseTo(tileableFbm(u, v, 4, 5, 9), 9);
      expect(tileableFbm(u, v - 1, 4, 5, 9)).toBeCloseTo(tileableFbm(u, v, 4, 5, 9), 9);
    }
  });
});

describe("materials", () => {
  it("terrain material patches the standard shader without sin-hash", () => {
    const m = createTerrainMaterial(DEFAULT_EARTH_PALETTE, { textures, waterLevel: 2 });
    expect(m).toBeInstanceOf(THREE.MeshStandardMaterial);
    const s = fakeShader();
    const sinBefore = countSin(s.vertexShader) + countSin(s.fragmentShader);
    m.onBeforeCompile(s);
    expect(s.uniforms["uAlbedoArray"]?.value).toBe(textures.albedoArray);
    expect(s.uniforms["uWaterLevel"]?.value).toBe(2);
    expect(s.fragmentShader).toContain("astroShore");
    expect(s.fragmentShader).not.toContain("#include <map_fragment>");
    expect(s.vertexShader).toContain("aWaterDepth");
    expect(s.vertexShader).toContain("aBiome");
    expect(m.defines?.["ASTRO_BIOME_ID"]).toBe("");
    const lut = m.biomeLut.image.data as Float32Array;
    // ShallowWater (id 2) maps to the sand layer, Grassland (id 4) to grass.
    expect(Array.from(lut.slice((2 * 64 + 2) * 4, (2 * 64 + 2) * 4 + 4))).toEqual([0, 0, 1, 0]);
    expect(Array.from(lut.slice((2 * 64 + 4) * 4, (2 * 64 + 4) * 4 + 4))).toEqual([1, 0, 0, 0]);
    expect(createTerrainMaterial(DEFAULT_EARTH_PALETTE, { textures, biomeSource: "attributes" }).customProgramCacheKey()).not.toBe(m.customProgramCacheKey());
    expect(countSin(s.vertexShader) + countSin(s.fragmentShader)).toBe(sinBefore);
    for (const g of [T.TERRAIN_FRAGMENT_PARS, T.TERRAIN_FRAGMENT_MAP, T.TERRAIN_VERTEX_MAIN]) expect(countSin(g)).toBe(0);
    updateTerrainAtmosphere(m, { surfaceWetness: 0.5, snowCover: 2 });
    expect(m.astroUniforms.uSnowCover.value).toBe(1);
    expect(m.customProgramCacheKey()).toContain("astro-terrain");
    let disposed = false;
    m.addEventListener("dispose", () => (disposed = true));
    m.dispose();
    expect(disposed).toBe(true);
  });

  it("builds biome attributes; water biomes never map to grass", () => {
    const attrs = createTerrainBiomeAttributes(DEFAULT_EARTH_PALETTE, [BiomeId.Grassland, BiomeId.ShallowWater, BiomeId.Mountain, BiomeId.Snow]);
    expect(attrs.aLayers.itemSize).toBe(4);
    expect(Array.from(attrs.aLayers.array.slice(0, 4))).toEqual([1, 0, 0, 0]);
    expect(Array.from(attrs.aLayers.array.slice(4, 8))).toEqual([0, 0, 1, 0]);
    expect(Array.from(attrs.aLayers.array.slice(8, 12))).toEqual([0, 0, 0, 0]);
    expect(Array.from(attrs.aLayers.array.slice(12, 16))).toEqual([0, 0, 0, 1]);
  });

  it("water material: Beer-Lambert, foam, filtered waves, time update", () => {
    const m = createWaterMaterial(DEFAULT_EARTH_PALETTE, { textures });
    expect(m.transparent).toBe(true);
    const s = fakeShader();
    m.onBeforeCompile(s);
    expect(s.fragmentShader).toContain("exp( -uAbsorption * astroDepth )");
    expect(s.fragmentShader).toContain("fwidth");
    expect(s.fragmentShader).toContain("astroSoftClamp");
    for (const g of [Wm.WATER_FRAGMENT_PARS, Wm.WATER_FRAGMENT_MAP, Wm.WATER_VERTEX_MAIN]) expect(countSin(g)).toBe(0);
    updateWaterTime(m, 12.5);
    expect(s.uniforms["uTime"]?.value).toBe(12.5);
    updateWaterTime(m, Number.NaN);
    expect(m.astroUniforms.uTime.value).toBe(12.5);
    m.dispose();
  });

  it("foliage material supports instancing and wind", () => {
    const m = createFoliageMaterial(DEFAULT_EARTH_PALETTE, { textures, variant: "conifer" });
    const s = fakeShader();
    m.onBeforeCompile(s);
    expect(s.vertexShader).toContain("instanceMatrix * astroBase4");
    expect(m.defines?.["ASTRO_FOLIAGE_WIND"]).toBe("");
    for (const g of [F.FOLIAGE_VERTEX_MAIN, F.FOLIAGE_FRAGMENT_COLOR]) expect(countSin(g)).toBe(0);
    updateFoliageTime(m, 3, { x: 0, z: 2, speed: 5 });
    expect(m.astroUniforms.uWindDir.value.y).toBeCloseTo(1);
    const trunk = createFoliageMaterial(DEFAULT_EARTH_PALETTE, { textures, part: "trunk" });
    expect(trunk.defines?.["ASTRO_FOLIAGE_WIND"]).toBeUndefined();
    const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(), m, 4);
    mesh.setColorAt(0, new THREE.Color(1, 0, 0));
    expect(mesh.instanceColor).not.toBeNull();
    m.dispose();
    trunk.dispose();
  });
  it("keeps Three.js built-in material.type so r187 compiles the standard PBR shader (regression)", () => {
    const mats = [
      createTerrainMaterial(DEFAULT_EARTH_PALETTE, { textures }),
      createWaterMaterial(DEFAULT_EARTH_PALETTE, { textures }),
      createFoliageMaterial(DEFAULT_EARTH_PALETTE, { textures }),
    ];
    const names = ["AstroTerrainMaterial", "AstroWaterMaterial", "AstroFoliageMaterial"];
    mats.forEach((m, i) => {
      expect(m.type).toBe("MeshStandardMaterial");
      expect(m.name).toBe(names[i]);
    });
    const keys = mats.map((m) => m.customProgramCacheKey());
    expect(new Set(keys).size).toBe(keys.length);
    for (const k of keys) expect(k).toMatch(/^astro-/);
    // Custom keys must differ from a plain MeshStandardMaterial key.
    const plain = new THREE.MeshStandardMaterial().customProgramCacheKey();
    for (const k of keys) expect(k).not.toBe(plain);
    mats.forEach((m) => m.dispose());
  });
});

describe("materials: seasons", () => {
  const mats = () => [
    createTerrainMaterial(DEFAULT_EARTH_PALETTE, { textures }),
    createFoliageMaterial(DEFAULT_EARTH_PALETTE, { textures }),
    createWaterMaterial(DEFAULT_EARTH_PALETTE, { textures }),
  ] as const;

  it("default season uniforms are 0,0,0 (summer look) and are passed to the program", () => {
    for (const m of mats()) {
      expect(m.getSeasonUniforms()).toEqual(SUMMER_SEASON_UNIFORMS);
      const s = fakeShader();
      m.onBeforeCompile(s);
      expect(s.uniforms["uSeasonSnow"]).toBe(m.astroUniforms.uSeasonSnow);
      expect(s.uniforms["uAutumnWarmth"]).toBe(m.astroUniforms.uAutumnWarmth);
      expect(s.uniforms["uSpringTint"]).toBe(m.astroUniforms.uSpringTint);
      expect(s.fragmentShader).toContain("uniform float uSeasonSnow;");
      m.dispose();
    }
  });

  it("setSeasonUniforms clamps and updates live (same uniform objects, no recompile key change)", () => {
    for (const m of mats()) {
      const key = m.customProgramCacheKey();
      const s = fakeShader();
      m.onBeforeCompile(s);
      const version = m.version;
      m.setSeasonUniforms({ snowCoverage: 2, autumnWarmth: -1, springTint: 0.4 });
      expect(m.getSeasonUniforms()).toEqual({ snowCoverage: 1, autumnWarmth: 0, springTint: 0.4 });
      expect(s.uniforms["uSeasonSnow"]!.value).toBe(1); // live: program sees the same object
      m.setSeasonUniforms({ autumnWarmth: Number.NaN });
      expect(m.astroUniforms.uAutumnWarmth.value).toBe(0);
      expect(m.astroUniforms.uSeasonSnow.value).toBe(1); // untouched field kept
      expect(m.customProgramCacheKey()).toBe(key);
      expect(m.version).toBe(version);
      m.dispose();
    }
  });

  it("terrain shader: snow line creeps down, autumn hues vary by position, cliffs stay rock, no sin-hash", () => {
    const m = createTerrainMaterial(DEFAULT_EARTH_PALETTE, { textures });
    const s = fakeShader();
    m.onBeforeCompile(s);
    expect(s.fragmentShader).toContain("astroSeasonLine");
    expect(s.fragmentShader).toContain("astroAutumnHue( astroVar )");
    expect(s.fragmentShader).toContain("astroSnowTint");
    for (const g of [T.TERRAIN_SEASON_PARS, T.TERRAIN_FRAGMENT_MAP, SEASON_GLSL_COMMON]) expect(countSin(g)).toBe(0);
    m.dispose();
  });

  it("foliage shader: per-tree autumn hues for broadleaf, conifers via aTreeKind, snow on crowns", () => {
    const leaf = createFoliageMaterial(DEFAULT_EARTH_PALETTE, { textures });
    const trunk = createFoliageMaterial(DEFAULT_EARTH_PALETTE, { textures, part: "trunk" });
    expect(leaf.defines?.["ASTRO_FOLIAGE_LEAF"]).toBe("");
    expect(trunk.defines?.["ASTRO_FOLIAGE_LEAF"]).toBeUndefined();
    expect(leaf.customProgramCacheKey()).not.toBe(trunk.customProgramCacheKey());
    const s = fakeShader();
    leaf.onBeforeCompile(s);
    expect(s.vertexShader).toContain("attribute float aTreeKind;");
    expect(s.fragmentShader).toContain("astroAutumnHue( astroVar )");
    expect(s.fragmentShader).toContain("astroSnowAmt");
    expect(countSin(F.FOLIAGE_FRAGMENT_SEASON)).toBe(0);
    leaf.dispose();
    trunk.dispose();
  });

  it("water shader: winter blue + calmer cold foam from uSeasonSnow", () => {
    const m = createWaterMaterial(DEFAULT_EARTH_PALETTE, { textures });
    const s = fakeShader();
    m.onBeforeCompile(s);
    expect(s.fragmentShader).toContain("astroWinter");
    expect(s.fragmentShader).toContain("astroFoamCol");
    m.setSeasonUniforms({ snowCoverage: 0.75 });
    expect(m.astroUniforms.uSeasonSnow.value).toBe(0.75);
    expect(countSin(Wm.WATER_FRAGMENT_MAP)).toBe(0);
    m.dispose();
  });

  it("applySeasonToAll feeds season-aware materials and skips plain ones", () => {
    const t = createTerrainMaterial(DEFAULT_EARTH_PALETTE, { textures });
    const w = createWaterMaterial(DEFAULT_EARTH_PALETTE, { textures });
    const plain = new THREE.MeshStandardMaterial();
    applySeasonToAll([t, [w, plain], null], { snowCoverage: 0.6, autumnWarmth: 0.2, springTint: 0 });
    expect(t.astroUniforms.uSeasonSnow.value).toBe(0.6);
    expect(w.astroUniforms.uAutumnWarmth.value).toBe(0.2);
    expect(isSeasonAware(plain)).toBe(false);
    expect(clampSeasonUniforms({ snowCoverage: 5 })).toEqual({ snowCoverage: 1, autumnWarmth: 0, springTint: 0 });
    t.dispose();
    w.dispose();
  });

  it("never overrides material.type on MeshStandardMaterial subclasses (r187 regression)", () => {
    const all = [
      createTerrainMaterial(DEFAULT_EARTH_PALETTE, { textures }),
      createTerrainMaterial(DEFAULT_EARTH_PALETTE, { textures, biomeSource: "procedural" }),
      createWaterMaterial(DEFAULT_EARTH_PALETTE, { textures }),
      createFoliageMaterial(DEFAULT_EARTH_PALETTE, { textures }),
      createFoliageMaterial(DEFAULT_EARTH_PALETTE, { textures, part: "trunk" }),
    ];
    for (const m of all) {
      m.setSeasonUniforms({ snowCoverage: 1, autumnWarmth: 1, springTint: 1 });
      expect(m).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(m.type).toBe("MeshStandardMaterial");
      expect(Object.prototype.hasOwnProperty.call(m, "type") ? m.type : "MeshStandardMaterial").toBe("MeshStandardMaterial");
      expect(m.clone().type).toBe("MeshStandardMaterial");
      m.dispose();
    }
  });
});
