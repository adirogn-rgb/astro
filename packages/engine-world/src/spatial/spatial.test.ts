import { describe, expect, it } from "vitest";
import { generateWorld } from "../generator.js";
import { Terrain } from "../terrain.js";
import { createHeightfield } from "../types.js";
import {
  MIN_DOCK_SPACING_TILES, MIN_SEA_TILES, NO_OWNER, NO_WATER, OccupancyFlag, RoadGraph, RoadPlanner,
  SpatialGrid, applySettlementGrading, footprintTiles, generateDemoSettlement, polylineLengthXZ,
  type RoadEdge, type SettlementLayout, type TileCoord,
} from "./index.js";

/** 64×64 synthetic terrain built through the real Terrain water pipeline. */
function synthTerrain(height: (x: number, z: number) => number): Terrain {
  const t = new Terrain({ chunksX: 2, chunksZ: 2 });
  const { width: w, depth: d, heights } = t.data;
  for (let z = 0; z < d; z++) for (let x = 0; x < w; x++) heights[z * w + x] = height(x, z);
  t.recomputeSlope();
  t.rebuildWaterBodies();
  return t;
}

// Flat land at +1, a 3×3 pond at (10..12, 10..12), open sea for x >= 44.
const pondAndSea = (): Terrain => synthTerrain((x, z) => (x >= 44 ? -1 : x >= 10 && x <= 12 && z >= 10 && z <= 12 ? -1 : 1));

function edgeTiles(e: RoadEdge, ts: number): TileCoord[] {
  const out: TileCoord[] = [];
  for (let k = 1; k < e.points.length; k++) {
    const a = e.points[k - 1]!, b = e.points[k]!;
    const n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / ts * 8));
    for (let s = 0; s <= n; s++) {
      const t = s / n;
      out.push({ x: Math.round((a.x + (b.x - a.x) * t) / ts - 1e-6), z: Math.round((a.z + (b.z - a.z) * t) / ts - 1e-6) });
    }
  }
  return out;
}

