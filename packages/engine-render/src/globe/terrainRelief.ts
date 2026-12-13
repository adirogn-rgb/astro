/**
 * Planetary Annihilation-style radial relief for the globe terrain sphere.
 * Owner: Astro 3D & Modeller (packages/engine-render/src/globe/**).
 *
 * The terrain sphere keeps THREE.SphereGeometry topology/UVs (so the baked continent
 * DataTexture still maps 1:1), but every vertex is pushed radially by the continent
 * elevation: land rises above the water sphere (radius 1.0) with a crisp coastal step,
 * mountain ranges / ice domes get a readable silhouette on the limb, and the sea floor
 * dips below the water so the separate glossy ocean sphere cuts the coastline cleanly.
 */
import * as THREE from "three";
import type { ContinentMap } from "./continentMap.js";

export const GLOBE_RELIEF = {
  /** Water sphere radius (sea level). */
  oceanRadius: 1.0,
  /** Coast lift for any land vertex (crisp cliff-like coastline step). */
  coastLift: 0.0032,
  /** Extra radius for the highest mountains (Himalaya ≈ oceanRadius + coastLift + mountainScale). */
  mountainScale: 0.03,
  /** Exponent shaping lowlands (flat) vs. peaks (sharp). */
  mountainPower: 1.35,
  /** Every sea-floor vertex sits at least this far below the water sphere (no z-fighting). */
  seaFloorOffset: 0.0045,
  /** Additional depth for the deep ocean. */
  seaDepthScale: 0.012,
} as const;

/** Raw continent elevation (0..1, < 0.5 = ocean) → terrain radius. */
export function terrainRadiusFromElevation(h: number): number {
  const R = GLOBE_RELIEF;
  if (h > 0.5) {
    const elev = Math.min(1, (h - 0.5) * 2);
    return R.oceanRadius + R.coastLift + R.mountainScale * Math.pow(elev, R.mountainPower);
  }
  const depth = Math.min(1, (0.5 - h) * 2);
  return R.oceanRadius - R.seaFloorOffset - R.seaDepthScale * Math.sqrt(depth);
}

/** Bilinear elevation (0..1) from the baked continent data, wrapping in longitude. */
export function sampleElevation(map: Pick<ContinentMap, "data" | "width" | "height">, latDeg: number, lonDeg: number): number {
  const { data, width, height } = map;
  let u = ((((lonDeg + 180) / 360) % 1) + 1) % 1;
  u = u * width - 0.5;
  let v = ((latDeg + 90) / 180) * height - 0.5;
  v = Math.max(0, Math.min(height - 1, v));
  const i0 = Math.floor(u), j0 = Math.floor(v);
  const fu = u - i0, fv = v - j0;
  const ia = ((i0 % width) + width) % width, ib = (ia + 1) % width;
  const ja = j0, jb = Math.min(height - 1, j0 + 1);
  const at = (i: number, j: number): number => (data[(j * width + i) * 4] ?? 0) / 255;
  const a = at(ia, ja) + (at(ib, ja) - at(ia, ja)) * fu;
  const b = at(ia, jb) + (at(ib, jb) - at(ia, jb)) * fu;
  return a + (b - a) * fv;
}

/** Terrain radius at a lat/lon (matches the displaced terrain sphere vertices). */
export function terrainRadiusAt(map: Pick<ContinentMap, "data" | "width" | "height">, latDeg: number, lonDeg: number): number {
  return terrainRadiusFromElevation(sampleElevation(map, latDeg, lonDeg));
}

/**
 * SphereGeometry with radial relief. parameters.radius stays at the base (sea-level) radius.
 * Seam + pole vertices are welded in height and normal, so lighting has no seam artefacts.
 */
export function buildReliefSphereGeometry(
  map: Pick<ContinentMap, "data" | "width" | "height">,
  widthSegments = 256,
  heightSegments = 128,
  baseRadius = GLOBE_RELIEF.oceanRadius,
): THREE.SphereGeometry {
  const geo = new THREE.SphereGeometry(baseRadius, widthSegments, heightSegments);
  const pos = geo.getAttribute("position") as THREE.BufferAttribute;
  const uv = geo.getAttribute("uv") as THREE.BufferAttribute;
  const cols = widthSegments + 1;
  const scale = baseRadius / GLOBE_RELIEF.oceanRadius;
  const v = new THREE.Vector3();
  // Pole rows: one shared radius (average of the row) so the pole fan stays watertight.
  const poleRadius = (lat: number): number => {
    let s = 0;
    for (let k = 0; k < 64; k++) s += terrainRadiusAt(map, lat, -180 + (k + 0.5) * (360 / 64));
    return s / 64;
  };
  const rNorth = poleRadius(89.6), rSouth = poleRadius(-89.6);
  for (let iy = 0; iy <= heightSegments; iy++) {
    for (let ix = 0; ix <= widthSegments; ix++) {
      const i = iy * cols + ix;
      v.fromBufferAttribute(pos, i).normalize();
      let r: number;
      if (iy === 0) r = rNorth;
      else if (iy === heightSegments) r = rSouth;
      else {
        const lat = uv.getY(i) * 180 - 90;
        const lon = ix === widthSegments ? 180 : uv.getX(i) * 360 - 180;
        r = terrainRadiusAt(map, lat, lon);
      }
      v.multiplyScalar(r * scale);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  const nrm = geo.getAttribute("normal") as THREE.BufferAttribute;
  const n = new THREE.Vector3(), m = new THREE.Vector3();
  for (let iy = 0; iy <= heightSegments; iy++) {
    const a = iy * cols, b = iy * cols + widthSegments;
    if (iy === 0 || iy === heightSegments) {
      const sgn = iy === 0 ? 1 : -1;
      for (let ix = 0; ix <= widthSegments; ix++) nrm.setXYZ(a + ix, 0, sgn, 0);
      continue;
    }
    n.fromBufferAttribute(nrm, a).add(m.fromBufferAttribute(nrm, b)).normalize();
    nrm.setXYZ(a, n.x, n.y, n.z);
    nrm.setXYZ(b, n.x, n.y, n.z);
  }
  nrm.needsUpdate = true;
  geo.computeBoundingSphere();
  return geo;
}

/** Quick stats for tests / tooling. */
export function reliefStats(geo: THREE.BufferGeometry): { minRadius: number; maxRadius: number; nanCount: number } {
  const pos = geo.getAttribute("position");
  let minRadius = Infinity, maxRadius = -Infinity, nanCount = 0;
  for (let i = 0; i < pos.count; i++) {
    const r = Math.hypot(pos.getX(i), pos.getY(i), pos.getZ(i));
    if (!Number.isFinite(r)) { nanCount++; continue; }
    if (r < minRadius) minRadius = r;
    if (r > maxRadius) maxRadius = r;
  }
  return { minRadius, maxRadius, nanCount };
}
