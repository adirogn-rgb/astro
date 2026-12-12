/**
 * @astro/engine-assets — procedural 3D asset builders.
 * Owner: Astro 3D & Modeller.
 *
 * Milestone 2A: data-driven EraStylePack + CultureModifier, procedural house
 * builder with two-layer slope plinth, baked AO + window emissive mask,
 * detailTier 0|1|2 LOD and chunk batching (1 draw call per chunk).
 */
export type { LinearRgb } from "@astro/engine-render";

/** Axis-aligned footprint of a building in tiles, plus its door position. */
export interface BuildingFootprint {
  readonly widthTiles: number;
  readonly depthTiles: number;
  /** Door position relative to the footprint origin, in tiles. */
  readonly door: { readonly x: number; readonly z: number };
}

export {
  BUILDING_LUMINANCE_FLOOR,
  BUILDING_TYPES,
  DEFAULT_ERA_IDS,
  WINDOW_STYLES,
  STYLE_PACK_STONE,
  STYLE_PACK_MEDIEVAL,
  STYLE_PACK_MODERN,
  DEFAULT_STYLE_PACKS,
  CULTURE_MODIFIERS,
  applyCultureModifier,
  validateStylePack,
} from "./stylePacks.js";
export type {
  DefaultEraId,
  EraId,
  BuildingType,
  RoofStyle,
  WindowStyle,
  EntranceStyle,
  EraPalette,
  RoofProfile,
  PlinthProfile,
  FacadeProfile,
  PropProfile,
  AoProfile,
  BuildingTypeProfile,
  EraStylePack,
  CultureModifier,
} from "./stylePacks.js";

export {
  DOOR_SIDES,
  DOOR_SIDE_ROTATION,
  PLINTH_MARGIN,
  HOUSE_TRIANGLE_BUDGET,
  buildHouseGeometry,
  triangleCount,
} from "./houseBuilder.js";
export type { DetailTier, DoorSide, HouseSpec, HouseBuildStats, BuiltHouseGeometry } from "./houseBuilder.js";

export {
  BatchedBuildingMaterial,
  createBatchedBuildingMaterial,
  buildBatchedBuildingsMesh,
  patchBuildingShader,
  BUILDING_VERTEX_PARS,
  BUILDING_VERTEX_MAIN,
  BUILDING_FRAGMENT_PARS,
  BUILDING_FRAGMENT_EMISSIVE,
} from "./chunkBatcher.js";
export type {
  BuildingPlacement,
  ChunkBatchOptions,
  BatchedBuildingMaterialOptions,
  BuildingUniforms,
  BuildingChunk,
  BatchedBuildings,
  BatchedBuildingsStats,
} from "./chunkBatcher.js";

export {
  HUMAN_HIP_Y,
  HUMAN_WAIST_Y,
  HUMAN_SHOULDER_Y,
  HUMAN_NECK_Y,
  HUMAN_PART_IDS,
  HUMAN_MODEL_HEIGHT,
  HUMAN_TRIANGLE_BUDGET,
  HUMAN_LUMINANCE_FLOOR,
  HUMAN_DEFAULT_COLORS,
  buildHumanModel,
  createHumanMaterial,
  createHumanRenderer,
} from "./humanBuilder.js";
export type { HumanModelOptions, HumanModelPart, BuiltHumanModel } from "./humanBuilder.js";

export {
  ANIMAL_TRIANGLE_BUDGET,
  ANIMAL_LUMINANCE_FLOOR,
  ANIMAL_DEFAULT_COLORS,
  buildAnimalModel,
  buildAllAnimalModels,
  createAnimalRenderer,
} from "./animalBuilder.js";
export type { AnimalModelOptions, AnimalModelPart, BuiltAnimalModel } from "./animalBuilder.js";

export const ENGINE_ASSETS_VERSION = "0.1.0";
