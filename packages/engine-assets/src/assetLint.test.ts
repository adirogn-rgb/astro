import { describe, expect, it } from "vitest";
import * as THREE from "three";
import {
  BUILDING_LUMINANCE_FLOOR,
  BUILDING_TYPES,
  CULTURE_MODIFIERS,
  DEFAULT_ERA_IDS,
  DEFAULT_STYLE_PACKS,
  DOOR_SIDES,
  HOUSE_TRIANGLE_BUDGET,
  STYLE_PACK_MEDIEVAL,
  buildBatchedBuildingsMesh,
  buildHouseGeometry,
  createBatchedBuildingMaterial,
  patchBuildingShader,
  validateStylePack,
  type BuildingPlacement,
  type BuildingType,
  type DetailTier,
  type HouseSpec,
} from "./index.js";

const SLOPES = [0, -0.5, -1.5, -3.5] as const;
const TIERS: readonly DetailTier[] = [0, 1, 2];
const FOOTPRINTS: Readonly<Record<BuildingType, readonly [number, number]>> = {
  house: [6, 5],
  hall: [9, 7],
  workshop: [8, 6],
  dockhouse: [7, 6],
};

interface LintResult {
  readonly problems: string[];
  readonly triangles: number;
  readonly minY: number;
  readonly minLum: number;
  readonly minVolume: number;
}

/** Full geometry lint of one built house. */
function lint(g: THREE.BufferGeometry, spec: HouseSpec): LintResult {
  const problems: string[] = [];
  const pos = g.getAttribute("position");
  const nor = g.getAttribute("normal");
  const col = g.getAttribute("color");
  const emi = g.getAttribute("aEmissive");
  const index = g.index;
  if (!pos || !nor || !col || !emi || !index) return { problems: ["missing attribute/index"], triangles: 0, minY: 0, minLum: 0, minVolume: 0 };
  const vc = pos.count;
  if (nor.count !== vc || col.count !== vc || emi.count !== vc) problems.push("attribute count mismatch");
  for (const [name, attr] of [["position", pos], ["normal", nor], ["color", col], ["aEmissive", emi]] as const) {
    const arr = attr.array as ArrayLike<number>;
    for (let i = 0; i < arr.length; i++) if (!Number.isFinite(arr[i]!)) { problems.push(name + " has NaN/Infinity"); break; }
  }
  if (index.count === 0 || index.count % 3 !== 0) problems.push("index count " + index.count);
  let minY = Infinity, minLum = Infinity;
  for (let i = 0; i < vc; i++) {
    minY = Math.min(minY, pos.getY(i));
    const l = Math.hypot(nor.getX(i), nor.getY(i), nor.getZ(i));
    if (Math.abs(l - 1) > 1e-3) { problems.push("non-unit normal"); break; }
    const lum = 0.2126 * col.getX(i) + 0.7152 * col.getY(i) + 0.0722 * col.getZ(i);
    minLum = Math.min(minLum, lum);
    const e = emi.getX(i);
    if (e < 0 || e > 1) { problems.push("aEmissive out of [0,1]"); break; }
  }
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), n = new THREE.Vector3(), vn = new THREE.Vector3();
  const center = new THREE.Vector3();
  g.computeBoundingBox();
  g.boundingBox!.getCenter(center);
  let volume = 0, badWinding = 0, badIndex = 0;
  for (let t = 0; t < index.count; t += 3) {
    const i0 = index.getX(t), i1 = index.getX(t + 1), i2 = index.getX(t + 2);
    if (i0 >= vc || i1 >= vc || i2 >= vc || i0 < 0 || i1 < 0 || i2 < 0) { badIndex++; continue; }
    a.fromBufferAttribute(pos, i0).sub(center);
    b.fromBufferAttribute(pos, i1).sub(center);
    c.fromBufferAttribute(pos, i2).sub(center);
    n.subVectors(b, a).cross(new THREE.Vector3().subVectors(c, a));
    const area2 = n.length();
    if (area2 < 1e-10) { badWinding++; continue; }
    n.divideScalar(area2);
    for (const i of [i0, i1, i2]) {
      vn.fromBufferAttribute(nor, i);
      if (n.dot(vn) < 0.9) { badWinding++; break; }
    }
    volume += a.dot(new THREE.Vector3().crossVectors(b, c)) / 6;
  }
  if (badIndex) problems.push(badIndex + " invalid indices");
  if (badWinding) problems.push(badWinding + " triangles with wrong winding / degenerate");
  if (!(volume > 0)) problems.push("signed volume " + volume.toFixed(3) + " (normals not outward)");
  if (minY > spec.minCornerY - spec.groundY) problems.push("plinth floats: minY " + minY.toFixed(3) + " > " + (spec.minCornerY - spec.groundY));
  if (minLum < BUILDING_LUMINANCE_FLOOR - 1e-6) problems.push("luminance " + minLum.toFixed(4) + " below floor");
  return { problems, triangles: index.count / 3, minY, minLum, minVolume: volume };
}

