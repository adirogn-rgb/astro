/**
 * @astro/engine-render — shared rendering contracts.
 *
 * Ownership (so specialist agents never touch each other's files):
 * - `SceneView`, `RenderBudget`, `CameraState` — Astro Engine (engine-render core).
 * - `PaletteConfig` — consumed/implemented by `materials/` (Astro Tekstur & Materiale).
 * - `AtmosphereState` — produced by `atmosphere/` (Astro Vær & Atmosfære), read by materials/lighting.
 */
import type * as THREE from "three";
import type { BodyId, ZoneId } from "@astro/engine-core";
import type { ChunkCoord, ChunkLod } from "@astro/engine-world";

// ---------------------------------------------------------------------------
// Budget
// ---------------------------------------------------------------------------

export type DeviceTier = "mobile" | "desktop";

/**
 * Hard per-frame rendering limits. Mobile defaults (locked by Astro Engine):
 * < 60 draw calls, < 150k visible triangles, DPR ≤ 1.5–2.0, one 1024² shadow
 * cascade, 800–1200 full individual instances (3000+ on desktop).
 */
export interface RenderBudget {
  readonly tier: DeviceTier;
  readonly maxDrawCalls: number;
  readonly maxVisibleTriangles: number;
  /** Device pixel ratio clamp: [min, max]. */
  readonly dprRange: readonly [min: number, max: number];
  readonly shadowMapSize: number;
  readonly shadowCascades: number;
  readonly maxFullDetailInstances: number;
  /** Milliseconds per frame allowed for rebuilding dirty chunk meshes. */
  readonly chunkRebuildBudgetMs: number;
}

export const MOBILE_RENDER_BUDGET: RenderBudget = {
  tier: "mobile",
  maxDrawCalls: 60,
  maxVisibleTriangles: 150_000,
  dprRange: [1, 1.5],
  shadowMapSize: 1024,
  shadowCascades: 1,
  maxFullDetailInstances: 1200,
  chunkRebuildBudgetMs: 2,
};

export const DESKTOP_RENDER_BUDGET: RenderBudget = {
  tier: "desktop",
  maxDrawCalls: 300,
  maxVisibleTriangles: 1_500_000,
  dprRange: [1, 2],
  shadowMapSize: 2048,
  shadowCascades: 3,
  maxFullDetailInstances: 4000,
  chunkRebuildBudgetMs: 4,
};

// ---------------------------------------------------------------------------
// Camera
// ---------------------------------------------------------------------------

export type CameraMode = "surface" | "solar-system";

/** Plain-data camera description shared by input handling, views and UI. */
export interface CameraState {
  readonly mode: CameraMode;
  /** Point the camera looks at / orbits, in view world units. */
  target: { x: number; y: number; z: number };
  /** Distance from target to camera. */
  distance: number;
  /** Yaw around the vertical axis, radians. */
  yaw: number;
  /** Pitch above the horizon, radians (clamped per mode, zoom-dependent on surface). */
  pitch: number;
  fovDegrees: number;
  near: number;
  far: number;
}

// ---------------------------------------------------------------------------
// Scene views
// ---------------------------------------------------------------------------

/** Per-frame timing passed to views. */
export interface FrameContext {
  /** Seconds since the previous rendered frame. */
  readonly deltaSeconds: number;
  /** Seconds since renderer start. */
  readonly elapsedSeconds: number;
  /** Interpolation factor [0, 1) between the previous and next sim tick. */
  readonly alpha: number;
  /** Current simulation tick. */
  readonly tick: number;
  readonly budget: RenderBudget;
}

/** Size of the drawing surface in CSS pixels. */
export interface ViewportSize {
  readonly width: number;
  readonly height: number;
  readonly dpr: number;
}

/**
 * A renderable view (e.g. `SurfaceView`, future `SolarSystemView`).
 * All views share ONE `THREE.WebGLRenderer`, resource/shader cache and lighting
 * pipeline owned by engine-render; a view only owns its scene graph contents.
 */
export interface SceneView {
  readonly id: string;
  readonly zone: ZoneId;
  /** Attach to the shared renderer; create GPU resources. */
  mount(renderer: THREE.WebGLRenderer, viewport: ViewportSize): void;
  /** Advance animations / sync from simulation state. */
  update(frame: FrameContext): void;
  /** Draw into the renderer's current target. */
  render(renderer: THREE.WebGLRenderer, frame: FrameContext): void;
  /** Handle canvas resize. */
  resize(viewport: ViewportSize): void;
  /** Release GPU resources owned by this view. */
  dispose(): void;
}

