/**
 * Procedural 3D heightmap world generator (deterministic from seed).
 *
 * Pipeline: continental mask + domain-warped fBM + ridged mountains →
 * thermal erosion → droplet hydraulic erosion → smoothing → priority-flood
 * drainage (lakes + rivers carved to the sea) → slope → moisture/temperature →
 * biomes → water bodies (waterBodyId/areaTiles) + waterDepth/shoreWetness.
 *
 * Headless: no Three.js, no DOM.
 */
import { createPrng, hashSeed, type BodyId } from "@astro/engine-core";
import { BiomeId, CHUNK_SIZE } from "./types.js";
import { SimplexNoise2D } from "./noise.js";
import { Terrain, WATER_CLASS_LAKE, WATER_CLASS_NONE, WATER_CLASS_RIVER, WATER_CLASS_SEA } from "./terrain.js";

export interface WorldGenOptions {
  seed: number | string;
  body?: BodyId;
  /** Chunks along X (default 8 → 256 tiles). */
  chunksX?: number;
  /** Chunks along Z (default 8 → 256 tiles). */
  chunksZ?: number;
  tileSize?: number;
  seaLevel?: number;
  /** Peak land height in world units (default 28). */
  heightScale?: number;
  /** Deepest ocean in world units below sea level (default 14). */
  oceanDepth?: number;
  /** Hydraulic erosion droplets (default 0.5 per tile). */
  erosionDroplets?: number;
  /** Flow accumulation (tiles) needed to form a river (default tiles/360). */
  riverThreshold?: number;
  minSeaTiles?: number;
}

export interface GeneratedWorld {
  readonly seed: number;
  readonly terrain: Terrain;
  /** 1 where a river was carved. */
  readonly riverMask: Uint8Array;
  /** Drainage flow accumulation (upstream tile count) per tile. */
  readonly flow: Float32Array;
  /** Temperature in [0, 1] per tile. */
  readonly temperature: Float32Array;
  readonly heightScale: number;
}

