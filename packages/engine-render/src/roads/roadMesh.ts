/**
 * Ground road network mesh: smooth Catmull-Rom ribbons draped on the terrain, unified
 * junction plazas (degree >= 3) with rounded fillets, and rounded dead-end caps (degree 1).
 * Bridge edges are skipped here (see bridgeMesh.ts) but still count for topology.
 */
import * as THREE from "three";
import { ROAD_ERA_INDEX } from "./types.js";
import type {
  HeightSampler,
  RoadDeadEndInfo,
  RoadEdgeInput,
  RoadEra,
  RoadJunctionInfo,
  RoadMeshOptions,
  RoadMeshResult,
  RoadNetworkInput,
  RoadNodeInput,
} from "./types.js";
import { ArcPolyline, densePolyline, safeHeight, type Vec2 } from "./spline.js";
import { createRoadMaterial } from "./roadMaterial.js";

export const ROAD_DEFAULT_WIDTH: Readonly<Record<RoadEra, number>> = { dirt: 3.2, cobble: 5.2, asphalt: 9.6 };
export const ROAD_DEFAULT_SHOULDER: Readonly<Record<RoadEra, number>> = { dirt: 0.75, cobble: 0.4, asphalt: 0.35 };
export const ROAD_DEFAULT_SIDEWALK = 1.6;
/** Outer shoulder edge sits this far relative to the terrain (negative = tucked under the grass). */
export const ROAD_DEFAULT_SHOULDER_LIFT = -0.03;

/** Accumulates road vertices with the attribute layout documented in types.ts. */
export class RoadGeometryBuilder {
  readonly pos: number[] = [];
  readonly nor: number[] = [];
  readonly uv: number[] = [];
  readonly era: number[] = [];
  readonly flags: number[] = [];
  readonly idx: number[] = [];

  addVertex(
    x: number, y: number, z: number,
    n: THREE.Vector3 | { x: number; y: number; z: number },
    u: number, v: number, era: number,
    jm: number, shoulder: number, hw: number, sw: number,
  ): number {
    const i = this.pos.length / 3;
    this.pos.push(x, y, z);
    this.nor.push(n.x, n.y, n.z);
    this.uv.push(u, v);
    this.era.push(era);
    this.flags.push(jm, shoulder, hw, sw);
    return i;
  }

  /** Triangle oriented so its face normal points towards 'dir' (default +Y). Degenerates are dropped. */
  tri(a: number, b: number, c: number, dir?: { x: number; y: number; z: number }): void {
    const p = this.pos;
    const ax = p[a * 3]!, ay = p[a * 3 + 1]!, az = p[a * 3 + 2]!;
    const ux = p[b * 3]! - ax, uy = p[b * 3 + 1]! - ay, uz = p[b * 3 + 2]! - az;
    const vx = p[c * 3]! - ax, vy = p[c * 3 + 1]! - ay, vz = p[c * 3 + 2]! - az;
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const area2 = nx * nx + ny * ny + nz * nz;
    if (!(area2 > 1e-14)) return;
    const d = dir ? nx * dir.x + ny * dir.y + nz * dir.z : ny;
    if (d >= 0) this.idx.push(a, b, c);
    else this.idx.push(a, c, b);
  }

  get vertexCount(): number {
    return this.pos.length / 3;
  }

  build(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute("aRoadEra", new THREE.Float32BufferAttribute(this.era, 1));
    g.setAttribute("aRoadFlags", new THREE.Float32BufferAttribute(this.flags, 4));
    const vc = this.vertexCount;
    g.setIndex(vc > 65535 ? new THREE.Uint32BufferAttribute(this.idx, 1) : new THREE.Uint16BufferAttribute(this.idx, 1));
    g.computeBoundingBox();
    g.computeBoundingSphere();
    return g;
  }
}

/** Terrain normal by central differences. */
export function terrainNormal(h: HeightSampler, x: number, z: number, e = 0.5): THREE.Vector3 {
  const dx = safeHeight(h, x + e, z) - safeHeight(h, x - e, z);
  const dz = safeHeight(h, x, z + e) - safeHeight(h, x, z - e);
  const n = new THREE.Vector3(-dx, 2 * e, -dz);
  const l = n.length();
  return l > 1e-9 ? n.multiplyScalar(1 / l) : new THREE.Vector3(0, 1, 0);
}

interface EdgeInfo {
  readonly edge: RoadEdgeInput;
  readonly a: RoadNodeInput;
  readonly b: RoadNodeInput;
  readonly hw: number;
  readonly sw: number;
  readonly shoulder: number;
  /** Width of the outer paved band (sidewalk + curb / curb stones) that gets its own vertex column. */
  readonly band: number;
  readonly era: number;
  path: ArcPolyline;
  trimStart: number;
  trimEnd: number;
  /** Shared tangents at degree-2 nodes so both ribbons meet with identical end rows. */
  startTan?: Vec2;
  endTan?: Vec2;
}

