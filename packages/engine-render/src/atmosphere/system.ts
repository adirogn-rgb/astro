/**
 * createAtmosphereSystem — the live day/night + sky + lighting rig.
 * Owner: Astro Vær & Atmosfære.
 */
import * as THREE from "three";
import type { BodyId } from "@astro/engine-core";
import type { AtmosphereState, LinearRgb, RenderBudget, WeatherKind } from "../types.js";
import type { AtmosphereProvider } from "./provider.js";
import {
  DEFAULT_TIME_OF_DAY,
  SEASON_NAMES,
  computeSeasonState,
  evaluateAtmosphere,
  timeDistance,
  wrapTimeOfDay,
  type AtmosphereEvaluation,
  type SeasonName,
  type SeasonState,
  type SeasonVisuals,
  type Vec3,
} from "./solar.js";
import { applySkyUniforms, createSkyDome, type SkyDome } from "./skyDome.js";

export interface AtmosphereSystemOptions {
  readonly body?: BodyId;
  /** Initial time of day (default 0.32, mid-morning). */
  readonly timeOfDay?: number;
  /** Real seconds per full day; 0 freezes time (driven by setTimeOfDay). Default 720. */
  readonly dayLengthSeconds?: number;
  readonly weather?: WeatherKind;
  /** Half-size of the orthographic shadow box, world units. Default 60. */
  readonly shadowExtent?: number;
  /** Typical camera-to-target distance used to scale fog reach. Default 120. */
  readonly viewDistance?: number;
  /** Sky sphere radius (camera-centred, far-plane pinned). Default 500. */
  readonly skyRadius?: number;
  /** PMREM capture threshold on time-of-day change. Default 0.015 (~22 min game time). */
  readonly envUpdateThreshold?: number;
  /** Set renderer.shadowMap.enabled = true (default true). */
  readonly enableRendererShadows?: boolean;
  /** PMREM recapture threshold on yearProgress change. Default 0.01. */
  readonly seasonEnvThreshold?: number;
}

export interface AtmosphereSystem extends AtmosphereProvider {
  readonly sunLight: THREE.DirectionalLight;
  readonly moonLight: THREE.DirectionalLight;
  readonly hemiLight: THREE.HemisphereLight;
  readonly skyDome: THREE.Mesh;
  readonly fog: THREE.FogExp2;
  /** True when a PMREM environment map could be created (real WebGL context). */
  readonly environmentAvailable: boolean;
  setTimeOfDay(t: number): void;
  getTimeOfDay(): number;
  setDayLength(seconds: number): void;
  setWeather(kind: WeatherKind): void;
  setViewDistance(distance: number): void;
  /**
   * Seasonal sun path, colour temperature and sky palette. 'seasonProgress' in [0, 1]
   * within the named season; 'yearProgress' (0 = start of spring, 0.25 summer,
   * 0.5 autumn, 0.75 winter) is used for extra smoothness when it agrees with the season.
   * Cheap to call every frame: PMREM is only recaptured on a noticeable change.
   */
  setSeason(season: SeasonName, seasonProgress: number, yearProgress: number): void;
  /** Current season state (null until setSeason is called: default equinox look). */
  getSeason(): SeasonState | null;
  /**
   * Material season values ({ snowCoverage, autumnWarmth, springTint }) for the current
   * season — feed straight into TerrainMaterial / FoliageMaterial / WaterMaterial /
   * Vegetation / SeasonalWeatherSystem .setSeasonUniforms(). Summer zeros before setSeason.
   */
  getSeasonUniforms(): SeasonVisuals;
  /**
   * Advance by deltaSeconds. Accepts either the AtmosphereProvider form
   * update(dt, tick) or update(dt, cameraTarget), or update(dt, tick, cameraTarget).
   */
  update(deltaSeconds: number, tickOrTarget?: number | Vec3, cameraTarget?: Vec3): void;
  getState(): AtmosphereState;
  /** Latest full evaluation (colours, factors, intensities). */
  getEvaluation(): AtmosphereEvaluation;
  dispose(): void;
}

