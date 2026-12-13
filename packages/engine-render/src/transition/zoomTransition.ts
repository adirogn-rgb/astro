/**
 * Universim-style continuous zoom between the living surface and the 3D Earth globe.
 *
 * One parameter zoomT ∈ [0, 1] drives everything:
 *   0.00 – 0.45  Surface zone: SurfaceView only; camera rises from a low ~32° oblique to a ~68° aerial view.
 *   0.45 – 0.68  Atmospheric dive / ascent: Surface + Globe rendered to targets and cross-blended
 *                through a procedural sunlit cloud veil (surface pitch → 82°, globe d 1.07 → 1.48 over Nordfjord).
 *   0.68 – 1.00  Orbit zone: GlobeView only; pulls back from close European orbit to the full Earth + Moon.
 */
import * as THREE from "three";
import { createCloudVeilMaterial, type CloudVeilMaterial } from "./cloudVeil.js";

export const ZOOM_SURFACE_END = 0.45;
export const ZOOM_ORBIT_START = 0.68;
export const ZOOM_MIDPOINT = (ZOOM_SURFACE_END + ZOOM_ORBIT_START) / 2; // 0.565
/** Surface camera/god-power input is live below this zoomT. */
export const ZOOM_SURFACE_INPUT_MAX = 0.48;
/** Globe rotation / pin taps are live above this zoomT. */
export const ZOOM_GLOBE_INPUT_MIN = 0.62;
/** HUD switches between surface and globe layouts here. */
export const ZOOM_HUD_SWITCH = 0.56;
/** "Land i Nordfjord" / Overflate destination. */
export const ZOOM_LAND_T = 0.22;
/** "Klode" destination and start view. */
export const ZOOM_GLOBE_T = 0.86;
/** Duration of button flights (seconds). */
export const ZOOM_FLIGHT_SECONDS = 1.35;

export const SURFACE_PITCH_LOW_RAD = (32 * Math.PI) / 180;
export const SURFACE_PITCH_HIGH_RAD = (68 * Math.PI) / 180;
export const SURFACE_PITCH_DIVE_RAD = (82 * Math.PI) / 180;
export const GLOBE_DIVE_DISTANCE = 1.07;
export const GLOBE_CLOSE_ORBIT_DISTANCE = 1.48;
export const GLOBE_ORBIT_FAR_DISTANCE = 3.1;

export type ZoomZone = "surface" | "transition" | "orbit";

const clamp01 = (v: number): number => Math.min(1, Math.max(0, Number.isFinite(v) ? v : 0));

export function smoothstep(e0: number, e1: number, x: number): number {
  if (e0 === e1) return x < e0 ? 0 : 1;
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
}

export function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export function zoomZoneForT(t: number): ZoomZone {
  if (t <= ZOOM_SURFACE_END) return "surface";
  if (t >= ZOOM_ORBIT_START) return "orbit";
  return "transition";
}

/** 0 at the surface edge of the dive … 1 at the orbit edge. */
export function transitionProgress(t: number): number {
  return clamp01((t - ZOOM_SURFACE_END) / (ZOOM_ORBIT_START - ZOOM_SURFACE_END));
}

/** Compositor weight of the globe image (0 = surface only, 1 = globe only). */
export function globeBlendForT(t: number): number {
  return smoothstep(ZOOM_SURFACE_END, ZOOM_ORBIT_START, t);
}

/** Cloud veil strength: 0 outside the dive, peaks at 1 at the midpoint (0.565), C¹-smooth at the edges. */
export function cloudVeilOpacity(t: number): number {
  if (t <= ZOOM_SURFACE_END || t >= ZOOM_ORBIT_START) return 0;
  const s = Math.sin(Math.PI * transitionProgress(t));
  return s * s;
}

export function hudViewModeForT(t: number): "surface" | "globe" {
  return t >= ZOOM_HUD_SWITCH ? "globe" : "surface";
}

export const isSurfaceInputZone = (t: number): boolean => t < ZOOM_SURFACE_INPUT_MAX;
export const isGlobeInputZone = (t: number): boolean => t > ZOOM_GLOBE_INPUT_MIN;

