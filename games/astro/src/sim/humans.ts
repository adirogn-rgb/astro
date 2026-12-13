/** Human agents: role routines, activities, safe movement and personal-space separation. */
import type { Prng } from "@astro/engine-core";
import type { WalkMap } from "./walkMap.js";
import type { HumanActivity, HumanRenderData, HumanRole, HumanState } from "./types.js";

/** What a human does on arrival at its goal. */
export type Intent = "work" | "deliver" | "rest" | "visit" | "explore" | "idle";

export interface Human {
  id: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  walkPhase: number;
  role: HumanRole;
  energy: number;
  food: number;
  mood: number;
  activity: HumanActivity;
  /** Deterministic look variant 0..7. */
  variant: number;
  /** Life DNA in [0, 1). */
  dna: number;
  name: string;
  /** Seconds of meteor panic left (runs faster). */
  panicT: number;
  intent: Intent;
  /** True while hauling harvest / wood back to storage. */
  carrying: boolean;
  speed: number;
  /** Tile indices still to walk (front = next). */
  path: number[];
  pathPos: number;
  /** Tile index of the current goal (-1 = none). */
  goal: number;
  /** Seconds left of work/rest/idle at the goal. */
  timer: number;
  /** Home tile (door tile or plaza), tile index. */
  home: number;
  /** Last world position verified as walkable. */
  safeX: number;
  safeZ: number;
  /** Temporary mood bonus from blessings (decays). */
  blessed: number;
}

/** Points of interest humans walk between (tile indices, all walkable and reachable from the plaza). */
export interface PoiSet {
  plaza: number[];
  doors: number[];
  farms: number[];
  docks: number[];
  roads: number[];
  /** Forest-edge / grove tiles where gatherers work. */
  groves: number[];
  /** Open grass tiles around the village. */
  meadows: number[];
  bridges: number[];
  shore: number[];
  /** Far-out tiles for explorers. */
  far: number[];
  /** Granary / hall doors (fallback plaza) where cargo is delivered. */
  storage: number[];
}

/** Role rotation: 3/8 bonde, 2/8 samler, 2/8 bygger, 1/8 utforsker. */
const ROLE_CYCLE: readonly HumanRole[] = ["bonde", "samler", "bonde", "bygger", "samler", "bonde", "utforsker", "bygger"];

/** Deterministic role for a human id (keeps the work force balanced). */
export function roleForId(id: number): HumanRole {
  return ROLE_CYCLE[(id - 1) % ROLE_CYCLE.length]!;
}

export function stateOf(a: HumanActivity): HumanState {
  return a === "walking" || a === "carrying" ? "walking" : a === "working" ? "working" : "resting";
}

/** Charming Norwegian Nugget names (32; unique for 32 consecutive ids). */
export const NUGGET_NAMES: readonly string[] = [
  "Torstein", "Astrid", "Halvor", "Sigrid", "Einar", "Ingrid", "Olav", "Freja",
  "Bjørn", "Solveig", "Magnus", "Linnea", "Håkon", "Ragna", "Sverre", "Maja",
  "Trygve", "Oda", "Leif", "Tuva", "Eirik", "Sunniva", "Ulrik", "Vilde",
  "Gunnar", "Marit", "Anders", "Sølvi", "Knut", "Embla", "Rolf", "Idun",
];

/** Deterministic name for an id: stepping by 5 (coprime with 32) gives 32 distinct names before repeating. */
export function nuggetName(id: number, nameBase: number): string {
  return NUGGET_NAMES[(nameBase + (id - 1) * 5) % NUGGET_NAMES.length]!;
}

