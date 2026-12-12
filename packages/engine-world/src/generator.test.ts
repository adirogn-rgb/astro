import { describe, expect, it } from "vitest";
import { generateWorld } from "./generator.js";
import { ChunkDirtyQueue } from "./dirtyQueue.js";
import { SimplexNoise2D } from "./noise.js";
import { BiomeId, NO_WATER_BODY } from "./types.js";
import { WATER_CLASS_NONE, WATER_CLASS_RIVER, WATER_CLASS_SEA } from "./terrain.js";

const worldA = generateWorld({ seed: 1234 });
const worldA2 = generateWorld({ seed: 1234 });
const worldB = generateWorld({ seed: 98765 });

describe("SimplexNoise2D", () => {
  it("is deterministic and bounded", () => {
    const a = new SimplexNoise2D(7), b = new SimplexNoise2D(7), c = new SimplexNoise2D(8);
    let diff = 0;
    for (let i = 0; i < 500; i++) {
      const x = i * 0.137, y = i * 0.071;
      const v = a.noise(x, y);
      expect(v).toBe(b.noise(x, y));
      expect(Math.abs(v)).toBeLessThanOrEqual(1.01);
      diff += Math.abs(v - c.noise(x, y));
      const r = a.ridged(x, y);
      expect(r).toBeGreaterThanOrEqual(0);
      expect(r).toBeLessThanOrEqual(1);
    }
    expect(diff).toBeGreaterThan(1);
  });
});

describe("generateWorld", () => {
  const t = worldA.terrain;
  const { width: w, depth: d, heights, slope, moisture, biomeIds, waterBodyId } = t.data;

  it("defaults to 256x256 tiles in 8x8 chunks", () => {
    expect(w).toBe(256); expect(d).toBe(256);
    expect(t.chunksX).toBe(8); expect(t.chunksZ).toBe(8);
  });

  it("is deterministic for the same seed", () => {
    const b = worldA2.terrain.data;
    expect(b.heights).toEqual(heights);
    expect(b.biomeIds).toEqual(biomeIds);
    expect(b.waterBodyId).toEqual(waterBodyId);
  });

  it("differs for different seeds", () => {
    const b = worldB.terrain.data.heights;
    let diff = 0;
    for (let i = 0; i < heights.length; i++) diff += Math.abs(heights[i]! - b[i]!);
    expect(diff / heights.length).toBeGreaterThan(1);
  });

  it("produces finite heights, land and ocean, ocean at the map edge", () => {
    let land = 0;
    for (let i = 0; i < heights.length; i++) {
      expect(Number.isFinite(heights[i]!)).toBe(true);
      if (heights[i]! >= t.data.seaLevel) land++;
    }
    const frac = land / heights.length;
    expect(frac).toBeGreaterThan(0.15);
    expect(frac).toBeLessThan(0.8);
    expect(t.waterClass[0]).toBe(WATER_CLASS_SEA);
    expect(t.waterClass[w * d - 1]).toBe(WATER_CLASS_SEA);
    let max = -Infinity;
    for (const h of heights) max = Math.max(max, h);
    expect(max).toBeGreaterThan(8);
    expect(max).toBeLessThan(60);
  });

  it("has smooth terrain without spikes", () => {
    let spikes = 0;
    for (let z = 1; z < d - 1; z++) for (let x = 1; x < w - 1; x++) {
      const i = z * w + x;
      const avg = (heights[i - 1]! + heights[i + 1]! + heights[i - w]! + heights[i + w]!) / 4;
      if (Math.abs(heights[i]! - avg) > 3) spikes++;
    }
    expect(spikes).toBeLessThan(w * d * 0.001);
  });

  it("computes valid slope and moisture", () => {
    for (let i = 0; i < slope.length; i++) {
      expect(slope[i]!).toBeGreaterThanOrEqual(0);
      expect(Number.isFinite(slope[i]!)).toBe(true);
      expect(moisture[i]!).toBeGreaterThanOrEqual(0);
      expect(moisture[i]!).toBeLessThanOrEqual(1);
    }
  });

  it("assigns consistent biomes", () => {
    const seen = new Set<number>();
    const valid = new Set(Object.values(BiomeId).filter((v) => typeof v === "number"));
    for (let i = 0; i < biomeIds.length; i++) {
      const b = biomeIds[i]!;
      expect(valid.has(b)).toBe(true);
      seen.add(b);
      const water = t.waterClass[i] !== WATER_CLASS_NONE;
      const waterBiome = b === BiomeId.DeepOcean || b === BiomeId.Ocean || b === BiomeId.ShallowWater;
      expect(water).toBe(waterBiome);
    }
    expect(seen.size).toBeGreaterThanOrEqual(7);
    expect(seen.has(BiomeId.Forest) || seen.has(BiomeId.Taiga) || seen.has(BiomeId.Rainforest)).toBe(true);
  });

  it("flood-fills water bodies with correct ids and areas", () => {
    const counts = new Map<number, number>();
    for (let i = 0; i < waterBodyId.length; i++) {
      const id = waterBodyId[i]!;
      const water = t.waterClass[i] !== WATER_CLASS_NONE;
      expect(id !== NO_WATER_BODY).toBe(water);
      if (id !== NO_WATER_BODY) counts.set(id, (counts.get(id) ?? 0) + 1);
    }
    expect(counts.size).toBe(t.waterBodies.size);
    for (const [id, area] of counts) expect(t.waterBodies.get(id)!.areaTiles).toBe(area);
    const ocean = t.waterBodies.get(waterBodyId[0]!)!;
    expect(ocean.kind).toBe("ocean");
    expect(ocean.connectsToOcean).toBe(true);
    expect(ocean.navigable).toBe(true);
    for (let i = 0; i < waterBodyId.length; i++) if (t.waterClass[i] !== WATER_CLASS_NONE) expect(t.waterDepth[i]!).toBeGreaterThanOrEqual(0);
  });

  it("carves rivers that drain downhill toward the sea", () => {
    let rivers = 0;
    for (let i = 0; i < worldA.riverMask.length; i++) if (worldA.riverMask[i]) rivers++;
    expect(rivers).toBeGreaterThan(20);
    // River water surfaces must have a lower-or-equal water neighbour (no dead-end uphill basins).
    for (let i = 0; i < t.waterClass.length; i++) {
      if (t.waterClass[i] !== WATER_CLASS_RIVER) continue;
      const x = i % w, z = (i - x) / w;
      let ok = false;
      for (const j of [i - 1, i + 1, i - w, i + w]) {
        if (j < 0 || j >= w * d || (j === i - 1 && x === 0) || (j === i + 1 && x === w - 1)) continue;
        if (t.waterClass[j] !== WATER_CLASS_NONE && t.waterSurface[j]! <= t.waterSurface[i]! + 1e-3) ok = true;
      }
      expect(ok).toBe(true);
    }
    // Rivers raise local moisture.
    let mr = 0, nr = 0, ml = 0, nl = 0;
    for (let i = 0; i < moisture.length; i++) {
      if (worldA.riverMask[i]) { mr += moisture[i]!; nr++; } else if (t.waterClass[i] === WATER_CLASS_NONE) { ml += moisture[i]!; nl++; }
    }
    expect(mr / nr).toBeGreaterThan(ml / nl);
  });

  it("computes shore wetness and supports terrain edits with dirty chunks + events", () => {
    const e = generateWorld({ seed: 5, erosionDroplets: 2000 });
    const tt = e.terrain;
    for (const v of tt.shoreWetness) { expect(v).toBeGreaterThanOrEqual(0); expect(v).toBeLessThanOrEqual(1); }
    tt.dirty.clear();
    const before = tt.sampleHeight(100, 100);
    tt.applyBrush(100, 100, 6, 10);
    expect(tt.sampleHeight(100, 100)).toBeGreaterThan(before + 9);
    expect(tt.dirty.size).toBeGreaterThan(0);
    const ev = tt.drainEvents();
    expect(ev[0]!.type).toBe("terrain:chunk-dirty");
    expect(tt.drainEvents().length).toBe(0);
    // Dig a deep hole below sea level inland → becomes water.
    tt.applyBrush(128, 128, 5, -80);
    const id = tt.data.waterBodyId[128 * 256 + 128]!;
    expect(id).not.toBe(NO_WATER_BODY);
  });

  it("bilinear sampleHeight matches tiles and clamps", () => {
    expect(t.sampleHeight(10, 20)).toBeCloseTo(heights[20 * w + 10]!, 5);
    expect(Number.isFinite(t.sampleHeight(-50, 9999))).toBe(true);
    expect(t.tileIndex(-1, 0)).toBe(-1);
    expect(t.chunkOf(65, 31)).toEqual({ cx: 2, cz: 0 });
  });
});

