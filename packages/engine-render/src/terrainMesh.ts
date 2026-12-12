/**
 * Chunk terrain geometry: 32x32 tiles per chunk, LOD 0/1/2 = 33²/17²/9² vertices,
 * with skirts on all four edges to hide cracks between neighbouring LODs.
 *
 * Vertex attributes (consumed directly by terrain shaders in ./materials):
 *   position, normal, color (fallback biome colour, linear),
 *   aHeight, aSlope, aBiome, aWaterDepth, aShoreWetness, aMoisture,
 *   aGround, aSteep, aLayers (TerrainMaterial biome inputs from ./materials).
 */
import * as THREE from "three";
import { BiomeId, CHUNK_SIZE, type ChunkLod, type Terrain } from "@astro/engine-world";
import type { LinearRgb, PaletteConfig } from "./types.js";
import { DEFAULT_EARTH_PALETTE, createTerrainBiomeAttributes } from "./materials/index.js";

/** Names of the custom terrain vertex attributes. */
export const TERRAIN_ATTRIBUTES = {
  height: "aHeight",
  slope: "aSlope",
  biome: "aBiome",
  waterDepth: "aWaterDepth",
  shoreWetness: "aShoreWetness",
  moisture: "aMoisture",
} as const;

/** Vertices along one chunk edge for a LOD level (33 / 17 / 9). */
export const lodVertexSide = (lod: ChunkLod): number => (CHUNK_SIZE >> lod) + 1;
/** Total vertices of one chunk LOD mesh including skirts. */
export const lodVertexCount = (lod: ChunkLod): number => { const n = lodVertexSide(lod); return n * n + 4 * n; };
/** Total indices of one chunk LOD mesh including (double-sided) skirts. */
export const lodIndexCount = (lod: ChunkLod): number => { const q = lodVertexSide(lod) - 1; return q * q * 6 + 4 * q * 12; };

const indexCache = new Map<ChunkLod, Uint16Array>();

/** Shared index buffer for a LOD level (topology is identical for every chunk). */
export function chunkIndices(lod: ChunkLod): Uint16Array {
  const cached = indexCache.get(lod);
  if (cached) return cached;
  const n = lodVertexSide(lod), q = n - 1;
  const idx = new Uint16Array(lodIndexCount(lod));
  let k = 0;
  for (let z = 0; z < q; z++) for (let x = 0; x < q; x++) {
    const a = z * n + x, b = a + 1, c = a + n, d = c + 1;
    idx[k++] = a; idx[k++] = c; idx[k++] = b;
    idx[k++] = b; idx[k++] = c; idx[k++] = d;
  }
  // Skirt rings: edge e has n duplicated vertices starting at n*n + e*n.
  const edgeVertex = (e: number, i: number): number =>
    e === 0 ? i : e === 1 ? (n - 1) * n + i : e === 2 ? i * n : i * n + n - 1;
  for (let e = 0; e < 4; e++) {
    const s0 = n * n + e * n;
    for (let i = 0; i < q; i++) {
      const t0 = edgeVertex(e, i), t1 = edgeVertex(e, i + 1), b0 = s0 + i, b1 = s0 + i + 1;
      idx[k++] = t0; idx[k++] = b0; idx[k++] = t1; idx[k++] = t1; idx[k++] = b0; idx[k++] = b1;
      idx[k++] = t0; idx[k++] = t1; idx[k++] = b0; idx[k++] = t1; idx[k++] = b1; idx[k++] = b0;
    }
  }
  indexCache.set(lod, idx);
  return idx;
}

