import { describe, expect, it, vi } from "vitest";
import * as THREE from "three";
import {
  bakeContinentData,
  bakeContinentMap,
  composeShaderForValidation,
  DEFAULT_GLOBE_PINS,
  GLOBE_SHADER_SOURCES,
  GlobeView,
  latLonToUv,
  latLonToVec3,
  seasonStateFromYearProgress,
  shortestLonDelta,
  vec3ToLatLon,
} from "./index.js";

const close = (a: number, b: number, eps = 1e-6): void => { expect(Math.abs(a - b)).toBeLessThan(eps); };

describe("latLonToVec3", () => {
  it("maps equator, poles, prime meridian and 90°E", () => {
    const e = latLonToVec3(0, 0); close(e.x, 1); close(e.y, 0); close(e.z, 0);
    const n = latLonToVec3(90, 0); close(n.y, 1); close(Math.hypot(n.x, n.z), 0);
    const s = latLonToVec3(-90, 45); close(s.y, -1);
    const east = latLonToVec3(0, 90); close(east.x, 0); close(east.z, -1);
    const west = latLonToVec3(0, -90); close(west.z, 1);
    const anti = latLonToVec3(0, 180); close(anti.x, -1);
  });
  it("supports custom radius and out vector, and round-trips Nordfjord", () => {
    const out = new THREE.Vector3();
    const v = latLonToVec3(62.5, 7.1, 2.5, out);
    expect(v).toBe(out);
    close(v.length(), 2.5);
    const ll = vec3ToLatLon(v);
    close(ll.lat, 62.5, 1e-9); close(ll.lon, 7.1, 1e-9);
  });
  it("matches THREE.SphereGeometry UV mapping exactly", () => {
    const geo = new THREE.SphereGeometry(1, 36, 18);
    const pos = geo.getAttribute("position"), uv = geo.getAttribute("uv");
    let checked = 0;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      if (Math.abs(y) > 0.999) continue;
      const u = uv.getX(i), vv = uv.getY(i);
      const lat = vv * 180 - 90, lon = u * 360 - 180;
      const p = latLonToVec3(lat, lon);
      close(p.x, pos.getX(i), 1e-5); close(p.y, y, 1e-5); close(p.z, pos.getZ(i), 1e-5);
      checked++;
    }
    expect(checked).toBeGreaterThan(500);
    const nf = latLonToUv(62.5, 7.1);
    close(nf.u, (7.1 + 180) / 360); close(nf.v, (62.5 + 90) / 180);
  });
  it("wraps shortest longitude deltas", () => {
    expect(shortestLonDelta(170, -170)).toBeCloseTo(20);
    expect(shortestLonDelta(-170, 170)).toBeCloseTo(-20);
  });
});

describe("continent map", () => {
  const map = bakeContinentMap();
  it("is deterministic and correctly configured", () => {
    const again = bakeContinentData();
    expect(again.data.length).toBe(512 * 256 * 4);
    expect(again.data.every((x, i) => x === map.data[i])).toBe(true);
    expect(map.texture.image.width).toBe(512);
    expect(map.texture.wrapS).toBe(THREE.RepeatWrapping);
    expect(map.texture.wrapT).toBe(THREE.ClampToEdgeWrapping);
    expect(map.texture.minFilter).toBe(THREE.LinearMipmapLinearFilter);
    expect(map.texture.generateMipmaps).toBe(true);
  });
  it("puts Nordfjord on land with city glow", () => {
    const s = map.sample(62.5, 7.1);
    expect(s.isLand).toBe(true);
    expect(s.city).toBeGreaterThan(0.3);
  });
  it("has a dry Sahara, wet Amazon, oceans and polar Antarctica", () => {
    const sahara = map.sample(23, 12);
    expect(sahara.isLand).toBe(true);
    expect(sahara.moisture).toBeLessThan(0.2);
    const amazon = map.sample(-4, -62);
    expect(amazon.isLand).toBe(true);
    expect(amazon.moisture).toBeGreaterThan(0.7);
    expect(map.sample(0, -150).isLand).toBe(false);
    expect(map.sample(30, -40).isLand).toBe(false);
    expect(map.sample(-30, 80).isLand).toBe(false);
    expect(map.sample(-85, 0).isLand).toBe(true);
    expect(map.sample(-80, 120).isLand).toBe(true);
  });
  it("recognises key landmasses", () => {
    const land: readonly (readonly [number, number, string])[] = [
      [45, -100, "North America"], [-15, -55, "South America"], [5, 20, "Africa"], [-25, 134, "Australia"], [75, -40, "Greenland"],
      [65, -18, "Iceland"], [52.5, -1.5, "Great Britain"], [53, -8, "Ireland"], [36, 138.5, "Japan"], [60, 90, "Siberia"],
      [-20, 46.5, "Madagascar"], [-43.5, 171, "New Zealand"], [0.5, 114, "Borneo"], [64, 15, "Scandinavia"],
    ];
    for (const [lat, lon, name] of land) expect(map.sample(lat, lon).isLand, name).toBe(true);
    for (const [lat, lon, name] of [[43, 34, "Black Sea"], [35, 18, "Mediterranean"], [60, -86, "Hudson Bay"], [-30, -20, "S Atlantic"]] as const) {
      expect(map.sample(lat, lon).isLand, name).toBe(false);
    }
  });
});

