/**
 * Deterministic Nordic wildlife: sheep flocks, deer at the forest edge and soaring sea birds.
 * Pure TypeScript — all randomness from a seeded PRNG stream.
 */
import type { Prng } from "@astro/engine-core";
import { OccupancyFlag, type SettlementLayout } from "@astro/engine-world";
import type { WalkMap } from "./walkMap.js";
import {
  MAX_DEER, MAX_SHEEP, type AnimalRenderData, type AnimalSpecies, type AnimalState, type GodPowerEffect,
} from "./types.js";

const RESERVED = OccupancyFlag.BUILDING | OccupancyFlag.ROAD | OccupancyFlag.BRIDGE | OccupancyFlag.DOCK | OccupancyFlag.FARM;
const TWO_PI = Math.PI * 2;

export interface Sites {
  /** Free dry grass tiles around the village. */
  meadows: number[];
  meadowSites: number[];
  /** Free dry tiles at the village outskirts (forest edge / hills). */
  woods: number[];
  woodSites: number[];
  /** Sea / coast / village points birds circle around (world coordinates). */
  seaPoints: { x: number; z: number }[];
  shorePoints: { x: number; z: number }[];
  center: { x: number; z: number };
}

function pickSpaced(list: readonly number[], count: number, spacing: number, width: number, rng: Prng): number[] {
  const out: number[] = [];
  if (!list.length) return out;
  for (let a = 0; a < count * 60 && out.length < count; a++) {
    const c = list[rng.nextInt(0, list.length - 1)]!;
    const cx = c % width, cz = Math.floor(c / width);
    if (out.every((o) => Math.hypot((o % width) - cx, Math.floor(o / width) - cz) >= spacing)) out.push(c);
  }
  if (!out.length) out.push(list[0]!);
  return out;
}

/** Scan the area around the village for meadows, forest edges and bird sites. */
export function collectSites(map: WalkMap, layout: SettlementLayout, rng: Prng): Sites {
  const g = layout.grid, W = map.width, D = map.depth, ts = map.tileSize;
  const cx = layout.centerTile.x, cz = layout.centerTile.z;
  const meadows: number[] = [], woods: number[] = [], woodsFar: number[] = [];
  const seaPoints: Sites["seaPoints"] = [], shorePoints: Sites["shorePoints"] = [];
  const nearReserved = (x: number, z: number): boolean => {
    for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) if (g.getMask(x + dx, z + dz) & RESERVED) return true;
    return false;
  };
  for (let z = Math.max(2, cz - 40); z <= Math.min(D - 3, cz + 40); z++) {
    for (let x = Math.max(2, cx - 40); x <= Math.min(W - 3, cx + 40); x++) {
      const i = z * W + x;
      const d = Math.hypot(x - cx, z - cz);
      if (g.isWater(x, z)) {
        if (d <= 40 && (x + z) % 5 === 0 && g.isNavigableBody(g.getWaterBodyId(x, z))) seaPoints.push({ x: x * ts, z: z * ts });
        continue;
      }
      if (!map.isDry(x, z)) continue;
      if (d <= 36 && (g.isWater(x + 1, z) || g.isWater(x - 1, z) || g.isWater(x, z + 1) || g.isWater(x, z - 1)) && (x + z) % 3 === 0) {
        shorePoints.push({ x: x * ts, z: z * ts });
      }
      if (g.occupancyMask[i]! & RESERVED) continue;
      if (map.heights[i]! < g.seaLevel + 0.5) continue;
      if (nearReserved(x, z)) continue;
      const slope = g.slope[i]!;
      if (d >= 5 && d <= 26 && slope < 0.45) meadows.push(i);
      if (d >= 10 && d <= 34) woods.push(i);
      else if (d >= 6 && d <= 40) woodsFar.push(i);
    }
  }
  const woodList = woods.length ? woods : woodsFar.length ? woodsFar : meadows;
  const meadowList = meadows.length ? meadows : woodList;
  return {
    meadows: meadowList, meadowSites: pickSpaced(meadowList, 4, 7, W, rng),
    woods: woodList, woodSites: pickSpaced(woodList, 8, 7, W, rng),
    seaPoints, shorePoints, center: { x: cx * ts, z: cz * ts },
  };
}

