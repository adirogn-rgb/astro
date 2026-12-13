/**
 * Startup-baked stylized world map (pure CPU, deterministic, Node + browser).
 *   R: signed elevation (0..0.5 ocean depth, 0.5 coast, 0.5..1 lowlands → mountains)
 *   G: moisture (0 desert .. 1 rainforest)
 *   B: settlement / city-light glow
 *   A: tileable spherical fBm detail / cloud seed
 * Row 0 = south pole, u = (lon + 180) / 360 (matches SphereGeometry + latLonToVec3).
 */
import * as THREE from "three";

type LL = readonly [lon: number, lat: number];

export interface ContinentMapOptions {
  width?: number;
  height?: number;
  seed?: number;
}

export interface ContinentSample {
  /** 0..1, < 0.5 = ocean. */
  elevation: number;
  moisture: number;
  city: number;
  detail: number;
  isLand: boolean;
}

export interface ContinentMap {
  readonly texture: THREE.DataTexture;
  readonly width: number;
  readonly height: number;
  readonly data: Uint8Array;
  sample(latDeg: number, lonDeg: number): ContinentSample;
  dispose(): void;
}

// ---------------------------------------------------------------------------
// Deterministic noise (integer hash, no Math.random)
// ---------------------------------------------------------------------------

function hash3(x: number, y: number, z: number, seed: number): number {
  let h = Math.imul(x | 0, 0x27d4eb2d) ^ Math.imul(y | 0, 0x165667b1) ^ Math.imul(z | 0, 0x9e3779b1) ^ Math.imul(seed | 0, 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d);
  h = Math.imul(h ^ (h >>> 12), 0x297a2d39);
  h ^= h >>> 15;
  return (h >>> 0) / 4294967296;
}

function valueNoise3(x: number, y: number, z: number, seed: number): number {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = x - xi, yf = y - yi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf);
  const a = hash3(xi, yi, zi, seed), b = hash3(xi + 1, yi, zi, seed);
  const c = hash3(xi, yi + 1, zi, seed), d = hash3(xi + 1, yi + 1, zi, seed);
  const e = hash3(xi, yi, zi + 1, seed), f = hash3(xi + 1, yi, zi + 1, seed);
  const g = hash3(xi, yi + 1, zi + 1, seed), h = hash3(xi + 1, yi + 1, zi + 1, seed);
  const x1 = a + (b - a) * u, x2 = c + (d - c) * u, x3 = e + (f - e) * u, x4 = g + (h - g) * u;
  const y1 = x1 + (x2 - x1) * v, y2 = x3 + (x4 - x3) * v;
  return y1 + (y2 - y1) * w;
}

/** Spherical fBm, 0..1, seamless in longitude by construction. */
export function sphereFbm(x: number, y: number, z: number, octaves: number, seed: number): number {
  let sum = 0, amp = 0.5, norm = 0, f = 1;
  for (let o = 0; o < octaves; o++) {
    sum += amp * valueNoise3(x * f + o * 17.31, y * f - o * 9.17, z * f + o * 5.73, seed + o * 101);
    norm += amp;
    amp *= 0.5;
    f *= 2.03;
  }
  return sum / norm;
}

// ---------------------------------------------------------------------------
// Shapes (lon/lat degrees). Signed distance in degrees, + inside.
// ---------------------------------------------------------------------------

interface Shape {
  sd(lon: number, lat: number, cosLat: number): number;
  minLon: number; maxLon: number; minLat: number; maxLat: number;
}

function segDist(px: number, py: number, ax: number, ay: number, bx: number, by: number): number {
  const dx = bx - ax, dy = by - ay;
  const l2 = dx * dx + dy * dy;
  let t = l2 > 0 ? ((px - ax) * dx + (py - ay) * dy) / l2 : 0;
  t = t < 0 ? 0 : t > 1 ? 1 : t;
  const ex = px - (ax + dx * t), ey = py - (ay + dy * t);
  return Math.sqrt(ex * ex + ey * ey);
}

