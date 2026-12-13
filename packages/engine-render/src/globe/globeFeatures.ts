/**
 * Real 3D features planted on the globe surface (Planetary Annihilation-style):
 *   - stylized low-poly pine/broadleaf trees (one InstancedMesh, 1 draw call, seasonal colours)
 *   - miniature glowing settlements at each pin (one InstancedMesh, 1 draw call)
 * Owner: Astro 3D & Modeller (packages/engine-render/src/globe/**).
 */
import * as THREE from "three";
import type { ContinentMap } from "./continentMap.js";
import { terrainRadiusAt } from "./terrainRelief.js";
import { latLonToVec3, type GlobePin, type GlobeSeasonState } from "./types.js";

export const GLOBE_TREE_COUNT = 760;
export const GLOBE_TREE_MIN = 600;
export const GLOBE_TREE_MAX = 900;
/** World height of a unit-scale tree (Earth radius = 1). Stylized, readable from orbit. */
export const GLOBE_TREE_HEIGHT = 0.0125;
/** World size of one settlement cluster unit. */
export const GLOBE_SETTLEMENT_UNIT = 0.0042;

const UP = new THREE.Vector3(0, 1, 0);

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------------------------------------------------------------------------
// Tiny triangle-soup builder with automatic outward winding
// ---------------------------------------------------------------------------

class SoupBuilder {
  readonly pos: number[] = [];
  readonly col: number[] = [];
  readonly uv: number[] = [];
  private readonly e1 = new THREE.Vector3();
  private readonly e2 = new THREE.Vector3();
  private readonly n = new THREE.Vector3();

  /** Triangle; flipped if needed so its face normal points along outward hint. */
  tri(a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, outward: THREE.Vector3, color: readonly [number, number, number], glow = 0): void {
    this.e1.subVectors(b, a);
    this.e2.subVectors(c, a);
    this.n.crossVectors(this.e1, this.e2);
    const ok = this.n.dot(outward) >= 0;
    const verts = ok ? [a, b, c] : [a, c, b];
    for (const v of verts) {
      this.pos.push(v.x, v.y, v.z);
      this.col.push(color[0], color[1], color[2]);
      this.uv.push(glow > 0 ? 0.75 : 0.25, 0.5);
    }
  }

  quad(a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, d: THREE.Vector3, outward: THREE.Vector3, color: readonly [number, number, number], glow = 0): void {
    this.tri(a, b, c, outward, color, glow);
    this.tri(a, c, d, outward, color, glow);
  }

  build(withUv: boolean): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(this.col, 3));
    if (withUv) g.setAttribute("uv", new THREE.Float32BufferAttribute(this.uv, 2));
    g.computeVertexNormals(); // non-indexed → crisp faceted normals
    g.computeBoundingSphere();
    g.computeBoundingBox();
    return g;
  }
}

const V = (x: number, y: number, z: number): THREE.Vector3 => new THREE.Vector3(x, y, z);

/** Open cone / frustum ring of n sides from radius r0 at y0 to r1 at y1 (r1 = 0 → apex). */
function frustum(sb: SoupBuilder, n: number, r0: number, y0: number, r1: number, y1: number, rot: number, color: readonly [number, number, number], bottom: boolean, topColor?: readonly [number, number, number]): void {
  const apex = V(0, y1, 0);
  for (let i = 0; i < n; i++) {
    const a0 = rot + (i / n) * Math.PI * 2, a1 = rot + ((i + 1) / n) * Math.PI * 2;
    const p0 = V(Math.cos(a0) * r0, y0, Math.sin(a0) * r0), p1 = V(Math.cos(a1) * r0, y0, Math.sin(a1) * r0);
    const mid = (a0 + a1) / 2;
    const out = V(Math.cos(mid), (r0 - r1) / Math.max(1e-3, y1 - y0), Math.sin(mid));
    if (r1 <= 0) sb.tri(p0, p1, apex, out, topColor ?? color);
    else {
      const q0 = V(Math.cos(a0) * r1, y1, Math.sin(a0) * r1), q1 = V(Math.cos(a1) * r1, y1, Math.sin(a1) * r1);
      sb.quad(p0, p1, q1, q0, out, color);
    }
    if (bottom) sb.tri(V(0, y0, 0), p0, p1, V(0, -1, 0), color);
  }
}

