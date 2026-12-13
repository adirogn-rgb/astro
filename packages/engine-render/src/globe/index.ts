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
} from "./globeMaterial.js";

export {
  GlobeView,
  GLOBE_EARTH_RADIUS,
  GLOBE_CLOUD_RADIUS,
  GLOBE_ATMOSPHERE_RADIUS,
  GLOBE_MOON_DISTANCE,
  GLOBE_MOON_RADIUS,
} from "./globeView.js";

export { composeShaderForValidation, resolveShaderIncludes } from "./shaderValidation.js";