/** Surface camera pitch (radians): 32° close-up → 68° aerial at 0.45 → 82° top-down at 0.68. */
export function surfacePitchForT(t: number): number {
  if (t <= ZOOM_SURFACE_END) {
    const u = clamp01(t / ZOOM_SURFACE_END);
    const e = u * u * (3 - 2 * u) * 0.65 + u * 0.35;
    return SURFACE_PITCH_LOW_RAD + (SURFACE_PITCH_HIGH_RAD - SURFACE_PITCH_LOW_RAD) * e;
  }
  const u = transitionProgress(t);
  const e = 1 - (1 - u) * (1 - u);
  return SURFACE_PITCH_HIGH_RAD + (SURFACE_PITCH_DIVE_RAD - SURFACE_PITCH_HIGH_RAD) * e;
}

/**
 * Surface camera distance: exponential from near (t = 0) to far (t = 0.45), then a subtle
 * radial pull-out (up to 2.2× far) while climbing into the clouds.
 */
export function surfaceDistanceForT(t: number, near: number, far: number): number {
  const n = Math.max(1e-3, near), f = Math.max(n, far);
  if (t <= ZOOM_SURFACE_END) return n * Math.pow(f / n, clamp01(t / ZOOM_SURFACE_END));
  const u = transitionProgress(t);
  return f * (1 + 1.2 * u * u * (3 - 2 * u));
}

/**
 * Globe camera distance (Earth radii): 1.07 at the coastline (≤ 0.45) → 1.48 close orbit (0.68)
 * → orbitFar (1.0). Exponential in altitude so the motion feels uniform.
 */
export function globeDistanceForT(t: number, orbitFar = GLOBE_ORBIT_FAR_DISTANCE): number {
  const lo = GLOBE_DIVE_DISTANCE - 1, mid = GLOBE_CLOSE_ORBIT_DISTANCE - 1, hi = Math.max(mid, orbitFar - 1);
  if (t <= ZOOM_SURFACE_END) return 1 + lo;
  if (t < ZOOM_ORBIT_START) return 1 + lo * Math.pow(mid / lo, transitionProgress(t));
  const s = clamp01((t - ZOOM_ORBIT_START) / (1 - ZOOM_ORBIT_START));
  const e = 1 - (1 - s) * (1 - s);
  return 1 + mid * Math.pow(hi / mid, e);
}

/** Wheel deltaY → zoomT delta (+ = zoom out). ~0.033 per 100px notch. */
export function wheelToZoomDelta(deltaY: number, deltaMode = 0): number {
  const d = deltaMode === 1 ? deltaY * 16 : deltaMode === 2 ? deltaY * 400 : deltaY;
  return Math.max(-200, Math.min(200, Number.isFinite(d) ? d : 0)) * 0.00033;
}

/** Pinch distance change → zoomT delta (fingers apart = zoom in = negative). */
export function pinchToZoomDelta(prevDist: number, dist: number): number {
  if (!(prevDist > 0) || !(dist > 0)) return 0;
  return Math.log(prevDist / dist) * 0.42;
}

// ---------------------------------------------------------------------------
// Controller
// ---------------------------------------------------------------------------

export interface ZoomControllerOptions {
  initialT?: number;
  /** Damping rate (1/s) towards the input target. Default 9. */
  damping?: number;
  /** Seconds without input before a stop inside the cloud dive settles to the nearest side. Default 0.5. */
  settleDelay?: number;
  flightSeconds?: number;
}

interface Flight { from: number; to: number; elapsed: number; duration: number }

/** Continuous, reversible zoomT state: damped wheel/pinch input + eased button flights. */
export class ZoomController {
  zoomT: number;
  target: number;
  private flight: Flight | null = null;
  private idle = 0;
  private hold = false;
  private readonly damping: number;
  private readonly settleDelay: number;
  private readonly flightSeconds: number;

  constructor(options: ZoomControllerOptions = {}) {
    this.zoomT = this.target = clamp01(options.initialT ?? ZOOM_GLOBE_T);
    this.damping = options.damping ?? 9;
    this.settleDelay = options.settleDelay ?? 0.5;
    this.flightSeconds = options.flightSeconds ?? ZOOM_FLIGHT_SECONDS;
  }

  get zone(): ZoomZone { return zoomZoneForT(this.zoomT); }
  get isFlying(): boolean { return this.flight !== null; }
  /** Destination of the current flight (or input target). */
  get destination(): number { return this.flight ? this.flight.to : this.target; }

  /** Continuous input (wheel / pinch). Cancels a flight and reverses immediately if needed. */
  zoomBy(dz: number): void {
    if (!Number.isFinite(dz) || dz === 0) return;
    if (this.flight) { this.target = this.zoomT; this.flight = null; }
    this.target = clamp01(this.target + dz);
    this.idle = 0;
    this.hold = false;
  }