export interface Animal {
  id: number;
  species: AnimalSpecies;
  x: number;
  y: number;
  z: number;
  yaw: number;
  phase: number;
  state: AnimalState;
  scale: number;
  targetScale: number;
  /** Sheep: flock index. Deer: home site index. */
  group: number;
  timer: number;
  tx: number;
  tz: number;
  speed: number;
  fleeT: number;
  fx: number;
  fz: number;
  // Bird orbit
  bcx: number; bcz: number; brx: number; brz: number; brot: number;
  ang: number; angSpeed: number; fig8: boolean; alt: number; flap: number; bobPhase: number;
}

interface Flock { gx: number; gz: number; timer: number }
interface Point { x: number; z: number }

export class AnimalSystem {
  readonly animals: Animal[] = [];
  private readonly flocks: Flock[] = [];
  private nextId = 1;
  private readonly ts: number;
  private readonly width: number;

  constructor(private readonly map: WalkMap, private readonly sites: Sites, private readonly rng: Prng, seed: number) {
    this.ts = map.tileSize;
    this.width = map.width;
    const nSheep = 10 + (seed % 7);
    const nDeer = 6 + ((seed >>> 3) % 5);
    const nBirds = 8 + ((seed >>> 5) % 5);
    this.initSheep(nSheep);
    this.initDeer(nDeer);
    this.initBirds(nBirds);
  }

  // -------------------------------------------------------------------------
  // Public
  // -------------------------------------------------------------------------

  count(species?: AnimalSpecies): number {
    return species ? this.animals.filter((a) => a.species === species).length : this.animals.length;
  }

  render(): AnimalRenderData[] {
    return this.animals.map((a) => ({
      id: a.id, species: a.species, x: a.x, y: a.y, z: a.z, yaw: a.yaw, phase: a.phase, state: a.state, scale: a.scale,
    }));
  }

  /** Bless: wake resting animals nearby and add 1–2 lambs (below MAX_SHEEP). Returns new animal ids. */
  bless(worldX: number, worldZ: number, radius: number, extraLambs = 0): number[] {
    for (const a of this.animals) {
      if (a.species === "bird" || Math.hypot(a.x - worldX, a.z - worldZ) > radius) continue;
      if (a.state === "resting") { a.state = "grazing"; a.timer = this.rng.nextRange(2, 5); }
    }
    return this.spawnSheepNear(worldX, worldZ, 1 + (this.rng.chance(0.5) ? 1 : 0) + extraLambs, true);
  }

  spawnSheepNear(worldX: number, worldZ: number, want: number, lamb: boolean): number[] {
    const sheep = this.count("sheep");
    const n = Math.max(0, Math.min(want, MAX_SHEEP - sheep));
    const ids: number[] = [];
    if (!n || !this.flocks.length) return ids;
    const t0 = this.map.tileOf(worldX, worldZ);
    for (let k = 0; k < n; k++) {
      const t = this.map.nearestDry(t0.x + this.rng.nextInt(-2, 2), t0.z + this.rng.nextInt(-2, 2), 12);
      if (!t) break;
      let best = 0, bd = Infinity;
      this.flocks.forEach((f, i) => { const d = Math.hypot(f.gx - worldX, f.gz - worldZ); if (d < bd) { bd = d; best = i; } });
      const a = this.makeAnimal("sheep", t.x * this.ts, t.z * this.ts, best);
      if (lamb) { a.scale = 0.6; a.targetScale = this.rng.nextRange(0.95, 1.1); }
      ids.push(a.id);
    }
    return ids;
  }

