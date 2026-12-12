/**
 * Startup-baked procedural textures, generated deterministically on the CPU.
 *
 * - Pure TypedArray math (no Canvas2D / DOM / Math.random): identical output in
 *   browsers, Workers and Node/Vitest for the same seed.
 * - Everything is seamlessly tileable: lattice noise and cellular noise wrap with
 *   integer periods, so textures can use RepeatWrapping without seams.
 * - Shaders sample these textures instead of evaluating sin-hash noise per pixel,
 *   which removes the old mobile shimmer and saves GPU time.
 */
import * as THREE from "three";
import { TERRAIN_LAYER, TERRAIN_LAYER_COUNT } from "./palette.js";

// ---------------------------------------------------------------------------
// Deterministic integer hashing + tileable noise primitives
// ---------------------------------------------------------------------------

/** 32-bit integer hash of a 2D lattice point and seed (murmur3-style finaliser). */
export function hash2i(x: number, y: number, seed: number): number {
  let h = Math.imul(x | 0, 0x27d4eb2d) ^ Math.imul(y | 0, 0x165667b1) ^ Math.imul(seed | 0, 0x9e3779b1);
  h = Math.imul(h ^ (h >>> 15), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  h ^= h >>> 16;
  return h >>> 0;
}

/** Hash to a float in [0, 1). */
export function hash2f(x: number, y: number, seed: number): number {
  return hash2i(x, y, seed) / 4294967296;
}

function wrapInt(a: number, period: number): number {
  const m = a % period;
  return m < 0 ? m + period : m;
}

const GRAD_COUNT = 16;
const GRAD_X = new Float32Array(GRAD_COUNT);
const GRAD_Y = new Float32Array(GRAD_COUNT);
for (let i = 0; i < GRAD_COUNT; i++) {
  const a = (i / GRAD_COUNT) * Math.PI * 2;
  GRAD_X[i] = Math.cos(a);
  GRAD_Y[i] = Math.sin(a);
}

function fade(t: number): number {
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function gradDot(ix: number, iy: number, period: number, seed: number, dx: number, dy: number): number {
  const g = hash2i(wrapInt(ix, period), wrapInt(iy, period), seed) & (GRAD_COUNT - 1);
  return (GRAD_X[g] ?? 1) * dx + (GRAD_Y[g] ?? 0) * dy;
}

/**
 * Periodic 2D gradient (Perlin) noise. 'x'/'y' are in lattice units; the result
 * repeats every 'period' units in both axes. Range is roughly [-0.71, 0.71].
 */
export function periodicGradientNoise(x: number, y: number, period: number, seed: number): number {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = x - x0;
  const fy = y - y0;
  const n00 = gradDot(x0, y0, period, seed, fx, fy);
  const n10 = gradDot(x0 + 1, y0, period, seed, fx - 1, fy);
  const n01 = gradDot(x0, y0 + 1, period, seed, fx, fy - 1);
  const n11 = gradDot(x0 + 1, y0 + 1, period, seed, fx - 1, fy - 1);
  const u = fade(fx);
  const v = fade(fy);
  const a = n00 + (n10 - n00) * u;
  const b = n01 + (n11 - n01) * u;
  return a + (b - a) * v;
}

/**
 * Tileable fBm over the unit square: 'u','v' in [0,1) map to one full tile.
 * 'baseFreq' must be a positive integer so every octave wraps exactly.
 * Returns roughly [-1, 1].
 */
export function tileableFbm(u: number, v: number, baseFreq: number, octaves: number, seed: number, gain = 0.5): number {
  let sum = 0;
  let amp = 1;
  let norm = 0;
  let f = Math.max(1, Math.round(baseFreq));
  for (let o = 0; o < octaves; o++) {
    sum += periodicGradientNoise(u * f, v * f, f, seed + o * 1013) * amp;
    norm += amp;
    amp *= gain;
    f *= 2;
  }
  return (sum / norm) * 1.41;
}

/**
 * Tileable cellular (Worley) noise over the unit square with 'cells' cells per
 * axis. Returns the distances to the nearest and second-nearest feature point,
 * in cell units.
 */
export function tileableWorley(u: number, v: number, cells: number, seed: number): { f1: number; f2: number } {
  const x = u * cells;
  const y = v * cells;
  const cx = Math.floor(x);
  const cy = Math.floor(y);
  let f1 = 9;
  let f2 = 9;
  for (let oy = -1; oy <= 1; oy++) {
    for (let ox = -1; ox <= 1; ox++) {
      const gx = cx + ox;
      const gy = cy + oy;
      const wx = wrapInt(gx, cells);
      const wy = wrapInt(gy, cells);
      const px = gx + 0.15 + 0.7 * hash2f(wx, wy, seed);
      const py = gy + 0.15 + 0.7 * hash2f(wx, wy, seed ^ 0x5bd1e995);
      const d = Math.hypot(px - x, py - y);
      if (d < f1) {
        f2 = f1;
        f1 = d;
      } else if (d < f2) {
        f2 = d;
      }
    }
  }
  return { f1, f2 };
}

// ---------------------------------------------------------------------------
// Raw (THREE-free) bakers
// ---------------------------------------------------------------------------

export interface TerrainLayerBakeOptions {
  /** Edge length in texels (power of two recommended). Default 256. */
  readonly size?: number;
  /** Deterministic seed. Default 1337. */
  readonly seed?: number;
}

/** Raw baked terrain layer data, 'layers' slices of size×size each. */
export interface TerrainLayerData {
  readonly size: number;
  readonly layers: number;
  /**
   * RGBA8 albedo DETAIL modulation in linear space, centred on 0.5:
   * shaders compute 'paletteAlbedo * texel.rgb * 2.0'. Alpha = normalised height.
   */
  readonly albedo: Uint8Array;
  /** RGBA8 tangent-space unit normals encoded as 'n * 0.5 + 0.5' (z > 0). Alpha = 255. */
  readonly normal: Uint8Array;
  /** R8 roughness in [0, 1] * 255. */
  readonly roughness: Uint8Array;
}

type LayerFn = (u: number, v: number) => { h: number; r: number; g: number; b: number; rough: number };

function clamp01(x: number): number {
  return x < 0 ? 0 : x > 1 ? 1 : x;
}
function smooth(e0: number, e1: number, x: number): number {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
}

function layerFns(seed: number): Record<number, { fn: LayerFn; normalStrength: number }> {
  const s = seed | 0;
  return {
    [TERRAIN_LAYER.grass]: {
      normalStrength: 3.2,
      fn: (u, v) => {
        const clumps = tileableFbm(u, v, 6, 4, s + 11);
        const blades = tileableFbm(u, v, 48, 2, s + 12);
        const h = 0.5 + 0.3 * clumps + 0.35 * blades;
        const tip = smooth(0.45, 0.95, h);
        const m = 0.92 + 0.22 * clumps + 0.1 * blades;
        return { h, r: m * (0.92 + 0.3 * tip), g: m * (0.98 + 0.1 * tip), b: m * (1.02 - 0.25 * tip), rough: 0.84 + 0.1 * (1 - tip) };
      },
    },
    [TERRAIN_LAYER.forestFloor]: {
      normalStrength: 3.6,
      fn: (u, v) => {
        const w = tileableWorley(u, v, 14, s + 21);
        const leaf = smooth(0.0, 0.55, w.f2 - w.f1);
        const moss = smooth(-0.2, 0.45, tileableFbm(u, v, 5, 4, s + 22));
        const grain = tileableFbm(u, v, 40, 2, s + 23);
        const h = 0.35 + 0.4 * leaf + 0.15 * grain + 0.1 * moss;
        const m = 0.78 + 0.3 * leaf + 0.08 * grain;
        const r = m * (1.14 - 0.28 * moss);
        const g = m * (0.88 + 0.26 * moss);
        const b = m * (0.72 + 0.08 * moss);
        return { h, r, g, b, rough: 0.86 + 0.1 * (1 - moss) * 0.8 };
      },
    },
    [TERRAIN_LAYER.sand]: {
      normalStrength: 2.4,
      fn: (u, v) => {
        const warp = tileableFbm(u, v, 3, 3, s + 31);
        // Integer ripple count keeps the pattern tileable.
        const phase = v * 14 + u * 2 + warp * 1.4;
        const ripple = 0.5 + 0.5 * Math.cos(phase * Math.PI * 2);
        const ridge = Math.pow(ripple, 1.6);
        const grain = tileableFbm(u, v, 64, 2, s + 32);
        const h = 0.6 * ridge + 0.25 * grain + 0.15 * warp;
        const m = 0.94 + 0.1 * (ridge - 0.5) + 0.08 * grain;
        return { h, r: m * 1.02, g: m, b: m * (0.96 + 0.05 * grain), rough: 0.88 - 0.08 * ridge + 0.04 * grain };
      },
    },
    [TERRAIN_LAYER.rock]: {
      normalStrength: 5.0,
      fn: (u, v) => {
        const w = tileableWorley(u, v, 6, s + 41);
        const crack = 1 - smooth(0.0, 0.12, w.f2 - w.f1);
        const big = tileableFbm(u, v, 4, 5, s + 42);
        const strata = 0.5 + 0.5 * Math.cos((v * 6 + big * 0.6) * Math.PI * 2);
        const fine = tileableFbm(u, v, 32, 2, s + 43);
        const h = 0.55 + 0.35 * big + 0.1 * fine + 0.12 * strata - 0.35 * crack;
        const m = (0.88 + 0.2 * big + 0.08 * strata + 0.06 * fine) * (1 - 0.35 * crack);
        const warm = 0.5 + 0.5 * tileableFbm(u, v, 3, 2, s + 44);
        return { h, r: m * (0.96 + 0.1 * warm), g: m, b: m * (1.04 - 0.1 * warm), rough: 0.74 + 0.12 * fine + 0.1 * crack };
      },
    },
    [TERRAIN_LAYER.snow]: {
      normalStrength: 1.6,
      fn: (u, v) => {
        const drift = tileableFbm(u, v, 4, 4, s + 51);
        const fine = tileableFbm(u, v, 32, 2, s + 52);
        const sparkle = hash2f(Math.floor(u * 256), Math.floor(v * 256), s + 53) > 0.985 ? 1 : 0;
        const h = 0.5 + 0.4 * drift + 0.1 * fine;
        const m = 0.95 + 0.05 * drift;
        return { h, r: m * (0.97 + 0.03 * h), g: m * (0.985 + 0.015 * h), b: m, rough: 0.62 - 0.08 * drift - 0.3 * sparkle };
      },
    },
  };
}

/** Bake all terrain layers (albedo detail, tangent normals, roughness) as raw bytes. */
export function bakeTerrainLayers(options: TerrainLayerBakeOptions = {}): TerrainLayerData {
  const size = Math.max(4, Math.round(options.size ?? 256));
  const seed = options.seed ?? 1337;
  const layers = TERRAIN_LAYER_COUNT;
  const px = size * size;
  const albedo = new Uint8Array(px * 4 * layers);
  const normal = new Uint8Array(px * 4 * layers);
  const roughness = new Uint8Array(px * layers);
  const fns = layerFns(seed);
  const height = new Float32Array(px);

  for (let layer = 0; layer < layers; layer++) {
    const entry = fns[layer];
    if (!entry) throw new Error("Missing procedural layer " + String(layer));
    let hMin = Infinity;
    let hMax = -Infinity;
    for (let y = 0; y < size; y++) {
      const v = y / size;
      for (let x = 0; x < size; x++) {
        const u = x / size;
        const t = entry.fn(u, v);
        const i = y * size + x;
        height[i] = t.h;
        if (t.h < hMin) hMin = t.h;
        if (t.h > hMax) hMax = t.h;
        const o = (layer * px + i) * 4;
        albedo[o] = Math.round(clamp01(t.r * 0.5) * 255);
        albedo[o + 1] = Math.round(clamp01(t.g * 0.5) * 255);
        albedo[o + 2] = Math.round(clamp01(t.b * 0.5) * 255);
        roughness[layer * px + i] = Math.round(clamp01(t.rough) * 255);
      }
    }
    const range = hMax - hMin > 1e-6 ? hMax - hMin : 1;
    for (let i = 0; i < px; i++) height[i] = ((height[i] ?? 0) - hMin) / range;

    // Wrap-aware central differences -> tangent-space normals (z up, unit length, z > 0.55).
    const k = entry.normalStrength * (size / 256) * 0.5;
    for (let y = 0; y < size; y++) {
      const ym = ((y - 1 + size) % size) * size;
      const yp = ((y + 1) % size) * size;
      const yr = y * size;
      for (let x = 0; x < size; x++) {
        const xm = (x - 1 + size) % size;
        const xp = (x + 1) % size;
        let nx = -((height[yr + xp] ?? 0) - (height[yr + xm] ?? 0)) * k;
        let ny = -((height[yp + x] ?? 0) - (height[ym + x] ?? 0)) * k;
        // Keep normals within ~56 degrees of the surface normal.
        const slope = Math.hypot(nx, ny);
        if (slope > 1.45) {
          nx *= 1.45 / slope;
          ny *= 1.45 / slope;
        }
        const inv = 1 / Math.hypot(nx, ny, 1);
        const i = yr + x;
        const o = (layer * px + i) * 4;
        normal[o] = Math.round((nx * inv * 0.5 + 0.5) * 255);
        normal[o + 1] = Math.round((ny * inv * 0.5 + 0.5) * 255);
        normal[o + 2] = Math.round((inv * 0.5 + 0.5) * 255);
        normal[o + 3] = 255;
        albedo[o + 3] = Math.round(clamp01(height[i] ?? 0) * 255);
      }
    }
  }
  return { size, layers, albedo, normal, roughness };
}

export interface NoiseTileBakeOptions {
  /** Edge length in texels. Default 128. */
  readonly size?: number;
  /** Deterministic seed. Default 7. */
  readonly seed?: number;
}

/**
 * Bake one tileable RGBA8 noise tile:
 * - R: smooth fBm (base period 4, 5 octaves), normalised to [0,1]
 * - G: higher-frequency fBm (base period 16, 3 octaves), normalised to [0,1]
 * - B, A: d/du and d/dv of R (wrap-aware), encoded as 0.5 + 0.5 * d / max|d|
 *   so shaders get a ready-made, tileable slope field for wave normals.
 */
export function bakeNoiseTile(options: NoiseTileBakeOptions = {}): Uint8Array {
  const size = Math.max(4, Math.round(options.size ?? 128));
  const seed = options.seed ?? 7;
  const px = size * size;
  const r = new Float32Array(px);
  const g = new Float32Array(px);
  let rMin = Infinity, rMax = -Infinity, gMin = Infinity, gMax = -Infinity;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const i = y * size + x;
      const a = tileableFbm(u, v, 4, 5, seed + 101);
      const b = tileableFbm(u, v, 16, 3, seed + 202);
      r[i] = a;
      g[i] = b;
      if (a < rMin) rMin = a;
      if (a > rMax) rMax = a;
      if (b < gMin) gMin = b;
      if (b > gMax) gMax = b;
    }
  }
  const rr = rMax - rMin > 1e-6 ? rMax - rMin : 1;
  const gr = gMax - gMin > 1e-6 ? gMax - gMin : 1;
  for (let i = 0; i < px; i++) {
    r[i] = ((r[i] ?? 0) - rMin) / rr;
    g[i] = ((g[i] ?? 0) - gMin) / gr;
  }
  const dx = new Float32Array(px);
  const dy = new Float32Array(px);
  let dMax = 1e-6;
  for (let y = 0; y < size; y++) {
    const ym = ((y - 1 + size) % size) * size;
    const yp = ((y + 1) % size) * size;
    for (let x = 0; x < size; x++) {
      const xm = (x - 1 + size) % size;
      const xp = (x + 1) % size;
      const i = y * size + x;
      const ddx = (r[y * size + xp] ?? 0) - (r[y * size + xm] ?? 0);
      const ddy = (r[yp + x] ?? 0) - (r[ym + x] ?? 0);
      dx[i] = ddx;
      dy[i] = ddy;
      dMax = Math.max(dMax, Math.abs(ddx), Math.abs(ddy));
    }
  }
  const out = new Uint8Array(px * 4);
  for (let i = 0; i < px; i++) {
    out[i * 4] = Math.round(clamp01(r[i] ?? 0) * 255);
    out[i * 4 + 1] = Math.round(clamp01(g[i] ?? 0) * 255);
    out[i * 4 + 2] = Math.round(clamp01(0.5 + (0.5 * (dx[i] ?? 0)) / dMax) * 255);
    out[i * 4 + 3] = Math.round(clamp01(0.5 + (0.5 * (dy[i] ?? 0)) / dMax) * 255);
  }
  return out;
}

