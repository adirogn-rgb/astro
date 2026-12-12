import { describe, expect, it } from "vitest";
import { SpatialHashGrid } from "./spatialHash.js";
import { createPrng } from "./prng.js";

const grid = () => new SpatialHashGrid({ cellSize: 4, width: 64, depth: 64, capacity: 1000 });

describe("SpatialHashGrid", () => {
  it("finds items within a radius (exact distance)", () => {
    const g = grid();
    g.insert(1, 10, 10); g.insert(2, 12, 10); g.insert(3, 30, 30);
    const out = new Int32Array(10);
    const n = g.queryRadius(10, 10, 2, out);
    expect(Array.from(out.subarray(0, n)).sort()).toEqual([1, 2]);
    expect(g.queryRadius(10, 10, 1.99, out)).toBe(1);
    expect(g.size).toBe(3);
  });
  it("clear() removes all items without reallocating", () => {
    const g = grid();
    const heads = g.cellHeads;
    for (let i = 0; i < 100; i++) g.insert(i, i % 64, (i * 3) % 64);
    g.clear();
    expect(g.size).toBe(0);
    expect(g.cellHeads).toBe(heads);
    expect(g.queryRadius(32, 32, 100, new Int32Array(200))).toBe(0);
  });
  it("matches brute force on random data", () => {
    const g = grid();
    const rng = createPrng(42);
    const xs: number[] = [], zs: number[] = [];
    for (let i = 0; i < 1000; i++) {
      xs.push(rng.nextRange(0, 64)); zs.push(rng.nextRange(0, 64));
      g.insert(i, xs[i]!, zs[i]!);
    }
    const out = new Int32Array(1000);
    for (let q = 0; q < 50; q++) {
      const qx = rng.nextRange(-5, 70), qz = rng.nextRange(-5, 70), r = rng.nextRange(0, 12);
      const n = g.queryRadius(qx, qz, r, out);
      const expected: number[] = [];
      for (let i = 0; i < 1000; i++) if ((xs[i]! - qx) ** 2 + (zs[i]! - qz) ** 2 <= r * r) expected.push(i);
      expect(Array.from(out.subarray(0, n)).sort((a, b) => a - b)).toEqual(expected);
    }
  });
  it("handles out-of-bounds and edge points", () => {
    const g = grid();
    g.insert(7, -10, -10); g.insert(8, 64, 64); g.insert(9, 100, 0);
    const out = new Int32Array(4);
    expect(g.queryRadius(-10, -10, 0.5, out)).toBe(1);
    expect(out[0]).toBe(7);
    expect(g.queryRadius(64, 64, 0, out)).toBe(1);
    expect(out[0]).toBe(8);
    expect(g.queryRadius(100, 0, 1, out)).toBe(1);
    expect(g.queryRadius(0, 0, -1, out)).toBe(0);
  });
  it("respects capacity and output size", () => {
    const g = new SpatialHashGrid({ cellSize: 1, width: 4, depth: 4, capacity: 3 });
    expect(g.insert(0, 1, 1)).toBe(0);
    g.insert(1, 1, 1); g.insert(2, 1, 1);
    expect(g.insert(3, 1, 1)).toBe(-1);
    expect(g.queryRadius(1, 1, 1, new Int32Array(2))).toBe(2);
  });
  it("forEachInRadius and nearest", () => {
    const g = grid();
    g.insert(1, 5, 5); g.insert(2, 8, 5); g.insert(3, 20, 20);
    let sum = 0;
    g.forEachInRadius(6, 5, 3, (v) => { sum += v; });
    expect(sum).toBe(3);
    expect(g.nearest(7.9, 5, 10)).toBe(2);
    expect(g.nearest(40, 40, 5)).toBe(-1);
  });
  it("supports a non-zero origin and validates options", () => {
    const g = new SpatialHashGrid({ cellSize: 2, width: 10, depth: 10, capacity: 10, originX: -5, originZ: -5 });
    g.insert(1, -4, -4); g.insert(2, 4, 4);
    const out = new Int32Array(4);
    expect(g.queryRadius(-4, -4, 1, out)).toBe(1);
    expect(out[0]).toBe(1);
    expect(() => new SpatialHashGrid({ cellSize: 0, width: 1, depth: 1, capacity: 1 })).toThrow();
  });
});
