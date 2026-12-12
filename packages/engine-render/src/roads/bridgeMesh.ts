/**
 * Continuous 3D-extruded bridges. The deck, fascia beams, soffit, parapets/railings and
 * optional arch ribs are 2D cross-sections swept along an up-locked 3D frame of a smooth
 * arch spline (never horizontal boxes), so bridges follow slope and arch seamlessly.
 * Vertical posts, piers and height-capped abutments are InstancedMeshes that run from the
 * exact deck/underside height down to the terrain.
 */
import * as THREE from "three";
import type { MaterialStyle, PaletteConfig } from "../types.js";
import { DEFAULT_EARTH_PALETTE } from "../materials/palette.js";
import { ROAD_ERA_INDEX } from "./types.js";
import type {
  BridgeMeshOptions,
  BridgeMeshResult,
  BridgeProfileSample,
  BridgeVerticalInfo,
  BridgeVerticalKind,
  BridgesMeshResult,
  HeightSampler,
  RoadEdgeInput,
  RoadEra,
  RoadNetworkInput,
  RoadNodeInput,
} from "./types.js";
import { ArcPolyline, densePolyline, safeHeight, type Vec2 } from "./spline.js";
import { RoadGeometryBuilder, analyzeNetwork, degree2Tangent, edgePath, roadDimensions, roadEdgeBand } from "./roadMesh.js";
import { createBridgeStructureMaterial, createRoadMaterial } from "./roadMaterial.js";

/** One frame of the swept bridge spline. */
export interface BridgeFrame {
  readonly s: number;
  readonly p: THREE.Vector3;
  readonly t: THREE.Vector3;
  readonly r: THREE.Vector3;
  readonly u: THREE.Vector3;
}

const UP = new THREE.Vector3(0, 1, 0);

/**
 * Up-locked frames: right = normalize(cross(tangent, up)), frameUp = cross(right, tangent).
 * Optional horizontal end tangents pin the first/last frame direction (keeping the vertical slope)
 * so the deck end row is exactly collinear with the adjoining ground road row.
 */
export function buildUpLockedFrames(points: readonly THREE.Vector3[], startDir?: Vec2 | null, endDir?: Vec2 | null): BridgeFrame[] {
  const out: BridgeFrame[] = [];
  let s = 0;
  for (let i = 0; i < points.length; i++) {
    const p = points[i]!;
    if (i > 0) s += p.distanceTo(points[i - 1]!);
    const a = points[Math.max(0, i - 1)]!, b = points[Math.min(points.length - 1, i + 1)]!;
    const t = new THREE.Vector3().subVectors(b, a);
    if (t.lengthSq() < 1e-12) t.set(1, 0, 0);
    t.normalize();
    const pin = i === 0 ? startDir : i === points.length - 1 ? endDir : null;
    if (pin) {
      const hl = Math.hypot(t.x, t.z);
      const pl = Math.hypot(pin.x, pin.z);
      if (pl > 1e-9 && hl > 1e-6) t.set((pin.x / pl) * hl, t.y, (pin.z / pl) * hl).normalize();
    }
    const r = new THREE.Vector3().crossVectors(t, UP);
    if (r.lengthSq() < 1e-8) r.set(0, 0, 1);
    r.normalize();
    const u = new THREE.Vector3().crossVectors(r, t).normalize();
    out.push({ s, p: p.clone(), t, r, u });
  }
  return out;
}

