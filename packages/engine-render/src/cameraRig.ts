/**
 * Unified surface CameraRig (desktop + touch) with damped inertia.
 *
 * Desktop: left-drag pan, wheel zoom, right/middle-drag rotate + tilt,
 * WASD/arrows pan, Q/E rotate, R/F tilt.
 * Touch: 1-finger pan, pinch zoom, 2-finger twist rotate, 2-finger vertical drag tilt.
 * Zoom-dependent pitch limits; the camera never goes below the terrain.
 */
import * as THREE from "three";
import type { CameraState } from "./types.js";

export interface CameraRigOptions {
  bounds: { minX: number; maxX: number; minZ: number; maxZ: number };
  /** Ground height (world units) at world (x, z). */
  heightAt: (x: number, z: number) => number;
  minDistance?: number;
  maxDistance?: number;
  /** Minimum clearance above the ground. Default 1.5. */
  clearance?: number;
  /** Damping rate (1/s). Higher = snappier. Default 10. */
  damping?: number;
  initial?: Partial<Pick<CameraState, "distance" | "yaw" | "pitch">> & { target?: { x: number; z: number } };
}

type Goal = { x: number; z: number; distance: number; yaw: number; pitch: number };

export class CameraRig {
  readonly state: CameraState;
  private readonly goal: Goal;
  private readonly opts: Required<Omit<CameraRigOptions, "initial">>;
  private readonly pointers = new Map<number, { x: number; y: number; button: number }>();
  private readonly keys = new Set<string>();
  private velX = 0;
  private velZ = 0;
  private lastMoveTime = 0;
  private pinchDist = 0;
  private pinchAngle = 0;
  private pinchMidY = 0;
  private el: HTMLElement | null = null;
  private readonly tmp = new THREE.Vector3();
  /** When false, wheel / pinch do not change the distance (an external zoom driver owns it). */
  zoomInputEnabled = true;
  private framed = false;
  private pitchOffset = 0;

  constructor(options: CameraRigOptions) {
    this.opts = {
      bounds: options.bounds, heightAt: options.heightAt,
      minDistance: options.minDistance ?? 6, maxDistance: options.maxDistance ?? 340,
      clearance: options.clearance ?? 1.5, damping: options.damping ?? 10,
    };
    const b = options.bounds;
    const init = options.initial ?? {};
    const tx = init.target?.x ?? (b.minX + b.maxX) / 2, tz = init.target?.z ?? (b.minZ + b.maxZ) / 2;
    this.goal = { x: tx, z: tz, distance: init.distance ?? 160, yaw: init.yaw ?? Math.PI * 0.25, pitch: init.pitch ?? 0.9 };
    this.state = {
      mode: "surface", target: { x: tx, y: this.groundAt(tx, tz), z: tz }, distance: this.goal.distance,
      yaw: this.goal.yaw, pitch: this.goal.pitch, fovDegrees: 50, near: 0.5, far: 2000,
    };
  }

  private groundAt(x: number, z: number): number {
    return Math.max(0, this.opts.heightAt(x, z));
  }

  /** Teleport target (e.g. after generating a new world). */
  reset(target: { x: number; z: number }, distance = 160): void {
    this.goal.x = this.state.target.x = target.x;
    this.goal.z = this.state.target.z = target.z;
    this.goal.distance = this.state.distance = distance;
    this.velX = this.velZ = 0;
  }

  /**
   * Glide (damped) to a framing; yaw takes the shortest way round.
   * immediate = true snaps the camera there (startup / new world).
   */
  flyTo(view: { target: { x: number; z: number }; distance?: number; yaw?: number; pitch?: number }, immediate = false): void {
    const g = this.goal, s = this.state, o = this.opts;
    g.x = Math.min(o.bounds.maxX, Math.max(o.bounds.minX, view.target.x));
    g.z = Math.min(o.bounds.maxZ, Math.max(o.bounds.minZ, view.target.z));
    if (view.distance !== undefined) g.distance = Math.min(o.maxDistance, Math.max(o.minDistance, view.distance));
    if (view.yaw !== undefined) {
      let d = (view.yaw - g.yaw) % (Math.PI * 2);
      if (d > Math.PI) d -= Math.PI * 2;
      if (d < -Math.PI) d += Math.PI * 2;
      g.yaw += d;
    }
    if (view.pitch !== undefined) g.pitch = view.pitch;
    this.velX = this.velZ = 0;
    if (immediate) {
      s.target.x = g.x; s.target.z = g.z; s.target.y = this.groundAt(g.x, g.z);
      s.distance = g.distance; s.yaw = g.yaw; s.pitch = g.pitch;
    }
  }

  /** Current goal (where the damped camera is heading). */
  get goalState(): Readonly<Goal> { return this.goal; }