function tryCreatePmrem(renderer: THREE.WebGLRenderer): THREE.PMREMGenerator | null {
  const r = renderer as unknown as { getContext?: unknown; capabilities?: unknown; extensions?: unknown };
  if (!r || typeof r.getContext !== "function" || !r.capabilities || !r.extensions) return null;
  try {
    return new THREE.PMREMGenerator(renderer);
  } catch {
    return null;
  }
}

const setLinear = (c: THREE.Color, rgb: LinearRgb): THREE.Color =>
  c.setRGB(rgb[0], rgb[1], rgb[2], THREE.LinearSRGBColorSpace);

function configureShadowLight(light: THREE.DirectionalLight, mapSize: number, extent: number): void {
  light.shadow.mapSize.set(mapSize, mapSize);
  const cam = light.shadow.camera;
  cam.left = -extent;
  cam.right = extent;
  cam.top = extent;
  cam.bottom = -extent;
  cam.near = 0.5;
  cam.far = extent * 5;
  cam.updateProjectionMatrix();
  const texel = (2 * extent) / mapSize;
  // Depth bias kept tiny (no peter-panning); normal offset ≈ 1 texel kills acne on slopes.
  light.shadow.bias = -0.00025;
  light.shadow.normalBias = texel * 1.1;
  light.shadow.radius = 2;
}

const _right = new THREE.Vector3();
const _up = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _worldUp = new THREE.Vector3(0, 1, 0);
const _worldX = new THREE.Vector3(1, 0, 0);
const _snapped = new THREE.Vector3();

/** Snap a focus point to the shadow-map texel grid in light space (no shimmer while panning). */
export function snapToShadowTexel(target: Vec3, lightDir: Vec3, texelSize: number, out = new THREE.Vector3()): THREE.Vector3 {
  _dir.set(lightDir.x, lightDir.y, lightDir.z).normalize();
  _right.crossVectors(Math.abs(_dir.y) > 0.98 ? _worldX : _worldUp, _dir).normalize();
  _up.crossVectors(_dir, _right).normalize();
  out.set(target.x, target.y, target.z);
  if (!(texelSize > 0)) return out;
  const r = out.dot(_right);
  const u = out.dot(_up);
  out.addScaledVector(_right, Math.round(r / texelSize) * texelSize - r);
  out.addScaledVector(_up, Math.round(u / texelSize) * texelSize - u);
  return out;
}

/**
 * Builds the sky dome, sun/moon DirectionalLights (one shadow caster at a time),
 * HemisphereLight, distance-adaptive FogExp2 and a shared PMREM sky environment.
 */
