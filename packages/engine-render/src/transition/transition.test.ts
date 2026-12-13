import { describe, expect, it } from "vitest";
import * as THREE from "three";
import { composeShaderForValidation } from "../globe/shaderValidation.js";
import {
  CLOUD_VEIL_SHADER_SOURCES, GLOBE_CLOSE_ORBIT_DISTANCE, GLOBE_DIVE_DISTANCE, SURFACE_PITCH_DIVE_RAD, SURFACE_PITCH_HIGH_RAD,
  SURFACE_PITCH_LOW_RAD, ZOOM_GLOBE_T, ZOOM_LAND_T, ZOOM_MIDPOINT, ZoomCompositor, ZoomController, cloudVeilOpacity,
  createCloudVeilMaterial, easeInOutCubic, globeBlendForT, globeDistanceForT, hudViewModeForT, isGlobeInputZone,
  isSurfaceInputZone, pinchToZoomDelta, seasonVeilTint, surfaceDistanceForT, surfacePitchForT, transitionProgress,
  wheelToZoomDelta, zoomZoneForT,
} from "./index.js";

const deg = (r: number): number => (r * 180) / Math.PI;

describe("continuous zoomT zones", () => {
  it("maps zoomT to surface / transition / orbit", () => {
    expect(zoomZoneForT(0)).toBe("surface");
    expect(zoomZoneForT(0.45)).toBe("surface");
    expect(zoomZoneForT(0.46)).toBe("transition");
    expect(zoomZoneForT(ZOOM_MIDPOINT)).toBe("transition");
    expect(zoomZoneForT(0.68)).toBe("orbit");
    expect(zoomZoneForT(1)).toBe("orbit");
    expect(ZOOM_MIDPOINT).toBeCloseTo(0.565, 6);
    expect(transitionProgress(0.45)).toBe(0);
    expect(transitionProgress(0.68)).toBe(1);
  });
  it("input ownership never overlaps during the dive", () => {
    for (let t = 0; t <= 1.0001; t += 0.01) expect(isSurfaceInputZone(t) && isGlobeInputZone(t)).toBe(false);
    expect(isSurfaceInputZone(0.3)).toBe(true);
    expect(isGlobeInputZone(0.7)).toBe(true);
    expect(isSurfaceInputZone(0.55) || isGlobeInputZone(0.55)).toBe(false);
    expect(hudViewModeForT(0.559)).toBe("surface");
    expect(hudViewModeForT(0.56)).toBe("globe");
  });
});

describe("blend weights and cloud veil", () => {
  it("smoothstep globe blend is 0 / 0.5 / 1 and monotonic", () => {
    expect(globeBlendForT(0.45)).toBe(0);
    expect(globeBlendForT(0.3)).toBe(0);
    expect(globeBlendForT(ZOOM_MIDPOINT)).toBeCloseTo(0.5, 6);
    expect(globeBlendForT(0.68)).toBe(1);
    let prev = -1;
    for (let t = 0.4; t <= 0.7; t += 0.005) { const b = globeBlendForT(t); expect(b).toBeGreaterThanOrEqual(prev); prev = b; }
  });
  it("veil is 0 outside the dive and peaks at the midpoint", () => {
    for (const t of [0, 0.2, 0.45, 0.68, 0.8, 1]) expect(cloudVeilOpacity(t)).toBe(0);
    expect(cloudVeilOpacity(ZOOM_MIDPOINT)).toBeCloseTo(1, 6);
    for (let t = 0.46; t < 0.68; t += 0.01) expect(cloudVeilOpacity(t)).toBeLessThanOrEqual(cloudVeilOpacity(ZOOM_MIDPOINT) + 1e-9);
    expect(cloudVeilOpacity(0.451)).toBeLessThan(0.01);
    expect(cloudVeilOpacity(0.679)).toBeLessThan(0.01);
  });
  it("season tints: white summer, icy winter, amber autumn", () => {
    const summer = seasonVeilTint({ snowCoverage: 0, autumnWarmth: 0, springTint: 0 });
    const winter = seasonVeilTint({ snowCoverage: 1, autumnWarmth: 0, springTint: 0 });
    const autumn = seasonVeilTint({ snowCoverage: 0, autumnWarmth: 1, springTint: 0 });
    expect(Math.min(...summer)).toBeGreaterThan(0.94);
    expect(winter[2]).toBeGreaterThan(winter[0]);
    expect(autumn[0]).toBeGreaterThan(autumn[2]);
    expect(seasonVeilTint({ snowCoverage: Number.NaN, autumnWarmth: 3, springTint: -1 }).every(Number.isFinite)).toBe(true);
  });
});