describe("ChunkDirtyQueue", () => {
  it("deduplicates and merges flags in FIFO order", () => {
    const q = new ChunkDirtyQueue(8, 8);
    q.markDirty({ cx: 1, cz: 1 }, { heights: true });
    q.markDirty({ cx: 2, cz: 1 }, { water: true });
    q.markDirty({ cx: 1, cz: 1 }, { biomes: true });
    q.markDirty({ cx: 99, cz: 0 }, { heights: true });
    expect(q.size).toBe(2);
    const all = q.drain();
    expect(all[0]!.coord).toEqual({ cx: 1, cz: 1 });
    expect(all[0]!.flags).toEqual({ heights: true, biomes: true, water: false, occupancy: false });
    expect(all[1]!.flags.water).toBe(true);
    expect(q.size).toBe(0);
  });

  it("marks tiles and radii (including shared edges)", () => {
    const q = new ChunkDirtyQueue(8, 8);
    q.markTileDirty(33, 70, { heights: true });
    expect(q.isDirty(1, 2)).toBe(true);
    q.clear();
    q.markRadiusDirty(32, 32, 2, { heights: true });
    expect(q.size).toBe(4);
    q.clear();
    q.markRadiusDirty(16, 16, 3, { heights: true });
    expect(q.size).toBe(1);
  });

  it("drainBudget respects time budget but always makes progress", () => {
    const q = new ChunkDirtyQueue(8, 8);
    for (let i = 0; i < 10; i++) q.markDirty({ cx: i % 8, cz: Math.floor(i / 8) }, { heights: true });
    let clock = 0;
    const now = () => (clock += 1);
    const first = q.drainBudget(3, now);
    expect(first.length).toBe(3);
    expect(q.size).toBe(7);
    expect(q.drainBudget(0, now).length).toBe(1);
    expect(q.drain().length).toBe(6);
    q.markDirty({ cx: 0, cz: 0 }, { heights: true });
    expect(q.size).toBe(1);
  });
});
