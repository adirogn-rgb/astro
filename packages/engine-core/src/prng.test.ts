import { describe, expect, it } from "vitest";
import { Mulberry32, Xoshiro128StarStar, createPrng, hashSeed } from "./prng.js";
import { FixedTimestepLoop } from "./time.js";

describe("deterministic PRNG", () => {
  it("Mulberry32 yields identical sequences for the same seed", () => {
    const a = new Mulberry32(12345);
    const b = new Mulberry32(12345);
    const seqA = Array.from({ length: 16 }, () => a.nextUint32());
    const seqB = Array.from({ length: 16 }, () => b.nextUint32());
    expect(seqA).toEqual(seqB);
  });

  it("Xoshiro128** yields identical sequences for the same string seed", () => {
    const a = createPrng("astro-milestone-1");
    const b = new Xoshiro128StarStar("astro-milestone-1");
    const c = createPrng("other-seed");
    const seqA = Array.from({ length: 16 }, () => a.nextFloat());
    const seqB = Array.from({ length: 16 }, () => b.nextFloat());
    const seqC = Array.from({ length: 16 }, () => c.nextFloat());
    expect(seqA).toEqual(seqB);
    expect(seqA).not.toEqual(seqC);
    for (const v of seqA) {
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
  });

  it("integer ranges stay within bounds and forks are deterministic", () => {
    const r = createPrng(7);
    for (let i = 0; i < 1000; i++) {
      const n = r.nextInt(-3, 3);
      expect(n).toBeGreaterThanOrEqual(-3);
      expect(n).toBeLessThanOrEqual(3);
      expect(Number.isInteger(n)).toBe(true);
    }
    expect(createPrng(99).fork(1).nextUint32()).toBe(createPrng(99).fork(1).nextUint32());
    expect(hashSeed("abc")).toBe(hashSeed("abc"));
  });
});

describe("FixedTimestepLoop", () => {
  it("runs 20 Hz ticks and exposes interpolation alpha", () => {
    const loop = new FixedTimestepLoop({ simHz: 20 });
    let ticks = 0;
    // 1/60 s frame: no tick yet, alpha ~ 1/3.
    expect(loop.advance(1 / 60, () => ticks++)).toBe(0);
    expect(loop.alpha).toBeCloseTo(1 / 3, 5);
    // Two more 1/60 frames complete one 1/20 s tick.
    loop.advance(1 / 60, () => ticks++);
    expect(loop.advance(1 / 60, () => ticks++)).toBe(1);
    expect(ticks).toBe(1);
    expect(loop.tick).toBe(1);
    expect(loop.alpha).toBeCloseTo(0, 5);
  });

  it("is deterministic for the same frame sequence regardless of frame rate", () => {
    const run = (frames: number[]) => {
      const loop = new FixedTimestepLoop({ simHz: 20 });
      let n = 0;
      for (const f of frames) loop.advance(f, () => n++);
      return n;
    };
    const at60 = run(Array(60).fill(1 / 60));
    const at30 = run(Array(30).fill(1 / 30));
    expect(at60).toBe(20);
    expect(at30).toBe(20);
  });

  it("caps ticks per frame to avoid spiral of death", () => {
    const loop = new FixedTimestepLoop({ simHz: 20, maxTicksPerFrame: 8, maxFrameSeconds: 10 });
    expect(loop.advance(5, () => {})).toBe(8);
  });
});
