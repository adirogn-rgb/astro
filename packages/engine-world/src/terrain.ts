/**
 * Terrain: authoritative heightfield + water model implementing TerrainContract.
 * Headless (no Three.js / DOM).
 */
import type { BodyId, SimEvent } from "@astro/engine-core";
import {
  CHUNK_SIZE, NO_WATER_BODY, createHeightfield, type ChunkCoord, type HeightfieldData,
  type TerrainChunkDirtyPayload, type TerrainContract, type WaterBodyInfo, type WaterBodyKind,
} from "./types.js";
import { ChunkDirtyQueue } from "./dirtyQueue.js";

/** Per-tile water class stored in Terrain.waterClass. */
export const WATER_CLASS_NONE = 0, WATER_CLASS_SEA = 1, WATER_CLASS_LAKE = 2, WATER_CLASS_RIVER = 3;

export interface TerrainOptions {
  body?: BodyId;
  chunksX: number;
  chunksZ: number;
  tileSize?: number;
  seaLevel?: number;
  /** Minimum tiles for a navigable body (harbours, ships). Default 200. */
  minSeaTiles?: number;
}

export class Terrain implements TerrainContract {
  readonly body: BodyId;
  readonly data: HeightfieldData;
  readonly chunksX: number;
  readonly chunksZ: number;
  readonly minSeaTiles: number;
  /** Water surface height per tile (equals the terrain height on dry tiles). */
  readonly waterSurface: Float32Array;
  /** WATER_CLASS_* per tile. */
  readonly waterClass: Uint8Array;
  /** max(0, waterSurface - height) per tile. */
  readonly waterDepth: Float32Array;
  /** Wetness of dry ground near water in [0, 1] (1 at the waterline). Water tiles = 1. */
  readonly shoreWetness: Float32Array;
  /** Tile distance to the nearest water tile (0 on water, capped at 255). */
  readonly waterDistance: Uint8Array;
  readonly dirty: ChunkDirtyQueue;
  private readonly bodies = new Map<number, WaterBodyInfo>();
  private events: SimEvent[] = [];
  private tick = 0;
  private readonly queue: Int32Array;

  constructor(o: TerrainOptions) {
    this.body = o.body ?? "earth";
    this.chunksX = o.chunksX;
    this.chunksZ = o.chunksZ;
    this.minSeaTiles = o.minSeaTiles ?? 200;
    const w = o.chunksX * CHUNK_SIZE, d = o.chunksZ * CHUNK_SIZE, n = w * d;
    this.data = createHeightfield(w, d, o.tileSize ?? 1, o.seaLevel ?? 0);
    this.waterSurface = new Float32Array(n);
    this.waterClass = new Uint8Array(n);
    this.waterDepth = new Float32Array(n);
    this.shoreWetness = new Float32Array(n);
    this.waterDistance = new Uint8Array(n);
    this.dirty = new ChunkDirtyQueue(o.chunksX, o.chunksZ);
    this.queue = new Int32Array(n);
  }

  get width(): number { return this.data.width; }
  get depth(): number { return this.data.depth; }
  get waterBodies(): ReadonlyMap<number, WaterBodyInfo> { return this.bodies; }

  tileIndex(x: number, z: number): number {
    if (x < 0 || z < 0 || x >= this.data.width || z >= this.data.depth) return -1;
    return (z | 0) * this.data.width + (x | 0);
  }

  chunkOf(x: number, z: number): ChunkCoord {
    return { cx: Math.floor(x / CHUNK_SIZE), cz: Math.floor(z / CHUNK_SIZE) };
  }

  /** Height at an integer tile, clamped to the map. */
  heightAt(x: number, z: number): number {
    const w = this.data.width, d = this.data.depth;
    const xi = x < 0 ? 0 : x >= w ? w - 1 : x | 0;
    const zi = z < 0 ? 0 : z >= d ? d - 1 : z | 0;
    return this.data.heights[zi * w + xi]!;
  }