export function createHuman(id: number, role: HumanRole, tileX: number, tileZ: number, home: number, map: WalkMap, rng: Prng, nameBase = 0): Human {
  const ts = map.tileSize;
  let x = (tileX + rng.nextRange(-0.25, 0.25)) * ts, z = (tileZ + rng.nextRange(-0.25, 0.25)) * ts;
  if (!map.isWalkableWorld(x, z)) { x = tileX * ts; z = tileZ * ts; }
  return {
    id, role, x, z, y: map.surfaceY(x, z),
    yaw: rng.nextRange(-Math.PI, Math.PI), walkPhase: rng.nextRange(0, Math.PI * 2),
    energy: rng.nextRange(0.75, 1), food: rng.nextRange(0.7, 1), mood: rng.nextRange(0.6, 0.85),
    activity: "idle", variant: rng.nextInt(0, 7), intent: "idle", carrying: false,
    speed: rng.nextRange(1.1, 1.6) * ts,
    path: [], pathPos: 0, goal: -1, timer: rng.nextRange(0.2, 2.5),
    home, safeX: x, safeZ: z, blessed: 0,
    dna: rng.nextFloat(), name: nuggetName(id, nameBase), panicT: 0,
  };
}

export function toRenderData(h: Human): HumanRenderData {
  return {
    id: h.id, x: h.x, y: h.y, z: h.z, yaw: h.yaw, walkPhase: h.walkPhase, role: h.role,
    energy: h.energy, food: h.food, mood: h.mood, state: stateOf(h.activity), activity: h.activity, variant: h.variant,
    dna: h.dna, name: h.name,
  };
}

const clamp01 = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : v);

/** Role routine: choose the next goal tile and what to do there. goal -1 = stay put (pause). */
export function decideNext(h: Human, pois: PoiSet, rng: Prng): { goal: number; intent: Intent } {
  const any = (l: readonly number[]): number => (l.length ? l[rng.nextInt(0, l.length - 1)]! : -1);
  const first = (...lists: (readonly number[])[]): number => {
    for (const l of lists) { const g = any(l); if (g >= 0) return g; }
    return -1;
  };
  if (h.energy < 0.28) return { goal: h.home, intent: "rest" };
  if (h.carrying) return { goal: first(pois.storage, pois.plaza), intent: "deliver" };
  const roll = rng.nextFloat();
  if (roll < 0.1) return { goal: h.home, intent: "rest" };
  if (roll < 0.18) return { goal: -1, intent: "idle" };
  switch (h.role) {
    case "bonde": return { goal: first(pois.farms, pois.meadows, pois.doors), intent: "work" };
    case "samler": return { goal: first(pois.groves, pois.meadows, pois.roads), intent: "work" };
    case "bygger": return { goal: roll < 0.65 ? first(pois.doors, pois.roads) : first(pois.roads, pois.doors), intent: "visit" };
    case "utforsker": {
      const r = rng.nextFloat();
      const g = r < 0.3 ? first(pois.bridges, pois.far)
        : r < 0.55 ? first(pois.shore, pois.far)
        : r < 0.7 ? first(pois.docks, pois.shore, pois.far)
        : first(pois.far, pois.roads);
      return { goal: g, intent: "explore" };
    }
  }
}

/**
 * Advance one walking human by dt seconds. Every step is validated: a step that
 * would end on water (off-bridge) or a building is rejected, the human returns
 * to its last safe position and the path is dropped.
 * Returns true when the walk is finished or blocked.
 */
export function moveHuman(h: Human, map: WalkMap, dt: number): boolean {
  const ts = map.tileSize;
  const next = h.path[h.pathPos];
  if (next === undefined) return true;
  const tx = (next % map.width) * ts, tz = Math.floor(next / map.width) * ts;
  const dx = tx - h.x, dz = tz - h.z;
  const dist = Math.hypot(dx, dz);
  const stepLen = h.speed * dt * (0.6 + 0.4 * h.energy) * (h.carrying ? 0.85 : 1) * (h.panicT > 0 ? 1.9 : 1);
  let nx: number, nz: number;
  if (dist <= stepLen) { nx = tx; nz = tz; h.pathPos++; } else { nx = h.x + (dx / dist) * stepLen; nz = h.z + (dz / dist) * stepLen; }
  if (!map.isWalkableWorld(nx, nz)) {
    h.x = h.safeX; h.z = h.safeZ; h.y = map.surfaceY(h.x, h.z);
    h.path = []; h.pathPos = 0;
    return true;
  }
  if (dist > 1e-6) h.yaw = Math.atan2(dx, dz);
  h.walkPhase += (Math.min(stepLen, dist) / ts) * Math.PI * 1.6;
  if (h.walkPhase > 1e6) h.walkPhase -= 1e6;
  h.x = nx; h.z = nz; h.y = map.surfaceY(nx, nz);
  h.safeX = nx; h.safeZ = nz;
  h.energy = clamp01(h.energy - (h.carrying ? 0.016 : 0.012) * dt);
  return h.pathPos >= h.path.length;
}