/**
 * Stylized low-poly tree, unit height (y 0..1), 38 triangles:
 * 4-sided trunk + a 6-sided frustum crown tier + a pointed 6-sided top cone. Crown vertex colours are light
 * (white top) so InstancedMesh colour / seasonal tint colours the foliage cleanly.
 * Non-uniform instance scale turns it into a tall pine or a squat, round broadleaf.
 */
export function createGlobeTreeGeometry(): THREE.BufferGeometry {
  const sb = new SoupBuilder();
  const trunk: readonly [number, number, number] = [0.62, 0.46, 0.34];
  frustum(sb, 4, 0.07, -0.18, 0.055, 0.26, Math.PI / 4, trunk, false);
  frustum(sb, 6, 0.38, 0.2, 0.13, 0.58, 0, [0.82, 0.84, 0.8], true);
  frustum(sb, 6, 0.28, 0.5, 0, 1.0, Math.PI / 6, [0.93, 0.94, 0.91], true, [1, 1, 1]);
  const g = sb.build(false);
  g.name = "AstroGlobeTree";
  return g;
}

// ---------------------------------------------------------------------------
// Tree placement + seasonal palette
// ---------------------------------------------------------------------------

export interface GlobeTreeInstance {
  lat: number;
  lon: number;
  /** 0 = pine/spruce, 1 = broadleaf. */
  kind: 0 | 1;
  scale: number;
  /** 0..1 per-tree colour jitter. */
  jitter: number;
}

/**
 * Deterministic, evenly spread (Fibonacci sphere + jitter) placement over green, fertile land:
 * avoids ocean, steep/high mountains, deserts, ice sheets and polar caps.
 */
export function placeGlobeTrees(map: Pick<ContinentMap, "sample">, target = GLOBE_TREE_COUNT, seed = 0x7ee5): GlobeTreeInstance[] {
  const want = Math.max(GLOBE_TREE_MIN, Math.min(GLOBE_TREE_MAX, Math.round(target)));
  const rnd = mulberry32(seed);
  const accepted: GlobeTreeInstance[] = [];
  let minMoist = 0.36;
  for (let pass = 0; pass < 4 && accepted.length < want; pass++) {
    accepted.length = 0;
    const N = 16000 * (pass + 1);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - ((i + 0.5) / N) * 2;
      const th = i * golden + (rnd() - 0.5) * 0.02;
      const lat = (Math.asin(y) * 180) / Math.PI + (rnd() - 0.5) * 0.6;
      const lon = ((((th * 180) / Math.PI) % 360) + 540) % 360 - 180;
      const absLat = Math.abs(lat);
      if (absLat > 69 || lat < -55) continue;
      const s = map.sample(lat, lon);
      if (!s.isLand) continue;
      const elev = (s.elevation - 0.5) * 2;
      if (elev < 0.012 || elev > 0.4) continue;
      if (s.moisture < minMoist) continue;
      if (rnd() > 0.35 + 0.65 * Math.min(1, (s.moisture - minMoist) / 0.35)) continue;
      const borealish = absLat > 52 || elev > 0.24;
      const kind: 0 | 1 = borealish ? (rnd() < 0.85 ? 0 : 1) : absLat < 23 ? 1 : rnd() < 0.45 ? 0 : 1;
      accepted.push({ lat, lon, kind, scale: 0.75 + rnd() * 0.55, jitter: rnd() });
    }
    minMoist -= 0.08;
  }
  if (accepted.length <= want) return accepted;
  // Even subsample keeps the spatial spread.
  const out: GlobeTreeInstance[] = [];
  const step = accepted.length / want;
  for (let k = 0; k < want; k++) out.push(accepted[Math.floor(k * step)]!);
  return out;
}

const TMP_A = new THREE.Color(), TMP_B = new THREE.Color(), TMP_OUT = new THREE.Color();
function srgb(hex: number, out: THREE.Color): THREE.Color { return out.setHex(hex); }

function smooth(e0: number, e1: number, x: number): number { const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); }

/**
 * Seasonal foliage colour for one tree (writes into out, no allocation).
 * Spring/summer: fresh saturated greens · autumn: gold ochre, copper, rust + dark spruce ·
 * winter: cool dark spruce and snow-dusted light crowns. Opposite seasons in the south.
 */
