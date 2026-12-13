/**
 * Materials, terrain/water shaders and procedural textures.
 * Owner: Astro Tekstur & Materiale. Other agents: consume, do not edit.
 */
import type { PaletteConfig } from "../types.js";
import { DEFAULT_EARTH_PALETTE } from "./palette.js";

export type { PaletteConfig, MaterialStyle, BiomePaletteEntry, LinearRgb } from "../types.js";

export {
  DEFAULT_EARTH_PALETTE,
  EARTH_FOLIAGE,
  TERRAIN_LAYER,
  TERRAIN_LAYER_COUNT,
  srgbHexToLinear,
  srgbChannelToLinear,
  linearChannelToSrgb,
  scaleLinear,
  mixLinear,
  luminance,
  getBiomeEntry,
  findBiomeStyle,
  validatePalette,
} from "./palette.js";
export type { FoliageStyle, FoliageVariant, TerrainLayerName, TerrainLayerIndex } from "./palette.js";

export {
  createProceduralTextures,
  getDefaultProceduralTextures,
  disposeDefaultProceduralTextures,
  bakeTerrainLayers,
  bakeNoiseTile,
  tileableFbm,
  tileableWorley,
  periodicGradientNoise,
  hash2i,
  hash2f,
} from "./proceduralTextures.js";
export type {
  ProceduralTextureSet,
  ProceduralTextureOptions,
  TerrainLayerData,
  TerrainLayerBakeOptions,
  NoiseTileBakeOptions,
} from "./proceduralTextures.js";

export {
  TerrainMaterial,
  createTerrainMaterial,
  createTerrainBiomeAttributes,
  applyTerrainAttributes,
  setTerrainWaterLevel,
  updateTerrainAtmosphere,
  patchTerrainShader,
} from "./terrainMaterial.js";
export type { TerrainMaterialOptions, TerrainUniforms, TerrainBiomeAttributes } from "./terrainMaterial.js";

export {
  WaterMaterial,
  createWaterMaterial,
  updateWaterTime,
  updateWaterAtmosphere,
  patchWaterShader,
} from "./waterMaterial.js";
export type { WaterMaterialOptions, WaterUniforms } from "./waterMaterial.js";

export { FoliageMaterial, createFoliageMaterial, updateFoliageTime, patchFoliageShader } from "./foliageMaterial.js";
export type { FoliageMaterialOptions, FoliageUniforms } from "./foliageMaterial.js";

export {
  SUMMER_SEASON_UNIFORMS,
  SEASON_GLSL_COMMON,
  applySeasonToAll,
  applySeasonUniforms,
  clampSeasonUniforms,
  createSeasonUniformSet,
  isSeasonAware,
  readSeasonUniforms,
} from "./season.js";
export type { SeasonAware, SeasonUniformSet, SeasonUniforms } from "./season.js";

export { injectChunk, ShaderInjectionError, linearColor, linearVec3, stripGlslComments } from "./shaderUtils.js";

/** Registry of palettes keyed by {@link PaletteConfig.id}. Pre-filled with the default Earth palette. */
export const palettes = new Map<string, PaletteConfig>([[DEFAULT_EARTH_PALETTE.id, DEFAULT_EARTH_PALETTE]]);

/** True once real material implementations have landed. */
export const MATERIALS_IMPLEMENTED = true;