/**
 * Soft personal-space separation using a uniform cell hash. Each overlapping pair is
 * pushed apart by at most maxPush per tick, and a push is only applied when the
 * target position is walkable (never into water or buildings).
 */
export class Separator {
  private head = new Int32Array(0);
  private next = new Int32Array(0);
  private px = new Float32Array(0);
  private pz = new Float32Array(0);
  private cols = 0;
  private used: number[] = [];

  run(list: Human[], map: WalkMap, radius: number, maxPush: number): void {
    const n = list.length;
    if (n < 2) return;
    const ts = map.tileSize;
    const cols = Math.ceil((map.width * ts + 4 * ts) / radius) + 2, rows = Math.ceil((map.depth * ts + 4 * ts) / radius) + 2;
    if (this.head.length !== cols * rows) { this.head = new Int32Array(cols * rows).fill(-1); this.cols = cols; }
    if (this.next.length < n) { this.next = new Int32Array(n * 2); this.px = new Float32Array(n * 2); this.pz = new Float32Array(n * 2); }
    const head = this.head, next = this.next, px = this.px, pz = this.pz;
    for (const c of this.used) head[c] = -1;
    this.used.length = 0;
    const cell = (v: number): number => Math.max(0, Math.floor((v + 2 * ts) / radius));
    for (let i = 0; i < n; i++) {
      const h = list[i]!;
      const c = cell(h.z) * cols + cell(h.x);
      if (head[c] === -1) this.used.push(c);
      next[i] = head[c]!; head[c] = i;
      px[i] = 0; pz[i] = 0;
    }
    const r2 = radius * radius;
    for (let i = 0; i < n; i++) {
      const a = list[i]!;
      const cx = cell(a.x), cz = cell(a.z);
      for (let oz = -1; oz <= 1; oz++) for (let ox = -1; ox <= 1; ox++) {
        const xx = cx + ox, zz = cz + oz;
        if (xx < 0 || zz < 0 || xx >= cols) continue;
        for (let j = head[zz * cols + xx] ?? -1; j !== -1; j = next[j]!) {
          if (j <= i) continue;
          const b = list[j]!;
          let dx = a.x - b.x, dz = a.z - b.z;
          const d2 = dx * dx + dz * dz;
          if (d2 >= r2) continue;
          let d = Math.sqrt(d2);
          if (d < 1e-4) { const ang = (a.id * 2.399963 + b.id) % (Math.PI * 2); dx = Math.cos(ang); dz = Math.sin(ang); d = 1; }
          const push = Math.min(maxPush, (radius - Math.min(d, radius)) * 0.5 + 0.002);
          const ux = dx / d, uz = dz / d;
          px[i] = px[i]! + ux * push; pz[i] = pz[i]! + uz * push;
          px[j] = px[j]! - ux * push; pz[j] = pz[j]! - uz * push;
        }
      }
    }
    for (let i = 0; i < n; i++) {
      const h = list[i]!;
      let ax = px[i]!, az = pz[i]!;
      if (ax === 0 && az === 0) continue;
      const len = Math.hypot(ax, az);
      if (len > maxPush) { ax = ax / len * maxPush; az = az / len * maxPush; }
      let moved = false;
      if (map.isWalkableWorld(h.x + ax, h.z + az)) { h.x += ax; h.z += az; moved = true; }
      else if (ax !== 0 && map.isWalkableWorld(h.x + ax, h.z)) { h.x += ax; moved = true; }
      else if (az !== 0 && map.isWalkableWorld(h.x, h.z + az)) { h.z += az; moved = true; }
      if (moved) { h.safeX = h.x; h.safeZ = h.z; h.y = map.surfaceY(h.x, h.z); }
    }
  }
}
