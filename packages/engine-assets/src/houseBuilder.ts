/**
 * Procedural 3D house builder with two-layer slope adaptation, baked AO and
 * window emissive mask. Owner: Astro 3D & Modeller.
 *
 * Local frame: x/z centred on the footprint, y = 0 at spec.groundY (plot level).
 * North = -Z, South = +Z, East = +X, West = -X. The house is assembled with its
 * door on +Z and rotated to spec.doorSide. All geometry is driven by
 * EraStylePack + BuildingTypeProfile data (no era branching).
 */
import * as THREE from "three";
import type { LinearRgb } from "@astro/engine-render";
import {
  BUILDING_LUMINANCE_FLOOR,
  DEFAULT_STYLE_PACKS,
  WINDOW_STYLES,
  applyCultureModifier,
  type AoProfile,
  type BuildingType,
  type BuildingTypeProfile,
  type CultureModifier,
  type EraId,
  type EraStylePack,
  type RoofStyle,
} from "./stylePacks.js";

/** Detail tier: 0 = silhouette/roof/plinth/windows, 1 = trims/chimneys/balconies/stairs, 2 = small props. */
export type DetailTier = 0 | 1 | 2;
export type DoorSide = "north" | "south" | "east" | "west";
export const DOOR_SIDES: readonly DoorSide[] = ["south", "east", "north", "west"];
/** Y rotation that turns the local +Z door to the given side. */
export const DOOR_SIDE_ROTATION: Readonly<Record<DoorSide, number>> = { south: 0, east: Math.PI / 2, north: Math.PI, west: -Math.PI / 2 };
/** Extra plinth depth below the lowest footprint corner. */
export const PLINTH_MARGIN = 0.25;
/** Mobile triangle budgets per tier (per building, footprints up to ~10 x 8). */
export const HOUSE_TRIANGLE_BUDGET: Readonly<Record<DetailTier, number>> = { 0: 300, 1: 1200, 2: 2200 };

export interface HouseSpec {
  footprintWidth: number;
  footprintDepth: number;
  doorSide: DoorSide;
  /** Plot (levelled) height; local y = 0. */
  groundY: number;
  /** Lowest terrain height under the footprint corners. */
  minCornerY: number;
  era: EraId;
  seed: number;
  detailTier: DetailTier;
  buildingType: BuildingType;
  culture?: CultureModifier;
  /** Direct override of the era pack. */
  stylePack?: EraStylePack;
}

export interface HouseBuildStats {
  readonly triangles: number;
  readonly vertices: number;
  readonly windows: number;
  readonly minY: number;
  readonly maxY: number;
  readonly plinthDepth: number;
  readonly wallTop: number;
  readonly roofTop: number;
  readonly minLuminance: number;
  readonly roofStyle: RoofStyle;
  readonly detailTier: DetailTier;
  readonly era: string;
  readonly buildingType: BuildingType;
}

export interface BuiltHouseGeometry {
  /** Indexed geometry with position, normal, color (linear, AO baked) and aEmissive (0 = architecture, >0 = lit window). */
  readonly geometry: THREE.BufferGeometry;
  readonly stats: HouseBuildStats;
  readonly pack: EraStylePack;
}

type V3 = readonly [number, number, number];
interface Paint {
  readonly color: LinearRgb;
  readonly emissive?: number;
  readonly shade?: number;
  readonly eave?: boolean;
}
interface FaceMask {
  readonly px?: boolean; readonly nx?: boolean; readonly py?: boolean; readonly ny?: boolean; readonly pz?: boolean; readonly nz?: boolean;
}
interface Facade {
  readonly cx: number; readonly cz: number; readonly ux: number; readonly uz: number; readonly nx: number; readonly nz: number;
  readonly length: number; readonly front: boolean;
}

const BOX_FACES: ReadonlyArray<readonly [keyof FaceMask, ReadonlyArray<V3>]> = [
  ["px", [[1, -1, 1], [1, -1, -1], [1, 1, -1], [1, 1, 1]]],
  ["nx", [[-1, -1, -1], [-1, -1, 1], [-1, 1, 1], [-1, 1, -1]]],
  ["py", [[-1, 1, 1], [1, 1, 1], [1, 1, -1], [-1, 1, -1]]],
  ["ny", [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]]],
  ["pz", [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]]],
  ["nz", [[1, -1, -1], [-1, -1, -1], [-1, 1, -1], [1, 1, -1]]],
];

const smoothstep = (a: number, b: number, x: number): number => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const scale = (c: LinearRgb, k: number): LinearRgb => [Math.min(1, c[0] * k), Math.min(1, c[1] * k), Math.min(1, c[2] * k)];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: V3): V3 => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};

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
function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}
function pick<T>(arr: readonly T[], r: number, fallback: T): T {
  return arr[Math.floor(r * arr.length) % Math.max(1, arr.length)] ?? fallback;
}

/** Accumulates flat-shaded polygons with baked AO colours and an emissive mask. */
class GeoAccumulator {
  readonly pos: number[] = [];
  readonly nor: number[] = [];
  readonly col: number[] = [];
  readonly emi: number[] = [];
  readonly idx: number[] = [];
  eaveY = Number.POSITIVE_INFINITY;
  minLum = Number.POSITIVE_INFINITY;
  transform: ((p: V3) => V3) | null = null;
  constructor(private readonly ao: AoProfile, private readonly floor: number) {}

  private shade(y: number, p: Paint): [number, number, number] {
    const ao = this.ao;
    let f = 1 - ao.groundStrength * (1 - smoothstep(0, ao.groundHeight, y));
    if (p.eave) f *= 1 - ao.eaveStrength * smoothstep(this.eaveY - ao.eaveBand, this.eaveY, y);
    f *= p.shade ?? 1;
    let r = Math.min(1, p.color[0] * f);
    let g = Math.min(1, p.color[1] * f);
    let b = Math.min(1, p.color[2] * f);
    let lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    if (lum < this.floor) {
      if (lum < 1e-4) {
        r = g = b = this.floor;
      } else {
        const k = this.floor / lum;
        r = Math.min(1, r * k); g = Math.min(1, g * k); b = Math.min(1, b * k);
        lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        if (lum < this.floor) {
          const t = (this.floor - lum) / Math.max(1e-4, 1 - lum);
          r += (1 - r) * t; g += (1 - g) * t; b += (1 - b) * t;
        }
      }
      lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    }
    if (lum < this.minLum) this.minLum = lum;
    return [r, g, b];
  }

