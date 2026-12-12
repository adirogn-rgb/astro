/**
 * Settlement rendering for SurfaceView: demo village (engine-world lot placer),
 * graded terrain, roads + bridges (./roads) and batched buildings.
 *
 * Buildings come from an injected {@link SettlementBuildingsFactory} because
 * @astro/engine-assets already depends on @astro/engine-render (a direct import
 * would create a circular project reference). The app passes
 * buildBatchedBuildingsMesh(placements, DEFAULT_STYLE_PACKS); without a factory
 * a 1-draw-call instanced box fallback keeps the view working.
 * Owner: Astro Engine.
 */
import * as THREE from "three";
import {
  RESERVATION_FLAGS, ROAD_WIDTH_BY_ERA, applySettlementGrading, generateDemoSettlement,
  type BuildingType as LotBuildingType, type GeneratedWorld, type RoadGraphData, type SettlementLayout, type Terrain,
} from "@astro/engine-world";
import { buildRoadNetworkMesh, type RoadEdgeInput, type RoadEra, type RoadNetworkInput, type RoadNetworkMeshResult, type RoadNodeInput } from "./roads/index.js";
import type { AtmosphereState, PaletteConfig } from "./types.js";

// ---------------------------------------------------------------------------
// Eras
// ---------------------------------------------------------------------------

export type SettlementEra = "stone" | "medieval" | "modern";
export const SETTLEMENT_ERAS: readonly SettlementEra[] = ["stone", "medieval", "modern"];
/** Civilisation epoch index used by engine-world (0 = Steinalder … 9). */
export const SETTLEMENT_ERA_EPOCH: Readonly<Record<SettlementEra, number>> = { stone: 0, medieval: 5, modern: 8 };
export const SETTLEMENT_ERA_ROAD: Readonly<Record<SettlementEra, RoadEra>> = { stone: "dirt", medieval: "cobble", modern: "asphalt" };
export const SETTLEMENT_ERA_LABEL_NB: Readonly<Record<SettlementEra, string>> = { stone: "Steinalder", medieval: "Middelalder", modern: "Moderne" };

export function isSettlementEra(v: unknown): v is SettlementEra {
  return v === "stone" || v === "medieval" || v === "modern";
}

// ---------------------------------------------------------------------------
// Generation + grading (exactly once per terrain)
// ---------------------------------------------------------------------------

const prepared = new WeakMap<Terrain, SettlementLayout | null>();

/**
 * Generate the demo settlement and write its soft grading into the terrain.
 * Must run BEFORE terrain chunks / water / vegetation are built. Cached per
 * terrain, so calling it again (setWorld with the same world, setEra) never
 * grades twice. Returns null when the world has no buildable site.
 */
export function prepareSettlement(world: GeneratedWorld, era: SettlementEra): SettlementLayout | null {
  const t = world.terrain;
  if (prepared.has(t)) return prepared.get(t) ?? null;
  let layout: SettlementLayout | null = null;
  try {
    layout = generateDemoSettlement(t, world.seed, { era: SETTLEMENT_ERA_EPOCH[era] });
    applySettlementGrading(t, layout);
    // Chunks are built from the graded heights right after this; nothing is stale.
    t.dirty.clear();
  } catch (err) {
    console.warn("[astro] no settlement for this world", err);
    layout = null;
  }
  prepared.set(t, layout);
  return layout;
}

/** True when prepareSettlement already ran (and graded) for this terrain. */
export function isSettlementPrepared(terrain: Terrain): boolean {
  return prepared.has(terrain);
}

// ---------------------------------------------------------------------------
// Roads: RoadGraphData -> RoadNetworkInput
// ---------------------------------------------------------------------------

export interface RoadAdapterOptions {
  /** Restyle every edge to this surface (setEra). Width follows ROAD_WIDTH_BY_ERA. */
  readonly eraOverride?: RoadEra;
  /** World units per tile (scales override widths). Default 1. */
  readonly tileSize?: number;
}

