/**
 * RoadGraph + RoadPlanner — slope-aware road routing on a {@link SpatialGrid}
 * and a clean node/edge road graph for rendering (engine-render/src/roads),
 * traffic and saves.
 *
 * Headless (no Three.js / DOM). Deterministic: no Math.random, stable ordering.
 */
import {
  NO_OWNER, OccupancyFlag, SpatialGrid, type TileCoord, type Vec3,
} from "./spatialGrid.js";

// ---------------------------------------------------------------------------
// Public data contract
// ---------------------------------------------------------------------------

export type RoadNodeKind = "endpoint" | "junction" | "harbor";
export type RoadEra = "dirt" | "cobble" | "asphalt";

export interface RoadNode {
  id: string;
  x: number;
  y: number;
  z: number;
  kind: RoadNodeKind;
}

export interface RoadEdge {
  id: string;
  fromNode: string;
  toNode: string;
  /** World-space polyline from `fromNode` to `toNode` (inclusive), Y = road surface / bridge deck. */
  points: Vec3[];
  /** Road width in world units. */
  width: number;
  era: RoadEra;
  isBridge: boolean;
  /** Water span as fractions of the horizontal (XZ) arc length, `0 <= startT < endT <= 1`. Only when `isBridge`. */
  bridgeSpan?: { startT: number; endT: number };
}

/** Serialisable road graph (saves, workers, renderer input). */
export interface RoadGraphData {
  nodes: RoadNode[];
  edges: RoadEdge[];
}

const ERA_RANK: Readonly<Record<RoadEra, number>> = { dirt: 0, cobble: 1, asphalt: 2 };
const ERA_BY_RANK: readonly RoadEra[] = ["dirt", "cobble", "asphalt"];

/** Map a civilisation epoch index (0 = Steinalder … 9 = Romalder) to a road surface era. */
export function roadEraForEpoch(epoch: number): RoadEra {
  return epoch >= 7 ? "asphalt" : epoch >= 4 ? "cobble" : "dirt";
}

/** Default road width (world units, before × tileSize) per era. Stays inside one tile. */
export const ROAD_WIDTH_BY_ERA: Readonly<Record<RoadEra, number>> = { dirt: 0.7, cobble: 0.8, asphalt: 0.9 };

/** Horizontal (XZ) polyline length. */
export function polylineLengthXZ(points: readonly Vec3[]): number {
  let L = 0;
  for (let i = 1; i < points.length; i++) L += Math.hypot(points[i]!.x - points[i - 1]!.x, points[i]!.z - points[i - 1]!.z);
  return L;
}

// ---------------------------------------------------------------------------
// RoadGraph
// ---------------------------------------------------------------------------

export class RoadGraph {
  readonly nodes = new Map<string, RoadNode>();
  readonly edges = new Map<string, RoadEdge>();
  /** Node ids that are connection targets (doors, plaza, harbor, exits) and never pruned. */
  readonly anchors = new Set<string>();
  /** World size of one tile (used for stub lengths). */
  readonly tileSize: number;
  private readonly adj = new Map<string, Set<string>>();
  private nextEdge = 0;

  constructor(tileSize = 1) {
    this.tileSize = tileSize;
  }

  addNode(node: RoadNode, anchor = false): RoadNode {
    if (!this.nodes.has(node.id)) { this.nodes.set(node.id, node); this.adj.set(node.id, new Set()); }
    if (anchor) this.anchors.add(node.id);
    return this.nodes.get(node.id)!;
  }

  /** Add an edge (id auto-assigned as `e<n>` when empty). Both nodes must exist. */
  addEdge(edge: Omit<RoadEdge, "id"> & { id?: string }): RoadEdge {
    if (!this.nodes.has(edge.fromNode) || !this.nodes.has(edge.toNode)) throw new Error("RoadGraph.addEdge: unknown node");
    let id = edge.id ?? "";
    if (!id) { do id = "e" + this.nextEdge++; while (this.edges.has(id)); }
    const e: RoadEdge = { ...edge, id };
    this.edges.set(id, e);
    this.adj.get(e.fromNode)!.add(id);
    this.adj.get(e.toNode)!.add(id);
    return e;
  }

  removeEdge(id: string): boolean {
    const e = this.edges.get(id);
    if (!e) return false;
    this.edges.delete(id);
    this.adj.get(e.fromNode)?.delete(id);
    this.adj.get(e.toNode)?.delete(id);
    return true;
  }

  /** Remove a node and all its edges. */
  removeNode(id: string): boolean {
    if (!this.nodes.has(id)) return false;
    for (const eid of [...(this.adj.get(id) ?? [])]) this.removeEdge(eid);
    this.nodes.delete(id);
    this.adj.delete(id);
    this.anchors.delete(id);
    return true;
  }

  /** Edge ids touching a node (insertion order). */
  nodeEdges(id: string): string[] {
    return [...(this.adj.get(id) ?? [])];
  }

  /** Node degree (a self-loop counts twice). */
  degree(id: string): number {
    let d = 0;
    for (const eid of this.adj.get(id) ?? []) { const e = this.edges.get(eid)!; d += e.fromNode === e.toNode ? 2 : 1; }
    return d;
  }