  /** Planar convex polygon, CCW seen from outside. Degenerate triangles are skipped. */
  poly(points: readonly V3[], p: Paint): void {
    const t = this.transform;
    const pts = t ? points.map(t) : points;
    const n = pts.length;
    let nx = 0, ny = 0, nz = 0;
    for (let i = 0; i < n; i++) {
      const a = pts[i]!;
      const b = pts[(i + 1) % n]!;
      nx += (a[1] - b[1]) * (a[2] + b[2]);
      ny += (a[2] - b[2]) * (a[0] + b[0]);
      nz += (a[0] - b[0]) * (a[1] + b[1]);
    }
    const len = Math.hypot(nx, ny, nz);
    if (len < 1e-9) return;
    nx /= len; ny /= len; nz /= len;
    const base = this.pos.length / 3;
    const tris: number[] = [];
    const p0 = pts[0]!;
    for (let i = 1; i + 1 < n; i++) {
      const a = pts[i]!;
      const b = pts[i + 1]!;
      const c = cross([a[0] - p0[0], a[1] - p0[1], a[2] - p0[2]], [b[0] - p0[0], b[1] - p0[1], b[2] - p0[2]]);
      if (c[0] * nx + c[1] * ny + c[2] * nz > 1e-7) tris.push(base, base + i, base + i + 1);
    }
    if (tris.length === 0) return;
    const e = p.emissive ?? 0;
    for (const q of pts) {
      this.pos.push(q[0], q[1], q[2]);
      this.nor.push(nx, ny, nz);
      const c = this.shade(q[1], p);
      this.col.push(c[0], c[1], c[2]);
      this.emi.push(e);
    }
    for (const i of tris) this.idx.push(i);
  }

  /** Oriented box; (u, v, w) must be orthonormal and right-handed. */
  obox(c: V3, u: V3, v: V3, w: V3, hu: number, hv: number, hw: number, p: Paint, mask: FaceMask = {}): void {
    if (hu <= 0 || hv <= 0 || hw <= 0) return;
    const corner = (s: V3): V3 => [
      c[0] + s[0] * hu * u[0] + s[1] * hv * v[0] + s[2] * hw * w[0],
      c[1] + s[0] * hu * u[1] + s[1] * hv * v[1] + s[2] * hw * w[1],
      c[2] + s[0] * hu * u[2] + s[1] * hv * v[2] + s[2] * hw * w[2],
    ];
    for (const [k, quad] of BOX_FACES) if (mask[k] !== false) this.poly(quad.map(corner), p);
  }

  box(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, p: Paint, mask: FaceMask = {}): void {
    this.obox([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [1, 0, 0], [0, 1, 0], [0, 0, 1], (x1 - x0) / 2, (y1 - y0) / 2, (z1 - z0) / 2, p, mask);
  }

  /** Box spanning two points with a given up hint (logs, rails, boards). */
  beam(a: V3, b: V3, up: V3, hw: number, hh: number, p: Paint): void {
    const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const len = Math.hypot(d[0], d[1], d[2]);
    if (len < 1e-6) return;
    const u = norm(d);
    const w = norm(cross(u, up));
    const v = cross(w, u);
    this.obox([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], u, v, w, len / 2, hh, hw, p);
  }

  /** Vertical n-gon prism; segment 0 is centred on +Z when phase = -PI/n. */
  prism(cx: number, cz: number, r: number, y0: number, y1: number, n: number, p: Paint, top = true, bottom = false): void {
    const ph = -Math.PI / n;
    const pt = (i: number, y: number): V3 => {
      const a = ph + (i * 2 * Math.PI) / n;
      return [cx + r * Math.sin(a), y, cz + r * Math.cos(a)];
    };
    for (let i = 0; i < n; i++) this.poly([pt(i, y0), pt(i + 1, y0), pt(i + 1, y1), pt(i, y1)], p);
    if (top) this.poly(Array.from({ length: n }, (_, i) => pt(i, y1)), p);
    if (bottom) this.poly(Array.from({ length: n }, (_, i) => pt(n - 1 - i, y0)), p);
  }

  cone(cx: number, cz: number, r: number, yBase: number, yApex: number, n: number, p: Paint): void {
    const ph = -Math.PI / n;
    const pt = (i: number): V3 => {
      const a = ph + (i * 2 * Math.PI) / n;
      return [cx + r * Math.sin(a), yBase, cz + r * Math.cos(a)];
    };
    const apex: V3 = [cx, yApex, cz];
    for (let i = 0; i < n; i++) this.poly([pt(i), pt(i + 1), apex], p);
  }

  /** Square pyramid cap. */
  pyramid(cx: number, cz: number, h: number, yb: number, ya: number, p: Paint): void {
    const a: V3 = [cx, ya, cz];
    const c = (sx: number, sz: number): V3 => [cx + sx * h, yb, cz + sz * h];
    this.poly([c(-1, 1), c(1, 1), a], p);
    this.poly([c(1, 1), c(1, -1), a], p);
    this.poly([c(1, -1), c(-1, -1), a], p);
    this.poly([c(-1, -1), c(-1, 1), a], p);
  }

  /** Gable prism with ridge along Z (dormer / pediment roofs). Front gable at z1. */
  gablePrism(x0: number, x1: number, z0: number, z1: number, yb: number, ya: number, roof: Paint, gable: Paint | null): void {
    const xm = (x0 + x1) / 2;
    this.poly([[x1, yb, z1], [x1, yb, z0], [xm, ya, z0], [xm, ya, z1]], roof);
    this.poly([[x0, yb, z0], [x0, yb, z1], [xm, ya, z1], [xm, ya, z0]], roof);
    if (gable) this.poly([[x0, yb, z1], [x1, yb, z1], [xm, ya, z1]], gable);
  }

  // -- facade helpers (u = up x n, so quads (s0,y0),(s1,y0),(s1,y1),(s0,y1) face outward) --
  fp(f: Facade, s: number, y: number, d: number): V3 {
    return [f.cx + f.ux * s + f.nx * d, y, f.cz + f.uz * s + f.nz * d];
  }
  rect(f: Facade, s0: number, s1: number, y0: number, y1: number, d: number, p: Paint): void {
    if (s1 - s0 < 1e-4 || y1 - y0 < 1e-4) return;
    this.poly([this.fp(f, s0, y0, d), this.fp(f, s1, y0, d), this.fp(f, s1, y1, d), this.fp(f, s0, y1, d)], p);
  }
  fbox(f: Facade, s0: number, s1: number, y0: number, y1: number, d0: number, d1: number, p: Paint, mask: FaceMask = { nz: false }): void {
    const c = this.fp(f, (s0 + s1) / 2, (y0 + y1) / 2, (d0 + d1) / 2);
    this.obox(c, [f.ux, 0, f.uz], [0, 1, 0], [f.nx, 0, f.nz], (s1 - s0) / 2, (y1 - y0) / 2, (d1 - d0) / 2, p, mask);
  }

  toGeometry(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(this.col, 3));
    g.setAttribute("aEmissive", new THREE.Float32BufferAttribute(this.emi, 1));
    g.setIndex(this.idx);
    return g;
  }
}

interface WindowRec {
  readonly f: Facade; readonly s0: number; readonly s1: number; readonly y0: number; readonly y1: number; readonly story: number;
}

