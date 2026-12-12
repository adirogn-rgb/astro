/**
 * generateDemoSettlement — deterministic demo village on generated terrain:
 * site search (coast / valley), plaza, non-overlapping lots with soft grading,
 * a dock only on navigable water, and a connected, stub-free road graph.
 *
 * Headless (no Three.js / DOM). Never uses Math.random.
 *
 * ## Soft grading (Myk planering)
 * The input terrain is NOT mutated. Grading is applied to the grid's private
 * height copy and returned as `heightDeltas` (per tile, row-major):
 * - every non-farm lot gets a flat pad: all footprint tiles are set to
 *   `padY` = mean footprint height (clamped ≥ local water surface + 0.2);
 * - a 1-tile transition ring around the pad moves halfway towards `padY`
 *   (`h += 0.5 * (padY - h)`), skipping water, other lots/farms/docks and ring tiles
 *   already blended by an earlier lot, so surrounding slopes stay intact;
 * - farms follow the natural terrain (no grading).
 * Lots are only accepted when their footprint height range is ≤ `maxLotHeightRange`,
 * so cut/fill stays small. Use {@link applySettlementGrading} to write the
 * deltas into a {@link Terrain} (recomputes slope/water and marks chunks dirty).
 * `minCornerY` = lowest graded height under the lot (its 4 world corners and
 * the pad) — the building base; walls on higher ground simply sink in.
 */
import { createPrng, hashSeed, type Prng } from "@astro/engine-core";
import type { Terrain } from "../terrain.js";
import {
  NO_WATER, OccupancyFlag, RESERVATION_FLAGS, SpatialGrid,
  type SpatialGridOptions, type SpatialTerrainSource, type TileCoord, type TileRect, type Vec3,
} from "./spatialGrid.js";
import {
  RoadGraph, RoadPlanner, roadEraForEpoch, type RoadEra, type RoadGraphData, type RoadPlannerOptions,
} from "./roadGraph.js";

export type BuildingType = "house" | "longhouse" | "workshop" | "granary" | "hall" | "farm";

export interface SettlementLot {
  id: string;
  /** Owner id used in the grid for this lot. */
  ownerId: number;
  buildingType: BuildingType;
  footprint: TileRect;
  /** World centre of the footprint at pad height. */
  center: Vec3;
  /** World point in the middle of the door wall (on the footprint edge), y = pad height. */
  doorPos: Vec3;
  /** Road tile directly in front of the door (a road-graph anchor). */
  doorTile: TileCoord;
  /** Yaw of the door's outward normal: `Math.atan2(dirX, dirZ)` (0 = +Z, PI/2 = +X). */
  facingAngle: number;
  /** Graded pad height (world units). */
  padY: number;
  /** Lowest graded terrain height under the lot — building base height. */
  minCornerY: number;
  /** Civilisation epoch index (0 = Steinalder … 9 = Romalder). */
  era: number;
}

export interface DockPlacement {
  id: string;
  ownerId: number;
  /** Coastal land tile reserved as DOCK. */
  tile: TileCoord;
  /** World point on the shoreline edge of the dock tile (y = water surface). */
  position: Vec3;
  /** Yaw towards open water, `Math.atan2(dx, dz)`. */
  facingAngle: number;
  waterBodyId: number;
  waterBodyArea: number;
  /** Landward road tile (a "harbor" road node). */
  accessTile: TileCoord;
}

export type SettlementSiteKind = "coast" | "valley";

export interface SettlementLayout {
  seed: number;
  era: number;
  siteKind: SettlementSiteKind;
  center: Vec3;
  centerTile: TileCoord;
  /** Plaza tiles (reserved as ROAD). */
  plaza: TileRect;
  grid: SpatialGrid;
  lots: SettlementLot[];
  docks: DockPlacement[];
  roads: RoadGraphData;
  roadGraph: RoadGraph;
  /** Soft-grading height change per tile (row-major, 0 where untouched). */
  heightDeltas: Float32Array;
}