  /** Horizontal length of an edge in world units. */
  edgeLength(id: string): number {
    const e = this.edges.get(id);
    return e ? polylineLengthXZ(e.points) : 0;
  }

  /** Connected components as sorted node-id lists (deterministic). */
  connectedComponents(): string[][] {
    const seen = new Set<string>();
    const out: string[][] = [];
    for (const start of this.nodes.keys()) {
      if (seen.has(start)) continue;
      const comp: string[] = [];
      const stack = [start];
      seen.add(start);
      while (stack.length) {
        const n = stack.pop()!;
        comp.push(n);
        for (const eid of this.adj.get(n) ?? []) {
          const e = this.edges.get(eid)!;
          const o = e.fromNode === n ? e.toNode : e.fromNode;
          if (!seen.has(o)) { seen.add(o); stack.push(o); }
        }
      }
      out.push(comp.sort());
    }
    return out;
  }

  isConnected(): boolean {
    return this.connectedComponents().length <= 1;
  }

  /**
   * Remove short blind stubs: repeatedly deletes every edge with a degree-1,
   * non-anchor end whose XZ length is ≤ `maxStubTiles * tileSize`, then the
   * dangling node; finally drops isolated non-anchor nodes. Returns edges removed.
   */
  pruneDeadStubs(maxStubTiles = 2): number {
    const limit = maxStubTiles * this.tileSize + 1e-6;
    let removed = 0;
    for (let changed = true; changed;) {
      changed = false;
      for (const [id] of [...this.nodes]) {
        if (!this.nodes.has(id) || this.anchors.has(id) || this.degree(id) !== 1) continue;
        const eid = this.nodeEdges(id)[0]!;
        if (this.edgeLength(eid) > limit) continue;
        this.removeEdge(eid);
        this.removeNode(id);
        removed++;
        changed = true;
      }
    }
    for (const [id] of [...this.nodes]) if (!this.anchors.has(id) && this.degree(id) === 0) this.removeNode(id);
    return removed;
  }

  /** Dead-end (degree-1, non-anchor) edges of length ≤ maxStubTiles tiles — 0 after pruning. */
  findDeadStubs(maxStubTiles = 2): string[] {
    const limit = maxStubTiles * this.tileSize + 1e-6;
    const out: string[] = [];
    for (const [id] of this.nodes) {
      if (this.anchors.has(id) || this.degree(id) !== 1) continue;
      const eid = this.nodeEdges(id)[0]!;
      if (this.edgeLength(eid) <= limit) out.push(eid);
    }
    return out;
  }

  /** Deep-copied serialisable snapshot (stable order: insertion order). */
  toData(): RoadGraphData {
    return {
      nodes: [...this.nodes.values()].map((n) => ({ ...n })),
      edges: [...this.edges.values()].map((e) => {
        const c: RoadEdge = { ...e, points: e.points.map((p) => ({ ...p })) };
        if (e.bridgeSpan) c.bridgeSpan = { ...e.bridgeSpan };
        return c;
      }),
    };
  }

  static fromData(data: RoadGraphData, tileSize = 1, anchors: Iterable<string> = []): RoadGraph {
    const g = new RoadGraph(tileSize);
    for (const n of data.nodes) g.addNode({ ...n });
    for (const e of data.edges) {
      const c: RoadEdge = { ...e, points: e.points.map((p) => ({ ...p })) };
      if (e.bridgeSpan) c.bridgeSpan = { ...e.bridgeSpan };
      g.addEdge(c);
    }
    for (const a of anchors) if (g.nodes.has(a)) g.anchors.add(a);
    return g;
  }
}

// ---------------------------------------------------------------------------
// RoadPlanner — A* routing + tile network + graph extraction
// ---------------------------------------------------------------------------

export interface RoadRouteOptions {
  /** Max tile slope (rise/run) a road may sit on. Default 1.1. */
  maxSlope?: number;
  /** Max grade (|Δh| / run) of a single step. Default 1.0. */
  maxGrade?: number;
  /** Cost weight per unit of grade (prefers contour-following detours). Default 4. */
  slopeWeight?: number;
  /** Cost per 45° of direction change (anti-zigzag). Default 0.6. Turns > 90° are forbidden. */
  turnPenalty?: number;
  /** Cost multiplier on tiles that already carry ROAD (streets merge). Default 0.45. */
  roadReuseFactor?: number;
  /** Max water tiles a (straight, axis-aligned) bridge may span. Default 6. 0 disables bridges. */
  maxBridgeTiles?: number;
  /** Cost multiplier per bridge tile. Default 2.5. */
  bridgeCostFactor?: number;
  /** Fixed cost per bridge. Default 6. */
  bridgeFixedCost?: number;
  /** Search window margin in tiles around the from/to bounding box. Default 24. */
  searchMargin?: number;
  /**
   * Minimum Euclidean tile distance between water tiles of different bridge spans.
   * A new bridge whose span is closer than this to an existing BRIDGE tile is forbidden;
   * routes reuse the existing bridge instead. Default 10. 0 disables the rule.
   */
  minBridgeSpacingTiles?: number;
  /** Cost multiplier per tile when a jump reuses an existing bridge span. Default 0.45. */
  bridgeReuseFactor?: number;
}

export interface RoadRoute {
  /** 8-connected tile chain from start to goal (bridge water tiles included). */
  tiles: TileCoord[];
  cost: number;
  /** Number of bridges crossed. */
  bridges: number;
}