  /** After terrain edits: move land animals that are no longer on dry land. */
  resettle(): void {
    for (const a of this.animals) {
      if (a.species === "bird") continue;
      if (this.map.isDryWorld(a.x, a.z)) continue;
      const t = this.map.tileOf(a.x, a.z);
      const s = this.map.nearestDry(t.x, t.z, 32);
      if (s) { a.x = s.x * this.ts; a.z = s.z * this.ts; a.y = this.map.surfaceY(a.x, a.z); a.state = "grazing"; a.timer = 2; a.fleeT = 0; }
    }
  }

  update(dt: number, humans: readonly Point[], effects: readonly GodPowerEffect[]): void {
    const cent = this.flockCentroids();
    for (const f of this.flocks) {
      f.timer -= dt;
      if (f.timer <= 0) { f.timer = this.rng.nextRange(25, 50); this.moveFlockGoal(f); }
    }
    for (const a of this.animals) {
      if (a.species === "sheep") this.updateSheep(a, dt, cent);
      else if (a.species === "deer") this.updateDeer(a, dt, humans, effects);
      else this.updateBird(a, dt);
      if (a.scale < a.targetScale) a.scale = Math.min(a.targetScale, a.scale + dt * 0.012);
    }
  }

  // -------------------------------------------------------------------------
  // Spawning
  // -------------------------------------------------------------------------

  private makeAnimal(species: AnimalSpecies, x: number, z: number, group: number): Animal {
    const r = this.rng;
    const scale = species === "sheep" ? r.nextRange(0.92, 1.1) : species === "deer" ? r.nextRange(0.95, 1.15) : r.nextRange(0.8, 1.1);
    const a: Animal = {
      id: this.nextId++, species, x, y: 0, z, yaw: r.nextRange(-Math.PI, Math.PI), phase: r.nextRange(0, TWO_PI),
      state: species === "bird" ? "flying" : "grazing", scale, targetScale: scale, group, timer: r.nextRange(1, 6),
      tx: x, tz: z, speed: (species === "sheep" ? r.nextRange(0.3, 0.45) : r.nextRange(0.7, 1.0)) * this.ts,
      fleeT: 0, fx: 0, fz: 0,
      bcx: 0, bcz: 0, brx: 0, brz: 0, brot: 0, ang: 0, angSpeed: 0, fig8: false, alt: 0, flap: 0, bobPhase: 0,
    };
    a.y = this.map.surfaceY(x, z);
    this.animals.push(a);
    return a;
  }

  private siteWorld(idx: number): Point {
    return { x: (idx % this.width) * this.ts, z: Math.floor(idx / this.width) * this.ts };
  }

  private dryNear(p: Point, spread: number): Point | null {
    const t0 = this.map.tileOf(p.x, p.z);
    const rad = Math.max(1, Math.round(spread));
    const t = this.map.nearestDry(t0.x + this.rng.nextInt(-rad, rad), t0.z + this.rng.nextInt(-rad, rad), 12);
    return t ? { x: t.x * this.ts, z: t.z * this.ts } : null;
  }

  private initSheep(n: number): void {
    const S = this.sites;
    const nFlocks = n >= 13 ? 3 : 2;
    const siteList = S.meadowSites.length ? S.meadowSites : S.woodSites;
    for (let f = 0; f < nFlocks; f++) {
      const w = siteList.length ? this.siteWorld(siteList[f % siteList.length]!) : S.center;
      this.flocks.push({ gx: w.x, gz: w.z, timer: this.rng.nextRange(10, 30) });
    }
    for (let i = 0; i < n; i++) {
      const f = i % nFlocks, fl = this.flocks[f]!;
      const p = this.dryNear({ x: fl.gx, z: fl.gz }, 2) ?? this.dryNear(S.center, 10);
      if (p) this.makeAnimal("sheep", p.x, p.z, f);
    }
  }