/** Fallback biome albedo (linear RGB) used when no PaletteConfig is registered. */
export const FALLBACK_BIOME_COLORS: Readonly<Record<number, LinearRgb>> = {
  [BiomeId.DeepOcean]: [0.05, 0.08, 0.12],
  [BiomeId.Ocean]: [0.12, 0.16, 0.18],
  [BiomeId.ShallowWater]: [0.42, 0.4, 0.28],
  [BiomeId.Beach]: [0.76, 0.66, 0.42],
  [BiomeId.Grassland]: [0.24, 0.42, 0.1],
  [BiomeId.Forest]: [0.12, 0.3, 0.07],
  [BiomeId.Rainforest]: [0.07, 0.26, 0.06],
  [BiomeId.Savanna]: [0.52, 0.48, 0.2],
  [BiomeId.Desert]: [0.8, 0.62, 0.36],
  [BiomeId.Steppe]: [0.46, 0.44, 0.22],
  [BiomeId.Taiga]: [0.14, 0.24, 0.12],
  [BiomeId.Tundra]: [0.42, 0.42, 0.32],
  [BiomeId.Snow]: [0.9, 0.92, 0.95],
  [BiomeId.Rock]: [0.36, 0.33, 0.3],
  [BiomeId.Mountain]: [0.42, 0.39, 0.35],
  [BiomeId.Wetland]: [0.18, 0.28, 0.12],
  [BiomeId.Farmland]: [0.46, 0.4, 0.18],
};
const ROCK: LinearRgb = [0.33, 0.31, 0.29];

/** Linear albedo of a biome, preferring the palette when present. */
export function biomeColor(biome: number, palette?: PaletteConfig): LinearRgb {
  return palette?.biomes[biome]?.ground.albedo ?? FALLBACK_BIOME_COLORS[biome] ?? [0.5, 0.5, 0.5];
}

/** Raw typed-array data for one chunk LOD (transferable; can be built in a Worker). */
export interface ChunkGeometryData {
  readonly positions: Float32Array;
  readonly normals: Float32Array;
  readonly colors: Float32Array;
  readonly height: Float32Array;
  readonly slope: Float32Array;
  readonly biome: Float32Array;
  readonly waterDepth: Float32Array;
  readonly shoreWetness: Float32Array;
  readonly moisture: Float32Array;
  readonly minY: number;
  readonly maxY: number;
}

/** Build world-space vertex data for chunk (cx, cz) at the given LOD. */
export function buildChunkGeometryData(terrain: Terrain, cx: number, cz: number, lod: ChunkLod, palette?: PaletteConfig): ChunkGeometryData {
  const { width: w, depth: d, tileSize, heights, slope, biomeIds, moisture } = terrain.data;
  const wdArr = terrain.waterDepth, swArr = terrain.shoreWetness;
  const n = lodVertexSide(lod), step = 1 << lod;
  const total = n * n + 4 * n;
  const P = new Float32Array(total * 3), N = new Float32Array(total * 3), C = new Float32Array(total * 3);
  const H = new Float32Array(total), S = new Float32Array(total), B = new Float32Array(total);
  const WD = new Float32Array(total), SW = new Float32Array(total), M = new Float32Array(total);
  const tile = (x: number, z: number): number => (z < 0 ? 0 : z >= d ? d - 1 : z) * w + (x < 0 ? 0 : x >= w ? w - 1 : x);
  // Corner value = average of the 4 tiles sharing the corner (shared by neighbouring chunks → no seams).
  const corner = (arr: Float32Array, vx: number, vz: number): number =>
    (arr[tile(vx - 1, vz - 1)]! + arr[tile(vx, vz - 1)]! + arr[tile(vx - 1, vz)]! + arr[tile(vx, vz)]!) * 0.25;
  const ox = cx * CHUNK_SIZE, oz = cz * CHUNK_SIZE;
  let minY = Infinity, maxY = -Infinity;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const v = j * n + i;
    const vx = ox + i * step, vz = oz + j * step;
    const h = corner(heights, vx, vz);
    minY = Math.min(minY, h); maxY = Math.max(maxY, h);
    P[v * 3] = vx * tileSize; P[v * 3 + 1] = h; P[v * 3 + 2] = vz * tileSize;
    const hl = corner(heights, vx - step, vz), hr = corner(heights, vx + step, vz);
    const hd = corner(heights, vx, vz - step), hu = corner(heights, vx, vz + step);
    let nx = hl - hr, ny = 2 * step * tileSize, nz = hd - hu;
    const inv = 1 / Math.hypot(nx, ny, nz);
    nx *= inv; ny *= inv; nz *= inv;
    N[v * 3] = nx; N[v * 3 + 1] = ny; N[v * 3 + 2] = nz;
    const t = tile(vx, vz);
    const s = corner(slope, vx, vz), wdp = corner(wdArr, vx, vz), sw = corner(swArr, vx, vz);
    const b = biomeIds[t]!;
    H[v] = h; S[v] = s; B[v] = b; WD[v] = wdp; SW[v] = sw; M[v] = corner(moisture, vx, vz);
    const base = biomeColor(b, palette);
    const steep = palette?.biomes[b]?.steep?.albedo ?? ROCK;
    const rk = Math.min(1, Math.max(0, (s - 0.6) / 0.8));
    const wet = 1 - 0.35 * Math.min(1, sw) * (wdp > 0 ? 0.6 : 1);
    C[v * 3] = (base[0] + (steep[0] - base[0]) * rk) * wet;
    C[v * 3 + 1] = (base[1] + (steep[1] - base[1]) * rk) * wet;
    C[v * 3 + 2] = (base[2] + (steep[2] - base[2]) * rk) * wet;
  }
  // Skirts: copy edge vertices and drop them below the surface.
  const skirt = Math.max(1.5, step * 1.5) * tileSize;
  const edgeVertex = (e: number, i: number): number => (e === 0 ? i : e === 1 ? (n - 1) * n + i : e === 2 ? i * n : i * n + n - 1);
  for (let e = 0; e < 4; e++) for (let i = 0; i < n; i++) {
    const src = edgeVertex(e, i), dst = n * n + e * n + i;
    for (let c = 0; c < 3; c++) { P[dst * 3 + c] = P[src * 3 + c]!; N[dst * 3 + c] = N[src * 3 + c]!; C[dst * 3 + c] = C[src * 3 + c]!; }
    P[dst * 3 + 1] = P[src * 3 + 1]! - skirt;
    H[dst] = H[src]!; S[dst] = S[src]!; B[dst] = B[src]!; WD[dst] = WD[src]!; SW[dst] = SW[src]!; M[dst] = M[src]!;
  }
  return { positions: P, normals: N, colors: C, height: H, slope: S, biome: B, waterDepth: WD, shoreWetness: SW, moisture: M, minY: minY - skirt, maxY };
}

