/**
 * Instanced human renderer: up to 256 stylised low-poly people in ONE draw call
 * (single THREE.InstancedMesh). Clothing is tinted per era/role through
 * setColorAt + the aTintMask attribute (see humanMaterial.ts).
 * Zero per-frame allocations: all scratch objects are preallocated.
 * Owner: Astro 3D & Modeller.
 */
import * as THREE from "three";
import { HumanMaterial, createFallbackHumanGeometry } from "./humanMaterial.js";

export interface HumanRenderState {
  x: number;
  z: number;
  /** Heading in radians around +Y (0 = facing +Z). */
  yaw: number;
  /** Walk cycle phase in radians (advance ~2π per two steps). */
  walkPhase: number;
  role?: string;
  era?: string;
}

/** Terrain height lookup in world units. */
export type HeightQuery = (x: number, z: number) => number;

/** Structural match of engine-assets BuiltHumanModel (injected to avoid a circular package reference). */
export interface HumanModelSource {
  readonly geometry: THREE.BufferGeometry;
  readonly material: THREE.MeshStandardMaterial;
  readonly height?: number;
  readonly triangleCount?: number;
}

export interface HumanRendererOptions {
  /** Instance capacity. Default 256. */
  maxHumans?: number;
  castShadow?: boolean;
  receiveShadow?: boolean;
  /** e.g. buildHumanModel() from @astro/engine-assets. Default: box fallback figure. */
  model?: HumanModelSource;
  /** Dispose model geometry/material in dispose(). Default true. */
  disposeModel?: boolean;
}

export const HUMAN_MAX_INSTANCES = 256;
export const HUMAN_WALK_BOUNCE = 0.08;
export const HUMAN_WALK_SWAY = 0.07;

export type HumanEraPalette = "stone" | "medieval" | "modern";
export const HUMAN_ROLES = ["villager", "farmer", "builder", "guard", "leader"] as const;

const srgb = (hex: number): readonly [number, number, number] => {
  const ch = (v: number): number => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return [ch((hex >> 16) & 255), ch((hex >> 8) & 255), ch(hex & 255)];
};

/** Linear tunic palettes, index = role slot (villager, farmer, builder, guard, leader, extra...). */
export const HUMAN_TUNIC_PALETTES: Readonly<Record<HumanEraPalette, readonly (readonly [number, number, number])[]>> = {
  // Steinalder: oker, leire, skinnbrun, varm lin, rav
  stone: [0xc9a56e, 0xb8875a, 0x9a6a44, 0xd9c49a, 0xc4703c, 0xa88a5c].map(srgb),
  // Middelalder: varm rød, kongeblå, skoggrønn, oker, vin
  medieval: [0x4f7a3a, 0xc8963c, 0x3f6fb0, 0xb83a2e, 0x8a3a6e, 0xd0b48a].map(srgb),
  // Moderne: marineblå, terrakotta, sennepsgul, salviegrønn, lys gråblå
  modern: [0x8fa3b8, 0x93a87e, 0xe0a83a, 0x2f4a78, 0xc46a4a, 0x6e7f99].map(srgb),
};

/** Map any era id (stone, stone_age, epoch names...) onto one of the three palettes. */
export function resolveHumanEra(era?: string): HumanEraPalette {
  if (!era) return "medieval";
  const e = era.toLowerCase();
  if (e.includes("stone") || e.includes("stein") || e.includes("bronze") || e.includes("tribal")) return "stone";
  if (e.includes("modern") || e.includes("industri") || e.includes("space") || e.includes("info") || e.includes("future") || e.includes("mars")) return "modern";
  return "medieval";
}

function roleSlot(role?: string): number {
  if (!role) return 0;
  const i = (HUMAN_ROLES as readonly string[]).indexOf(role);
  if (i >= 0) return i;
  let h = 2166136261;
  for (let k = 0; k < role.length; k++) h = Math.imul(h ^ role.charCodeAt(k), 16777619);
  return (h >>> 0) % 6;
}

/** Deterministic linear tunic colour per era + role (allocation-free when target is given). */
export function getHumanTunicColor(era?: string, role?: string, target: THREE.Color = new THREE.Color()): THREE.Color {
  const pal = HUMAN_TUNIC_PALETTES[resolveHumanEra(era)];
  const c = pal[roleSlot(role) % pal.length] ?? pal[0] ?? [1, 1, 1];
  target.r = c[0];
  target.g = c[1];
  target.b = c[2];
  return target;
}

export class HumanRenderer {
  readonly mesh: THREE.InstancedMesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
  readonly maxHumans: number;
  readonly modelHeight: number;
  private readonly disposeModel: boolean;
  private readonly color = new THREE.Color();
  private readonly euler = new THREE.Euler(0, 0, 0, "YXZ");
  private readonly quat = new THREE.Quaternion();
  private readonly pos = new THREE.Vector3();
  private readonly scale = new THREE.Vector3(1, 1, 1);
  private readonly matrix = new THREE.Matrix4();
  private disposed = false;

  constructor(options: HumanRendererOptions = {}) {
    this.maxHumans = Math.max(1, Math.floor(options.maxHumans ?? HUMAN_MAX_INSTANCES));
    const geometry = options.model?.geometry ?? createFallbackHumanGeometry();
    const material = options.model?.material ?? new HumanMaterial();
    this.modelHeight = options.model?.height ?? 1.75;
    this.disposeModel = options.disposeModel ?? true;
    const mesh = new THREE.InstancedMesh(geometry, material, this.maxHumans);
    mesh.name = "AstroHumans";
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(this.maxHumans * 3).fill(1), 3);
    mesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
    mesh.castShadow = options.castShadow ?? true;
    mesh.receiveShadow = options.receiveShadow ?? false;
    mesh.count = 0;
    mesh.visible = false;
    if (!geometry.boundingSphere) geometry.computeBoundingSphere();
    this.mesh = mesh;
  }

  get activeCount(): number {
    return this.mesh.count;
  }

  /** Draw calls issued this frame (0 or 1). */
  get drawCallCount(): number {
    return this.mesh.count > 0 ? 1 : 0;
  }

  update(humans: readonly HumanRenderState[], heightAt: HeightQuery): void {
    if (this.disposed) return;
    const mesh = this.mesh;
    const n = Math.min(humans.length, this.maxHumans);
    for (let i = 0; i < n; i++) {
      const h = humans[i]!;
      const s = Math.sin(h.walkPhase);
      const ground = heightAt(h.x, h.z);
      this.pos.set(h.x, (Number.isFinite(ground) ? ground : 0) + Math.abs(s) * HUMAN_WALK_BOUNCE, h.z);
      this.euler.set(0, h.yaw, s * HUMAN_WALK_SWAY);
      this.quat.setFromEuler(this.euler);
      this.matrix.compose(this.pos, this.quat, this.scale);
      mesh.setMatrixAt(i, this.matrix);
      mesh.setColorAt(i, getHumanTunicColor(h.era, h.role, this.color));
    }
    mesh.count = n;
    mesh.visible = n > 0;
    if (n > 0) {
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      mesh.computeBoundingSphere();
    }
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.mesh.removeFromParent();
    this.mesh.dispose();
    if (this.disposeModel) {
      this.mesh.geometry.dispose();
      this.mesh.material.dispose();
    }
  }
}
