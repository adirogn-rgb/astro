/**
 * Wires @astro/engine-assets' batched buildings into SurfaceView (engine-render
 * cannot import engine-assets directly: that package already depends on it).
 */
import { DEFAULT_STYLE_PACKS, buildBatchedBuildingsMesh } from "@astro/engine-assets";
import type { SettlementBuildingsFactory } from "@astro/engine-render";

/** One merged mesh per 64×64 chunk (the demo village spans 1–4 chunks). */
export const createSettlementBuildings: SettlementBuildingsFactory = (placements, options) =>
  buildBatchedBuildingsMesh(placements, DEFAULT_STYLE_PACKS, {
    detailTier: options.detailTier,
    castShadow: options.castShadow,
    receiveShadow: true,
    chunkSize: 64,
  });