function makeView(opts: ConstructorParameters<typeof GlobeView>[0] = {}): GlobeView {
  return new GlobeView({ textureWidth: 256, textureHeight: 128, starCount: 300, ...opts });
}

describe("GlobeView", () => {
  it("has ≤ 10 draw calls and all layers", () => {
    const v = makeView();
    expect(v.getDrawCallCount()).toBe(7);
    expect(v.getDrawCallCount()).toBeLessThanOrEqual(10);
    expect(v.earth.geometry.parameters.radius).toBe(1);
    expect(v.clouds.geometry.parameters.radius).toBeCloseTo(1.016);
    expect(v.atmosphere.geometry.parameters.radius).toBeCloseTo(1.055);
    expect(v.atmosphere.material.side).toBe(THREE.BackSide);
    expect(v.atmosphere.material.blending).toBe(THREE.AdditiveBlending);
    expect(v.atmosphere.material.depthWrite).toBe(false);
    expect(v.stars).toBeInstanceOf(THREE.Points);
    expect(v.moon.geometry.parameters.radius).toBeCloseTo(0.22);
    expect(v.moon.position.length()).toBeCloseTo(4.2, 1);
    expect(v.pinMesh.count).toBe(DEFAULT_GLOBE_PINS.length);
    expect(v.pins.find((p) => p.id === "nordfjord")?.isHome).toBe(true);
    expect(v.homeHalo.visible).toBe(true);
    const halo = vec3ToLatLon(v.homeHalo.position);
    expect(halo.lat).toBeCloseTo(62.5, 4); expect(halo.lon).toBeCloseTo(7.1, 4);
    for (const m of [v.earth.material, v.clouds.material, v.atmosphere.material, v.moon.material, v.stars.material]) {
      expect(m.type).toBe("ShaderMaterial");
      expect(m.fragmentShader).not.toMatch(/[^a]sin\(/);
    }
    v.dispose();
  });

  it("setSeasonState updates every season uniform and the axial tilt", () => {
    const v = makeView({ dayLengthSec: 0 });
    const u = v.earth.material.uniforms;
    v.setSeasonState({ yearProgress: 0.4719, snowCoverage: 0.3, autumnWarmth: 0.1, springTint: 0.7, cityGlow: 1.5 });
    expect(u.uYearProgress.value).toBeCloseTo(0.4719);
    expect(u.uSnowCoverage.value).toBeCloseTo(0.3);
    expect(u.uAutumnWarmth.value).toBeCloseTo(0.1);
    expect(u.uSpringTint.value).toBeCloseTo(0.7);
    expect(u.uCityGlow.value).toBeCloseTo(1.5);
    expect(u.uSunDir.value.y).toBeCloseTo(Math.sin((23.44 * Math.PI) / 180), 3); // June solstice
    v.setSeasonState({ ...seasonStateFromYearProgress(0.9719) });
    expect(u.uSunDir.value.y).toBeCloseTo(-Math.sin((23.44 * Math.PI) / 180), 3); // December solstice
    v.setSeasonState({ yearProgress: 0.5, snowCoverage: 1, autumnWarmth: 0, springTint: 0, sunTiltRad: 0.1 });
    expect(u.uSunDir.value.y).toBeCloseTo(Math.sin(0.1), 5);
    expect(v.clouds.material.uniforms.uSunDir.value.equals(u.uSunDir.value)).toBe(true);
    expect(v.atmosphere.material.uniforms.uSunDir.value.equals(u.uSunDir.value)).toBe(true);
    expect(seasonStateFromYearProgress(0.8).season).toBe("autumn");
    expect(seasonStateFromYearProgress(0.02).season).toBe("winter");
    v.dispose();
  });

  it("focusLatLon + zoom-in fires onZoomToSurface('nordfjord')", () => {
    const onZoom = vi.fn();
    const v = makeView({ onZoomToSurface: onZoom, initialLat: 10, initialLon: -170 });
    v.focusLatLon(62.5, 7.1);
    for (let i = 0; i < 300; i++) v.update(1 / 30);
    expect(v.lat).toBeCloseTo(62.5, 1);
    expect(v.lon).toBeCloseTo(7.1, 1);
    v.setDistance(1.15);
    for (let i = 0; i < 120; i++) v.update(1 / 30);
    expect(onZoom).toHaveBeenCalledTimes(1);
    expect(onZoom).toHaveBeenCalledWith("nordfjord");
    v.setDistance(3);
    for (let i = 0; i < 120; i++) v.update(1 / 30);
    v.setDistance(1.15);
    for (let i = 0; i < 120; i++) v.update(1 / 30);
    expect(onZoom).toHaveBeenCalledTimes(2);
    v.dispose();
  });

  it("picks the Nordfjord pin at its screen position", () => {
    const onZoom = vi.fn(), onSelect = vi.fn();
    const v = makeView({ onZoomToSurface: onZoom, onSelectPin: onSelect, initialDistance: 2.2 });
    v.resize(800, 600);
    v.focusLatLon(62.5, 7.1, true);
    v.update(0);
    const p = latLonToVec3(62.5, 7.1, 1.03).project(v.camera);
    expect(v.pickPin(p.x, p.y)?.id).toBe("nordfjord");
    v.selectAt(p.x, p.y);
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onZoom).toHaveBeenCalledWith("nordfjord");
    // far side of the globe: nothing
    const q = latLonToVec3(-13.5, -72, 1.03).project(v.camera);
    expect(v.pickPin(q.x, q.y)?.id).not.toBe("cusco");
    v.dispose();
  });

  it("controls attach, drag with inertia, and detach cleanly", () => {
    const listeners = new Map<string, (e: unknown) => void>();
    const el = {
      style: {} as Record<string, string>, clientHeight: 600,
      addEventListener: (t: string, f: (e: unknown) => void) => { listeners.set(t, f); },
      removeEventListener: (t: string) => { listeners.delete(t); },
      setPointerCapture: () => undefined,
      getBoundingClientRect: () => ({ left: 0, top: 0, width: 800, height: 600 }),
    };
    const v = makeView({ dayLengthSec: 0 });
    v.attachControls(el as unknown as HTMLElement);
    expect(listeners.size).toBe(6);
    const lon0 = v.lon;
    const fire = (t: string, x: number, y: number) => listeners.get(t)?.({ type: t, pointerId: 1, clientX: x, clientY: y, preventDefault: () => undefined });
    fire("pointerdown", 400, 300); fire("pointermove", 300, 300); fire("pointerup", 300, 300);
    expect(v.lon).not.toBe(lon0);
    const lon1 = v.lon;
    v.update(0.05);
    expect(v.lon).not.toBe(lon1); // inertia
    const d0 = v.targetDistance;
    listeners.get("wheel")?.({ deltaY: -100, deltaMode: 0, preventDefault: () => undefined });
    expect(v.targetDistance).toBeLessThan(d0);
    v.detachControls();
    expect(listeners.size).toBe(0);
    v.dispose();
    expect(v.isDisposed).toBe(true);
    expect(() => v.update(0.016)).not.toThrow();
    expect(() => v.dispose()).not.toThrow();
  });
});