export interface DemoSettlementOptions {
  /** Epoch index, default 1 (Jordbruk). */
  era?: number;
  /** Target number of lots incl. hall and farms. Default 16. */
  lotCount?: number;
  /** Search radius (tiles) for lots around the plaza. Default 16. */
  radius?: number;
  /** Max slope for building tiles. Default 0.9. */
  maxBuildSlope?: number;
  /** Max height range inside one lot footprint before grading. Default 1.6. */
  maxLotHeightRange?: number;
  /** Minimum empty tiles between two BUILDING footprints (garden/yard buffer). Default 2, never below 2. */
  minBuildingGapTiles?: number;
  grid?: SpatialGridOptions;
  roads?: RoadPlannerOptions;
}

const PLAZA_OWNER = 1, DOCK_OWNER_BASE = 50, LOT_OWNER_BASE = 100;

const SIZES: Readonly<Record<BuildingType, readonly [number, number]>> = {
  house: [2, 2], longhouse: [2, 4], workshop: [2, 3], granary: [2, 2], hall: [3, 4], farm: [4, 5],
};

/** Generate a deterministic demo settlement. Same terrain + seed → identical layout. */
export function generateDemoSettlement(
  terrain: SpatialTerrainSource, seed: number | string, options: DemoSettlementOptions = {},
): SettlementLayout {
  const seedNum = typeof seed === "string" ? hashSeed(seed) : seed >>> 0;
  const rng = createPrng(seedNum).fork(0x5e771e);
  const era = options.era ?? 1;
  const roadEra: RoadEra = roadEraForEpoch(era);
  const radius = options.radius ?? 16;
  const lotTarget = options.lotCount ?? 16;
  const maxBuildSlope = options.maxBuildSlope ?? 0.9;
  const maxRange = options.maxLotHeightRange ?? 1.6;
  const gap = Math.max(2, Math.floor(options.minBuildingGapTiles ?? 2));
  const grid = new SpatialGrid(terrain, options.grid ?? {});
  const original = new Float32Array(grid.heights);
  const planner = new RoadPlanner(grid, options.roads ?? {});
  const ts = grid.tileSize;
  const W = grid.width, D = grid.depth;

  // --- 1. Site -------------------------------------------------------------
  const seaDist = distanceToNavigableWater(grid);
  const candidates = scoreSites(grid, seaDist, radius, maxBuildSlope);
  if (candidates.length === 0) throw new Error("generateDemoSettlement: no buildable site");
  const top = candidates.slice(0, Math.min(6, candidates.length));
  const order = [rng.nextInt(0, top.length - 1), ...top.map((_, k) => k)];
  let centerTile: TileCoord | null = null;
  let plaza: TileRect | null = null;
  let siteKind: SettlementSiteKind = "valley";
  for (const k of order) {
    const c = top[k]!;
    const rect: TileRect = { x: c.x - 1, z: c.z - 1, width: 3, depth: 3 };
    if (!plazaOk(planner, rect)) continue;
    grid.reserveFootprint(rect, OccupancyFlag.ROAD, PLAZA_OWNER);
    centerTile = { x: c.x, z: c.z }; plaza = rect; siteKind = c.coast ? "coast" : "valley";
    break;
  }
  if (!centerTile || !plaza) {
    for (const c of candidates) {
      const rect: TileRect = { x: c.x - 1, z: c.z - 1, width: 3, depth: 3 };
      if (!plazaOk(planner, rect)) continue;
      grid.reserveFootprint(rect, OccupancyFlag.ROAD, PLAZA_OWNER);
      centerTile = { x: c.x, z: c.z }; plaza = rect; siteKind = c.coast ? "coast" : "valley";
      break;
    }
  }
  if (!centerTile || !plaza) throw new Error("generateDemoSettlement: no plaza site");
  const C = centerTile;
  planner.markAnchor(C, "junction");

  // --- 2. Dock -------------------------------------------------------------
  const docks: DockPlacement[] = [];
  const dockR = radius + 8;
  const dockCands: { x: number; z: number; d: number }[] = [];
  for (let z = C.z - dockR; z <= C.z + dockR; z++) for (let x = C.x - dockR; x <= C.x + dockR; x++) {
    const d = Math.hypot(x - C.x, z - C.z);
    if (d <= dockR && grid.canPlaceDock(x, z)) dockCands.push({ x, z, d });
  }
  dockCands.sort((a, b) => a.d - b.d || a.z - b.z || a.x - b.x);
  for (const dc of dockCands.slice(0, 40)) {
    const sd = grid.seaDirection(dc.x, dc.z)!;
    const access = { x: dc.x - sd.dx, z: dc.z - sd.dz };
    if (!planner.isRoadPassable(access.x, access.z) && !grid.hasFlag(access.x, access.z, OccupancyFlag.ROAD)) continue;
    const owner = DOCK_OWNER_BASE + docks.length;
    if (!grid.reserveFootprint([{ x: dc.x, z: dc.z }], OccupancyFlag.DOCK, owner)) continue;
    planner.markAnchor(access, "harbor");
    if (!planner.connect(access, C, { era: roadEra })) {
      planner.unmarkAnchor(access);
      grid.releaseFootprint([{ x: dc.x, z: dc.z }], OccupancyFlag.DOCK, owner);
      continue;
    }
    const wi = grid.index(dc.x + sd.dx, dc.z + sd.dz);
    docks.push({
      id: "dock" + docks.length, ownerId: owner, tile: { x: dc.x, z: dc.z },
      position: { x: (dc.x + 0.5 * sd.dx) * ts, y: grid.waterSurface[wi]!, z: (dc.z + 0.5 * sd.dz) * ts },
      facingAngle: sd.angle, waterBodyId: sd.waterBodyId, waterBodyArea: sd.areaTiles, accessTile: access,
    });
    break;
  }

  // --- 3. Lots -------------------------------------------------------------
  const lots: SettlementLot[] = [];
  const ringBlended = new Uint8Array(W * D);
  const farmTarget = Math.max(1, Math.round(lotTarget * 0.18));
  const plan: BuildingType[] = ["hall"];
  const early = era <= 3;
  while (plan.length < lotTarget - farmTarget) plan.push(pickType(rng, early));
  for (let f = 0; f < farmTarget; f++) plan.push("farm");
  for (const type of plan) {
    const [bw, bd] = SIZES[type];
    const isFarm = type === "farm";
    const rMin = type === "hall" ? 3.5 : isFarm ? radius * 0.6 : 4;
    const rMax = type === "hall" ? 5.5 : isFarm ? radius + 8 : radius + 3;
    for (let attempt = 0; attempt < 90; attempt++) {
      const ang = rng.nextFloat() * Math.PI * 2;
      const r = rMin + rng.nextFloat() * (rMax - rMin);
      const swap = rng.chance(0.5);
      const fw = swap ? bd : bw, fd = swap ? bw : bd;
      const cx = C.x + Math.cos(ang) * r, cz = C.z + Math.sin(ang) * r;
      const rect: TileRect = { x: Math.round(cx - (fw - 1) / 2), z: Math.round(cz - (fd - 1) / 2), width: fw, depth: fd };
      const placed = tryPlaceLot(grid, planner, rect, type, C, lots.length, maxBuildSlope, maxRange, roadEra, gap);
      if (!placed) continue;
      const { door, dir } = placed;
      // Soft grading (non-farm lots).
      let padY = 0;
      let minH = Infinity;
      for (let z = rect.z; z < rect.z + rect.depth; z++) for (let x = rect.x; x < rect.x + rect.width; x++) padY += grid.heights[z * W + x]!;
      padY /= rect.width * rect.depth;
      if (!isFarm) {
        let waterTop = -Infinity;
        for (let z = rect.z - 1; z <= rect.z + rect.depth; z++) for (let x = rect.x - 1; x <= rect.x + rect.width; x++) {
          const i = grid.index(x, z);
          if (i >= 0 && grid.waterBodyId[i] !== NO_WATER) waterTop = Math.max(waterTop, grid.waterSurface[i]!);
        }
        padY = Math.max(padY, waterTop + 0.2, grid.seaLevel + 0.2);
        for (let z = rect.z; z < rect.z + rect.depth; z++) for (let x = rect.x; x < rect.x + rect.width; x++) grid.heights[z * W + x] = padY;
        for (let z = rect.z - 1; z <= rect.z + rect.depth; z++) for (let x = rect.x - 1; x <= rect.x + rect.width; x++) {
          const inside = x >= rect.x && x < rect.x + rect.width && z >= rect.z && z < rect.z + rect.depth;
          const i = grid.index(x, z);
          if (inside || i < 0 || ringBlended[i]) continue;
          const m = grid.occupancyMask[i]!;
          if ((m & (OccupancyFlag.WATER | OccupancyFlag.BUILDING | OccupancyFlag.FARM | OccupancyFlag.DOCK | OccupancyFlag.BRIDGE)) !== 0) continue;
          grid.heights[i] = grid.heights[i]! + 0.5 * (padY - grid.heights[i]!);
          ringBlended[i] = 1;
        }
      }
      const corners = [
        grid.sampleHeight(rect.x - 0.5, rect.z - 0.5), grid.sampleHeight(rect.x + rect.width - 0.5, rect.z - 0.5),
        grid.sampleHeight(rect.x - 0.5, rect.z + rect.depth - 0.5), grid.sampleHeight(rect.x + rect.width - 0.5, rect.z + rect.depth - 0.5),
      ];
      for (let z = rect.z; z < rect.z + rect.depth; z++) for (let x = rect.x; x < rect.x + rect.width; x++) minH = Math.min(minH, grid.heights[z * W + x]!);
      const minCornerY = Math.min(minH, ...corners);
      const centerY = isFarm ? grid.sampleHeight(rect.x + (rect.width - 1) / 2, rect.z + (rect.depth - 1) / 2) : padY;
      const k = lots.length;
      lots.push({
        id: "lot" + k, ownerId: LOT_OWNER_BASE + k, buildingType: type, footprint: rect,
        center: { x: (rect.x + (rect.width - 1) / 2) * ts, y: centerY, z: (rect.z + (rect.depth - 1) / 2) * ts },
        doorPos: { x: (door.x - 0.5 * dir.dx) * ts, y: isFarm ? grid.sampleHeight(door.x - 0.5 * dir.dx, door.z - 0.5 * dir.dz) : padY, z: (door.z - 0.5 * dir.dz) * ts },
        doorTile: door, facingAngle: Math.atan2(dir.dx, dir.dz), padY, minCornerY, era,
      });
      break;
    }
  }

  // --- 4. Optional bridge over a nearby narrow water crossing -----------------
  tryBridge(grid, planner, C, radius + 10, roadEra);

  // --- 5. Graph --------------------------------------------------------------
  const roadGraph = planner.build(2);
  const heightDeltas = new Float32Array(W * D);
  for (let i = 0; i < W * D; i++) heightDeltas[i] = grid.heights[i]! - original[i]!;
  return {
    seed: seedNum, era, siteKind,
    center: { x: C.x * ts, y: grid.heights[C.z * W + C.x]!, z: C.z * ts },
    centerTile: C, plaza, grid, lots, docks,
    roads: roadGraph.toData(), roadGraph, heightDeltas,
  };
}