export interface RoadPlannerOptions extends RoadRouteOptions {
  /** Owner id written into the grid for road/bridge tiles. Default 0. */
  roadOwnerId?: number;
  /** Bridge deck clearance above the water surface. Default 0.8 (world units). */
  bridgeClearance?: number;
}

export interface AddRouteOptions {
  era?: RoadEra;
  /** World units; default ROAD_WIDTH_BY_ERA[era] × tileSize. */
  width?: number;
}

const DIR8: readonly (readonly [number, number])[] = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
const BLOCK_ROAD = OccupancyFlag.BUILDING | OccupancyFlag.FARM | OccupancyFlag.DOCK;

class MinHeap {
  private ids: number[] = [];
  private keys: number[] = [];
  get size(): number { return this.ids.length; }
  push(id: number, key: number): void {
    const ids = this.ids, keys = this.keys;
    let i = ids.length;
    ids.push(id); keys.push(key);
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (keys[p]! < key || (keys[p] === key && ids[p]! <= id)) break;
      ids[i] = ids[p]!; keys[i] = keys[p]!; i = p;
    }
    ids[i] = id; keys[i] = key;
  }
  pop(): number {
    const ids = this.ids, keys = this.keys;
    const top = ids[0]!;
    const lid = ids.pop()!, lk = keys.pop()!;
    const n = ids.length;
    if (n > 0) {
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let m = i, mk = lk, mid = lid;
        if (l < n && (keys[l]! < mk || (keys[l] === mk && ids[l]! < mid))) { m = l; mk = keys[l]!; mid = ids[l]!; }
        if (r < n && (keys[r]! < mk || (keys[r] === mk && ids[r]! < mid))) { m = r; mk = keys[r]!; mid = ids[r]!; }
        if (m === i) break;
        ids[i] = ids[m]!; keys[i] = keys[m]!; i = m;
      }
      ids[i] = lid; keys[i] = lk;
    }
    return top;
  }
}

export class RoadPlanner {
  readonly grid: SpatialGrid;
  readonly options: Required<RoadPlannerOptions>;
  /** Tile-index adjacency of the committed road network. */
  private readonly links = new Map<number, Set<number>>();
  private readonly tileEra = new Map<number, number>();
  private readonly tileWidth = new Map<number, number>();
  private readonly anchors = new Map<number, RoadNodeKind>();
  /** Diagonal-step shoulder tiles reserved as ROAD (not network tiles) → reference count. */
  private readonly shoulders = new Map<number, number>();

  constructor(grid: SpatialGrid, options: RoadPlannerOptions = {}) {
    this.grid = grid;
    this.options = {
      maxSlope: options.maxSlope ?? 1.1,
      maxGrade: options.maxGrade ?? 1.0,
      slopeWeight: options.slopeWeight ?? 4,
      turnPenalty: options.turnPenalty ?? 0.6,
      roadReuseFactor: options.roadReuseFactor ?? 0.45,
      maxBridgeTiles: options.maxBridgeTiles ?? 6,
      bridgeCostFactor: options.bridgeCostFactor ?? 2.5,
      bridgeFixedCost: options.bridgeFixedCost ?? 6,
      minBridgeSpacingTiles: options.minBridgeSpacingTiles ?? 10,
      bridgeReuseFactor: options.bridgeReuseFactor ?? 0.45,
      searchMargin: options.searchMargin ?? 24,
      roadOwnerId: options.roadOwnerId ?? 0,
      bridgeClearance: options.bridgeClearance ?? 0.8,
    };
  }

  /** Tiles in the committed road network (sorted by index). */
  networkTiles(): TileCoord[] {
    const w = this.grid.width;
    return [...this.links.keys()].sort((a, b) => a - b).map((i) => ({ x: i % w, z: Math.floor(i / w) }));
  }

  /** Mark a tile as a connection target (never pruned; becomes a graph node). */
  markAnchor(tile: TileCoord, kind: RoadNodeKind = "endpoint"): void {
    const i = this.grid.index(tile.x, tile.z);
    if (i >= 0) this.anchors.set(i, kind);
  }

  unmarkAnchor(tile: TileCoord): void {
    this.anchors.delete(this.grid.index(tile.x, tile.z));
  }

  /** Can a road tile exist here (dry, not too steep, not built on)? */
  isRoadPassable(x: number, z: number, maxSlope = this.options.maxSlope): boolean {
    const i = this.grid.index(x, z);
    if (i < 0) return false;
    const m = this.grid.occupancyMask[i]!;
    if ((m & (OccupancyFlag.WATER | BLOCK_ROAD)) !== 0) return false;
    return this.grid.slope[i]! <= maxSlope;
  }