export function seasonalTreeColor(tree: Pick<GlobeTreeInstance, "lat" | "kind" | "jitter">, state: GlobeSeasonState, out: THREE.Color): THREE.Color {
  const yp = ((state.yearProgress % 1) + 1) % 1;
  const north = tree.lat >= 0;
  const winterN = 0.5 + 0.5 * Math.cos(2 * Math.PI * yp);
  const winter = (north ? winterN : 1 - winterN) * Math.min(1, Math.max(0, state.snowCoverage));
  const autumn = north ? state.autumnWarmth : state.springTint;
  const spring = north ? state.springTint : state.autumnWarmth;
  const absLat = Math.abs(tree.lat);
  const temperate = smooth(24, 38, absLat);
  const j = tree.jitter;
  if (tree.kind === 0) {
    srgb(j < 0.5 ? 0x2e6b3c : 0x24593a, out);
    out.lerp(srgb(0x3f8a45, TMP_A), spring * temperate * 0.6);
    out.lerp(srgb(0x22432f, TMP_A), autumn * temperate * 0.5);
    const snow = winter * temperate * smooth(30, 55, absLat);
    out.lerp(srgb(0x1d3a2c, TMP_A), snow * 0.6);
    out.lerp(srgb(0xe9f0f6, TMP_A), snow * 0.38);
  } else {
    srgb(absLat < 23 ? (j < 0.5 ? 0x3f9a3a : 0x2f8a40) : j < 0.5 ? 0x5aa83b : 0x4c9a35, out);
    out.lerp(srgb(j < 0.5 ? 0x93d64f : 0x7fcf55, TMP_A), spring * temperate * 0.75);
    const autumnHex = j < 0.34 ? 0xe0a83a : j < 0.68 ? 0xcc6a2a : 0xa83a22;
    out.lerp(srgb(autumnHex, TMP_A), autumn * temperate * 0.9);
    const snow = winter * temperate;
    TMP_B.setHex(0x8b7b69).lerp(srgb(0xeef3f8, TMP_A), smooth(32, 52, absLat) * 0.6);
    out.lerp(TMP_B, snow * 0.85);
  }
  return out;
}

// ---------------------------------------------------------------------------
// Settlements
// ---------------------------------------------------------------------------

const WALL: readonly [number, number, number] = [0.96, 0.88, 0.74];
const WALL2: readonly [number, number, number] = [0.9, 0.8, 0.66];
const ROOF: readonly [number, number, number] = [0.78, 0.34, 0.2];
const ROOF2: readonly [number, number, number] = [0.5, 0.3, 0.22];
const STONE: readonly [number, number, number] = [0.82, 0.8, 0.74];
const WINDOW: readonly [number, number, number] = [1.0, 0.82, 0.45];

function house(sb: SoupBuilder, cx: number, cz: number, w: number, d: number, h: number, roofH: number, rot: number, wall: readonly [number, number, number], roof: readonly [number, number, number]): void {
  const c = Math.cos(rot), s = Math.sin(rot);
  const P = (x: number, y: number, z: number): THREE.Vector3 => V(cx + x * c - z * s, y, cz + x * s + z * c);
  const D = (x: number, y: number, z: number): THREE.Vector3 => V(x * c - z * s, y, x * s + z * c);
  const hw = w / 2, hd = d / 2, y0 = -0.9; // plinth sinks into slopes
  // walls (4)
  sb.quad(P(-hw, y0, hd), P(hw, y0, hd), P(hw, h, hd), P(-hw, h, hd), D(0, 0, 1), wall);
  sb.quad(P(hw, y0, -hd), P(-hw, y0, -hd), P(-hw, h, -hd), P(hw, h, -hd), D(0, 0, -1), wall);
  sb.quad(P(hw, y0, hd), P(hw, y0, -hd), P(hw, h, -hd), P(hw, h, hd), D(1, 0, 0), wall);
  sb.quad(P(-hw, y0, -hd), P(-hw, y0, hd), P(-hw, h, hd), P(-hw, h, -hd), D(-1, 0, 0), wall);
  // gable ends
  sb.tri(P(-hw, h, hd), P(hw, h, hd), P(0, h + roofH, hd), D(0, 0, 1), wall);
  sb.tri(P(hw, h, -hd), P(-hw, h, -hd), P(0, h + roofH, -hd), D(0, 0, -1), wall);
  // roof with overhang
  const o = 0.12, ow = hw + o, od = hd + o, eave = h - o * (roofH / hw);
  sb.quad(P(-ow, eave, od), P(-ow, eave, -od), P(0, h + roofH, -od), P(0, h + roofH, od), D(-roofH, hw, 0), roof);
  sb.quad(P(ow, eave, -od), P(ow, eave, od), P(0, h + roofH, od), P(0, h + roofH, -od), D(roofH, hw, 0), roof);
  // glowing windows on both long sides (slightly proud of the wall)
  const wy0 = h * 0.35, wy1 = h * 0.72, e = 0.02;
  for (const side of [1, -1]) {
    for (const wx of [-hw * 0.5, hw * 0.5]) {
      const ww = Math.min(0.16, hw * 0.28);
      sb.quad(P(wx - ww, wy0, side * (hd + e)), P(wx + ww, wy0, side * (hd + e)), P(wx + ww, wy1, side * (hd + e)), P(wx - ww, wy1, side * (hd + e)), D(0, 0, side), WINDOW, 1);
    }
  }
}