/**
 * Width of the outer paved band of a road (|u| in [hw - band, hw]). Sidewalk + curb for asphalt,
 * curb stones for cobble. It is a real vertex column on ribbons, caps, junction fillets and bridge
 * decks, so curbs / sidewalks are never produced by interpolating 'uv.x' across fan triangles.
 */
export function roadEdgeBand(era: RoadEra, hw: number, sw: number): number {
  const want = era === "asphalt" && sw > 0 ? sw + 0.3 : era === "cobble" ? 0.5 : 0.4;
  return Math.max(0.05, Math.min(want, hw * 0.45));
}

/**
 * Tangent (in the direction of increasing arc length of 'edge') shared by both ribbons at a
 * degree-2 node, or null when the node is not degree 2. Bridges use the same function so a
 * bridge deck end row is exactly collinear with the adjoining ground ribbon row.
 */
export function degree2Tangent(
  edge: RoadEdgeInput,
  nodeId: string,
  adjacency: Map<string, RoadEdgeInput[]>,
  pathOf: (e: RoadEdgeInput) => ArcPolyline,
): Vec2 | null {
  const list = adjacency.get(nodeId);
  if (!list || list.length !== 2) return null;
  const other = list[0] === edge ? list[1]! : list[0]!;
  if (other === edge) return null;
  const pe = pathOf(edge), po = pathOf(other);
  const h = 0.4;
  // travel other -> node -> edge
  const before = other.to === nodeId ? po.pointAt(po.length - h) : po.pointAt(h);
  const after = edge.from === nodeId ? pe.pointAt(h) : pe.pointAt(pe.length - h);
  let tx = after.x - before.x, tz = after.z - before.z;
  const l = Math.hypot(tx, tz);
  if (l < 1e-9) return null;
  tx /= l; tz /= l;
  return edge.from === nodeId ? { x: tx, z: tz } : { x: -tx, z: -tz };
}

/** Edge geometry dimensions with defaults. */
export function roadDimensions(
  edge: RoadEdgeInput,
  options: Pick<RoadMeshOptions, "defaultWidth" | "shoulderWidth" | "sidewalkWidth"> = {},
): { hw: number; sw: number; shoulder: number } {
  const w = edge.width ?? options.defaultWidth?.[edge.era] ?? ROAD_DEFAULT_WIDTH[edge.era];
  const hw = Math.max(0.5, (Number.isFinite(w) ? w : ROAD_DEFAULT_WIDTH[edge.era]) / 2);
  const swWanted = edge.era === "asphalt" && (edge.hasSidewalks ?? true) ? (options.sidewalkWidth ?? ROAD_DEFAULT_SIDEWALK) : 0;
  const sw = Math.min(Math.max(0, swWanted), hw * 0.35);
  const shoulder = Math.max(0.05, options.shoulderWidth?.[edge.era] ?? ROAD_DEFAULT_SHOULDER[edge.era]);
  return { hw, sw, shoulder };
}

/** Validated edges + adjacency (all edges incl. bridges count for degree). */
export function analyzeNetwork(network: RoadNetworkInput): {
  nodes: Map<string, RoadNodeInput>;
  edges: RoadEdgeInput[];
  adjacency: Map<string, RoadEdgeInput[]>;
  skipped: string[];
} {
  const nodes = new Map<string, RoadNodeInput>();
  for (const n of network.nodes) if (Number.isFinite(n.x) && Number.isFinite(n.z)) nodes.set(n.id, n);
  const edges: RoadEdgeInput[] = [];
  const skipped: string[] = [];
  const adjacency = new Map<string, RoadEdgeInput[]>();
  const seen = new Set<string>();
  for (const e of network.edges) {
    const a = nodes.get(e.from);
    const b = nodes.get(e.to);
    if (!a || !b || e.from === e.to || seen.has(e.id) || (Math.hypot(a.x - b.x, a.z - b.z) < 0.05 && !(e.controlPoints?.length))) {
      skipped.push(e.id);
      continue;
    }
    seen.add(e.id);
    edges.push(e);
    for (const id of [e.from, e.to]) {
      const list = adjacency.get(id) ?? [];
      list.push(e);
      adjacency.set(id, list);
    }
  }
  return { nodes, edges, adjacency, skipped };
}

/** Control point of 'other' adjacent to 'node' (used as Catmull-Rom phantom across degree-2 nodes). */
function neighbourPoint(other: RoadEdgeInput, nodeId: string, nodes: Map<string, RoadNodeInput>): Vec2 | null {
  const cps = other.controlPoints ?? [];
  if (other.from === nodeId) {
    const p = cps[0] ?? nodes.get(other.to);
    return p ? { x: p.x, z: p.z } : null;
  }
  const p = cps[cps.length - 1] ?? nodes.get(other.from);
  return p ? { x: p.x, z: p.z } : null;
}

