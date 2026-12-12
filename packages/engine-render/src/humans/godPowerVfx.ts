/**
 * God-power VFX: expanding golden light rings (bless / spawn_humans), earth
 * pulse rings (raise_land / lower_land), falling rain streaks (rain) and a
 * ground reticle that follows the pointer. At most 3 draw calls in total:
 * 1 ring InstancedMesh + 1 raindrop InstancedMesh + 1 reticle Mesh, each only
 * visible while it has something to draw. Zero per-frame allocations.
 * Owner: Astro 3D & Modeller.
 */
import * as THREE from "three";
import type { HeightQuery } from "./humanRenderer.js";

export type GodPowerVfxKind = "bless" | "spawn_humans" | "rain" | "raise_land" | "lower_land";
export const GOD_POWER_VFX_KINDS: readonly GodPowerVfxKind[] = ["bless", "spawn_humans", "rain", "raise_land", "lower_land"];

export interface GodPowerVfxOptions {
  maxRings?: number;
  maxRaindrops?: number;
  heightAt?: HeightQuery;
}

/** Upper bound of draw calls this renderer can issue. */
export const GOD_POWER_VFX_MAX_DRAW_CALLS = 3;
export const GOD_POWER_MAX_EFFECTS = 16;

interface KindProfile {
  readonly duration: number;
  readonly rings: number;
  readonly ringStagger: number;
  readonly ringLife: number;
  /** Linear colour (additive). */
  readonly color: readonly [number, number, number];
  readonly intensity: number;
  /** 1 = expand outwards, -1 = contract inwards. */
  readonly direction: 1 | -1;
  readonly defaultRadius: number;
}

export const GOD_POWER_VFX_PROFILES: Readonly<Record<GodPowerVfxKind, KindProfile>> = {
  bless: { duration: 1.7, rings: 3, ringStagger: 0.22, ringLife: 1.2, color: [1.0, 0.7, 0.22], intensity: 1.0, direction: 1, defaultRadius: 6 },
  spawn_humans: { duration: 1.3, rings: 2, ringStagger: 0.25, ringLife: 1.0, color: [1.0, 0.86, 0.55], intensity: 0.9, direction: 1, defaultRadius: 3 },
  rain: { duration: 4.5, rings: 1, ringStagger: 0, ringLife: 1.2, color: [0.35, 0.5, 0.7], intensity: 0.35, direction: 1, defaultRadius: 8 },
  raise_land: { duration: 1.0, rings: 2, ringStagger: 0.18, ringLife: 0.8, color: [0.62, 0.44, 0.22], intensity: 0.5, direction: 1, defaultRadius: 5 },
  lower_land: { duration: 1.0, rings: 2, ringStagger: 0.18, ringLife: 0.8, color: [0.4, 0.28, 0.16], intensity: 0.5, direction: -1, defaultRadius: 5 },
};

const RAIN_FALL_TAIL = 2.0;
const RAIN_TOP = 9;

interface Effect {
  active: boolean;
  kind: GodPowerVfxKind;
  x: number;
  z: number;
  y: number;
  radius: number;
  age: number;
  serial: number;
}

const smooth = (t: number): number => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

export class GodPowerVfxRenderer {
  readonly group: THREE.Group;
  readonly maxRings: number;
  readonly maxRaindrops: number;
  private readonly rings: THREE.InstancedMesh<THREE.RingGeometry, THREE.MeshBasicMaterial>;
  private readonly drops: THREE.InstancedMesh<THREE.BoxGeometry, THREE.MeshBasicMaterial>;
  private readonly reticle: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial>;
  private readonly effects: Effect[] = [];
  /** Per drop: x, y, z, speed, effect slot (-1 = free). */
  private readonly dropData: Float32Array;
  private heightAt: HeightQuery | undefined;
  private serial = 0;
  private seed = 0x9e3779b9;
  private reticleTime = 0;
  private reticleRadius = 1;
  private readonly m = new THREE.Matrix4();
  private readonly p = new THREE.Vector3();
  private readonly q = new THREE.Quaternion();
  private readonly s = new THREE.Vector3();
  private readonly c = new THREE.Color();
  private disposed = false;

  constructor(options: GodPowerVfxOptions = {}) {
    this.maxRings = Math.max(1, Math.floor(options.maxRings ?? 32));
    this.maxRaindrops = Math.max(1, Math.floor(options.maxRaindrops ?? 384));
    this.heightAt = options.heightAt;
    this.group = new THREE.Group();
    this.group.name = "AstroGodPowerVfx";

    const ringGeo = new THREE.RingGeometry(0.86, 1, 40, 1);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    this.rings = new THREE.InstancedMesh(ringGeo, ringMat, this.maxRings);
    this.rings.name = "AstroGodPowerRings";
    this.rings.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.rings.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(this.maxRings * 3), 3);
    this.rings.instanceColor.setUsage(THREE.DynamicDrawUsage);

