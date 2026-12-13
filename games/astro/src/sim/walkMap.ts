/**
 * WalkMap — the simulation's own walkability layer over a SettlementLayout.
 *
 * Owns a private copy of the graded heights (god powers edit it without
 * touching the grid or terrain), a water mask and bridge deck heights.
 * A tile is walkable when it is in bounds, not a BUILDING, and either dry
 * land or a BRIDGE tile. Pathfinding is deterministic 8-connected A* with no
 * diagonal corner cutting, so straight segments between consecutive path
 * tiles never cross a non-walkable tile.
 */
import { OccupancyFlag, type SettlementLayout, type SpatialGrid } from "@astro/engine-world";

const SQRT2 = Math.SQRT2;
const DIR8: readonly (readonly [number, number])[] = [
  [1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1],
];

export class WalkMap {
  readonly grid: SpatialGrid;
  readonly width: number;
  readonly depth: number;
  readonly tileSize: number;
  /** Simulation-local heights (graded grid heights + god-power edits). */
  readonly heights: Float32Array;
  /** 1 = water. */
  readonly water: Uint8Array;
  /** Bridge deck height per tile (NaN when not a bridge). */
  readonly deck: Float32Array;
  /** Per-tile walking cost multiplier (roads cheap, steep expensive). */
  private readonly cost: Float32Array;
  /** Reference water level per tile (original surface, or sea level on land). */
  private readonly waterLevel: Float32Array;