  attach(el: HTMLElement): void {
    this.detach();
    this.el = el;
    el.addEventListener("pointerdown", this.onDown);
    el.addEventListener("pointermove", this.onMove);
    el.addEventListener("pointerup", this.onUp);
    el.addEventListener("pointercancel", this.onUp);
    el.addEventListener("wheel", this.onWheel, { passive: false });
    el.addEventListener("contextmenu", this.onContext);
    window.addEventListener("keydown", this.onKeyDown);
    window.addEventListener("keyup", this.onKeyUp);
    window.addEventListener("blur", this.onBlur);
  }

  detach(): void {
    const el = this.el;
    if (!el) return;
    el.removeEventListener("pointerdown", this.onDown);
    el.removeEventListener("pointermove", this.onMove);
    el.removeEventListener("pointerup", this.onUp);
    el.removeEventListener("pointercancel", this.onUp);
    el.removeEventListener("wheel", this.onWheel);
    el.removeEventListener("contextmenu", this.onContext);
    window.removeEventListener("keydown", this.onKeyDown);
    window.removeEventListener("keyup", this.onKeyUp);
    window.removeEventListener("blur", this.onBlur);
    this.el = null;
    this.pointers.clear();
    this.keys.clear();
  }

  /** Pan the goal by screen-space pixels (grab-the-ground feel). */
  panPixels(dx: number, dy: number): void {
    const k = this.goal.distance * 0.0018;
    const sy = Math.sin(this.goal.yaw), cy = Math.cos(this.goal.yaw);
    // right = (cos, -sin), forward (toward target) = (-sin, -cos)
    const mx = -dx * k * cy + dy * k * -sy;
    const mz = dx * k * sy + dy * k * -cy;
    this.goal.x += mx;
    this.goal.z += mz;
    const now = performance.now();
    const dt = Math.max(1, now - this.lastMoveTime) / 1000;
    this.lastMoveTime = now;
    this.velX = this.velX * 0.6 + (mx / dt) * 0.4;
    this.velZ = this.velZ * 0.6 + (mz / dt) * 0.4;
  }

  zoomBy(factor: number): void {
    this.goal.distance = Math.min(this.opts.maxDistance, Math.max(this.opts.minDistance, this.goal.distance * factor));
  }

  rotateBy(dYaw: number, dPitch: number): void {
    this.goal.yaw += dYaw;
    if (this.framed) this.pitchOffset = Math.min(0.25, Math.max(-0.3, this.pitchOffset + dPitch));
    else this.goal.pitch += dPitch;
  }

  /**
   * External framing (continuous zoom driver): sets distance + base pitch, ignoring maxDistance
   * so the camera can climb into the clouds. User tilt is kept as a small pitch offset.
   */
  setFraming(distance: number, pitch: number, immediate = true): void {
    this.framed = true;
    const g = this.goal, s = this.state;
    g.distance = Math.max(this.opts.minDistance, distance);
    const [pMin, pMax] = this.pitchLimits(g.distance);
    g.pitch = Math.min(pMax, Math.max(pMin, pitch + this.pitchOffset));
    if (immediate) { s.distance = g.distance; s.pitch = g.pitch; }
  }

  clearFraming(): void { this.framed = false; this.pitchOffset = 0; }
  get isFramed(): boolean { return this.framed; }

  private readonly onContext = (e: Event): void => e.preventDefault();
  private readonly onBlur = (): void => this.keys.clear();
  private readonly onKeyDown = (e: KeyboardEvent): void => {
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    this.keys.add(e.key.toLowerCase());
  };
  private readonly onKeyUp = (e: KeyboardEvent): void => { this.keys.delete(e.key.toLowerCase()); };
  private readonly onWheel = (e: WheelEvent): void => {
    e.preventDefault();
    if (!this.zoomInputEnabled) return;
    const delta = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
    this.zoomBy(Math.exp(Math.max(-200, Math.min(200, delta)) * 0.0015));
  };

