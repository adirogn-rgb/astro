/**
 * Chunk batching of procedural buildings: one merged mesh (1 draw call) per
 * spatial chunk with a single shared linear-PBR MeshStandardMaterial that adds
 * warm window glow (aEmissive attribute x uNightGlow uniform) via onBeforeCompile.
 * Owner: Astro 3D & Modeller.
 */
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { materials, type LinearRgb } from "@astro/engine-render";
import { DEFAULT_STYLE_PACKS, type EraStylePack } from "./stylePacks.js";
import { buildHouseGeometry, type DetailTier, type HouseSpec } from "./houseBuilder.js";

export interface BuildingPlacement {
  readonly id?: string | number;
  /** World position of the footprint centre (y comes from spec.groundY). */
  readonly x: number;
  readonly z: number;
  /** Extra yaw on top of the doorSide orientation. Default 0. */
  readonly rotationY?: number;
  readonly spec: HouseSpec;
}

export interface BatchedBuildingMaterialOptions {
  readonly roughness?: number;
  readonly metalness?: number;
  /** Initial night glow in [0, 1]. Default 0. */
  readonly nightGlow?: number;
  /** Linear glow colour. Default: engine palette window emissive. */
  readonly glowColor?: LinearRgb;
  readonly glowIntensity?: number;
  readonly flatShading?: boolean;
}

export interface BuildingUniforms {
  readonly uNightGlow: THREE.IUniform<number>;
  readonly uGlowColor: THREE.IUniform<THREE.Color>;
  readonly uGlowIntensity: THREE.IUniform<number>;
}

export const BUILDING_VERTEX_PARS = /* glsl */ `
attribute float aEmissive;
varying float vAstroEmissive;
`;
export const BUILDING_VERTEX_MAIN = /* glsl */ `
vAstroEmissive = aEmissive;
`;
export const BUILDING_FRAGMENT_PARS = /* glsl */ `
uniform float uNightGlow;
uniform vec3 uGlowColor;
uniform float uGlowIntensity;
varying float vAstroEmissive;
`;
export const BUILDING_FRAGMENT_EMISSIVE = /* glsl */ `
totalEmissiveRadiance += uGlowColor * ( uGlowIntensity * uNightGlow * vAstroEmissive );
`;

/** Patch Three.js standard shader sources in place (exported for tests / custom materials). */
export function patchBuildingShader(shader: { vertexShader: string; fragmentShader: string }): void {
  let vs = shader.vertexShader;
  vs = materials.injectChunk(vs, "common", BUILDING_VERTEX_PARS, "after", "building vertex");
  vs = materials.injectChunk(vs, "begin_vertex", BUILDING_VERTEX_MAIN, "after", "building vertex");
  let fs = shader.fragmentShader;
  fs = materials.injectChunk(fs, "common", BUILDING_FRAGMENT_PARS, "after", "building fragment");
  fs = materials.injectChunk(fs, "emissivemap_fragment", BUILDING_FRAGMENT_EMISSIVE, "after", "building fragment");
  shader.vertexShader = vs;
  shader.fragmentShader = fs;
}

const clamp01 = (x: number): number => (x < 0 ? 0 : x > 1 ? 1 : x);

/**
 * Shared building material. Keeps Three.js' built-in type "MeshStandardMaterial"
 * (r187 resolves the built-in shader by material.type), vertexColors = true.
 */
export class BatchedBuildingMaterial extends THREE.MeshStandardMaterial {
  readonly isBatchedBuildingMaterial = true;
  readonly uniforms: BuildingUniforms;

  constructor(options: BatchedBuildingMaterialOptions = {}) {
    super({
      vertexColors: true,
      roughness: options.roughness ?? 0.8,
      metalness: options.metalness ?? 0,
      flatShading: options.flatShading ?? false,
    });
    const glow = options.glowColor ?? materials.DEFAULT_EARTH_PALETTE.buildings["window"]?.emissive ?? materials.srgbHexToLinear("#ffc477");
    this.uniforms = {
      uNightGlow: { value: clamp01(options.nightGlow ?? 0) },
      uGlowColor: { value: materials.linearColor(glow) },
      uGlowIntensity: { value: options.glowIntensity ?? materials.DEFAULT_EARTH_PALETTE.buildings["window"]?.emissiveIntensity ?? 2.2 },
    };
    this.name = "AstroBatchedBuildingMaterial";
  }

  /** Window glow in [0, 1] (0 = day, 1 = full night). */
  setNightGlow(v: number): void {
    this.uniforms.uNightGlow.value = clamp01(v);
  }

  get nightGlow(): number {
    return this.uniforms.uNightGlow.value;
  }

  override onBeforeCompile(shader: THREE.WebGLProgramParametersWithUniforms): void {
    Object.assign(shader.uniforms, this.uniforms);
    patchBuildingShader(shader);
  }

  override customProgramCacheKey(): string {
    return "astro-building-v1";
  }
}

export function createBatchedBuildingMaterial(options: BatchedBuildingMaterialOptions = {}): BatchedBuildingMaterial {
  return new BatchedBuildingMaterial(options);
}