/** Chunk render request produced by culling, consumed by the terrain mesh system. */
export interface ChunkRenderRequest {
  readonly coord: ChunkCoord;
  readonly lod: ChunkLod;
}

// ---------------------------------------------------------------------------
// Palette (owned conceptually by Astro Tekstur & Materiale)
// ---------------------------------------------------------------------------

/** Linear-space RGB colour, each channel in [0, 1]. */
export type LinearRgb = readonly [r: number, g: number, b: number];

/** Surface response for one material type. */
export interface MaterialStyle {
  readonly albedo: LinearRgb;
  readonly roughness: number;
  readonly metalness: number;
  /** Optional emissive colour (e.g. night window glow). */
  readonly emissive?: LinearRgb;
  readonly emissiveIntensity?: number;
}

/** Terrain/biome surface look. */
export interface BiomePaletteEntry {
  readonly ground: MaterialStyle;
  /** Colour blended in where the terrain is steep (triplanar rock). */
  readonly steep?: MaterialStyle;
  /** Index of the baked procedural tile in the shared `DataArrayTexture`. */
  readonly textureLayer?: number;
}

/**
 * Single data-driven palette for biomes, water, roads and buildings, so terrain
 * and 3D models never diverge. One palette per body/era combination.
 */
export interface PaletteConfig {
  readonly id: string;
  readonly body: BodyId;
  /** Keyed by `BiomeId` numeric value. */
  readonly biomes: Readonly<Record<number, BiomePaletteEntry>>;
  readonly water: {
    readonly shallow: LinearRgb;
    readonly deep: LinearRgb;
    readonly foam: LinearRgb;
    /** Beer-Lambert absorption coefficients per channel. */
    readonly absorption: LinearRgb;
    readonly roughness: number;
  };
  /** Keyed by road era/material id, e.g. `"dirt"`, `"cobble"`, `"asphalt"`. */
  readonly roads: Readonly<Record<string, MaterialStyle>>;
  /** Keyed by building material id, e.g. `"thatch"`, `"timber"`, `"stone"`, `"dome"`. */
  readonly buildings: Readonly<Record<string, MaterialStyle>>;
  readonly toneMapping: {
    readonly exposure: number;
  };
}

// ---------------------------------------------------------------------------
// Atmosphere (owned conceptually by Astro Vær & Atmosfære)
// ---------------------------------------------------------------------------

export type WeatherKind = "clear" | "cloudy" | "overcast" | "rain" | "storm" | "snow" | "fog" | "dust-storm";

/**
 * Snapshot of sky, sun and weather for one body at one moment. Produced by
 * `atmosphere/` and read by lighting, terrain/water materials and UI.
 * Directions are unit vectors in world space.
 */
export interface AtmosphereState {
  readonly body: BodyId;
  /** 0 = midnight, 0.25 = sunrise, 0.5 = noon, 0.75 = sunset. */
  readonly timeOfDay: number;
  readonly sunDirection: { readonly x: number; readonly y: number; readonly z: number };
  readonly sunColor: LinearRgb;
  readonly sunIntensity: number;
  readonly moonDirection?: { readonly x: number; readonly y: number; readonly z: number };
  readonly ambientSkyColor: LinearRgb;
  readonly ambientGroundColor: LinearRgb;
  readonly horizonColor: LinearRgb;
  readonly zenithColor: LinearRgb;
  readonly weather: WeatherKind;
  /** Cloud coverage in [0, 1]. */
  readonly cloudCover: number;
  /** Precipitation intensity in [0, 1]. */
  readonly precipitation: number;
  /** Wind direction (unit, XZ) and speed. */
  readonly wind: { readonly x: number; readonly z: number; readonly speed: number };
  readonly fog: {
    readonly color: LinearRgb;
    /** Exponential fog density; 0 = no fog. */
    readonly density: number;
  };
  /** Wetness of surfaces in [0, 1] (rain-soaked ground darkens). */
  readonly surfaceWetness: number;
  /** Snow coverage in [0, 1]. */
  readonly snowCover: number;
}
