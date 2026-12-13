/**
 * Sky, sun/day-night cycle, weather and atmospheric lighting.
 * Owner: Astro Vær & Atmosfære. Other agents: consume, do not edit.
 */
export type { AtmosphereState, WeatherKind } from "../types.js";
export type { AtmosphereProvider } from "./provider.js";
export {
  createAtmosphereSystem,
  snapToShadowTexel,
  type AtmosphereSystem,
  type AtmosphereSystemOptions,
} from "./system.js";
export {
  DEFAULT_TIME_OF_DAY,
  MAX_ENV_INTENSITY,
  MAX_HEMI_INTENSITY,
  MAX_MOON_INTENSITY,
  MAX_SUN_INTENSITY,
  SEASON_NAMES,
  SUMMER_DECLINATION_RAD,
  WINTER_DECLINATION_RAD,
  WEATHER_PRESETS,
  computeSeasonState,
  declinationForYear,
  evaluateAtmosphere,
  seasonVisualsForYear,
  kelvinToLinearRgb,
  moonDirectionAt,
  sunDirectionAt,
  sunKelvinForHeight,
  timeDistance,
  wrapTimeOfDay,
  type AtmosphereEvaluation,
  type SeasonName,
  type SeasonState,
  type SeasonVisuals,
  type Vec3,
  type WeatherPreset,
} from "./solar.js";
export {
  SeasonalWeatherSystem,
  SEASONAL_WEATHER_THRESHOLD,
  type SeasonalWeatherMode,
  type SeasonalWeatherOptions,
} from "./seasonalWeather.js";
export { applySkyUniforms, createSkyDome, createSkyMaterial, type SkyDome } from "./skyDome.js";

/** True once real atmosphere implementations have landed. */
export const ATMOSPHERE_IMPLEMENTED = true;