describe("camera curves", () => {
  it("surface pitch rises 32° → 68° → 82° continuously", () => {
    expect(surfacePitchForT(0)).toBeCloseTo(SURFACE_PITCH_LOW_RAD, 6);
    expect(deg(surfacePitchForT(0.45))).toBeCloseTo(68, 4);
    expect(surfacePitchForT(0.68)).toBeCloseTo(SURFACE_PITCH_DIVE_RAD, 6);
    expect(surfacePitchForT(0.9)).toBeCloseTo(SURFACE_PITCH_DIVE_RAD, 6);
    expect(Math.abs(surfacePitchForT(0.4501) - SURFACE_PITCH_HIGH_RAD)).toBeLessThan(0.002);
    let prev = 0;
    for (let t = 0; t <= 0.68; t += 0.01) { const p = surfacePitchForT(t); expect(p).toBeGreaterThanOrEqual(prev); prev = p; }
  });
  it("surface distance is exponential and continuous at 0.45", () => {
    expect(surfaceDistanceForT(0, 20, 400)).toBeCloseTo(20, 6);
    expect(surfaceDistanceForT(0.45, 20, 400)).toBeCloseTo(400, 6);
    expect(Math.abs(surfaceDistanceForT(0.4501, 20, 400) - 400)).toBeLessThan(1);
    expect(surfaceDistanceForT(0.68, 20, 400)).toBeCloseTo(880, 6);
  });
  it("globe dives 1.48 → 1.07 over the dive and pulls out to orbitFar", () => {
    expect(globeDistanceForT(0.3)).toBeCloseTo(GLOBE_DIVE_DISTANCE, 6);
    expect(globeDistanceForT(0.45)).toBeCloseTo(GLOBE_DIVE_DISTANCE, 6);
    expect(globeDistanceForT(0.68)).toBeCloseTo(GLOBE_CLOSE_ORBIT_DISTANCE, 6);
    expect(Math.abs(globeDistanceForT(0.6799) - GLOBE_CLOSE_ORBIT_DISTANCE)).toBeLessThan(0.005);
    expect(globeDistanceForT(1, 3.1)).toBeCloseTo(3.1, 6);
    expect(globeDistanceForT(1, 4.7)).toBeCloseTo(4.7, 6);
    expect(globeDistanceForT(0.86)).toBeGreaterThan(2.4);
  });
  it("wheel / pinch deltas have the right sign", () => {
    expect(wheelToZoomDelta(100)).toBeGreaterThan(0);
    expect(wheelToZoomDelta(-100)).toBeLessThan(0);
    expect(wheelToZoomDelta(1e6)).toBeCloseTo(wheelToZoomDelta(200), 9);
    expect(pinchToZoomDelta(100, 200)).toBeLessThan(0);
    expect(pinchToZoomDelta(200, 100)).toBeGreaterThan(0);
    expect(pinchToZoomDelta(0, 100)).toBe(0);
  });
});