  /** Bilinear height at continuous tile coordinates (clamped). */
  sampleHeight(x: number, z: number): number {
    const x0 = Math.floor(x), z0 = Math.floor(z);
    const fx = x - x0, fz = z - z0;
    const a = this.heightAt(x0, z0), b = this.heightAt(x0 + 1, z0);
    const c = this.heightAt(x0, z0 + 1), e = this.heightAt(x0 + 1, z0 + 1);
    return (a + (b - a) * fx) * (1 - fz) + (c + (e - c) * fx) * fz;
  }

  /** Recompute slope for all tiles (central differences, rise/run). */
  recomputeSlope(): void {
    const { width: w, depth: d, heights, slope, tileSize } = this.data;
    const inv = 1 / (2 * tileSize);
    for (let z = 0; z < d; z++) {
      for (let x = 0; x < w; x++) {
        const dx = (this.heightAt(x + 1, z) - this.heightAt(x - 1, z)) * inv;
        const dz = (this.heightAt(x, z + 1) - this.heightAt(x, z - 1)) * inv;
        slope[z * w + x] = Math.sqrt(dx * dx + dz * dz);
      }
    }
    void heights;
  }

  /**
   * Reclassify water after edits, flood-fill connected water bodies
   * (waterBodyId + areaTiles) and recompute depth / shore wetness.
   */
  rebuildWaterBodies(): void {
    const { width: w, depth: d, heights, seaLevel, waterBodyId } = this.data;
    const n = w * d;
    const cls = this.waterClass, surf = this.waterSurface;
    for (let i = 0; i < n; i++) {
      const h = heights[i]!;
      const c = cls[i]!;
      if ((c === WATER_CLASS_LAKE || c === WATER_CLASS_RIVER) && h < surf[i]! - 0.01) continue;
      if (h < seaLevel) { cls[i] = WATER_CLASS_SEA; surf[i] = seaLevel; }
      else { cls[i] = WATER_CLASS_NONE; surf[i] = h; }
    }
    waterBodyId.fill(NO_WATER_BODY);
    this.bodies.clear();
    const q = this.queue;
    let nextId = 1;
    for (let s = 0; s < n; s++) {
      const c = cls[s]!;
      if (c === WATER_CLASS_NONE || waterBodyId[s] !== NO_WATER_BODY) continue;
      const id = nextId < 65535 ? nextId++ : 65535;
      let qh = 0, qt = 0, area = 0, edge = false, surfSum = 0;
      q[qt++] = s; waterBodyId[s] = id;
      while (qh < qt) {
        const i = q[qh++]!;
        area++; surfSum += surf[i]!;
        const x = i % w, z = (i - x) / w;
        if (x === 0 || z === 0 || x === w - 1 || z === d - 1) edge = true;
        if (x > 0 && cls[i - 1] === c && waterBodyId[i - 1] === NO_WATER_BODY) { waterBodyId[i - 1] = id; q[qt++] = i - 1; }
        if (x < w - 1 && cls[i + 1] === c && waterBodyId[i + 1] === NO_WATER_BODY) { waterBodyId[i + 1] = id; q[qt++] = i + 1; }
        if (z > 0 && cls[i - w] === c && waterBodyId[i - w] === NO_WATER_BODY) { waterBodyId[i - w] = id; q[qt++] = i - w; }
        if (z < d - 1 && cls[i + w] === c && waterBodyId[i + w] === NO_WATER_BODY) { waterBodyId[i + w] = id; q[qt++] = i + w; }
      }
      let kind: WaterBodyKind;
      if (c === WATER_CLASS_RIVER) kind = "river";
      else if (c === WATER_CLASS_SEA && edge) kind = area >= this.minSeaTiles * 4 ? "ocean" : "sea";
      else kind = area >= 30 ? "lake" : "pond";
      const existing = this.bodies.get(id);
      if (existing) { existing.areaTiles += area; continue; }
      this.bodies.set(id, {
        id, kind, areaTiles: area, surfaceLevel: surfSum / area,
        connectsToOcean: c === WATER_CLASS_SEA && edge,
        navigable: kind !== "river" && kind !== "pond" && area >= this.minSeaTiles,
      });
    }
    this.recomputeWaterDerived();
  }

