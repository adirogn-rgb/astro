/**
 * Instanced human renderer (Universim-style Nuggets): up to 256 stylised low-poly people
 * in ONE draw call (single THREE.InstancedMesh). Clothing is tinted per
 * era/role/variant through setColorAt + aTintMask, limbs are animated in the
 * vertex shader from a per-instance aAnim = vec4(walkPhase, walkAmp, workAmp,
 * carryAmp) attribute, and every person gets a deterministic Livs-DNA (height / width
 * scale 0.86..1.14, skin tone, hair, hat, tunic nuance, head size, gear tone, walk phase)
 * from `variant` (+ optional numeric/explicit `dna`), uploaded as three instanced vec4
 * attributes (see humanMaterial.ts).
 * Zero per-frame allocations: all scratch objects are preallocated.
 * Owner: Astro 3D & Modeller.
 */
import * as THREE from "three";
import {
  HUMAN_ANIM_ATTRIBUTE, HUMAN_DNA_HAIR_ATTRIBUTE, HUMAN_DNA_HAT_ATTRIBUTE, HUMAN_DNA_MARKER, HUMAN_DNA_SKIN_ATTRIBUTE, HumanMaterial,
  createFallbackHumanGeometry,
} from "./humanMaterial.js";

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
  /** Optional per-person variation seed (clothing, skin, hair, hat, build). Deterministic. */
  variant?: number;
  /**
   * Optional Livs-DNA. A number in [0, 1) (e.g. game-astro HumanRenderData.dna) is an extra seed mixed
   * with `variant`; an object overrides individual traits explicitly (see HumanDna).
   * Without variant and dna the figure keeps the neutral, pre-DNA look (scale 1, default skin/hair).
   */
  dna?: number | HumanDna;
}

/** Allowed range of the DNA height / width scale. */
export const HUMAN_DNA_SCALE_MIN = 0.86;
export const HUMAN_DNA_SCALE_MAX = 1.14;

/** Explicit Livs-DNA traits; every field is optional and overrides the seeded value. */
export interface HumanDna {
  /** Vertical scale, clamped to 0.86..1.14 (tall / short). */
  height?: number;
  /** Horizontal scale (fullness), clamped to 0.86..1.14 (slim / round). */
  width?: number;
  /** Head size multiplier, clamped to 0.92..1.1. */
  headScale?: number;
  /** Continuous skin tone 0 (light) .. 1 (dark). */
  skinTone?: number;
  /** Hair colour, sRGB hex (e.g. 0xa8703a). */
  hairColor?: number;
  /** Hat colour, sRGB hex. */
  hatColor?: number;
  /** True: no hat, the headwear shows the hair colour (hair cap). */
  bareHeaded?: boolean;
  /** Tunic brightness multiplier, clamped to 0.8..1.2. */
  tunicShade?: number;
  /** Tunic hue shift (fraction of the colour wheel), clamped to ±0.08. */
  tunicHue?: number;
  /** Backpack / tool tone 0 (dark) .. 1 (light). */
  gearTone?: number;
  /** Animation phase offset in radians so crowds do not move in step. */
  phase?: number;
}

/** Fully resolved Livs-DNA (linear colours), reusable scratch so update() allocates nothing. */
export interface ResolvedHumanDna {
  height: number;
  width: number;
  headScale: number;
  skinTone: number;
  skin: [number, number, number];
  hair: [number, number, number];
  hat: [number, number, number];
  bareHeaded: boolean;
  tunicShade: number;
  tunicHue: number;
  gearTone: number;
  phase: number;
  /** True when a variant or dna was supplied (false = neutral pre-DNA look). */
  seeded: boolean;
}