  /** Eased flight along the same continuous curve (reversible: starts from the current zoomT). */
  flyTo(t: number, duration = this.flightSeconds): void {
    const to = clamp01(t);
    this.flight = { from: this.zoomT, to, elapsed: 0, duration: Math.max(0.01, duration) };
    this.target = to;
    this.idle = 0;
    this.hold = false;
  }

  flyToSurface(): void { this.flyTo(ZOOM_LAND_T); }
  flyToGlobe(): void { this.flyTo(ZOOM_GLOBE_T); }

  /** Jump (QA / debug). The value is held: no auto-settle until the next input. */
  setZoomT(t: number): void {
    this.zoomT = this.target = clamp01(t);
    this.flight = null;
    this.hold = true;
    this.idle = 0;
  }

  update(dtSec: number): number {
    const dt = Math.min(Math.max(Number.isFinite(dtSec) ? dtSec : 0, 0), 0.1);
    const f = this.flight;
    if (f) {
      f.elapsed += dt;
      const p = Math.min(1, f.elapsed / f.duration);
      this.zoomT = f.from + (f.to - f.from) * easeInOutCubic(p);
      if (p >= 1) { this.zoomT = this.target = f.to; this.flight = null; }
    } else {
      this.zoomT += (this.target - this.zoomT) * (1 - Math.exp(-dt * this.damping));
      if (Math.abs(this.target - this.zoomT) < 1e-4) this.zoomT = this.target;
      this.idle += dt;
      if (!this.hold && this.idle >= this.settleDelay && zoomZoneForT(this.target) === "transition") {
        this.flyTo(this.target < ZOOM_MIDPOINT ? 0.4 : 0.74, 0.9);
      }
    }
    return this.zoomT;
  }
}

// ---------------------------------------------------------------------------
// Unified zoom input (wheel + 2-finger pinch), shared by both views
// ---------------------------------------------------------------------------

export class ZoomInput {
  private el: HTMLElement | null = null;
  private readonly pointers = new Map<number, { x: number; y: number }>();
  private pinchDist = 0;

  constructor(private readonly onZoom: (dz: number) => void) {}

  attach(el: HTMLElement): void {
    this.detach();
    this.el = el;
    el.addEventListener("wheel", this.onWheel, { passive: false });
    el.addEventListener("pointerdown", this.onDown);
    el.addEventListener("pointermove", this.onMove);
    el.addEventListener("pointerup", this.onUp);
    el.addEventListener("pointercancel", this.onUp);
  }

  detach(): void {
    const el = this.el;
    if (!el) return;
    el.removeEventListener("wheel", this.onWheel);
    el.removeEventListener("pointerdown", this.onDown);
    el.removeEventListener("pointermove", this.onMove);
    el.removeEventListener("pointerup", this.onUp);
    el.removeEventListener("pointercancel", this.onUp);
    this.el = null;
    this.pointers.clear();
  }

  get pointerCount(): number { return this.pointers.size; }

  private dist(): number {
    const [a, b] = [...this.pointers.values()];
    return a && b ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
  }

  private readonly onWheel = (e: WheelEvent): void => {
    e.preventDefault();
    this.onZoom(wheelToZoomDelta(e.deltaY, e.deltaMode));
  };
  private readonly onDown = (e: PointerEvent): void => {
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (this.pointers.size === 2) this.pinchDist = this.dist();
  };
  private readonly onMove = (e: PointerEvent): void => {
    const p = this.pointers.get(e.pointerId);
    if (!p) return;
    p.x = e.clientX; p.y = e.clientY;
    if (this.pointers.size === 2) {
      const d = this.dist();
      const dz = pinchToZoomDelta(this.pinchDist, d);
      if (dz) this.onZoom(dz);
      this.pinchDist = d;
    }
  };
  private readonly onUp = (e: PointerEvent): void => {
    this.pointers.delete(e.pointerId);
    this.pinchDist = this.pointers.size === 2 ? this.dist() : 0;
  };
}

// ---------------------------------------------------------------------------
// Dual-pass compositor
// ---------------------------------------------------------------------------

export interface ZoomCompositorOptions {
  /** MSAA samples for the render targets (WebGL2). Default 0. */
  samples?: number;
  /** Render-target resolution scale relative to the drawing buffer. Default 1. */
  resolutionScale?: number;
  /** Free the render targets after this many seconds outside the dive. Default 3. */
  releaseAfterSeconds?: number;
}