  /**
   * Slope-aware A* (8-connected, direction-aware with turn penalty, no corner
   * cutting). Water is crossed only by straight axis-aligned bridge jumps of at
   * most `maxBridgeTiles` water tiles. Returns null if unreachable.
   */
  findPath(from: TileCoord, to: TileCoord, overrides: RoadRouteOptions = {}): RoadRoute | null {
    const o = { ...this.options, ...stripUndefined(overrides) };
    const g = this.grid;
    if (!this.isRoadPassable(from.x, from.z, o.maxSlope) || !this.isRoadPassable(to.x, to.z, o.maxSlope)) return null;
    const x0 = Math.max(0, Math.min(from.x, to.x) - o.searchMargin), x1 = Math.min(g.width - 1, Math.max(from.x, to.x) + o.searchMargin);
    const z0 = Math.max(0, Math.min(from.z, to.z) - o.searchMargin), z1 = Math.min(g.depth - 1, Math.max(from.z, to.z) + o.searchMargin);
    const W = x1 - x0 + 1, D = z1 - z0 + 1, cells = W * D;
    const S = cells * 9;
    const gScore = new Float64Array(S).fill(Infinity);
    const prev = new Int32Array(S).fill(-1);
    const closed = new Uint8Array(S);
    const local = (x: number, z: number): number => (z - z0) * W + (x - x0);
    const inWin = (x: number, z: number): boolean => x >= x0 && x <= x1 && z >= z0 && z <= z1;
    const ts = g.tileSize;
    const hMin = o.roadReuseFactor;
    const heur = (x: number, z: number): number => {
      const dx = Math.abs(x - to.x), dz = Math.abs(z - to.z);
      return (Math.max(dx, dz) + (Math.SQRT2 - 1) * Math.min(dx, dz)) * hMin;
    };
    const heap = new MinHeap();
    const start = local(from.x, from.z) * 9 + 8;
    gScore[start] = 0;
    heap.push(start, heur(from.x, from.z));
    const goalCell = local(to.x, to.z);
    let goal = -1;
    const roadFactor = (x: number, z: number): number => (g.hasFlag(x, z, OccupancyFlag.ROAD) ? o.roadReuseFactor : 1);
    const relax = (s: number, ns: number, cost: number, nx: number, nz: number): void => {
      if (closed[ns]) return;
      const ng = gScore[s]! + cost;
      if (ng < gScore[ns]! - 1e-9) { gScore[ns] = ng; prev[ns] = s; heap.push(ns, ng + heur(nx, nz)); }
    };
    while (heap.size) {
      const s = heap.pop();
      if (closed[s]) continue;
      closed[s] = 1;
      const cell = (s / 9) | 0, dir = s % 9;
      if (cell === goalCell) { goal = s; break; }
      const cx = (cell % W) + x0, cz = ((cell / W) | 0) + z0;
      const h0 = g.heightAt(cx, cz);
      for (let nd = 0; nd < 8; nd++) {
        let turn = 0;
        if (dir !== 8) {
          const k = Math.min(Math.abs(nd - dir), 8 - Math.abs(nd - dir));
          if (k > 2) continue;
          turn = k * o.turnPenalty;
        }
        const [dx, dz] = DIR8[nd]!;
        const nx = cx + dx, nz = cz + dz;
        if (!inWin(nx, nz)) continue;
        const diag = dx !== 0 && dz !== 0;
        const len = diag ? Math.SQRT2 : 1;
        if (this.isRoadPassable(nx, nz, o.maxSlope)) {
          if (diag) {
            // No corner cutting past water or buildings.
            const a = g.getMask(cx + dx, cz), b = g.getMask(cx, cz + dz);
            if (((a | b) & (OccupancyFlag.WATER | BLOCK_ROAD)) !== 0) continue;
          }
          const grade = Math.abs(g.heightAt(nx, nz) - h0) / (len * ts);
          if (grade > o.maxGrade) continue;
          const tileSlope = g.slope[g.index(nx, nz)]!;
          const cost = len * (1 + o.slopeWeight * (grade + 0.25 * tileSlope)) * roadFactor(nx, nz) + turn;
          relax(s, local(nx, nz) * 9 + nd, cost, nx, nz);
        } else if (!diag && o.maxBridgeTiles > 0 && g.isWater(nx, nz)) {
          // Straight bridge jump over k-1 water tiles to the first dry tile.
          let reuse = true, blocked = false;
          for (let k = 1; k <= o.maxBridgeTiles + 1; k++) {
            const bx = cx + dx * k, bz = cz + dz * k;
            if (!inWin(bx, bz)) break;
            if (g.isWater(bx, bz)) {
              if (g.hasFlag(bx, bz, BLOCK_ROAD)) { blocked = true; break; }
              if (!g.hasFlag(bx, bz, OccupancyFlag.BRIDGE)) reuse = false;
              continue;
            }
            if (blocked) break;
            if (k >= 2 && this.isRoadPassable(bx, bz, o.maxSlope)) {
              let cost: number;
              if (reuse) {
                // Existing bridge: cheap, no fixed cost.
                cost = k * o.bridgeReuseFactor + turn;
              } else {
                if (o.minBridgeSpacingTiles > 0 && this.nearForeignBridge(cx, cz, dx, dz, k, o.minBridgeSpacingTiles)) break;
                cost = k * o.bridgeCostFactor + o.bridgeFixedCost + turn;
              }
              relax(s, local(bx, bz) * 9 + nd, cost, bx, bz);
            }
            break;
          }
        }
      }
    }
    if (goal < 0) return null;
    const cellsPath: number[] = [];
    for (let s = goal; s >= 0; s = prev[s]!) cellsPath.push((s / 9) | 0);
    cellsPath.reverse();
    const tiles: TileCoord[] = [];
    let bridges = 0;
    for (let i = 0; i < cellsPath.length; i++) {
      const c = cellsPath[i]!;
      const x = (c % W) + x0, z = ((c / W) | 0) + z0;
      if (i > 0) {
        const p = tiles[tiles.length - 1]!;
        const steps = Math.max(Math.abs(x - p.x), Math.abs(z - p.z));
        if (steps > 1) {
          bridges++;
          const sx = Math.sign(x - p.x), sz = Math.sign(z - p.z);
          for (let k = 1; k < steps; k++) tiles.push({ x: p.x + sx * k, z: p.z + sz * k });
        }
      }
      tiles.push({ x, z });
    }
    return { tiles, cost: gScore[goal]!, bridges };
  }