function tower(sb: SoupBuilder, cx: number, cz: number, r: number, h: number, roofH: number): void {
  const n = 6;
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2, a1 = ((i + 1) / n) * Math.PI * 2, mid = (a0 + a1) / 2;
    const p0 = V(cx + Math.cos(a0) * r, -0.9, cz + Math.sin(a0) * r), p1 = V(cx + Math.cos(a1) * r, -0.9, cz + Math.sin(a1) * r);
    const q0 = V(p0.x, h, p0.z), q1 = V(p1.x, h, p1.z);
    const out = V(Math.cos(mid), 0, Math.sin(mid));
    sb.quad(p0, p1, q1, q0, out, STONE);
    // roof cone with overhang
    const ro = r * 1.25;
    const e0 = V(cx + Math.cos(a0) * ro, h - 0.08, cz + Math.sin(a0) * ro), e1 = V(cx + Math.cos(a1) * ro, h - 0.08, cz + Math.sin(a1) * ro);
    sb.tri(e0, e1, V(cx, h + roofH, cz), V(Math.cos(mid), 0.6, Math.sin(mid)), ROOF);
    sb.tri(V(cx, h - 0.08, cz), e0, e1, V(0, -1, 0), ROOF2);
    // lit slit window on every other face
    if (i % 2 === 0) {
      const wr = r + 0.02, wa = 0.18;
      const w0 = V(cx + Math.cos(mid - wa) * wr, h * 0.62, cz + Math.sin(mid - wa) * wr);
      const w1 = V(cx + Math.cos(mid + wa) * wr, h * 0.62, cz + Math.sin(mid + wa) * wr);
      sb.quad(w0, w1, V(w1.x, h * 0.84, w1.z), V(w0.x, h * 0.84, w0.z), out, WINDOW, 1);
    }
  }
}

/**
 * One miniature settlement cluster (local +Y = surface normal, unit ≈ one house width):
 * a central watch tower ringed by six gabled cottages leaving a small plaza for the pin.
 * Windows carry uv.x = 0.75 (glow) so a 2×1 emissive map lights only them.
 */
export function createSettlementGeometry(): THREE.BufferGeometry {
  const sb = new SoupBuilder();
  tower(sb, 0.55, -0.35, 0.32, 2.3, 0.9);
  const ring = [
    { a: 0.2, r: 1.55, w: 1.1, d: 0.75, h: 0.75 },
    { a: 1.25, r: 1.7, w: 0.9, d: 0.7, h: 0.65 },
    { a: 2.25, r: 1.5, w: 1.25, d: 0.8, h: 0.85 },
    { a: 3.25, r: 1.75, w: 0.95, d: 0.7, h: 0.7 },
    { a: 4.3, r: 1.55, w: 1.15, d: 0.75, h: 0.8 },
    { a: 5.3, r: 1.75, w: 0.85, d: 0.65, h: 0.62 },
  ];
  ring.forEach((b, i) => {
    house(sb, Math.cos(b.a) * b.r, Math.sin(b.a) * b.r, b.w, b.d, b.h, 0.42 * b.w, -b.a + Math.PI / 2, i % 2 ? WALL : WALL2, ROOF);
  });
  const g = sb.build(true);
  g.name = "AstroGlobeSettlement";
  return g;
}

/** 2×1 emissive map: left texel black (walls/roofs), right texel warm white (windows). */
export function createSettlementGlowTexture(): THREE.DataTexture {
  const tex = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255, 255, 255, 255, 255]), 2, 1, THREE.RGBAFormat, THREE.UnsignedByteType);
  tex.name = "astro-globe-settlement-glow";
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