const clamp01 = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : v);
const smoothstep = (a: number, b: number, v: number): number => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/** Generate a complete world. Same options → bit-identical result. */
export function generateWorld(options: WorldGenOptions): GeneratedWorld {
  const seed = typeof options.seed === "string" ? hashSeed(options.seed) : options.seed >>> 0;
  const chunksX = options.chunksX ?? 8, chunksZ = options.chunksZ ?? 8;
  const hs = options.heightScale ?? 28;
  const oceanDepth = options.oceanDepth ?? 14;
  const terrain = new Terrain({
    body: options.body ?? "earth", chunksX, chunksZ,
    tileSize: options.tileSize ?? 1, seaLevel: options.seaLevel ?? 0,
    ...(options.minSeaTiles !== undefined ? { minSeaTiles: options.minSeaTiles } : {}),
  });
  const data = terrain.data;
  const { width: w, depth: d, heights } = data;
  const sea = data.seaLevel;
  const n = w * d;
  const rng = createPrng(seed);
  const base = new SimplexNoise2D(rng.fork(1));
  const warp = new SimplexNoise2D(rng.fork(2));
  const mtn = new SimplexNoise2D(rng.fork(3));
  const misc = new SimplexNoise2D(rng.fork(4));

  // --- 1. Continents ---------------------------------------------------------
  const centers: { x: number; z: number; r: number; s: number }[] = [];
  const nCont = rng.nextInt(2, 4);
  for (let i = 0; i < nCont; i++) centers.push({ x: rng.nextRange(0.22, 0.78), z: rng.nextRange(0.22, 0.78), r: rng.nextRange(0.2, 0.34), s: rng.nextRange(0.8, 1.1) });
  const nIsles = rng.nextInt(3, 7);
  for (let i = 0; i < nIsles; i++) centers.push({ x: rng.nextRange(0.1, 0.9), z: rng.nextRange(0.1, 0.9), r: rng.nextRange(0.05, 0.1), s: rng.nextRange(0.6, 0.9) });
  const freq = 3.2 / 256;
  for (let z = 0; z < d; z++) {
    for (let x = 0; x < w; x++) {
      const nx = x / w, nz = z / d;
      const wx = warp.fbm(x * freq * 0.7, z * freq * 0.7, 3) * 0.08;
      const wz = warp.fbm(x * freq * 0.7 + 50, z * freq * 0.7 + 50, 3) * 0.08;
      let mask = 0;
      for (const c of centers) {
        const dist = Math.hypot(nx + wx - c.x, nz + wz - c.z) / c.r;
        mask = Math.max(mask, c.s * (1 - smoothstep(0.35, 1.15, dist)));
      }
      const edge = Math.min(nx, 1 - nx, nz, 1 - nz);
      const edgeMask = smoothstep(0.0, 0.1, edge);
      const detail = base.fbm((x + wx * 300) * freq, (z + wz * 300) * freq, 6);
      let e = (mask * 0.95 - 0.42 + detail * 0.42) * edgeMask - (1 - edgeMask) * 0.5;
      if (e > 0) {
        const ridge = mtn.ridged(x * freq * 1.3, z * freq * 1.3, 5);
        const range = smoothstep(0.05, 0.45, mtn.fbm(x * freq * 0.5 + 99, z * freq * 0.5 - 37, 3) * 0.5 + 0.5);
        e = Math.pow(e, 1.25) * 0.75 + ridge * range * smoothstep(0.0, 0.25, e) * 0.85;
        heights[z * w + x] = sea + e * hs;
      } else {
        heights[z * w + x] = sea + Math.max(-1, e / 0.5) * oceanDepth;
      }
    }
  }

  // --- 2. Thermal erosion -----------------------------------------------------
  const talus = 1.1 * data.tileSize;
  for (let it = 0; it < 5; it++) {
    for (let z = 1; z < d - 1; z++) for (let x = 1; x < w - 1; x++) {
      const i = z * w + x;
      const h = heights[i]!;
      let maxD = 0, mi = -1;
      const n4 = [i - 1, i + 1, i - w, i + w];
      for (const j of n4) { const dd = h - heights[j]!; if (dd > maxD) { maxD = dd; mi = j; } }
      if (mi >= 0 && maxD > talus) {
        const move = (maxD - talus) * 0.4;
        heights[i] = h - move;
        heights[mi] = heights[mi]! + move;
      }
    }
  }

  // --- 3. Hydraulic droplet erosion ------------------------------------------
  const drops = options.erosionDroplets ?? Math.floor(n * 0.5);
  const er = rng.fork(5);
  const inertia = 0.05, capacityK = 4, minCap = 0.01, erodeK = 0.3, depositK = 0.3, evap = 0.02, gravity = 4;
  for (let k = 0; k < drops; k++) {
    let px = er.nextRange(1, w - 2), pz = er.nextRange(1, d - 2);
    let dx = 0, dz = 0, speed = 1, water = 1, sediment = 0;
    for (let step = 0; step < 36; step++) {
      const xi = px | 0, zi = pz | 0;
      if (xi < 1 || zi < 1 || xi >= w - 2 || zi >= d - 2) break;
      const fx = px - xi, fz = pz - zi;
      const i = zi * w + xi;
      const h00 = heights[i]!, h10 = heights[i + 1]!, h01 = heights[i + w]!, h11 = heights[i + w + 1]!;
      if (h00 < sea - 1) break; // reached the sea
      const gx = (h10 - h00) * (1 - fz) + (h11 - h01) * fz;
      const gz = (h01 - h00) * (1 - fx) + (h11 - h10) * fx;
      const hOld = h00 * (1 - fx) * (1 - fz) + h10 * fx * (1 - fz) + h01 * (1 - fx) * fz + h11 * fx * fz;
      dx = dx * inertia - gx * (1 - inertia);
      dz = dz * inertia - gz * (1 - inertia);
      const len = Math.hypot(dx, dz);
      if (len < 1e-6) break;
      dx /= len; dz /= len;
      px += dx; pz += dz;
      const nxi = px | 0, nzi = pz | 0;
      if (nxi < 1 || nzi < 1 || nxi >= w - 2 || nzi >= d - 2) break;
      const hNew = terrain.sampleHeight(px, pz);
      const dh = hNew - hOld;
      const cap = Math.max(-dh * speed * water * capacityK, minCap);
      const w00 = (1 - fx) * (1 - fz), w10 = fx * (1 - fz), w01 = (1 - fx) * fz, w11 = fx * fz;
      if (sediment > cap || dh > 0) {
        const amt = dh > 0 ? Math.min(dh, sediment) : (sediment - cap) * depositK;
        sediment -= amt;
        heights[i] = h00 + amt * w00; heights[i + 1] = h10 + amt * w10;
        heights[i + w] = h01 + amt * w01; heights[i + w + 1] = h11 + amt * w11;
      } else {
        const amt = Math.min((cap - sediment) * erodeK, -dh);
        sediment += amt;
        heights[i] = h00 - amt * w00; heights[i + 1] = h10 - amt * w10;
        heights[i + w] = h01 - amt * w01; heights[i + w + 1] = h11 - amt * w11;
      }
      speed = Math.sqrt(Math.max(0, speed * speed - dh * gravity));
      water *= 1 - evap;
    }
  }

  // --- 4. Smoothing (removes spikes left by erosion) --------------------------
  const tmp = new Float32Array(n);
  for (let pass = 0; pass < 2; pass++) {
    for (let z = 0; z < d; z++) for (let x = 0; x < w; x++) {
      let s = 0;
      for (let oz = -1; oz <= 1; oz++) for (let ox = -1; ox <= 1; ox++) s += terrain.heightAt(x + ox, z + oz) * (ox === 0 && oz === 0 ? 4 : ox === 0 || oz === 0 ? 2 : 1);
      tmp[z * w + x] = s / 16;
    }
    const keep = pass === 0 ? 0.35 : 0.6;
    for (let i = 0; i < n; i++) heights[i] = heights[i]! * keep + tmp[i]! * (1 - keep);
  }

  // --- 5. Priority-flood drainage, lakes and rivers ---------------------------
  const filled = new Float32Array(n);
  const receiver = new Int32Array(n).fill(-1);
  const order = new Int32Array(n);
  const visited = new Uint8Array(n);
  const heap = new MinHeap(n, filled);
  const eps = 1e-3;
  for (let i = 0; i < n; i++) {
    const x = i % w, z = (i - x) / w;
    if (heights[i]! < sea || x === 0 || z === 0 || x === w - 1 || z === d - 1) {
      filled[i] = heights[i]!; visited[i] = 1; heap.push(i);
    }
  }
  let oc = 0;
  while (heap.size > 0) {
    const c = heap.pop();
    order[oc++] = c;
    const x = c % w, z = (c - x) / w;
    for (let k = 0; k < 4; k++) {
      const nx = x + (k === 0 ? -1 : k === 1 ? 1 : 0), nz = z + (k === 2 ? -1 : k === 3 ? 1 : 0);
      if (nx < 0 || nz < 0 || nx >= w || nz >= d) continue;
      const j = nz * w + nx;
      if (visited[j]) continue;
      visited[j] = 1;
      filled[j] = Math.max(heights[j]!, filled[c]! + eps);
      receiver[j] = c;
      heap.push(j);
    }
  }
  const flow = new Float32Array(n).fill(1);
  for (let k = oc - 1; k >= 0; k--) {
    const i = order[k]!;
    const r = receiver[i]!;
    if (r >= 0) flow[r] = flow[r]! + flow[i]!;
  }

  const cls = terrain.waterClass, surf = terrain.waterSurface;
  for (let i = 0; i < n; i++) {
    if (heights[i]! < sea) { cls[i] = WATER_CLASS_SEA; surf[i] = sea; } else { cls[i] = WATER_CLASS_NONE; surf[i] = heights[i]!; }
  }
  // Lakes: connected depressions deeper than 0.6 with enough area; small pits get filled.
  const comp = new Int32Array(n).fill(-1);
  const q = new Int32Array(n);
  for (let s = 0; s < n; s++) {
    if (comp[s] !== -1 || cls[s] !== WATER_CLASS_NONE || filled[s]! - heights[s]! < 0.05) continue;
    let qh = 0, qt = 0, maxDepth = 0, level = 0;
    q[qt++] = s; comp[s] = s;
    while (qh < qt) {
      const i = q[qh++]!;
      maxDepth = Math.max(maxDepth, filled[i]! - heights[i]!);
      level = Math.max(level, filled[i]!);
      const x = i % w, z = (i - x) / w;
      const nb = [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, z > 0 ? i - w : -1, z < d - 1 ? i + w : -1];
      for (const j of nb) {
        if (j < 0 || comp[j] !== -1 || cls[j] !== WATER_CLASS_NONE || filled[j]! - heights[j]! < 0.05) continue;
        comp[j] = s; q[qt++] = j;
      }
    }
    const isLake = qt >= 12 && maxDepth > 0.6;
    for (let k = 0; k < qt; k++) {
      const i = q[k]!;
      if (isLake) { cls[i] = WATER_CLASS_LAKE; surf[i] = level; }
      else { heights[i] = filled[i]!; surf[i] = heights[i]!; }
    }
  }
  // Rivers: carve beds along high-flow drainage paths toward the sea / lakes.
  const riverMask = new Uint8Array(n);
  const threshold = options.riverThreshold ?? Math.max(40, Math.floor(n / 360));
  for (let k = 0; k < oc; k++) {
    const i = order[k]!;
    if (cls[i] !== WATER_CLASS_NONE || flow[i]! < threshold) continue;
    const depth = Math.min(2.2, 0.35 + 0.3 * Math.log2(flow[i]! / threshold + 1));
    const top = Math.max(filled[i]!, heights[i]!);
    const bed = Math.min(heights[i]!, top - depth);
    heights[i] = Math.max(bed, sea - 0.5);
    surf[i] = Math.max(heights[i]! + 0.15, top - depth * 0.35);
    const rcv = receiver[i]!;
    if (rcv >= 0 && cls[rcv] !== WATER_CLASS_NONE) surf[i] = Math.max(surf[i]!, surf[rcv]!);
    cls[i] = WATER_CLASS_RIVER;
    riverMask[i] = 1;
    if (flow[i]! > threshold * 6) {
      const x = i % w, z = (i - x) / w;
      const nb = [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, z > 0 ? i - w : -1, z < d - 1 ? i + w : -1];
      for (const j of nb) if (j >= 0 && cls[j] === WATER_CLASS_NONE) heights[j] = Math.min(heights[j]!, surf[i]! + 0.25);
    }
  }
  // River tiles whose bed ended below sea level just become sea.
  for (let i = 0; i < n; i++) if (cls[i] === WATER_CLASS_RIVER && surf[i]! <= sea + 0.05) { cls[i] = WATER_CLASS_SEA; surf[i] = sea; }

  // --- 6. Slope, water bodies, distances --------------------------------------
  terrain.recomputeSlope();
  terrain.rebuildWaterBodies();

  // Distance to sea only (for beaches).
  const seaDist = new Uint8Array(n).fill(255);
  {
    let qh = 0, qt = 0;
    for (let i = 0; i < n; i++) if (cls[i] === WATER_CLASS_SEA) { seaDist[i] = 0; q[qt++] = i; }
    while (qh < qt) {
      const i = q[qh++]!;
      const nd = seaDist[i]! + 1;
      if (nd > 20) continue;
      const x = i % w, z = (i - x) / w;
      const nb = [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, z > 0 ? i - w : -1, z < d - 1 ? i + w : -1];
      for (const j of nb) if (j >= 0 && seaDist[j]! > nd) { seaDist[j] = nd; q[qt++] = j; }
    }
  }

  // --- 7. Moisture, temperature, biomes ---------------------------------------
  const temperature = new Float32Array(n);
  const { moisture, slope, biomeIds } = data;
  const wd = terrain.waterDistance;
  for (let z = 0; z < d; z++) for (let x = 0; x < w; x++) {
    const i = z * w + x;
    const above = Math.max(0, heights[i]! - sea);
    const lat = Math.abs(z / d - 0.5) * 2;
    const t = clamp01(1.02 - lat * 0.85 - (above / hs) * 0.65 + misc.fbm(x * 0.012, z * 0.012, 3) * 0.12);
    temperature[i] = t;
    const baseM = 0.42 + misc.fbm(x * 0.009 + 200, z * 0.009 - 70, 4) * 0.38;
    const m = clamp01(baseM + 0.38 * Math.exp(-wd[i]! / 9) + (riverMask[i] ? 0.2 : 0) - (above / hs) * 0.15);
    moisture[i] = m;
    const c = cls[i]!;
    let b: BiomeId;
    if (c !== WATER_CLASS_NONE) {
      const depth = terrain.waterDepth[i]!;
      b = c === WATER_CLASS_RIVER ? BiomeId.ShallowWater : depth > 8 ? BiomeId.DeepOcean : depth > 2.5 ? BiomeId.Ocean : BiomeId.ShallowWater;
    } else if (above > hs * 0.85 || (t < 0.1 && above > 2)) b = BiomeId.Snow;
    else if (slope[i]! > 1.75) b = BiomeId.Rock;
    else if (above > hs * 0.55) b = BiomeId.Mountain;
    else if (above < 1.1 && seaDist[i]! <= 3 && slope[i]! < 0.6) b = BiomeId.Beach;
    else if (t < 0.2) b = BiomeId.Tundra;
    else if (t < 0.36) b = m > 0.45 ? BiomeId.Taiga : BiomeId.Tundra;
    else if (m > 0.86 && slope[i]! < 0.12) b = BiomeId.Wetland;
    else if (t > 0.74) b = m < 0.28 ? BiomeId.Desert : m < 0.5 ? BiomeId.Savanna : m > 0.7 ? BiomeId.Rainforest : BiomeId.Forest;
    else b = m < 0.3 ? BiomeId.Steppe : m < 0.55 ? BiomeId.Grassland : BiomeId.Forest;
    biomeIds[i] = b;
  }
  void CHUNK_SIZE;
  return { seed, terrain, riverMask, flow, temperature, heightScale: hs };
}

/** Binary min-heap of tile indices keyed by an external Float32Array. */
class MinHeap {
  private readonly items: Int32Array;
  size = 0;
  constructor(capacity: number, private readonly key: Float32Array) {
    this.items = new Int32Array(capacity);
  }
  push(v: number): void {
    const a = this.items, key = this.key;
    let i = this.size++;
    a[i] = v;
    const kv = key[v]!;
    while (i > 0) {
      const p = (i - 1) >> 1;
      const pv = a[p]!;
      if (key[pv]! <= kv) break;
      a[i] = pv; i = p;
    }
    a[i] = v;
  }
  pop(): number {
    const a = this.items, key = this.key;
    const top = a[0]!;
    const last = a[--this.size]!;
    if (this.size > 0) {
      let i = 0;
      const kl = key[last]!;
      for (;;) {
        const l = i * 2 + 1;
        if (l >= this.size) break;
        const r = l + 1;
        const c = r < this.size && key[a[r]!]! < key[a[l]!]! ? r : l;
        if (key[a[c]!]! >= kl) break;
        a[i] = a[c]!; i = c;
      }
      a[i] = last;
    }
    return top;
  }
}