/** Vertex-coloured structure geometry accumulator (aAstroStruct = roughness, metalness, pattern). */
export class StructureBuilder {
  readonly pos: number[] = [];
  readonly nor: number[] = [];
  readonly col: number[] = [];
  readonly pbr: number[] = [];
  readonly idx: number[] = [];
  private v(p: THREE.Vector3, n: THREE.Vector3, m: PartStyle): number {
    const i = this.pos.length / 3;
    this.pos.push(p.x, p.y, p.z);
    this.nor.push(n.x, n.y, n.z);
    this.col.push(m.color[0], m.color[1], m.color[2]);
    this.pbr.push(m.roughness, m.metalness, m.pattern);
    return i;
  }
  private quad(a: number, b: number, c: number, d: number, n: THREE.Vector3): void {
    this.tri(a, b, c, n);
    this.tri(a, c, d, n);
  }
  private tri(a: number, b: number, c: number, n: THREE.Vector3): void {
    const P = this.pos;
    const e1 = new THREE.Vector3(P[b * 3]! - P[a * 3]!, P[b * 3 + 1]! - P[a * 3 + 1]!, P[b * 3 + 2]! - P[a * 3 + 2]!);
    const e2 = new THREE.Vector3(P[c * 3]! - P[a * 3]!, P[c * 3 + 1]! - P[a * 3 + 1]!, P[c * 3 + 2]! - P[a * 3 + 2]!);
    const fn = e1.cross(e2);
    if (fn.lengthSq() < 1e-14) return;
    if (fn.dot(n) >= 0) this.idx.push(a, b, c);
    else this.idx.push(a, c, b);
  }
  /** Sweep the rectangle (r0..r1, u0..u1) along frames, with flat-shaded sides and end caps. */
  sweepRect(frames: readonly BridgeFrame[], r0: number, r1: number, u0: number, u1: number, m: PartStyle, caps = true): void {
    if (frames.length < 2 || r1 - r0 < 1e-4 || u1 - u0 < 1e-4) return;
    const corner = (f: BridgeFrame, r: number, u: number): THREE.Vector3 =>
      f.p.clone().addScaledVector(f.r, r).addScaledVector(f.u, u);
    // faces: [ (rA,uA) -> (rB,uB), normal sign in frame coords ]
    const faces: [number, number, number, number, number, number][] = [
      [r0, u1, r1, u1, 0, 1], // top
      [r0, u0, r1, u0, 0, -1], // bottom (soffit)
      [r1, u0, r1, u1, 1, 0], // outer side
      [r0, u0, r0, u1, -1, 0], // inner side
    ];
    for (const [ra, ua, rb, ub, nr, nu] of faces) {
      let prev: [number, number] | null = null;
      let prevN: THREE.Vector3 | null = null;
      for (const f of frames) {
        const n = new THREE.Vector3().addScaledVector(f.r, nr).addScaledVector(f.u, nu).normalize();
        const a = this.v(corner(f, ra, ua), n, m);
        const b = this.v(corner(f, rb, ub), n, m);
        if (prev && prevN) this.quad(prev[0], prev[1], b, a, n.clone().add(prevN));
        prev = [a, b];
        prevN = n;
      }
    }
    if (!caps) return;
    for (const [f, sign] of [[frames[0]!, -1], [frames[frames.length - 1]!, 1]] as const) {
      const n = f.t.clone().multiplyScalar(sign);
      const a = this.v(corner(f, r0, u0), n, m);
      const b = this.v(corner(f, r1, u0), n, m);
      const c = this.v(corner(f, r1, u1), n, m);
      const d = this.v(corner(f, r0, u1), n, m);
      this.quad(a, b, c, d, n);
    }
  }
  get vertexCount(): number {
    return this.pos.length / 3;
  }
  build(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(this.col, 3));
    g.setAttribute("aAstroStruct", new THREE.Float32BufferAttribute(this.pbr, 3));
    g.setIndex(this.vertexCount > 65535 ? new THREE.Uint32BufferAttribute(this.idx, 1) : new THREE.Uint16BufferAttribute(this.idx, 1));
    g.computeBoundingBox();
    g.computeBoundingSphere();
    return g;
  }
}

/** Linear colour + PBR + pattern id (0 plain, 1 stone blocks, 2 wood grain). */
export interface PartStyle {
  readonly color: readonly [number, number, number];
  readonly roughness: number;
  readonly metalness: number;
  readonly pattern: number;
}

function part(m: MaterialStyle | undefined, fallback: readonly [number, number, number], pattern: number, k = 1): PartStyle {
  const c = m?.albedo ?? fallback;
  return {
    color: [Math.min(1, c[0] * k), Math.min(1, c[1] * k), Math.min(1, c[2] * k)],
    roughness: m?.roughness ?? 0.85,
    metalness: m?.metalness ?? 0,
    pattern,
  };
}