class HouseAssembler {
  private readonly acc: GeoAccumulator;
  private readonly rng: () => number;
  private readonly tp: BuildingTypeProfile;
  private readonly tier: DetailTier;
  private readonly roofStyle: RoofStyle;
  private readonly round: boolean;
  private readonly fw: number;
  private readonly fd: number;
  private readonly bw: number;
  private readonly bd: number;
  private readonly bx: number;
  private readonly bz: number;
  private readonly annexW: number;
  private readonly deckD: number;
  private readonly fl: number;
  private readonly stories: number;
  private readonly storyH: number;
  private readonly wallTop: number;
  private readonly plinthDepth: number;
  private readonly ridgeAlongX: boolean;
  private readonly wall: LinearRgb;
  private readonly roofCol: LinearRgb;
  private readonly facades: Facade[];
  private readonly windows: WindowRec[] = [];
  private roofTop: number;
  private yRidge = 0;
  private readonly tanP: number;

  constructor(private readonly spec: HouseSpec, private readonly pack: EraStylePack) {
    this.acc = new GeoAccumulator(pack.ao, BUILDING_LUMINANCE_FLOOR);
    this.rng = mulberry32((Math.floor(spec.seed) ^ hashString(pack.id + ":" + spec.buildingType)) >>> 0);
    this.tp = pack.buildingTypes[spec.buildingType];
    this.tier = spec.detailTier;
    this.roofStyle = pack.roof.styleByType?.[spec.buildingType] ?? pack.roof.style;
    this.round = this.roofStyle === "conical";
    const rotated = spec.doorSide === "east" || spec.doorSide === "west";
    this.fw = rotated ? spec.footprintDepth : spec.footprintWidth;
    this.fd = rotated ? spec.footprintWidth : spec.footprintDepth;
    const fill = this.tp.bodyFill;
    this.annexW = this.round ? 0 : this.fw * fill * this.tp.annexFraction;
    this.deckD = this.tp.dockDeck ? Math.min(1.5, this.fd * 0.24) : 0;
    this.bw = Math.max(1.2, this.fw * fill - this.annexW);
    this.bd = Math.max(1.2, this.fd * fill - this.deckD);
    if (this.round) {
      const r = Math.min(this.bw, this.bd);
      this.bw = r;
      this.bd = r;
    }
    this.bx = -this.annexW / 2;
    this.bz = -this.deckD / 2;
    this.fl = pack.plinth.rimHeight;
    this.stories = Math.max(1, Math.round(pack.facade.storiesByType[spec.buildingType]));
    this.storyH = pack.facade.storyHeight * this.tp.heightScale;
    this.wallTop = this.fl + this.stories * this.storyH;
    this.plinthDepth = Math.max(pack.plinth.minDepth, spec.groundY - spec.minCornerY + PLINTH_MARGIN);
    this.ridgeAlongX = this.bw >= this.bd;
    this.tanP = Math.tan((pack.roof.pitch * Math.PI) / 180);
    this.wall = pick(pack.palette.walls, this.rng(), [0.8, 0.75, 0.65]);
    this.roofCol = pick(pack.palette.roofs, this.rng(), [0.5, 0.3, 0.2]);
    this.roofTop = this.wallTop;
    this.acc.eaveY = this.wallTop;
    this.facades = this.makeFacades();
  }

  private makeFacades(): Facade[] {
    const { bx, bz, bw, bd } = this;
    if (this.round) {
      const n = this.pack.roof.coneSegments;
      const R = bw / 2;
      const ap = R * Math.cos(Math.PI / n);
      const len = 2 * R * Math.sin(Math.PI / n);
      const out: Facade[] = [];
      for (let i = 0; i < n; i++) {
        const t = (i * 2 * Math.PI) / n;
        const sx = Math.sin(t), cz = Math.cos(t);
        out.push({ cx: bx + ap * sx, cz: bz + ap * cz, ux: cz, uz: -sx, nx: sx, nz: cz, length: len, front: i === 0 });
      }
      return out;
    }
    return [
      { cx: bx, cz: bz + bd / 2, ux: 1, uz: 0, nx: 0, nz: 1, length: bw, front: true },
      { cx: bx + bw / 2, cz: bz, ux: 0, uz: -1, nx: 1, nz: 0, length: bd, front: false },
      { cx: bx, cz: bz - bd / 2, ux: -1, uz: 0, nx: 0, nz: -1, length: bw, front: false },
      { cx: bx - bw / 2, cz: bz, ux: 0, uz: 1, nx: -1, nz: 0, length: bd, front: false },
    ];
  }

  build(): BuiltHouseGeometry {
    this.buildPlinth();
    this.buildWalls();
    this.buildRoof();
    this.buildOpenings();
    if (this.annexW > 0) this.buildAnnex();
    if (this.deckD > 0) this.buildDeck();
    this.buildTypeFeatures();
    if (this.tier >= 1) this.buildTier1();
    if (this.tier >= 2) this.buildProps();

    const geometry = this.acc.toGeometry();
    const rot = DOOR_SIDE_ROTATION[this.spec.doorSide];
    if (rot !== 0) geometry.rotateY(rot);
    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();
    const bb = geometry.boundingBox!;
    const stats: HouseBuildStats = {
      triangles: this.acc.idx.length / 3,
      vertices: this.acc.pos.length / 3,
      windows: this.windows.length,
      minY: bb.min.y,
      maxY: bb.max.y,
      plinthDepth: this.plinthDepth,
      wallTop: this.wallTop,
      roofTop: this.roofTop,
      minLuminance: this.acc.minLum,
      roofStyle: this.roofStyle,
      detailTier: this.tier,
      era: this.pack.id,
      buildingType: this.spec.buildingType,
    };
    geometry.userData["astroHouse"] = stats;
    return { geometry, stats, pack: this.pack };
  }

  // ---------------------------------------------------------------- tier 0
  private buildPlinth(): void {
    const a = this.acc, pl = this.pack.plinth, P = this.pack.palette;
    const stone: Paint = { color: P.plinth };
    const rim: Paint = { color: P.plinthRim };
    if (this.round) {
      const n = this.pack.roof.coneSegments;
      const R = this.bw / 2 / Math.cos(Math.PI / n);
      a.prism(this.bx, this.bz, R + pl.rimOutset * 0.5, -this.plinthDepth, 0, n, stone, false);
      a.prism(this.bx, this.bz, R + pl.rimOutset, -0.06, this.fl, n, rim, true);
      return;
    }
    const x0 = this.bx - this.bw / 2, x1 = this.bx + this.bw / 2 + this.annexW;
    const z0 = this.bz - this.bd / 2, z1 = this.bz + this.bd / 2;
    const po = pl.rimOutset * 0.5, ro = pl.rimOutset;
    a.box(x0 - po, -this.plinthDepth, z0 - po, x1 + po, 0, z1 + po, stone, { py: false, ny: false });
    a.box(x0 - ro, -0.06, z0 - ro, x1 + ro, this.fl, z1 + ro, rim, { ny: false });
  }

  private buildWalls(): void {
    const ao = this.pack.ao;
    const ys = [this.fl, Math.min(this.fl + ao.groundHeight * 0.6, this.wallTop), Math.max(this.wallTop - ao.eaveBand, this.fl), this.wallTop]
      .sort((p, q) => p - q)
      .filter((y, i, arr) => i === 0 || y - arr[i - 1]! > 0.05);
    this.facades.forEach((f, i) => {
      const paint: Paint = { color: scale(this.wall, 0.97 + 0.06 * ((i * 37) % 5) / 4), eave: true };
      for (let k = 0; k + 1 < ys.length; k++) this.acc.rect(f, -f.length / 2, f.length / 2, ys[k]!, ys[k + 1]!, 0, paint);
    });
  }

