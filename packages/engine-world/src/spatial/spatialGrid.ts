/**
 * SpatialGrid — authoritative per-tile occupancy / reservation layer for
 * settlements, roads, bridges, docks and farms.
 *
 * Headless (no Three.js / DOM). All per-tile arrays are row-major with index
 * `z * width + x`, matching {@link HeightfieldData}.
 *
 * Coordinate model (same as engine-render's terrain mesh): tile (x, z) is the
 * terrain vertex at world position `(x * tileSize, heights[i], z * tileSize)`
 * and owns the world square `[(x - 0.5) * tileSize, (x + 0.5) * tileSize]` (same on Z).
 */
import {
  NO_WATER_BODY, type HeightfieldData, type WaterBodyInfo,
} from "../types.js";

// ---------------------------------------------------------------------------
// Shared spatial value types
// ---------------------------------------------------------------------------

/** Plain world-space 3D vector (Y up). */
export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

/** Integer tile coordinate. */
export interface TileCoord {
  readonly x: number;
  readonly z: number;
}

/** Axis-aligned tile rectangle: tiles `x .. x + width - 1` by `z .. z + depth - 1`. */
export interface TileRect {
  readonly x: number;
  readonly z: number;
  readonly width: number;
  readonly depth: number;
}

/** A footprint is either a tile rectangle or an explicit list of tiles. */
export type Footprint = TileRect | readonly TileCoord[];

// ---------------------------------------------------------------------------
// Flags & constants
// ---------------------------------------------------------------------------

/** Occupancy bit flags stored in {@link SpatialGrid.occupancyMask}. */
export const OccupancyFlag = {
  NONE: 0,
  BUILDING: 1 << 0,
  ROAD: 1 << 1,
  BRIDGE: 1 << 2,
  DOCK: 1 << 3,
  FARM: 1 << 4,
  /** Terrain flag: tile is part of a water body (set at construction). */
  WATER: 1 << 5,
  /** Terrain flag: tile slope exceeds `steepSlope` (set at construction). */
  STEEP: 1 << 6,
} as const;
/** One occupancy flag value. */
export type OccupancyFlagValue = (typeof OccupancyFlag)[keyof typeof OccupancyFlag];

/** Flags that represent something built/reserved on a tile (as opposed to terrain flags). */
export const RESERVATION_FLAGS =
  OccupancyFlag.BUILDING | OccupancyFlag.ROAD | OccupancyFlag.BRIDGE | OccupancyFlag.DOCK | OccupancyFlag.FARM;

/** Minimum water-body area (tiles) for docks / harbours. Matches {@link Terrain} `minSeaTiles` default. */
export const MIN_SEA_TILES = 200;
/** Minimum Euclidean tile distance between two dock tiles. */
export const MIN_DOCK_SPACING_TILES = 6;
/** Default slope (rise/run) above which a tile is flagged {@link OccupancyFlag.STEEP}. */
export const DEFAULT_STEEP_SLOPE = 1.6;
/** Owner id stored for unowned tiles. */
export const NO_OWNER = -1;
/** Water-body id stored for dry land in {@link SpatialGrid.waterBodyId}. */
export const NO_WATER = -1;

/** Minimal terrain surface the grid can be built from. {@link Terrain} satisfies it. */
export interface SpatialTerrainSource {
  readonly data: HeightfieldData;
  /** Optional water-body metadata (kind is used to reject rivers/ponds for docks). */
  readonly waterBodies?: ReadonlyMap<number, WaterBodyInfo>;
  /** Optional per-tile water surface height (Terrain.waterSurface). */
  readonly waterSurface?: Float32Array;
}

export interface SpatialGridOptions {
  /** Default {@link MIN_SEA_TILES}. */
  minSeaTiles?: number;
  /** Default {@link MIN_DOCK_SPACING_TILES}. */
  minDockSpacingTiles?: number;
  /** Default {@link DEFAULT_STEEP_SLOPE}. */
  steepSlope?: number;
}