/** Smooth XZ path of an edge (tangent-continuous across degree-2 nodes). */
export function edgePath(
  edge: RoadEdgeInput,
  nodes: Map<string, RoadNodeInput>,
  adjacency: Map<string, RoadEdgeInput[]> | null,
): ArcPolyline {
  const a = nodes.get(edge.from)!;
  const b = nodes.get(edge.to)!;
  const pts: Vec2[] = [{ x: a.x, z: a.z }];
  for (const c of edge.controlPoints ?? []) if (Number.isFinite(c.x) && Number.isFinite(c.z)) pts.push({ x: c.x, z: c.z });
  pts.push({ x: b.x, z: b.z });
  const phantom = (nodeId: string): Vec2 | null => {
    if (!adjacency) return null;
    const list = adjacency.get(nodeId) ?? [];
    if (list.length !== 2) return null;
    const other = list[0] === edge ? list[1] : list[0];
    return other ? neighbourPoint(other, nodeId, nodes) : null;
  };
  return new ArcPolyline(densePolyline(pts, phantom(edge.from), phantom(edge.to)));
}

function rot90(d: Vec2): Vec2 {
  return { x: -d.z, z: d.x };
}
function cross2(a: Vec2, b: Vec2): number {
  return a.x * b.z - a.z * b.x;
}

interface Arm {
  readonly info: EdgeInfo;
  readonly atStart: boolean;
  dir: Vec2;
  angle: number;
  setback: number;
}