  /**
   * Commit a route: ROAD on dry tiles, BRIDGE on water tiles, ROAD shoulders on
   * the two corner tiles of each diagonal step (so a road ribbon ≤ 1 tile wide
   * never touches a building). Atomic: returns false and writes nothing on conflict.
   */
  addRoute(route: RoadRoute, opts: AddRouteOptions = {}): boolean {
    const g = this.grid, owner = this.options.roadOwnerId;
    const tiles = route.tiles;
    if (tiles.length === 0) return false;
    const era = opts.era ?? "dirt";
    const width = opts.width ?? ROAD_WIDTH_BY_ERA[era] * g.tileSize;
    const roadTiles: TileCoord[] = [], bridgeTiles: TileCoord[] = [], shoulderTiles: TileCoord[] = [];
    for (let i = 0; i < tiles.length; i++) {
      const t = tiles[i]!;
      (g.isWater(t.x, t.z) ? bridgeTiles : roadTiles).push(t);
      if (i > 0) {
        const p = tiles[i - 1]!;
        const dx = t.x - p.x, dz = t.z - p.z;
        if (Math.abs(dx) > 1 || Math.abs(dz) > 1) return false;
        if (dx !== 0 && dz !== 0) for (const c of [{ x: p.x + dx, z: p.z }, { x: p.x, z: p.z + dz }]) {
          if (!g.hasFlag(c.x, c.z, OccupancyFlag.ROAD) && !shoulderTiles.some((s) => s.x === c.x && s.z === c.z)) shoulderTiles.push(c);
        }
      }
    }
    const uniqRoad = dedupe(roadTiles);
    const uniqShoulder = shoulderTiles.filter((s) => !uniqRoad.some((r) => r.x === s.x && r.z === s.z));
    if (uniqRoad.length && !g.canReserveFootprint(uniqRoad, OccupancyFlag.ROAD)) return false;
    if (bridgeTiles.length && !g.canReserveFootprint(dedupe(bridgeTiles), OccupancyFlag.BRIDGE)) return false;
    if (uniqShoulder.length && !g.canReserveFootprint(uniqShoulder, OccupancyFlag.ROAD, { ignoreSteep: true })) return false;
    if (uniqRoad.length) g.reserveFootprint(uniqRoad, OccupancyFlag.ROAD, owner);
    if (bridgeTiles.length) g.reserveFootprint(dedupe(bridgeTiles), OccupancyFlag.BRIDGE, owner);
    if (uniqShoulder.length) g.reserveFootprint(uniqShoulder, OccupancyFlag.ROAD, owner, { ignoreSteep: true });
    for (const s of uniqShoulder) { const i = g.index(s.x, s.z); this.shoulders.set(i, (this.shoulders.get(i) ?? 0) + 1); }
    const rank = ERA_RANK[era];
    for (let i = 0; i < tiles.length; i++) {
      const a = g.index(tiles[i]!.x, tiles[i]!.z);
      if (!this.links.has(a)) this.links.set(a, new Set());
      this.tileEra.set(a, Math.max(this.tileEra.get(a) ?? 0, rank));
      this.tileWidth.set(a, Math.max(this.tileWidth.get(a) ?? 0, width));
      if (i > 0) {
        const b = g.index(tiles[i - 1]!.x, tiles[i - 1]!.z);
        if (a !== b) { this.links.get(a)!.add(b); this.links.get(b)!.add(a); }
      }
    }
    return true;
  }

  /** findPath + addRoute. Returns the route or null. */
  connect(from: TileCoord, to: TileCoord, opts: AddRouteOptions & RoadRouteOptions = {}): RoadRoute | null {
    if (from.x === to.x && from.z === to.z) {
      const r: RoadRoute = { tiles: [{ x: from.x, z: from.z }], cost: 0, bridges: 0 };
      return this.addRoute(r, opts) ? r : null;
    }
    const route = this.findPath(from, to, opts);
    if (!route) return null;
    return this.addRoute(route, opts) ? route : null;
  }

