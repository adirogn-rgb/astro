/**
 * Globe view contracts + shared lat/lon math.
 * Owner: Astro Tekstur & Materiale (packages/engine-render/src/globe/**).
 *
 * Coordinate convention (identical to THREE.SphereGeometry UVs and the baked
 * continent DataTexture):
 *   x =  r * cos(lat) * cos(lon)
 *   y =  r * sin(lat)
 *   z = -r * cos(lat) * sin(lon)
 *   u = (lon + 180) / 360,  v = (lat + 90) / 180   (DataTexture row 0 = south pole)
 */
import * as THREE from "three";

export interface GlobePin {
  id: string;
  nameNb: string;
  lat: number;
  lon: number;
  isHome?: boolean;
  unlocked?: boolean;
}

export type GlobeSeason = "spring" | "summer" | "autumn" | "winter";

export interface GlobeSeasonState {
  /** 0..1 over the calendar year, 0 = 1 January (northern mid-winter). */
  yearProgress: number;
  /** 0..1 global multiplier for how far winter snow advances. */
  snowCoverage: number;
  /** 0..1 northern autumn colour strength (southern hemisphere uses springTint). */
  autumnWarmth: number;
  /** 0..1 northern spring freshness (southern hemisphere uses autumnWarmth). */
  springTint: number;
  cityGlow?: number;
  /** Explicit solar declination (radians). Defaults to ±23.44° from yearProgress. */
  sunTiltRad?: number;
  season?: GlobeSeason;
}

export interface GlobeViewOptions {
  pins?: readonly GlobePin[];
  initialLat?: number;
  initialLon?: number;
  initialDistance?: number;
  minDistance?: number;
  maxDistance?: number;
  zoomToSurfaceThreshold?: number;
  onZoomToSurface?: (siteId: string) => void;
  onSelectPin?: (pin: GlobePin) => void;
  textureWidth?: number;
  textureHeight?: number;
  starCount?: number;
  /** Seconds per full day/night rotation of the sub-solar point (0 = frozen). Default 180. */
  dayLengthSec?: number;
  /** Initial sub-solar longitude in degrees. Default initialLon + 35 (home in afternoon light). */
  initialSunLon?: number;
  /** Seconds per Moon orbit. Default 120. */
  moonPeriodSec?: number;
  /** Device pixel ratio used for star point sizes. Default 1. */
  pixelRatio?: number;
  /** Relief terrain sphere longitude segments. Default 256 (≈65k triangles). */
  terrainWidthSegments?: number;
  /** Relief terrain sphere latitude segments. Default terrainWidthSegments / 2. */
  terrainHeightSegments?: number;
  /** Number of 3D trees on the globe (clamped 600–900). Default 760. */
  treeCount?: number;
}

export const NORDFJORD_PIN: GlobePin = { id: "nordfjord", nameNb: "Nordfjord", lat: 62.5, lon: 7.1, isHome: true, unlocked: true };

export const DEFAULT_GLOBE_PINS: readonly GlobePin[] = [
  NORDFJORD_PIN,
  { id: "roma", nameNb: "Roma og Middelhavet", lat: 41.9, lon: 12.5, unlocked: false },
  { id: "kairo", nameNb: "Kairo og Nilen", lat: 30.0, lon: 31.2, unlocked: false },
  { id: "cusco", nameNb: "Cusco i Andes", lat: -13.5, lon: -72.0, unlocked: false },
  { id: "kyoto", nameNb: "Kyoto", lat: 35.0, lon: 135.8, unlocked: false },
];

export const EARTH_AXIAL_TILT_RAD = (23.44 * Math.PI) / 180;
export const DEG = Math.PI / 180;

/** Lat/lon (degrees) → point on sphere, matching THREE.SphereGeometry UV mapping. */
export function latLonToVec3(latDeg: number, lonDeg: number, radius = 1.0, out?: THREE.Vector3): THREE.Vector3 {
  const lat = latDeg * DEG;
  const lon = lonDeg * DEG;
  const c = Math.cos(lat);
  const v = out ?? new THREE.Vector3();
  return v.set(radius * c * Math.cos(lon), radius * Math.sin(lat), -radius * c * Math.sin(lon));
}

/** Inverse of latLonToVec3 (degrees). */
export function vec3ToLatLon(v: { x: number; y: number; z: number }): { lat: number; lon: number } {
  const r = Math.hypot(v.x, v.y, v.z) || 1;
  return { lat: Math.asin(Math.max(-1, Math.min(1, v.y / r))) / DEG, lon: Math.atan2(-v.z, v.x) / DEG };
}

/** Equirectangular UV for a lat/lon (same as SphereGeometry + DataTexture rows). */
export function latLonToUv(latDeg: number, lonDeg: number): { u: number; v: number } {
  const lon = wrapLon(lonDeg);
  return { u: (lon + 180) / 360, v: (latDeg + 90) / 180 };
}

export function wrapLon(lonDeg: number): number {
  let l = ((lonDeg + 180) % 360 + 360) % 360 - 180;
  if (l === -180 && lonDeg > 0) l = 180;
  return l;
}

/** Signed shortest longitude delta (degrees) from a to b, in [-180, 180). */
export function shortestLonDelta(fromDeg: number, toDeg: number): number {
  return ((toDeg - fromDeg + 540) % 360 + 360) % 360 - 180;
}

/** Solar declination (radians) for a year progress (0 = 1 Jan). Max at ~21 June. */
export function solarDeclinationRad(yearProgress: number): number {
  return EARTH_AXIAL_TILT_RAD * Math.sin(2 * Math.PI * (yearProgress - 0.2219));
}

function bump(x: number, center: number, width: number): number {
  let d = Math.abs(x - center);
  d = Math.min(d, 1 - d);
  return Math.exp(-((d / width) ** 2));
}

/** Convenience: a pleasing default season state for any point in the year. */
export function seasonStateFromYearProgress(yearProgress: number, snowCoverage = 0.85): GlobeSeasonState {
  const yp = ((yearProgress % 1) + 1) % 1;
  const seasons: readonly GlobeSeason[] = ["winter", "spring", "summer", "autumn"];
  const season = seasons[Math.floor(((yp + 1 / 12) % 1) * 4)] ?? "winter";
  return {
    yearProgress: yp,
    snowCoverage,
    autumnWarmth: bump(yp, 0.79, 0.09),
    springTint: bump(yp, 0.36, 0.09),
    cityGlow: 1,
    season,
  };
}