  /** Run fn with a transform from the roof frame (ridge along x') to the house frame. */
  private inRoofFrame(fn: () => void): void {
    const { bx, bz } = this;
    this.acc.transform = this.ridgeAlongX ? (p) => [bx + p[0], p[1], bz + p[2]] : (p) => [bx + p[2], p[1], bz - p[0]];
    fn();
    this.acc.transform = null;
  }

  private buildRoof(): void {
    const a = this.acc, R = this.pack.roof, ao = this.pack.ao;
    const roof: Paint = { color: this.roofCol };
    const under: Paint = { color: scale(this.roofCol, 0.92), shade: ao.soffitShade };
    const ov = R.overhang, t = R.thickness, tanP = this.tanP;
    const L0 = this.ridgeAlongX ? this.bw : this.bd;
    const S0 = this.ridgeAlongX ? this.bd : this.bw;
    switch (this.roofStyle) {
      case "conical": {
        const n = R.coneSegments;
        const Rb = this.bw / 2 / Math.cos(Math.PI / n);
        const yE = this.wallTop - ov * tanP;
        const apex = this.wallTop + Rb * tanP;
        a.cone(this.bx, this.bz, Rb + ov, yE, apex, n, roof);
        a.prism(this.bx, this.bz, Rb + ov, yE - t, yE, n, roof, false, true);
        this.acc.eaveY = yE;
        this.yRidge = apex;
        this.roofTop = apex;
        break;
      }
      case "gable": {
        const hx = L0 / 2 + ov * 0.8, hz = S0 / 2 + ov;
        const yE = this.wallTop - ov * tanP, yR = this.wallTop + (S0 / 2) * tanP;
        this.yRidge = yR;
        this.roofTop = yR;
        // gable-end wall triangles
        const gp: Paint = { color: this.wall, eave: false };
        for (const f of this.facades) {
          const isEnd = this.ridgeAlongX ? f.nx !== 0 : f.nz !== 0;
          if (isEnd) a.poly([a.fp(f, -f.length / 2, this.wallTop, 0), a.fp(f, f.length / 2, this.wallTop, 0), a.fp(f, 0, this.wallTop + (f.length / 2) * tanP, 0)], gp);
        }
        this.inRoofFrame(() => {
          a.poly([[-hx, yE, hz], [hx, yE, hz], [hx, yR, 0], [-hx, yR, 0]], roof);
          a.poly([[hx, yE, -hz], [-hx, yE, -hz], [-hx, yR, 0], [hx, yR, 0]], roof);
          a.poly([[-hx, yR - t, 0], [hx, yR - t, 0], [hx, yE - t, hz], [-hx, yE - t, hz]], under);
          a.poly([[hx, yR - t, 0], [-hx, yR - t, 0], [-hx, yE - t, -hz], [hx, yE - t, -hz]], under);
          a.poly([[-hx, yE - t, hz], [hx, yE - t, hz], [hx, yE, hz], [-hx, yE, hz]], roof);
          a.poly([[hx, yE - t, -hz], [-hx, yE - t, -hz], [-hx, yE, -hz], [hx, yE, -hz]], roof);
          for (const sx of [1, -1]) {
            const x = sx * hx;
            const q1: V3[] = [[x, yE - t, hz], [x, yR - t, 0], [x, yR, 0], [x, yE, hz]];
            const q2: V3[] = [[x, yR - t, 0], [x, yE - t, -hz], [x, yE, -hz], [x, yR, 0]];
            a.poly(sx > 0 ? q1 : q1.slice().reverse(), roof);
            a.poly(sx > 0 ? q2 : q2.slice().reverse(), roof);
          }
        });
        break;
      }
      case "hip": {
        const hx = L0 / 2 + ov, hz = S0 / 2 + ov;
        const r = Math.max(0, hx - hz);
        const yE = this.wallTop - ov * tanP, yR = yE + hz * tanP;
        this.yRidge = yR;
        this.roofTop = yR;
        this.inRoofFrame(() => {
          a.poly([[-hx, yE, hz], [hx, yE, hz], [r, yR, 0], [-r, yR, 0]], roof);
          a.poly([[hx, yE, -hz], [-hx, yE, -hz], [-r, yR, 0], [r, yR, 0]], roof);
          a.poly([[hx, yE, hz], [hx, yE, -hz], [r, yR, 0]], roof);
          a.poly([[-hx, yE, -hz], [-hx, yE, hz], [-r, yR, 0]], roof);
          a.box(-hx, yE - t, -hz, hx, yE, hz, roof, { py: false, ny: false });
          a.poly([[-hx, yE - t, -hz], [hx, yE - t, -hz], [hx, yE - t, hz], [-hx, yE - t, hz]], under);
        });
        break;
      }
      case "flat": {
        const o = ov * 0.6;
        const x0 = this.bx - this.bw / 2 - o, x1 = this.bx + this.bw / 2 + o;
        const z0 = this.bz - this.bd / 2 - o, z1 = this.bz + this.bd / 2 + o;
        const y1 = this.wallTop + t;
        a.box(x0, this.wallTop, z0, x1, y1, z1, roof, { ny: false });
        a.poly([[x0, this.wallTop, z0], [x1, this.wallTop, z0], [x1, this.wallTop, z1], [x0, this.wallTop, z1]], under);
        this.yRidge = y1;
        this.roofTop = y1;
        if (R.hasParapet) {
          const ph = 0.32, pt = 0.12;
          const pp: Paint = { color: scale(this.wall, 0.96) };
          a.box(x0, y1, z1 - pt, x1, y1 + ph, z1, pp, { ny: false });
          a.box(x0, y1, z0, x1, y1 + ph, z0 + pt, pp, { ny: false });
          a.box(x0, y1, z0 + pt, x0 + pt, y1 + ph, z1 - pt, pp, { ny: false, pz: false, nz: false });
          a.box(x1 - pt, y1, z0 + pt, x1, y1 + ph, z1 - pt, pp, { ny: false, pz: false, nz: false });
          this.roofTop = y1 + ph;
        }
        break;
      }
    }
  }

  private windowSize(): { w: number; h: number; spacing: number } {
    const ws = WINDOW_STYLES[this.pack.facade.windowStyle];
    const k = this.pack.facade.windowScale;
    return { w: ws.width * k, h: Math.min(ws.height * k, this.storyH * 0.72), spacing: ws.spacing * k };
  }