    const dropGeo = new THREE.BoxGeometry(0.03, 0.55, 0.03);
    const dropMat = new THREE.MeshBasicMaterial({ color: new THREE.Color().setRGB(0.32, 0.42, 0.55, THREE.LinearSRGBColorSpace), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    this.drops = new THREE.InstancedMesh(dropGeo, dropMat, this.maxRaindrops);
    this.drops.name = "AstroGodPowerRain";
    this.drops.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.dropData = new Float32Array(this.maxRaindrops * 5);
    for (let i = 0; i < this.maxRaindrops; i++) this.dropData[i * 5 + 4] = -1;

    const retGeo = new THREE.RingGeometry(0.9, 1, 48, 1);
    retGeo.rotateX(-Math.PI / 2);
    const retMat = new THREE.MeshBasicMaterial({ color: new THREE.Color().setRGB(1.0, 0.78, 0.32, THREE.LinearSRGBColorSpace), transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide });
    this.reticle = new THREE.Mesh(retGeo, retMat);
    this.reticle.name = "AstroGodPowerReticle";

    for (const mesh of [this.rings, this.drops, this.reticle]) {
      mesh.frustumCulled = false;
      mesh.renderOrder = 10;
      mesh.visible = false;
      this.group.add(mesh);
    }
    this.rings.count = 0;
    this.drops.count = 0;
    for (let i = 0; i < GOD_POWER_MAX_EFFECTS; i++) {
      this.effects.push({ active: false, kind: "bless", x: 0, z: 0, y: 0, radius: 1, age: 0, serial: 0 });
    }
  }

  get activeEffectCount(): number {
    let n = 0;
    for (const e of this.effects) if (e.active) n++;
    return n;
  }

  /** Draw calls issued this frame (visible meshes, always <= 3). */
  get drawCallCount(): number {
    return (this.rings.visible ? 1 : 0) + (this.drops.visible ? 1 : 0) + (this.reticle.visible ? 1 : 0);
  }

  get ringCount(): number {
    return this.rings.count;
  }

  get raindropCount(): number {
    return this.drops.count;
  }

  get reticleMesh(): THREE.Mesh {
    return this.reticle;
  }

  private rand(): number {
    let t = (this.seed = (this.seed + 0x6d2b79f5) | 0);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  private ground(x: number, z: number, heightAt?: HeightQuery): number {
    const f = heightAt ?? this.heightAt;
    if (!f) return 0;
    const y = f(x, z);
    return Number.isFinite(y) ? y : 0;
  }

  trigger(kind: GodPowerVfxKind, x: number, z: number, radius?: number): void {
    if (this.disposed) return;
    const prof = GOD_POWER_VFX_PROFILES[kind];
    let slot = -1;
    let oldest = -1;
    for (let i = 0; i < this.effects.length; i++) {
      const e = this.effects[i]!;
      if (!e.active) { slot = i; break; }
      if (oldest < 0 || e.serial < this.effects[oldest]!.serial) oldest = i;
    }
    if (slot < 0) {
      slot = oldest;
      this.releaseDrops(slot);
    }
    const e = this.effects[slot]!;
    e.active = true;
    e.kind = kind;
    e.x = x;
    e.z = z;
    e.y = this.ground(x, z);
    e.radius = Math.max(0.1, radius ?? prof.defaultRadius);
    e.age = 0;
    e.serial = ++this.serial;
    if (kind === "rain") this.spawnDrops(slot, e);
  }

  private spawnDrops(slot: number, e: Effect): void {
    const want = Math.min(this.maxRaindrops, Math.max(24, Math.round(e.radius * e.radius * 2.5)));
    let placed = 0;
    for (let i = 0; i < this.maxRaindrops && placed < want; i++) {
      const o = i * 5;
      if (this.dropData[o + 4]! >= 0) continue;
      this.resetDrop(o, e, true);
      this.dropData[o + 4] = slot;
      placed++;
    }
  }

  private resetDrop(o: number, e: Effect, initial: boolean): void {
    const a = this.rand() * Math.PI * 2;
    const r = Math.sqrt(this.rand()) * e.radius;
    const x = e.x + Math.cos(a) * r;
    const z = e.z + Math.sin(a) * r;
    const d = this.dropData;
    d[o] = x;
    d[o + 2] = z;
    d[o + 1] = e.y + RAIN_TOP * (initial ? 0.4 + this.rand() * 0.9 : 0.9 + this.rand() * 0.3);
    d[o + 3] = 9 + this.rand() * 4;
  }

  private releaseDrops(slot: number): void {
    for (let i = 0; i < this.maxRaindrops; i++) if (this.dropData[i * 5 + 4] === slot) this.dropData[i * 5 + 4] = -1;
  }

  setReticle(x: number, z: number, radius: number, visible: boolean, color?: number | THREE.Color): void {
    if (this.disposed) return;
    this.reticle.visible = visible;
    if (!visible) return;
    this.reticleRadius = Math.max(0.05, radius);
    this.reticle.position.set(x, this.ground(x, z) + 0.15, z);
    this.reticle.scale.set(this.reticleRadius, 1, this.reticleRadius);
    if (color !== undefined) {
      if (typeof color === "number") this.reticle.material.color.setHex(color);
      else this.reticle.material.color.copy(color);
    }
  }

  update(dt: number, heightAt?: HeightQuery): void {
    if (this.disposed) return;
    const step = Number.isFinite(dt) && dt > 0 ? Math.min(dt, 0.25) : 0;
    if (heightAt) this.heightAt = heightAt;

    // Advance + expire effects.
    for (let i = 0; i < this.effects.length; i++) {
      const e = this.effects[i]!;
      if (!e.active) continue;
      e.age += step;
      const prof = GOD_POWER_VFX_PROFILES[e.kind];
      const end = prof.duration + (e.kind === "rain" ? RAIN_FALL_TAIL : 0);
      if (e.age >= end) {
        e.active = false;
        if (e.kind === "rain") this.releaseDrops(i);
      }
    }

    // Rings.
    let rc = 0;
    this.q.identity();
    for (let i = 0; i < this.effects.length && rc < this.maxRings; i++) {
      const e = this.effects[i]!;
      if (!e.active) continue;
      const prof = GOD_POWER_VFX_PROFILES[e.kind];
      for (let k = 0; k < prof.rings && rc < this.maxRings; k++) {
        const u = (e.age - k * prof.ringStagger) / prof.ringLife;
        if (u <= 0 || u >= 1) continue;
        const grow = 1 - (1 - u) * (1 - u);
        const scale = e.radius * (prof.direction > 0 ? 0.12 + 0.95 * grow : 1.05 - 0.85 * grow);
        const fade = prof.intensity * smooth(u / 0.15) * Math.pow(1 - u, 1.5);
        this.p.set(e.x, e.y + 0.08 + k * 0.01, e.z);
        this.s.set(scale, 1, scale);
        this.rings.setMatrixAt(rc, this.m.compose(this.p, this.q, this.s));
        this.c.setRGB(prof.color[0] * fade, prof.color[1] * fade, prof.color[2] * fade);
        this.rings.setColorAt(rc, this.c);
        rc++;
      }
    }
    this.rings.count = rc;
    this.rings.visible = rc > 0;
    if (rc > 0) {
      this.rings.instanceMatrix.needsUpdate = true;
      if (this.rings.instanceColor) this.rings.instanceColor.needsUpdate = true;
    }

    // Raindrops.
    let dc = 0;
    const d = this.dropData;
    for (let i = 0; i < this.maxRaindrops; i++) {
      const o = i * 5;
      const slot = d[o + 4]!;
      if (slot < 0) continue;
      const e = this.effects[slot]!;
      if (!e.active) { d[o + 4] = -1; continue; }
      d[o + 1] = d[o + 1]! - d[o + 3]! * step;
      const g = this.ground(d[o]!, d[o + 2]!);
      if (d[o + 1]! <= g) {
        if (e.age < GOD_POWER_VFX_PROFILES.rain.duration) this.resetDrop(o, e, false);
        else { d[o + 4] = -1; continue; }
      }
      const fadeIn = smooth(e.age / 0.4);
      this.p.set(d[o]!, d[o + 1]!, d[o + 2]!);
      this.s.set(1, Math.max(0.05, fadeIn), 1);
      this.drops.setMatrixAt(dc, this.m.compose(this.p, this.q, this.s));
      dc++;
    }
    this.drops.count = dc;
    this.drops.visible = dc > 0;
    if (dc > 0) this.drops.instanceMatrix.needsUpdate = true;

    // Reticle: gentle breathing pulse.
    if (this.reticle.visible) {
      this.reticleTime += step;
      const k = this.reticleRadius * (1 + 0.04 * Math.sin(this.reticleTime * 4));
      this.reticle.scale.set(k, 1, k);
    }
  }

  clear(): void {
    for (const e of this.effects) e.active = false;
    for (let i = 0; i < this.maxRaindrops; i++) this.dropData[i * 5 + 4] = -1;
    this.rings.count = 0;
    this.drops.count = 0;
    this.rings.visible = false;
    this.drops.visible = false;
    this.reticle.visible = false;
  }

  dispose(): void {
    if (this.disposed) return;
    this.clear();
    this.disposed = true;
    this.group.removeFromParent();
    this.group.clear();
    this.rings.dispose();
    this.drops.dispose();
    this.rings.geometry.dispose();
    this.rings.material.dispose();
    this.drops.geometry.dispose();
    this.drops.material.dispose();
    this.reticle.geometry.dispose();
    this.reticle.material.dispose();
  }
}