export interface ReserveOptions {
  /** Allow the reservation on STEEP tiles (default false; bridges always ignore STEEP). */
  ignoreSteep?: boolean;
  /** Allow the reservation on WATER tiles (default false; bridges always may). */
  allowWater?: boolean;
  /**
   * Allow sharing tiles that already carry the same flag (default true for
   * ROAD and BRIDGE so streets can merge; always false for BUILDING/FARM/DOCK).
   */
  allowSameFlag?: boolean;
}

export interface DockOptions {
  minSeaTiles?: number;
  minDockSpacingTiles?: number;
}

/** Direction from a coastal tile out to navigable water. */
export interface SeaDirection {
  /** Unit step towards the water (-1, 0 or 1 per axis; 4-neighbour). */
  readonly dx: number;
  readonly dz: number;
  /** Yaw in radians, `Math.atan2(dx, dz)` (0 = +Z, PI/2 = +X). */
  readonly angle: number;
  readonly waterBodyId: number;
  readonly areaTiles: number;
}

const DIR4: readonly (readonly [number, number])[] = [[0, -1], [1, 0], [0, 1], [-1, 0]];

/** True if the footprint is a {@link TileRect}. */
export function isTileRect(f: Footprint): f is TileRect {
  return !Array.isArray(f);
}

/** Expand a footprint into its tiles (row-major for rectangles). */
export function footprintTiles(f: Footprint): TileCoord[] {
  if (!isTileRect(f)) return (f as readonly TileCoord[]).slice();
  const out: TileCoord[] = [];
  for (let z = f.z; z < f.z + f.depth; z++) for (let x = f.x; x < f.x + f.width; x++) out.push({ x, z });
  return out;
}

// ---------------------------------------------------------------------------
// SpatialGrid
// ---------------------------------------------------------------------------

export class SpatialGrid {
  readonly width: number;
  readonly depth: number;
  readonly tileSize: number;
  readonly seaLevel: number;
  readonly minSeaTiles: number;
  readonly minDockSpacingTiles: number;
  readonly steepSlope: number;
  /** {@link OccupancyFlag} bits per tile. */
  readonly occupancyMask: Uint16Array;
  /** Reservation owner per tile ({@link NO_OWNER} if none). */
  readonly ownerId: Int32Array;
  /** Slope (rise/run) per tile, copied from the terrain. */
  readonly slope: Float32Array;
  /** Water-body id per tile ({@link NO_WATER} for land). Ids match the terrain's water bodies when present. */
  readonly waterBodyId: Int32Array;
  /** Exact tile count per water-body id. */
  readonly waterBodyAreas: ReadonlyMap<number, number>;
  /** Water-body kind per id when the terrain provides metadata. */
  readonly waterBodyKinds: ReadonlyMap<number, WaterBodyInfo["kind"]>;
  /**
   * Height per tile used for sampling (a private copy of the terrain heights;
   * settlement grading may adjust it without touching the terrain).
   */
  readonly heights: Float32Array;
  /** Water surface height per tile (terrain height on dry land). */
  readonly waterSurface: Float32Array;