  private buildOpenings(): void {
    const a = this.acc, P = this.pack.palette;
    const { w, h, spacing } = this.windowSize();
    const doorW = Math.min(this.tp.doorWidth, this.bw * 0.5);
    const doorH = Math.min(this.storyH * 0.86, this.tp.entrance === "loading" ? 1.35 : 1.15) * Math.max(1, this.tp.heightScale * 0.9);
    const glazed = this.tp.entrance === "glazed";
    const front = this.facades.find((f) => f.front)!;
    // door
    a.rect(front, -doorW / 2, doorW / 2, this.fl, this.fl + Math.min(doorH, this.storyH * 0.9), 0.016, glazed ? { color: P.glass, emissive: 0.7 } : { color: P.door });
    // windows
    const sill = (this.storyH - h) * 0.55;
    this.facades.forEach((f, fi) => {
      if (this.round && (fi === 0 || fi % 2 === 0)) return;
      let n = Math.min(4, Math.floor((f.length - 0.5) / spacing));
      if (n <= 0 && f.length > w + 0.3) n = 1;
      for (let k = 0; k < this.stories; k++) {
        const y0 = this.fl + k * this.storyH + sill;
        for (let i = 0; i < n; i++) {
          const s = (i - (n - 1) / 2) * spacing;
          if (f.front && k === 0 && Math.abs(s) < doorW / 2 + w / 2 + 0.12) continue;
          const lit = this.rng() < 0.78 ? 0.55 + 0.45 * this.rng() : 0.12;
          a.rect(f, s - w / 2, s + w / 2, y0, y0 + h, 0.014, { color: P.glass, emissive: lit });
          this.windows.push({ f, s0: s - w / 2, s1: s + w / 2, y0, y1: y0 + h, story: k });
        }
      }
    });
  }

  private buildAnnex(): void {
    const a = this.acc, R = this.pack.roof;
    const x0 = this.bx + this.bw / 2, x1 = x0 + this.annexW;
    const z1 = this.bz + this.bd * 0.42, z0 = this.bz - this.bd * 0.42;
    const hLow = this.fl + this.storyH * 0.78;
    const hHigh = Math.min(this.wallTop - 0.1, hLow + this.annexW * 0.4);
    const wp: Paint = { color: scale(this.wall, 0.94), eave: false };
    a.poly([[x0, this.fl, z1], [x1, this.fl, z1], [x1, hLow, z1], [x0, hHigh, z1]], wp);
    a.poly([[x1, this.fl, z0], [x0, this.fl, z0], [x0, hHigh, z0], [x1, hLow, z0]], wp);
    a.poly([[x1, this.fl, z1], [x1, this.fl, z0], [x1, hLow, z0], [x1, hLow, z1]], wp);
    const t = Math.max(0.08, R.thickness * 0.7), o = R.overhang * 0.6;
    const x1o = x1 + o, z1o = z1 + o, z0o = z0 - o;
    const slope = (hHigh - hLow) / this.annexW;
    const yh = hHigh + t, yl = hLow + t - o * slope;
    const roof: Paint = { color: this.roofCol };
    const under: Paint = { color: this.roofCol, shade: this.pack.ao.soffitShade };
    a.poly([[x0, yh, z1o], [x1o, yl, z1o], [x1o, yl, z0o], [x0, yh, z0o]], roof);
    a.poly([[x0, yh - t, z0o], [x1o, yl - t, z0o], [x1o, yl - t, z1o], [x0, yh - t, z1o]], under);
    a.poly([[x1o, yl - t, z1o], [x1o, yl - t, z0o], [x1o, yl, z0o], [x1o, yl, z1o]], roof);
    a.poly([[x0, yh - t, z1o], [x1o, yl - t, z1o], [x1o, yl, z1o], [x0, yh, z1o]], roof);
    a.poly([[x1o, yl - t, z0o], [x0, yh - t, z0o], [x0, yh, z0o], [x1o, yl, z0o]], roof);
    // wide work door on the annex front
    const dw = this.annexW * 0.62;
    a.poly([[x0 + (this.annexW - dw) / 2, this.fl, z1 + 0.016], [x0 + (this.annexW + dw) / 2, this.fl, z1 + 0.016], [x0 + (this.annexW + dw) / 2, this.fl + (hLow - this.fl) * 0.8, z1 + 0.016], [x0 + (this.annexW - dw) / 2, this.fl + (hLow - this.fl) * 0.8, z1 + 0.016]], { color: this.pack.palette.door });
  }

  private deckBounds(): { x0: number; x1: number; z0: number; z1: number; y: number } {
    const z0 = this.bz + this.bd / 2 + this.pack.plinth.rimOutset;
    return { x0: this.bx - this.bw / 2 - 0.1, x1: this.bx + this.bw / 2 + 0.1, z0, z1: z0 + this.deckD, y: this.fl - 0.02 };
  }

  private buildDeck(): void {
    const d = this.deckBounds();
    this.acc.box(d.x0, d.y - 0.12, d.z0, d.x1, d.y, d.z1, { color: this.pack.palette.propWood });
  }

  private buildTypeFeatures(): void {
    const a = this.acc, P = this.pack.palette;
    if (this.tp.ridgeTurret && !this.round) {
      if (this.roofStyle === "flat") {
        const x1 = this.bx + this.bw / 2 - 0.4, z0 = this.bz - this.bd / 2 + 0.4;
        const tw = Math.min(1.4, this.bw * 0.3), td = Math.min(1.1, this.bd * 0.3);
        a.box(x1 - tw, this.roofTop - 0.3, z0, x1, this.roofTop + 1.0, z0 + td, { color: scale(this.wall, 0.95) }, { ny: false });
        this.roofTop += 1.0;
      } else {
        const h = Math.min(0.42, Math.min(this.bw, this.bd) * 0.1);
        const yb = this.yRidge - 0.3, yt = this.yRidge + 0.75;
        a.box(this.bx - h, yb, this.bz - h, this.bx + h, yt, this.bz + h, { color: P.timber }, { ny: false, py: false });
        a.pyramid(this.bx, this.bz, h * 1.35, yt, yt + h * 2.6, { color: this.roofCol });
        this.roofTop = Math.max(this.roofTop, yt + h * 2.6);
      }
    }
    if (this.tp.forgeChimney) {
      const cx = this.bx - this.bw / 2 + 0.45, cz = this.bz - this.bd / 2 + 0.45;
      const top = this.roofTop + 0.9;
      a.box(cx - 0.26, this.fl, cz - 0.26, cx + 0.26, top, cz + 0.26, { color: P.chimney }, { ny: false });
      this.roofTop = Math.max(this.roofTop, top);
    }
  }

