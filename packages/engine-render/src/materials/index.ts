/**
 * Materials, terrain/water shaders and spline roads/bridges.
 * Owner: Astro Tekstur & Materiale. Other agents: consume, do not edit.
 *
 * Placeholder exports for Milestone 1 scaffolding.
 */
import type { PaletteConfig } from "../types.js";

export type { PaletteConfig, MaterialStyle, BiomePaletteEntry, LinearRgb } from "../types.js";

/** Registry of palettes keyed by `PaletteConfig.id`. Filled by the materials module. */
export const palettes = new Map<string, PaletteConfig>();

/** True once real material implementations have landed. */
export const MATERIALS_IMPLEMENTED = false;