  constructor(source: SpatialTerrainSource, options: SpatialGridOptions = {}) {
    const data = source.data;
    const w = data.width, d = data.depth, n = w * d;
    this.width = w;
    this.depth = d;
    this.tileSize = data.tileSize;
    this.seaLevel = data.seaLevel;
    this.minSeaTiles = options.minSeaTiles ?? MIN_SEA_TILES;
    this.minDockSpacingTiles = options.minDockSpacingTiles ?? MIN_DOCK_SPACING_TILES;
    this.steepSlope = options.steepSlope ?? DEFAULT_STEEP_SLOPE;
    this.occupancyMask = new Uint16Array(n);
    this.ownerId = new Int32Array(n).fill(NO_OWNER);
    this.slope = new Float32Array(n);
    this.waterBodyId = new Int32Array(n).fill(NO_WATER);
    this.heights = new Float32Array(data.heights);
    this.waterSurface = new Float32Array(n);

    // Slope: reuse terrain slope when populated, else central differences.
    let hasSlope = false;
    for (let i = 0; i < n; i++) if (data.slope[i] !== 0) { hasSlope = true; break; }
    if (hasSlope) this.slope.set(data.slope);
    else this.computeSlope();

    // Water bodies: reuse terrain ids when populated, else flood-fill below sea level.
    const areas = new Map<number, number>();
    const kinds = new Map<number, WaterBodyInfo["kind"]>();
    let hasWater = false;
    for (let i = 0; i < n; i++) if (data.waterBodyId[i] !== NO_WATER_BODY) { hasWater = true; break; }
    if (hasWater) {
      for (let i = 0; i < n; i++) {
        const id = data.waterBodyId[i]!;
        if (id === NO_WATER_BODY) continue;
        this.waterBodyId[i] = id;
        areas.set(id, (areas.get(id) ?? 0) + 1);
      }
      if (source.waterBodies) for (const [id, info] of source.waterBodies) if (areas.has(id)) kinds.set(id, info.kind);
    } else {
      this.floodFillWater(areas);
    }
    this.waterBodyAreas = areas;
    this.waterBodyKinds = kinds;

    for (let i = 0; i < n; i++) {
      const water = this.waterBodyId[i] !== NO_WATER;
      const h = this.heights[i]!;
      this.waterSurface[i] = water
        ? Math.max(h, source.waterSurface ? source.waterSurface[i]! : this.seaLevel)
        : h;
      let m: number = OccupancyFlag.NONE;
      if (water) m |= OccupancyFlag.WATER;
      if (this.slope[i]! > this.steepSlope) m |= OccupancyFlag.STEEP;
      this.occupancyMask[i] = m;
    }
  }

  private computeSlope(): void {
    const w = this.width, d = this.depth, inv = 1 / (2 * this.tileSize);
    for (let z = 0; z < d; z++) for (let x = 0; x < w; x++) {
      const dx = (this.heightAt(x + 1, z) - this.heightAt(x - 1, z)) * inv;
      const dz = (this.heightAt(x, z + 1) - this.heightAt(x, z - 1)) * inv;
      this.slope[z * w + x] = Math.sqrt(dx * dx + dz * dz);
    }
  }

  /** Deterministic 4-connected flood fill of tiles below sea level (ids from 1, scan order). */
  private floodFillWater(areas: Map<number, number>): void {
    const w = this.width, d = this.depth, n = w * d;
    const q = new Int32Array(n);
    let next = 1;
    for (let s = 0; s < n; s++) {
      if (this.waterBodyId[s] !== NO_WATER || !(this.heights[s]! < this.seaLevel)) continue;
      const id = next++;
      let qh = 0, qt = 0, area = 0;
      q[qt++] = s; this.waterBodyId[s] = id;
      while (qh < qt) {
        const i = q[qh++]!;
        area++;
        const x = i % w, z = (i - x) / w;
        for (const [dx, dz] of DIR4) {
          const nx = x + dx, nz = z + dz;
          if (nx < 0 || nz < 0 || nx >= w || nz >= d) continue;
          const j = nz * w + nx;
          if (this.waterBodyId[j] === NO_WATER && this.heights[j]! < this.seaLevel) { this.waterBodyId[j] = id; q[qt++] = j; }
        }
      }
      areas.set(id, area);
    }
  }

  // -------------------------------------------------------------------------
  // Read helpers
  // -------------------------------------------------------------------------