export interface GlobeFeatureMeshes {
  trees: THREE.InstancedMesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
  treeData: GlobeTreeInstance[];
  settlements: THREE.InstancedMesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
}

/** Build both surface InstancedMeshes (2 draw calls total). */
export function createGlobeFeatureMeshes(map: ContinentMap, pins: readonly GlobePin[], treeCount = GLOBE_TREE_COUNT): GlobeFeatureMeshes {
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), qs = new THREE.Quaternion(), n = new THREE.Vector3(), p = new THREE.Vector3(), s = new THREE.Vector3();
  // --- trees ---
  const treeData = placeGlobeTrees(map, treeCount);
  const treeMat = new THREE.MeshStandardMaterial({ name: "AstroGlobeTrees", vertexColors: true, flatShading: true, roughness: 0.85, metalness: 0 });
  const trees = new THREE.InstancedMesh(createGlobeTreeGeometry(), treeMat, Math.max(1, treeData.length));
  trees.name = "GlobeTrees";
  trees.count = treeData.length;
  const rnd = mulberry32(0x51ee7);
  treeData.forEach((t, i) => {
    latLonToVec3(t.lat, t.lon, 1, n);
    const h = GLOBE_TREE_HEIGHT * t.scale;
    if (t.kind === 0) s.set(h * 0.62, h * 1.18, h * 0.62);
    else s.set(h * 1.15, h * 0.82, h * 1.15);
    const r = terrainRadiusAt(map, t.lat, t.lon) - 0.0009;
    q.setFromUnitVectors(UP, n).multiply(qs.setFromAxisAngle(UP, rnd() * Math.PI * 2));
    m.compose(p.copy(n).multiplyScalar(r), q, s);
    trees.setMatrixAt(i, m);
    trees.setColorAt(i, TMP_A.setRGB(0.2, 0.5, 0.2));
  });
  trees.instanceMatrix.needsUpdate = true;
  trees.computeBoundingSphere();
  // --- settlements ---
  const glow = createSettlementGlowTexture();
  const setMat = new THREE.MeshStandardMaterial({
    name: "AstroGlobeSettlements", vertexColors: true, flatShading: true, roughness: 0.7, metalness: 0,
    emissive: new THREE.Color(1.0, 0.62, 0.24), emissiveMap: glow, emissiveIntensity: 1.4,
  });
  const settlements = new THREE.InstancedMesh(createSettlementGeometry(), setMat, Math.max(1, pins.length));
  settlements.name = "GlobeSettlements";
  settlements.count = pins.length;
  settlements.visible = pins.length > 0;
  pins.forEach((pin, i) => {
    latLonToVec3(pin.lat, pin.lon, 1, n);
    const k = GLOBE_SETTLEMENT_UNIT * (pin.isHome ? 1.3 : 1.0);
    q.setFromUnitVectors(UP, n).multiply(qs.setFromAxisAngle(UP, i * 1.7));
    m.compose(p.copy(n).multiplyScalar(terrainRadiusAt(map, pin.lat, pin.lon) - 0.0004), q, s.set(k, k, k));
    settlements.setMatrixAt(i, m);
    if (pin.isHome) TMP_A.setRGB(1.0, 0.95, 0.88);
    else if (pin.unlocked) TMP_A.setRGB(0.92, 0.95, 1.0);
    else TMP_A.setRGB(0.72, 0.72, 0.76);
    settlements.setColorAt(i, TMP_A);
  });
  settlements.instanceMatrix.needsUpdate = true;
  settlements.computeBoundingSphere();
  return { trees, treeData, settlements };
}

/** Recolour all trees for a season state (no allocation). */
export function applyTreeSeason(trees: THREE.InstancedMesh, treeData: readonly GlobeTreeInstance[], state: GlobeSeasonState): void {
  for (let i = 0; i < treeData.length; i++) {
    trees.setColorAt(i, seasonalTreeColor(treeData[i]!, state, TMP_OUT));
  }
  if (trees.instanceColor) trees.instanceColor.needsUpdate = true;
}

/** 0..1 night factor at a lat/lon for a given season (used for settlement window glow). */
export function nightFactorAt(latDeg: number, lonDeg: number, sunDir: THREE.Vector3, tmp: THREE.Vector3): number {
  const d = latLonToVec3(latDeg, lonDeg, 1, tmp).dot(sunDir);
  return 1 - smooth(-0.18, 0.06, d);
}