export interface ChunkBatchOptions {
  /** Chunk edge length in world units. Default 64. */
  readonly chunkSize?: number;
  /** Override every placement's detail tier. */
  readonly detailTier?: DetailTier;
  readonly castShadow?: boolean;
  readonly receiveShadow?: boolean;
  /** Shared material (not disposed by the batch). */
  readonly material?: BatchedBuildingMaterial;
  readonly nightGlow?: number;
}

export interface BuildingChunk {
  readonly key: string;
  readonly cx: number;
  readonly cz: number;
  readonly mesh: THREE.Mesh<THREE.BufferGeometry, BatchedBuildingMaterial>;
  readonly buildingCount: number;
  readonly triangles: number;
  /** Draw calls this chunk issues (1). */
  readonly drawCalls: number;
}

export interface BatchedBuildingsStats {
  readonly buildings: number;
  readonly chunks: number;
  readonly drawCalls: number;
  readonly triangles: number;
  readonly vertices: number;
}

export interface BatchedBuildings {
  readonly group: THREE.Group;
  readonly chunks: readonly BuildingChunk[];
  readonly material: BatchedBuildingMaterial;
  readonly stats: BatchedBuildingsStats;
  setNightGlow(v: number): void;
  dispose(): void;
}

/**
 * Build all placements, group them into chunkSize x chunkSize chunks and merge
 * each chunk into one mesh (1 draw call per chunk, one shared material).
 */
export function buildBatchedBuildingsMesh(
  placements: readonly BuildingPlacement[],
  stylePacks: Readonly<Record<string, EraStylePack>> = DEFAULT_STYLE_PACKS,
  options: ChunkBatchOptions = {},
): BatchedBuildings {
  const chunkSize = options.chunkSize ?? 64;
  if (!(chunkSize > 0)) throw new RangeError("buildBatchedBuildingsMesh: chunkSize must be > 0");
  const ownMaterial = !options.material;
  const material = options.material ?? createBatchedBuildingMaterial({ nightGlow: options.nightGlow ?? 0 });
  if (options.nightGlow !== undefined) material.setNightGlow(options.nightGlow);

  const buckets = new Map<string, { cx: number; cz: number; items: BuildingPlacement[] }>();
  for (const p of placements) {
    if (!Number.isFinite(p.x) || !Number.isFinite(p.z)) throw new RangeError("buildBatchedBuildingsMesh: placement position must be finite");
    const cx = Math.floor(p.x / chunkSize), cz = Math.floor(p.z / chunkSize);
    const key = cx + "," + cz;
    let b = buckets.get(key);
    if (!b) buckets.set(key, (b = { cx, cz, items: [] }));
    b.items.push(p);
  }

  const group = new THREE.Group();
  group.name = "AstroBuildings";
  const chunks: BuildingChunk[] = [];
  let triangles = 0, vertices = 0;
  const m = new THREE.Matrix4();
  for (const [key, b] of [...buckets.entries()].sort((p, q) => (p[0] < q[0] ? -1 : 1))) {
    const ox = (b.cx + 0.5) * chunkSize, oz = (b.cz + 0.5) * chunkSize;
    const parts: THREE.BufferGeometry[] = [];
    for (const p of b.items) {
      const spec: HouseSpec = options.detailTier === undefined ? p.spec : { ...p.spec, detailTier: options.detailTier };
      const { geometry } = buildHouseGeometry(spec, stylePacks);
      m.makeRotationY(p.rotationY ?? 0).setPosition(p.x - ox, p.spec.groundY, p.z - oz);
      geometry.applyMatrix4(m);
      parts.push(geometry);
    }
    const merged = mergeGeometries(parts, false);
    for (const g of parts) g.dispose();
    if (!merged) throw new Error("buildBatchedBuildingsMesh: mergeGeometries failed for chunk " + key);
    merged.computeBoundingBox();
    merged.computeBoundingSphere();
    const mesh = new THREE.Mesh(merged, material);
    mesh.name = "AstroBuildingsChunk_" + key;
    mesh.position.set(ox, 0, oz);
    mesh.castShadow = options.castShadow ?? true;
    mesh.receiveShadow = options.receiveShadow ?? true;
    mesh.matrixAutoUpdate = false;
    mesh.updateMatrix();
    group.add(mesh);
    const tris = merged.index ? merged.index.count / 3 : merged.getAttribute("position").count / 3;
    triangles += tris;
    vertices += merged.getAttribute("position").count;
    chunks.push({ key, cx: b.cx, cz: b.cz, mesh, buildingCount: b.items.length, triangles: tris, drawCalls: Math.max(1, merged.groups.length) });
  }

  return {
    group,
    chunks,
    material,
    stats: { buildings: placements.length, chunks: chunks.length, drawCalls: chunks.reduce((s, c) => s + c.drawCalls, 0), triangles, vertices },
    setNightGlow: (v: number) => material.setNightGlow(v),
    dispose: () => {
      for (const c of chunks) c.mesh.geometry.dispose();
      group.clear();
      if (ownMaterial) material.dispose();
    },
  };
}
