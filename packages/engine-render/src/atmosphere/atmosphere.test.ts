import { describe, expect, it } from "vitest";
import * as THREE from "three";
import { DESKTOP_RENDER_BUDGET, MOBILE_RENDER_BUDGET } from "../types.js";
import type { LinearRgb } from "../types.js";
import {
  ATMOSPHERE_IMPLEMENTED,
  DEFAULT_TIME_OF_DAY,
  MAX_ENV_INTENSITY,
  MAX_HEMI_INTENSITY,
  MAX_MOON_INTENSITY,
  MAX_SUN_INTENSITY,
  createAtmosphereSystem,
  createSkyMaterial,
  evaluateAtmosphere,
  kelvinToLinearRgb,
  snapToShadowTexel,
  sunDirectionAt,
  moonDirectionAt,
  timeDistance,
  wrapTimeOfDay,
  type AtmosphereProvider,
} from "./index.js";
import type { WeatherKind } from "../types.js";

const warmth = (c: LinearRgb): number => c[0] / Math.max(c[2], 1e-4);
const luma = (c: LinearRgb): number => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
const len = (v: { x: number; y: number; z: number }): number => Math.hypot(v.x, v.y, v.z);
/** Plain object without getContext → exercises the "no WebGL" path. */
const mockRenderer = (): THREE.WebGLRenderer => ({ shadowMap: { enabled: false } }) as unknown as THREE.WebGLRenderer;

describe("time of day wrapping", () => {
  it("wraps into [0, 1)", () => {
    expect(wrapTimeOfDay(1.25)).toBeCloseTo(0.25, 10);
    expect(wrapTimeOfDay(-0.25)).toBeCloseTo(0.75, 10);
    expect(wrapTimeOfDay(-3.5)).toBeCloseTo(0.5, 10);
    expect(wrapTimeOfDay(1)).toBe(0);
    expect(wrapTimeOfDay(Number.NaN)).toBe(DEFAULT_TIME_OF_DAY);
    expect(timeDistance(0.99, 0.01)).toBeCloseTo(0.02, 10);
  });
  it("gives identical sun paths for wrapped inputs", () => {
    const a = sunDirectionAt(0.32);
    const b = sunDirectionAt(-0.68);
    const c = sunDirectionAt(2.32);
    expect(b.x).toBeCloseTo(a.x, 9);
    expect(c.y).toBeCloseTo(a.y, 9);
    expect(c.z).toBeCloseTo(a.z, 9);
  });
});

describe("sun and moon paths", () => {
  it("midnight: sun well below the horizon, moon up", () => {
    expect(sunDirectionAt(0).y).toBeLessThan(-0.6);
    expect(moonDirectionAt(0).y).toBeGreaterThan(0.5);
  });
  it("sunrise in the east, sunset in the west, both on the horizon", () => {
    const rise = sunDirectionAt(0.25);
    const set = sunDirectionAt(0.75);
    expect(Math.abs(rise.y)).toBeLessThan(1e-6);
    expect(Math.abs(set.y)).toBeLessThan(1e-6);
    expect(rise.x).toBeGreaterThan(0.9);
    expect(set.x).toBeLessThan(-0.9);
  });
  it("mid-morning sun is up in the east for good 3D shadow depth", () => {
    const s = sunDirectionAt(0.32);
    const elev = (Math.asin(s.y) * 180) / Math.PI;
    expect(elev).toBeGreaterThan(12);
    expect(elev).toBeLessThan(35);
    expect(s.x).toBeGreaterThan(0.5);
  });
  it("noon is the highest point but never straight overhead", () => {
    const noon = sunDirectionAt(0.5);
    for (const t of [0.3, 0.4, 0.45, 0.55, 0.6, 0.7]) expect(sunDirectionAt(t).y).toBeLessThan(noon.y);
    expect(noon.y).toBeGreaterThan(0.7);
    expect(noon.y).toBeLessThan(0.9);
    expect(noon.z).toBeGreaterThan(0.3); // culminates towards the south
  });
  it("directions are unit length", () => {
    for (let t = 0; t < 1; t += 0.05) {
      expect(len(sunDirectionAt(t))).toBeCloseTo(1, 9);
      expect(len(moonDirectionAt(t))).toBeCloseTo(1, 9);
    }
  });
});

