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

/**
 * Golden-hour warmth: 1 while the sun is low (below ~3°), 0 once it is above ~15°.
 * Keeps the sun warm and golden through the whole 17:00–18:00 / 06:00–07:00 window.
 */
export function goldenHourForHeight(sunHeight: number): number {
  return 1 - smoothstep(0.05, 0.26, sunHeight);
}

/** Correlated colour temperature of direct sunlight for a given sun height (sin of elevation). */
export function sunKelvinForHeight(sunHeight: number): number {
  const base = 1900 + 3900 * smoothstep(-0.02, 0.55, sunHeight);
  // Golden hour pulls the low sun towards warm ~2600–3300 K.
  return base + (2750 - base) * 0.6 * goldenHourForHeight(sunHeight) * smoothstep(-0.05, 0.0, sunHeight);
}

const gauss = (x: number, mu: number, sigma: number): number => Math.exp(-((x - mu) * (x - mu)) / (2 * sigma * sigma));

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
const ZENITH_TWILIGHT: LinearRgb = [0.12, 0.14, 0.4];
/** Blue-hour zenith: deep but clearly blue (not night-black). */
const ZENITH_BLUE: LinearRgb = [0.045, 0.075, 0.24];
const HORIZON_TWILIGHT: LinearRgb = [1.0, 0.5, 0.2];
/** Afterglow just after sunset: rich amber-peach horizon. */
const HORIZON_AFTERGLOW: LinearRgb = [0.98, 0.42, 0.24];
/** Late blue-hour horizon: dusky rose fading into indigo. */
const HORIZON_DUSK: LinearRgb = [0.3, 0.17, 0.27];
const GROUND_TWILIGHT: LinearRgb = [0.24, 0.15, 0.09];
const ZENITH_NIGHT: LinearRgb = [0.004, 0.007, 0.024];
const HORIZON_NIGHT: LinearRgb = [0.018, 0.026, 0.065];
const GROUND_NIGHT: LinearRgb = [0.008, 0.01, 0.018];
const GLOW_TWILIGHT: LinearRgb = [1.0, 0.46, 0.14];
const GLOW_AFTERGLOW: LinearRgb = [1.0, 0.34, 0.2];
const MOON_COLOR: LinearRgb = [0.62, 0.74, 1.0];
const FOG_DAY: LinearRgb = [0.56, 0.7, 0.88];
const FOG_TWILIGHT: LinearRgb = [0.95, 0.64, 0.4];
const FOG_AFTERGLOW: LinearRgb = [0.72, 0.44, 0.38];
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
  /** Warm low-sun window (~+15° → 0°), 0..1. */
  readonly goldenHour: number;
  /** Afterglow just after sunset (0° → ~-7°), 0..1. */
  readonly afterglow: number;
  /** Blue hour (~-3° → ~-11°), 0..1. */
  readonly blueHour: number;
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

  // Sky brightness: stays bright through golden hour and fades gradually through
  // civil twilight, reaching night only around -14° (≈ 19:05 / 04:55).
  const daylight = smoothstep(-0.25, 0.07, h);
  const goldenHour = goldenHourForHeight(h);
  // Sunset/sunrise glow band: broad, centred slightly above the horizon.
  const twilight = gauss(h, 0.03, 0.12);
  // Afterglow: the sun is below the horizon but the sky still shines warm.
  const afterglow = smoothstep(-0.17, -0.06, h) * (1 - smoothstep(-0.025, 0.02, h));
  const blueHour = smoothstep(-0.215, -0.13, h) * (1 - smoothstep(-0.07, -0.015, h));
  const night = 1 - smoothstep(-0.27, -0.13, h);

  const sunKelvin = sunKelvinForHeight(h);
  const sunColor = kelvinToLinearRgb(sunKelvin);
  // Direct sun lingers until the disc is fully below the horizon (~-1.7°).
  const sunVisible = smoothstep(-0.03, 0.004, h);
  // Air mass: low sun is weaker but still rich and warm; plateau for ACES headroom.
  const sunStrength = 0.66 + 0.34 * smoothstep(0.0, 0.5, h);
  const sunIntensity = Math.min(MAX_SUN_INTENSITY, 2.75 * sunVisible * sunStrength * preset.sunDimming);

  const moonUp = smoothstep(-0.02, 0.12, moon.y);
  const moonIntensity = Math.min(MAX_MOON_INTENSITY, 0.26 * moonUp * night * (0.55 + 0.45 * preset.sunDimming));

  // Sky colours: night → day, then pull towards warm twilight near the horizon,
  // amber afterglow just after sunset, and cool blue-hour zenith afterwards.
  const warmthMix = Math.max(twilight, afterglow);
  const twilightPull = twilight * (1 - 0.25 * daylight);
  let zenith = mixRgb(mixRgb(ZENITH_NIGHT, ZENITH_DAY, daylight), ZENITH_TWILIGHT, twilightPull * 0.6);
  zenith = mixRgb(zenith, ZENITH_BLUE, blueHour * 0.45 * (1 - night * 0.5));
  let horizon = mixRgb(mixRgb(HORIZON_NIGHT, HORIZON_DAY, daylight), HORIZON_TWILIGHT, twilightPull * 0.85);
  horizon = mixRgb(horizon, HORIZON_AFTERGLOW, afterglow * 0.8);
  horizon = mixRgb(horizon, HORIZON_DUSK, blueHour * (1 - afterglow) * 0.45);
  let ground = mixRgb(mixRgb(GROUND_NIGHT, GROUND_DAY, daylight), GROUND_TWILIGHT, warmthMix * 0.6);
  let fogColor = mixRgb(mixRgb(FOG_NIGHT, FOG_DAY, daylight), FOG_TWILIGHT, twilightPull * 0.8);
  fogColor = mixRgb(fogColor, FOG_AFTERGLOW, afterglow * 0.7);
  const glowColor = scaleRgb(mixRgb(GLOW_TWILIGHT, GLOW_AFTERGLOW, afterglow), 1 - 0.5 * preset.overcast);

  if (preset.overcast > 0) {
    const greyLevel = 0.15 + 0.85 * daylight;
    const grey = scaleRgb(OVERCAST_GREY, greyLevel);
    zenith = mixRgb(desaturate(zenith, preset.overcast), grey, preset.overcast * 0.6);
    horizon = mixRgb(desaturate(horizon, preset.overcast), grey, preset.overcast * 0.5);
    ground = desaturate(ground, preset.overcast * 0.5);
    fogColor = mixRgb(desaturate(fogColor, preset.overcast), grey, preset.overcast * 0.5);
  }

  // Hemisphere ambient: sky-ish from above, warm bounce from below.
  // Warm sky fill during golden hour / afterglow so slopes get golden light
  // against cooler blue-violet shadows (shadow side sees more zenith blue).
  const warmFill = Math.max(goldenHour * daylight, afterglow);
  const ambientSkyColor = mixRgb(mixRgb(zenith, horizon, 0.45), mixRgb(horizon, FOG_TWILIGHT, 0.4), 0.35 * warmFill);
  const ambientGroundColor = mixRgb(ground, scaleRgb(sunColor, 0.18 * daylight), 0.3 + 0.25 * warmFill);
  const hemiIntensity = Math.min(
    MAX_HEMI_INTENSITY,
    0.3 + 0.64 * daylight + 0.1 * twilight + 0.08 * afterglow,
  );
  const envIntensity = Math.min(MAX_ENV_INTENSITY, 0.2 + 0.62 * daylight + 0.1 * twilight + 0.06 * afterglow);

  const fogFactor = (0.85 + 0.15 * daylight + 0.4 * twilight) * preset.fogMultiplier;
  const starVisibility = night * (1 - blueHour * 0.6) * (1 - preset.cloudCover);

  return {
    timeOfDay: t,
    sunDirection: sun,
    moonDirection: moon,
    sunElevation: Math.asin(Math.max(-1, Math.min(1, h))),
    daylight,
    twilight,
    goldenHour,
    afterglow,
    blueHour,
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
