/**
 * @astro/engine-world — shared terrain / world contracts.
 *
 * Headless by design: no Three.js, no DOM. `engine-core`/`engine-world` own the
 * authoritative height, biome and water data as flat TypedArrays; the render
 * packages only read them (directly or via transferable copies in Workers).
 */
import type { BodyId, SimEvent } from "@astro/engine-core";

// ---------------------------------------------------------------------------
// Chunk geometry (locked decision)
// ---------------------------------------------------------------------------

/** Terrain chunk edge length in tiles. Locked: 32×32 tiles per chunk. */
export const CHUNK_SIZE = 32 as const;

/** Vertices along one chunk edge (`CHUNK_SIZE + 1` = 33), so adjacent chunks share edge vertices. */
export const CHUNK_VERTEX_SIZE = (CHUNK_SIZE + 1) as 33;

/** Tiles per chunk (`CHUNK_SIZE * CHUNK_SIZE`). */
export const CHUNK_TILE_COUNT = (CHUNK_SIZE * CHUNK_SIZE) as 1024;

/**
 * Chunk mesh LOD level.
 * - `0` — full detail (1 vertex per tile corner), near camera.
 * - `1` — medium (every 2nd vertex).
 * - `2` — coarse (every 4th vertex), far camera.
 * Each LOD mesh gets skirts along its edges to hide cracks between levels.
 */
export type ChunkLod = 0 | 1 | 2;

/** Integer chunk coordinates on the chunk grid (`floor(tile / CHUNK_SIZE)`). */
export interface ChunkCoord {
  readonly cx: number;
  readonly cz: number;
}

// ---------------------------------------------------------------------------
// Biomes
// ---------------------------------------------------------------------------

/**
 * Biome identifiers stored per tile in {@link HeightfieldData.biomeIds}.
 * Values are stable and persisted in saves — only append new biomes.
 * Colour/material look-up lives in `PaletteConfig` (engine-render).
 */
export enum BiomeId {
  DeepOcean = 0,
  Ocean = 1,
  ShallowWater = 2,
  Beach = 3,
  Grassland = 4,
  Forest = 5,
  Rainforest = 6,
  Savanna = 7,
  Desert = 8,
  Steppe = 9,
  Taiga = 10,
  Tundra = 11,
  Snow = 12,
  Rock = 13,
  Mountain = 14,
  Wetland = 15,
  Farmland = 16,
  // Off-world
  LunarRegolith = 32,
  LunarHighland = 33,
  MarsDust = 34,
  MarsRock = 35,
  MarsPolarIce = 36,
}

// ---------------------------------------------------------------------------
// Heightfield
// ---------------------------------------------------------------------------

/**
 * Authoritative terrain data for one body's surface (or one region of it).
 * All per-tile arrays are row-major with index `z * width + x` and length
 * `width * depth`. Heights are in world units (metres-like).
 */
export interface HeightfieldData {
  /** Number of tiles along +X. */
  readonly width: number;
  /** Number of tiles along +Z. */
  readonly depth: number;
  /** World-space size of one tile. */
  readonly tileSize: number;
  /** Water surface height in world units. Tiles below this are submerged. */
  seaLevel: number;
  /** Terrain height per tile. */
  readonly heights: Float32Array;
  /** {@link BiomeId} per tile. */
  readonly biomeIds: Uint8Array;
  /** Moisture in [0, 1] per tile. */
  readonly moisture: Float32Array;
  /** Slope as rise/run (tan of incline angle) per tile; 0 = flat. */
  readonly slope: Float32Array;
  /** Id into the water-body table per tile; {@link NO_WATER_BODY} if the tile is dry land. */
  readonly waterBodyId: Uint16Array;
}

/** Sentinel stored in {@link HeightfieldData.waterBodyId} for tiles that are not water. */
export const NO_WATER_BODY = 0 as const;