describe("colour temperature and curves", () => {
  it("kelvin curve: low K is warm, 6500 K is near neutral", () => {
    expect(warmth(kelvinToLinearRgb(2000))).toBeGreaterThan(5);
    const d65 = kelvinToLinearRgb(6500);
    expect(Math.min(...d65)).toBeGreaterThan(0.85);
  });
  it("sunrise/sunset sun and horizon are warmer than noon", () => {
    const noon = evaluateAtmosphere(0.5);
    for (const t of [0.25, 0.75]) {
      const e = evaluateAtmosphere(t);
      expect(e.sunKelvin).toBeLessThan(noon.sunKelvin);
      expect(warmth(e.sunColor)).toBeGreaterThan(warmth(noon.sunColor) * 1.5);
      expect(warmth(e.horizonColor)).toBeGreaterThan(warmth(noon.horizonColor) * 1.5);
      expect(warmth(e.fogColor)).toBeGreaterThan(warmth(noon.fogColor));
      expect(e.twilight).toBeGreaterThan(0.9);
    }
  });
  it("noon has a clear blue day sky", () => {
    const e = evaluateAtmosphere(0.5);
    expect(e.daylight).toBe(1);
    expect(e.night).toBe(0);
    expect(e.zenithColor[2]).toBeGreaterThan(e.zenithColor[0] * 3);
    expect(e.horizonColor[2]).toBeGreaterThan(e.horizonColor[0]);
    expect(luma(e.horizonColor)).toBeGreaterThan(luma(e.zenithColor));
  });
  it("midnight is dark with stars", () => {
    const e = evaluateAtmosphere(0);
    expect(e.night).toBe(1);
    expect(e.daylight).toBe(0);
    expect(e.sunIntensity).toBe(0);
    expect(luma(e.zenithColor)).toBeLessThan(0.02);
    expect(e.starVisibility).toBeGreaterThan(0.8);
    expect(e.moonIntensity).toBeGreaterThan(0.1);
    expect(e.moonColor[2]).toBeGreaterThan(e.moonColor[0]); // cool moonlight
  });
  it("mid-morning default is bright daylight", () => {
    const e = evaluateAtmosphere(DEFAULT_TIME_OF_DAY);
    expect(e.daylight).toBeGreaterThan(0.85);
    expect(e.sunIntensity).toBeGreaterThan(1.5);
  });
});

describe("ACES-safe intensity bounds", () => {
  const weathers: WeatherKind[] = ["clear", "cloudy", "overcast", "rain", "storm", "snow", "fog", "dust-storm"];
  it("no NaN, no negatives, capped peaks over the whole day and all weathers", () => {
    for (const w of weathers) {
      for (let i = 0; i <= 200; i++) {
        const e = evaluateAtmosphere(i / 200 - 0.5, w);
        const nums = [
          e.sunIntensity, e.moonIntensity, e.hemiIntensity, e.envIntensity, e.fogFactor,
          e.daylight, e.twilight, e.night, e.starVisibility,
          ...e.sunColor, ...e.zenithColor, ...e.horizonColor, ...e.groundColor, ...e.fogColor,
          ...e.ambientSkyColor, ...e.ambientGroundColor,
        ];
        for (const n of nums) {
          expect(Number.isFinite(n)).toBe(true);
          expect(n).toBeGreaterThanOrEqual(0);
        }
        expect(e.sunIntensity).toBeLessThanOrEqual(MAX_SUN_INTENSITY);
        expect(e.moonIntensity).toBeLessThanOrEqual(MAX_MOON_INTENSITY);
        expect(e.hemiIntensity).toBeLessThanOrEqual(MAX_HEMI_INTENSITY);
        expect(e.envIntensity).toBeLessThanOrEqual(MAX_ENV_INTENSITY);
        for (const c of [...e.zenithColor, ...e.horizonColor, ...e.fogColor, ...e.sunColor]) expect(c).toBeLessThanOrEqual(1);
        // Total direct + ambient irradiance stays moderate so white snow doesn't clip.
        expect(e.sunIntensity + e.hemiIntensity).toBeLessThan(4);
      }
    }
  });
  it("storms dim the sun versus clear skies", () => {
    expect(evaluateAtmosphere(0.5, "storm").sunIntensity).toBeLessThan(evaluateAtmosphere(0.5).sunIntensity * 0.5);
  });
});

describe("shadow texel snapping", () => {
  it("snaps within one texel and is stable for tiny pans", () => {
    const dir = sunDirectionAt(0.32);
    const texel = 120 / 1024;
    const a = snapToShadowTexel({ x: 10.01, y: 0, z: -4.2 }, dir, texel);
    const b = snapToShadowTexel({ x: 10.012, y: 0, z: -4.2 }, dir, texel);
    expect(a.distanceTo(new THREE.Vector3(10.01, 0, -4.2))).toBeLessThan(texel * 1.5);
    // Only the in-plane (light-space X/Y) position matters for shadow texels.
    const d = new THREE.Vector3().subVectors(a, b);
    const n = new THREE.Vector3(dir.x, dir.y, dir.z);
    d.addScaledVector(n, -d.dot(n));
    expect(d.length()).toBeLessThan(1e-9);
  });
});