/** Era-specific bridge part styles from the palette. */
export function bridgeStyles(palette: PaletteConfig, era: RoadEra): { deck: PartStyle; beam: PartStyle; rail: PartStyle; cap: PartStyle; post: PartStyle; pier: PartStyle; abutment: PartStyle } {
  const b = palette.buildings;
  const rd = palette.roads;
  const timber = part(b["timber"], [0.27, 0.11, 0.04], 2);
  const stone = part(b["stone"], [0.42, 0.37, 0.3], 1);
  const concrete = part(b["concrete"], [0.48, 0.45, 0.41], 0);
  const metal = part(b["metal"], [0.4, 0.43, 0.47], 0);
  if (era === "dirt") {
    return { deck: timber, beam: part(b["timber"], [0.27, 0.11, 0.04], 2, 0.78), rail: part(b["timber"], [0.27, 0.11, 0.04], 2, 1.1), cap: timber, post: part(b["timber"], [0.27, 0.11, 0.04], 2, 0.9), pier: part(b["timber"], [0.27, 0.11, 0.04], 2, 0.7), abutment: part(rd["gravel"], [0.4, 0.33, 0.24], 1, 0.85) };
  }
  if (era === "cobble") {
    return { deck: stone, beam: part(b["stone"], [0.42, 0.37, 0.3], 1, 0.9), rail: stone, cap: part(rd["flagstone"], [0.45, 0.4, 0.33], 0, 1.08), post: part(b["stone"], [0.42, 0.37, 0.3], 1, 0.95), pier: part(b["stone"], [0.42, 0.37, 0.3], 1, 0.88), abutment: part(b["stone"], [0.42, 0.37, 0.3], 1, 0.85) };
  }
  return { deck: concrete, beam: part(b["concrete"], [0.48, 0.45, 0.41], 0, 0.88), rail: metal, cap: concrete, post: metal, pier: concrete, abutment: part(b["concrete"], [0.48, 0.45, 0.41], 0, 0.9) };
}

interface VerticalBox {
  kind: BridgeVerticalKind;
  x: number; z: number; top: number; bottom: number; width: number; depth: number; groundY: number;
  yaw: Vec2;
  style: PartStyle;
}

const UNIT_BOX = new THREE.BoxGeometry(1, 1, 1);

function instancedFor(boxes: readonly VerticalBox[], material: THREE.Material, name: string): THREE.InstancedMesh | null {
  if (boxes.length === 0) return null;
  const geo = UNIT_BOX.clone();
  const vc = geo.getAttribute("position").count;
  const st = boxes[0]!.style;
  const white = new Float32Array(vc * 3).fill(1);
  const pbr = new Float32Array(vc * 3);
  for (let i = 0; i < vc; i++) {
    pbr[i * 3] = st.roughness;
    pbr[i * 3 + 1] = st.metalness;
    pbr[i * 3 + 2] = st.pattern;
  }
  geo.setAttribute("color", new THREE.BufferAttribute(white, 3));
  geo.setAttribute("aAstroStruct", new THREE.BufferAttribute(pbr, 3));
  const mesh = new THREE.InstancedMesh(geo, material, boxes.length);
  mesh.name = name;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const basis = new THREE.Matrix4();
  const color = new THREE.Color();
  boxes.forEach((bx, i) => {
    const th = new THREE.Vector3(bx.yaw.x, 0, bx.yaw.z).normalize();
    const r = new THREE.Vector3().crossVectors(th, UP).normalize();
    basis.makeBasis(r, UP, th.clone().negate());
    q.setFromRotationMatrix(basis);
    const h = Math.max(1e-3, bx.top - bx.bottom);
    m.compose(new THREE.Vector3(bx.x, (bx.top + bx.bottom) / 2, bx.z), q, new THREE.Vector3(bx.width, h, bx.depth));
    mesh.setMatrixAt(i, m);
    color.setRGB(bx.style.color[0], bx.style.color[1], bx.style.color[2], THREE.LinearSRGBColorSpace);
    mesh.setColorAt(i, color);
  });
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.computeBoundingSphere();
  return mesh;
}