describe("SpatialGrid", () => {
  it("flags water, steep tiles and measures exact water-body areas", () => {
    const g = new SpatialGrid(pondAndSea());
    const pond = g.getWaterBodyId(11, 11), sea = g.getWaterBodyId(50, 30);
    expect(pond).not.toBe(NO_WATER);
    expect(sea).not.toBe(NO_WATER);
    expect(g.getWaterBodyArea(pond)).toBe(9);
    expect(g.getWaterBodyArea(sea)).toBe(20 * 64);
    expect(g.isWater(11, 11)).toBe(true);
    expect(g.hasFlag(11, 11, OccupancyFlag.WATER)).toBe(true);
    expect(g.getWaterBodyId(5, 5)).toBe(NO_WATER);
    expect(g.getOwner(5, 5)).toBe(NO_OWNER);
    const cliff = new SpatialGrid(synthTerrain((x) => (x >= 32 ? 20 : 0)));
    expect(cliff.hasFlag(32, 10, OccupancyFlag.STEEP)).toBe(true);
    expect(cliff.hasFlag(10, 10, OccupancyFlag.STEEP)).toBe(false);
  });

  it("flood-fills water deterministically when the terrain has no water-body data", () => {
    const hf = createHeightfield(32, 32, 1, 0);
    for (let z = 0; z < 32; z++) for (let x = 0; x < 32; x++) hf.heights[z * 32 + x] = (x < 4 && z < 4) || x >= 28 ? -1 : 1;
    const g = new SpatialGrid({ data: hf });
    expect(g.getWaterBodyArea(g.getWaterBodyId(1, 1))).toBe(16);
    expect(g.getWaterBodyArea(g.getWaterBodyId(30, 10))).toBe(4 * 32);
    expect(g.getWaterBodyId(1, 1)).not.toBe(g.getWaterBodyId(30, 10));
    expect(g.tileToWorld(3, 4)).toEqual({ x: 3, y: 1, z: 4 });
    expect(g.worldToTile(3.4, 4.6)).toEqual({ x: 3, z: 5 });
  });

  it("reserves atomically with zero overlap and releases by owner", () => {
    const g = new SpatialGrid(pondAndSea());
    const house = { x: 20, z: 20, width: 2, depth: 2 };
    expect(g.reserveFootprint(house, OccupancyFlag.BUILDING, 7)).toBe(true);
    expect(g.getOwner(21, 21)).toBe(7);
    // Partial overlap: nothing written.
    const overlap = { x: 21, z: 21, width: 3, depth: 3 };
    for (const f of [OccupancyFlag.BUILDING, OccupancyFlag.ROAD, OccupancyFlag.FARM, OccupancyFlag.DOCK, OccupancyFlag.BRIDGE]) {
      expect(g.canReserveFootprint(overlap, f)).toBe(false);
      expect(g.reserveFootprint(overlap, f, 9)).toBe(false);
    }
    expect(g.getMask(23, 23)).toBe(OccupancyFlag.NONE);
    // Roads may share roads, buildings may not.
    const road = [{ x: 25, z: 20 }, { x: 26, z: 20 }];
    expect(g.reserveFootprint(road, OccupancyFlag.ROAD, 1)).toBe(true);
    expect(g.reserveFootprint([{ x: 26, z: 20 }, { x: 27, z: 20 }], OccupancyFlag.ROAD, 2)).toBe(true);
    expect(g.getOwner(26, 20)).toBe(1);
    expect(g.reserveFootprint([{ x: 27, z: 20 }], OccupancyFlag.BUILDING, 3)).toBe(false);
    expect(g.reserveFootprint([{ x: 27, z: 20 }], OccupancyFlag.ROAD, 3, { allowSameFlag: false })).toBe(false);
    // Water: only bridges.
    expect(g.canReserveFootprint([{ x: 11, z: 11 }], OccupancyFlag.ROAD)).toBe(false);
    expect(g.canReserveFootprint([{ x: 11, z: 11 }], OccupancyFlag.BUILDING)).toBe(false);
    expect(g.canReserveFootprint([{ x: 11, z: 11 }], OccupancyFlag.BRIDGE)).toBe(true);
    // Invalid flags / out of bounds / duplicates.
    expect(g.canReserveFootprint(house, OccupancyFlag.WATER)).toBe(false);
    expect(g.canReserveFootprint(house, OccupancyFlag.BUILDING | OccupancyFlag.ROAD)).toBe(false);
    expect(g.canReserveFootprint({ x: 63, z: 0, width: 2, depth: 1 }, OccupancyFlag.BUILDING)).toBe(false);
    expect(g.canReserveFootprint([{ x: 1, z: 1 }, { x: 1, z: 1 }], OccupancyFlag.BUILDING)).toBe(false);
    // Release only by owner; terrain flags survive.
    expect(g.releaseFootprint(house, OccupancyFlag.BUILDING, 99)).toBe(0);
    expect(g.releaseFootprint(house, OccupancyFlag.BUILDING, 7)).toBe(4);
    expect(g.getMask(20, 20)).toBe(OccupancyFlag.NONE);
    expect(g.getOwner(20, 20)).toBe(NO_OWNER);
    expect(g.releaseFootprint([{ x: 11, z: 11 }], OccupancyFlag.WATER)).toBe(0);
    expect(g.isWater(11, 11)).toBe(true);
  });

  it("never places docks in small ponds, accepts the sea and enforces dock spacing", () => {
    const g = new SpatialGrid(pondAndSea());
    expect(MIN_SEA_TILES).toBeGreaterThan(9);
    // Pond shore: water body too small.
    for (const [x, z] of [[9, 11], [13, 11], [11, 9], [11, 13]] as const) expect(g.canPlaceDock(x, z)).toBe(false);
    expect(g.seaDirection(9, 11)).toBeNull();
    // Sea shore.
    expect(g.canPlaceDock(43, 30)).toBe(true);
    const dir = g.seaDirection(43, 30)!;
    expect(dir.dx).toBe(1);
    expect(dir.dz).toBe(0);
    expect(dir.angle).toBeCloseTo(Math.PI / 2);
    expect(dir.areaTiles).toBeGreaterThanOrEqual(MIN_SEA_TILES);
    // Not on water, not inland.
    expect(g.canPlaceDock(46, 30)).toBe(false);
    expect(g.canPlaceDock(30, 30)).toBe(false);
    // Spacing.
    expect(g.reserveFootprint([{ x: 43, z: 30 }], OccupancyFlag.DOCK, 50)).toBe(true);
    expect(g.canPlaceDock(43, 30)).toBe(false);
    expect(g.canPlaceDock(43, 30 + MIN_DOCK_SPACING_TILES - 1)).toBe(false);
    expect(g.canPlaceDock(43, 30 + MIN_DOCK_SPACING_TILES)).toBe(true);
    // A terrain-classified pond is rejected even if the area threshold is lowered.
    expect(g.canPlaceDock(9, 11, { minSeaTiles: 9 })).toBe(false);
    // Option override for spacing.
    expect(g.canPlaceDock(43, 33, { minDockSpacingTiles: 2 })).toBe(true);
  });
});

