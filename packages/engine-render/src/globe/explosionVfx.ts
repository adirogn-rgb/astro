/**
 * Stylized Planetary Annihilation-style explosion VFX, reusable in GlobeView (spherical normal)
 * and SurfaceView (up normal (0, 1, 0)).
 * Owner: Astro 3D & Modeller (packages/engine-render/src/globe/**).
 *
 * Three InstancedMeshes = 3 draw calls while anything is alive, 0 when idle (group.visible = false):
 *   1. plasma / fire core   – faceted icosahedron, additive, white-yellow → orange, expands + fades
 *   2. double shock rings   – fast main ring + delayed inner ring in the tangent plane, additive
 *   3. low-poly smoke puffs – a crown of 12 faceted icosahedra (MeshStandardMaterial) rolling
 *                             outward along the tangent plane and rising along the normal
 * update() is allocation-free: all matrices / vectors / quaternions / colours are preallocated.
 */
import * as THREE from "three";

export const EXPLOSION_MAX_ACTIVE = 8;
export const EXPLOSION_SMOKE_PUFFS = 12;
export const EXPLOSION_MAX_DRAW_CALLS = 3;
/** Seconds until an explosion has completely faded. */
export const EXPLOSION_DURATION = 2.6;

export interface ExplosionVfxOptions {
  /** Maximum simultaneous explosions (oldest is recycled). Default 8. */
  maxActive?: number;
  /** World-space radius multiplier applied to every spawn (e.g. 0.05 on the globe). Default 1. */
  baseScale?: number;
  /** Lifetime in seconds. Default EXPLOSION_DURATION. */
  duration?: number;
  /** Seed for deterministic puff layouts. */
  seed?: number;
}

const CORE_LIFE = 0.75;
const RING1_LIFE = 1.15;
const RING2_DELAY = 0.2;
const RING2_LIFE = 1.0;

interface Slot {
  alive: boolean;
  age: number;
  scale: number;
  readonly pos: THREE.Vector3;
  readonly n: THREE.Vector3;
  readonly t1: THREE.Vector3;
  readonly t2: THREE.Vector3;
  readonly ringQ: THREE.Quaternion;
  /** per puff: angle, outward speed, rise, size, delay, axisX, axisY, axisZ, spin */
  readonly puffs: Float32Array;
}

const PUFF_STRIDE = 9;
const Z_AXIS = new THREE.Vector3(0, 0, 1);

function easeOutCubic(x: number): number { const k = 1 - x; return 1 - k * k * k; }
function clamp01(x: number): number { return x < 0 ? 0 : x > 1 ? 1 : x; }

export class ExplosionVfxManager {
  readonly group: THREE.Group;
  readonly core: THREE.InstancedMesh<THREE.IcosahedronGeometry, THREE.MeshBasicMaterial>;
  readonly rings: THREE.InstancedMesh<THREE.RingGeometry, THREE.MeshBasicMaterial>;
  readonly smoke: THREE.InstancedMesh<THREE.IcosahedronGeometry, THREE.MeshStandardMaterial>;
  readonly maxActive: number;
  readonly duration: number;
  baseScale: number;

  private readonly slots: Slot[] = [];
  private nextSlot = 0;
  private rngState: number;
  private disposed = false;
  private active = 0;

  // scratch (no per-frame allocation)
  private readonly m = new THREE.Matrix4();
  private readonly q = new THREE.Quaternion();
  private readonly q2 = new THREE.Quaternion();
  private readonly p = new THREE.Vector3();
  private readonly s = new THREE.Vector3();
  private readonly axis = new THREE.Vector3();
  private readonly c = new THREE.Color();
  private readonly cHot = new THREE.Color(3.2, 2.9, 2.0);
  private readonly cFire = new THREE.Color(2.2, 0.75, 0.12);
  private readonly cRing1 = new THREE.Color(1.6, 0.9, 0.25);
  private readonly cRing2 = new THREE.Color(1.4, 1.1, 0.5);
  private readonly cSmokeHot = new THREE.Color(1.5, 0.62, 0.22);
  private readonly cSmoke = new THREE.Color(0.34, 0.3, 0.27);
  private readonly cAsh = new THREE.Color(0.22, 0.19, 0.17);