/** Build one bridge for 'edge' between nodes 'from' and 'to'. */
export function buildBridgeMesh(
  edge: RoadEdgeInput,
  from: RoadNodeInput,
  to: RoadNodeInput,
  heightAt: HeightSampler,
  options: BridgeMeshOptions = {},
): BridgeMeshResult {
  const H = (x: number, z: number): number => safeHeight(heightAt, x, z);
  const palette = options.palette ?? DEFAULT_EARTH_PALETTE;
  const step = Math.max(0.25, options.step ?? 0.75);
  const lift = options.lift ?? 0.035;
  const th = Math.max(0.1, options.deckThickness ?? 0.4);
  const capH = Math.max(0.2, options.maxAbutmentHeight ?? 0.75);
  const embed = options.pierEmbed ?? 0.3;
  const pierSpacing = Math.max(2, options.pierSpacing ?? 9);
  const [archMinF, archMaxF] = options.archRange ?? [0.03, 0.22];
  const water = options.waterLevel ?? Number.NEGATIVE_INFINITY;
  const clearance = Math.max(0, edge.bridgeClearance ?? options.clearance ?? 1.8);
  const era = edge.era;
  const dim = roadDimensions(edge, { ...(options.defaultWidth ? { defaultWidth: options.defaultWidth } : {}), ...(options.sidewalkWidth !== undefined ? { sidewalkWidth: options.sidewalkWidth } : {}) });
  const hw = dim.hw;
  const st = bridgeStyles(palette, era);

  // horizontal path
  // Same smooth XZ path as the ground ribbons (incl. degree-2 phantoms) when the network is known,
  // so the deck end rows coincide with the adjoining ribbon / plaza mouth rows.
  let path: ArcPolyline;
  let startDir: Vec2 | null = null, endDir: Vec2 | null = null;
  const net = options.network ? analyzeNetwork(options.network) : null;
  if (net && net.nodes.has(edge.from) && net.nodes.has(edge.to) && net.edges.some((e) => e.id === edge.id)) {
    const self = net.edges.find((e) => e.id === edge.id)!;
    path = edgePath(self, net.nodes, net.adjacency);
    const cache = new Map<string, ArcPolyline>([[self.id, path]]);
    const pathOf = (e: RoadEdgeInput): ArcPolyline => {
      let p = cache.get(e.id);
      if (!p) cache.set(e.id, (p = edgePath(e, net.nodes, net.adjacency)));
      return p;
    };
    startDir = degree2Tangent(self, self.from, net.adjacency, pathOf);
    endDir = degree2Tangent(self, self.to, net.adjacency, pathOf);
  } else {
    const pts: Vec2[] = [{ x: from.x, z: from.z }];
    for (const c of edge.controlPoints ?? []) if (Number.isFinite(c.x) && Number.isFinite(c.z)) pts.push({ x: c.x, z: c.z });
    pts.push({ x: to.x, z: to.z });
    path = new ArcPolyline(densePolyline(pts, null, null));
  }
  const trim = options.trims?.get(edge.id);
  const d0 = Math.min(trim?.start ?? 0, path.length * 0.3);
  const d1 = Math.max(path.length - (trim?.end ?? 0), path.length * 0.7);
  const len = Math.max(0.5, d1 - d0);
  const A = path.pointAt(d0), Bp = path.pointAt(d1);
  // junction mouths use the smoothed path tangent (same as roadMesh rowAt)
  if (!startDir) startDir = path.tangentAt(d0);
  if (!endDir) endDir = path.tangentAt(d1);
  const yA = (d0 === 0 && from.y !== undefined && Number.isFinite(from.y) ? from.y : H(A.x, A.z)) + lift;
  const yB = (d1 >= path.length - 1e-9 && to.y !== undefined && Number.isFinite(to.y) ? to.y : H(Bp.x, Bp.z)) + lift;
  const n = Math.max(4, Math.ceil(len / step));
  const base = (t: number): number => yA + (yB - yA) * t;
  let arch = archMinF * len;
  for (let k = 1; k < n; k++) {
    const t = k / n;
    if (t < 0.12 || t > 0.88) continue;
    const p = path.pointAt(d0 + len * t);
    const g = Math.max(H(p.x, p.z), water);
    arch = Math.max(arch, (g + clearance + th - base(t)) / (4 * t * (1 - t)));
  }
  // keep the steepest deck grade drivable (ravines are spanned by piers, not by a tall arch)
  const maxGrade = 0.3;
  const gradeCap = Math.max(0, ((maxGrade - Math.abs(yB - yA) / len) * len) / 4);
  arch = Math.max(0, Math.min(arch, archMaxF * len, Math.max(gradeCap, archMinF * len * 0.5)));
  const deckY = (t: number): number => base(t) + arch * 4 * t * (1 - t);
  const deckHeightAt = (s: number): number => deckY(Math.min(1, Math.max(0, s / len)));

  const points: THREE.Vector3[] = [];
  const profile: BridgeProfileSample[] = [];
  for (let k = 0; k <= n; k++) {
    const t = k / n;
    const p = path.pointAt(d0 + len * t);
    const y = deckY(t);
    points.push(new THREE.Vector3(p.x, y, p.z));
    profile.push({ s: len * t, x: p.x, y, z: p.z });
  }
  const frames = buildUpLockedFrames(points, startDir, endDir);

  // ---- deck road surface (road material, same attribute layout as ground roads) ----
  const D = new RoadGeometryBuilder();
  const eraIdx = ROAD_ERA_INDEX[era];
  // same lateral columns as ground ribbons (no T-vertices at the bridgehead seam)
  const bandIn = hw - roadEdgeBand(era, hw, dim.sw);
  const cols = [-hw, -bandIn, 0, bandIn, hw];
  let prevRow: number[] | null = null;
  for (const f of frames) {
    const row = cols.map((r) => {
      const p = f.p.clone().addScaledVector(f.r, r);
      return D.addVertex(p.x, p.y, p.z, f.u, r, f.s, eraIdx, 0, 0, hw, dim.sw);
    });
    if (prevRow) {
      for (let q = 0; q < 4; q++) {
        D.tri(prevRow[q]!, prevRow[q + 1]!, row[q]!, f.u);
        D.tri(prevRow[q + 1]!, row[q + 1]!, row[q]!, f.u);
      }
    }
    prevRow = row;
  }
  const deckGeometry = D.build();

  // ---- swept structure ----
  const S = new StructureBuilder();
  const lip = era === "dirt" ? 0.18 : era === "cobble" ? 0.38 : 0.32;
  const W = hw + lip;
  S.sweepRect(frames, -W, W, -th, -0.006, st.deck);
  for (const sg of [1, -1]) {
    const rr = (a: number, b: number): [number, number] => (sg > 0 ? [a, b] : [-b, -a]);
    // fascia beams
    const [f0, f1] = rr(W - 0.02, W + 0.08);
    S.sweepRect(frames, f0, f1, -th - 0.18, -0.02, st.beam);
    if (era === "dirt") {
      const [b0, b1] = rr(hw * 0.6 - 0.15, hw * 0.6 + 0.15);
      S.sweepRect(frames, b0, b1, -th - 0.35, -th + 0.001, st.beam);
      const [h0, h1] = rr(hw + 0.03, hw + 0.13);
      S.sweepRect(frames, h0, h1, 0.85, 0.95, st.rail);
      S.sweepRect(frames, h0, h1, 0.42, 0.5, st.rail);
    } else if (era === "cobble") {
      const [p0, p1] = rr(hw + 0.03, hw + 0.35);
      S.sweepRect(frames, p0, p1, -0.006, 0.72, st.rail);
      const [c0, c1] = rr(hw, hw + 0.38);
      S.sweepRect(frames, c0, c1, 0.72, 0.82, st.cap);
    } else {
      const [k0, k1] = rr(hw, hw + 0.3);
      S.sweepRect(frames, k0, k1, -0.006, 0.18, st.cap);
      const [s0, s1] = rr(hw + 0.12, hw + 0.2);
      S.sweepRect(frames, s0, s1, 0.92, 1.0, st.rail);
      S.sweepRect(frames, s0, s1, 0.55, 0.61, st.rail);
    }
  }

  // ---- verticals ----
  const boxes: VerticalBox[] = [];
  const frameAt = (s: number): BridgeFrame => {
    const t = Math.min(1, Math.max(0, s / len));
    const i = Math.min(frames.length - 1, Math.round(t * n));
    return frames[i]!;
  };
  const yawOf = (f: BridgeFrame): Vec2 => ({ x: f.t.x, z: f.t.z });
  // posts: base exactly on the deck (or curb) at Y(s)
  const postSpacing = era === "dirt" ? 1.6 : era === "cobble" ? 6 : 2;
  const postR = era === "dirt" ? hw + 0.08 : era === "cobble" ? hw + 0.19 : hw + 0.16;
  const postSize = era === "dirt" ? 0.12 : era === "cobble" ? 0.46 : 0.07;
  const postBase = era === "asphalt" ? 0.18 : 0;
  const postTop = era === "dirt" ? 0.98 : era === "cobble" ? 0.9 : 1.0;
  const nPosts = Math.max(1, Math.round(len / postSpacing));
  for (let k = 0; k <= nPosts; k++) {
    const f = frameAt((len * k) / nPosts);
    for (const sg of [1, -1]) {
      const p = f.p.clone().addScaledVector(f.r, sg * postR);
      boxes.push({ kind: "post", x: p.x, z: p.z, bottom: p.y + postBase, top: p.y + postTop, width: postSize, depth: postSize, groundY: H(p.x, p.z), yaw: yawOf(f), style: st.post });
    }
  }
  const underside = (f: BridgeFrame, r: number): THREE.Vector3 => f.p.clone().addScaledVector(f.r, r).addScaledVector(f.u, -th);
  const pierW = era === "dirt" ? 0.28 : era === "cobble" ? 0.7 : 0.55;
  const pierD = era === "dirt" ? 0.28 : era === "cobble" ? 1.0 : 0.55;
  const pierR = Math.max(0.3, hw * 0.55);
  const addPierPair = (f: BridgeFrame, kind: BridgeVerticalKind, topOffset: number, style: PartStyle): void => {
    for (const sg of [1, -1]) {
      const u = underside(f, sg * pierR);
      const g = H(u.x, u.z);
      const top = u.y - topOffset;
      if (top - g < 0.05) continue;
      boxes.push({ kind, x: u.x, z: u.z, top, bottom: g - embed, width: pierW, depth: pierD, groundY: g, yaw: yawOf(f), style });
    }
  };
  // arch rib (cobble/asphalt long spans)
  let hasArchRib = false;
  const ribMin = options.archRibMinSpan ?? 16;
  if (era !== "dirt" && len >= ribMin) {
    const tA = 0.05, tB = 0.95;
    const footA = path.pointAt(d0 + len * tA), footB = path.pointAt(d0 + len * tB);
    const fA = Math.max(H(footA.x, footA.z), water) - embed;
    const fB = Math.max(H(footB.x, footB.z), water) - embed;
    const crown = deckY(0.5) - th - 0.12;
    const rise = crown - (fA + fB) / 2;
    if (rise > 1.2) {
      hasArchRib = true;
      const ribStyle = era === "cobble" ? st.pier : part(palette.buildings["metal"], [0.4, 0.43, 0.47], 0, 0.8);
      const nr = Math.max(8, Math.ceil((len * (tB - tA)) / step));
      for (const sg of [1, -1]) {
        const rib: THREE.Vector3[] = [];
        for (let k = 0; k <= nr; k++) {
          const tau = k / nr;
          const t = tA + (tB - tA) * tau;
          const f = frameAt(len * t);
          const p = path.pointAt(d0 + len * t);
          const y = Math.min(fA + (fB - fA) * tau + rise * 4 * tau * (1 - tau), deckY(t) - th - 0.1);
          rib.push(new THREE.Vector3(p.x + f.r.x * sg * pierR, y, p.z + f.r.z * sg * pierR));
        }
        const rf = buildUpLockedFrames(rib);
        S.sweepRect(rf, -0.2, 0.2, -0.5, 0, ribStyle);
        // spandrel columns from the rib up to the deck underside
        const nsp = Math.max(2, Math.round((len * (tB - tA)) / 2.5));
        for (let k = 1; k < nsp; k++) {
          const tau = k / nsp;
          const ribP = rib[Math.round(tau * nr)]!;
          const t = tA + (tB - tA) * tau;
          const f = frameAt(len * t);
          const u = underside(f, sg * pierR);
          if (u.y - ribP.y < 0.3) continue;
          boxes.push({ kind: "spandrel", x: ribP.x, z: ribP.z, top: u.y, bottom: ribP.y - 0.1, width: 0.22, depth: 0.22, groundY: H(ribP.x, ribP.z), yaw: yawOf(f), style: ribStyle });
        }
      }
    }
  }
  // intermediate piers
  if (!hasArchRib) {
    const nPiers = Math.floor(len / pierSpacing);
    for (let k = 1; k <= nPiers; k++) {
      const s = (len * k) / (nPiers + 1);
      if (s < 1.5 || s > len - 1.5) continue;
      addPierPair(frameAt(s), "pier", 0, st.pier);
    }
  }
  // compact, height-capped abutments at both banks
  for (const s of [Math.min(0.6, len / 4), Math.max(len - 0.6, (len * 3) / 4)]) {
    const f = frameAt(s);
    const u = underside(f, 0);
    const g = H(u.x, u.z);
    const top = u.y;
    if (top - (g - 0.25) <= capH) {
      boxes.push({ kind: "abutment", x: u.x, z: u.z, top, bottom: Math.min(g - 0.25, top - 0.1), width: 2 * W, depth: 1.2, groundY: g, yaw: yawOf(f), style: st.abutment });
    } else {
      boxes.push({ kind: "abutment", x: u.x, z: u.z, top, bottom: top - capH, width: 2 * W, depth: 1.2, groundY: g, yaw: yawOf(f), style: st.abutment });
      addPierPair(f, "abutmentPier", capH, st.pier);
    }
  }

  const structureGeometry = S.build();
  const ownsRoad = !options.roadMaterial;
  const ownsStruct = !options.structureMaterial;
  const roadMat = options.roadMaterial ?? createRoadMaterial(palette, { transparent: false });
  const structMat = options.structureMaterial ?? createBridgeStructureMaterial(palette);
  const deckMesh = new THREE.Mesh(deckGeometry, roadMat);
  deckMesh.name = "AstroBridgeDeck:" + edge.id;
  deckMesh.receiveShadow = true;
  const structureMesh = new THREE.Mesh(structureGeometry, structMat);
  structureMesh.name = "AstroBridgeStructure:" + edge.id;
  structureMesh.castShadow = true;
  structureMesh.receiveShadow = true;
  const group = new THREE.Group();
  group.name = "AstroBridge:" + edge.id;
  group.add(deckMesh, structureMesh);
  const instanced: THREE.InstancedMesh[] = [];
  const kinds: [string, (b: VerticalBox) => boolean][] = [
    ["posts", (b) => b.kind === "post"],
    ["piers", (b) => b.kind === "pier" || b.kind === "abutmentPier" || b.kind === "spandrel"],
    ["abutments", (b) => b.kind === "abutment"],
  ];
  for (const [name, pred] of kinds) {
    const sel = boxes.filter(pred);
    // one InstancedMesh per style so PBR attributes stay constant per mesh
    const byStyle = new Map<PartStyle, VerticalBox[]>();
    for (const b of sel) byStyle.set(b.style, [...(byStyle.get(b.style) ?? []), b]);
    for (const list of byStyle.values()) {
      const im = instancedFor(list, structMat, "AstroBridge" + name + ":" + edge.id);
      if (im) {
        instanced.push(im);
        group.add(im);
      }
    }
  }
  const verticals: BridgeVerticalInfo[] = boxes.map((b) => ({ kind: b.kind, x: b.x, z: b.z, top: b.top, bottom: b.bottom, width: b.width, depth: b.depth, groundY: b.groundY }));
  let disposed = false;
  return {
    edgeId: edge.id, era, group, deckGeometry, structureGeometry, deckMesh, structureMesh, instanced, verticals, profile,
    length: len, archHeight: arch, deckThickness: th, hasArchRib, deckHeightAt,
    get disposed() {
      return disposed;
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      deckGeometry.dispose();
      structureGeometry.dispose();
      for (const im of instanced) {
        im.geometry.dispose();
        im.dispose();
      }
      if (ownsRoad) roadMat.dispose();
      if (ownsStruct) structMat.dispose();
      group.clear();
    },
  };
}