describe("RoadPlanner / RoadGraph", () => {
  it("routes around a steep cliff instead of climbing it", () => {
    // 20-unit cliff wall for z < 48 between x 30..33; flat pass for z >= 48.
    const t = synthTerrain((x, z) => (x >= 30 && x <= 33 && z < 48 ? 20 : 1));
    const g = new SpatialGrid(t);
    const p = new RoadPlanner(g, { searchMargin: 40 });
    const route = p.findPath({ x: 20, z: 20 }, { x: 45, z: 20 })!;
    expect(route).not.toBeNull();
    expect(route.bridges).toBe(0);
    let maxSlope = 0, maxGrade = 0, maxZ = 0;
    for (let i = 0; i < route.tiles.length; i++) {
      const a = route.tiles[i]!;
      maxSlope = Math.max(maxSlope, g.getSlope(a.x, a.z));
      maxZ = Math.max(maxZ, a.z);
      if (i > 0) {
        const b = route.tiles[i - 1]!;
        expect(Math.max(Math.abs(a.x - b.x), Math.abs(a.z - b.z))).toBe(1);
        maxGrade = Math.max(maxGrade, Math.abs(g.heightAt(a.x, a.z) - g.heightAt(b.x, b.z)) / Math.hypot(a.x - b.x, a.z - b.z));
      }
    }
    expect(maxSlope).toBeLessThanOrEqual(p.options.maxSlope);
    expect(maxGrade).toBeLessThanOrEqual(p.options.maxGrade);
    expect(maxZ).toBeGreaterThanOrEqual(47);
    // Without a pass there is no legal road.
    const wall = new SpatialGrid(synthTerrain((x) => (x >= 30 && x <= 33 ? 20 : 1)));
    expect(new RoadPlanner(wall, { searchMargin: 40 }).findPath({ x: 20, z: 20 }, { x: 45, z: 20 })).toBeNull();
  });

  it("crosses water only as a straight bridge with a valid span", () => {
    // River channel x = 30..32 over the whole map.
    const t = synthTerrain((x) => (x >= 30 && x <= 32 ? -0.6 : 0.5));
    const g = new SpatialGrid(t);
    const p = new RoadPlanner(g);
    p.markAnchor({ x: 20, z: 20 });
    p.markAnchor({ x: 40, z: 20 });
    const route = p.connect({ x: 20, z: 20 }, { x: 40, z: 20 })!;
    expect(route.bridges).toBe(1);
    for (let x = 30; x <= 32; x++) {
      expect(g.hasFlag(x, 20, OccupancyFlag.BRIDGE)).toBe(true);
      expect(g.hasFlag(x, 20, OccupancyFlag.ROAD)).toBe(false);
    }
    const graph = p.build();
    const bridges = [...graph.edges.values()].filter((e) => e.isBridge);
    expect(bridges.length).toBe(1);
    const b = bridges[0]!;
    expect(b.bridgeSpan).toBeDefined();
    expect(b.bridgeSpan!.startT).toBeGreaterThanOrEqual(0);
    expect(b.bridgeSpan!.startT).toBeLessThan(b.bridgeSpan!.endT);
    expect(b.bridgeSpan!.endT).toBeLessThanOrEqual(1);
    // Deck sits above the water across the span.
    const L = polylineLengthXZ(b.points);
    let a = 0;
    for (let k = 0; k < b.points.length; k++) {
      if (k > 0) a += Math.hypot(b.points[k]!.x - b.points[k - 1]!.x, b.points[k]!.z - b.points[k - 1]!.z);
      const tt = a / L;
      if (tt > b.bridgeSpan!.startT + 1e-6 && tt < b.bridgeSpan!.endT - 1e-6) expect(b.points[k]!.y).toBeGreaterThan(0 + 0.5);
    }
    for (const e of graph.edges.values()) if (!e.isBridge) expect(e.bridgeSpan).toBeUndefined();
    // Too wide for maxBridgeTiles → no route.
    const wide = new SpatialGrid(synthTerrain((x) => (x >= 25 && x <= 36 ? -0.6 : 0.5)));
    expect(new RoadPlanner(wide).findPath({ x: 20, z: 20 }, { x: 40, z: 20 })).toBeNull();
  });

  it("avoids buildings and leaves corner tiles of diagonal steps reserved", () => {
    const g = new SpatialGrid(synthTerrain(() => 1));
    expect(g.reserveFootprint({ x: 28, z: 10, width: 4, depth: 30 }, OccupancyFlag.BUILDING, 5)).toBe(true);
    const p = new RoadPlanner(g, { searchMargin: 30 });
    const r = p.connect({ x: 20, z: 20 }, { x: 40, z: 25 })!;
    expect(r).not.toBeNull();
    for (const t of r.tiles) expect(g.hasFlag(t.x, t.z, OccupancyFlag.BUILDING)).toBe(false);
    for (let i = 1; i < r.tiles.length; i++) {
      const a = r.tiles[i - 1]!, b = r.tiles[i]!;
      if (a.x !== b.x && a.z !== b.z) {
        expect(g.hasFlag(b.x, a.z, OccupancyFlag.ROAD)).toBe(true);
        expect(g.hasFlag(a.x, b.z, OccupancyFlag.ROAD)).toBe(true);
      }
    }
  });

  it("prunes 1–2 tile blind stubs and isolated nodes in a RoadGraph", () => {
    const g = new RoadGraph(1);
    const node = (id: string, x: number, z: number, anchor = false) => g.addNode({ id, x, y: 0, z, kind: "endpoint" }, anchor);
    const edge = (a: string, b: string, pts: [number, number][]) => g.addEdge({ fromNode: a, toNode: b, points: pts.map(([x, z]) => ({ x, y: 0, z })), width: 0.7, era: "dirt", isBridge: false });
    node("A", 0, 0, true); node("B", 10, 0); node("C", 20, 0, true);
    node("S1", 10, 1); node("S2", 10, -2); node("L", 10, 6); node("Iso", 50, 50); node("Door", 20, 1, true);
    edge("A", "B", [[0, 0], [10, 0]]); edge("B", "C", [[10, 0], [20, 0]]);
    edge("B", "S1", [[10, 0], [10, 1]]); edge("B", "S2", [[10, 0], [10, -2]]); edge("B", "L", [[10, 0], [10, 6]]);
    edge("C", "Door", [[20, 0], [20, 1]]);
    expect(g.findDeadStubs(2).length).toBe(2);
    expect(g.pruneDeadStubs(2)).toBe(2);
    expect(g.findDeadStubs(2)).toEqual([]);
    expect(g.nodes.has("S1")).toBe(false);
    expect(g.nodes.has("S2")).toBe(false);
    expect(g.nodes.has("Iso")).toBe(false);
    expect(g.nodes.has("L")).toBe(true);
    expect(g.nodes.has("Door")).toBe(true);
    expect(g.isConnected()).toBe(true);
    const copy = RoadGraph.fromData(g.toData(), 1, g.anchors);
    expect(copy.toData()).toEqual(g.toData());
  });

  it("prunes blind tile stubs in the planner and releases their grid tiles", () => {
    const g = new SpatialGrid(synthTerrain(() => 1));
    const p = new RoadPlanner(g);
    p.markAnchor({ x: 10, z: 10 }); p.markAnchor({ x: 30, z: 10 });
    p.connect({ x: 10, z: 10 }, { x: 30, z: 10 });
    p.connect({ x: 20, z: 10 }, { x: 20, z: 12 }); // 2-tile spur, no anchor
    p.connect({ x: 40, z: 40 }, { x: 45, z: 40 }); // isolated fragment, no anchor
    const graph = p.build(2);
    expect(g.hasFlag(20, 12, OccupancyFlag.ROAD)).toBe(false);
    expect(g.hasFlag(20, 11, OccupancyFlag.ROAD)).toBe(false);
    expect(g.hasFlag(42, 40, OccupancyFlag.ROAD)).toBe(false);
    expect(g.hasFlag(20, 10, OccupancyFlag.ROAD)).toBe(true);
    expect(graph.findDeadStubs(2)).toEqual([]);
    expect(graph.isConnected()).toBe(true);
    expect(graph.nodes.size).toBe(2);
    expect(graph.edges.size).toBe(1);
    const e = [...graph.edges.values()][0]!;
    expect(e.points[0]).toMatchObject({ x: 10, z: 10 });
    expect(e.points[e.points.length - 1]).toMatchObject({ x: 30, z: 10 });
  });
});