  /** True if any water tile of the jump (cx,cz) -> (cx+dx*k, cz+dz*k) is within spacing of another BRIDGE tile. */
  private nearForeignBridge(cx: number, cz: number, dx: number, dz: number, k: number, spacing: number): boolean {
    const g = this.grid;
    const r = Math.ceil(spacing);
    const xa = Math.min(cx + dx, cx + dx * (k - 1)), xb = Math.max(cx + dx, cx + dx * (k - 1));
    const za = Math.min(cz + dz, cz + dz * (k - 1)), zb = Math.max(cz + dz, cz + dz * (k - 1));
    for (let q = 1; q < k; q++) {
      const wx = cx + dx * q, wz = cz + dz * q;
      for (let z = wz - r; z <= wz + r; z++) for (let x = wx - r; x <= wx + r; x++) {
        if (!g.hasFlag(x, z, OccupancyFlag.BRIDGE)) continue;
        // Tiles on our own span line (same span) are not "foreign".
        if (dx !== 0 ? z === wz && x >= xa && x <= xb : x === wx && z >= za && z <= zb) continue;
        if (Math.hypot(x - wx, z - wz) < spacing) return true;
      }
    }
    return false;
  }

  /**
   * Closest existing network tile from a start tile, searched over dry, passable
   * tiles without new bridges (same slope/grade rules, preferring existing roads).
   * Returns null if none is reachable within roughly maxSteps tiles.
   */
  nearestNetworkTile(from: TileCoord, maxSteps = 12, overrides: RoadRouteOptions = {}): { tile: TileCoord; cost: number } | null {
    const o = { ...this.options, ...stripUndefined(overrides) };
    const g = this.grid;
    const fi = g.index(from.x, from.z);
    if (fi < 0) return null;
    if (this.links.has(fi)) return { tile: { x: from.x, z: from.z }, cost: 0 };
    if (!this.isRoadPassable(from.x, from.z, o.maxSlope)) return null;
    const dist = new Map<number, number>();
    const heap = new MinHeap();
    dist.set(fi, 0); heap.push(fi, 0);
    const limit = maxSteps * 2.2;
    while (heap.size) {
      const i = heap.pop();
      const d0 = dist.get(i)!;
      if (this.links.has(i)) {
        const x = i % g.width;
        return { tile: { x, z: Math.floor(i / g.width) }, cost: d0 };
      }
      if (d0 > limit) return null;
      const cx = i % g.width, cz = Math.floor(i / g.width);
      for (const [dx, dz] of DIR8) {
        const nx = cx + dx, nz = cz + dz;
        if (!this.isRoadPassable(nx, nz, o.maxSlope)) continue;
        const diag = dx !== 0 && dz !== 0;
        if (diag) {
          const a = g.getMask(cx + dx, cz), b = g.getMask(cx, cz + dz);
          if (((a | b) & (OccupancyFlag.WATER | BLOCK_ROAD)) !== 0) continue;
        }
        const len = diag ? Math.SQRT2 : 1;
        const grade = Math.abs(g.heightAt(nx, nz) - g.heightAt(cx, cz)) / (len * g.tileSize);
        if (grade > o.maxGrade) continue;
        const nd = d0 + len * (1 + o.slopeWeight * grade) * (g.hasFlag(nx, nz, OccupancyFlag.ROAD) ? o.roadReuseFactor : 1);
        const j = g.index(nx, nz);
        if (nd < (dist.get(j) ?? Infinity) - 1e-9) { dist.set(j, nd); heap.push(j, nd); }
      }
    }
    return null;
  }

  private removeNetworkTile(i: number): void {
    const g = this.grid;
    for (const j of this.links.get(i) ?? []) this.links.get(j)?.delete(i);
    this.links.delete(i);
    this.tileEra.delete(i);
    this.tileWidth.delete(i);
    const x = i % g.width, z = Math.floor(i / g.width);
    if (!this.shoulders.has(i)) g.releaseFootprint([{ x, z }], OccupancyFlag.ROAD | OccupancyFlag.BRIDGE, this.options.roadOwnerId);
  }

  /**
   * Tile-level clean-up: removes blind chains of ≤ `maxStubTiles` steps that end in
   * a non-anchor dead end, and whole road fragments that contain no anchor.
   * Releases the freed ROAD/BRIDGE tiles in the grid. Returns tiles removed.
   */
  pruneDeadStubs(maxStubTiles = 2): number {
    let removed = 0;
    for (let changed = true; changed;) {
      changed = false;
      for (const i of [...this.links.keys()].sort((a, b) => a - b)) {
        const nb = this.links.get(i);
        if (!nb || this.anchors.has(i)) continue;
        if (nb.size === 0) { this.removeNetworkTile(i); removed++; changed = true; continue; }
        if (nb.size !== 1) continue;
        const chain = [i];
        let prevT = i, cur = [...nb][0]!;
        while (!this.anchors.has(cur) && this.links.get(cur)!.size === 2 && chain.length <= maxStubTiles) {
          chain.push(cur);
          const next = [...this.links.get(cur)!].find((n) => n !== prevT)!;
          prevT = cur; cur = next;
        }
        const curDeg = this.links.get(cur)!.size;
        const isolatedEnd = !this.anchors.has(cur) && curDeg === 1;
        if (isolatedEnd) chain.push(cur);
        const steps = isolatedEnd ? chain.length - 1 : chain.length;
        if (steps <= maxStubTiles) {
          for (const t of chain) this.removeNetworkTile(t);
          removed += chain.length;
          changed = true;
        }
      }
    }
    // Fragments without any anchor are dead weight.
    const seen = new Set<number>();
    for (const s of [...this.links.keys()].sort((a, b) => a - b)) {
      if (seen.has(s)) continue;
      const comp: number[] = [];
      const stack = [s]; seen.add(s);
      let anchored = false;
      while (stack.length) {
        const c = stack.pop()!;
        comp.push(c);
        if (this.anchors.has(c)) anchored = true;
        for (const n of this.links.get(c) ?? []) if (!seen.has(n)) { seen.add(n); stack.push(n); }
      }
      if (!anchored) { for (const c of comp) this.removeNetworkTile(c); removed += comp.length; }
    }
    return removed;
  }