/**
 * Write a layout's soft grading into a {@link Terrain} (heights += deltas),
 * then recompute slope + water bodies and mark the touched chunks dirty.
 */
export function applySettlementGrading(terrain: Terrain, layout: Pick<SettlementLayout, "heightDeltas">): number {
  const { width: w, heights } = terrain.data;
  let changed = 0;
  for (let i = 0; i < layout.heightDeltas.length && i < heights.length; i++) {
    const dlt = layout.heightDeltas[i]!;
    if (dlt === 0) continue;
    heights[i] = heights[i]! + dlt;
    const x = i % w, z = (i - x) / w;
    terrain.dirty.markTileDirty(x, z, { heights: true, occupancy: true });
    changed++;
  }
  if (changed > 0) { terrain.recomputeSlope(); terrain.rebuildWaterBodies(); }
  return changed;
}

// ---------------------------------------------------------------------------
// Internals
// ---------------------------------------------------------------------------

function pickType(rng: Prng, early: boolean): BuildingType {
  const table: readonly (readonly [BuildingType, number])[] = early
    ? [["house", 4], ["longhouse", 3], ["workshop", 1.5], ["granary", 1.5]]
    : [["house", 6], ["longhouse", 1], ["workshop", 2.5], ["granary", 1]];
  let total = 0;
  for (const [, wgt] of table) total += wgt;
  let r = rng.nextFloat() * total;
  for (const [t, wgt] of table) { r -= wgt; if (r < 0) return t; }
  return "house";
}