describe("createAtmosphereSystem", () => {
  it("fulfils the AtmosphereProvider contract and drives scene lights/fog", () => {
    const scene = new THREE.Scene();
    const sys = createAtmosphereSystem(mockRenderer(), scene, MOBILE_RENDER_BUDGET);
    const provider: AtmosphereProvider = sys;
    expect(ATMOSPHERE_IMPLEMENTED).toBe(true);
    expect(provider.state.timeOfDay).toBeCloseTo(DEFAULT_TIME_OF_DAY, 10);
    expect(sys.getState()).toBe(provider.state);
    expect(sys.environmentAvailable).toBe(false); // no WebGL in Node: handled gracefully
    expect(sys.sunLight.shadow.mapSize.x).toBe(1024);
    expect(sys.sunLight.castShadow).toBe(true);
    expect(sys.moonLight.castShadow).toBe(false);
    expect(scene.fog).toBe(sys.fog);
    expect(sys.fog.density).toBeGreaterThan(0);
    expect(sys.fog.density).toBeLessThan(0.02);
    expect(scene.children).toContain(sys.skyDome);
    expect(scene.children).toContain(sys.hemiLight);

    provider.update(0.016, 42);
    sys.update(0.016, new THREE.Vector3(30, 0, 12));
    const t = sys.sunLight.target.position;
    expect(Math.hypot(t.x - 30, t.y, t.z - 12)).toBeLessThan(1);

    sys.setTimeOfDay(-1); // wraps to midnight
    expect(sys.getState().timeOfDay).toBe(0);
    expect(sys.sunLight.castShadow).toBe(false);
    expect(sys.moonLight.castShadow).toBe(true);
    expect(sys.sunLight.intensity).toBe(0);

    sys.setTimeOfDay(0.75);
    expect(sys.getState().sunColor[0]).toBeGreaterThan(sys.getState().sunColor[2]);
    sys.setWeather("storm");
    expect(sys.getState().weather).toBe("storm");
    expect(sys.getState().precipitation).toBe(1);
  });

  it("advances the cycle smoothly with update(dt)", () => {
    const sys = createAtmosphereSystem(mockRenderer(), new THREE.Scene(), DESKTOP_RENDER_BUDGET, { dayLengthSeconds: 100, timeOfDay: 0.95 });
    expect(sys.sunLight.shadow.mapSize.x).toBe(2048);
    for (let i = 0; i < 10; i++) sys.update(1);
    expect(sys.getTimeOfDay()).toBeCloseTo(0.05, 6);
    sys.dispose();
  });

  it("dispose removes everything and restores the scene", () => {
    const scene = new THREE.Scene();
    const oldFog = new THREE.Fog(0x000000, 1, 2);
    scene.fog = oldFog;
    const before = scene.children.length;
    const sys = createAtmosphereSystem(mockRenderer(), scene, MOBILE_RENDER_BUDGET);
    let disposedGeometry = false;
    sys.skyDome.geometry.addEventListener("dispose", () => (disposedGeometry = true));
    sys.dispose();
    expect(scene.children.length).toBe(before);
    expect(scene.fog).toBe(oldFog);
    expect(disposedGeometry).toBe(true);
    expect(() => sys.update(0.1)).not.toThrow();
    expect(() => sys.dispose()).not.toThrow();
  });
});