  private initDeer(n: number): void {
    const S = this.sites;
    const sites = S.woodSites.length ? S.woodSites : S.meadowSites;
    for (let i = 0; i < n; i++) {
      const home = sites.length ? this.siteWorld(sites[i % sites.length]!) : S.center;
      const p = this.dryNear(home, 3) ?? this.dryNear(S.center, 12);
      if (!p) continue;
      const a = this.makeAnimal("deer", p.x, p.z, i % Math.max(1, sites.length));
      a.state = this.rng.chance(0.3) ? "resting" : "grazing";
    }
  }

  private initBirds(n: number): void {
    const S = this.sites, map = this.map, r = this.rng;
    const maxX = map.width * this.ts, maxZ = map.depth * this.ts;
    for (let i = 0; i < n; i++) {
      const a = this.makeAnimal("bird", S.center.x, S.center.z, 0);
      const roll = r.nextFloat();
      let c: Point = S.center;
      if (roll < 0.35 && S.shorePoints.length) c = S.shorePoints[r.nextInt(0, S.shorePoints.length - 1)]!;
      else if (roll < 0.8 && S.seaPoints.length) c = S.seaPoints[r.nextInt(0, S.seaPoints.length - 1)]!;
      const margin = Math.min(c.x, c.z, maxX - c.x, maxZ - c.z) - 2 * this.ts;
      const R = Math.max(2, Math.min(r.nextRange(6, 18) * this.ts, margin));
      a.bcx = c.x; a.bcz = c.z; a.brx = R; a.brz = R * r.nextRange(0.55, 1);
      a.brot = r.nextRange(0, TWO_PI);
      a.fig8 = r.chance(0.4);
      a.angSpeed = (r.chance(0.5) ? 1 : -1) * r.nextRange(0.14, 0.32) * (10 / Math.max(6, R / this.ts));
      a.ang = r.nextRange(0, TWO_PI);
      a.alt = r.nextRange(8, 18);
      a.flap = r.nextRange(7, 11);
      a.bobPhase = r.nextRange(0, TWO_PI);
      const p0 = this.orbitPos(a, a.ang), p1 = this.orbitPos(a, a.ang + 0.01 * Math.sign(a.angSpeed));
      a.x = p0.x; a.z = p0.z;
      a.yaw = Math.atan2(p1.x - p0.x, p1.z - p0.z);
      a.y = this.birdTargetY(a);
    }
  }

  // -------------------------------------------------------------------------
  // Movement helpers
  // -------------------------------------------------------------------------

  /** Move along (dx, dz) (unit) by step, turning around obstacles; false when completely blocked. */
  private tryMove(a: Animal, dx: number, dz: number, step: number): boolean {
    const dir = a.id % 2 === 0 ? 1 : -1;
    for (const ang of [0, 0.6, -0.6, 1.2, -1.2, 2.0, -2.0]) {
      const c = Math.cos(ang * dir), s = Math.sin(ang * dir);
      const ux = dx * c - dz * s, uz = dx * s + dz * c;
      const nx = a.x + ux * step, nz = a.z + uz * step;
      if (this.map.isDryWorld(nx, nz)) {
        a.x = nx; a.z = nz; a.y = this.map.surfaceY(nx, nz);
        a.yaw = Math.atan2(ux, uz);
        return true;
      }
    }
    return false;
  }

  private flockCentroids(): Point[] {
    const sum = this.flocks.map(() => ({ x: 0, z: 0, n: 0 }));
    for (const a of this.animals) if (a.species === "sheep") { const s = sum[a.group]!; s.x += a.x; s.z += a.z; s.n++; }
    return sum.map((s, i) => (s.n ? { x: s.x / s.n, z: s.z / s.n } : { x: this.flocks[i]!.gx, z: this.flocks[i]!.gz }));
  }

