/**
 * 3D Earth globe with live seasons. Owner: Astro Tekstur & Materiale.
 */
export {
  latLonToVec3,
  vec3ToLatLon,
  latLonToUv,
  wrapLon,
  shortestLonDelta,
  solarDeclinationRad,
  seasonStateFromYearProgress,
  DEFAULT_GLOBE_PINS,
  NORDFJORD_PIN,
  EARTH_AXIAL_TILT_RAD,
} from "./types.js";
export type { GlobePin, GlobeSeason, GlobeSeasonState, GlobeViewOptions } from "./types.js";

export { bakeContinentMap, bakeContinentData, sphereFbm } from "./continentMap.js";
export type { ContinentMap, ContinentMapOptions, ContinentSample } from "./continentMap.js";

export {
  createGlobeMaterial,
  createCloudMaterial,
  createAtmosphereMaterial,
  createMoonMaterial,
  createStarMaterial,
  createWaterMaterial,
  GLOBE_SHADER_SOURCES,
  GLOBE_NOISE_GLSL,
} from "./globeMaterial.js";
export type {
  GlobeMaterialOptions,
  GlobeUniforms,
  GlobeShaderMaterial,
  CloudShaderMaterial,
  AtmosphereShaderMaterial,
  MoonShaderMaterial,
  StarShaderMaterial,
  WaterShaderMaterial,
} from "./globeMaterial.js";

export {
  GlobeView,
  GLOBE_EARTH_RADIUS,
  GLOBE_CLOUD_RADIUS,
  GLOBE_ATMOSPHERE_RADIUS,
  GLOBE_MOON_DISTANCE,
  GLOBE_MOON_RADIUS,
  GLOBE_MAX_DRAW_CALLS,
  GLOBE_EXPLOSION_SCALE,
} from "./globeView.js";

export {
  GLOBE_RELIEF,
  terrainRadiusFromElevation,
  terrainRadiusAt,
  sampleElevation,
  buildReliefSphereGeometry,
  reliefStats,
} from "./terrainRelief.js";

export {
  GLOBE_TREE_COUNT,
  GLOBE_TREE_MIN,
  GLOBE_TREE_MAX,
  GLOBE_TREE_HEIGHT,
  GLOBE_SETTLEMENT_UNIT,
  createGlobeTreeGeometry,
  placeGlobeTrees,
  seasonalTreeColor,
  createSettlementGeometry,
  createSettlementGlowTexture,
  createGlobeFeatureMeshes,
  applyTreeSeason,
  nightFactorAt,
} from "./globeFeatures.js";
export type { GlobeTreeInstance, GlobeFeatureMeshes } from "./globeFeatures.js";

export {
  ExplosionVfxManager,
  EXPLOSION_MAX_ACTIVE,
  EXPLOSION_SMOKE_PUFFS,
  EXPLOSION_MAX_DRAW_CALLS,
  EXPLOSION_DURATION,
} from "./explosionVfx.js";
export type { ExplosionVfxOptions } from "./explosionVfx.js";

export { composeShaderForValidation, resolveShaderIncludes } from "./shaderValidation.js";
