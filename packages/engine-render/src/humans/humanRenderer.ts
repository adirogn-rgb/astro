/**
 * Instanced human renderer (Mennesker 2.0): up to 256 stylised low-poly people
 * in ONE draw call (single THREE.InstancedMesh). Clothing is tinted per
 * era/role/variant through setColorAt + aTintMask, and limbs are animated in the
 * vertex shader from a per-instance aAnim = vec4(walkPhase, walkAmp, workAmp,
 * carryAmp) attribute (see humanMaterial.ts).
 * Zero per-frame allocations: all scratch objects are preallocated.
 * Owner: Astro 3D & Modeller.
 */
import * as THREE from "three";
import { HUMAN_ANIM_ATTRIBUTE, HumanMaterial, createFallbackHumanGeometry } from "./humanMaterial.js";

export type HumanActivity = "idle" | "walking" | "working" | "carrying" | "resting";
export const HUMAN_ACTIVITIES: readonly HumanActivity[] = ["idle", "walking", "working", "carrying", "resting"];

export interface HumanRenderState {
  x: number;
  z: number;
  /** Heading in radians around +Y (0 = facing +Z). */
  yaw: number;
  /** Walk cycle phase in radians (advance ~2π per two steps). */
  walkPhase: number;
  role?: string;
  era?: string;
  /**
   * Optional animation state. When omitted: walking if walkPhase !== 0,
   * otherwise soft idle breathing (backwards compatible).
   */
  activity?: HumanActivity;
  /** Optional per-person variation seed (clothing colour). */
  variant?: number;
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
/** Peak vertical walk bounce in metres (applied in the vertex shader, scaled by walkAmp). */
export const HUMAN_WALK_BOUNCE = 0.06;
/** Side-to-side body roll while walking (radians, instance matrix, scaled by walkAmp). */
export const HUMAN_WALK_SWAY = 0.05;
/** Idle breathing amplitude (walkAmp used for the subtle idle sway). */
export const HUMAN_IDLE_BREATH = 0.035;

export type HumanEraPalette = "stone" | "medieval" | "modern";
export const HUMAN_ROLES = ["villager", "farmer", "builder", "guard", "leader"] as const;

const srgb = (hex: number): readonly [number, number, number] => {
  const ch = (v: number): number => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return [ch((hex >> 16) & 255), ch((hex >> 8) & 255), ch(hex & 255)];
};

/** Linear clothing palettes, index = role slot (villager, farmer, builder, guard, leader) + variant extras. */
export const HUMAN_TUNIC_PALETTES: Readonly<Record<HumanEraPalette, readonly (readonly [number, number, number])[]>> = {
  // Steinalder: varm oker, skinnbrun, terrakotta, mosegrønn, dyp leirbrun, rav, rødoker, hjorteskinn
  stone: [0xd08a2e, 0xa8643a, 0xc0573a, 0x6f8a3a, 0x8a5232, 0xd9a040, 0xb04a2a, 0xc8945a].map(srgb),
  // Middelalder: varm rød, kongeblå, skoggrønn, oker, burgunder, petrol, fiolett, rust
  medieval: [0xb8322a, 0x2f5fb0, 0x3f7a34, 0xd09a30, 0x8a2a44, 0x2f7a78, 0x6a3a8a, 0xc0642c].map(srgb),
  // Moderne: marineblå, varm terrakotta, sennepsgul, smaragd, salviegrønn, korall, burgunder, himmelblå
  modern: [0x23406e, 0xc8643e, 0xe0a82e, 0x2f8a5e, 0x8aa878, 0xe0705a, 0x8a2f3e, 0x5a8ac8].map(srgb),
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
  return (h >>> 0) % 8;
}

/**
 * Deterministic linear clothing colour per era + role (+ optional variant, so
 * a crowd of the same role still looks lively). Allocation-free when target is given.
 */
export function getHumanTunicColor(era?: string, role?: string, target: THREE.Color = new THREE.Color(), variant?: number): THREE.Color {
  const pal = HUMAN_TUNIC_PALETTES[resolveHumanEra(era)];
  let slot = roleSlot(role);
  let shade = 1;
  if (variant !== undefined && Number.isFinite(variant)) {
    const v = Math.abs(Math.floor(variant));
    slot += (v * 3) % pal.length;
    shade = 0.88 + ((v * 7) % 5) * 0.06; // 0.88 .. 1.12 brightness jitter
  }
  const c = pal[slot % pal.length] ?? pal[0] ?? [1, 1, 1];
  target.r = Math.min(1, c[0] * shade);
  target.g = Math.min(1, c[1] * shade);
  target.b = Math.min(1, c[2] * shade);
  return target;
}

/**
 * Resolve a human's animation channels into out[offset..offset+3] =
 * (phase, walkAmp, workAmp, carryAmp). clock = renderer time in seconds,
 * used for stationary activities (idle, working, resting).
 */
export function resolveHumanAnim(h: HumanRenderState, clock: number, index: number, out: Float32Array | number[], offset = 0): void {
  const wp = Number.isFinite(h.walkPhase) ? h.walkPhase : 0;
  const jitter = index * 0.917 + (h.variant ?? 0) * 0.37;
  let ph = wp, walk = 0, work = 0, carry = 0;
  const act = h.activity ?? (wp !== 0 ? "walking" : "idle");
  switch (act) {
    case "walking":
      walk = 1;
      break;
    case "working":
      ph = wp + clock * 3.2 + jitter;
      work = 1;
      break;
    case "carrying":
      walk = wp !== 0 ? 0.85 : 0;
      carry = 1;
      break;
    case "resting":
      ph = clock * 1.1 + jitter;
      walk = HUMAN_IDLE_BREATH * 0.6;
      carry = 0.22;
      break;
    case "idle":
    default:
      ph = clock * 1.6 + jitter;
      walk = HUMAN_IDLE_BREATH;
      break;
  }
  out[offset] = ph;
  out[offset + 1] = walk;
  out[offset + 2] = work;
  out[offset + 3] = carry;
}

export class HumanRenderer {
  readonly mesh: THREE.InstancedMesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
  readonly maxHumans: number;
  readonly modelHeight: number;
  /** Per-instance vec4(walkPhase, walkAmp, workAmp, carryAmp), bound as geometry attribute "aAnim". */
  readonly animAttribute: THREE.InstancedBufferAttribute;
  private readonly disposeModel: boolean;
  private readonly color = new THREE.Color();
  private readonly euler = new THREE.Euler(0, 0, 0, "YXZ");
  private readonly quat = new THREE.Quaternion();
  private readonly pos = new THREE.Vector3();
  private readonly scale = new THREE.Vector3(1, 1, 1);
  private readonly matrix = new THREE.Matrix4();
  private clock = 0;
  private disposed = false;

