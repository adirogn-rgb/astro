/**
 * Pure, WebGL-free day/night maths for the atmosphere module: sun/moon paths,
 * colour temperature, sky/fog colour curves and ACES-safe light intensities.
 * Owner: Astro Vær & Atmosfære.
 *
 * Coordinate convention (matches three.js): +Y up, +X east, +Z south.
 * Time of day: 0 = midnight, 0.25 = sunrise (east), 0.5 = noon, 0.75 = sunset (west).
 */
import type { LinearRgb, WeatherKind } from "../types.js";

export interface Vec3 {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}

/** Comfortable mid-morning sun. */
export const DEFAULT_TIME_OF_DAY = 0.32;
/** Site latitude used for the sun arc (noon elevation = 90° − latitude ≈ 52°). */
export const SITE_LATITUDE_RAD = (38 * Math.PI) / 180;
/** Small yaw so shadows never run exactly along world/grid axes. */
export const SUN_AZIMUTH_SKEW_RAD = (11 * Math.PI) / 180;

/** Upper bounds that keep snow and water glints from clipping under ACESFilmicToneMapping. */
export const MAX_SUN_INTENSITY = 3.0;
export const MAX_MOON_INTENSITY = 0.35;
export const MAX_HEMI_INTENSITY = 1.1;
export const MAX_ENV_INTENSITY = 1.0;

const TAU = Math.PI * 2;

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------

export const clamp01 = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : v);
export const smoothstep = (e0: number, e1: number, x: number): number => {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};
const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
export const mixRgb = (a: LinearRgb, b: LinearRgb, t: number): LinearRgb => [
  lerp(a[0], b[0], t),
  lerp(a[1], b[1], t),
  lerp(a[2], b[2], t),
];
const scaleRgb = (a: LinearRgb, s: number): LinearRgb => [a[0] * s, a[1] * s, a[2] * s];
const lumaOf = (c: LinearRgb): number => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
const desaturate = (c: LinearRgb, amount: number): LinearRgb => {
  const l = lumaOf(c);
  return mixRgb(c, [l, l, l], amount);
};
const normalize = (x: number, y: number, z: number): Vec3 => {
  const len = Math.hypot(x, y, z) || 1;
  return { x: x / len, y: y / len, z: z / len };
};

/** Wraps any finite time to [0, 1); non-finite input falls back to the default. */
export function wrapTimeOfDay(t: number): number {
  if (!Number.isFinite(t)) return DEFAULT_TIME_OF_DAY;
  const w = ((t % 1) + 1) % 1;
  return w >= 1 ? 0 : w;
}

/** Shortest distance between two times on the 24 h circle, in [0, 0.5]. */
export function timeDistance(a: number, b: number): number {
  const d = Math.abs(wrapTimeOfDay(a) - wrapTimeOfDay(b));
  return d > 0.5 ? 1 - d : d;
}

function arcDirection(angle: number, latitude: number, skew: number): Vec3 {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  // Rising in the east (+X), culminating towards the south (+Z), setting in the west.
  const x = c;
  const y = s * Math.cos(latitude);
  const z = s * Math.sin(latitude);
  const ck = Math.cos(skew);
  const sk = Math.sin(skew);
  return normalize(x * ck + z * sk, y, -x * sk + z * ck);
}

/** Unit vector pointing from the ground towards the sun. */
export function sunDirectionAt(timeOfDay: number): Vec3 {
  const t = wrapTimeOfDay(timeOfDay);
  return arcDirection(TAU * (t - 0.25), SITE_LATITUDE_RAD, SUN_AZIMUTH_SKEW_RAD);
}

/** Unit vector towards the moon: roughly opposite the sun on a slightly lower arc. */
export function moonDirectionAt(timeOfDay: number): Vec3 {
  const t = wrapTimeOfDay(timeOfDay);
  return arcDirection(TAU * (t - 0.25) + Math.PI, SITE_LATITUDE_RAD + 0.12, SUN_AZIMUTH_SKEW_RAD + 0.35);
}

/**
 * Black-body colour temperature → normalised linear RGB (max channel = 1).
 * Tanner Helland's fit, converted from sRGB to linear.
 */