function poly(pts: readonly LL[]): Shape {
  let minLon = 999, maxLon = -999, minLat = 999, maxLat = -999;
  for (const [x, y] of pts) { minLon = Math.min(minLon, x); maxLon = Math.max(maxLon, x); minLat = Math.min(minLat, y); maxLat = Math.max(maxLat, y); }
  const n = pts.length;
  const xs = new Float64Array(n), ys = new Float64Array(n);
  pts.forEach(([x, y], i) => { xs[i] = x; ys[i] = y; });
  return {
    minLon, maxLon, minLat, maxLat,
    sd(lon, lat, c) {
      let inside = false;
      let best = 1e9;
      for (let i = 0, j = n - 1; i < n; j = i++) {
        const xi = xs[i]!, yi = ys[i]!, xj = xs[j]!, yj = ys[j]!;
        if ((yi > lat) !== (yj > lat) && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
        const d = segDist(lon * c, lat, xi * c, yi, xj * c, yj);
        if (d < best) best = d;
      }
      return inside ? best : -best;
    },
  };
}

function chain(pts: readonly LL[], r: number): Shape {
  let minLon = 999, maxLon = -999, minLat = 999, maxLat = -999;
  for (const [x, y] of pts) { minLon = Math.min(minLon, x - r * 3); maxLon = Math.max(maxLon, x + r * 3); minLat = Math.min(minLat, y - r); maxLat = Math.max(maxLat, y + r); }
  return {
    minLon, maxLon, minLat, maxLat,
    sd(lon, lat, c) {
      let best = 1e9;
      for (let i = 0; i + 1 < pts.length; i++) {
        const a = pts[i]!, b = pts[i + 1]!;
        best = Math.min(best, segDist(lon * c, lat, a[0] * c, a[1], b[0] * c, b[1]));
      }
      if (pts.length === 1) { const a = pts[0]!; best = Math.hypot((lon - a[0]) * c, lat - a[1]); }
      return r - best;
    },
  };
}

function ellipse(lon0: number, lat0: number, rx: number, ry: number): Shape {
  return {
    minLon: lon0 - rx * 3, maxLon: lon0 + rx * 3, minLat: lat0 - ry, maxLat: lat0 + ry,
    sd(lon, lat, c) {
      const c0 = Math.max(Math.cos((lat0 * Math.PI) / 180), 0.2);
      const dx = ((lon - lon0) * c) / (rx * c0), dy = (lat - lat0) / ry;
      return (1 - Math.sqrt(dx * dx + dy * dy)) * Math.min(rx * c0, ry);
    },
  };
}

// --- Continents (stylized, hand-placed) -------------------------------------

const NORTH_AMERICA = poly([
  [-168, 66], [-162, 70], [-156, 71.3], [-140, 69.6], [-128, 70], [-115, 68.5], [-95, 72], [-85, 69.5], [-80, 63], [-94, 61], [-92, 57],
  [-82, 55.2], [-79.5, 51.5], [-77, 60], [-70, 59], [-64, 60.5], [-61, 56], [-56, 52], [-60, 47], [-66, 45], [-70, 43.5], [-70, 41.7],
  [-74, 40.5], [-76, 37], [-75.5, 35], [-81, 31.5], [-80, 27], [-80.5, 25.2], [-82, 26.5], [-83, 29.8], [-89, 30.2], [-94, 29.6],
  [-97.4, 27.5], [-97.8, 22], [-96, 19], [-91, 18.5], [-90.4, 21], [-87, 21.5], [-88, 16], [-84, 15.5], [-83.5, 11], [-79.5, 9.2],
  [-77.5, 8.5], [-80, 7.4], [-82, 8.3], [-86, 11.5], [-88, 13.3], [-92, 14.5], [-96, 15.7], [-105, 19.6], [-106, 23], [-109.5, 26],
  [-112.5, 29.5], [-114.7, 31.5], [-112, 27], [-110, 23], [-112, 24.5], [-114.5, 28], [-117, 32.5], [-120.6, 34.5], [-122.5, 37.8],
  [-124.2, 41], [-124, 46.2], [-124.7, 48.4], [-127, 50.5], [-130.5, 54.5], [-135, 58], [-140, 59.8], [-147, 60.8], [-152, 59],
  [-158, 57], [-164, 55], [-158, 58.5], [-162, 60], [-165, 62.5], [-164.5, 64.5],
]);
const GREENLAND = poly([[-73, 78], [-60, 82], [-35, 83.5], [-20, 82], [-18, 77], [-22, 70], [-32, 68], [-40, 65], [-43, 60], [-49, 61.5], [-53, 66], [-55, 70.5], [-58, 75.5], [-66, 77]]);
const ICELAND = poly([[-24, 65.5], [-22, 66.4], [-16, 66.5], [-13.6, 65.2], [-15, 64.3], [-18.7, 63.4], [-22.5, 63.8]]);
const SOUTH_AMERICA = poly([
  [-77.5, 8.5], [-75, 11], [-71.5, 12.4], [-64, 10.7], [-61, 10.5], [-57, 6], [-52, 5], [-50, 1], [-48, -1], [-44, -2.5], [-38, -4],
  [-35, -7], [-35, -9], [-38.8, -13], [-39, -17.5], [-41, -22], [-44, -23], [-48.5, -26], [-48.7, -28.5], [-52, -32], [-54, -34.7],
  [-57.5, -35], [-57, -38], [-62, -39], [-65, -42], [-63.5, -43], [-67.5, -46], [-66, -48], [-69, -51], [-68.5, -53], [-65.5, -55],
  [-70, -55.3], [-74, -52.5], [-75.5, -48], [-74, -44], [-73.5, -39], [-71.5, -32], [-71.4, -27], [-70.3, -18.5], [-75.5, -15],
  [-77, -12], [-79.5, -7.5], [-81.2, -4.5], [-80, -1], [-80, 1], [-78.8, 2], [-77.5, 4], [-77.2, 7],
]);
const AFRICA = poly([
  [-17, 21], [-16.8, 24], [-13, 27.6], [-9.7, 30], [-9.5, 32.5], [-6, 35.8], [-2, 35.1], [3, 36.8], [10, 37.2], [11, 35.2], [10.2, 33.5],
  [15, 32.3], [20, 30.5], [20, 32.5], [25, 31.7], [29, 30.9], [32, 31.2], [34.3, 31.2], [34.9, 29.5], [32.6, 29.9], [34, 26.5],
  [37.2, 21], [38.5, 18], [43, 12.6], [44.5, 10.5], [51.2, 11.8], [51, 10.4], [48, 4.5], [43, -1], [40, -3], [39.2, -8], [40.5, -11],
  [40.6, -15.5], [37, -17.5], [35.5, -21.5], [35.5, -24], [32.8, -26], [32.5, -28.8], [30, -31.5], [27, -33.7], [22, -34.1],
  [18.5, -34.3], [18, -32], [16.5, -28.6], [15, -26.5], [14.4, -22.5], [11.8, -17.2], [13.5, -12], [13.2, -8.8], [12, -5.5], [9, -1],
  [9.7, 3.8], [8.5, 4.5], [6, 4.3], [4, 6.4], [1, 6], [-2, 4.8], [-4.5, 5.2], [-7.5, 4.4], [-11.5, 6.9], [-13.5, 9.5], [-15, 11],
  [-16.7, 12.5], [-17.4, 14.7], [-16.2, 19.5],
]);
const MADAGASCAR = poly([[49.3, -12], [50.5, -15.5], [49.5, -17], [47.1, -24.9], [45.2, -25.5], [43.7, -23], [44, -20], [44.4, -16.3], [47, -15]]);
const EURASIA = poly([
  // Iberia → Mediterranean north coast → Anatolia → Levant
  [-9.3, 43.2], [-8.9, 38.7], [-8.8, 37], [-6, 36.2], [-5.6, 36], [-2, 36.7], [0, 38.6], [0, 39.8], [3.2, 41.9], [3.2, 43.3], [6, 43.1],
  [8.7, 44.4], [10.5, 43.2], [12.3, 41.7], [15.6, 40.1], [15.7, 38], [16.1, 38], [17.1, 39], [16.5, 40.5], [18.5, 40.2], [16, 41.5],
  [14, 42.6], [12.4, 44.4], [12.3, 45.4], [13.7, 45.6], [15.3, 44.3], [17.5, 43], [19.4, 41.8], [19.3, 40.4], [21, 38.3], [22.4, 36.5],
  [23, 38.2], [24, 38.2], [22.9, 40.5], [24, 40.8], [26, 40.8], [26.5, 40.2], [26.2, 39], [27.3, 37], [28.5, 36.6], [30.6, 36.7],
  [32.5, 36.1], [36, 36.8], [35.9, 35], [35, 33], [34.5, 31.5],
  // Arabia → Persian Gulf → India → SE Asia → China → Korea → Russian Far East
  [34.9, 29.5], [35, 28], [36.6, 25.8], [39, 21.7], [42.7, 16.5], [43.4, 12.7], [45, 12.8], [49, 14.1], [52.2, 15.6], [55, 17.5],
  [57.8, 19], [59.8, 22.5], [58.6, 23.7], [56.4, 24.9], [56, 26.2], [54, 24.2], [51.6, 24.3], [51.3, 26.1], [50, 26.8], [48.4, 28.6],
  [47.7, 30.1], [48.7, 30.4], [50.2, 30], [51.4, 27.9], [54.7, 26.5], [57.3, 25.8], [61.6, 25.2], [66.6, 25.4], [67.5, 24], [68.7, 23.3],
  [70, 22.5], [72.6, 21.4], [72.9, 19], [73.5, 16], [74.7, 12.8], [76.3, 9.5], [77.5, 8.1], [78.2, 8.9], [79.9, 10.3], [80.3, 13.4],
  [80.2, 15.8], [82.3, 17], [84.9, 19.3], [86.9, 21.3], [88.9, 21.6], [90.6, 22.5], [92.3, 21], [94.3, 18.2], [94.5, 16], [97.6, 16.6],
  [98.3, 13.4], [98.6, 8.4], [100.3, 6], [101.3, 2.9], [103.4, 1.3], [104.2, 1.5], [103.4, 4.6], [102.3, 6.2], [100.5, 7.4], [99.2, 10],
  [100.1, 13.4], [102.6, 12.2], [105, 8.7], [106.7, 10.4], [109.3, 11.6], [108.7, 15.5], [106.5, 18.3], [106.7, 20.7], [108.5, 21.6],
  [110.4, 20.4], [113.6, 22.3], [117, 23.3], [119.4, 25.4], [121.6, 28.2], [121.9, 31], [120.7, 32.5], [119.2, 34.5], [120.4, 36.1],
  [122.5, 37.3], [121.1, 37.8], [118.9, 37.4], [118, 38.9], [121.4, 39.6], [121.6, 40.9], [124.4, 39.9], [126.1, 37.7], [126.6, 34.5],
  [129.3, 35.3], [129.4, 37], [128.4, 38.6], [129.7, 41], [131.3, 42.6], [135.5, 43.8], [138.6, 47], [140.5, 50.5], [140.4, 53],
  [137.2, 54], [135.2, 54.7], [141.3, 58.7], [145, 59.3], [148.5, 59.3], [152, 59], [155, 59.5], [156, 57.5], [156.5, 51.2],
  [158.5, 52.8], [160, 54], [162.5, 56.2], [162, 58], [164, 60], [170, 60], [177, 62.5], [179.9, 65],
  // Arctic coast westwards
  [179.9, 68.9], [175, 69.8], [170, 70.1], [161, 69.6], [152, 70.9], [143, 72.7], [140, 72.5], [130, 71], [128, 72.8], [118, 73.6],
  [113, 73.8], [110, 76.7], [105, 77.6], [100, 76.3], [95, 76], [88, 75.2], [86.8, 73.9], [80.5, 73.6], [80.7, 72], [78, 72.4],
  [75, 72.8], [72.5, 72.8], [72.6, 71], [71.5, 69.4], [73.6, 68.4], [72.5, 66.5], [70, 66.7], [69, 68.6], [67, 69.5], [66.8, 70.6],
  [61, 69.8], [58.8, 70.4], [54.6, 68.4], [50, 68], [44, 68.4], [43.4, 66.4], [40, 66.3], [41, 67.6], [36, 69.1], [33, 69.4], [31, 70],
  // Scandinavia: Norway (Nordfjord region ~62.5N 5-7E) → Sweden → Bothnia → Finland → Baltic → North Sea → Biscay
  [28.5, 71], [25.7, 71.1], [21, 70], [18, 69.5], [15, 68.3], [13, 67], [12.5, 65.5], [10.5, 64.4], [8.6, 63.5], [6.2, 62.7],
  [5, 62.1], [4.9, 61], [5.1, 59.3], [5.6, 58.6], [7, 58], [8.4, 58.2], [10.5, 59.3], [11.1, 58.9], [11.8, 58], [12.7, 56.4],
  [12.8, 55.5], [14.3, 55.6], [16.4, 56.6], [16.6, 57.9], [18.5, 59.4], [17.3, 60.6], [17.4, 62.4], [19.5, 63.6], [21.5, 64.7],
  [22.4, 65.9], [25.3, 65.2], [25.3, 64.1], [21.6, 62.9], [21.4, 60.8], [23, 59.9], [25.6, 60.4], [28.6, 60.5], [30.1, 59.9],
  [28, 59.5], [23.5, 59.2], [24, 58.3], [21.6, 57.4], [21.1, 56.2], [21, 55.3], [19.6, 54.4], [18, 54.8], [14.2, 53.9], [11.8, 54.2],
  [10.8, 53.9], [9.9, 54.8], [10.8, 56.4], [10.5, 57.6], [8.5, 57.1], [8.1, 55.5], [8.8, 54], [7, 53.5], [5, 53.2], [4.2, 52],
  [3.3, 51.3], [1.6, 50.9], [1.4, 50.1], [0.1, 49.5], [-1.2, 49.4], [-1.6, 48.6], [-4.7, 48.4], [-4.3, 47.8], [-2.2, 47.1],
  [-1.2, 46], [-1.5, 43.5], [-1.8, 43.4], [-4.5, 43.4], [-7.7, 43.8],
]);
const GREAT_BRITAIN = poly([[-5.7, 50.1], [-3, 50.6], [1.4, 51.2], [1.7, 52.7], [0.2, 53.5], [-0.5, 54.5], [-1.6, 55.6], [-2.1, 57.6], [-1.8, 57.6], [-3.5, 58.6], [-5, 58.6], [-6.2, 56.8], [-5.6, 55.3], [-4.9, 54.8], [-3.2, 54.9], [-3, 53.4], [-4.7, 52.8], [-4, 51.6], [-5.3, 51.8]]);
const IRELAND = poly([[-6, 52.2], [-6.3, 54.1], [-5.6, 55.2], [-7.3, 55.4], [-8.5, 54.4], [-10, 53.9], [-9.5, 52.3], [-10.3, 51.7], [-8.3, 51.6]]);
const AUSTRALIA = poly([
  [113.5, -22], [114, -26.5], [115, -30], [115, -33.6], [117.8, -35], [123, -33.9], [126, -32.3], [131, -31.5], [134, -32.8],
  [135.8, -34.8], [137.8, -32.6], [137.5, -35.5], [139.5, -35.8], [140.5, -38], [143.5, -38.8], [146.3, -39.1], [148, -37.8],
  [150, -37.4], [151.3, -33.6], [153.1, -30.5], [153.4, -27.5], [153, -25], [150.8, -22.5], [149, -20.4], [146.3, -19], [145.4, -16],
  [145.3, -14.8], [143.5, -14], [142.6, -10.7], [141.6, -13], [141.5, -16.5], [140.5, -17.5], [139.2, -17.3], [136.7, -15.7],
  [136.8, -12.2], [132.6, -11.4], [130.2, -12.6], [129.4, -15], [126.8, -13.8], [124.4, -16.3], [122.2, -18], [121, -19.6], [117, -20.6],
]);
const BAFFIN = poly([[-80, 73.5], [-72, 71], [-64, 67], [-62, 66], [-66, 62], [-75, 64.5], [-78, 67], [-90, 72]]);

const LAND_SHAPES: readonly Shape[] = [
  NORTH_AMERICA, GREENLAND, ICELAND, SOUTH_AMERICA, AFRICA, MADAGASCAR, EURASIA, GREAT_BRITAIN, IRELAND, AUSTRALIA, BAFFIN,
  ellipse(-100, 75, 16, 3.5), ellipse(-112, 72, 6, 2.2), // Canadian Arctic Archipelago
  ellipse(-56, 48.8, 3, 2), // Newfoundland
  chain([[-85, 21.8], [-80, 22.6], [-74.5, 20.1]], 0.8), // Cuba
  chain([[-74.3, 19], [-68.5, 18.7]], 0.9), // Hispaniola
  ellipse(7.5, 62.2, 1.8, 1.0), // western Norway anchor (Nordfjord stays solid land)
  ellipse(16, 78.5, 4, 1.5), chain([[52, 71], [58, 74.5], [68, 76.5]], 1.3), // Svalbard, Novaya Zemlya
  ellipse(14, 37.5, 1.6, 0.8), ellipse(9, 40, 0.8, 1.3), ellipse(9.1, 42.1, 0.5, 0.7), ellipse(24.9, 35.2, 1.4, 0.4), ellipse(33.2, 35.1, 1.2, 0.5),
  ellipse(80.7, 7.8, 1.0, 1.8), // Sri Lanka
  chain([[130.8, 31.5], [131.2, 33.6]], 1.1), chain([[132.5, 33.6], [134.5, 33.8]], 0.6), // Kyushu, Shikoku
  chain([[131.5, 34.3], [135, 35], [138, 35.5], [140, 37.5], [141, 40.5]], 1.0), ellipse(142.8, 43.4, 2.4, 1.5), // Honshu, Hokkaido
  chain([[142.5, 46.2], [143, 53.5]], 0.8), // Sakhalin
  chain([[121, 22], [121.8, 25.2]], 0.7), ellipse(109.7, 19.2, 1.0, 0.8), // Taiwan, Hainan
  chain([[120.5, 18.5], [122, 13.5]], 1.0), chain([[122.5, 12], [126, 6.5]], 1.3), // Philippines
  chain([[95.5, 5.5], [105.8, -5.8]], 1.6), chain([[105.5, -6.5], [114.5, -8]], 0.7), chain([[116, -8.6], [124, -9.5]], 0.45), // Sumatra, Java, Lesser Sunda
  ellipse(114, 0.5, 4.6, 4.2), chain([[120, -5], [121, 1], [124.5, 1.3]], 0.9), // Borneo, Sulawesi
  chain([[131, -1.5], [138, -3.5], [144, -6], [150, -8.5]], 2.4), // New Guinea
  ellipse(146.6, -42, 1.4, 1.0), // Tasmania
  chain([[172.7, -34.5], [175.3, -37.5], [176.5, -39.5], [175.2, -41.3]], 1.0), chain([[166.5, -46], [170.5, -44], [174, -40.8]], 1.4), // New Zealand
  chain([[-57, -63.2], [-62, -65], [-66, -68], [-70, -72]], 1.7), // Antarctic Peninsula
  chain([[-125, 49.3], [-128, 50.6]], 0.5), // Vancouver Island
];

const LAKES: readonly Shape[] = [
  poly([[28, 41.5], [28.6, 43.5], [29.6, 45.3], [31, 46.6], [33.5, 46], [32.6, 45.4], [33.5, 44.5], [35.5, 45.1], [36.6, 45.3], [38.2, 46.8], [39.2, 47.2], [38, 45.5], [37.5, 44.7], [40, 43.5], [41.6, 41.6], [39, 41], [36, 41.7], [33, 42], [31, 41.2]]),
  poly([[47, 44.5], [47.5, 45.6], [49, 46.5], [51, 47], [53, 46.9], [53, 45], [51, 44.5], [52.7, 42], [53, 40.6], [54, 37.5], [51.5, 36.8], [49, 37.6], [49.5, 40.2], [48.5, 41.8]]),
  ellipse(-87, 46.5, 4.5, 1.2), ellipse(-81.5, 43.5, 2.2, 1.1), // Great Lakes (stylized)
];

function antarcticaSd(lon: number, lat: number): number {
  const bump = (l: number, c: number, w: number): number => { const d = Math.abs(((l - c + 540) % 360) - 180); return Math.exp(-((d / w) ** 2)); };
  const edge = -68.5 - 9 * bump(lon, -175, 22) - 7 * bump(lon, -45, 16) + 2 * bump(lon, 100, 30);
  return edge - lat;
}

// --- Mountain ranges & climate regions --------------------------------------

interface Range { pts: readonly LL[]; h: number; w: number }
const RANGES: readonly Range[] = [
  { pts: [[73, 35], [80, 31], [88, 28], [95, 28]], h: 0.95, w: 2.6 }, // Himalaya
  { pts: [[80, 34], [96, 33]], h: 0.55, w: 5 }, // Tibet plateau
  { pts: [[70, 40], [80, 42], [90, 43]], h: 0.5, w: 2 }, // Tian Shan
  { pts: [[-78, 8], [-77, -2], [-75, -15], [-69, -20], [-70, -33], [-72, -45], [-73, -52]], h: 0.8, w: 2.2 }, // Andes
  { pts: [[-150, 62], [-135, 60], [-125, 55], [-115, 47], [-108, 40], [-106, 33], [-104, 25], [-98, 18]], h: 0.55, w: 3.6 }, // Rockies / Sierra Madre
  { pts: [[6, 45], [10, 46.5], [15, 47]], h: 0.6, w: 1.2 }, // Alps
  { pts: [[5.8, 59.5], [7.5, 61.8], [9, 62.6], [13, 65], [17, 68], [21, 69.5]], h: 0.36, w: 1.5 }, // Scandinavian mountains
  { pts: [[40, 43.5], [48, 41]], h: 0.5, w: 1 }, // Caucasus
  { pts: [[-8, 31], [0, 33.5], [9, 35]], h: 0.38, w: 1.4 }, // Atlas
  { pts: [[37, 7], [40, 11]], h: 0.42, w: 3 }, // Ethiopian highlands
  { pts: [[30, -2], [36, -4], [35, -10]], h: 0.35, w: 2 }, // East African rift
  { pts: [[59, 50], [60, 67]], h: 0.25, w: 1.4 }, // Urals
  { pts: [[44, 37], [50, 33], [57, 28]], h: 0.38, w: 2 }, // Zagros
  { pts: [[-85, 34], [-78, 39], [-70, 46]], h: 0.22, w: 2 }, // Appalachians
  { pts: [[146, -38], [151, -31], [146, -17]], h: 0.25, w: 1.6 }, // Great Dividing Range
  { pts: [[29, -31], [31, -26]], h: 0.3, w: 1.3 }, // Drakensberg
  { pts: [[168, -45], [173, -42]], h: 0.5, w: 1 }, // Southern Alps NZ
  { pts: [[137, 36], [139, 37]], h: 0.38, w: 0.8 }, // Japanese Alps
  { pts: [[-2, 43], [3, 42.6]], h: 0.4, w: 0.9 }, // Pyrenees
  { pts: [[87, 49], [98, 50]], h: 0.35, w: 2 }, // Altai
  { pts: [[-41, 73]], h: 0.48, w: 9 }, // Greenland ice dome
  { pts: [[-18, 64.8]], h: 0.25, w: 1.5 }, // Iceland highlands
];

interface Region { lon: number; lat: number; rx: number; ry: number; v: number }
const DRY: readonly Region[] = [
  { lon: 12, lat: 23, rx: 27, ry: 8, v: 0.75 }, { lon: 46, lat: 23, rx: 10, ry: 7, v: 0.7 }, { lon: 103, lat: 43, rx: 14, ry: 5, v: 0.55 },
  { lon: 83, lat: 39, rx: 8, ry: 3, v: 0.55 }, { lon: 133, lat: -25, rx: 14, ry: 8, v: 0.6 }, { lon: 20, lat: -23, rx: 7, ry: 6, v: 0.45 },
  { lon: -70.5, lat: -23, rx: 2.5, ry: 6, v: 0.6 }, { lon: -113, lat: 35, rx: 7, ry: 6, v: 0.45 }, { lon: 71, lat: 27, rx: 4, ry: 3, v: 0.45 },
  { lon: 58, lat: 32, rx: 9, ry: 4, v: 0.5 }, { lon: 60, lat: 43, rx: 10, ry: 4, v: 0.4 }, { lon: -68, lat: -44, rx: 4, ry: 6, v: 0.3 },
];
const WET: readonly Region[] = [
  { lon: -62, lat: -5, rx: 15, ry: 9, v: 0.45 }, { lon: 20, lat: 0, rx: 11, ry: 6, v: 0.45 }, { lon: 105, lat: 12, rx: 13, ry: 11, v: 0.35 },
  { lon: 115, lat: -2, rx: 18, ry: 7, v: 0.45 }, { lon: 15, lat: 56, rx: 22, ry: 10, v: 0.3 }, { lon: -82, lat: 39, rx: 12, ry: 8, v: 0.3 },
  { lon: -124, lat: 52, rx: 6, ry: 9, v: 0.35 }, { lon: 85, lat: 23, rx: 7, ry: 5, v: 0.3 }, { lon: -73, lat: -43, rx: 2, ry: 8, v: 0.35 },
  { lon: 120, lat: 30, rx: 10, ry: 8, v: 0.3 }, { lon: 7, lat: 62, rx: 3, ry: 2, v: 0.3 }, { lon: 95, lat: 58, rx: 40, ry: 7, v: 0.2 },
];

// [lon, lat, strength, radius°]
const CITIES: readonly (readonly [number, number, number, number])[] = [
  [7.1, 62.5, 0.95, 0.8], [5.3, 60.4, 0.9, 0.6], [10.75, 59.9, 1, 0.7], [10.4, 63.4, 0.7, 0.5], [6.15, 62.47, 0.7, 0.4], [5.7, 58.97, 0.7, 0.5],
  [18, 59.3, 0.9, 0.7], [12.5, 55.7, 0.9, 0.6], [24.9, 60.2, 0.75, 0.6], [-0.1, 51.5, 1, 1.2], [-2.2, 53.5, 0.8, 1], [2.35, 48.85, 1, 1.1],
  [4.5, 51.5, 1, 1.3], [7, 51.3, 1, 1.2], [13.4, 52.5, 0.85, 0.8], [8.7, 50.1, 0.8, 0.8], [11.6, 48.1, 0.75, 0.7], [16.4, 48.2, 0.7, 0.6],
  [21, 52.2, 0.7, 0.7], [12.5, 41.9, 0.95, 0.8], [9.2, 45.5, 0.95, 1], [14.3, 40.85, 0.7, 0.6], [-3.7, 40.4, 0.9, 0.8], [2.2, 41.4, 0.85, 0.6],
  [23.7, 38, 0.8, 0.6], [29, 41, 0.95, 0.8], [37.6, 55.75, 1, 1.1], [30.3, 59.9, 0.8, 0.7], [-9.1, 38.7, 0.7, 0.5], [31.2, 30, 1, 0.9],
  [31.5, 27, 0.7, 0.6], [32.6, 25.7, 0.6, 0.5], [32.9, 24, 0.5, 0.5], [3.4, 6.5, 0.8, 0.7], [28, -26.2, 0.85, 0.8], [18.4, -33.9, 0.6, 0.5],
  [36.8, -1.3, 0.5, 0.5], [46.7, 24.7, 0.6, 0.6], [55.3, 25.2, 0.8, 0.6], [51.4, 35.7, 0.8, 0.7], [77.2, 28.6, 1, 1.2], [72.9, 19, 1, 0.9],
  [88.4, 22.6, 1, 1], [80.3, 13, 0.8, 0.7], [77.6, 12.97, 0.8, 0.7], [82, 26, 0.75, 2.2], [116.4, 39.9, 1, 1.1], [121.5, 31.2, 1, 1.3],
  [113.3, 23.1, 1, 1.2], [104, 30.6, 0.85, 0.9], [114.3, 30.6, 0.85, 0.9], [117, 36, 0.8, 1.5], [127, 37.5, 1, 0.9], [139.7, 35.7, 1, 1.1],
  [135.6, 34.8, 1, 0.9], [130.4, 33.6, 0.7, 0.6], [121.5, 25, 0.8, 0.6], [106.8, -6.2, 0.9, 0.9], [110.4, -7.2, 0.6, 1], [100.5, 13.75, 0.9, 0.8],
  [106.7, 10.8, 0.75, 0.6], [103.8, 1.35, 0.8, 0.5], [121, 14.6, 0.85, 0.7], [-74, 40.7, 1, 1.2], [-71, 42.4, 0.85, 0.8], [-77, 38.9, 0.85, 0.9],
  [-75.2, 40, 0.8, 0.7], [-87.6, 41.9, 1, 1], [-79.4, 43.7, 0.85, 0.8], [-83, 42.3, 0.7, 0.7], [-118.2, 34, 1, 1.1], [-122.4, 37.8, 0.9, 0.8],
  [-122.3, 47.6, 0.8, 0.7], [-95.4, 29.8, 0.85, 0.8], [-96.8, 32.8, 0.85, 0.8], [-84.4, 33.7, 0.8, 0.8], [-80.2, 25.8, 0.85, 0.7],
  [-99.1, 19.4, 1, 1], [-46.6, -23.5, 1, 1.1], [-43.2, -22.9, 0.9, 0.8], [-58.4, -34.6, 0.9, 0.8], [-77, -12, 0.75, 0.6],
  [-74, 4.6, 0.75, 0.6], [-70.6, -33.4, 0.8, 0.6], [-72, -13.5, 0.4, 0.4], [151.2, -33.9, 0.9, 0.8], [145, -37.8, 0.85, 0.7],
  [153, -27.5, 0.6, 0.6], [115.9, -32, 0.6, 0.5], [174.8, -36.9, 0.6, 0.5], [135.8, 35, 0.8, 0.5],
];

// ---------------------------------------------------------------------------
// Baking
// ---------------------------------------------------------------------------

const DEG = Math.PI / 180;
const MARGIN = 10;

function clamp01(x: number): number { return x < 0 ? 0 : x > 1 ? 1 : x; }
function smooth(e0: number, e1: number, x: number): number { const t = clamp01((x - e0) / (e1 - e0)); return t * t * (3 - 2 * t); }

function shapeSd(shapes: readonly Shape[], lon: number, lat: number, c: number): number {
  let best = -MARGIN;
  const lonPad = MARGIN / Math.max(c, 0.1);
  for (const s of shapes) {
    if (lon < s.minLon - lonPad || lon > s.maxLon + lonPad || lat < s.minLat - MARGIN || lat > s.maxLat + MARGIN) continue;
    const d = s.sd(lon, lat, c);
    if (d > best) best = d;
  }
  return best;
}

function regionSum(list: readonly Region[], lon: number, lat: number): number {
  let s = 0;
  for (const r of list) {
    const dx = (lon - r.lon) / r.rx, dy = (lat - r.lat) / r.ry;
    s += r.v * Math.exp(-(dx * dx + dy * dy) * 1.4);
  }
  return s;
}

/** Bake raw RGBA8 continent data (pure function, deterministic). */
export function bakeContinentData(options: ContinentMapOptions = {}): { width: number; height: number; data: Uint8Array } {
  const width = Math.max(16, Math.floor(options.width ?? 512));
  const height = Math.max(8, Math.floor(options.height ?? 256));
  const seed = options.seed ?? 1337;
  const data = new Uint8Array(width * height * 4);
  for (let j = 0; j < height; j++) {
    const lat = -90 + ((j + 0.5) / height) * 180;
    const c = Math.cos(lat * DEG);
    const sl = Math.sin(lat * DEG);
    for (let i = 0; i < width; i++) {
      const lon = -180 + ((i + 0.5) / width) * 360;
      const px = c * Math.cos(lon * DEG), py = sl, pz = -c * Math.sin(lon * DEG);
      // coastline perturbation
      const n1 = sphereFbm(px * 3.1, py * 3.1, pz * 3.1, 4, seed);
      const n2 = sphereFbm(px * 11, py * 11, pz * 11, 3, seed + 7);
      let sd = shapeSd(LAND_SHAPES, lon, lat, c);
      sd = Math.max(sd, antarcticaSd(lon, lat));
      sd = Math.min(sd, -shapeSd(LAKES, lon, lat, c));
      sd += (n1 - 0.5) * 1.9 + (n2 - 0.5) * 0.9;
      const detail = sphereFbm(px * 4.2 + 11.3, py * 4.2, pz * 4.2, 5, seed + 31);

      let r: number;
      const landAmt = smooth(0, 1.2, sd);
      if (sd > 0) {
        let e = 0.07 + 0.1 * smooth(0, 9, sd) + (detail - 0.5) * 0.08;
        for (const rg of RANGES) {
          let d = 1e9;
          const p = rg.pts;
          if (p.length === 1) { const a = p[0]!; d = Math.hypot((lon - a[0]) * c, lat - a[1]); }
          else for (let k = 0; k + 1 < p.length; k++) { const a = p[k]!, b = p[k + 1]!; d = Math.min(d, segDist(lon * c, lat, a[0] * c, a[1], b[0] * c, b[1])); }
          if (d < rg.w * 3) {
            const ridge = 1 - Math.abs(sphereFbm(px * 22, py * 22, pz * 22, 2, seed + 3) * 2 - 1);
            e += rg.h * Math.exp(-((d / rg.w) ** 2)) * (0.65 + 0.5 * ridge);
          }
        }
        if (lat < -64) e += 0.42 * smooth(-64, -78, lat); // Antarctic ice sheet
        r = 0.5 + 0.5 * clamp01(e) * landAmt + 0.004;
      } else {
        const depth = 1 - Math.exp(sd / 3.2);
        r = 0.5 - 0.5 * clamp01(depth + (detail - 0.5) * 0.08 * depth);
      }

      // moisture
      const a = Math.abs(lat);
      let m = 0.22 + 0.62 * Math.exp(-((a / 11) ** 2)) + 0.5 * Math.exp(-(((a - 52) / 13) ** 2)) - 0.28 * Math.exp(-(((a - 25) / 7) ** 2));
      m += regionSum(WET, lon, lat) - regionSum(DRY, lon, lat);
      m += 0.14 * Math.exp(-Math.max(sd, 0) / 5) + (detail - 0.5) * 0.25;
      if (a > 66) m = m * 0.6 + 0.2;

      // city lights
      let city = 0;
      for (const ct of CITIES) {
        const dx = (lon - ct[0]) * c, dy = lat - ct[1];
        if (Math.abs(dy) > ct[3] * 3.5) continue;
        const d2 = (dx * dx + dy * dy) / (ct[3] * ct[3]);
        if (d2 < 12) city += ct[2] * Math.exp(-d2);
      }
      const speck = sphereFbm(px * 60, py * 60, pz * 60, 2, seed + 77);
      city = city * (0.7 + 0.6 * speck);
      city *= smooth(-0.4, 0.8, sd);

      const o = (j * width + i) * 4;
      data[o] = Math.round(clamp01(r) * 255);
      data[o + 1] = Math.round(clamp01(m) * 255);
      data[o + 2] = Math.round(clamp01(city) * 255);
      data[o + 3] = Math.round(clamp01((detail - 0.25) * 2) * 255);
    }
  }
  return { width, height, data };
}

/** Bake the continent map and wrap it in a mipmapped DataTexture. */
export function bakeContinentMap(options: ContinentMapOptions = {}): ContinentMap {
  const { width, height, data } = bakeContinentData(options);
  const texture = new THREE.DataTexture(data, width, height, THREE.RGBAFormat, THREE.UnsignedByteType);
  texture.name = "astro-globe-continents";
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 4;
  texture.colorSpace = THREE.NoColorSpace;
  texture.flipY = false;
  texture.needsUpdate = true;
  return {
    texture, width, height, data,
    sample(latDeg: number, lonDeg: number): ContinentSample {
      const l = ((lonDeg + 180) % 360 + 360) % 360;
      const i = Math.min(width - 1, Math.max(0, Math.floor((l / 360) * width)));
      const j = Math.min(height - 1, Math.max(0, Math.floor(((latDeg + 90) / 180) * height)));
      const o = (j * width + i) * 4;
      const e = (data[o] ?? 0) / 255;
      return { elevation: e, moisture: (data[o + 1] ?? 0) / 255, city: (data[o + 2] ?? 0) / 255, detail: (data[o + 3] ?? 0) / 255, isLand: e > 0.5 };
    },
    dispose() { texture.dispose(); },
  };
}
