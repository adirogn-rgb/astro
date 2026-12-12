/**
 * Fixed uniform spatial hash grid over a bounded XZ area.
 * Linked lists in pre-allocated Int32Arrays (cell heads + next pointers):
 * clear(), insert() and queryRadius() never allocate. Points outside the bounds
 * are clamped into border cells (queries still use exact distances).
 * Headless: no Three.js, no DOM.
 */
export interface SpatialHashGridOptions {
  cellSize: number;
  width: number;
  depth: number;
  capacity: number;
  originX?: number;
  originZ?: number;
}

export class SpatialHashGrid {
  readonly cellSize: number;
  readonly cellsX: number;
  readonly cellsZ: number;
  readonly capacity: number;
  readonly originX: number;
  readonly originZ: number;
  readonly cellHeads: Int32Array;
  readonly next: Int32Array;
  readonly itemX: Float32Array;
  readonly itemZ: Float32Array;
  readonly itemValue: Int32Array;
  private n = 0;
  private readonly invCell: number;

  constructor(o: SpatialHashGridOptions) {
    if (!(o.cellSize > 0)) throw new RangeError("cellSize must be > 0");
    if (!(o.width > 0) || !(o.depth > 0)) throw new RangeError("width/depth must be > 0");
    if (!Number.isInteger(o.capacity) || o.capacity < 1) throw new RangeError("capacity must be a positive integer");
    this.cellSize = o.cellSize;
    this.invCell = 1 / o.cellSize;
    this.cellsX = Math.max(1, Math.ceil(o.width / o.cellSize));
    this.cellsZ = Math.max(1, Math.ceil(o.depth / o.cellSize));
    this.capacity = o.capacity;
    this.originX = o.originX ?? 0;
    this.originZ = o.originZ ?? 0;
    this.cellHeads = new Int32Array(this.cellsX * this.cellsZ).fill(-1);
    this.next = new Int32Array(this.capacity);
    this.itemX = new Float32Array(this.capacity);
    this.itemZ = new Float32Array(this.capacity);
    this.itemValue = new Int32Array(this.capacity);
  }

  get size(): number { return this.n; }

  clear(): void {
    this.cellHeads.fill(-1);
    this.n = 0;
  }

  cellX(x: number): number {
    const c = Math.floor((x - this.originX) * this.invCell);
    return c < 0 ? 0 : c >= this.cellsX ? this.cellsX - 1 : c;
  }

  cellZ(z: number): number {
    const c = Math.floor((z - this.originZ) * this.invCell);
    return c < 0 ? 0 : c >= this.cellsZ ? this.cellsZ - 1 : c;
  }

  /** Insert an item; returns its slot or -1 when full. */
  insert(value: number, x: number, z: number): number {
    if (this.n >= this.capacity) return -1;
    const slot = this.n++;
    const cell = this.cellZ(z) * this.cellsX + this.cellX(x);
    this.itemX[slot] = x;
    this.itemZ[slot] = z;
    this.itemValue[slot] = value;
    this.next[slot] = this.cellHeads[cell]!;
    this.cellHeads[cell] = slot;
    return slot;
  }

  /** Writes values within radius of (x, z) into out; returns count (capped at out.length). */
  queryRadius(x: number, z: number, radius: number, out: Int32Array): number {
    if (radius < 0 || out.length === 0) return 0;
    const r2 = radius * radius;
    const x0 = this.cellX(x - radius), x1 = this.cellX(x + radius);
    const z0 = this.cellZ(z - radius), z1 = this.cellZ(z + radius);
    let k = 0;
    for (let cz = z0; cz <= z1; cz++) {
      const row = cz * this.cellsX;
      for (let cx = x0; cx <= x1; cx++) {
        let s = this.cellHeads[row + cx]!;
        while (s !== -1) {
          const dx = this.itemX[s]! - x;
          const dz = this.itemZ[s]! - z;
          if (dx * dx + dz * dz <= r2) {
            out[k++] = this.itemValue[s]!;
            if (k >= out.length) return k;
          }
          s = this.next[s]!;
        }
      }
    }
    return k;
  }

  forEachInRadius(x: number, z: number, radius: number, fn: (value: number, distSq: number) => void): void {
    if (radius < 0) return;
    const r2 = radius * radius;
    const x0 = this.cellX(x - radius), x1 = this.cellX(x + radius);
    const z0 = this.cellZ(z - radius), z1 = this.cellZ(z + radius);
    for (let cz = z0; cz <= z1; cz++) {
      const row = cz * this.cellsX;
      for (let cx = x0; cx <= x1; cx++) {
        let s = this.cellHeads[row + cx]!;
        while (s !== -1) {
          const dx = this.itemX[s]! - x;
          const dz = this.itemZ[s]! - z;
          const d2 = dx * dx + dz * dz;
          if (d2 <= r2) fn(this.itemValue[s]!, d2);
          s = this.next[s]!;
        }
      }
    }
  }

  /** Value of the nearest item within maxRadius, or -1. */
  nearest(x: number, z: number, maxRadius: number): number {
    let best = -1;
    let bestD = maxRadius * maxRadius;
    const x0 = this.cellX(x - maxRadius), x1 = this.cellX(x + maxRadius);
    const z0 = this.cellZ(z - maxRadius), z1 = this.cellZ(z + maxRadius);
    for (let cz = z0; cz <= z1; cz++) {
      const row = cz * this.cellsX;
      for (let cx = x0; cx <= x1; cx++) {
        let s = this.cellHeads[row + cx]!;
        while (s !== -1) {
          const dx = this.itemX[s]! - x;
          const dz = this.itemZ[s]! - z;
          const d2 = dx * dx + dz * dz;
          if (d2 <= bestD) { bestD = d2; best = this.itemValue[s]!; }
          s = this.next[s]!;
        }
      }
    }
    return best;
  }
}