// ---------------------------------------------------------------------------
// THREE texture bundle
// ---------------------------------------------------------------------------

export interface ProceduralTextureOptions {
  /** Terrain layer edge size in texels. Default 256 (use 128 on low-end mobile). */
  readonly layerSize?: number;
  /** Noise tile edge size in texels. Default 128. */
  readonly noiseSize?: number;
  /** Deterministic seed. Default 1337. */
  readonly seed?: number;
  /** Anisotropic filtering level (the renderer clamps to the GPU max). Default 4. */
  readonly anisotropy?: number;
}

/** GPU-ready procedural textures shared by terrain, water and foliage materials. */
export interface ProceduralTextureSet {
  /** Albedo detail modulation per layer (centred on 0.5), linear colour space. */
  readonly albedoArray: THREE.DataArrayTexture;
  /** Tangent-space normals per layer, NoColorSpace. */
  readonly normalArray: THREE.DataArrayTexture;
  /** Roughness per layer (R8), NoColorSpace. */
  readonly roughnessArray: THREE.DataArrayTexture;
  /** 128×128 tileable RGBA noise (R fBm, G high-freq, B/A slope of R). */
  readonly noise: THREE.DataTexture;
  readonly layerSize: number;
  readonly noiseSize: number;
  readonly layerCount: number;
  /** True after {@link ProceduralTextureSet.dispose} has been called. */
  readonly disposed: boolean;
  /** Release all GPU textures in the set. */
  dispose(): void;
}