describe("style packs", () => {
  it("default packs + culture variants are valid and above the luminance floor", () => {
    for (const id of DEFAULT_ERA_IDS) expect(validateStylePack(DEFAULT_STYLE_PACKS[id])).toEqual([]);
    expect(Object.keys(DEFAULT_STYLE_PACKS).sort()).toEqual(["medieval", "modern", "stone"]);
  });

  it("culture modifiers change palette/pitch without mutating the base pack", () => {
    const base = STYLE_PACK_MEDIEVAL.roof.pitch;
    const spec: HouseSpec = { footprintWidth: 6, footprintDepth: 5, doorSide: "south", groundY: 0, minCornerY: 0, era: "medieval", seed: 3, detailTier: 1, buildingType: "house", culture: CULTURE_MODIFIERS["mediterranean"]! };
    const r = buildHouseGeometry(spec);
    expect(r.pack.roof.pitch).toBeLessThan(base);
    expect(STYLE_PACK_MEDIEVAL.roof.pitch).toBe(base);
    expect(r.stats.roofStyle).toBe("hip");
    expect(lint(r.geometry, spec).problems).toEqual([]);
  });
});

describe("asset-lint: era x type x slope x tier x doorSide matrix", () => {
  const summary: Record<string, { maxTris: number[]; minTris: number[]; minLum: number }> = {};
  for (const era of DEFAULT_ERA_IDS) {
    for (const type of BUILDING_TYPES) {
      it(era + " / " + type, () => {
        const [fw, fd] = FOOTPRINTS[type];
        const maxTris = [0, 0, 0], minTris = [Infinity, Infinity, Infinity];
        let minLum = Infinity;
        for (const slope of SLOPES) {
          for (const doorSide of DOOR_SIDES) {
            const tris: number[] = [];
            for (const tier of TIERS) {
              const spec: HouseSpec = { footprintWidth: fw, footprintDepth: fd, doorSide, groundY: 10, minCornerY: 10 + slope, era, seed: 1234, detailTier: tier, buildingType: type };
              const { geometry, stats } = buildHouseGeometry(spec);
              const r = lint(geometry, spec);
              expect(r.problems, era + "/" + type + "/slope " + slope + "/" + doorSide + "/tier " + tier).toEqual([]);
              expect(r.triangles).toBeLessThanOrEqual(HOUSE_TRIANGLE_BUDGET[tier]);
              expect(stats.triangles).toBe(r.triangles);
              // footprint respected: only entrance stairs down a slope / portico may reach past it (<= 2.5)
              const bb = geometry.boundingBox!;
              expect(bb.max.x - bb.min.x).toBeLessThan(fw + 2.5);
              expect(bb.max.z - bb.min.z).toBeLessThan(fd + 2.5);
              tris.push(r.triangles);
              maxTris[tier] = Math.max(maxTris[tier]!, r.triangles);
              minTris[tier] = Math.min(minTris[tier]!, r.triangles);
              minLum = Math.min(minLum, r.minLum);
              geometry.dispose();
            }
            expect(tris[0]!).toBeLessThan(tris[1]!);
            expect(tris[1]!).toBeLessThan(tris[2]!);
          }
        }
        summary[era + "/" + type] = { maxTris, minTris, minLum };
      });
    }
  }
  it("summary", () => {
    const rows = Object.entries(summary).map(([k, v]) => k.padEnd(20) + " tier0 " + v.minTris[0] + "-" + v.maxTris[0] + "  tier1 " + v.minTris[1] + "-" + v.maxTris[1] + "  tier2 " + v.minTris[2] + "-" + v.maxTris[2] + "  minLum " + v.minLum.toFixed(3));
    console.log("[asset-lint]\n" + rows.join("\n"));
    expect(rows.length).toBe(DEFAULT_ERA_IDS.length * BUILDING_TYPES.length);
  });

  it("windows carry aEmissive > 0 and architecture is 0", () => {
    const spec: HouseSpec = { footprintWidth: 6, footprintDepth: 5, doorSide: "north", groundY: 0, minCornerY: -1, era: "medieval", seed: 9, detailTier: 0, buildingType: "house" };
    const { geometry, stats } = buildHouseGeometry(spec);
    const e = geometry.getAttribute("aEmissive");
    let lit = 0, dark = 0;
    for (let i = 0; i < e.count; i++) (e.getX(i) > 0 ? lit++ : dark++);
    expect(stats.windows).toBeGreaterThan(0);
    expect(lit).toBeGreaterThanOrEqual(stats.windows * 4);
    expect(dark).toBeGreaterThan(lit);
  });

  it("is deterministic per seed and rejects invalid specs", () => {
    const spec: HouseSpec = { footprintWidth: 6, footprintDepth: 5, doorSide: "east", groundY: 0, minCornerY: -0.5, era: "stone", seed: 77, detailTier: 2, buildingType: "hall" };
    const a = buildHouseGeometry(spec).geometry.getAttribute("color").array;
    const b = buildHouseGeometry(spec).geometry.getAttribute("color").array;
    expect(Array.from(a)).toEqual(Array.from(b));
    expect(() => buildHouseGeometry({ ...spec, footprintWidth: Number.NaN })).toThrow(RangeError);
    expect(() => buildHouseGeometry({ ...spec, era: "mars-dome" })).toThrow();
  });
});