describe("generateDemoSettlement", () => {
  const world = generateWorld({ seed: 1234 });
  const world2 = generateWorld({ seed: 1 });
  const seeds = [1, 2, 3, 7, 42];
  const layouts: SettlementLayout[] = [];
  for (const w of [world, world2]) for (const s of seeds) layouts.push(generateDemoSettlement(w.terrain, s));

  it("places a plausible settlement with a hall and several lots", () => {
    for (const L of layouts) {
      expect(L.lots.length).toBeGreaterThanOrEqual(8);
      expect(L.lots.filter((l) => l.buildingType === "hall").length).toBe(1);
      expect(L.roads.nodes.length).toBeGreaterThan(L.lots.length / 2);
    }
  });

  it("has zero overlap between lots, docks, plaza and roads/bridges", () => {
    for (const L of layouts) {
      const g = L.grid, ts = g.tileSize;
      const owner = new Map<string, string>();
      const claim = (t: TileCoord, who: string): void => {
        const k = t.x + "," + t.z;
        expect(owner.get(k), "tile " + k + " claimed by " + owner.get(k) + " and " + who).toBeUndefined();
        owner.set(k, who);
      };
      for (const l of L.lots) {
        const flag = l.buildingType === "farm" ? OccupancyFlag.FARM : OccupancyFlag.BUILDING;
        for (const t of footprintTiles(l.footprint)) {
          claim(t, l.id);
          const m = g.getMask(t.x, t.z);
          expect(m & flag).toBe(flag);
          expect(m & (OccupancyFlag.ROAD | OccupancyFlag.BRIDGE | OccupancyFlag.DOCK | OccupancyFlag.WATER)).toBe(0);
          expect(g.getOwner(t.x, t.z)).toBe(l.ownerId);
        }
      }
      for (const d of L.docks) { claim(d.tile, d.id); expect(g.getMask(d.tile.x, d.tile.z) & OccupancyFlag.DOCK).toBe(OccupancyFlag.DOCK); }
      for (const t of footprintTiles(L.plaza)) claim(t, "plaza");
      for (const t of g.tilesWithFlag(OccupancyFlag.ROAD | OccupancyFlag.BRIDGE)) {
        const k = t.x + "," + t.z;
        if (owner.get(k) !== "plaza") claim(t, "road");
      }
      // Every point of every road polyline lies on road/bridge tiles, never on lots/docks.
      for (const e of L.roads.edges) for (const t of edgeTiles(e, ts)) {
        const m = g.getMask(t.x, t.z);
        expect(m & (OccupancyFlag.BUILDING | OccupancyFlag.FARM | OccupancyFlag.DOCK)).toBe(0);
        expect(m & (OccupancyFlag.ROAD | OccupancyFlag.BRIDGE)).not.toBe(0);
      }
    }
  });

  it("only places docks on navigable water (never in small ponds)", () => {
    let total = 0;
    for (const L of layouts) for (const d of L.docks) {
      total++;
      expect(d.waterBodyArea).toBeGreaterThanOrEqual(MIN_SEA_TILES);
      expect(L.grid.isNavigableBody(d.waterBodyId)).toBe(true);
      const sd = L.grid.seaDirection(d.tile.x, d.tile.z);
      expect(sd).not.toBeNull();
      expect(L.grid.isWater(d.tile.x, d.tile.z)).toBe(false);
      expect(L.roads.nodes.some((n) => n.kind === "harbor" && n.x === d.accessTile.x * L.grid.tileSize && n.z === d.accessTile.z * L.grid.tileSize)).toBe(true);
    }
    expect(total).toBeGreaterThan(0);
  });

  it("builds one connected road graph without 1–2 tile blind stubs", () => {
    for (const L of layouts) {
      expect(L.roadGraph.isConnected()).toBe(true);
      expect(L.roadGraph.findDeadStubs(2)).toEqual([]);
      const ids = new Set(L.roads.nodes.map((n) => n.id));
      for (const e of L.roads.edges) {
        expect(ids.has(e.fromNode)).toBe(true);
        expect(ids.has(e.toNode)).toBe(true);
        expect(e.points.length).toBeGreaterThanOrEqual(2);
        expect(e.era).toBe("dirt");
        if (e.isBridge) {
          expect(e.bridgeSpan!.startT).toBeGreaterThanOrEqual(0);
          expect(e.bridgeSpan!.startT).toBeLessThan(e.bridgeSpan!.endT);
          expect(e.bridgeSpan!.endT).toBeLessThanOrEqual(1);
        }
      }
      // Every door, the plaza and the dock are on the graph.
      const ts = L.grid.tileSize;
      const at = (t: TileCoord) => L.roads.nodes.some((n) => n.x === t.x * ts && n.z === t.z * ts);
      for (const l of L.lots) expect(at(l.doorTile)).toBe(true);
      expect(at(L.centerTile)).toBe(true);
    }
  });

  it("orients doors towards their road tile and grades lots softly", () => {
    for (const L of layouts) {
      const ts = L.grid.tileSize;
      for (const l of L.lots) {
        const dx = l.doorTile.x * ts - l.doorPos.x, dz = l.doorTile.z * ts - l.doorPos.z;
        expect(Math.hypot(dx, dz)).toBeCloseTo(0.5 * ts);
        expect(Math.atan2(dx, dz)).toBeCloseTo(l.facingAngle);
        expect(l.minCornerY).toBeLessThanOrEqual(l.padY + 1e-6);
        if (l.buildingType !== "farm") for (const t of footprintTiles(l.footprint)) expect(L.grid.heights[t.z * L.grid.width + t.x]).toBeCloseTo(l.padY);
      }
    }
    // The source terrain is not mutated; deltas apply on demand.
    const fresh = generateWorld({ seed: 1234 });
    expect(fresh.terrain.data.heights).toEqual(world.terrain.data.heights);
    const L = layouts[0]!;
    const changed = applySettlementGrading(fresh.terrain, L);
    expect(changed).toBeGreaterThan(0);
    const l0 = L.lots.find((l) => l.buildingType !== "farm")!;
    const t0 = footprintTiles(l0.footprint)[0]!;
    expect(fresh.terrain.heightAt(t0.x, t0.z)).toBeCloseTo(l0.padY, 4);
    expect(fresh.terrain.dirty.size).toBeGreaterThan(0);
  });

  it("is deterministic per seed and varies across seeds", () => {
    for (const s of [1, 42]) {
      const a = generateDemoSettlement(world.terrain, s), b = generateDemoSettlement(world.terrain, s);
      expect(b.lots).toEqual(a.lots);
      expect(b.docks).toEqual(a.docks);
      expect(b.roads).toEqual(a.roads);
      expect(b.heightDeltas).toEqual(a.heightDeltas);
      expect(b.grid.occupancyMask).toEqual(a.grid.occupancyMask);
      expect(JSON.stringify(b.roads)).toBe(JSON.stringify(a.roads));
    }
    const sigs = new Set(layouts.slice(0, seeds.length).map((L) => JSON.stringify(L.lots.map((l) => l.footprint))));
    expect(sigs.size).toBeGreaterThan(1);
  });
});