function configureRepeatingMipmapped(tex: THREE.Texture, anisotropy: number, colorSpace: string): void {
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = anisotropy;
  tex.colorSpace = colorSpace;
  tex.flipY = false;
  tex.unpackAlignment = 1;
  tex.needsUpdate = true;
}

/** Bake the full procedural texture set (CPU) and wrap it in THREE textures. */
export function createProceduralTextures(options: ProceduralTextureOptions = {}): ProceduralTextureSet {
  const anisotropy = Math.max(1, Math.round(options.anisotropy ?? 4));
  const seed = options.seed ?? 1337;
  const baked = bakeTerrainLayers({ size: options.layerSize ?? 256, seed });
  const noiseSize = Math.max(4, Math.round(options.noiseSize ?? 128));
  const noiseData = bakeNoiseTile({ size: noiseSize, seed: seed + 7 });

  const albedoArray = new THREE.DataArrayTexture(baked.albedo, baked.size, baked.size, baked.layers);
  albedoArray.format = THREE.RGBAFormat;
  albedoArray.type = THREE.UnsignedByteType;
  albedoArray.name = "astro.terrain.albedoArray";
  configureRepeatingMipmapped(albedoArray, anisotropy, THREE.LinearSRGBColorSpace);

  const normalArray = new THREE.DataArrayTexture(baked.normal, baked.size, baked.size, baked.layers);
  normalArray.format = THREE.RGBAFormat;
  normalArray.type = THREE.UnsignedByteType;
  normalArray.name = "astro.terrain.normalArray";
  configureRepeatingMipmapped(normalArray, anisotropy, THREE.NoColorSpace);

  const roughnessArray = new THREE.DataArrayTexture(baked.roughness, baked.size, baked.size, baked.layers);
  roughnessArray.format = THREE.RedFormat;
  roughnessArray.type = THREE.UnsignedByteType;
  roughnessArray.name = "astro.terrain.roughnessArray";
  configureRepeatingMipmapped(roughnessArray, anisotropy, THREE.NoColorSpace);

  const noise = new THREE.DataTexture(noiseData, noiseSize, noiseSize, THREE.RGBAFormat, THREE.UnsignedByteType);
  noise.name = "astro.noise128";
  configureRepeatingMipmapped(noise, anisotropy, THREE.NoColorSpace);

  let disposed = false;
  return {
    albedoArray,
    normalArray,
    roughnessArray,
    noise,
    layerSize: baked.size,
    noiseSize,
    layerCount: baked.layers,
    get disposed() {
      return disposed;
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      albedoArray.dispose();
      normalArray.dispose();
      roughnessArray.dispose();
      noise.dispose();
    },
  };
}

let sharedSet: ProceduralTextureSet | null = null;

/**
 * Lazily baked, shared default texture set used by all materials unless a
 * custom set is passed in their options. Baked once per page (~tens of ms).
 */
export function getDefaultProceduralTextures(): ProceduralTextureSet {
  if (!sharedSet || sharedSet.disposed) sharedSet = createProceduralTextures();
  return sharedSet;
}

/** Dispose the shared default set (e.g. on full engine shutdown). A later call re-bakes it. */
export function disposeDefaultProceduralTextures(): void {
  if (sharedSet) sharedSet.dispose();
  sharedSet = null;
}