export function createAtmosphereSystem(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  budget: RenderBudget,
  options: AtmosphereSystemOptions = {},
): AtmosphereSystem {
  const body: BodyId = options.body ?? "earth";
  let dayLength = Math.max(0, options.dayLengthSeconds ?? 720);
  let weather: WeatherKind = options.weather ?? "clear";
  const shadowExtent = Math.max(4, options.shadowExtent ?? 60);
  let viewDistance = Math.max(1, options.viewDistance ?? 120);
  const envThreshold = Math.max(0.001, options.envUpdateThreshold ?? 0.015);
  const mapSize = Math.max(256, Math.min(budget.shadowMapSize, budget.tier === "mobile" ? 1024 : 4096));
  const texel = (2 * shadowExtent) / mapSize;
  const lightDistance = shadowExtent * 2.2;

  let timeOfDay = wrapTimeOfDay(options.timeOfDay ?? DEFAULT_TIME_OF_DAY);
  let elapsed = 0;
  let disposed = false;

  const prevFog = scene.fog;
  const prevEnv = scene.environment;
  const prevEnvIntensity = scene.environmentIntensity;

  const rendererShadow = (renderer as unknown as { shadowMap?: { enabled: boolean } }).shadowMap;
  if (options.enableRendererShadows !== false && rendererShadow) rendererShadow.enabled = true;

  // --- Lights -------------------------------------------------------------
  const sunLight = new THREE.DirectionalLight(0xffffff, 0);
  sunLight.name = "AstroSun";
  configureShadowLight(sunLight, mapSize, shadowExtent);
  const moonLight = new THREE.DirectionalLight(0xffffff, 0);
  moonLight.name = "AstroMoon";
  configureShadowLight(moonLight, mapSize, shadowExtent);
  const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 0.5);
  hemiLight.name = "AstroHemi";
  scene.add(sunLight, sunLight.target, moonLight, moonLight.target, hemiLight);

  // --- Fog ------------------------------------------------------------------
  const fog = new THREE.FogExp2(0xffffff, 0.002);
  scene.fog = fog;

  // --- Sky ------------------------------------------------------------------
  const skyRadius = Math.max(10, options.skyRadius ?? 500);
  const dome: SkyDome = createSkyDome(skyRadius, false);
  scene.add(dome.mesh);

  // --- Environment (PMREM) ----------------------------------------------------
  let pmrem = tryCreatePmrem(renderer);
  const envScene = new THREE.Scene();
  const envDome: SkyDome = createSkyDome(50, true, 32, 16);
  envScene.add(envDome.mesh);
  let envTarget: THREE.WebGLRenderTarget | null = null;
  let envTime = Number.NaN;
  let envWeather: WeatherKind | null = null;
  let season: SeasonState | null = null;
  let envSeasonYear = Number.NaN;
  let envSeasonName: SeasonName | null = null;
  const seasonEnvThreshold = Math.max(0.001, options.seasonEnvThreshold ?? 0.01);

  const focus = new THREE.Vector3();
  let evaluation = evaluateAtmosphere(timeOfDay, weather);
  let state: AtmosphereState = buildState();

  function fogDensityFor(e: AtmosphereEvaluation): number {
    // FogExp2 reaches ~76 % at "reach": far enough to never wash out the foreground.
    const reach = Math.max(60, viewDistance * 3.2);
    return (1.2 / reach) * e.fogFactor;
  }

  function buildState(): AtmosphereState {
    const e = evaluation;
    const p = e.preset;
    const windAngle = 0.6 + Math.sin(elapsed * 0.01) * 0.25;
    return {
      body,
      timeOfDay: e.timeOfDay,
      sunDirection: { ...e.sunDirection },
      sunColor: e.sunColor,
      sunIntensity: e.sunIntensity,
      moonDirection: { ...e.moonDirection },
      ambientSkyColor: e.ambientSkyColor,
      ambientGroundColor: e.ambientGroundColor,
      horizonColor: e.horizonColor,
      zenithColor: e.zenithColor,
      weather: e.weather,
      cloudCover: p.cloudCover,
      precipitation: p.precipitation,
      wind: { x: Math.cos(windAngle), z: Math.sin(windAngle), speed: p.windSpeed },
      fog: { color: e.fogColor, density: fogDensityFor(e) },
      surfaceWetness: p.surfaceWetness,
      snowCover: p.snowCover,
    };
  }

  function placeLight(light: THREE.DirectionalLight, d: Vec3): void {
    snapToShadowTexel(focus, d, texel, _snapped);
    light.target.position.copy(_snapped);
    light.position.set(_snapped.x + d.x * lightDistance, _snapped.y + d.y * lightDistance, _snapped.z + d.z * lightDistance);
    light.target.updateMatrixWorld();
    light.updateMatrixWorld();
  }

  function apply(): void {
    const e = evaluation;
    // Sun
    setLinear(sunLight.color, e.sunColor);
    sunLight.intensity = e.sunIntensity;
    placeLight(sunLight, e.sunDirection);
    // Moon (soft cool light)
    setLinear(moonLight.color, e.moonColor);
    moonLight.intensity = e.moonIntensity;
    placeLight(moonLight, e.moonDirection);
    // Exactly one shadow caster: swap atomically so shader light counts never change.
    const sunCasts = e.sunDirection.y > -0.02 || e.moonDirection.y < 0.05;
    sunLight.castShadow = sunCasts;
    moonLight.castShadow = !sunCasts;
    // Hemisphere
    setLinear(hemiLight.color, e.ambientSkyColor);
    setLinear(hemiLight.groundColor, e.ambientGroundColor);
    hemiLight.intensity = e.hemiIntensity;
    // Fog
    setLinear(fog.color, e.fogColor);
    fog.density = state.fog.density;
    // Sky
    applySkyUniforms(dome.material, e, elapsed);
    applySkyUniforms(envDome.material, e, elapsed);
    scene.environmentIntensity = e.envIntensity;
  }

  function refreshEnvironment(force: boolean): void {
    if (!pmrem) return;
    const seasonStale =
      (season?.season ?? null) !== envSeasonName ||
      (season !== null && (Number.isNaN(envSeasonYear) || timeDistance(envSeasonYear, season.yearProgress) >= seasonEnvThreshold));
    const stale =
      force || seasonStale || Number.isNaN(envTime) || envWeather !== weather || timeDistance(envTime, timeOfDay) >= envThreshold;
    if (!stale) return;
    try {
      const next = pmrem.fromScene(envScene, 0.04, 0.1, 200) as unknown as THREE.WebGLRenderTarget;
      envTarget?.dispose();
      envTarget = next;
      scene.environment = next.texture;
      envTime = timeOfDay;
      envWeather = weather;
      envSeasonName = season?.season ?? null;
      envSeasonYear = season?.yearProgress ?? Number.NaN;
    } catch {
      // Context lost or unsupported: keep lights/fog working without IBL.
      pmrem.dispose();
      pmrem = null;
    }
  }

  function recompute(forceEnv: boolean): void {
    evaluation = evaluateAtmosphere(timeOfDay, weather, season);
    state = buildState();
    apply();
    refreshEnvironment(forceEnv);
  }

  recompute(true);

  const isVec3 = (v: unknown): v is Vec3 =>
    typeof v === "object" && v !== null && typeof (v as Vec3).x === "number" && typeof (v as Vec3).z === "number";

  return {
    sunLight,
    moonLight,
    hemiLight,
    skyDome: dome.mesh,
    fog,
    get environmentAvailable() {
      return pmrem !== null;
    },
    get state() {
      return state;
    },
    getState() {
      return state;
    },
    getEvaluation() {
      return evaluation;
    },
    getTimeOfDay() {
      return timeOfDay;
    },
    setTimeOfDay(t: number) {
      if (disposed) return;
      timeOfDay = wrapTimeOfDay(t);
      recompute(true);
    },
    setDayLength(seconds: number) {
      dayLength = Number.isFinite(seconds) ? Math.max(0, seconds) : 0;
    },
    setWeather(kind: WeatherKind) {
      if (disposed || kind === weather) return;
      weather = kind;
      recompute(true);
    },
    setSeason(name: SeasonName, seasonProgress: number, yearProgress: number) {
      if (disposed) return;
      const valid = SEASON_NAMES.includes(name) ? name : "summer";
      season = computeSeasonState(valid, seasonProgress, yearProgress);
      recompute(false);
    },
    getSeason() {
      return season;
    },
    getSeasonUniforms() {
      return season ? { ...season.visuals } : { snowCoverage: 0, autumnWarmth: 0, springTint: 0 };
    },
    setViewDistance(distance: number) {
      if (disposed || !(distance > 0)) return;
      viewDistance = distance;
      recompute(false);
    },
    update(deltaSeconds: number, tickOrTarget?: number | Vec3, cameraTarget?: Vec3) {
      if (disposed) return;
      const dt = Number.isFinite(deltaSeconds) ? Math.max(0, Math.min(deltaSeconds, 1)) : 0;
      elapsed += dt;
      if (dayLength > 0) timeOfDay = wrapTimeOfDay(timeOfDay + dt / dayLength);
      const target = isVec3(tickOrTarget) ? tickOrTarget : cameraTarget;
      if (target) focus.set(target.x, target.y, target.z);
      recompute(false);
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      scene.remove(sunLight, sunLight.target, moonLight, moonLight.target, hemiLight);
      sunLight.shadow.map?.dispose();
      moonLight.shadow.map?.dispose();
      sunLight.dispose();
      moonLight.dispose();
      hemiLight.dispose();
      dome.dispose();
      envDome.dispose();
      if (scene.fog === fog) scene.fog = prevFog;
      if (envTarget && scene.environment === envTarget.texture) scene.environment = prevEnv;
      scene.environmentIntensity = prevEnvIntensity;
      envTarget?.dispose();
      envTarget = null;
      pmrem?.dispose();
      pmrem = null;
    },
  };
}
