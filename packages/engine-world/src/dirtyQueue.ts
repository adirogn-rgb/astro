/**
 * Deduplicating dirty-chunk queue backed by typed arrays (FIFO order, merged flags).
 */
import { CHUNK_SIZE, type ChunkCoord, type DirtyChunk, type DirtyChunkFlags, type DirtyChunkQueue } from "./types.js";

const F_HEIGHTS = 1, F_BIOMES = 2, F_WATER = 4, F_OCC = 8;

const toBits = (f: Partial<DirtyChunkFlags>): number =>
  (f.heights ? F_HEIGHTS : 0) | (f.biomes ? F_BIOMES : 0) | (f.water ? F_WATER : 0) | (f.occupancy ? F_OCC : 0);

export class ChunkDirtyQueue implements DirtyChunkQueue {
  private readonly bits: Uint8Array;
  private readonly ring: Int32Array;
  private head = 0;
  private count = 0;

  constructor(readonly chunksX: number, readonly chunksZ: number) {
    this.bits = new Uint8Array(chunksX * chunksZ);
    this.ring = new Int32Array(chunksX * chunksZ);
  }

  get size(): number { return this.count; }

  markDirty(coord: ChunkCoord, flags: Partial<DirtyChunkFlags>): void {
    const { cx, cz } = coord;
    if (cx < 0 || cz < 0 || cx >= this.chunksX || cz >= this.chunksZ) return;
    let b = toBits(flags);
    if (b === 0) b = F_HEIGHTS;
    const k = cz * this.chunksX + cx;
    if (this.bits[k] === 0) {
      this.ring[(this.head + this.count) % this.ring.length] = k;
      this.count++;
    }
    this.bits[k] = this.bits[k]! | b;
  }

  markTileDirty(x: number, z: number, flags: Partial<DirtyChunkFlags>): void {
    this.markDirty({ cx: Math.floor(x / CHUNK_SIZE), cz: Math.floor(z / CHUNK_SIZE) }, flags);
  }

  /**
   * Mark every chunk touched by a circular edit of 'radius' tiles around (x, z).
   * Includes a 1-tile margin because chunk edge vertices are shared with neighbours.
   */
  markRadiusDirty(x: number, z: number, radius: number, flags: Partial<DirtyChunkFlags>): void {
    const r = radius + 1;
    const cx0 = Math.max(0, Math.floor((x - r) / CHUNK_SIZE)), cx1 = Math.min(this.chunksX - 1, Math.floor((x + r) / CHUNK_SIZE));
    const cz0 = Math.max(0, Math.floor((z - r) / CHUNK_SIZE)), cz1 = Math.min(this.chunksZ - 1, Math.floor((z + r) / CHUNK_SIZE));
    for (let cz = cz0; cz <= cz1; cz++) for (let cx = cx0; cx <= cx1; cx++) this.markDirty({ cx, cz }, flags);
  }

  isDirty(cx: number, cz: number): boolean {
    return cx >= 0 && cz >= 0 && cx < this.chunksX && cz < this.chunksZ && this.bits[cz * this.chunksX + cx] !== 0;
  }

  /** Remove and return the oldest pending chunk. */
  pop(): DirtyChunk | undefined {
    if (this.count === 0) return undefined;
    const k = this.ring[this.head]!;
    this.head = (this.head + 1) % this.ring.length;
    this.count--;
    const b = this.bits[k]!;
    this.bits[k] = 0;
    return {
      coord: { cx: k % this.chunksX, cz: Math.floor(k / this.chunksX) },
      flags: { heights: (b & F_HEIGHTS) !== 0, biomes: (b & F_BIOMES) !== 0, water: (b & F_WATER) !== 0, occupancy: (b & F_OCC) !== 0 },
    };
  }

  drain(): DirtyChunk[] {
    const out: DirtyChunk[] = [];
    for (let c = this.pop(); c; c = this.pop()) out.push(c);
    return out;
  }

  /** Pops at least one chunk, then continues until budgetMs has elapsed. */
  drainBudget(budgetMs: number, now: () => number): DirtyChunk[] {
    const out: DirtyChunk[] = [];
    const start = now();
    while (this.count > 0) {
      out.push(this.pop()!);
      if (now() - start >= budgetMs) break;
    }
    return out;
  }

  clear(): void {
    this.bits.fill(0);
    this.head = 0;
    this.count = 0;
  }
}