  inBounds(x: number, z: number): boolean {
    return Number.isInteger(x) && Number.isInteger(z) && x >= 0 && z >= 0 && x < this.width && z < this.depth;
  }
  /** Tile index or -1 when out of bounds. */
  index(x: number, z: number): number {
    return this.inBounds(x, z) ? z * this.width + x : -1;
  }
  getMask(x: number, z: number): number {
    const i = this.index(x, z);
    return i < 0 ? 0 : this.occupancyMask[i]!;
  }
  hasFlag(x: number, z: number, flags: number): boolean {
    return (this.getMask(x, z) & flags) !== 0;
  }
  getOwner(x: number, z: number): number {
    const i = this.index(x, z);
    return i < 0 ? NO_OWNER : this.ownerId[i]!;
  }
  getSlope(x: number, z: number): number {
    const i = this.index(x, z);
    return i < 0 ? Infinity : this.slope[i]!;
  }
  getWaterBodyId(x: number, z: number): number {
    const i = this.index(x, z);
    return i < 0 ? NO_WATER : this.waterBodyId[i]!;
  }
  /** Tile count of a water body (0 for unknown ids / land). */
  getWaterBodyArea(id: number): number {
    return this.waterBodyAreas.get(id) ?? 0;
  }
  isWater(x: number, z: number): boolean {
    return this.hasFlag(x, z, OccupancyFlag.WATER);
  }
  /** True if the body is big enough (and not a river/pond) for docks and ships. */
  isNavigableBody(id: number, minSeaTiles = this.minSeaTiles): boolean {
    if (id === NO_WATER) return false;
    const kind = this.waterBodyKinds.get(id);
    if (kind === "river" || kind === "pond") return false;
    return this.getWaterBodyArea(id) >= minSeaTiles;
  }
  /** Height at an integer tile, clamped to the map. */
  heightAt(x: number, z: number): number {
    const xi = x < 0 ? 0 : x >= this.width ? this.width - 1 : x | 0;
    const zi = z < 0 ? 0 : z >= this.depth ? this.depth - 1 : z | 0;
    return this.heights[zi * this.width + xi]!;
  }
  /** Bilinear height at continuous tile coordinates (clamped). */
  sampleHeight(x: number, z: number): number {
    const x0 = Math.floor(x), z0 = Math.floor(z);
    const fx = x - x0, fz = z - z0;
    const a = this.heightAt(x0, z0), b = this.heightAt(x0 + 1, z0);
    const c = this.heightAt(x0, z0 + 1), e = this.heightAt(x0 + 1, z0 + 1);
    return (a + (b - a) * fx) * (1 - fz) + (c + (e - c) * fx) * fz;
  }
  /** World position of a tile (terrain vertex). */
  tileToWorld(x: number, z: number): Vec3 {
    return { x: x * this.tileSize, y: this.sampleHeight(x, z), z: z * this.tileSize };
  }
  /** Nearest tile for a world position (may be out of bounds; check {@link inBounds}). */
  worldToTile(wx: number, wz: number): TileCoord {
    return { x: Math.round(wx / this.tileSize), z: Math.round(wz / this.tileSize) };
  }

  // -------------------------------------------------------------------------
  // Reservations
  // -------------------------------------------------------------------------

  /**
   * Can `flag` (one of BUILDING/ROAD/BRIDGE/DOCK/FARM) be reserved on every tile?
   *
   * Rules (guaranteeing zero overlap between houses, roads, bridges, docks, farms):
   * - every tile in bounds, no duplicate tiles;
   * - no other reservation flag present; ROAD may share ROAD tiles and BRIDGE
   *   may share BRIDGE tiles (merging streets) unless `allowSameFlag: false`;
   * - WATER only for BRIDGE (or `allowWater`); STEEP never except BRIDGE (or `ignoreSteep`).
   */
  canReserveFootprint(footprint: Footprint, flag: number, options: ReserveOptions = {}): boolean {
    if (!isSingleReservationFlag(flag)) return false;
    const tiles = footprintTiles(footprint);
    if (tiles.length === 0) return false;
    const isBridge = flag === OccupancyFlag.BRIDGE;
    const shareable = flag === OccupancyFlag.ROAD || isBridge;
    const allowSame = shareable && (options.allowSameFlag ?? true);
    const allowWater = isBridge || (options.allowWater ?? false);
    const ignoreSteep = isBridge || (options.ignoreSteep ?? false);
    const seen = new Set<number>();
    for (const t of tiles) {
      const i = this.index(t.x, t.z);
      if (i < 0 || seen.has(i)) return false;
      seen.add(i);
      const m = this.occupancyMask[i]!;
      const blocking = RESERVATION_FLAGS & ~(allowSame ? flag : 0);
      if ((m & blocking) !== 0) return false;
      if (!allowWater && (m & OccupancyFlag.WATER) !== 0) return false;
      if (!ignoreSteep && (m & OccupancyFlag.STEEP) !== 0) return false;
    }
    return true;
  }