/** Pure adapter from the engine-world road graph to the ./roads input contract. */
export function roadGraphToNetworkInput(roads: RoadGraphData, options: RoadAdapterOptions = {}): RoadNetworkInput {
  const ts = options.tileSize ?? 1;
  const bridgeNodes = new Set<string>();
  for (const e of roads.edges) if (e.isBridge) { bridgeNodes.add(e.fromNode); bridgeNodes.add(e.toNode); }
  const ids = new Set<string>();
  const nodes: RoadNodeInput[] = [];
  for (const n of roads.nodes) {
    ids.add(n.id);
    const bridgeHead = bridgeNodes.has(n.id);
    nodes.push({
      id: n.id, x: n.x, z: n.z,
      kind: bridgeHead ? "bridgeHead" : n.kind === "junction" ? "junction" : "endpoint",
      ...(bridgeHead ? { y: n.y } : {}),
    });
  }
  const edges: RoadEdgeInput[] = [];
  for (const e of roads.edges) {
    if (!ids.has(e.fromNode) || !ids.has(e.toNode) || e.fromNode === e.toNode) continue;
    const era = options.eraOverride ?? e.era;
    const width = options.eraOverride ? ROAD_WIDTH_BY_ERA[era] * ts : e.width;
    edges.push({
      id: e.id, from: e.fromNode, to: e.toNode, era, width,
      controlPoints: e.points.slice(1, -1).map((p) => ({ x: p.x, z: p.z })),
      isBridge: e.isBridge,
      hasSidewalks: era === "asphalt" && !e.isBridge,
    });
  }
  return { nodes, edges };
}

// ---------------------------------------------------------------------------
// Buildings: lots + docks -> placements
// ---------------------------------------------------------------------------

export type SettlementAssetType = "house" | "hall" | "workshop" | "dockhouse";
export type SettlementDetailTier = 0 | 1 | 2;

/** Lot type -> asset type. Farms are open fields (no building) -> null. */
export function mapLotBuildingType(type: LotBuildingType | "docks" | "dock" | "dockhouse" | (string & {})): SettlementAssetType | null {
  switch (type) {
    case "house": case "longhouse": case "granary": return "house";
    case "hall": return "hall";
    case "workshop": return "workshop";
    case "docks": case "dock": case "dockhouse": return "dockhouse";
    case "farm": return null;
    default: return "house";
  }
}

/** Structurally identical to engine-assets HouseSpec (door on local +Z = "south"). */
export interface SettlementHouseSpec {
  readonly footprintWidth: number;
  readonly footprintDepth: number;
  readonly doorSide: "south";
  readonly groundY: number;
  readonly minCornerY: number;
  readonly era: SettlementEra;
  readonly seed: number;
  readonly detailTier: SettlementDetailTier;
  readonly buildingType: SettlementAssetType;
}

/** Structurally identical to engine-assets BuildingPlacement. */
export interface SettlementBuildingPlacement {
  readonly id: string;
  readonly x: number;
  readonly z: number;
  readonly rotationY: number;
  readonly spec: SettlementHouseSpec;
}

const hash32 = (a: number, b: number): number => {
  let h = (a ^ Math.imul(b + 0x9e3779b9, 0x85ebca6b)) >>> 0;
  h = Math.imul(h ^ (h >>> 16), 0x7feb352d) >>> 0;
  return (h ^ (h >>> 15)) >>> 0;
};