/** Build the ground road mesh (ribbons + junction plazas + dead-end caps). */
export function buildRoadMesh(network: RoadNetworkInput, heightAt: HeightSampler, options: RoadMeshOptions = {}): RoadMeshResult {
  const step = Math.max(0.2, options.step ?? 0.6);
  const lift = options.lift ?? 0.035;
  // Outer shoulder edge tucks slightly *below* the terrain so the feathered skirt never floats.
  const shoulderLift = options.shoulderLift ?? ROAD_DEFAULT_SHOULDER_LIFT;
  const ramp = Math.max(0.1, options.junctionRamp ?? 4);
  const capSegs = Math.max(4, Math.round(options.capSegments ?? 12));
  const ne = options.normalSampleDistance ?? 0.5;
  const H = (x: number, z: number): number => safeHeight(heightAt, x, z);
  const N = (x: number, z: number): THREE.Vector3 => terrainNormal(heightAt, x, z, ne);

  const { nodes, edges, adjacency, skipped } = analyzeNetwork(network);
  const infos = new Map<string, EdgeInfo>();
  for (const e of edges) {
    const dim = roadDimensions(e, options);
    infos.set(e.id, {
      edge: e, a: nodes.get(e.from)!, b: nodes.get(e.to)!,
      hw: dim.hw, sw: dim.sw, shoulder: dim.shoulder, band: roadEdgeBand(e.era, dim.hw, dim.sw),
      era: ROAD_ERA_INDEX[e.era] ?? 0,
      path: edgePath(e, nodes, adjacency), trimStart: 0, trimEnd: 0,
    });
  }
  const pathOf = (e: RoadEdgeInput): ArcPolyline => infos.get(e.id)!.path;

  // ---- shared tangents across degree-2 nodes ----
  for (const info of infos.values()) {
    const ts = degree2Tangent(info.edge, info.edge.from, adjacency, pathOf);
    const te = degree2Tangent(info.edge, info.edge.to, adjacency, pathOf);
    if (ts) info.startTan = ts;
    if (te) info.endTan = te;
  }

  // ---- junction setbacks ----
  const junctionArms = new Map<string, Arm[]>();
  for (const [nodeId, list] of adjacency) {
    if (list.length < 3) continue;
    const node = nodes.get(nodeId)!;
    const arms: Arm[] = [];
    for (const e of list) {
      const info = infos.get(e.id)!;
      const atStart = e.from === nodeId;
      const L = info.path.length;
      const d0 = Math.min(Math.max(info.hw, 1), L * 0.33);
      const p = info.path.pointAt(atStart ? d0 : L - d0);
      let dx = p.x - node.x, dz = p.z - node.z;
      const l = Math.hypot(dx, dz) || 1;
      dx /= l; dz /= l;
      arms.push({ info, atStart, dir: { x: dx, z: dz }, angle: Math.atan2(dz, dx), setback: 0 });
    }
    arms.sort((p, q) => p.angle - q.angle);
    const avgW = arms.reduce((s, a) => s + a.info.hw, 0) / arms.length;
    const r = options.filletRadius ?? Math.min(4, Math.max(1.2, 0.45 * avgW));
    const req = arms.map((a) => a.info.hw * 0.75 + 0.5);
    for (let i = 0; i < arms.length; i++) {
      const j = (i + 1) % arms.length;
      const ai = arms[i]!, aj = arms[j]!;
      let th = aj.angle - ai.angle;
      if (th <= 0) th += Math.PI * 2;
      if (th < Math.PI - 0.2) {
        // full shoulder (not half): neighbouring skirts must not overlap in acute corners
        const s = Math.max(Math.sin(th), 0.12), c = Math.cos(th);
        const hi = ai.info.hw + ai.info.shoulder, hj = aj.info.hw + aj.info.shoulder;
        const leg = r / Math.tan(Math.max(th, 0.12) / 2);
        req[i] = Math.max(req[i]!, (hj + hi * c) / s + leg);
        req[j] = Math.max(req[j]!, (hi + hj * c) / s + leg);
      }
    }
    arms.forEach((a, i) => {
      a.setback = Math.min(req[i]! + 0.1, a.info.path.length * 0.45);
      if (a.atStart) a.info.trimStart = a.setback;
      else a.info.trimEnd = a.setback;
    });
    junctionArms.set(nodeId, arms);
  }

  const B = new RoadGeometryBuilder();
  let ribbonCount = 0;
  let bridgeEdgesSkipped = 0;
  const deadEnds: RoadDeadEndInfo[] = [];
  const junctions: RoadJunctionInfo[] = [];

  const rowAt = (info: EdgeInfo, d: number): { c: Vec2; t: Vec2; s: Vec2 } => {
    const c = info.path.pointAt(d);
    const t = d <= 1e-9 && info.startTan ? info.startTan : d >= info.path.length - 1e-9 && info.endTan ? info.endTan : info.path.tangentAt(d);
    return { c, t, s: rot90(t) };
  };

  /** Bridge head height at a degree-2 node whose other edge is a bridge (else null). */
  const bridgeHeadY = (nodeId: string, self: RoadEdgeInput): number | null => {
    const list = adjacency.get(nodeId);
    if (!list || list.length !== 2) return null;
    const other = list[0] === self ? list[1]! : list[0]!;
    if (!other.isBridge) return null;
    const node = nodes.get(nodeId)!;
    return (node.y !== undefined && Number.isFinite(node.y) ? node.y : H(node.x, node.z)) + lift;
  };

  /** Signed curvature (1/m) at arc length dd of a path (direction of increasing dd). */
  const kAtPath = (path: ArcPolyline, dd: number): number => {
    const kh = 0.3;
    const ta = path.tangentAt(dd - kh), tb = path.tangentAt(dd + kh);
    return Math.atan2(cross2(ta, tb), ta.x * tb.x + ta.z * tb.z) / (2 * kh);
  };
  /**
   * Strongest signed curvature within +-W of arc length d, continuing onto the neighbour ribbon
   * across degree-2 nodes. Rows at a shared node therefore see the identical sample set from both
   * edges (so their end rows stay identical), and the squeeze plateaus smoothly around a corner.
   */
  const windowKappa = (info: EdgeInfo, d: number, W: number): number => {
    const L = info.path.length;
    const m = 0.6; // keep samples off the path ends (end tangents are clamped there)
    let best = 0;
    const take = (k: number): void => {
      if (Math.abs(k) > Math.abs(best) + 1e-12) best = k;
    };
    const neighbour = (nodeId: string): { path: ArcPolyline; fromNode: boolean; flip: boolean } | null => {
      const list = adjacency.get(nodeId);
      if (!list || list.length !== 2) return null;
      const other = list[0] === info.edge ? list[1]! : list[0]!;
      if (other.isBridge) return null;
      const fromNode = other.from === nodeId;
      const selfEnds = info.edge.to === nodeId;
      return { path: infos.get(other.id)!.path, fromNode, flip: selfEnds !== fromNode };
    };
    /** Turn through the node itself, in this edge's direction (identical magnitude from both sides). */
    const across = (atEnd: boolean): number | null => {
      const nb = neighbour(atEnd ? info.edge.to : info.edge.from);
      if (!nb) return null;
      const tOwn = info.path.tangentAt(atEnd ? Math.max(0, L - m) : Math.min(L, m));
      const t0 = nb.path.tangentAt(nb.fromNode ? Math.min(nb.path.length, m) : Math.max(0, nb.path.length - m));
      const tNb: Vec2 = nb.flip ? { x: -t0.x, z: -t0.z } : t0;
      const [ta, tb] = atEnd ? [tOwn, tNb] : [tNb, tOwn];
      return Math.atan2(cross2(ta, tb), ta.x * tb.x + ta.z * tb.z) / (2 * m);
    };
    const ds = 0.3;
    const nS = Math.ceil(W / ds);
    for (let j = -nS; j <= nS; j++) {
      const dd = d + j * ds;
      if (dd >= m && dd <= L - m) take(kAtPath(info.path, dd));
      else if (dd > -m && dd < m) {
        const k = across(false);
        if (k !== null) take(k);
      } else if (dd > L - m && dd < L + m) {
        const k = across(true);
        if (k !== null) take(k);
      } else {
        const atEnd = dd > L;
        const over = atEnd ? dd - L : -dd;
        const nb = neighbour(atEnd ? info.edge.to : info.edge.from);
        if (!nb) continue;
        const od = nb.fromNode ? over : nb.path.length - over;
        if (od < m || od > nb.path.length - m) continue;
        const k = kAtPath(nb.path, od);
        take(nb.flip ? -k : k);
      }
    }
    return best;
  };

  // ---- ribbons ----
  for (const info of infos.values()) {
    if (info.edge.isBridge) {
      bridgeEdgesSkipped++;
      continue;
    }
    const L = info.path.length;
    const d0 = info.trimStart;
    const d1 = L - info.trimEnd;
    const len = d1 - d0;
    if (len < 0.05) continue;
    ribbonCount++;
    const n = Math.max(1, Math.ceil(len / step));
    const hw = info.hw, sh = info.shoulder, inner = hw - info.band;
    const offs = [-(hw + sh), -hw, -inner, 0, inner, hw, hw + sh];
    const fade = [1, 0, 0, 0, 0, 0, 1];
    const startJ = junctionArms.has(info.edge.from);
    const endJ = junctionArms.has(info.edge.to);
    const headS = d0 <= 1e-9 ? bridgeHeadY(info.edge.from, info.edge) : null;
    const headE = info.trimEnd <= 1e-9 ? bridgeHeadY(info.edge.to, info.edge) : null;
    const capS = (adjacency.get(info.edge.from)?.length ?? 0) === 1;
    const capE = (adjacency.get(info.edge.to)?.length ?? 0) === 1;
    const flatLen = 2.5;
    let prev: number[] | null = null;
    for (let k = 0; k <= n; k++) {
      const d = k === n ? d1 : d0 + (len * k) / n;
      const { c, s } = rowAt(info, d);
      let jm = 0;
      if (startJ) jm = Math.max(jm, 0.95 * (1 - Math.min(1, (d - d0) / ramp)));
      if (endJ) jm = Math.max(jm, 0.95 * (1 - Math.min(1, (d1 - d) / ramp)));
      // curvature guard: never let inner-bend vertices fold over (degree-2 ends share one value)
      let kap: number;
      // end rows must match the neighbour exactly: shared value at degree-2 joints, unsqueezed at
      // caps / plaza mouths / bridge decks (those are built from the nominal width)
      const outerW = hw + sh;
      if ((k === 0 && (startJ || capS || headS !== null)) || (k === n && (endJ || capE || headE !== null))) kap = 0;
      else kap = windowKappa(info, d, outerW);
      const R = Math.abs(kap) > 1e-6 ? 1 / Math.abs(kap) : Infinity;
      const squeeze = Math.min(1, (0.8 * R) / outerW);
      // bridge head: paved row goes flat across, blending to the draped profile over flatLen
      let wFlat = 0, yFlat = 0;
      if (headS !== null && d - d0 < flatLen) {
        const tt = 1 - (d - d0) / flatLen;
        wFlat = tt * tt * (3 - 2 * tt);
        yFlat = k === 0 ? headS : H(c.x, c.z) + lift;
      }
      if (headE !== null && d1 - d < flatLen) {
        const tt = 1 - (d1 - d) / flatLen;
        const w = tt * tt * (3 - 2 * tt);
        if (w > wFlat) {
          wFlat = w;
          yFlat = k === n ? headE : H(c.x, c.z) + lift;
        }
      }
      const row: number[] = [];
      for (let q = 0; q < offs.length; q++) {
        const o = offs[q]!;
        const op = o * kap > 0 ? o * squeeze : o;
        const x = c.x + s.x * op, z = c.z + s.z * op;
        let y = H(x, z) + (fade[q] ? shoulderLift : lift);
        if (wFlat > 0 && !fade[q]) y = y + (yFlat - y) * wFlat;
        row.push(B.addVertex(x, y, z, N(x, z), o, d, info.era, jm, fade[q]!, hw, info.sw));
      }
      if (prev) {
        for (let q = 0; q < offs.length - 1; q++) {
          B.tri(prev[q]!, prev[q + 1]!, row[q]!);
          B.tri(prev[q + 1]!, row[q + 1]!, row[q]!);
        }
      }
      prev = row;
    }
  }

  // ---- dead-end caps ----
  for (const [nodeId, list] of adjacency) {
    if (list.length !== 1) continue;
    const e = list[0]!;
    if (e.isBridge) continue;
    const info = infos.get(e.id)!;
    const atStart = e.from === nodeId;
    const d = atStart ? 0 : info.path.length;
    const { c, t, s } = rowAt(info, d);
    const out: Vec2 = atStart ? { x: -t.x, z: -t.z } : t;
    const vBase = d;
    const center = B.addVertex(c.x, H(c.x, c.z) + lift, c.z, N(c.x, c.z), 0, vBase, info.era, 1, 0, info.hw, info.sw);
    const inner = info.hw - info.band;
    // rings match the ribbon columns exactly (no T-vertices at the cap seam)
    const radii = [Math.min(info.hw * 0.5, inner * 0.6), inner, info.hw, info.hw + info.shoulder];
    const ringIdx: number[][] = radii.map(() => []);
    for (let k = 0; k <= capSegs; k++) {
      const a = (Math.PI * k) / capSegs;
      const ca = k === capSegs ? -1 : Math.cos(a), sa = k === capSegs ? 0 : Math.sin(a);
      const dir = { x: s.x * ca + out.x * sa, z: s.z * ca + out.z * sa };
      for (let rr = 0; rr < radii.length; rr++) {
        const rad = radii[rr]!;
        const x = c.x + dir.x * rad, z = c.z + dir.z * rad;
        const outer = rr === radii.length - 1;
        const vv = vBase + (atStart ? -1 : 1) * sa * rad;
        ringIdx[rr]!.push(B.addVertex(x, H(x, z) + (outer ? shoulderLift : lift), z, N(x, z), rad, vv, info.era, 1, outer ? 1 : 0, info.hw, info.sw));
      }
    }
    for (let k = 0; k < capSegs; k++) {
      B.tri(center, ringIdx[0]![k]!, ringIdx[0]![k + 1]!);
      for (let rr = 0; rr + 1 < radii.length; rr++) {
        const a0 = ringIdx[rr]!, a1 = ringIdx[rr + 1]!;
        B.tri(a0[k]!, a1[k]!, a0[k + 1]!);
        B.tri(a0[k + 1]!, a1[k]!, a1[k + 1]!);
      }
    }
    deadEnds.push({ nodeId, edgeId: e.id, x: c.x, z: c.z, radius: info.hw });
  }

  // ---- junction plazas: star core + explicit curb/sidewalk band + feathered skirt ----
  for (const [nodeId, arms] of junctionArms) {
    const node = nodes.get(nodeId)!;
    const C: Vec2 = { x: node.x, z: node.z };
    const mouths = arms.map((arm) => {
      const L = arm.info.path.length;
      const d = arm.atStart ? arm.info.trimStart : L - arm.info.trimEnd;
      const { c, t } = rowAt(arm.info, d);
      const away: Vec2 = arm.atStart ? t : { x: -t.x, z: -t.z };
      const side = rot90(away);
      const hw = arm.info.hw, band = arm.info.band;
      return {
        arm, away, side, hw, band, sw: arm.info.sw, shoulder: arm.info.shoulder,
        // bridge arms: mouth goes flat across at the deck head height (no step at the bridgehead)
        flatY: arm.info.edge.isBridge ? H(c.x, c.z) + lift : null,
        mid: c,
        cw: { x: c.x - side.x * hw, z: c.z - side.z * hw },
        ccw: { x: c.x + side.x * hw, z: c.z + side.z * hw },
      };
    });
    const hwP = Math.max(...mouths.map((m) => m.hw));
    const swP = Math.max(...mouths.map((m) => m.sw));
    const eraP = Math.max(...mouths.map((m) => m.arm.info.era));
    const starOK = (pts: readonly Vec2[], closed: boolean): boolean => {
      const n = pts.length;
      for (let k = 0; k < (closed ? n : n - 1); k++) {
        const a = pts[k]!, b = pts[(k + 1) % n]!;
        if (cross2({ x: a.x - C.x, z: a.z - C.z }, { x: b.x - C.x, z: b.z - C.z }) <= 1e-6) return false;
      }
      return true;
    };
    interface FP { p: Vec2; out: Vec2; hw: number; sw: number; band: number; sh: number; flatY: number | null }
    interface CP { p: Vec2; u: number; hw: number; sw: number; flatY: number | null }
    const fillets: FP[][] = [];
    const core: CP[] = [];
    for (let i = 0; i < mouths.length; i++) {
      const mi = mouths[i]!, mj = mouths[(i + 1) % mouths.length]!;
      const P0 = mi.ccw, P3 = mj.cw;
      const chord = Math.hypot(P3.x - P0.x, P3.z - P0.z);
      const nF = Math.max(4, Math.ceil((chord * 1.3) / 0.5));
      const den = cross2(mi.away, mj.away);
      const diff = { x: P3.x - P0.x, z: P3.z - P0.z };
      let pts: Vec2[] = [];
      let used = false;
      if (Math.abs(den) > 1e-3) {
        const a = cross2(diff, mj.away) / den;
        const b = cross2(diff, mi.away) / den;
        if (a < -0.05 && b < -0.05) {
          const X = { x: P0.x + mi.away.x * a, z: P0.z + mi.away.z * a };
          for (let k = 0; k <= nF; k++) {
            const t = k / nF, w0 = (1 - t) * (1 - t), w1 = 2 * t * (1 - t), w2 = t * t;
            pts.push({ x: w0 * P0.x + w1 * X.x + w2 * P3.x, z: w0 * P0.z + w1 * X.z + w2 * P3.z });
          }
          used = starOK(pts, false);
        }
      }
      if (!used) {
        const kk = 0.4 * chord;
        const P1 = { x: P0.x - mi.away.x * kk, z: P0.z - mi.away.z * kk };
        const P2 = { x: P3.x - mj.away.x * kk, z: P3.z - mj.away.z * kk };
        pts = [];
        for (let k = 0; k <= nF; k++) {
          const t = k / nF, it = 1 - t;
          const w0 = it * it * it, w1 = 3 * it * it * t, w2 = 3 * it * t * t, w3 = t * t * t;
          pts.push({ x: w0 * P0.x + w1 * P1.x + w2 * P2.x + w3 * P3.x, z: w0 * P0.z + w1 * P1.z + w2 * P2.z + w3 * P3.z });
        }
        used = starOK(pts, false);
      }
      if (!used) {
        const r0 = Math.hypot(P0.x - C.x, P0.z - C.z), r1 = Math.hypot(P3.x - C.x, P3.z - C.z);
        const a0 = Math.atan2(P0.z - C.z, P0.x - C.x);
        let a1 = Math.atan2(P3.z - C.z, P3.x - C.x);
        while (a1 <= a0) a1 += Math.PI * 2;
        pts = [];
        for (let k = 0; k <= nF; k++) {
          const t = k / nF;
          const ang = a0 + (a1 - a0) * t, rad = r0 + (r1 - r0) * t;
          pts.push(k === 0 ? P0 : k === nF ? P3 : { x: C.x + Math.cos(ang) * rad, z: C.z + Math.sin(ang) * rad });
        }
      }
      const fp: FP[] = [];
      for (let k = 0; k < pts.length; k++) {
        const p = pts[k]!;
        let out: Vec2;
        if (k === 0) out = mi.side;
        else if (k === pts.length - 1) out = { x: -mj.side.x, z: -mj.side.z };
        else {
          const a = pts[k - 1]!, b = pts[k + 1]!;
          const tx = b.x - a.x, tz = b.z - a.z;
          const l = Math.hypot(tx, tz) || 1;
          out = { x: tz / l, z: -tx / l };
        }
        const t = pts.length > 1 ? k / (pts.length - 1) : 0;
        const lerp = (x: number, y: number): number => x + (y - x) * t;
        let sh = lerp(mi.shoulder, mj.shoulder);
        if (k > 0 && k < pts.length - 1) {
          // outward offset of a curved fillet shrinks the radius: clamp the skirt so it never folds
          const a = pts[k - 1]!, b = pts[k + 1]!;
          const ab = Math.hypot(b.x - a.x, b.z - a.z), ap = Math.hypot(p.x - a.x, p.z - a.z), pb = Math.hypot(b.x - p.x, b.z - p.z);
          const area2 = Math.abs(cross2({ x: p.x - a.x, z: p.z - a.z }, { x: b.x - a.x, z: b.z - a.z }));
          const R = area2 > 1e-9 ? (ab * ap * pb) / (2 * area2) : Infinity;
          sh = Math.min(sh, 0.8 * R);
        }
        fp.push({
          p, out, sh, hw: lerp(mi.hw, mj.hw), sw: lerp(mi.sw, mj.sw), band: lerp(mi.band, mj.band),
          flatY: k === 0 ? mi.flatY : k === pts.length - 1 ? mj.flatY : null,
        });
      }
      fillets.push(fp);
    }
    // core polygon: mouth mid points + inner edge of every fillet band
    const buildCore = (radial: boolean): CP[] => {
      const list: CP[] = [];
      for (let i = 0; i < mouths.length; i++) {
        const mi = mouths[i]!;
        list.push({ p: mi.mid, u: 0, hw: mi.hw, sw: mi.sw, flatY: mi.flatY });
        const fp = fillets[i]!;
        fp.forEach((f, k) => {
          let q: Vec2;
          const ends = k === 0 || k === fp.length - 1;
          if (!radial || ends) q = { x: f.p.x - f.out.x * f.band, z: f.p.z - f.out.z * f.band };
          else {
            const dx = f.p.x - C.x, dz = f.p.z - C.z, l = Math.hypot(dx, dz) || 1;
            const kf = Math.max(0.2, 1 - f.band / l);
            q = { x: C.x + dx * kf, z: C.z + dz * kf };
          }
          list.push({ p: q, u: f.hw - f.band, hw: f.hw, sw: f.sw, flatY: f.flatY });
        });
      }
      return list;
    };
    let coreList = buildCore(false);
    if (!starOK(coreList.map((c) => c.p), true)) coreList = buildCore(true);
    core.push(...coreList);
    const cy = H(C.x, C.z) + lift;
    const center = B.addVertex(C.x, cy, C.z, N(C.x, C.z), 0, 0, eraP, 1, 0, hwP, swP);
    const rings = [1 / 3, 2 / 3, 1];
    const ringIdx: number[][] = rings.map(() => []);
    for (const cp of core) {
      rings.forEach((f, ri) => {
        const x = C.x + (cp.p.x - C.x) * f, z = C.z + (cp.p.z - C.z) * f;
        const y = f === 1 && cp.flatY !== null ? cp.flatY : H(x, z) + lift;
        ringIdx[ri]!.push(B.addVertex(x, y, z, N(x, z), cp.u * f, 0, eraP, 1, 0, cp.hw, cp.sw));
      });
    }
    const nc = core.length;
    for (let k = 0; k < nc; k++) {
      const k1 = (k + 1) % nc;
      B.tri(center, ringIdx[0]![k]!, ringIdx[0]![k1]!);
      for (let ri = 0; ri < 2; ri++) {
        const a = ringIdx[ri]!, b = ringIdx[ri + 1]!;
        B.tri(a[k]!, b[k]!, a[k1]!);
        B.tri(a[k1]!, b[k]!, b[k1]!);
      }
    }
    // curb/sidewalk band + shoulder skirt along each fillet (real vertex columns, no fan interpolation)
    let radius = 0;
    fillets.forEach((fp) => {
      let prevRow: number[] | null = null;
      fp.forEach((f) => {
        const ix = f.p.x - f.out.x * f.band, iz = f.p.z - f.out.z * f.band;
        const ox = f.p.x + f.out.x * f.sh, oz = f.p.z + f.out.z * f.sh;
        radius = Math.max(radius, Math.hypot(ox - C.x, oz - C.z));
        const yIn = f.flatY ?? H(ix, iz) + lift;
        const yP = f.flatY ?? H(f.p.x, f.p.z) + lift;
        const row = [
          B.addVertex(ix, yIn, iz, N(ix, iz), f.hw - f.band, 0, eraP, 1, 0, f.hw, f.sw),
          B.addVertex(f.p.x, yP, f.p.z, N(f.p.x, f.p.z), f.hw, 0, eraP, 1, 0, f.hw, f.sw),
          B.addVertex(ox, H(ox, oz) + shoulderLift, oz, N(ox, oz), f.hw + f.sh, 0, eraP, 1, 1, f.hw, f.sw),
        ];
        if (prevRow) {
          for (let q = 0; q < 2; q++) {
            B.tri(prevRow[q]!, prevRow[q + 1]!, row[q]!);
            B.tri(prevRow[q + 1]!, row[q + 1]!, row[q]!);
          }
        }
        prevRow = row;
      });
    });
    junctions.push({
      nodeId, x: C.x, y: cy, z: C.z, degree: arms.length,
      setbacks: arms.map((a) => ({ edgeId: a.info.edge.id, setback: a.setback })),
      radius,
    });
  }

  const geometry = B.build();
  const ownsMaterial = !options.material;
  const material = options.material ?? createRoadMaterial(options.palette);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = "AstroRoads";
  mesh.receiveShadow = true;
  mesh.renderOrder = 1;
  const trims = new Map<string, { start: number; end: number }>();
  for (const info of infos.values()) trims.set(info.edge.id, { start: info.trimStart, end: info.trimEnd });
  let disposed = false;
  return {
    geometry, mesh, material, ownsMaterial,
    stats: {
      vertexCount: B.vertexCount,
      triangleCount: B.idx.length / 3,
      ribbonCount, junctionCount: junctions.length, deadEndCount: deadEnds.length,
      bridgeEdgesSkipped, skippedEdges: skipped,
    },
    junctions, deadEnds, trims,
    get disposed() {
      return disposed;
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      geometry.dispose();
      if (ownsMaterial) material.dispose();
    },
  };
}