function plazaOk(planner: RoadPlanner, rect: TileRect): boolean {
  const g = planner.grid;
  if (!g.canReserveFootprint(rect, OccupancyFlag.ROAD, { allowSameFlag: false })) return false;
  for (let z = rect.z; z < rect.z + rect.depth; z++) for (let x = rect.x; x < rect.x + rect.width; x++) if (!planner.isRoadPassable(x, z)) return false;
  return true;
}

/** Multi-source BFS distance (tiles, 4-connected) to navigable water; 9999 if none. */
function distanceToNavigableWater(grid: SpatialGrid): Int32Array {
  const W = grid.width, n = W * grid.depth;
  const dist = new Int32Array(n).fill(9999);
  const q = new Int32Array(n);
  let qh = 0, qt = 0;
  for (let i = 0; i < n; i++) if (grid.isNavigableBody(grid.waterBodyId[i]!)) { dist[i] = 0; q[qt++] = i; }
  while (qh < qt) {
    const i = q[qh++]!;
    const x = i % W, z = (i - x) / W, nd = dist[i]! + 1;
    const nb = [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, z > 0 ? i - W : -1, z < grid.depth - 1 ? i + W : -1];
    for (const j of nb) if (j >= 0 && dist[j]! > nd) { dist[j] = nd; q[qt++] = j; }
  }
  return dist;
}