export interface ZoomCompositeParams {
  blend: number;
  veil: number;
  zoomT: number;
  time: number;
  tint?: readonly [number, number, number];
}

/** Renders Surface + Globe into linear HDR targets and composites them through the cloud veil (1 extra draw call). */
export class ZoomCompositor {
  readonly material: CloudVeilMaterial;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly quad: THREE.Mesh<THREE.PlaneGeometry, CloudVeilMaterial>;
  private rtSurface: THREE.WebGLRenderTarget | null = null;
  private rtGlobe: THREE.WebGLRenderTarget | null = null;
  private w = 0;
  private h = 0;
  private idle = 0;
  private readonly samples: number;
  private readonly scale: number;
  private readonly releaseAfter: number;
  private readonly size = new THREE.Vector2();

  constructor(options: ZoomCompositorOptions = {}) {
    this.samples = Math.max(0, Math.floor(options.samples ?? 0));
    this.scale = Math.min(1, Math.max(0.25, options.resolutionScale ?? 1));
    this.releaseAfter = options.releaseAfterSeconds ?? 3;
    this.material = createCloudVeilMaterial();
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.material);
    this.quad.frustumCulled = false;
    this.quad.name = "AstroZoomCompositeQuad";
    this.scene.add(this.quad);
  }

  get allocated(): boolean { return this.rtSurface !== null; }
  get targetSize(): { width: number; height: number } { return { width: this.w, height: this.h }; }

  private makeTarget(w: number, h: number, name: string): THREE.WebGLRenderTarget {
    const rt = new THREE.WebGLRenderTarget(w, h, {
      type: THREE.HalfFloatType, format: THREE.RGBAFormat, depthBuffer: true, stencilBuffer: false,
      samples: this.samples, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false,
    });
    rt.texture.name = name;
    return rt;
  }

  /** (Re)allocate targets for a drawing-buffer size; no-op when unchanged. */
  setSize(width: number, height: number): void {
    const w = Math.max(1, Math.round(width * this.scale)), h = Math.max(1, Math.round(height * this.scale));
    if (this.rtSurface && w === this.w && h === this.h) return;
    this.releaseTargets();
    this.w = w; this.h = h;
    this.rtSurface = this.makeTarget(w, h, "AstroZoomSurfaceRT");
    this.rtGlobe = this.makeTarget(w, h, "AstroZoomGlobeRT");
    this.material.uniforms.tSurface.value = this.rtSurface.texture;
    this.material.uniforms.tGlobe.value = this.rtGlobe.texture;
  }

  render(
    renderer: THREE.WebGLRenderer,
    drawSurface: () => void,
    drawGlobe: () => void,
    params: ZoomCompositeParams,
  ): void {
    renderer.getDrawingBufferSize(this.size);
    this.setSize(this.size.x, this.size.y);
    const prev = renderer.getRenderTarget();
    try {
      renderer.setRenderTarget(this.rtSurface);
      drawSurface();
      renderer.setRenderTarget(this.rtGlobe);
      drawGlobe();
    } finally {
      renderer.setRenderTarget(prev);
    }
    const u = this.material.uniforms;
    u.uBlend.value = clamp01(params.blend);
    u.uVeil.value = clamp01(params.veil);
    u.uZoom.value = params.zoomT;
    u.uTime.value = params.time;
    u.uAspect.value = this.size.x / Math.max(1, this.size.y);
    if (params.tint) u.uTint.value.setRGB(params.tint[0], params.tint[1], params.tint[2]);
    renderer.render(this.scene, this.camera);
    this.idle = 0;
  }

  /** Call every frame; frees the targets after a while outside the dive. */
  tick(dtSec: number): void {
    if (!this.rtSurface) return;
    this.idle += Math.max(0, dtSec);
    if (this.idle >= this.releaseAfter) this.releaseTargets();
  }

  releaseTargets(): void {
    this.rtSurface?.dispose();
    this.rtGlobe?.dispose();
    this.rtSurface = this.rtGlobe = null;
    this.material.uniforms.tSurface.value = null;
    this.material.uniforms.tGlobe.value = null;
    this.w = this.h = 0;
  }

  dispose(): void {
    this.releaseTargets();
    this.quad.geometry.dispose();
    this.material.dispose();
    this.scene.clear();
  }
}