  private moveFlockGoal(f: Flock): void {
    const ms = this.sites.meadows;
    if (!ms.length) return;
    for (let k = 0; k < 14; k++) {
      const m = this.siteWorld(ms[this.rng.nextInt(0, ms.length - 1)]!);
      const d = Math.hypot(m.x - f.gx, m.z - f.gz) / this.ts;
      if (d >= 3 && d <= 9) { f.gx = m.x; f.gz = m.z; return; }
    }
  }

  // -------------------------------------------------------------------------
  // Species behaviour
  // -------------------------------------------------------------------------

  private updateSheep(a: Animal, dt: number, cent: readonly Point[]): void {
    const ts = this.ts, f = this.flocks[a.group]!, c = cent[a.group]!;
    a.timer -= dt;
    if (a.state === "walking") {
      const dx = a.tx - a.x, dz = a.tz - a.z, d = Math.hypot(dx, dz);
      if (d < 0.5 * ts || a.timer <= 0) { a.state = "grazing"; a.timer = this.rng.nextRange(4, 10); return; }
      let sx = 0, sz = 0;
      for (const o of this.animals) {
        if (o === a || o.species !== "sheep") continue;
        const ox = a.x - o.x, oz = a.z - o.z, od = Math.hypot(ox, oz);
        if (od < 0.8 * ts && od > 1e-6) { sx += ox / od * (0.8 * ts - od); sz += oz / od * (0.8 * ts - od); }
      }
      let ux = dx / d + sx * 1.5, uz = dz / d + sz * 1.5;
      const ul = Math.hypot(ux, uz) || 1; ux /= ul; uz /= ul;
      const step = a.speed * dt;
      if (this.tryMove(a, ux, uz, step)) a.phase += (step / ts) * 4 * 2;
      else { a.state = "grazing"; a.timer = this.rng.nextRange(2, 4); }
      return;
    }
    a.phase += dt * (a.state === "grazing" ? 1.4 : 0.35);
    if (a.state === "grazing") {
      // Gentle personal space while standing.
      for (const o of this.animals) {
        if (o === a || o.species !== "sheep") continue;
        const ox = a.x - o.x, oz = a.z - o.z, od = Math.hypot(ox, oz);
        if (od < 0.45 * ts && od > 1e-6) { this.tryMove(a, ox / od, oz / od, 0.3 * ts * dt); a.yaw = Math.atan2(-ox, -oz); }
      }
    }
    if (a.timer > 0) return;
    const r = this.rng.nextFloat();
    if (r < 0.5) {
      const far = Math.hypot(a.x - c.x, a.z - c.z) > 5 * ts;
      const base: Point = far ? c : { x: f.gx, z: f.gz };
      const jit = (far ? 2 : 3) * ts;
      let tx = base.x + this.rng.nextRange(-jit, jit), tz = base.z + this.rng.nextRange(-jit, jit);
      if (!this.map.isDryWorld(tx, tz)) { tx = base.x; tz = base.z; }
      a.tx = tx; a.tz = tz; a.state = "walking"; a.timer = this.rng.nextRange(8, 14);
    } else if (r < 0.65) { a.state = "resting"; a.timer = this.rng.nextRange(8, 16); }
    else { a.state = "grazing"; a.timer = this.rng.nextRange(4, 10); }
  }