/** Map every non-farm lot and every dock to a building placement. */
export function buildSettlementPlacements(layout: SettlementLayout, terrain: Terrain, era: SettlementEra, detailTier: SettlementDetailTier): SettlementBuildingPlacement[] {
  const ts = terrain.data.tileSize;
  const out: SettlementBuildingPlacement[] = [];
  layout.lots.forEach((lot, k) => {
    const type = mapLotBuildingType(lot.buildingType);
    if (!type) return;
    // Door normal along ±X turns the local footprint by 90°: swap width/depth.
    const sideways = Math.abs(Math.sin(lot.facingAngle)) > 0.5;
    const fw = (sideways ? lot.footprint.depth : lot.footprint.width) * ts;
    const fd = (sideways ? lot.footprint.width : lot.footprint.depth) * ts;
    out.push({
      id: lot.id, x: lot.center.x, z: lot.center.z, rotationY: lot.facingAngle,
      spec: {
        footprintWidth: fw, footprintDepth: fd, doorSide: "south",
        groundY: lot.padY, minCornerY: Math.min(lot.minCornerY, lot.padY),
        era, seed: hash32(layout.seed, k), detailTier, buildingType: type,
      },
    });
  });
  layout.docks.forEach((dock, k) => {
    const tx = dock.tile.x, tz = dock.tile.z;
    const corners = [
      terrain.sampleHeight(tx - 0.5, tz - 0.5), terrain.sampleHeight(tx + 0.5, tz - 0.5),
      terrain.sampleHeight(tx - 0.5, tz + 0.5), terrain.sampleHeight(tx + 0.5, tz + 0.5),
    ];
    const groundY = Math.max(terrain.sampleHeight(tx, tz), dock.position.y + 0.15);
    out.push({
      id: dock.id, x: tx * ts, z: tz * ts, rotationY: dock.facingAngle,
      spec: {
        footprintWidth: 1.2 * ts, footprintDepth: 1.2 * ts, doorSide: "south",
        groundY, minCornerY: Math.min(groundY, ...corners),
        era, seed: hash32(layout.seed ^ 0xd0c5, k), detailTier, buildingType: "dockhouse",
      },
    });
  });
  return out;
}

export interface SettlementBuildingsHandle {
  readonly group: THREE.Object3D;
  readonly stats?: { readonly buildings: number; readonly drawCalls: number; readonly triangles: number };
  setNightGlow(v: number): void;
  dispose(): void;
}

export interface SettlementBuildingsOptions {
  readonly detailTier: SettlementDetailTier;
  readonly castShadow: boolean;
}

/** e.g. (p, o) => buildBatchedBuildingsMesh(p, DEFAULT_STYLE_PACKS, o) from @astro/engine-assets. */
export type SettlementBuildingsFactory = (placements: readonly SettlementBuildingPlacement[], options: SettlementBuildingsOptions) => SettlementBuildingsHandle;

const FALLBACK_COLOR: Readonly<Record<SettlementAssetType, number>> = { house: 0xb59a7a, hall: 0x9c6b4a, workshop: 0x8a8070, dockhouse: 0x7a6a58 };

/** GL-free fallback: one InstancedMesh of boxes (1 draw call) with emissive night glow. */
export const createFallbackBuildings: SettlementBuildingsFactory = (placements, options) => {
  const geo = new THREE.BoxGeometry(1, 1, 1);
  geo.translate(0, 0.5, 0);
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.9, emissive: new THREE.Color(0xffb060), emissiveIntensity: 0 });
  const mesh = new THREE.InstancedMesh(geo, mat, Math.max(1, placements.length));
  mesh.name = "AstroBuildingsFallback";
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), c = new THREE.Color();
  placements.forEach((pl, i) => {
    const sp = pl.spec;
    const base = Math.min(sp.minCornerY, sp.groundY);
    const h = sp.groundY - base + Math.max(sp.footprintWidth, sp.footprintDepth) * 0.75;
    p.set(pl.x, base, pl.z);
    q.setFromAxisAngle(up, pl.rotationY);
    s.set(sp.footprintWidth * 0.9, h, sp.footprintDepth * 0.9);
    mesh.setMatrixAt(i, m.compose(p, q, s));
    mesh.setColorAt(i, c.setHex(FALLBACK_COLOR[sp.buildingType]));
  });
  mesh.count = placements.length;
  mesh.castShadow = options.castShadow;
  mesh.receiveShadow = true;
  mesh.computeBoundingSphere();
  return {
    group: mesh,
    stats: { buildings: placements.length, drawCalls: placements.length > 0 ? 1 : 0, triangles: placements.length * 12 },
    setNightGlow: (v) => { mat.emissiveIntensity = 0.35 * Math.min(1, Math.max(0, v)); },
    dispose: () => { mesh.removeFromParent(); mesh.dispose(); geo.dispose(); mat.dispose(); },
  };
};

