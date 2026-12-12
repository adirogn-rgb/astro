/**
 * @astro/engine-assets — procedural 3D asset builders.
 * Owner: Astro 3D & Modeller.
 *
 * Planned: data-driven EraStylePack + CultureModifier, two-layer terrain
 * adaptation (plot levelling + plinth below y = 0), chunk-batched buildings +
 * InstancedMesh props, detailTier 0|1|2 LOD, Node asset-lint.
 */
import type { LinearRgb } from "@astro/engine-render";

/** Detail tier baked per primitive/module: 0 = silhouette, 1 = medium, 2 = close-up detail. */
export type DetailTier = 0 | 1 | 2;

/** Axis-aligned footprint of a building in tiles, plus its door position. */
export interface BuildingFootprint {
  readonly widthTiles: number;
  readonly depthTiles: number;
  /** Door position relative to the footprint origin, in tiles. */
  readonly door: { readonly x: number; readonly z: number };
}

/** Data-driven style profile for one era (placeholder shape, refined by Astro 3D & Modeller). */
export interface EraStylePack {
  readonly id: string;
  readonly palette: Readonly<Record<string, LinearRgb>>;
  readonly roofPitchDegrees: number;
  readonly eavesOverhang: number;
}

export const ENGINE_ASSETS_VERSION = "0.1.0";