  constructor(layout: SettlementLayout) {
    const g = layout.grid;
    this.grid = g;
    this.width = g.width;
    this.depth = g.depth;
    this.tileSize = g.tileSize;
    const n = g.width * g.depth;
    this.heights = new Float32Array(g.heights);
    this.water = new Uint8Array(n);
    this.deck = new Float32Array(n).fill(Number.NaN);
    this.cost = new Float32Array(n);
    this.waterLevel = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const m = g.occupancyMask[i]!;
      const isWater = (m & OccupancyFlag.WATER) !== 0;
      this.water[i] = isWater ? 1 : 0;
      this.waterLevel[i] = isWater ? g.waterSurface[i]! : g.seaLevel;
      if (m & OccupancyFlag.BRIDGE) this.deck[i] = Math.max(g.heights[i]!, g.waterSurface[i]!) + 0.4;
      this.cost[i] = (m & (OccupancyFlag.ROAD | OccupancyFlag.BRIDGE)) ? 1 : (m & OccupancyFlag.STEEP) ? 4 : 1.6;
    }
    // Bridge decks follow the road edge polylines where available.
    const ts = g.tileSize;
    for (const e of layout.roads.edges) {
      if (!e.isBridge) continue;
      for (let k = 1; k < e.points.length; k++) {
        const a = e.points[k - 1]!, b = e.points[k]!;
        const steps = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / ts * 4));
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const tx = Math.round((a.x + (b.x - a.x) * t) / ts), tz = Math.round((a.z + (b.z - a.z) * t) / ts);
          const i = this.index(tx, tz);
          if (i < 0 || Number.isNaN(this.deck[i]!)) continue;
          this.deck[i] = a.y + (b.y - a.y) * t;
        }
      }
    }
  }

  inBounds(x: number, z: number): boolean {
    return x >= 0 && z >= 0 && x < this.width && z < this.depth;
  }
  index(x: number, z: number): number {
    return this.inBounds(x, z) ? z * this.width + x : -1;
  }
  isWater(x: number, z: number): boolean {
    const i = this.index(x, z);
    return i < 0 || this.water[i] === 1;
  }
  isBridge(x: number, z: number): boolean {
    const i = this.index(x, z);
    return i >= 0 && !Number.isNaN(this.deck[i]!);
  }
  isBuilding(x: number, z: number): boolean {
    return this.grid.hasFlag(x, z, OccupancyFlag.BUILDING);
  }
  /** Dry land or bridge, not a building. */
  isWalkable(x: number, z: number): boolean {
    const i = this.index(x, z);
    if (i < 0) return false;
    if (this.grid.hasFlag(x, z, OccupancyFlag.BUILDING)) return false;
    return this.water[i] === 0 || !Number.isNaN(this.deck[i]!);
  }
  /** Water depth (surface - bed) at a tile, or -1 when not water / out of bounds. */
  waterDepth(x: number, z: number): number {
    const i = this.index(x, z);
    if (i < 0 || this.water[i] === 0) return -1;
    return this.waterLevel[i]! - this.heights[i]!;
  }
  /** Water surface height at a tile (sea level on land). */
  waterSurfaceAt(x: number, z: number): number {
    const i = this.index(x, z);
    return i < 0 ? this.grid.seaLevel : this.waterLevel[i]!;
  }
  /** Dry land (not water, not a building). Bridges over water are not "dry". */
  isDry(x: number, z: number): boolean {
    const i = this.index(x, z);
    if (i < 0) return false;
    return this.water[i] === 0 && !this.grid.hasFlag(x, z, OccupancyFlag.BUILDING);
  }
  isDryWorld(wx: number, wz: number): boolean {
    const t = this.tileOf(wx, wz);
    return this.isDry(t.x, t.z);
  }
  /** Nearest dry tile by expanding rings (deterministic), or null. */
  nearestDry(tx: number, tz: number, maxRadius = 24): { x: number; z: number } | null {
    const cx = Math.round(tx), cz = Math.round(tz);
    for (let r = 0; r <= maxRadius; r++) {
      let best: { x: number; z: number } | null = null, bestD = Infinity;
      for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dz)) !== r) continue;
        const x = cx + dx, z = cz + dz;
        if (!this.isDry(x, z)) continue;
        const d = dx * dx + dz * dz;
        if (d < bestD) { bestD = d; best = { x, z }; }
      }
      if (best) return best;
    }
    return null;
  }
  /** Walkable tiles connected (8-neighbour, no corner cutting) to (sx, sz) within Chebyshev radius. 1 = reachable. */
  reachableFrom(sx: number, sz: number, radius = 40): Uint8Array {
    const out = new Uint8Array(this.width * this.depth);
    if (!this.isWalkable(sx, sz)) return out;
    const stack: number[] = [sz * this.width + sx];
    out[stack[0]!] = 1;
    while (stack.length) {
      const cur = stack.pop()!;
      const cx = cur % this.width, cz = (cur - cx) / this.width;
      for (const [dx, dz] of DIR8) {
        const nx = cx + dx, nz = cz + dz;
        if (Math.abs(nx - sx) > radius || Math.abs(nz - sz) > radius) continue;
        if (!this.isWalkable(nx, nz)) continue;
        if (dx !== 0 && dz !== 0 && (!this.isWalkable(cx + dx, cz) || !this.isWalkable(cx, cz + dz))) continue;
        const ni = nz * this.width + nx;
        if (out[ni]) continue;
        out[ni] = 1;
        stack.push(ni);
      }
    }
    return out;
  }
  /** Tile under a world position. */
  tileOf(wx: number, wz: number): { x: number; z: number } {
    return { x: Math.round(wx / this.tileSize), z: Math.round(wz / this.tileSize) };
  }
  isWalkableWorld(wx: number, wz: number): boolean {
    const t = this.tileOf(wx, wz);
    return this.isWalkable(t.x, t.z);
  }
  private h(x: number, z: number): number {
    const xi = x < 0 ? 0 : x >= this.width ? this.width - 1 : x;
    const zi = z < 0 ? 0 : z >= this.depth ? this.depth - 1 : z;
    return this.heights[zi * this.width + xi]!;
  }
  /** Ground (or bridge deck) height under a world position. */
  surfaceY(wx: number, wz: number): number {
    const t = this.tileOf(wx, wz);
    const i = this.index(t.x, t.z);
    if (i >= 0 && !Number.isNaN(this.deck[i]!)) return this.deck[i]!;
    const fx = wx / this.tileSize, fz = wz / this.tileSize;
    const x0 = Math.floor(fx), z0 = Math.floor(fz), ax = fx - x0, az = fz - z0;
    const a = this.h(x0, z0), b = this.h(x0 + 1, z0), c = this.h(x0, z0 + 1), d = this.h(x0 + 1, z0 + 1);
    const y = (a + (b - a) * ax) * (1 - az) + (c + (d - c) * ax) * az;
    return i >= 0 ? Math.max(y, this.heights[i]! - 0.25) : y;
  }

  /** Nearest walkable tile to (tx, tz) by expanding rings (deterministic), or null. */
  nearestWalkable(tx: number, tz: number, maxRadius = 24): { x: number; z: number } | null {
    const cx = Math.round(tx), cz = Math.round(tz);
    for (let r = 0; r <= maxRadius; r++) {
      let best: { x: number; z: number } | null = null, bestD = Infinity;
      for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dz)) !== r) continue;
        const x = cx + dx, z = cz + dz;
        if (!this.isWalkable(x, z)) continue;
        const d = dx * dx + dz * dz;
        if (d < bestD) { bestD = d; best = { x, z }; }
      }
      if (best) return best;
    }
    return null;
  }

  /**
   * Apply a height change; tiles re-classify as water/land against their water level.
   * Bridges stay walkable. Returns true when any tile changed water state.
   */
  applyHeightDeltas(deltas: readonly { tileX: number; tileZ: number; delta: number }[]): boolean {
    let changed = false;
    for (const d of deltas) {
      const i = this.index(d.tileX, d.tileZ);
      if (i < 0) continue;
      const h = this.heights[i]! + d.delta;
      this.heights[i] = h;
      const w = h < this.waterLevel[i]! ? 1 : 0;
      if (w !== this.water[i]) { this.water[i] = w; changed = true; }
    }
    return changed;
  }

  /**
   * Deterministic A* (8-connected, no corner cutting) limited to the bounding
   * box of start/goal plus a margin. Returns tile indices from start (exclusive)
   * to goal (inclusive), [] if start === goal, or null when unreachable.
   */
  findPath(sx: number, sz: number, gx: number, gz: number, margin = 10, maxNodes = 12000): number[] | null {
    if (!this.isWalkable(gx, gz) || !this.isWalkable(sx, sz)) return null;
    if (sx === gx && sz === gz) return [];
    const x0 = Math.max(0, Math.min(sx, gx) - margin), x1 = Math.min(this.width - 1, Math.max(sx, gx) + margin);
    const z0 = Math.max(0, Math.min(sz, gz) - margin), z1 = Math.min(this.depth - 1, Math.max(sz, gz) + margin);
    const bw = x1 - x0 + 1, bd = z1 - z0 + 1, bn = bw * bd;
    const gScore = new Float32Array(bn).fill(Infinity);
    const parent = new Int32Array(bn).fill(-1);
    const closed = new Uint8Array(bn);
    const local = (x: number, z: number): number => (z - z0) * bw + (x - x0);
    const heur = (x: number, z: number): number => {
      const dx = Math.abs(x - gx), dz = Math.abs(z - gz);
      return Math.max(dx, dz) + (SQRT2 - 1) * Math.min(dx, dz);
    };
    // Binary heap of [f, localIndex] (ties broken by index for determinism).
    const heapF: number[] = [], heapI: number[] = [];
    const push = (f: number, i: number): void => {
      let k = heapF.length;
      heapF.push(f); heapI.push(i);
      while (k > 0) {
        const p = (k - 1) >> 1;
        if (heapF[p]! < f || (heapF[p] === f && heapI[p]! <= i)) break;
        heapF[k] = heapF[p]!; heapI[k] = heapI[p]!; k = p;
      }
      heapF[k] = f; heapI[k] = i;
    };
    const pop = (): number => {
      const top = heapI[0]!;
      const lf = heapF.pop()!, li = heapI.pop()!;
      if (heapF.length) {
        let k = 0;
        const n = heapF.length;
        for (;;) {
          const l = 2 * k + 1, r = l + 1;
          let m = k, mf = lf, mi = li;
          if (l < n && (heapF[l]! < mf || (heapF[l] === mf && heapI[l]! < mi))) { m = l; mf = heapF[l]!; mi = heapI[l]!; }
          if (r < n && (heapF[r]! < mf || (heapF[r] === mf && heapI[r]! < mi))) { m = r; mf = heapF[r]!; mi = heapI[r]!; }
          if (m === k) break;
          heapF[k] = heapF[m]!; heapI[k] = heapI[m]!; k = m;
        }
        heapF[k] = lf; heapI[k] = li;
      }
      return top;
    };
    const s = local(sx, sz), goal = local(gx, gz);
    gScore[s] = 0;
    push(heur(sx, sz), s);
    let expanded = 0;
    while (heapF.length) {
      const cur = pop();
      if (closed[cur]) continue;
      if (cur === goal) break;
      closed[cur] = 1;
      if (++expanded > maxNodes) return null;
      const cx = (cur % bw) + x0, cz = Math.floor(cur / bw) + z0;
      for (const [dx, dz] of DIR8) {
        const nx = cx + dx, nz = cz + dz;
        if (nx < x0 || nz < z0 || nx > x1 || nz > z1) continue;
        if (!this.isWalkable(nx, nz)) continue;
        const diag = dx !== 0 && dz !== 0;
        if (diag && (!this.isWalkable(cx + dx, cz) || !this.isWalkable(cx, cz + dz))) continue;
        const ni = local(nx, nz);
        if (closed[ni]) continue;
        const c = this.cost[nz * this.width + nx]! * (diag ? SQRT2 : 1);
        const g = gScore[cur]! + c;
        if (g < gScore[ni]!) {
          gScore[ni] = g;
          parent[ni] = cur;
          push(g + heur(nx, nz), ni);
        }
      }
    }
    if (parent[goal] === -1) return null;
    const out: number[] = [];
    for (let c = goal; c !== s; c = parent[c]!) {
      const x = (c % bw) + x0, z = Math.floor(c / bw) + z0;
      out.push(z * this.width + x);
    }
    return out.reverse();
  }
}