  private readonly onDown = (e: PointerEvent): void => {
    this.el?.setPointerCapture(e.pointerId);
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, button: e.button });
    this.velX = this.velZ = 0;
    this.lastMoveTime = performance.now();
    if (this.pointers.size === 2) this.initPinch();
  };

  private initPinch(): void {
    const [a, b] = [...this.pointers.values()];
    if (!a || !b) return;
    this.pinchDist = Math.hypot(b.x - a.x, b.y - a.y);
    this.pinchAngle = Math.atan2(b.y - a.y, b.x - a.x);
    this.pinchMidY = (a.y + b.y) / 2;
  }

  private readonly onMove = (e: PointerEvent): void => {
    const p = this.pointers.get(e.pointerId);
    if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    p.x = e.clientX; p.y = e.clientY;
    if (this.pointers.size === 1) {
      if (e.pointerType === "mouse" && (p.button === 2 || p.button === 1)) this.rotateBy(-dx * 0.005, dy * 0.004);
      else this.panPixels(dx, dy);
    } else if (this.pointers.size === 2) {
      const [a, b] = [...this.pointers.values()];
      if (!a || !b) return;
      const dist = Math.hypot(b.x - a.x, b.y - a.y);
      const ang = Math.atan2(b.y - a.y, b.x - a.x);
      const midY = (a.y + b.y) / 2;
      if (this.zoomInputEnabled && this.pinchDist > 0 && dist > 0) this.zoomBy(this.pinchDist / dist);
      let dAng = ang - this.pinchAngle;
      if (dAng > Math.PI) dAng -= Math.PI * 2;
      if (dAng < -Math.PI) dAng += Math.PI * 2;
      this.rotateBy(dAng, (midY - this.pinchMidY) * 0.005);
      this.pinchDist = dist; this.pinchAngle = ang; this.pinchMidY = midY;
    }
  };

  private readonly onUp = (e: PointerEvent): void => {
    this.pointers.delete(e.pointerId);
    if (this.el?.hasPointerCapture(e.pointerId)) this.el.releasePointerCapture(e.pointerId);
    if (this.pointers.size === 2) this.initPinch();
    if (performance.now() - this.lastMoveTime > 80) this.velX = this.velZ = 0;
  };

  /** Pitch limits for the current zoom: close-up allows a low, horizon view. */
  pitchLimits(distance: number): [number, number] {
    const t = (distance - this.opts.minDistance) / (this.opts.maxDistance - this.opts.minDistance);
    return [0.18 + 0.6 * Math.min(1, Math.max(0, t)), 1.45];
  }

  /** Apply input, inertia and damping, then position the camera. */
  update(dt: number, camera: THREE.PerspectiveCamera): void {
    const g = this.goal, o = this.opts, s = this.state;
    // Keyboard.
    const k = this.keys;
    const kp = 420 * dt;
    let kx = 0, ky = 0;
    if (k.has("a") || k.has("arrowleft")) kx += kp;
    if (k.has("d") || k.has("arrowright")) kx -= kp;
    if (k.has("w") || k.has("arrowup")) ky += kp;
    if (k.has("s") || k.has("arrowdown")) ky -= kp;
    if (kx || ky) { this.panPixels(kx, ky); this.velX = this.velZ = 0; }
    if (k.has("q")) g.yaw += 1.6 * dt;
    if (k.has("e")) g.yaw -= 1.6 * dt;
    if (k.has("r")) this.rotateBy(0, 0.9 * dt);
    if (k.has("f")) this.rotateBy(0, -0.9 * dt);
    // Inertia after release.
    if (this.pointers.size === 0) {
      g.x += this.velX * dt; g.z += this.velZ * dt;
      const decay = Math.exp(-dt * 4);
      this.velX *= decay; this.velZ *= decay;
    }
    // Limits.
    g.x = Math.min(o.bounds.maxX, Math.max(o.bounds.minX, g.x));
    g.z = Math.min(o.bounds.maxZ, Math.max(o.bounds.minZ, g.z));
    const [pMin, pMax] = this.pitchLimits(g.distance);
    g.pitch = Math.min(pMax, Math.max(pMin, g.pitch));
    // Damping.
    const a = 1 - Math.exp(-dt * o.damping);
    s.target.x += (g.x - s.target.x) * a;
    s.target.z += (g.z - s.target.z) * a;
    s.target.y += (this.groundAt(s.target.x, s.target.z) - s.target.y) * a;
    s.distance += (g.distance - s.distance) * a;
    s.yaw += (g.yaw - s.yaw) * a;
    s.pitch += (g.pitch - s.pitch) * a;
    // Place camera.
    const cp = Math.cos(s.pitch);
    const pos = this.tmp.set(
      s.target.x + s.distance * cp * Math.sin(s.yaw),
      s.target.y + s.distance * Math.sin(s.pitch),
      s.target.z + s.distance * cp * Math.cos(s.yaw),
    );
    const minY = this.groundAt(pos.x, pos.z) + o.clearance;
    if (pos.y < minY) pos.y = minY;
    camera.position.copy(pos);
    camera.lookAt(s.target.x, s.target.y, s.target.z);
    s.near = Math.max(0.2, s.distance * 0.01);
    s.far = Math.max(1200, s.distance * 8);
    if (camera.near !== s.near || camera.far !== s.far) {
      camera.near = s.near; camera.far = s.far;
      camera.updateProjectionMatrix();
    }
  }
}