/** Connected components (8-connected) of BRIDGE tiles = individual bridge spans. */
function bridgeSpans(g: SpatialGrid): TileCoord[][] {
  const bt = g.tilesWithFlag(OccupancyFlag.BRIDGE);
  const key = (t: TileCoord) => t.x + "," + t.z;
  const set = new Map(bt.map((t) => [key(t), t]));
  const seen = new Set<string>();
  const out: TileCoord[][] = [];
  for (const st of bt) {
    if (seen.has(key(st))) continue;
    const comp: TileCoord[] = [];
    const stack = [st];
    seen.add(key(st));
    while (stack.length) {
      const t = stack.pop()!;
      comp.push(t);
      for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
        const n = set.get(t.x + dx + "," + (t.z + dz));
        if (n && !seen.has(key(n))) { seen.add(key(n)); stack.push(n); }
      }
    }
    out.push(comp);
  }
  return out;
}

function minSpanDistance(spans: TileCoord[][]): number {
  let m = Infinity;
  for (let i = 0; i < spans.length; i++) for (let j = i + 1; j < spans.length; j++)
    for (const a of spans[i]!) for (const b of spans[j]!) m = Math.min(m, Math.hypot(a.x - b.x, a.z - b.z));
  return m;
}

describe("polish: building gap and bridge spacing", () => {
  it("keeps at least 2 empty tiles between BUILDING footprints over several seeds", () => {
    for (const ws of [1234, 1, 42]) {
      const w = generateWorld({ seed: ws });
      for (const seed of [1, 2, 3, 7, 42]) {
        const L = generateDemoSettlement(w.terrain, seed);
        const b = L.lots.filter((l) => l.buildingType !== "farm");
        expect(b.length).toBeGreaterThanOrEqual(8);
        for (let i = 0; i < b.length; i++) for (let j = i + 1; j < b.length; j++) {
          const a = b[i]!.footprint, c = b[j]!.footprint;
          const gapX = Math.max(a.x, c.x) - Math.min(a.x + a.width - 1, c.x + c.width - 1) - 1;
          const gapZ = Math.max(a.z, c.z) - Math.min(a.z + a.depth - 1, c.z + c.depth - 1) - 1;
          expect(Math.max(gapX, gapZ), "world " + ws + " seed " + seed + " " + b[i]!.id + "/" + b[j]!.id).toBeGreaterThanOrEqual(2);
        }
      }
    }
  });

  it("routes several crossings of the same river over one shared main bridge", () => {
    // River channel x = 30..32 across the whole map.
    const g = new SpatialGrid(synthTerrain((x) => (x >= 30 && x <= 32 ? -0.6 : 0.5)));
    const p = new RoadPlanner(g, { searchMargin: 40 });
    expect(p.options.minBridgeSpacingTiles).toBeGreaterThanOrEqual(9);
    p.markAnchor({ x: 20, z: 30 });
    expect(p.connect({ x: 20, z: 30 }, { x: 42, z: 30 })).not.toBeNull();
    const first = bridgeSpans(g);
    expect(first.length).toBe(1);
    // Three further goals on the far bank, offset along the river.
    for (const z of [24, 36, 27]) {
      p.markAnchor({ x: 44, z });
      const r = p.connect({ x: 20, z: 30 }, { x: 44, z });
      expect(r).not.toBeNull();
    }
    // ...and one starting on the far bank going back.
    p.markAnchor({ x: 40, z: 40 });
    expect(p.connect({ x: 40, z: 40 }, { x: 18, z: 26 })).not.toBeNull();
    const spans = bridgeSpans(g);
    expect(spans.length).toBe(1);
    expect(minSpanDistance(spans)).toBe(Infinity);
    // Every bridge tile belongs to the original span.
    const orig = new Set(first[0]!.map((t) => t.x + "," + t.z));
    for (const t of spans[0]!) expect(orig.has(t.x + "," + t.z)).toBe(true);
  });

  it("rejects a new bridge closer than minBridgeSpacingTiles when the existing bridge is unreachable", () => {
    const river = () => new SpatialGrid(synthTerrain((x) => (x >= 30 && x <= 32 ? -0.6 : 0.5)));
    // Existing bridge at z = 20, banks sealed off by buildings so it cannot be reused.
    const setup = (spacing: number) => {
      const g = river();
      const p = new RoadPlanner(g, { searchMargin: 40, minBridgeSpacingTiles: spacing });
      p.markAnchor({ x: 20, z: 20 });
      expect(p.connect({ x: 20, z: 20 }, { x: 42, z: 20 })).not.toBeNull();
      for (const z of [17, 23]) {
        expect(g.reserveFootprint({ x: 0, z, width: 30, depth: 1 }, OccupancyFlag.BUILDING, 5)).toBe(true);
        expect(g.reserveFootprint({ x: 33, z, width: 31, depth: 1 }, OccupancyFlag.BUILDING, 6)).toBe(true);
      }
      return { g, p };
    };
    const near = setup(10);
    const nr = near.p.findPath({ x: 24, z: 25 }, { x: 38, z: 25 })!;
    expect(nr).not.toBeNull();
    expect(nr.bridges).toBeGreaterThanOrEqual(1);
    // The only legal new crossing is at least 10 tiles from the existing bridge (z = 20).
    for (const t of nr.tiles) if (near.g.isWater(t.x, t.z)) expect(Math.abs(t.z - 20)).toBeGreaterThanOrEqual(10);
    // Without the spacing rule the same query happily builds a parallel bridge.
    const off = setup(0);
    const r = off.p.findPath({ x: 24, z: 25 }, { x: 38, z: 25 });
    expect(r).not.toBeNull();
    expect(r!.bridges).toBeGreaterThanOrEqual(1);
    expect(r!.tiles.some((t) => off.g.isWater(t.x, t.z) && Math.abs(t.z - 20) < 10)).toBe(true);
    // Far downstream a second bridge is allowed and respects the spacing.
    const far = setup(10);
    const fr = far.p.connect({ x: 24, z: 50 }, { x: 38, z: 50 });
    expect(fr).not.toBeNull();
    const spans = bridgeSpans(far.g);
    expect(spans.length).toBe(2);
    expect(minSpanDistance(spans)).toBeGreaterThanOrEqual(10);
  });

  it("has no parallel bridges closer than minBridgeSpacingTiles in generateDemoSettlement", () => {
    for (const ws of [1234, 1, 42]) {
      const w = generateWorld({ seed: ws });
      for (const seed of [1, 2, 3, 7, 42]) {
        const L = generateDemoSettlement(w.terrain, seed);
        const spans = bridgeSpans(L.grid);
        if (spans.length > 1) expect(minSpanDistance(spans)).toBeGreaterThanOrEqual(10);
      }
    }
  });
});