  // ---------------------------------------------------------------- tier 1
  private buildTier1(): void {
    const a = this.acc, P = this.pack.palette, F = this.pack.facade, R = this.pack.roof;
    const ft = 0.06;
    const trim: Paint = { color: P.trim };
    // window frames / sills / lintels / shutters / mullions
    for (const wdw of this.windows) {
      const { f, s0, s1, y0, y1 } = wdw;
      a.rect(f, s0 - ft, s1 + ft, y1, y1 + ft, 0.022, trim);
      a.rect(f, s0 - ft, s1 + ft, y0 - ft, y0, 0.022, trim);
      a.rect(f, s0 - ft, s0, y0, y1, 0.022, trim);
      a.rect(f, s1, s1 + ft, y0, y1, 0.022, trim);
      if (s1 - s0 > 0.9) a.rect(f, (s0 + s1) / 2 - 0.03, (s0 + s1) / 2 + 0.03, y0, y1, 0.024, trim);
      if (F.windowSills) a.fbox(f, s0 - 0.08, s1 + 0.08, y0 - ft - 0.07, y0 - ft, 0, 0.11, { color: P.plinthRim });
      if (F.hasArchLintels) a.fbox(f, s0 - 0.1, s1 + 0.1, y1 + ft, y1 + ft + 0.12, 0, 0.06, { color: P.plinthRim });
      if (F.hasShutters) {
        const sw = (s1 - s0) * 0.5;
        a.rect(f, s0 - ft - sw, s0 - ft, y0, y1, 0.03, { color: P.shutter });
        a.rect(f, s1 + ft, s1 + ft + sw, y0, y1, 0.03, { color: P.shutter });
      }
    }
    // timber framing (posts + story beams)
    if (F.hasTimberFraming && !this.round) {
      const tb: Paint = { color: P.timber };
      for (const f of this.facades) {
        const hl = f.length / 2;
        for (const s of [-hl, hl - 0.12]) a.rect(f, s, s + 0.12, this.fl, this.wallTop, 0.01, tb);
        for (let k = 1; k < this.stories; k++) {
          const y = this.fl + k * this.storyH;
          a.rect(f, -hl, hl, y - 0.06, y + 0.06, 0.012, tb);
        }
        a.rect(f, -hl, hl, this.wallTop - 0.12, this.wallTop, 0.012, tb);
        if (f.length > 3) for (const s of [-hl * 0.5, hl * 0.5]) a.rect(f, s - 0.05, s + 0.05, this.fl, this.wallTop - 0.12, 0.011, tb);
      }
    } else if (F.hasTimberFraming && this.round) {
      const tb: Paint = { color: P.timber };
      for (const f of this.facades) a.rect(f, -f.length / 2, f.length / 2, this.fl + 0.05, this.fl + 0.17, 0.012, tb);
    }
    if (F.cornerPilasters && !this.round) {
      const x0 = this.bx - this.bw / 2, x1 = this.bx + this.bw / 2, z0 = this.bz - this.bd / 2, z1 = this.bz + this.bd / 2;
      const p: Paint = { color: scale(this.wall, 0.9) };
      for (const [x, z] of [[x0, z0], [x1, z0], [x1, z1], [x0, z1]] as const) a.box(x - 0.1, this.fl, z - 0.1, x + 0.1, this.wallTop, z + 0.1, p, { ny: false, py: false });
    }
    // balconies on upper stories (front + back)
    if (F.hasBalconies && this.stories >= 2 && !this.round) {
      for (const f of this.facades.filter((q) => q.nz !== 0)) {
        const bwid = Math.min(f.length * 0.55, 3.2);
        for (let k = 1; k < this.stories; k++) {
          const y = this.fl + k * this.storyH;
          a.fbox(f, -bwid / 2, bwid / 2, y - 0.1, y, 0, 0.75, { color: P.plinthRim });
          a.rect(f, -bwid / 2, bwid / 2, y, y + 0.5, 0.75, { color: P.glass });
          a.fbox(f, -bwid / 2, bwid / 2, y + 0.5, y + 0.56, 0.71, 0.77, trim, { nz: false, ny: false });
        }
      }
    }
    // roof trims: ridge cap, bargeboards, chimney, dormers, cone knob
    const ov = R.overhang, t = R.thickness, tanP = this.tanP;
    const L0 = this.ridgeAlongX ? this.bw : this.bd, S0 = this.ridgeAlongX ? this.bd : this.bw;
    if (this.roofStyle === "gable" || this.roofStyle === "hip") {
      const yR = this.yRidge;
      const hx = this.roofStyle === "gable" ? L0 / 2 + ov * 0.8 : Math.max(0.2, L0 / 2 - S0 / 2);
      this.inRoofFrame(() => {
        a.box(-hx, yR - R.ridgeHeight * 0.4, -R.ridgeHeight * 0.8, hx, yR + R.ridgeHeight * 0.6, R.ridgeHeight * 0.8, { color: scale(this.roofCol, 0.82) }, { ny: false });
        if (this.roofStyle === "gable" && R.hasBargeboards) {
          const hz = S0 / 2 + ov, yE = this.wallTop - ov * tanP;
          const horn = R.bargeboardHorns;
          const bb: Paint = { color: P.bargeboard };
          for (const sx of [1, -1]) {
            const x = sx * (hx + 0.035);
            for (const sz of [1, -1]) {
              const dz = -sz * hz, dy = yR - yE;
              const l = Math.hypot(dz, dy);
              const e: V3 = [x, yR + (dy / l) * horn, (dz / l) * horn];
              a.beam([x, yE, sz * hz], e, [0, 1, 0], 0.035, 0.07, bb);
            }
          }
        }
        if (R.hasChimney) {
          const cx = (this.rng() < 0.5 ? -1 : 1) * L0 * 0.26, cz = -S0 * 0.2;
          const top = yR + 0.5;
          a.box(cx - 0.2, this.wallTop - 0.3, cz - 0.2, cx + 0.2, top, cz + 0.2, { color: P.chimney }, { ny: false });
          a.box(cx - 0.25, top, cz - 0.25, cx + 0.25, top + 0.1, cz + 0.25, { color: P.plinthRim }, {});
          this.roofTop = Math.max(this.roofTop, top + 0.1);
        }
        if (R.hasDormers && this.ridgeAlongX && this.roofStyle === "gable") {
          const dw = 0.8;
          const xs = this.bw > 5 ? [-this.bw * 0.24, this.bw * 0.24] : [0];
          const zf = S0 / 2 - 0.25;
          const yb = yR - zf * tanP - 0.05, yt = yb + 0.82;
          const zb = Math.max(0, (yR - yt) / tanP);
          const P2: Paint = { color: this.wall };
          for (const xc of xs) {
            a.box(xc - dw / 2, yb, zb, xc + dw / 2, yt, zf, P2, { ny: false, py: false, nz: false });
            a.gablePrism(xc - dw / 2 - 0.08, xc + dw / 2 + 0.08, zb, zf + 0.12, yt, yt + dw * 0.5, { color: this.roofCol }, P2);
            const gl = this.rng() < 0.75 ? 0.6 + 0.4 * this.rng() : 0.12;
            a.poly([[xc - 0.22, yb + 0.15, zf + 0.014], [xc + 0.22, yb + 0.15, zf + 0.014], [xc + 0.22, yt - 0.12, zf + 0.014], [xc - 0.22, yt - 0.12, zf + 0.014]], { color: P.glass, emissive: gl });
          }
        }
      });
      void t;
    } else if (this.roofStyle === "conical") {
      a.prism(this.bx, this.bz, 0.16, this.yRidge - 0.15, this.yRidge + R.ridgeHeight * 2, 6, { color: scale(this.roofCol, 0.8) });
    } else if (this.roofStyle === "flat" && R.hasParapet) {
      const o = ov * 0.6;
      const x0 = this.bx - this.bw / 2 - o, x1 = this.bx + this.bw / 2 + o, z0 = this.bz - this.bd / 2 - o, z1 = this.bz + this.bd / 2 + o;
      const y = this.wallTop + t + 0.32;
      const cp: Paint = { color: P.plinthRim };
      a.box(x0 - 0.03, y, z1 - 0.15, x1 + 0.03, y + 0.05, z1 + 0.03, cp, { ny: false });
      a.box(x0 - 0.03, y, z0 - 0.03, x1 + 0.03, y + 0.05, z0 + 0.15, cp, { ny: false });
    }
    // forge chimney cap
    if (this.tp.forgeChimney) {
      const cx = this.bx - this.bw / 2 + 0.45, cz = this.bz - this.bd / 2 + 0.45;
      a.box(cx - 0.32, this.roofTop - 0.12, cz - 0.32, cx + 0.32, this.roofTop, cz + 0.32, { color: P.plinthRim });
    }
    // entrance
    this.buildEntrance();
    // stairs (or deck piles for dockhouses)
    if (this.deckD > 0) {
      const d = this.deckBounds();
      const pile: Paint = { color: scale(P.propWood, 0.85) };
      const yb = -this.plinthDepth - 0.6;
      for (const x of [d.x0 + 0.1, (d.x0 + d.x1) / 2, d.x1 - 0.1]) a.box(x - 0.09, yb, d.z1 - 0.2, x + 0.09, d.y - 0.12, d.z1 - 0.02, pile, { py: false, ny: false });
    } else {
      this.buildStairs();
    }
  }