interface SiteCandidate { x: number; z: number; score: number; coast: boolean }

function scoreSites(grid: SpatialGrid, seaDist: Int32Array, radius: number, maxSlope: number): SiteCandidate[] {
  const W = grid.width, D = grid.depth;
  const margin = Math.min(radius + 4, Math.floor(Math.min(W, D) / 2) - 2);
  const out: SiteCandidate[] = [];
  const R = 7;
  for (let z = margin; z < D - margin; z += 3) for (let x = margin; x < W - margin; x += 3) {
    const i = z * W + x;
    if ((grid.occupancyMask[i]! & (OccupancyFlag.WATER | OccupancyFlag.STEEP)) !== 0 || grid.slope[i]! > maxSlope) continue;
    let good = 0, total = 0, ringH = 0, ringN = 0;
    for (let dz = -R; dz <= R; dz++) for (let dx = -R; dx <= R; dx++) {
      if (dx * dx + dz * dz > R * R) continue;
      const j = grid.index(x + dx, z + dz);
      if (j < 0) continue;
      total++;
      if (grid.waterBodyId[j] === NO_WATER && grid.slope[j]! <= maxSlope) good++;
      if (dx * dx + dz * dz > (R - 2) * (R - 2)) { ringH += grid.heights[j]!; ringN++; }
    }
    const flat = good / Math.max(1, total);
    if (flat < 0.45) continue;
    const sd = seaDist[i]!;
    const coast = sd >= 2 && sd <= 12;
    const coastScore = coast ? 1 - Math.abs(sd - 5) * 0.05 : 0;
    const valley = ringN ? Math.max(-1, Math.min(1, (ringH / ringN - grid.heights[i]!) * 0.15)) : 0;
    const elev = Math.max(0, grid.heights[i]! - grid.seaLevel);
    const score = flat * 2 + coastScore + valley * 0.4 - elev * 0.02 - grid.slope[i]! * 0.3;
    out.push({ x, z, score, coast });
  }
  out.sort((a, b) => b.score - a.score || a.z - b.z || a.x - b.x);
  return out;
}