  constructor(options: ExplosionVfxOptions = {}) {
    this.maxActive = Math.max(1, Math.floor(options.maxActive ?? EXPLOSION_MAX_ACTIVE));
    this.baseScale = options.baseScale ?? 1;
    this.duration = Math.max(CORE_LIFE + 0.5, options.duration ?? EXPLOSION_DURATION);
    this.rngState = (options.seed ?? 0xb00f) >>> 0;
    this.group = new THREE.Group();
    this.group.name = "ExplosionVfx";
    this.group.visible = false;

    const coreMat = new THREE.MeshBasicMaterial({ name: "AstroExplosionCore", color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
    this.core = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), coreMat, this.maxActive);
    this.core.name = "ExplosionCore";
    this.core.renderOrder = 6;

    const ringMat = new THREE.MeshBasicMaterial({ name: "AstroExplosionRings", color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
    this.rings = new THREE.InstancedMesh(new THREE.RingGeometry(0.82, 1, 48, 1), ringMat, this.maxActive * 2);
    this.rings.name = "ExplosionRings";
    this.rings.renderOrder = 7;

    const smokeMat = new THREE.MeshStandardMaterial({ name: "AstroExplosionSmoke", color: 0xffffff, flatShading: true, roughness: 1, metalness: 0, emissive: new THREE.Color(0.09, 0.035, 0.012) });
    this.smoke = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), smokeMat, this.maxActive * EXPLOSION_SMOKE_PUFFS);
    this.smoke.name = "ExplosionSmoke";
    this.smoke.renderOrder = 5;

    for (const mesh of [this.core, this.rings, this.smoke] as const) {
      mesh.count = 0;
      mesh.visible = false;
      mesh.frustumCulled = false;
      mesh.setColorAt(0, this.c.setRGB(1, 1, 1)); // allocate instanceColor up-front
      this.group.add(mesh);
    }
    for (let i = 0; i < this.maxActive; i++) {
      this.slots.push({
        alive: false, age: 0, scale: 1,
        pos: new THREE.Vector3(), n: new THREE.Vector3(0, 1, 0), t1: new THREE.Vector3(1, 0, 0), t2: new THREE.Vector3(0, 0, 1),
        ringQ: new THREE.Quaternion(), puffs: new Float32Array(EXPLOSION_SMOKE_PUFFS * PUFF_STRIDE),
      });
    }
  }

  private rnd(): number {
    let a = (this.rngState = (this.rngState + 0x6d2b79f5) >>> 0);
    a = Math.imul(a ^ (a >>> 15), a | 1);
    a ^= a + Math.imul(a ^ (a >>> 7), a | 61);
    return ((a ^ (a >>> 14)) >>> 0) / 4294967296;
  }

  /** Spawn an explosion at a world position; normal = local "up" (sphere normal or (0,1,0)). */
  spawnExplosion(position: THREE.Vector3, normal: THREE.Vector3, scale = 1): void {
    if (this.disposed) return;
    let slot: Slot | undefined;
    for (let i = 0; i < this.slots.length; i++) { const s = this.slots[i]!; if (!s.alive) { slot = s; break; } }
    if (!slot) { slot = this.slots[this.nextSlot % this.slots.length]!; this.nextSlot++; }
    else if (!slot.alive) this.active++;
    slot.alive = true;
    slot.age = 0;
    slot.scale = Math.max(1e-4, scale) * this.baseScale;
    slot.pos.copy(position);
    slot.n.copy(normal);
    if (slot.n.lengthSq() < 1e-10) slot.n.set(0, 1, 0);
    slot.n.normalize();
    // tangent basis
    const helper = Math.abs(slot.n.y) < 0.9 ? this.axis.set(0, 1, 0) : this.axis.set(1, 0, 0);
    slot.t1.crossVectors(helper, slot.n).normalize();
    slot.t2.crossVectors(slot.n, slot.t1).normalize();
    slot.ringQ.setFromUnitVectors(Z_AXIS, slot.n);
    const P = slot.puffs;
    const base = this.rnd() * Math.PI * 2;
    for (let k = 0; k < EXPLOSION_SMOKE_PUFFS; k++) {
      const o = k * PUFF_STRIDE;
      P[o] = base + (k / EXPLOSION_SMOKE_PUFFS) * Math.PI * 2 + (this.rnd() - 0.5) * 0.35;
      P[o + 1] = 0.55 + this.rnd() * 0.55; // outward travel
      P[o + 2] = 0.18 + this.rnd() * 0.45; // rise
      P[o + 3] = 0.13 + this.rnd() * 0.1; // size
      P[o + 4] = this.rnd() * 0.12; // delay
      const ax = this.rnd() - 0.5, ay = this.rnd() - 0.5, az = this.rnd() - 0.5;
      const len = Math.hypot(ax, ay, az) || 1;
      P[o + 5] = ax / len; P[o + 6] = ay / len; P[o + 7] = az / len;
      P[o + 8] = (this.rnd() - 0.5) * 5;
    }
    this.writeInstances();
  }

  /** Advance all explosions; idle explosions cost nothing. */
  update(dt: number): void {
    if (this.disposed || this.active === 0) return;
    const step = Math.min(Math.max(dt, 0), 0.25);
    for (let i = 0; i < this.slots.length; i++) {
      const s = this.slots[i]!;
      if (!s.alive) continue;
      s.age += step;
      if (s.age >= this.duration) { s.alive = false; this.active--; }
    }
    this.writeInstances();
  }