// ---------------------------------------------------------------------------
// Night glow + camera focus helpers
// ---------------------------------------------------------------------------

const smoothstep = (e0: number, e1: number, x: number): number => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

/** Window glow from sun elevation (sin): 0 in daylight, rising through dusk, 0.95 at night. */
export function nightGlowFromSunHeight(sunY: number, cloudCover = 0): number {
  const dusk = smoothstep(0.28, -0.08, sunY);
  const overcast = 0.2 * Math.min(1, Math.max(0, cloudCover)) * smoothstep(0.55, 0.15, sunY);
  return Math.min(1, 0.95 * dusk + overcast * (1 - dusk));
}

export function nightGlowFromAtmosphere(state: Pick<AtmosphereState, "sunDirection" | "cloudCover">): number {
  return nightGlowFromSunHeight(state.sunDirection.y, state.cloudCover);
}

/** Fallback without an atmosphere system: sunrise 06:00, sunset 18:00. */
export function nightGlowFromHours(hours: number): number {
  return nightGlowFromSunHeight(Math.sin(((hours - 6) / 12) * Math.PI));
}

export interface SettlementFocus {
  readonly target: { readonly x: number; readonly z: number };
  readonly distance: number;
  readonly yaw: number;
  readonly pitch: number;
}

/**
 * Oblique bird's-eye framing of the village: the camera sits on the landward
 * side looking out over houses, roads and the dock towards the coast.
 */
export function settlementFocus(layout: SettlementLayout, terrain: Terrain, closeUp = false): SettlementFocus {
  const ts = terrain.data.tileSize;
  const { width: w, depth: d } = terrain.data;
  let sx = 0, sz = 0, n = 0;
  const pts: { x: number; z: number }[] = [];
  for (const lot of layout.lots) if (lot.buildingType !== "farm") pts.push(lot.center);
  for (const dock of layout.docks) pts.push(dock.position);
  if (pts.length === 0) pts.push(layout.center);
  for (const p of pts) { sx += p.x; sz += p.z; n++; }
  let cx = (sx / n) * 0.7 + layout.center.x * 0.3, cz = (sz / n) * 0.7 + layout.center.z * 0.3;
  let extent = 6 * ts;
  for (const p of pts) extent = Math.max(extent, Math.hypot(p.x - cx, p.z - cz));
  // Direction towards nearby water (first water tile along 32 rays).
  let wx = 0, wz = 0;
  const ctx = cx / ts, ctz = cz / ts;
  for (let a = 0; a < 32; a++) {
    const ang = (a / 32) * Math.PI * 2, dx = Math.sin(ang), dz = Math.cos(ang);
    for (let r = 3; r <= 30; r++) {
      const x = Math.round(ctx + dx * r), z = Math.round(ctz + dz * r);
      if (x < 0 || z < 0 || x >= w || z >= d) break;
      if (terrain.waterDepth[z * w + x]! > 0) { wx += dx / r; wz += dz / r; break; }
    }
  }
  const wl = Math.hypot(wx, wz);
  let yaw = Math.PI * 0.25;
  if (wl > 1e-6) {
    const ux = wx / wl, uz = wz / wl;
    yaw = Math.atan2(-ux, -uz); // camera on the landward side
    const lean = (closeUp ? 1 : 3) * ts;
    cx += ux * lean; cz += uz * lean;
  }
  cx = Math.min((w - 1) * ts, Math.max(0, cx));
  cz = Math.min((d - 1) * ts, Math.max(0, cz));
  const distance = closeUp ? Math.max(12 * ts, extent * 0.9) : Math.min(140 * ts, Math.max(40 * ts, extent * 2.6));
  return { target: { x: cx, z: cz }, distance, yaw, pitch: closeUp ? 0.5 : 0.78 };
}