  /**
   * Atomically reserve a footprint. Returns false (writing nothing) if
   * {@link canReserveFootprint} fails. Tiles already carrying the same shareable
   * flag keep their original owner.
   */
  reserveFootprint(footprint: Footprint, flag: number, ownerId: number, options: ReserveOptions = {}): boolean {
    if (!this.canReserveFootprint(footprint, flag, options)) return false;
    for (const t of footprintTiles(footprint)) {
      const i = t.z * this.width + t.x;
      const m = this.occupancyMask[i]!;
      if ((m & flag) === 0) { this.occupancyMask[i] = m | flag; this.ownerId[i] = ownerId; }
    }
    return true;
  }

  /**
   * Clear `flag` on the footprint. With `ownerId`, only tiles owned by it are
   * released. Terrain flags (WATER/STEEP) are never cleared. Returns tiles released.
   */
  releaseFootprint(footprint: Footprint, flag: number, ownerId?: number): number {
    const clear = flag & RESERVATION_FLAGS;
    let released = 0;
    for (const t of footprintTiles(footprint)) {
      const i = this.index(t.x, t.z);
      if (i < 0) continue;
      const m = this.occupancyMask[i]!;
      if ((m & clear) === 0) continue;
      if (ownerId !== undefined && this.ownerId[i] !== ownerId) continue;
      const nm = m & ~clear;
      this.occupancyMask[i] = nm;
      if ((nm & RESERVATION_FLAGS) === 0) this.ownerId[i] = NO_OWNER;
      released++;
    }
    return released;
  }

  // -------------------------------------------------------------------------
  // Docks
  // -------------------------------------------------------------------------

  /**
   * Best 4-neighbour direction from a tile to navigable water (largest body
   * first, then N/E/S/W order), or null if none.
   */
  seaDirection(x: number, z: number, minSeaTiles = this.minSeaTiles): SeaDirection | null {
    let best: SeaDirection | null = null;
    for (const [dx, dz] of DIR4) {
      const id = this.getWaterBodyId(x + dx, z + dz);
      if (!this.isNavigableBody(id, minSeaTiles)) continue;
      const area = this.getWaterBodyArea(id);
      if (!best || area > best.areaTiles) best = { dx, dz, angle: Math.atan2(dx, dz), waterBodyId: id, areaTiles: area };
    }
    return best;
  }

  /**
   * A dock sits on a dry, free, non-steep coastal land tile that 4-borders a
   * water body with `areaTiles >= minSeaTiles` (never rivers or ponds) and is
   * at least `minDockSpacingTiles` (Euclidean) from every existing DOCK tile.
   */
  canPlaceDock(tileX: number, tileZ: number, options: DockOptions = {}): boolean {
    const i = this.index(tileX, tileZ);
    if (i < 0) return false;
    const m = this.occupancyMask[i]!;
    if ((m & (RESERVATION_FLAGS | OccupancyFlag.WATER | OccupancyFlag.STEEP)) !== 0) return false;
    if (!this.seaDirection(tileX, tileZ, options.minSeaTiles ?? this.minSeaTiles)) return false;
    const spacing = options.minDockSpacingTiles ?? this.minDockSpacingTiles;
    const r = Math.ceil(spacing);
    for (let z = tileZ - r; z <= tileZ + r; z++) for (let x = tileX - r; x <= tileX + r; x++) {
      if (!this.hasFlag(x, z, OccupancyFlag.DOCK)) continue;
      if (Math.hypot(x - tileX, z - tileZ) < spacing) return false;
    }
    return true;
  }

  /** All tiles carrying any of `flags`, in index order. */
  tilesWithFlag(flags: number): TileCoord[] {
    const out: TileCoord[] = [];
    for (let i = 0; i < this.occupancyMask.length; i++) {
      if ((this.occupancyMask[i]! & flags) !== 0) out.push({ x: i % this.width, z: Math.floor(i / this.width) });
    }
    return out;
  }
}

/** True if `flag` is exactly one of BUILDING/ROAD/BRIDGE/DOCK/FARM. */
export function isSingleReservationFlag(flag: number): boolean {
  return flag !== 0 && (flag & RESERVATION_FLAGS) === flag && (flag & (flag - 1)) === 0;
}
