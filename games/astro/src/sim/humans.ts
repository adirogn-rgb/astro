/** Human agents: internal state, target selection and safe movement. */
import type { Prng } from "@astro/engine-core";
import type { WalkMap } from "./walkMap.js";
import type { HumanRenderData, HumanRole, HumanState } from "./types.js";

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
  state: HumanState;
  speed: number;
  /** Tile indices still to walk (front = next). */
  path: number[];
  pathPos: number;
  /** Tile index of the current goal (-1 = none). */
  goal: number;
  /** Seconds left of work/rest at the goal. */
  timer: number;
  /** Home tile (door tile or plaza), tile index. */
  home: number;
  /** Last world position verified as walkable. */
  safeX: number;
  safeZ: number;
  /** Temporary mood bonus from blessings (decays). */
  blessed: number;
}

/** Points of interest humans walk between (tile indices, all walkable). */
export interface PoiSet {
  plaza: number[];
  doors: number[];
  farms: number[];
  docks: number[];
  roads: number[];
}

/** Role rotation: 3/8 bonde, 2/8 samler, 2/8 bygger, 1/8 utforsker. */
const ROLE_CYCLE: readonly HumanRole[] = ["bonde", "samler", "bonde", "bygger", "samler", "bonde", "utforsker", "bygger"];

/** Deterministic role for a human id (keeps the work force balanced). */
export function roleForId(id: number): HumanRole {
  return ROLE_CYCLE[(id - 1) % ROLE_CYCLE.length]!;
}

export function createHuman(id: number, role: HumanRole, tileX: number, tileZ: number, home: number, map: WalkMap, rng: Prng): Human {
  const ts = map.tileSize;
  const x = (tileX + rng.nextRange(-0.2, 0.2)) * ts, z = (tileZ + rng.nextRange(-0.2, 0.2)) * ts;
  return {
    id, role, x, z, y: map.surfaceY(x, z),
    yaw: rng.nextRange(-Math.PI, Math.PI), walkPhase: rng.nextRange(0, Math.PI * 2),
    energy: rng.nextRange(0.75, 1), food: rng.nextRange(0.7, 1), mood: rng.nextRange(0.6, 0.85),
    state: "working", speed: rng.nextRange(1.1, 1.6) * ts,
    path: [], pathPos: 0, goal: -1, timer: rng.nextRange(0.2, 1.5),
    home, safeX: x, safeZ: z, blessed: 0,
  };
}

export function toRenderData(h: Human): HumanRenderData {
  return {
    id: h.id, x: h.x, y: h.y, z: h.z, yaw: h.yaw, walkPhase: h.walkPhase, role: h.role,
    energy: h.energy, food: h.food, mood: h.mood, state: h.state,
  };
}

const clamp01 = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : v);

/** Choose a goal tile for a human given its role (walkable tile index or -1). */
export function chooseGoal(h: Human, map: WalkMap, pois: PoiSet, rng: Prng, centerX: number, centerZ: number): number {
  const anyOf = (list: number[]): number => (list.length ? list[rng.nextInt(0, list.length - 1)]! : -1);
  const wander = (rMin: number, rMax: number): number => {
    for (let k = 0; k < 12; k++) {
      const a = rng.nextRange(0, Math.PI * 2), r = rng.nextRange(rMin, rMax);
      const tx = Math.round(centerX + Math.cos(a) * r), tz = Math.round(centerZ + Math.sin(a) * r);
      if (map.isWalkable(tx, tz)) return tz * map.width + tx;
    }
    return -1;
  };
  const roll = rng.nextFloat();
  let g = -1;
  switch (h.role) {
    case "bonde": g = roll < 0.75 ? anyOf(pois.farms) : anyOf(pois.doors); break;
    case "samler": g = roll < 0.65 ? wander(8, 18) : anyOf(pois.docks.length && roll > 0.85 ? pois.docks : pois.roads); break;
    case "bygger": g = roll < 0.7 ? anyOf(pois.doors) : anyOf(pois.roads); break;
    case "utforsker": g = roll < 0.7 ? wander(12, 26) : anyOf(pois.docks.length ? pois.docks : pois.roads); break;
  }
  if (roll > 0.92) g = anyOf(pois.plaza);
  if (g < 0) g = anyOf(pois.plaza);
  return g;
}

/**
 * Advance one human by dt seconds. Movement is validated every step: a step
 * that would end on water (off-bridge) or a building is rejected, the human
 * is put back on its last safe position and its path is dropped.
 * Returns true when the human needs a new goal/path.
 */
export function moveHuman(h: Human, map: WalkMap, dt: number): boolean {
  const ts = map.tileSize;
  if (h.state !== "walking") return false;
  const next = h.path[h.pathPos];
  if (next === undefined) return true;
  const tx = (next % map.width) * ts, tz = Math.floor(next / map.width) * ts;
  const dx = tx - h.x, dz = tz - h.z;
  const dist = Math.hypot(dx, dz);
  const stepLen = h.speed * dt * (0.6 + 0.4 * h.energy);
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
  h.energy = clamp01(h.energy - 0.012 * dt);
  return h.pathPos >= h.path.length;
}