export function createResolvedHumanDna(): ResolvedHumanDna {
  return {
    height: 1, width: 1, headScale: 1, skinTone: 0, skin: [1, 1, 1], hair: [1, 1, 1], hat: [1, 1, 1],
    bareHeaded: true, tunicShade: 1, tunicHue: 0, gearTone: 0.5, phase: 0, seeded: false,
  };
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

const SKIN_ANCHORS = [0xf5d3b8, 0xe4ae84, 0xc08455, 0x8a5a38, 0x5a3825].map(srgb);
/** Hair anchors blend continuously: blond, golden, auburn, brown, dark brown, near black, grey. */
const HAIR_ANCHORS = [0xe8cf8e, 0xc99a55, 0xa8481f, 0x7a4a2a, 0x4a3020, 0x2a1d16, 0xb9b4aa].map(srgb);
const HAT_PALETTES: Readonly<Record<HumanEraPalette, readonly (readonly [number, number, number])[]>> = {
  stone: [0x7a5a3a, 0xa8845a, 0x5b4630, 0x8f6b45, 0xb89a6a, 0x6a5a48].map(srgb),
  medieval: [0x8a2a2a, 0x2f4f8a, 0x4a6a30, 0x6a3a6a, 0xb88a2a, 0x5a4632, 0x2f6a6a].map(srgb),
  modern: [0x2a4a7a, 0xc04a3a, 0xe0b030, 0x2f7a5a, 0x555a60, 0xdcdcd4, 0x8a3a5a].map(srgb),
};
/** Share of bare-headed people (hair cap instead of a hat) per era. */
const BARE_HEADED_SHARE: Readonly<Record<HumanEraPalette, number>> = { stone: 0.55, medieval: 0.3, modern: 0.25 };
const NEUTRAL_SKIN_TONE = 0.3;
const NEUTRAL_HAIR = srgb(0x8a5530);

const clamp = (v: number, lo: number, hi: number): number => (v < lo ? lo : v > hi ? hi : v);

/** Deterministic hash of (seed, salt) -> [0, 1). */
export function humanHash01(seed: number, salt: number): number {
  let h = (seed | 0) ^ Math.imul(salt + 1, 0x9e3779b1);
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

function samplePalette(pal: readonly (readonly [number, number, number])[], t: number, out: [number, number, number]): void {
  const x = clamp(t, 0, 1) * (pal.length - 1);
  const i = Math.min(pal.length - 2, Math.floor(x));
  const k = x - i;
  const a = pal[i]!, b = pal[i + 1]!;
  out[0] = a[0] + (b[0] - a[0]) * k;
  out[1] = a[1] + (b[1] - a[1]) * k;
  out[2] = a[2] + (b[2] - a[2]) * k;
}

function setHex(out: [number, number, number], hex: number): void {
  const c = srgb(hex);
  out[0] = c[0]; out[1] = c[1]; out[2] = c[2];
}

/** Structural input of resolveHumanDna (a HumanRenderState subset). */
export interface HumanDnaSource {
  readonly variant?: number;
  readonly dna?: number | HumanDna;
  readonly era?: string;
}

/**
 * Resolve the Livs-DNA of one person: deterministic from `variant` (+ numeric dna seed),
 * then explicit `dna` fields override. Allocation-free when `out` is given.
 * Height and width are independent (tall+slim ... short+round), both within 0.86..1.14.
 */
export function resolveHumanDna(h: HumanDnaSource, out: ResolvedHumanDna = createResolvedHumanDna()): ResolvedHumanDna {
  const ex: HumanDna | undefined = typeof h.dna === "object" && h.dna !== null ? h.dna : undefined;
  const hasVariant = typeof h.variant === "number" && Number.isFinite(h.variant);
  const hasSeedDna = typeof h.dna === "number" && Number.isFinite(h.dna);
  const seeded = hasVariant || hasSeedDna;
  const era = resolveHumanEra(h.era);
  out.seeded = seeded || ex !== undefined;

  // neutral defaults (pre-DNA look)
  out.height = 1; out.width = 1; out.headScale = 1; out.skinTone = NEUTRAL_SKIN_TONE;
  out.bareHeaded = true; out.tunicShade = 1; out.tunicHue = 0; out.gearTone = 0.5; out.phase = 0;
  out.hair[0] = NEUTRAL_HAIR[0]; out.hair[1] = NEUTRAL_HAIR[1]; out.hair[2] = NEUTRAL_HAIR[2];
  if (seeded) {
    let seed = 0x2545f491;
    if (hasVariant) seed = Math.imul(seed ^ (Math.floor(h.variant as number) | 0), 0x9e3779b1) ^ 0x7f4a7c15;
    if (hasSeedDna) seed = Math.imul(seed ^ (Math.floor((h.dna as number) * 4294967296) | 0), 0x85ebca6b) ^ 0x165667b1;
    const u = (salt: number): number => humanHash01(seed, salt);
    out.height = HUMAN_DNA_SCALE_MIN + (HUMAN_DNA_SCALE_MAX - HUMAN_DNA_SCALE_MIN) * u(1);
    out.width = HUMAN_DNA_SCALE_MIN + (HUMAN_DNA_SCALE_MAX - HUMAN_DNA_SCALE_MIN) * u(2);
    out.headScale = 0.94 + 0.12 * u(3);
    out.skinTone = u(4);
    samplePalette(HAIR_ANCHORS, u(5), out.hair);
    const hair = out.hair;
    const j = 0.92 + 0.16 * u(6); // individual hair brightness
    hair[0] *= j; hair[1] *= j; hair[2] *= j;
    out.bareHeaded = u(7) < BARE_HEADED_SHARE[era];
    const pal = HAT_PALETTES[era];
    const hat = pal[Math.floor(u(8) * pal.length) % pal.length]!;
    const hj = 0.9 + 0.2 * u(9);
    out.hat[0] = Math.min(1, hat[0] * hj); out.hat[1] = Math.min(1, hat[1] * hj); out.hat[2] = Math.min(1, hat[2] * hj);
    out.tunicShade = 0.92 + 0.16 * u(10);
    out.tunicHue = (u(11) - 0.5) * 0.06;
    out.gearTone = u(12);
    out.phase = (u(13) - 0.5) * 1.4;
  } else {
    const pal = HAT_PALETTES[era];
    const hat = pal[0]!;
    out.hat[0] = hat[0]; out.hat[1] = hat[1]; out.hat[2] = hat[2];
  }
  if (ex) {
    if (ex.height !== undefined && Number.isFinite(ex.height)) out.height = ex.height;
    if (ex.width !== undefined && Number.isFinite(ex.width)) out.width = ex.width;
    if (ex.headScale !== undefined && Number.isFinite(ex.headScale)) out.headScale = ex.headScale;
    if (ex.skinTone !== undefined && Number.isFinite(ex.skinTone)) out.skinTone = ex.skinTone;
    if (ex.hairColor !== undefined && Number.isFinite(ex.hairColor)) setHex(out.hair, ex.hairColor);
    if (ex.hatColor !== undefined && Number.isFinite(ex.hatColor)) { setHex(out.hat, ex.hatColor); if (ex.bareHeaded === undefined) out.bareHeaded = false; }
    if (ex.bareHeaded !== undefined) out.bareHeaded = ex.bareHeaded;
    if (ex.tunicShade !== undefined && Number.isFinite(ex.tunicShade)) out.tunicShade = ex.tunicShade;
    if (ex.tunicHue !== undefined && Number.isFinite(ex.tunicHue)) out.tunicHue = ex.tunicHue;
    if (ex.gearTone !== undefined && Number.isFinite(ex.gearTone)) out.gearTone = ex.gearTone;
    if (ex.phase !== undefined && Number.isFinite(ex.phase)) out.phase = ex.phase;
  }
  out.height = clamp(out.height, HUMAN_DNA_SCALE_MIN, HUMAN_DNA_SCALE_MAX);
  out.width = clamp(out.width, HUMAN_DNA_SCALE_MIN, HUMAN_DNA_SCALE_MAX);
  out.headScale = clamp(out.headScale, 0.92, 1.1);
  out.skinTone = clamp(out.skinTone, 0, 1);
  out.tunicShade = clamp(out.tunicShade, 0.8, 1.2);
  out.tunicHue = clamp(out.tunicHue, -0.08, 0.08);
  out.gearTone = clamp(out.gearTone, 0, 1);
  samplePalette(SKIN_ANCHORS, out.skinTone, out.skin);
  if (out.bareHeaded) { out.hat[0] = out.hair[0]; out.hat[1] = out.hair[1]; out.hat[2] = out.hair[2]; }
  return out;
}

const hsl = { h: 0, s: 0, l: 0 };
/** Apply the DNA tunic nuance (brightness + hue) on top of the role/era tunic colour. No-op for neutral DNA. */
export function applyHumanTunicDna(color: THREE.Color, dna: Pick<ResolvedHumanDna, "tunicShade" | "tunicHue">): THREE.Color {
  if (dna.tunicShade === 1 && dna.tunicHue === 0) return color;
  color.getHSL(hsl);
  color.setHSL((hsl.h + dna.tunicHue + 1) % 1, hsl.s, clamp(hsl.l * dna.tunicShade, 0.02, 0.95));
  return color;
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
  /** Per-instance Livs-DNA: vec4(skin rgb, headScale) as "aDnaSkin". */
  readonly dnaSkinAttribute: THREE.InstancedBufferAttribute;
  /** vec4(hair rgb, gearTone) as "aDnaHair". */
  readonly dnaHairAttribute: THREE.InstancedBufferAttribute;
  /** vec4(hat rgb, HUMAN_DNA_MARKER) as "aDnaHat". */
  readonly dnaHatAttribute: THREE.InstancedBufferAttribute;
  private readonly disposeModel: boolean;
  private readonly color = new THREE.Color();
  private readonly euler = new THREE.Euler(0, 0, 0, "YXZ");
  private readonly quat = new THREE.Quaternion();
  private readonly pos = new THREE.Vector3();
  private readonly scale = new THREE.Vector3(1, 1, 1);
  private readonly matrix = new THREE.Matrix4();
  private readonly dna = createResolvedHumanDna();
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
    const dnaAttr = (name: string): THREE.InstancedBufferAttribute => {
      const a = new THREE.InstancedBufferAttribute(new Float32Array(this.maxHumans * 4), 4);
      a.setUsage(THREE.DynamicDrawUsage);
      geometry.setAttribute(name, a);
      return a;
    };
    this.dnaSkinAttribute = dnaAttr(HUMAN_DNA_SKIN_ATTRIBUTE);
    this.dnaHairAttribute = dnaAttr(HUMAN_DNA_HAIR_ATTRIBUTE);
    this.dnaHatAttribute = dnaAttr(HUMAN_DNA_HAT_ATTRIBUTE);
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
   * Upload transforms (incl. DNA height/width scale), clothing colours, Livs-DNA and animation channels.
   * heightAt is called exactly once per human, in order.
   * dtSeconds advances the internal clock for stationary activities (default 1/60).
   */
  update(humans: readonly HumanRenderState[], heightAt: HeightQuery, dtSeconds = 1 / 60): void {
    if (this.disposed) return;
    if (Number.isFinite(dtSeconds) && dtSeconds > 0) this.clock = (this.clock + Math.min(dtSeconds, 0.25)) % 3600;
    const mesh = this.mesh;
    const anim = this.animAttribute.array as Float32Array;
    const n = Math.min(humans.length, this.maxHumans);
    const skinA = this.dnaSkinAttribute.array as Float32Array;
    const hairA = this.dnaHairAttribute.array as Float32Array;
    const hatA = this.dnaHatAttribute.array as Float32Array;
    const d = this.dna;
    for (let i = 0; i < n; i++) {
      const h = humans[i]!;
      resolveHumanDna(h, d);
      resolveHumanAnim(h, this.clock, i, anim, i * 4);
      anim[i * 4] = anim[i * 4]! + d.phase;
      const walkAmp = anim[i * 4 + 1]!;
      const o = i * 4;
      skinA[o] = d.skin[0]; skinA[o + 1] = d.skin[1]; skinA[o + 2] = d.skin[2]; skinA[o + 3] = d.headScale;
      hairA[o] = d.hair[0]; hairA[o + 1] = d.hair[1]; hairA[o + 2] = d.hair[2]; hairA[o + 3] = d.gearTone;
      hatA[o] = d.hat[0]; hatA[o + 1] = d.hat[1]; hatA[o + 2] = d.hat[2]; hatA[o + 3] = HUMAN_DNA_MARKER;
      this.scale.set(d.width, d.height, d.width);
      const ground = heightAt(h.x, h.z);
      this.pos.set(h.x, Number.isFinite(ground) ? ground : 0, h.z);
      this.euler.set(0, h.yaw, Math.sin(anim[i * 4]!) * HUMAN_WALK_SWAY * walkAmp);
      this.quat.setFromEuler(this.euler);
      this.matrix.compose(this.pos, this.quat, this.scale);
      mesh.setMatrixAt(i, this.matrix);
      mesh.setColorAt(i, applyHumanTunicDna(getHumanTunicColor(h.era, h.role, this.color, h.variant), d));
    }
    mesh.count = n;
    mesh.visible = n > 0;
    if (n > 0) {
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      this.animAttribute.needsUpdate = true;
      this.dnaSkinAttribute.needsUpdate = true;
      this.dnaHairAttribute.needsUpdate = true;
      this.dnaHatAttribute.needsUpdate = true;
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
