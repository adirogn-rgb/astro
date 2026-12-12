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
  WEATHER_PRESETS,
  evaluateAtmosphere,
  kelvinToLinearRgb,
  moonDirectionAt,
  sunDirectionAt,
  sunKelvinForHeight,
  timeDistance,
  wrapTimeOfDay,
  type AtmosphereEvaluation,
  type Vec3,
  type WeatherPreset,
} from "./solar.js";
export { applySkyUniforms, createSkyDome, createSkyMaterial, type SkyDome } from "./skyDome.js";

/** True once real atmosphere implementations have landed. */
export const ATMOSPHERE_IMPLEMENTED = true;