/** Wrap chunk data into an indexed THREE.BufferGeometry with all terrain attributes. */
export function createChunkGeometry(data: ChunkGeometryData, lod: ChunkLod, palette: PaletteConfig = DEFAULT_EARTH_PALETTE): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry();
  // aGround / aSteep / aLayers for TerrainMaterial (materials/), from the per-vertex biome ids.
  const bio = createTerrainBiomeAttributes(palette, data.biome);
  g.setAttribute("aGround", bio.aGround);
  g.setAttribute("aSteep", bio.aSteep);
  g.setAttribute("aLayers", bio.aLayers);
  g.setAttribute("position", new THREE.BufferAttribute(data.positions, 3));
  g.setAttribute("normal", new THREE.BufferAttribute(data.normals, 3));
  g.setAttribute("color", new THREE.BufferAttribute(data.colors, 3));
  g.setAttribute(TERRAIN_ATTRIBUTES.height, new THREE.BufferAttribute(data.height, 1));
  g.setAttribute(TERRAIN_ATTRIBUTES.slope, new THREE.BufferAttribute(data.slope, 1));
  g.setAttribute(TERRAIN_ATTRIBUTES.biome, new THREE.BufferAttribute(data.biome, 1));
  g.setAttribute(TERRAIN_ATTRIBUTES.waterDepth, new THREE.BufferAttribute(data.waterDepth, 1));
  g.setAttribute(TERRAIN_ATTRIBUTES.shoreWetness, new THREE.BufferAttribute(data.shoreWetness, 1));
  g.setAttribute(TERRAIN_ATTRIBUTES.moisture, new THREE.BufferAttribute(data.moisture, 1));
  g.setIndex(new THREE.BufferAttribute(chunkIndices(lod), 1));
  g.computeBoundingBox();
  g.computeBoundingSphere();
  return g;
}