  private buildEntrance(): void {
    const a = this.acc, P = this.pack.palette;
    const front = this.facades.find((f) => f.front)!;
    const doorW = Math.min(this.tp.doorWidth, this.bw * 0.5);
    const top = this.fl + Math.min(this.storyH * 0.9, 1.3 * Math.max(1, this.tp.heightScale * 0.9));
    const ro = this.pack.plinth.rimOutset;
    switch (this.tp.entrance) {
      case "porch": {
        const w = doorW + 0.5, dpt = 0.9;
        a.fbox(front, -w / 2, w / 2, top + 0.12, top + 0.22, 0, dpt, { color: this.roofCol });
        for (const s of [-w / 2 + 0.08, w / 2 - 0.08]) a.fbox(front, s - 0.06, s + 0.06, this.fl, top + 0.12, dpt - 0.14, dpt - 0.02, { color: P.timber }, { py: false, ny: false });
        break;
      }
      case "portico": {
        const w = Math.min(this.bw * 0.6, doorW + 1.6), dpt = 1.0 + ro;
        const colTop = top + 0.25;
        const cols = w > 2.4 ? 4 : 2;
        for (let i = 0; i < cols; i++) {
          const s = -w / 2 + 0.12 + (i * (w - 0.24)) / (cols - 1);
          a.fbox(front, s - 0.08, s + 0.08, this.fl, colTop, dpt - 0.2, dpt - 0.04, { color: P.trim }, { py: false, ny: false });
        }
        a.fbox(front, -w / 2, w / 2, colTop, colTop + 0.16, 0, dpt, { color: P.plinthRim });
        // pediment (ridge along the facade normal)
        const c0 = a.fp(front, -w / 2, 0, 0), c1 = a.fp(front, w / 2, 0, dpt);
        const saved = a.transform;
        const f = front;
        a.transform = (p) => [f.cx + f.ux * p[0] + f.nx * p[2], p[1], f.cz + f.uz * p[0] + f.nz * p[2]];
        a.gablePrism(-w / 2, w / 2, 0, dpt, colTop + 0.16, colTop + 0.16 + (w / 2) * 0.45, { color: this.roofCol }, { color: P.trim });
        a.transform = saved;
        void c0; void c1;
        break;
      }
      case "loading": {
        a.fbox(front, -doorW / 2 - 0.12, doorW / 2 + 0.12, top - 0.02, top + 0.12, 0, 0.1, { color: P.timber });
        break;
      }
      case "glazed": {
        a.fbox(front, -doorW / 2 - 0.4, doorW / 2 + 0.4, top, top + 0.1, 0, 1.0, { color: P.plinthRim });
        break;
      }
      case "simple":
        a.fbox(front, -doorW / 2 - 0.08, doorW / 2 + 0.08, top - 0.02, top + 0.08, 0, 0.08, { color: P.trim });
        break;
    }
  }

  private buildStairs(): void {
    const a = this.acc, pl = this.pack.plinth;
    const front = this.facades.find((f) => f.front)!;
    const sw = Math.min(this.tp.doorWidth, this.bw * 0.5) + 0.3;
    const n = Math.max(1, pl.stairSteps);
    const rise = Math.max(0.12, this.fl / n);
    const drop = Math.max(0, this.spec.groundY - this.spec.minCornerY);
    const extra = Math.min(4, Math.ceil(drop / Math.max(0.3, pl.stepRise * 2)));
    const tread = 0.3;
    const paint: Paint = { color: pl.stairColor };
    let d0 = pl.rimOutset;
    const total = n + extra;
    for (let i = 0; i < total; i++) {
      const top = this.fl - (i + 1) * rise + rise * 0.5;
      const d1 = d0 + tread;
      a.fbox(front, -sw / 2, sw / 2, -this.plinthDepth, top, d0, d1, paint, { nz: false, ny: false });
      d0 = d1;
    }
  }