  constructor(options: HumanRendererOptions = {}) {
    this.maxHumans = Math.max(1, Math.floor(options.maxHumans ?? HUMAN_MAX_INSTANCES));
    const geometry = options.model?.geometry ?? createFallbackHumanGeometry();
    const material = options.model?.material ?? new HumanMaterial();
    this.modelHeight = options.model?.height ?? 1.75;
    this.disposeModel = options.disposeModel ?? true;
    this.animAttribute = new THREE.InstancedBufferAttribute(new Float32Array(this.maxHumans * 4), 4);
    this.animAttribute.setUsage(THREE.DynamicDrawUsage);
    geometry.setAttribute(HUMAN_ANIM_ATTRIBUTE, this.animAttribute);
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

  /**
   * Upload transforms, clothing colours and animation channels.
   * heightAt is called exactly once per human, in order.
   * dtSeconds advances the internal clock for stationary activities (default 1/60).
   */
  update(humans: readonly HumanRenderState[], heightAt: HeightQuery, dtSeconds = 1 / 60): void {
    if (this.disposed) return;
    if (Number.isFinite(dtSeconds) && dtSeconds > 0) this.clock = (this.clock + Math.min(dtSeconds, 0.25)) % 3600;
    const mesh = this.mesh;
    const anim = this.animAttribute.array as Float32Array;
    const n = Math.min(humans.length, this.maxHumans);
    for (let i = 0; i < n; i++) {
      const h = humans[i]!;
      resolveHumanAnim(h, this.clock, i, anim, i * 4);
      const walkAmp = anim[i * 4 + 1]!;
      const ground = heightAt(h.x, h.z);
      this.pos.set(h.x, Number.isFinite(ground) ? ground : 0, h.z);
      this.euler.set(0, h.yaw, Math.sin(anim[i * 4]!) * HUMAN_WALK_SWAY * walkAmp);
      this.quat.setFromEuler(this.euler);
      this.matrix.compose(this.pos, this.quat, this.scale);
      mesh.setMatrixAt(i, this.matrix);
      mesh.setColorAt(i, getHumanTunicColor(h.era, h.role, this.color, h.variant));
    }
    mesh.count = n;
    mesh.visible = n > 0;
    if (n > 0) {
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      this.animAttribute.needsUpdate = true;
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