/** Allocate a zero-initialised {@link HeightfieldData}. */
export function createHeightfield(
  width: number,
  depth: number,
  tileSize = 1,
  seaLevel = 0,
): HeightfieldData {
  const n = width * depth;
  return {
    width,
    depth,
    tileSize,
    seaLevel,
    heights: new Float32Array(n),
    biomeIds: new Uint8Array(n),
    moisture: new Float32Array(n),
    slope: new Float32Array(n),
    waterBodyId: new Uint16Array(n),
  };
}

// ---------------------------------------------------------------------------
// Water bodies
// ---------------------------------------------------------------------------

/** Classification of a connected water body. */
export type WaterBodyKind = "ocean" | "sea" | "lake" | "pond" | "river";

/**
 * Metadata for one connected water body, recomputed at generation and after
 * terrain edits (god powers). Docks, ships and sea trade require
 * `areaTiles >= minSeaTiles`.
 */
export interface WaterBodyInfo {
  /** Unique id (never {@link NO_WATER_BODY}). */
  readonly id: number;
  readonly kind: WaterBodyKind;
  /** Number of tiles belonging to this body. */
  areaTiles: number;
  /** Surface height of the body in world units. */
  surfaceLevel: number;
  /** True if the body connects to the map edge / world ocean. */
  connectsToOcean: boolean;
  /** True if large enough for harbours, ships and sea trade. */
  navigable: boolean;
}

// ---------------------------------------------------------------------------
// Dirty chunks
// ---------------------------------------------------------------------------

/** What changed in a chunk, so consumers rebuild only what they need. */
export interface DirtyChunkFlags {
  heights: boolean;
  biomes: boolean;
  water: boolean;
  occupancy: boolean;
}

/** A chunk queued for rebuild after an edit. */
export interface DirtyChunk {
  readonly coord: ChunkCoord;
  readonly flags: DirtyChunkFlags;
}

/**
 * Queue of chunks invalidated by terrain edits (god powers, building
 * levelling, roads). The renderer drains it within a per-frame time budget.
 * Pushing the same chunk twice merges flags.
 */
export interface DirtyChunkQueue {
  /** Mark a chunk dirty (merging with an existing entry if present). */
  markDirty(coord: ChunkCoord, flags: Partial<DirtyChunkFlags>): void;
  /** Mark the chunk containing tile (x, z) dirty. */
  markTileDirty(x: number, z: number, flags: Partial<DirtyChunkFlags>): void;
  /** Number of pending chunks. */
  readonly size: number;
  /** Remove and return all pending chunks. */
  drain(): DirtyChunk[];
  /** Remove and return pending chunks until `budgetMs` is spent (rest stay queued). */
  drainBudget(budgetMs: number, now: () => number): DirtyChunk[];
  clear(): void;
}

// ---------------------------------------------------------------------------
// Terrain contract
// ---------------------------------------------------------------------------

/** Read/edit API that terrain generation, god powers and rendering agree on. */
export interface TerrainContract {
  readonly body: BodyId;
  readonly data: HeightfieldData;
  /** Chunks along X / Z. */
  readonly chunksX: number;
  readonly chunksZ: number;

  /** Bilinear-sampled terrain height at continuous tile coordinates. */
  sampleHeight(x: number, z: number): number;
  /** Tile index for integer tile coordinates, or -1 if out of bounds. */
  tileIndex(x: number, z: number): number;
  /** Chunk coordinate containing tile (x, z). */
  chunkOf(x: number, z: number): ChunkCoord;

  /** Water bodies keyed by id. */
  readonly waterBodies: ReadonlyMap<number, WaterBodyInfo>;
  /** Recompute water body ids/areas after terrain edits. */
  rebuildWaterBodies(): void;

  /** Chunks invalidated since last drain. */
  readonly dirty: DirtyChunkQueue;

  /** Events produced by terrain edits (e.g. `"terrain:chunk-dirty"`). */
  drainEvents(): SimEvent[];
}

/** Payload of a `"terrain:chunk-dirty"` {@link SimEvent}. */
export interface TerrainChunkDirtyPayload {
  readonly chunks: readonly ChunkCoord[];
}

/** Convert a tile coordinate to its chunk coordinate. */
export const tileToChunk = (t: number): number => Math.floor(t / CHUNK_SIZE);