  private writeInstances(): void {
    let nc = 0, nr = 0, ns = 0;
    const m = this.m, q = this.q, p = this.p, sc = this.s, c = this.c;
    const lifeScale = this.duration / EXPLOSION_DURATION;
    for (let i = 0; i < this.slots.length; i++) {
      const e = this.slots[i]!;
      if (!e.alive) continue;
      const S = e.scale, age = e.age / lifeScale;
      // 1) core
      if (age < CORE_LIFE) {
        const k = age / CORE_LIFE;
        const r = S * (0.08 + 0.34 * easeOutCubic(Math.min(1, k * 1.6)));
        const fade = (1 - k) * (1 - k);
        p.copy(e.n).multiplyScalar(S * 0.06 + r * 0.25).add(e.pos);
        q.setFromAxisAngle(e.n, age * 2.5);
        m.compose(p, q, sc.set(r, r, r));
        this.core.setMatrixAt(nc, m);
        c.copy(this.cHot).lerp(this.cFire, clamp01(k * 1.8)).multiplyScalar(fade);
        this.core.setColorAt(nc, c);
        nc++;
      }
      // 2) double shock rings
      for (let ring = 0; ring < 2; ring++) {
        const t = ring === 0 ? age : age - RING2_DELAY;
        const life = ring === 0 ? RING1_LIFE : RING2_LIFE;
        if (t < 0 || t >= life) continue;
        const k = t / life;
        const r = S * (ring === 0 ? 0.12 + 1.55 * easeOutCubic(k) : 0.08 + 1.0 * easeOutCubic(k));
        p.copy(e.n).multiplyScalar(S * 0.025).add(e.pos);
        m.compose(p, e.ringQ, sc.set(r, r, r));
        this.rings.setMatrixAt(nr, m);
        c.copy(ring === 0 ? this.cRing1 : this.cRing2).multiplyScalar((1 - k) * (1 - k) * (ring === 0 ? 1 : 0.8));
        this.rings.setColorAt(nr, c);
        nr++;
      }
      // 3) smoke crown
      const P = e.puffs;
      const smokeLife = 2.3;
      for (let k = 0; k < EXPLOSION_SMOKE_PUFFS; k++) {
        const o = k * PUFF_STRIDE;
        const t = Math.max(0, age - P[o + 4]!);
        if (t >= smokeLife) continue;
        const u = t / smokeLife;
        const ang = P[o]!;
        const dist = S * (0.1 + P[o + 1]! * easeOutCubic(Math.min(1, u * 1.3)));
        const rise = S * (0.04 + P[o + 2]! * u + 0.12 * Math.sqrt(u));
        const ca = Math.cos(ang), sa = Math.sin(ang);
        p.set(0, 0, 0).addScaledVector(e.t1, ca * dist).addScaledVector(e.t2, sa * dist).addScaledVector(e.n, rise).add(e.pos);
        const grow = 0.55 + 1.25 * Math.sqrt(u);
        const shrink = 1 - clamp01((u - 0.62) / 0.38);
        const sz = S * P[o + 3]! * grow * shrink * shrink;
        this.axis.set(P[o + 5]!, P[o + 6]!, P[o + 7]!);
        q.setFromAxisAngle(this.axis, ang + t * P[o + 8]!);
        m.compose(p, q, sc.set(sz, sz * 0.88, sz));
        this.smoke.setMatrixAt(ns, m);
        const hot = clamp01(1 - u * 3.2);
        c.copy(this.cSmoke).lerp(this.cAsh, clamp01((u - 0.4) / 0.6)).lerp(this.cSmokeHot, hot);
        this.smoke.setColorAt(ns, c);
        ns++;
      }
    }
    this.flush(this.core, nc);
    this.flush(this.rings, nr);
    this.flush(this.smoke, ns);
    this.group.visible = nc + nr + ns > 0;
  }

  private flush(mesh: THREE.InstancedMesh, count: number): void {
    mesh.count = count;
    mesh.visible = count > 0;
    if (count > 0) {
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }
  }

  /** Explosions currently alive. */
  get activeCount(): number { return this.active; }

  /** Visible draw calls this frame: 0 when idle, ≤ 3 when active. */
  get drawCallCount(): number {
    if (!this.group.visible) return 0;
    return (this.core.visible && this.core.count > 0 ? 1 : 0) + (this.rings.visible && this.rings.count > 0 ? 1 : 0) + (this.smoke.visible && this.smoke.count > 0 ? 1 : 0);
  }

  /** Kill every explosion immediately. */
  clear(): void {
    for (let i = 0; i < this.slots.length; i++) this.slots[i]!.alive = false;
    this.active = 0;
    this.flush(this.core, 0);
    this.flush(this.rings, 0);
    this.flush(this.smoke, 0);
    this.group.visible = false;
  }

  get isDisposed(): boolean { return this.disposed; }

  dispose(): void {
    if (this.disposed) return;
    this.clear();
    this.disposed = true;
    for (const mesh of [this.core, this.rings, this.smoke] as const) {
      mesh.geometry.dispose();
      mesh.material.dispose();
      mesh.dispose();
    }
    this.group.removeFromParent();
    this.group.clear();
  }
}