/** Build all 'isBridge' edges of a network with shared materials. */
export function buildBridgesMesh(network: RoadNetworkInput, heightAt: HeightSampler, options: BridgeMeshOptions = {}): BridgesMeshResult {
  const { nodes, edges, skipped } = analyzeNetwork(network);
  const palette = options.palette ?? DEFAULT_EARTH_PALETTE;
  const ownsRoad = !options.roadMaterial;
  const ownsStruct = !options.structureMaterial;
  const roadMaterial = options.roadMaterial ?? createRoadMaterial(palette, { transparent: false });
  const structureMaterial = options.structureMaterial ?? createBridgeStructureMaterial(palette);
  const group = new THREE.Group();
  group.name = "AstroBridges";
  const bridges: BridgeMeshResult[] = [];
  for (const e of edges) {
    if (!e.isBridge) continue;
    const b = buildBridgeMesh(e, nodes.get(e.from)!, nodes.get(e.to)!, heightAt, { ...options, network, roadMaterial, structureMaterial });
    bridges.push(b);
    group.add(b.group);
  }
  let disposed = false;
  return {
    group, bridges, skippedEdges: skipped,
    get disposed() {
      return disposed;
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      for (const b of bridges) b.dispose();
      if (ownsRoad) roadMaterial.dispose();
      if (ownsStruct) structureMaterial.dispose();
      group.clear();
    },
  };
}