export function kelvinToLinearRgb(kelvin: number): LinearRgb {
  const k = Math.min(Math.max(kelvin, 1000), 40000) / 100;
  let r: number;
  let g: number;
  let b: number;
  if (k <= 66) {
    r = 255;
    g = 99.4708025861 * Math.log(k) - 161.1195681661;
    b = k <= 19 ? 0 : 138.5177312231 * Math.log(k - 10) - 305.0447927307;
  } else {
    r = 329.698727446 * Math.pow(k - 60, -0.1332047592);
    g = 288.1221695283 * Math.pow(k - 60, -0.0755148492);
    b = 255;
  }
  const toLinear = (v: number): number => {
    const c = clamp01(v / 255);
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  const lin: LinearRgb = [toLinear(r), toLinear(g), toLinear(b)];
  const m = Math.max(lin[0], lin[1], lin[2]) || 1;
  return scaleRgb(lin, 1 / m);
}

/** Correlated colour temperature of direct sunlight for a given sun height (sin of elevation). */
export function sunKelvinForHeight(sunHeight: number): number {
  return 1900 + 3900 * smoothstep(-0.02, 0.55, sunHeight);
}

// ---------------------------------------------------------------------------
// Weather presets (lightweight; full weather simulation lands later)
// ---------------------------------------------------------------------------

export interface WeatherPreset {
  readonly cloudCover: number;
  readonly precipitation: number;
  /** Direct-sun multiplier. */
  readonly sunDimming: number;
  /** Sky desaturation towards grey. */
  readonly overcast: number;
  readonly fogMultiplier: number;
  readonly surfaceWetness: number;
  readonly snowCover: number;
  readonly windSpeed: number;
}

export const WEATHER_PRESETS: Readonly<Record<WeatherKind, WeatherPreset>> = {
  clear: { cloudCover: 0.12, precipitation: 0, sunDimming: 1, overcast: 0, fogMultiplier: 1, surfaceWetness: 0, snowCover: 0, windSpeed: 2.5 },
  cloudy: { cloudCover: 0.5, precipitation: 0, sunDimming: 0.8, overcast: 0.2, fogMultiplier: 1.1, surfaceWetness: 0, snowCover: 0, windSpeed: 4 },
  overcast: { cloudCover: 0.9, precipitation: 0, sunDimming: 0.42, overcast: 0.6, fogMultiplier: 1.3, surfaceWetness: 0.05, snowCover: 0, windSpeed: 4.5 },
  rain: { cloudCover: 0.95, precipitation: 0.6, sunDimming: 0.32, overcast: 0.7, fogMultiplier: 1.6, surfaceWetness: 0.8, snowCover: 0, windSpeed: 6 },
  storm: { cloudCover: 1, precipitation: 1, sunDimming: 0.2, overcast: 0.82, fogMultiplier: 2, surfaceWetness: 1, snowCover: 0, windSpeed: 14 },
  snow: { cloudCover: 0.9, precipitation: 0.55, sunDimming: 0.45, overcast: 0.65, fogMultiplier: 1.7, surfaceWetness: 0.15, snowCover: 0.85, windSpeed: 3.5 },
  fog: { cloudCover: 0.6, precipitation: 0, sunDimming: 0.55, overcast: 0.55, fogMultiplier: 3.2, surfaceWetness: 0.2, snowCover: 0, windSpeed: 0.8 },
  "dust-storm": { cloudCover: 0.4, precipitation: 0, sunDimming: 0.4, overcast: 0.3, fogMultiplier: 3.6, surfaceWetness: 0, snowCover: 0, windSpeed: 16 },
};

// ---------------------------------------------------------------------------
// Colour keys (linear sRGB)
// ---------------------------------------------------------------------------

const ZENITH_DAY: LinearRgb = [0.075, 0.24, 0.68];
const HORIZON_DAY: LinearRgb = [0.5, 0.68, 0.9];
const GROUND_DAY: LinearRgb = [0.26, 0.23, 0.19];
const ZENITH_TWILIGHT: LinearRgb = [0.1, 0.13, 0.36];
const HORIZON_TWILIGHT: LinearRgb = [0.95, 0.46, 0.2];
const GROUND_TWILIGHT: LinearRgb = [0.2, 0.13, 0.09];
const ZENITH_NIGHT: LinearRgb = [0.004, 0.007, 0.024];
const HORIZON_NIGHT: LinearRgb = [0.018, 0.026, 0.065];
const GROUND_NIGHT: LinearRgb = [0.008, 0.01, 0.018];
const GLOW_TWILIGHT: LinearRgb = [1.0, 0.42, 0.14];
const MOON_COLOR: LinearRgb = [0.62, 0.74, 1.0];
const FOG_DAY: LinearRgb = [0.56, 0.7, 0.88];
const FOG_TWILIGHT: LinearRgb = [0.92, 0.62, 0.42];
const FOG_NIGHT: LinearRgb = [0.025, 0.03, 0.075];
const OVERCAST_GREY: LinearRgb = [0.42, 0.45, 0.5];

// ---------------------------------------------------------------------------
// Evaluation
// ---------------------------------------------------------------------------

export interface AtmosphereEvaluation {
  readonly timeOfDay: number;
  readonly sunDirection: Vec3;
  readonly moonDirection: Vec3;
  /** Sun elevation above the horizon, radians (negative below). */
  readonly sunElevation: number;
  /** 0 at night → 1 in full daylight. */
  readonly daylight: number;
  /** Golden-hour / twilight band strength, peaks with the sun on the horizon. */
  readonly twilight: number;
  /** 0 in daylight → 1 in deep night. */
  readonly night: number;
  readonly sunKelvin: number;
  readonly sunColor: LinearRgb;
  readonly sunIntensity: number;
  readonly moonColor: LinearRgb;
  readonly moonIntensity: number;
  readonly zenithColor: LinearRgb;
  readonly horizonColor: LinearRgb;
  readonly groundColor: LinearRgb;
  /** Warm glow tint used by the sky dome along the horizon towards the sun. */
  readonly glowColor: LinearRgb;
  readonly ambientSkyColor: LinearRgb;
  readonly ambientGroundColor: LinearRgb;
  readonly hemiIntensity: number;
  readonly envIntensity: number;
  readonly fogColor: LinearRgb;
  /** Relative fog density multiplier (1 = clear daytime haze). */
  readonly fogFactor: number;
  readonly starVisibility: number;
  readonly weather: WeatherKind;
  readonly preset: WeatherPreset;
}

/**
 * Evaluates every sky/sun/fog parameter for a time of day (and optional weather).
 * Pure function — safe to call from tests, workers or UI previews.
 */
export function evaluateAtmosphere(timeOfDay: number, weather: WeatherKind = "clear"): AtmosphereEvaluation {
  const t = wrapTimeOfDay(timeOfDay);
  const preset = WEATHER_PRESETS[weather];
  const sun = sunDirectionAt(t);
  const moon = moonDirectionAt(t);
  const h = sun.y;

  const daylight = smoothstep(-0.06, 0.28, h);
  const twilight = Math.exp(-((h - 0.02) * (h - 0.02)) / (2 * 0.085 * 0.085));
  const night = 1 - smoothstep(-0.26, -0.02, h);

  const sunKelvin = sunKelvinForHeight(h);
  const sunColor = kelvinToLinearRgb(sunKelvin);
  const sunVisible = smoothstep(-0.035, 0.06, h);
  // Air mass: low sun is weaker; plateau at moderate value for ACES headroom.
  const sunStrength = 0.45 + 0.55 * smoothstep(0.0, 0.5, h);
  const sunIntensity = Math.min(MAX_SUN_INTENSITY, 2.75 * sunVisible * sunStrength * preset.sunDimming);

  const moonUp = smoothstep(-0.02, 0.12, moon.y);
  const moonIntensity = Math.min(MAX_MOON_INTENSITY, 0.26 * moonUp * night * (0.55 + 0.45 * preset.sunDimming));

  // Sky colours: night → day, then pull towards warm twilight near the horizon.
  const twilightPull = twilight * (1 - 0.35 * daylight);
  let zenith = mixRgb(mixRgb(ZENITH_NIGHT, ZENITH_DAY, daylight), ZENITH_TWILIGHT, twilightPull * 0.55);
  let horizon = mixRgb(mixRgb(HORIZON_NIGHT, HORIZON_DAY, daylight), HORIZON_TWILIGHT, twilightPull * 0.8);
  let ground = mixRgb(mixRgb(GROUND_NIGHT, GROUND_DAY, daylight), GROUND_TWILIGHT, twilightPull * 0.6);
  let fogColor = mixRgb(mixRgb(FOG_NIGHT, FOG_DAY, daylight), FOG_TWILIGHT, twilightPull * 0.75);
  const glowColor = scaleRgb(GLOW_TWILIGHT, 1 - 0.5 * preset.overcast);

  if (preset.overcast > 0) {
    const greyLevel = 0.15 + 0.85 * daylight;
    const grey = scaleRgb(OVERCAST_GREY, greyLevel);
    zenith = mixRgb(desaturate(zenith, preset.overcast), grey, preset.overcast * 0.6);
    horizon = mixRgb(desaturate(horizon, preset.overcast), grey, preset.overcast * 0.5);
    ground = desaturate(ground, preset.overcast * 0.5);
    fogColor = mixRgb(desaturate(fogColor, preset.overcast), grey, preset.overcast * 0.5);
  }

  // Hemisphere ambient: sky-ish from above, warm bounce from below.
  const ambientSkyColor = mixRgb(zenith, horizon, 0.45);
  const ambientGroundColor = mixRgb(ground, scaleRgb(sunColor, 0.18 * daylight), 0.3);
  const hemiIntensity = Math.min(MAX_HEMI_INTENSITY, 0.32 + 0.62 * daylight + 0.12 * twilight);
  const envIntensity = Math.min(MAX_ENV_INTENSITY, 0.22 + 0.6 * daylight + 0.1 * twilight);

  const fogFactor = (0.85 + 0.15 * daylight + 0.4 * twilight) * preset.fogMultiplier;
  const starVisibility = night * (1 - preset.cloudCover);

  return {
    timeOfDay: t,
    sunDirection: sun,
    moonDirection: moon,
    sunElevation: Math.asin(Math.max(-1, Math.min(1, h))),
    daylight,
    twilight,
    night,
    sunKelvin,
    sunColor,
    sunIntensity,
    moonColor: MOON_COLOR,
    moonIntensity,
    zenithColor: zenith,
    horizonColor: horizon,
    groundColor: ground,
    glowColor,
    ambientSkyColor,
    ambientGroundColor,
    hemiIntensity,
    envIntensity,
    fogColor,
    fogFactor,
    starVisibility,
    weather,
    preset,
  };
}

/** Warmth ratio (red / blue) of a colour — higher is warmer. */
export const warmth = (c: LinearRgb): number => c[0] / Math.max(c[2], 1e-4);
export const luminance = lumaOf;