// ---------------------------------------------------------------------------
// SettlementRenderer
// ---------------------------------------------------------------------------

export interface SettlementRendererOptions {
  readonly terrain: Terrain;
  readonly layout: SettlementLayout;
  readonly era: SettlementEra;
  readonly detailTier: SettlementDetailTier;
  readonly castShadow?: boolean;
  readonly buildings?: SettlementBuildingsFactory;
  readonly palette?: PaletteConfig;
}

export class SettlementRenderer {
  readonly group = new THREE.Group();
  readonly layout: SettlementLayout;
  roads: RoadNetworkMeshResult | null = null;
  buildings: SettlementBuildingsHandle | null = null;
  placements: readonly SettlementBuildingPlacement[] = [];
  private era: SettlementEra;
  private glow = 0;
  private readonly o: SettlementRendererOptions;

  constructor(options: SettlementRendererOptions) {
    this.o = options;
    this.layout = options.layout;
    this.era = options.era;
    this.group.name = "settlement";
    this.build();
  }

  get currentEra(): SettlementEra { return this.era; }

  /** Restyle houses + road surfaces; layout, grading and terrain stay untouched. */
  setEra(era: SettlementEra): void {
    if (era === this.era && (this.roads || this.buildings)) return;
    this.era = era;
    this.disposeParts();
    this.build();
  }

  setNightGlow(v: number): void {
    this.glow = v;
    this.buildings?.setNightGlow(v);
  }

  /** Meshes/instanced meshes this settlement can draw (upper bound for the budget). */
  get drawCallEstimate(): number {
    let n = 0;
    this.group.traverse((o) => { if ((o as THREE.Mesh).isMesh) n++; });
    return n;
  }

  get buildingCount(): number { return this.placements.length; }
  get bridgeCount(): number { return this.roads?.bridges.bridges.length ?? 0; }

  private build(): void {
    const t = this.o.terrain, ts = t.data.tileSize;
    const castShadow = this.o.castShadow ?? true;
    try {
      const net = roadGraphToNetworkInput(this.layout.roads, { eraOverride: SETTLEMENT_ERA_ROAD[this.era], tileSize: ts });
      this.roads = buildRoadNetworkMesh(net, (x, z) => t.sampleHeight(x / ts, z / ts), {
        ...(this.o.palette ? { palette: this.o.palette } : {}),
        bridge: { waterLevel: t.data.seaLevel },
      });
      this.roads.roads.mesh.receiveShadow = true;
      this.roads.bridges.group.traverse((o) => { if ((o as THREE.Mesh).isMesh) { o.castShadow = castShadow; o.receiveShadow = true; } });
      this.group.add(this.roads.group);
    } catch (err) {
      console.warn("[astro] road network failed", err);
      this.roads = null;
    }
    this.placements = buildSettlementPlacements(this.layout, t, this.era, this.o.detailTier);
    if (this.placements.length > 0) {
      const factory = this.o.buildings ?? createFallbackBuildings;
      try {
        this.buildings = factory(this.placements, { detailTier: this.o.detailTier, castShadow });
      } catch (err) {
        console.warn("[astro] building factory failed, using fallback", err);
        this.buildings = createFallbackBuildings(this.placements, { detailTier: this.o.detailTier, castShadow });
      }
      this.buildings.setNightGlow(this.glow);
      this.group.add(this.buildings.group);
    }
  }

  private disposeParts(): void {
    if (this.roads) { this.roads.group.removeFromParent(); this.roads.dispose(); this.roads = null; }
    if (this.buildings) { this.buildings.group.removeFromParent(); this.buildings.dispose(); this.buildings = null; }
  }

  dispose(): void {
    this.disposeParts();
    this.group.removeFromParent();
  }
}

/** Tiles reserved by the settlement (buildings, roads, bridges, docks, farms). */
export const SETTLEMENT_RESERVED_FLAGS = RESERVATION_FLAGS;
