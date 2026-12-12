/**
 * Small 2D spline / sampling helpers for road and bridge meshes (no allocations in hot loops beyond arrays).
 */
export interface Vec2 {
  readonly x: number;
  readonly z: number;
}

function dist(a: Vec2, b: Vec2): number {
  return Math.hypot(b.x - a.x, b.z - a.z);
}

/** Centripetal Catmull-Rom point between p1 and p2 (Barry-Goldman). */
export function catmullRomPoint(p0: Vec2, p1: Vec2, p2: Vec2, p3: Vec2, t: number): Vec2 {
  const t0 = 0;
  const t1 = t0 + Math.max(1e-4, Math.sqrt(dist(p0, p1)));
  const t2 = t1 + Math.max(1e-4, Math.sqrt(dist(p1, p2)));
  const t3 = t2 + Math.max(1e-4, Math.sqrt(dist(p2, p3)));
  const tt = t1 + (t2 - t1) * t;
  const l = (a: Vec2, b: Vec2, ta: number, tb: number): Vec2 => {
    const w = (tt - ta) / (tb - ta);
    return { x: a.x + (b.x - a.x) * w, z: a.z + (b.z - a.z) * w };
  };
  const a1 = l(p0, p1, t0, t1);
  const a2 = l(p1, p2, t1, t2);
  const a3 = l(p2, p3, t2, t3);
  const b1 = l(a1, a2, t0, t2);
  const b2 = l(a2, a3, t1, t3);
  return l(b1, b2, t1, t2);
}

/** Dense polyline through points (with optional phantom neighbours for tangent continuity). */
export function densePolyline(points: readonly Vec2[], phantomStart: Vec2 | null, phantomEnd: Vec2 | null, maxSeg = 0.2): Vec2[] {
  const n = points.length;
  if (n < 2) return points.slice();
  const p = (i: number): Vec2 => points[Math.min(n - 1, Math.max(0, i))]!;
  const out: Vec2[] = [p(0)];
  for (let i = 0; i < n - 1; i++) {
    const a = p(i);
    const b = p(i + 1);
    const prev = i === 0 ? (phantomStart ?? { x: 2 * a.x - b.x, z: 2 * a.z - b.z }) : p(i - 1);
    const next = i === n - 2 ? (phantomEnd ?? { x: 2 * b.x - a.x, z: 2 * b.z - a.z }) : p(i + 2);
    const segs = Math.max(4, Math.ceil(dist(a, b) / maxSeg));
    for (let k = 1; k <= segs; k++) out.push(k === segs ? b : catmullRomPoint(prev, a, b, next, k / segs));
  }
  return out;
}

/** Arc-length parameterised polyline. */
export class ArcPolyline {
  readonly pts: readonly Vec2[];
  readonly cum: Float64Array;
  readonly length: number;
  constructor(pts: readonly Vec2[]) {
    const clean: Vec2[] = [];
    for (const q of pts) {
      if (!Number.isFinite(q.x) || !Number.isFinite(q.z)) continue;
      const last = clean[clean.length - 1];
      if (!last || dist(last, q) > 1e-6) clean.push(q);
    }
    if (clean.length === 1) clean.push({ x: clean[0]!.x + 1e-3, z: clean[0]!.z });
    this.pts = clean;
    this.cum = new Float64Array(clean.length);
    for (let i = 1; i < clean.length; i++) this.cum[i] = this.cum[i - 1]! + dist(clean[i - 1]!, clean[i]!);
    this.length = this.cum[clean.length - 1] ?? 0;
  }
  /** Position at arc length d (clamped). */
  pointAt(d: number): Vec2 {
    const n = this.pts.length;
    if (n === 0) return { x: 0, z: 0 };
    const dd = Math.min(this.length, Math.max(0, d));
    let lo = 0;
    let hi = n - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (this.cum[mid]! <= dd) lo = mid;
      else hi = mid;
    }
    const a = this.pts[lo]!;
    const b = this.pts[hi]!;
    const span = this.cum[hi]! - this.cum[lo]!;
    const w = span > 1e-9 ? (dd - this.cum[lo]!) / span : 0;
    return { x: a.x + (b.x - a.x) * w, z: a.z + (b.z - a.z) * w };
  }
  /** Smoothed unit tangent (direction of increasing d) at arc length d. */
  tangentAt(d: number, h = 0.3): Vec2 {
    let a = this.pointAt(d - h);
    let b = this.pointAt(d + h);
    let l = dist(a, b);
    if (l < 1e-6) {
      a = this.pts[0] ?? { x: 0, z: 0 };
      b = this.pts[this.pts.length - 1] ?? { x: 1, z: 0 };
      l = dist(a, b);
      if (l < 1e-9) return { x: 1, z: 0 };
    }
    return { x: (b.x - a.x) / l, z: (b.z - a.z) / l };
  }
}

/** Robust height sample (non-finite -> 0). */
export function safeHeight(h: (x: number, z: number) => number, x: number, z: number): number {
  const y = h(x, z);
  return Number.isFinite(y) ? y : 0;
}