  // ---------------------------------------------------------------- tier 2
  private buildProps(): void {
    const a = this.acc, P = this.pack.palette, pr = this.pack.props;
    const wood: Paint = { color: P.propWood };
    const front = this.facades.find((f) => f.front)!;
    const zFront = this.bz + this.bd / 2 + this.pack.plinth.rimOutset;
    const xL = this.bx - this.bw / 2, xR = this.bx + this.bw / 2;
    if (pr.hasFence) {
      const ins = 0.12;
      const fx = this.fw / 2 - ins, fz = this.fd / 2 - ins;
      const lines: Array<readonly [V3, V3]> = [
        [[-fx, 0, -fz], [fx, 0, -fz]],
        [[fx, 0, -fz], [fx, 0, Math.min(fz, zFront)]],
        [[-fx, 0, Math.min(fz, zFront)], [-fx, 0, -fz]],
      ];
      for (const [p, q] of lines) {
        const len = Math.hypot(q[0] - p[0], q[2] - p[2]);
        const n = Math.max(1, Math.round(len / 1.2));
        for (let i = 0; i <= n; i++) {
          const t = i / n;
          const x = p[0] + (q[0] - p[0]) * t, z = p[2] + (q[2] - p[2]) * t;
          a.box(x - 0.05, -this.plinthDepth, z - 0.05, x + 0.05, 0.72, z + 0.05, wood, { ny: false });
        }
        for (const y of [0.32, 0.6]) a.beam([p[0], y, p[2]], [q[0], y, q[2]], [0, 1, 0], 0.025, 0.04, wood);
      }
    }
    if (pr.hasCrates) {
      const cx = xR - 0.35, cz = zFront + 0.32;
      a.box(cx - 0.22, -0.3, cz - 0.22, cx + 0.22, 0.44, cz + 0.22, wood, { ny: false });
      a.box(cx - 0.5, -0.3, cz - 0.15, cx - 0.22, 0.28, cz + 0.15, { color: scale(P.propWood, 1.1) }, { ny: false });
      a.box(cx - 0.15, 0.44, cz - 0.15, cx + 0.15, 0.72, cz + 0.15, { color: scale(P.propWood, 0.92) }, { ny: false });
    }
    if (pr.hasBarrels) {
      for (const [dx, dz] of [[0.3, 0.3], [0.72, 0.36]] as const) a.prism(xL + dx, zFront + dz, 0.2, -0.3, 0.55, 6, { color: scale(P.propWood, 0.95) });
    }
    if (pr.hasFirepit) {
      const cx = this.bx - this.bw * 0.22, cz = Math.min(this.fd / 2 - 0.5, zFront + 0.9);
      const st: Paint = { color: P.propStone };
      for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const x = cx + Math.sin(ang) * 0.36, z = cz + Math.cos(ang) * 0.36;
        a.box(x - 0.09, -0.2, z - 0.09, x + 0.09, 0.14, z + 0.09, st, { ny: false });
      }
      a.beam([cx - 0.3, 0.1, cz - 0.1], [cx + 0.3, 0.1, cz + 0.1], [0, 1, 0], 0.05, 0.05, wood);
      a.beam([cx - 0.1, 0.16, cz + 0.3], [cx + 0.1, 0.16, cz - 0.3], [0, 1, 0], 0.05, 0.05, wood);
      a.poly(Array.from({ length: 6 }, (_, i) => {
        const ang = -Math.PI / 6 + (i * Math.PI * 2) / 6;
        return [cx + Math.sin(ang) * 0.24, 0.05, cz + Math.cos(ang) * 0.24] as V3;
      }), { color: P.propAccent, emissive: 0.9 });
    }
    if (pr.hasPlanters) {
      const ground = this.windows.filter((w) => w.f.front && w.story === 0).slice(0, 2);
      const targets = ground.length > 0 ? ground : this.windows.filter((w) => w.f.front).slice(0, 2);
      for (const w of targets) {
        const y1 = w.y0 - 0.14;
        a.fbox(w.f, w.s0 - 0.04, w.s1 + 0.04, y1 - 0.22, y1, 0, 0.24, wood);
        a.fbox(w.f, w.s0, w.s1, y1, y1 + 0.12, 0.03, 0.21, { color: P.propGreen }, { nz: false, ny: false });
        a.fbox(w.f, (w.s0 + w.s1) / 2 - 0.12, (w.s0 + w.s1) / 2 + 0.12, y1 + 0.12, y1 + 0.2, 0.06, 0.18, { color: P.propAccent }, { nz: false, ny: false });
      }
      if (targets.length === 0) {
        a.fbox(front, front.length / 2 - 0.5, front.length / 2 - 0.1, -0.2, 0.35, this.pack.plinth.rimOutset, this.pack.plinth.rimOutset + 0.4, wood);
      }
    }
    if (pr.hasSolarPanels) {
      const sp: Paint = { color: P.solar };
      if (this.roofStyle === "flat") {
        const y = this.wallTop + this.pack.roof.thickness;
        const tilt = (25 * Math.PI) / 180;
        const v: V3 = [0, Math.cos(tilt), Math.sin(tilt)];
        const w = cross([1, 0, 0], v);
        const n = Math.min(3, Math.max(1, Math.floor(this.bw / 1.6)));
        for (let i = 0; i < n; i++) {
          const x = this.bx + (i - (n - 1) / 2) * 1.3;
          a.obox([x, y + 0.35, this.bz + 0.2], [1, 0, 0], v, w, 0.55, 0.03, 0.42, sp);
        }
      } else if (this.roofStyle === "gable" || this.roofStyle === "hip") {
        const S0 = this.ridgeAlongX ? this.bd : this.bw;
        const ang = Math.atan(this.tanP);
        const v: V3 = [0, Math.cos(ang), Math.sin(ang)];
        const w = cross([1, 0, 0], v);
        const z = S0 / 4;
        this.inRoofFrame(() => {
          for (const x of [-0.6, 0.6]) a.obox([x, this.yRidge - z * this.tanP + 0.06, z], [1, 0, 0], v, w, 0.5, 0.03, 0.4, sp);
        });
      }
    }
    if (pr.hasWoodpile) {
      const side = this.facades.reduce((b, f) => (f.nx < b.nx ? f : b), this.facades[0]!);
      a.fbox(side, -Math.min(0.8, side.length * 0.4), Math.min(0.4, side.length * 0.3), -0.2, 0.7, this.pack.plinth.rimOutset, this.pack.plinth.rimOutset + 0.38, wood);
      a.fbox(side, -Math.min(0.8, side.length * 0.4) - 0.05, Math.min(0.4, side.length * 0.3) + 0.05, 0.7, 0.8, this.pack.plinth.rimOutset - 0.02, this.pack.plinth.rimOutset + 0.44, { color: this.roofCol });
    }
    if (this.deckD > 0) {
      const d = this.deckBounds();
      for (const x of [d.x0 + 0.25, d.x1 - 0.25]) a.prism(x, d.z1 - 0.18, 0.09, d.y, d.y + 0.3, 6, { color: P.propMetal });
    }
  }
}

function assertFinite(name: string, v: number): void {
  if (!Number.isFinite(v)) throw new RangeError("buildHouseGeometry: " + name + " must be finite");
}

/**
 * Build one procedural house. Returns a closed-shell, CCW-wound indexed
 * BufferGeometry (local origin at the footprint centre, y = 0 = groundY) with a
 * slope plinth reaching below (minCornerY - groundY - PLINTH_MARGIN).
 */
export function buildHouseGeometry(spec: HouseSpec, stylePacks: Readonly<Record<string, EraStylePack>> = DEFAULT_STYLE_PACKS): BuiltHouseGeometry {
  for (const k of ["footprintWidth", "footprintDepth", "groundY", "minCornerY", "seed"] as const) assertFinite(k, spec[k]);
  if (spec.footprintWidth < 1 || spec.footprintDepth < 1) throw new RangeError("buildHouseGeometry: footprint must be at least 1 x 1");
  if (!(spec.doorSide in DOOR_SIDE_ROTATION)) throw new RangeError("buildHouseGeometry: invalid doorSide " + String(spec.doorSide));
  const base = spec.stylePack ?? stylePacks[spec.era];
  if (!base) throw new Error("buildHouseGeometry: no style pack for era '" + spec.era + "'");
  if (!base.buildingTypes[spec.buildingType]) throw new Error("buildHouseGeometry: unknown buildingType '" + spec.buildingType + "'");
  const pack = applyCultureModifier(base, spec.culture);
  return new HouseAssembler(spec, pack).build();
}

/** Triangle count of an indexed or non-indexed geometry. */
export function triangleCount(g: THREE.BufferGeometry): number {
  return g.index ? g.index.count / 3 : (g.getAttribute("position")?.count ?? 0) / 3;
}