describe("GLSL (WebGL2 / GLSL ES 3.00)", () => {
  it("contains no sin()-hash and uses tone mapping + colorspace output", () => {
    for (const [name, s] of Object.entries(GLOBE_SHADER_SOURCES)) {
      expect(s.fragment, name).toContain("#include <tonemapping_fragment>");
      expect(s.fragment, name).toContain("#include <colorspace_fragment>");
      expect(s.fragment + s.vertex, name).not.toMatch(/fract\(\s*sin\(/);
    }
  });

  it("all vertex + fragment shaders pass glslangValidator", async () => {
    const modName = "node:child_process";
    const cp = (await import(/* @vite-ignore */ modName)) as {
      spawnSync: (cmd: string, args: string[], o: { input: string; encoding: "utf8" }) => { status: number | null; stdout: string; stderr: string; error?: Error };
    };
    const probe = cp.spawnSync("glslangValidator", ["--version"], { input: "", encoding: "utf8" });
    if (probe.error || probe.status !== 0) { console.warn("glslangValidator not found; skipping"); return; }
    for (const [name, s] of Object.entries(GLOBE_SHADER_SOURCES)) {
      for (const stage of ["vertex", "fragment"] as const) {
        const src = composeShaderForValidation(stage, s[stage]);
        const r = cp.spawnSync("glslangValidator", ["--stdin", "-S", stage === "vertex" ? "vert" : "frag"], { input: src, encoding: "utf8" });
        expect(r.status, name + " " + stage + ":\n" + r.stdout + r.stderr).toBe(0);
      }
    }
  });
});