  /**
   * Prune stubs, then extract a {@link RoadGraph}: nodes at anchors, dead ends,
   * junctions (tile degree ≥ 3) and between consecutive bridges; each edge
   * carries at most one bridge. Points are simplified, corner-chamfered and
   * draped on the grid heights (bridge decks raised above the water).
   */
  build(maxStubTiles = 2): RoadGraph {
    this.pruneDeadStubs(maxStubTiles);
    const g = this.grid, w = g.width;
    const graph = new RoadGraph(g.tileSize);
    const isNodeTile = (i: number): boolean => this.anchors.has(i) || this.links.get(i)!.size !== 2;
    const sortedTiles = [...this.links.keys()].sort((a, b) => a - b);
    const visitedLink = new Set<number>();
    const N = w * g.depth;
    const linkKey = (a: number, b: number): number => (a < b ? a * N + b : b * N + a);
    const chains: number[][] = [];
    const walk = (startT: number, first: number): number[] => {
      const chain = [startT];
      let p = startT, c = first;
      visitedLink.add(linkKey(p, c));
      while (!isNodeTile(c) && c !== startT) {
        chain.push(c);
        const next = [...this.links.get(c)!].find((n) => n !== p && !visitedLink.has(linkKey(c, n)));
        if (next === undefined) break;
        visitedLink.add(linkKey(c, next));
        p = c; c = next;
      }
      chain.push(c);
      return chain;
    };
    const nodeTiles = new Set<number>();
    for (const t of sortedTiles) if (isNodeTile(t)) nodeTiles.add(t);
    for (const t of sortedTiles) {
      if (!nodeTiles.has(t)) continue;
      for (const n of [...this.links.get(t)!].sort((a, b) => a - b)) if (!visitedLink.has(linkKey(t, n))) chains.push(walk(t, n));
    }
    // Pure loops without node tiles.
    for (const t of sortedTiles) {
      for (const n of [...this.links.get(t)!].sort((a, b) => a - b)) {
        if (visitedLink.has(linkKey(t, n))) continue;
        nodeTiles.add(t);
        chains.push(walk(t, n));
      }
    }
    // Split chains so each edge has at most one water run.
    const pieces: number[][] = [];
    for (const ch of chains) {
      let startIdx = 0, runs = 0, inWater = false, lastLandAfterRun = -1;
      for (let k = 0; k < ch.length; k++) {
        const water = (g.occupancyMask[ch[k]!]! & OccupancyFlag.WATER) !== 0;
        if (water && !inWater) {
          runs++;
          if (runs === 2 && lastLandAfterRun > startIdx) {
            pieces.push(ch.slice(startIdx, lastLandAfterRun + 1));
            nodeTiles.add(ch[lastLandAfterRun]!);
            startIdx = lastLandAfterRun;
            runs = 1;
          }
        }
        if (!water && inWater) lastLandAfterRun = k;
        inWater = water;
      }
      pieces.push(ch.slice(startIdx));
    }
    // Nodes.
    const degree = new Map<number, number>();
    for (const p of pieces) {
      const a = p[0]!, b = p[p.length - 1]!;
      degree.set(a, (degree.get(a) ?? 0) + 1);
      degree.set(b, (degree.get(b) ?? 0) + 1);
    }
    const nodeId = (i: number): string => "n" + i;
    for (const t of [...nodeTiles].sort((a, b) => a - b)) {
      const deg = degree.get(t) ?? 0;
      const anchor = this.anchors.get(t);
      let kind: RoadNodeKind;
      if (anchor === "harbor") kind = "harbor";
      else if (deg >= 3) kind = "junction";
      else if (anchor) kind = anchor;
      else kind = deg <= 1 ? "endpoint" : "junction";
      const x = t % w, z = Math.floor(t / w);
      graph.addNode({ id: nodeId(t), x: x * g.tileSize, y: this.tileY(t), z: z * g.tileSize, kind }, anchor !== undefined);
    }
    let e = 0;
    for (const p of pieces) {
      if (p.length < 2) continue;
      graph.addEdge({ id: "e" + e++, fromNode: nodeId(p[0]!), toNode: nodeId(p[p.length - 1]!), ...this.chainGeometry(p) });
    }
    return graph;
  }

  private tileY(i: number): number {
    const g = this.grid;
    if ((g.occupancyMask[i]! & OccupancyFlag.WATER) !== 0) return g.waterSurface[i]! + this.options.bridgeClearance;
    return g.heights[i]!;
  }