describe("golden hour and sunset window (17:30–18:30 / 05:30–06:30)", () => {
  const deg = (t: number): number => (evaluateAtmosphere(t).sunElevation * 180) / Math.PI;

  it("keeps 0.25 / 0.75 as geometric sunrise / sunset", () => {
    expect(Math.abs(deg(0.25))).toBeLessThan(1e-4);
    expect(Math.abs(deg(0.75))).toBeLessThan(1e-4);
  });

  it("17:45–18:00 has rich, warm, low golden sunlight (not dimmed to dusk)", () => {
    for (const t of [0.7396, 0.74, 0.745, 0.75]) {
      const e = evaluateAtmosphere(t);
      expect(e.sunIntensity).toBeGreaterThanOrEqual(1.1);
      expect(e.sunIntensity).toBeLessThanOrEqual(2.0);
      expect(e.sunKelvin).toBeLessThan(3000);
      expect(warmth(e.sunColor)).toBeGreaterThan(3);
      expect(e.goldenHour).toBeGreaterThan(0.9);
      expect(e.daylight).toBeGreaterThan(0.8);
      expect(e.night).toBe(0);
    }
  });

  it("18:18 (0.7625) is a luminous amber afterglow, clearly not night", () => {
    const e = evaluateAtmosphere(0.7625);
    const night = evaluateAtmosphere(0);
    expect(deg(0.7625)).toBeLessThan(0);
    expect(deg(0.7625)).toBeGreaterThan(-5);
    expect(e.afterglow).toBeGreaterThan(0.8);
    expect(e.night).toBe(0);
    expect(e.daylight).toBeGreaterThan(0.5);
    expect(e.hemiIntensity).toBeGreaterThan(0.7);
    expect(e.envIntensity).toBeGreaterThan(0.6);
    expect(warmth(e.horizonColor)).toBeGreaterThan(2.5);
    expect(warmth(e.fogColor)).toBeGreaterThan(1.5);
    expect(luma(e.horizonColor)).toBeGreaterThan(luma(night.horizonColor) * 8);
    expect(e.starVisibility).toBe(0);
  });

  it("18:30 (0.77) still carries warm afterglow light before the blue hour", () => {
    const e = evaluateAtmosphere(0.77);
    expect(e.afterglow).toBeGreaterThan(0.6);
    expect(e.night).toBe(0);
    expect(e.hemiIntensity).toBeGreaterThan(0.55);
    expect(warmth(e.horizonColor)).toBeGreaterThan(2);
    expect(luma(e.horizonColor)).toBeGreaterThan(0.25);
  });

  it("fades smoothly through blue hour (~18:45–19:00) into night by ~19:40", () => {
    const a = evaluateAtmosphere(0.77);
    const b = evaluateAtmosphere(0.78);
    const c = evaluateAtmosphere(0.82);
    expect(b.blueHour).toBeGreaterThan(0.7);
    expect(luma(a.horizonColor)).toBeGreaterThan(luma(b.horizonColor));
    expect(luma(b.horizonColor)).toBeGreaterThan(luma(c.horizonColor));
    expect(b.zenithColor[2]).toBeGreaterThan(b.zenithColor[0] * 2); // blue-hour sky stays blue
    expect(c.night).toBe(1);
    expect(c.starVisibility).toBeGreaterThan(0.8);
    // Monotonic, continuous brightness from sunset into night (no sudden drop).
    let prev = evaluateAtmosphere(0.745);
    for (let t = 0.75; t <= 0.83; t += 0.005) {
      const e = evaluateAtmosphere(t);
      expect(e.hemiIntensity).toBeLessThanOrEqual(prev.hemiIntensity + 1e-6);
      expect(prev.hemiIntensity - e.hemiIntensity).toBeLessThan(0.12);
      prev = e;
    }
  });

  it("is symmetric between sunrise and sunset", () => {
    for (const d of [0.01, 0.0125, 0.02, 0.04, 0.07]) {
      const rise = evaluateAtmosphere(0.25 - d);
      const set = evaluateAtmosphere(0.75 + d);
      expect(rise.sunElevation).toBeCloseTo(set.sunElevation, 9);
      expect(rise.sunIntensity).toBeCloseTo(set.sunIntensity, 9);
      expect(rise.hemiIntensity).toBeCloseTo(set.hemiIntensity, 9);
      expect(rise.afterglow).toBeCloseTo(set.afterglow, 9);
      expect(luma(rise.horizonColor)).toBeCloseTo(luma(set.horizonColor), 9);
    }
  });

  it("stays within ACES-safe caps through the sunset window, in all weathers", () => {
    const weathers: WeatherKind[] = ["clear", "cloudy", "overcast", "rain", "storm", "snow", "fog", "dust-storm"];
    for (const w of weathers) {
      for (let t = 0.7; t <= 0.83; t += 0.0025) {
        const e = evaluateAtmosphere(t, w);
        expect(e.sunIntensity).toBeLessThanOrEqual(MAX_SUN_INTENSITY);
        expect(e.hemiIntensity).toBeLessThanOrEqual(MAX_HEMI_INTENSITY);
        expect(e.envIntensity).toBeLessThanOrEqual(MAX_ENV_INTENSITY);
        expect(e.sunIntensity + e.hemiIntensity).toBeLessThan(4);
        for (const c of [...e.horizonColor, ...e.zenithColor, ...e.fogColor, ...e.glowColor, ...e.ambientSkyColor]) {
          expect(Number.isFinite(c)).toBe(true);
          expect(c).toBeGreaterThanOrEqual(0);
          expect(c).toBeLessThanOrEqual(1);
        }
      }
    }
  });

  it("sky dome shader receives afterglow and blue-hour uniforms", () => {
    const m = createSkyMaterial(false);
    expect(m.fragmentShader).toContain("uAfterglow");
    expect(m.fragmentShader).toContain("uBlueHour");
    const sys = createAtmosphereSystem(mockRenderer(), new THREE.Scene(), MOBILE_RENDER_BUDGET, { timeOfDay: 0.7625 });
    const dome = sys.skyDome as THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
    expect(dome.material.uniforms["uAfterglow"]!.value).toBeGreaterThan(0.8);
    expect(sys.getState().timeOfDay).toBeCloseTo(0.7625, 10);
    sys.dispose();
    m.dispose();
  });
});