function tryPlaceLot(
  grid: SpatialGrid, planner: RoadPlanner, rect: TileRect, type: BuildingType, C: TileCoord,
  index: number, maxSlope: number, maxRange: number, roadEra: RoadEra, gap: number,
): { door: TileCoord; dir: { dx: number; dz: number } } | null {
  const flag = type === "farm" ? OccupancyFlag.FARM : OccupancyFlag.BUILDING;
  const isFarm = type === "farm";
  if (!grid.canReserveFootprint(rect, flag)) return null;
  let lo = Infinity, hi = -Infinity;
  for (let z = rect.z; z < rect.z + rect.depth; z++) for (let x = rect.x; x < rect.x + rect.width; x++) {
    if (grid.getSlope(x, z) > maxSlope) return null;
    const h = grid.heightAt(x, z);
    lo = Math.min(lo, h); hi = Math.max(hi, h);
  }
  if (hi - lo > maxRange) return null;
  // Yard buffer: gap (>= 2) empty tiles between BUILDING footprints (Chebyshev), and
  // 1-tile clearance from farms / docks (and from buildings for farms); roads may touch.
  const near = isFarm ? 1 : gap;
  for (let z = rect.z - near; z <= rect.z + rect.depth - 1 + near; z++)
    for (let x = rect.x - near; x <= rect.x + rect.width - 1 + near; x++) {
      if (grid.hasFlag(x, z, OccupancyFlag.BUILDING)) return null;
    }
  for (let z = rect.z - 1; z <= rect.z + rect.depth; z++) for (let x = rect.x - 1; x <= rect.x + rect.width; x++) {
    if (grid.hasFlag(x, z, OccupancyFlag.FARM | OccupancyFlag.DOCK)) return null;
  }
  // Door on the side facing the plaza.
  const mx = rect.x + (rect.width - 1) / 2, mz = rect.z + (rect.depth - 1) / 2;
  const vx = C.x - mx, vz = C.z - mz;
  const sides: { dx: number; dz: number }[] = Math.abs(vx) >= Math.abs(vz)
    ? [{ dx: Math.sign(vx) || 1, dz: 0 }, { dx: 0, dz: Math.sign(vz) || 1 }]
    : [{ dx: 0, dz: Math.sign(vz) || 1 }, { dx: Math.sign(vx) || 1, dz: 0 }];
  const owner = 100 + index;
  for (const dir of sides) {
    const door: TileCoord = dir.dx !== 0
      ? { x: dir.dx > 0 ? rect.x + rect.width : rect.x - 1, z: rect.z + Math.floor((rect.depth - 1) / 2) }
      : { x: rect.x + Math.floor((rect.width - 1) / 2), z: dir.dz > 0 ? rect.z + rect.depth : rect.z - 1 };
    if (!planner.isRoadPassable(door.x, door.z)) continue;
    if (!grid.reserveFootprint(rect, flag, owner)) return null;
    // Short branch to the nearest existing street (trunk) when close, else straight to the plaza.
    const nearNet = planner.nearestNetworkTile(door, 10);
    const target: TileCoord = nearNet && nearNet.cost <= 8 ? nearNet.tile : C;
    planner.markAnchor(door, "endpoint");
    if (planner.connect(door, target, { era: roadEra }) || (target !== C && planner.connect(door, C, { era: roadEra }))) return { door, dir };
    planner.unmarkAnchor(door);
    grid.releaseFootprint(rect, flag, owner);
  }
  return null;
}

function tryBridge(grid: SpatialGrid, planner: RoadPlanner, C: TileCoord, R: number, roadEra: RoadEra): boolean {
  const maxB = planner.options.maxBridgeTiles;
  if (maxB <= 0) return false;
  const dirs = [[1, 0], [0, 1], [-1, 0], [0, -1]] as const;
  const cands: { x: number; z: number; d: number; dx: number; dz: number; len: number }[] = [];
  for (let z = C.z - R; z <= C.z + R; z++) for (let x = C.x - R; x <= C.x + R; x++) {
    const d = Math.hypot(x - C.x, z - C.z);
    if (d > R || !planner.isRoadPassable(x, z)) continue;
    for (const [dx, dz] of dirs) {
      let k = 1;
      while (k <= maxB && grid.isWater(x + dx * k, z + dz * k) && !grid.hasFlag(x + dx * k, z + dz * k, RESERVATION_FLAGS)) k++;
      const water = k - 1;
      if (water < 2 || k > maxB) continue;
      const fx = x + dx * k, fz = z + dz * k;
      if (!planner.isRoadPassable(fx, fz)) continue;
      cands.push({ x: fx, z: fz, d, dx, dz, len: water });
    }
  }
  cands.sort((a, b) => a.d - b.d || a.len - b.len || a.z - b.z || a.x - b.x);
  for (const c of cands.slice(0, 8)) {
    // Far-bank target a few tiles beyond the landing, falling back to the landing.
    let target: TileCoord = { x: c.x, z: c.z };
    for (let s = 3; s >= 1; s--) {
      const t = { x: c.x + c.dx * s, z: c.z + c.dz * s };
      let ok = true;
      for (let q = 0; q <= s; q++) if (!planner.isRoadPassable(c.x + c.dx * q, c.z + c.dz * q)) ok = false;
      if (ok) { target = t; break; }
    }
    const route = planner.findPath(C, target);
    if (!route || route.bridges < 1) continue;
    if (!planner.addRoute(route, { era: roadEra })) continue;
    planner.markAnchor(target, "endpoint");
    return true;
  }
  return false;
}