describe("ZoomController", () => {
  const run = (c: ZoomController, sec: number, step = 1 / 60): number[] => {
    const out: number[] = [];
    for (let t = 0; t < sec; t += step) out.push(c.update(step));
    return out;
  };
  it("flies to the surface in ~1.35 s along an eased curve", () => {
    const c = new ZoomController({ initialT: ZOOM_GLOBE_T });
    c.flyToSurface();
    const path = run(c, 1.4);
    expect(c.isFlying).toBe(false);
    expect(c.zoomT).toBeCloseTo(ZOOM_LAND_T, 6);
    for (let i = 1; i < path.length; i++) expect(path[i]!).toBeLessThanOrEqual(path[i - 1]! + 1e-9);
    expect(easeInOutCubic(0.5)).toBeCloseTo(0.5, 6);
  });
  it("reverses mid-flight without a jump", () => {
    const c = new ZoomController({ initialT: ZOOM_GLOBE_T });
    c.flyToSurface();
    run(c, 0.6);
    const mid = c.zoomT;
    expect(mid).toBeGreaterThan(ZOOM_LAND_T);
    expect(mid).toBeLessThan(ZOOM_GLOBE_T);
    c.flyToGlobe();
    const first = c.update(1 / 60);
    expect(Math.abs(first - mid)).toBeLessThan(0.01);
    run(c, 1.5);
    expect(c.zoomT).toBeCloseTo(ZOOM_GLOBE_T, 6);
  });
  it("wheel input cancels a flight and reverses immediately", () => {
    const c = new ZoomController({ initialT: 0.3 });
    c.flyToGlobe();
    run(c, 0.5);
    const at = c.zoomT;
    c.zoomBy(-0.05);
    expect(c.isFlying).toBe(false);
    expect(c.target).toBeCloseTo(at - 0.05, 6);
    c.update(1 / 60);
    expect(c.zoomT).toBeLessThan(at);
  });
  it("continuous wheel zoom-out passes surface → clouds → orbit", () => {
    const c = new ZoomController({ initialT: 0.2 });
    const zones = new Set<string>();
    for (let i = 0; i < 400; i++) { if (i % 3 === 0) c.zoomBy(wheelToZoomDelta(100)); c.update(1 / 60); zones.add(c.zone); }
    expect([...zones]).toEqual(["surface", "transition", "orbit"]);
    expect(c.zoomT).toBeGreaterThan(0.85);
  });
  it("settles out of the cloud dive when input stops, but holds debug values", () => {
    const c = new ZoomController({ initialT: 0.5 });
    c.zoomBy(0.001);
    run(c, 2.5);
    expect(c.zone).toBe("surface");
    const d = new ZoomController({ initialT: 0.3 });
    d.setZoomT(0.565);
    run(d, 2);
    expect(d.zoomT).toBeCloseTo(0.565, 6);
    expect(new ZoomController({ initialT: 5 }).zoomT).toBe(1);
  });
});

describe("cloud veil shader + compositor", () => {
  it("material defaults are sane", () => {
    const m = createCloudVeilMaterial();
    expect(m.depthTest).toBe(false);
    expect(m.toneMapped).toBe(true);
    expect(m.uniforms.uVeil.value).toBe(0);
    expect(CLOUD_VEIL_SHADER_SOURCES.fragment).not.toMatch(/\bsin\(/);
    expect(CLOUD_VEIL_SHADER_SOURCES.fragment).toContain("#include <tonemapping_fragment>");
    expect(CLOUD_VEIL_SHADER_SOURCES.fragment).toContain("#include <colorspace_fragment>");
    m.dispose();
  });
  it("compositor allocates and frees half-float targets", () => {
    const c = new ZoomCompositor({ releaseAfterSeconds: 1 });
    expect(c.allocated).toBe(false);
    c.setSize(320, 200);
    expect(c.allocated).toBe(true);
    expect(c.material.uniforms.tSurface.value?.type).toBe(THREE.HalfFloatType);
    c.tick(0.5);
    expect(c.allocated).toBe(true);
    c.tick(0.6);
    expect(c.allocated).toBe(false);
    c.dispose();
  });
  it("vertex + fragment shaders pass glslangValidator", async () => {
    const cp = (await import("node:" + "child_process")) as { spawnSync: (cmd: string, args: string[], o: { input: string; encoding: "utf8" }) => { error?: Error; status: number | null; stdout: string; stderr: string } };
    const probe = cp.spawnSync("glslangValidator", ["--version"], { input: "", encoding: "utf8" });
    if (probe.error || probe.status !== 0) { console.warn("glslangValidator not found; skipping"); return; }
    for (const stage of ["vertex", "fragment"] as const) {
      const src = composeShaderForValidation(stage, CLOUD_VEIL_SHADER_SOURCES[stage]);
      const r = cp.spawnSync("glslangValidator", ["--stdin", "-S", stage === "vertex" ? "vert" : "frag"], { input: src, encoding: "utf8" });
      expect(r.status, stage + ": " + r.stdout + r.stderr).toBe(0);
    }
  });
});