  /** Polyline, width, era and bridge span for one tile chain. */
  private chainGeometry(chain: number[]): Omit<RoadEdge, "id" | "fromNode" | "toNode"> {
    const g = this.grid, w = g.width, ts = g.tileSize;
    const n = chain.length;
    const water = chain.map((i) => (g.occupancyMask[i]! & OccupancyFlag.WATER) !== 0);
    const tx = chain.map((i) => i % w), tz = chain.map((i) => Math.floor(i / w));
    const ys = chain.map((i) => g.heights[i]!);
    let ws = -1, we = -1;
    for (let k = 0; k < n; k++) if (water[k]) { if (ws < 0) ws = k; we = k; }
    const keep = new Array<boolean>(n).fill(false);
    keep[0] = true; keep[n - 1] = true;
    let abutS = -1, abutE = -1;
    if (ws >= 0) {
      abutS = ws - 1; abutE = we + 1;
      let surf = -Infinity;
      for (let k = ws; k <= we; k++) surf = Math.max(surf, g.waterSurface[chain[k]!]!);
      const deckMin = surf + this.options.bridgeClearance;
      const ya = abutS >= 0 ? ys[abutS]! : deckMin, yb = abutE < n ? ys[abutE]! : deckMin;
      for (let k = ws; k <= we; k++) {
        const t = (k - abutS) / (abutE - abutS);
        ys[k] = Math.max(deckMin, ya + (yb - ya) * t);
      }
      if (abutS >= 0) keep[abutS] = true;
      if (abutE < n) keep[abutE] = true;
      keep[ws] = true; keep[we] = true;
    }
    // Simplify: drop interior points on straight runs whose height is linear within tolerance.
    const idx: number[] = [0];
    const tol = 0.12 * ts + 0.05;
    for (let k = 1; k < n - 1; k++) {
      const last = idx[idx.length - 1]!;
      const straight = tx[k]! - tx[k - 1]! === tx[k + 1]! - tx[k]! && tz[k]! - tz[k - 1]! === tz[k + 1]! - tz[k]!;
      if (!keep[k] && straight && k - last < 4) {
        const t = (k - last) / (k + 1 - last);
        if (Math.abs(ys[last]! + (ys[k + 1]! - ys[last]!) * t - ys[k]!) <= tol) continue;
      }
      idx.push(k);
    }
    if (n > 1) idx.push(n - 1);
    // Points with chamfered land corners (cut stays inside the corner tile).
    const points: Vec3[] = [];
    const tags: number[] = [];
    for (let j = 0; j < idx.length; j++) {
      const k = idx[j]!;
      const px = tx[k]! * ts, pz = tz[k]! * ts;
      const isCorner = j > 0 && j < idx.length - 1 && !keep[k] && !water[k];
      if (isCorner) {
        const kp = idx[j - 1]!, kn = idx[j + 1]!;
        const ax = tx[k]! - tx[kp]!, az = tz[k]! - tz[kp]!, bx = tx[kn]! - tx[k]!, bz = tz[kn]! - tz[k]!;
        const la = Math.hypot(ax, az), lb = Math.hypot(bx, bz);
        if (la > 0 && lb > 0 && Math.abs(ax * bz - az * bx) > 1e-9) {
          const ux = ax / la, uz = az / la, vx = bx / lb, vz = bz / lb;
          const c1x = tx[k]! - 0.5 * ux, c1z = tz[k]! - 0.5 * uz, c2x = tx[k]! + 0.5 * vx, c2z = tz[k]! + 0.5 * vz;
          points.push({ x: c1x * ts, y: g.sampleHeight(c1x, c1z), z: c1z * ts }); tags.push(-1);
          points.push({ x: c2x * ts, y: g.sampleHeight(c2x, c2z), z: c2z * ts }); tags.push(-1);
          continue;
        }
      }
      points.push({ x: px, y: ys[k]!, z: pz }); tags.push(k);
    }
    let era = 0, width = 0;
    for (const i of chain) { era = Math.max(era, this.tileEra.get(i) ?? 0); width = Math.max(width, this.tileWidth.get(i) ?? 0); }
    const out: Omit<RoadEdge, "id" | "fromNode" | "toNode"> = {
      points, width: width || ROAD_WIDTH_BY_ERA.dirt * ts, era: ERA_BY_RANK[era]!, isBridge: ws >= 0,
    };
    if (ws >= 0) {
      const L = polylineLengthXZ(points);
      const arcAt = (k: number): number => {
        let a = 0;
        for (let j = 0; j < points.length; j++) {
          if (j > 0) a += Math.hypot(points[j]!.x - points[j - 1]!.x, points[j]!.z - points[j - 1]!.z);
          if (tags[j] === k) return a;
        }
        return -1;
      };
      const sa = abutS >= 0 ? arcAt(abutS) : 0, ea = abutE < n ? arcAt(abutE) : L;
      const startT = L > 0 ? Math.max(0, sa / L) : 0, endT = L > 0 ? Math.min(1, ea / L) : 1;
      out.bridgeSpan = { startT, endT: endT > startT ? endT : 1 };
    }
    return out;
  }
}

function dedupe(tiles: readonly TileCoord[]): TileCoord[] {
  const seen = new Set<string>();
  const out: TileCoord[] = [];
  for (const t of tiles) { const k = t.x + "," + t.z; if (!seen.has(k)) { seen.add(k); out.push(t); } }
  return out;
}

function stripUndefined<T extends object>(o: T): Partial<T> {
  const r: Partial<T> = {};
  for (const k of Object.keys(o) as (keyof T)[]) if (o[k] !== undefined) r[k] = o[k];
  return r;
}

export { NO_OWNER as ROAD_NO_OWNER };