  private updateDeer(a: Animal, dt: number, humans: readonly Point[], effects: readonly GodPowerEffect[]): void {
    const ts = this.ts;
    // Threat: nearest human within 4.5 tiles or a fresh god power within 6 tiles.
    let tx = 0, tz = 0, best = Infinity, threatened = false;
    for (const h of humans) {
      const d = Math.hypot(h.x - a.x, h.z - a.z);
      if (d < 4.5 * ts && d < best) { best = d; tx = h.x; tz = h.z; threatened = true; }
    }
    for (const e of effects) {
      const d = Math.hypot(e.x - a.x, e.z - a.z);
      if (d < 6 * ts && d < best) { best = d; tx = e.x; tz = e.z; threatened = true; }
    }
    if (threatened) {
      let dx = a.x - tx, dz = a.z - tz;
      let d = Math.hypot(dx, dz);
      if (d < 1e-3) { const ang = a.id * 2.399963; dx = Math.cos(ang); dz = Math.sin(ang); d = 1; }
      a.fx = dx / d; a.fz = dz / d; a.fleeT = 5;
    }
    if (a.fleeT > 0) {
      a.fleeT -= dt;
      a.state = "walking";
      const step = a.speed * 2.8 * dt;
      if (this.tryMove(a, a.fx, a.fz, step)) a.phase += (step / ts) * 3;
      else a.fleeT = 0;
      if (a.fleeT <= 0) { a.state = "grazing"; a.timer = this.rng.nextRange(2, 5); }
      return;
    }
    a.timer -= dt;
    if (a.state === "walking") {
      const dx = a.tx - a.x, dz = a.tz - a.z, d = Math.hypot(dx, dz);
      if (d < 0.6 * ts || a.timer <= 0) { a.state = "grazing"; a.timer = this.rng.nextRange(4, 9); return; }
      const step = a.speed * dt;
      if (this.tryMove(a, dx / d, dz / d, step)) a.phase += (step / ts) * 3.2;
      else { a.state = "grazing"; a.timer = this.rng.nextRange(2, 4); }
      return;
    }
    a.phase += dt * (a.state === "grazing" ? 1.1 : 0.3);
    if (a.timer > 0) return;
    const r = this.rng.nextFloat();
    if (r < 0.4) {
      const sites = this.sites.woodSites.length ? this.sites.woodSites : this.sites.meadowSites;
      const home = sites.length ? this.siteWorld(sites[a.group % sites.length]!) : this.sites.center;
      const jit = 6 * ts;
      let ttx = home.x + this.rng.nextRange(-jit, jit), ttz = home.z + this.rng.nextRange(-jit, jit);
      if (!this.map.isDryWorld(ttx, ttz)) { ttx = home.x; ttz = home.z; }
      a.tx = ttx; a.tz = ttz; a.state = "walking"; a.timer = this.rng.nextRange(8, 14);
    } else if (r < 0.65) { a.state = "resting"; a.timer = this.rng.nextRange(6, 14); }
    else { a.state = "grazing"; a.timer = this.rng.nextRange(4, 9); }
  }

  private orbitPos(a: Animal, ang: number): Point {
    const u = a.fig8 ? a.brx * Math.sin(ang) : a.brx * Math.cos(ang);
    const v = a.fig8 ? a.brz * 0.6 * Math.sin(2 * ang) : a.brz * Math.sin(ang);
    const c = Math.cos(a.brot), s = Math.sin(a.brot);
    return { x: a.bcx + u * c - v * s, z: a.bcz + u * s + v * c };
  }

  private birdTargetY(a: Animal): number {
    const ground = this.map.surfaceY(a.x, a.z);
    const sea = this.map.grid.seaLevel;
    return Math.max(sea, ground + 4) + a.alt + Math.sin(a.ang * 3 + a.bobPhase) * 0.8;
  }

  private updateBird(a: Animal, dt: number): void {
    a.ang += a.angSpeed * dt;
    const p = this.orbitPos(a, a.ang);
    const dx = p.x - a.x, dz = p.z - a.z;
    if (dx * dx + dz * dz > 1e-10) a.yaw = Math.atan2(dx, dz);
    a.x = p.x; a.z = p.z;
    const ty = this.birdTargetY(a);
    a.y += (ty - a.y) * 0.1;
    // Never below the minimum clearance.
    const floor = Math.max(this.map.grid.seaLevel, this.map.surfaceY(a.x, a.z) + 4) + 4;
    if (a.y < floor) a.y = floor;
    a.phase += dt * a.flap;
    a.state = "flying";
  }
}

export { MAX_DEER };
