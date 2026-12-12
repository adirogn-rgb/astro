/**
 * Deterministic seeded pseudo-random number generators.
 *
 * Every simulation subsystem should own its own seeded PRNG so results are
 * reproducible across Node, browsers and Workers (never use `Math.random()`).
 */

/** Common interface for seeded PRNGs used by the simulation. */
export interface Prng {
  /** Next unsigned 32-bit integer. */
  nextUint32(): number;
  /** Next float in the half-open range [0, 1). */
  nextFloat(): number;
  /** Next integer in the inclusive range [min, max]. */
  nextInt(min: number, max: number): number;
  /** Next float in the half-open range [min, max). */
  nextRange(min: number, max: number): number;
  /** True with probability `p`. */
  chance(p: number): boolean;
  /** Fork a new independent stream derived from this generator and `salt`. */
  fork(salt: number): Prng;
}

/** Hash an arbitrary string seed into a 32-bit unsigned integer (FNV-1a). */
export function hashSeed(seed: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

const normalizeSeed = (seed: number | string): number =>
  (typeof seed === "string" ? hashSeed(seed) : seed >>> 0);

abstract class PrngBase implements Prng {
  abstract nextUint32(): number;
  nextFloat(): number {
    return this.nextUint32() / 4294967296;
  }
  nextInt(min: number, max: number): number {
    if (max < min) throw new RangeError(`nextInt: max (${max}) < min (${min})`);
    return min + Math.floor(this.nextFloat() * (max - min + 1));
  }
  nextRange(min: number, max: number): number {
    return min + this.nextFloat() * (max - min);
  }
  chance(p: number): boolean {
    return this.nextFloat() < p;
  }
  abstract fork(salt: number): Prng;
}

/** Mulberry32 — tiny, fast 32-bit state PRNG. Good default for lightweight streams. */
export class Mulberry32 extends PrngBase {
  private state: number;

  constructor(seed: number | string) {
    super();
    this.state = normalizeSeed(seed);
  }

  nextUint32(): number {
    this.state = (this.state + 0x6d2b79f5) >>> 0;
    let t = this.state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return (t ^ (t >>> 14)) >>> 0;
  }

  fork(salt: number): Prng {
    return new Mulberry32((Math.imul(this.state ^ salt, 0x9e3779b1) ^ 0x85ebca6b) >>> 0);
  }
}

const rotl = (x: number, k: number): number => ((x << k) | (x >>> (32 - k))) >>> 0;

/** xoshiro128** — higher quality 128-bit state PRNG. Recommended for world generation. */
export class Xoshiro128StarStar extends PrngBase {
  private s0: number;
  private s1: number;
  private s2: number;
  private s3: number;

  constructor(seed: number | string) {
    super();
    // Expand the 32-bit seed into 128 bits of state with SplitMix32.
    let z = normalizeSeed(seed);
    const splitmix = (): number => {
      z = (z + 0x9e3779b9) >>> 0;
      let t = z;
      t = Math.imul(t ^ (t >>> 16), 0x21f0aaad);
      t = Math.imul(t ^ (t >>> 15), 0x735a2d97);
      return (t ^ (t >>> 15)) >>> 0;
    };
    this.s0 = splitmix();
    this.s1 = splitmix();
    this.s2 = splitmix();
    this.s3 = splitmix();
  }

  nextUint32(): number {
    const result = Math.imul(rotl(Math.imul(this.s1, 5) >>> 0, 7), 9) >>> 0;
    const t = (this.s1 << 9) >>> 0;
    this.s2 = (this.s2 ^ this.s0) >>> 0;
    this.s3 = (this.s3 ^ this.s1) >>> 0;
    this.s1 = (this.s1 ^ this.s2) >>> 0;
    this.s0 = (this.s0 ^ this.s3) >>> 0;
    this.s2 = (this.s2 ^ t) >>> 0;
    this.s3 = rotl(this.s3, 11);
    return result;
  }

  fork(salt: number): Prng {
    return new Xoshiro128StarStar((this.nextUint32() ^ Math.imul(salt, 0x9e3779b1)) >>> 0);
  }
}

/** Create the default simulation PRNG (xoshiro128**) from a numeric or string seed. */
export function createPrng(seed: number | string): Prng {
  return new Xoshiro128StarStar(seed);
}