describe("chunk batching + PBR contract", () => {
  const placements: BuildingPlacement[] = [];
  let i = 0;
  for (let gx = 0; gx < 6; gx++) {
    for (let gz = 0; gz < 4; gz++) {
      const era = DEFAULT_ERA_IDS[i % 3]!;
      const type = BUILDING_TYPES[i % 4]!;
      placements.push({ id: i, x: gx * 14 + 3, z: gz * 14 + 3, rotationY: (i % 2) * 0.2, spec: { footprintWidth: 6, footprintDepth: 5, doorSide: DOOR_SIDES[i % 4]!, groundY: 2 + gx * 0.5, minCornerY: 1 + gx * 0.3, era, seed: i * 31, detailTier: 1, buildingType: type } });
      i++;
    }
  }

  it("merges each chunk into 1 mesh with one shared MeshStandardMaterial", () => {
    const batch = buildBatchedBuildingsMesh(placements, DEFAULT_STYLE_PACKS, { chunkSize: 32, detailTier: 0 });
    expect(batch.chunks.length).toBeGreaterThan(1);
    expect(batch.group.children.length).toBe(batch.chunks.length);
    let total = 0;
    for (const c of batch.chunks) {
      expect(c.mesh).toBeInstanceOf(THREE.Mesh);
      expect(c.mesh.material).toBe(batch.material);
      expect(c.mesh.geometry.groups.length).toBeLessThanOrEqual(2);
      expect(c.drawCalls).toBeGreaterThanOrEqual(1);
      expect(c.drawCalls).toBeLessThanOrEqual(2);
      expect(c.mesh.geometry.getAttribute("aEmissive")).toBeDefined();
      expect(c.mesh.geometry.getAttribute("color").itemSize).toBe(3);
      total += c.buildingCount;
    }
    expect(total).toBe(placements.length);
    let expectedTris = 0;
    for (const p of placements) expectedTris += buildHouseGeometry({ ...p.spec, detailTier: 0 }).stats.triangles;
    expect(batch.stats.triangles).toBe(expectedTris);
    expect(batch.stats.drawCalls).toBe(batch.chunks.length);
    // world placement: geometry is translated by groundY
    const anyChunk = batch.chunks[0]!;
    anyChunk.mesh.geometry.computeBoundingBox();
    expect(anyChunk.mesh.geometry.boundingBox!.max.y).toBeGreaterThan(2);
    batch.dispose();
  });

  it("material keeps type MeshStandardMaterial, vertexColors and uNightGlow", () => {
    const mat = createBatchedBuildingMaterial({ nightGlow: 0.25 });
    expect(mat).toBeInstanceOf(THREE.MeshStandardMaterial);
    expect(mat.type).toBe("MeshStandardMaterial");
    expect(mat.vertexColors).toBe(true);
    expect(mat.uniforms.uNightGlow.value).toBeCloseTo(0.25);
    mat.setNightGlow(1.7);
    expect(mat.uniforms.uNightGlow.value).toBe(1);
    const batch = buildBatchedBuildingsMesh(placements.slice(0, 4), DEFAULT_STYLE_PACKS, { material: mat, nightGlow: 0.6 });
    expect(batch.material).toBe(mat);
    batch.setNightGlow(0.4);
    expect(mat.nightGlow).toBeCloseTo(0.4);
    batch.dispose();
    const shader = {
      uniforms: {} as Record<string, THREE.IUniform>,
      vertexShader: THREE.ShaderLib.standard.vertexShader,
      fragmentShader: THREE.ShaderLib.standard.fragmentShader,
    };
    mat.onBeforeCompile(shader as unknown as THREE.WebGLProgramParametersWithUniforms);
    expect(shader.uniforms["uNightGlow"]).toBe(mat.uniforms.uNightGlow);
    expect(shader.vertexShader).toContain("attribute float aEmissive;");
    expect(shader.vertexShader).toContain("vAstroEmissive = aEmissive;");
    expect(shader.fragmentShader).toContain("uniform float uNightGlow;");
    expect(shader.fragmentShader).toContain("totalEmissiveRadiance += uGlowColor");
    expect(mat.customProgramCacheKey()).toBe("astro-building-v1");
    expect(() => patchBuildingShader({ vertexShader: "void main(){}", fragmentShader: "void main(){}" })).toThrow();
    mat.dispose();
  });
});