  /** Recompute waterDepth, waterDistance and shoreWetness from the current water classes. */
  recomputeWaterDerived(): void {
    const { width: w, depth: d, heights } = this.data;
    const n = w * d;
    const dist = this.waterDistance, q = this.queue;
    let qt = 0, qh = 0;
    for (let i = 0; i < n; i++) {
      const water = this.waterClass[i] !== WATER_CLASS_NONE;
      this.waterDepth[i] = water ? Math.max(0, this.waterSurface[i]! - heights[i]!) : 0;
      if (water) { dist[i] = 0; q[qt++] = i; } else dist[i] = 255;
    }
    while (qh < qt) {
      const i = q[qh++]!;
      const nd = dist[i]! + 1;
      if (nd >= 255) continue;
      const x = i % w, z = (i - x) / w;
      if (x > 0 && dist[i - 1]! > nd) { dist[i - 1] = nd; q[qt++] = i - 1; }
      if (x < w - 1 && dist[i + 1]! > nd) { dist[i + 1] = nd; q[qt++] = i + 1; }
      if (z > 0 && dist[i - w]! > nd) { dist[i - w] = nd; q[qt++] = i - w; }
      if (z < d - 1 && dist[i + w]! > nd) { dist[i + w] = nd; q[qt++] = i + w; }
    }
    for (let i = 0; i < n; i++) {
      const dd = dist[i]!;
      if (dd === 0) { this.shoreWetness[i] = 1; continue; }
      // Closer and lower ground (relative to the nearby water) gets wetter.
      const above = Math.max(0, heights[i]! - this.data.seaLevel);
      this.shoreWetness[i] = Math.exp(-(dd - 1) / 2.2) * Math.max(0, 1 - above * 0.12);
    }
  }

  /**
   * Raise (delta > 0) or lower terrain with a smooth circular brush, then
   * update slope/water and mark affected chunks dirty (god powers, levelling).
   */
  applyBrush(cx: number, cz: number, radius: number, delta: number): void {
    const { width: w, depth: d, heights } = this.data;
    const x0 = Math.max(0, Math.floor(cx - radius)), x1 = Math.min(w - 1, Math.ceil(cx + radius));
    const z0 = Math.max(0, Math.floor(cz - radius)), z1 = Math.min(d - 1, Math.ceil(cz + radius));
    for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) {
      const r = Math.hypot(x - cx, z - cz) / radius;
      if (r >= 1) continue;
      const fall = 0.5 + 0.5 * Math.cos(Math.PI * r);
      heights[z * w + x] = heights[z * w + x]! + delta * fall;
    }
    this.recomputeSlope();
    this.rebuildWaterBodies();
    this.dirty.markRadiusDirty(cx, cz, radius, { heights: true, water: true, biomes: true });
    const chunks: ChunkCoord[] = [];
    const r = radius + 1;
    for (let z = Math.floor((cz - r) / CHUNK_SIZE); z <= Math.floor((cz + r) / CHUNK_SIZE); z++)
      for (let x = Math.floor((cx - r) / CHUNK_SIZE); x <= Math.floor((cx + r) / CHUNK_SIZE); x++)
        if (x >= 0 && z >= 0 && x < this.chunksX && z < this.chunksZ) chunks.push({ cx: x, cz: z });
    const payload: TerrainChunkDirtyPayload = { chunks };
    this.events.push({ type: "terrain:chunk-dirty", tick: this.tick++, payload });
  }

  drainEvents(): SimEvent[] {
    const e = this.events;
    this.events = [];
    return e;
  }
}
