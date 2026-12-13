/**
 * Astro simulation — public types and tuning constants.
 * Headless: no Three.js, no DOM, no Math.random / Date.now.
 */
import type { SettlementLayout } from "@astro/engine-world";
import { DAYS_PER_SEASON, type SeasonId, type SeasonState } from "./seasons.js";

/** Fixed simulation rate (ticks per second). */
export const SIM_HZ = 20;
/** Fixed tick length in seconds. */
export const FIXED_DT = 1 / SIM_HZ;
/** Max ticks run by one AstroSimulation.step call (spiral-of-death guard). */
export const MAX_TICKS_PER_STEP = 40;
/** Ticks per in-game day (1.9 sim-seconds): 10 days per season = 19 s, 40 days per year = 76 s at 1x. */
export const TICKS_PER_DAY = 38;
/**
 * Economy scale: one day lasts TICKS_PER_DAY/10 "legacy days" (0.5 s). Per-day production, consumption,
 * faith regeneration and birth/era timers are multiplied by this so real-time pacing stays the same
 * while seasons last ~19 s (76 s per year at 1x).
 */
export const ECON_DAY_SCALE = TICKS_PER_DAY / 10;
/** Days per in-game year: 4 seasons x 10 days ("day" runs 1..DAYS_PER_YEAR = 40). */
export const DAYS_PER_YEAR = DAYS_PER_SEASON * 4;
/** Chronicle ring-buffer size. */
export const MAX_CHRONICLE_ENTRIES = 40;
/** Absolute population ceiling (god powers may exceed the cap up to here). */
export const MAX_POPULATION = 240;

export type TimeScale = 0 | 1 | 2 | 4;
export type SimEra = "stone" | "medieval" | "modern";
export const SIM_ERAS: readonly SimEra[] = ["stone", "medieval", "modern"];
export type HumanRole = "samler" | "bonde" | "bygger" | "utforsker";
export type HumanState = "walking" | "working" | "resting";
/** Fine-grained activity (drives animation): carrying = walking with cargo. */
export type HumanActivity = "idle" | "walking" | "working" | "carrying" | "resting";

export type AnimalSpecies = "sheep" | "deer" | "bird" | "fish" | "whale";
/** Alias of AnimalSpecies for renderers. */
export type AnimalKind = AnimalSpecies;
export type AnimalState = "grazing" | "walking" | "flying" | "resting" | "swimming";
/** Max sheep (natural + blessed lambs). */
export const MAX_SHEEP = 24;
export const MAX_DEER = 14;

export type GodPowerId = "spawn_humans" | "bless" | "rain" | "raise_land" | "lower_land" | "meteor";
export const GOD_POWER_IDS: readonly GodPowerId[] = ["spawn_humans", "bless", "rain", "raise_land", "lower_land", "meteor"];

export type ChronicleCategory = "founding" | "population" | "harvest" | "era" | "god_power" | "settlement";

export interface ChronicleEntry {
  id: number;
  year: number;
  day: number;
  category: ChronicleCategory;
  /** Norsk bokmål. */
  text: string;
}

/** Render-facing human state (plain data, safe to copy to a Worker). */
export interface HumanRenderData {
  id: number;
  x: number;
  y: number;
  z: number;
  /** Heading in radians, Math.atan2(dx, dz) (0 = +Z). */
  yaw: number;
  /** Grows while walking; drive leg/arm swing with sin(walkPhase). */
  walkPhase: number;
  role: HumanRole;
  energy: number;
  food: number;
  mood: number;
  /** Coarse state, kept in sync with activity: walking/carrying -> "walking", working -> "working", resting/idle -> "resting". */
  state: HumanState;
  activity: HumanActivity;
  /** Deterministic look variant 0..7 (hair / skin / clothes). */
  variant: number;
  /** Deterministic life DNA in [0, 1). */
  dna: number;
  /** Charming Norwegian Nugget name. */
  name: string;
}

/** Render-facing animal state. */
export interface AnimalRenderData {
  id: number;
  species: AnimalSpecies;
  x: number;
  y: number;
  z: number;
  /** Heading in radians, Math.atan2(dx, dz). */
  yaw: number;
  /** Grows continuously; drive leg / head / wing animation. */
  phase: number;
  state: AnimalState;
  scale: number;
}

/** Active visual effect of a god power (expires at startedAt + duration, sim seconds). */
export interface GodPowerEffect {
  id: number;
  type: GodPowerId;
  x: number;
  y: number;
  z: number;
  /** World units. */
  radius: number;
  /** simTime when it started (seconds). */
  startedAt: number;
  /** Seconds. */
  duration: number;
}

export interface TerrainTileDelta {
  tileX: number;
  tileZ: number;
  delta: number;
}

/** Height change produced by raise_land / lower_land, for the render/terrain layer to apply. */
export interface TerrainDelta {
  centerX: number;
  centerZ: number;
  /** World units. */
  radius: number;
  /** Peak height change at the centre (world units, signed). */
  deltaHeight: number;
  tileDeltas: TerrainTileDelta[];
}

export interface GodPowerResult {
  ok: boolean;
  reason?: "insufficient_faith" | "invalid_location";
  power: GodPowerId;
  /** Faith actually spent (0 on failure). */
  cost: number;
  effect?: GodPowerEffect;
  spawnedHumanIds?: number[];
  /** New lambs from bless. */
  spawnedAnimalIds?: number[];
  terrainDelta?: TerrainDelta;
}

export interface GodPowerMeta {
  /** Norsk navn. */
  name: string;
  description: string;
  cost: number;
  /** Effect radius in tiles (x tileSize for world units). */
  radiusTiles: number;
  /** VFX duration in sim seconds. */
  duration: number;
}

export interface SimResources {
  food: number;
  wood: number;
  stone: number;
  faith: number;
}

export interface SimSnapshot {
  tick: number;
  simTime: number;
  year: number;
  day: number;
  /** Days elapsed since founding. */
  totalDays: number;
  timeScale: TimeScale;
  era: SimEra;
  resources: SimResources;
  population: number;
  populationCap: number;
  humans: HumanRenderData[];
  animals: AnimalRenderData[];
  animalCount: number;
  chronicle: ChronicleEntry[];
  effects: GodPowerEffect[];
  /** Remaining days of the rain fertility boost (0 = none). */
  rainBoostRemaining: number;
  /** Current season and its visual parameters (snow, autumn warmth, spring tint, axial tilt). */
  season: SeasonState;
}

export interface AstroSimOptions {
  /** Settlement from generateDemoSettlement (its grid holds graded heights, water and bridges). */
  layout: SettlementLayout;
  /** Simulation seed (default: layout.seed). */
  seed?: number | string;
  /** Initial settlers, clamped to 16..24 (default derived from seed + lots). */
  initialPopulation?: number;
  /** Start era (default "stone"). */
  era?: SimEra;
  /** Initial time scale (default 1). */
  timeScale?: TimeScale;
  /** Starting resources (merged over defaults). */
  resources?: Partial<SimResources>;
  /** Start season (default spring, day 1). */
  initialSeason?: SeasonId;
  /** Automatic era progression (default true). */
  autoEra?: boolean;
}

/**
 * Thresholds for automatic era progression. minDays counts total elapsed days since founding
 * (independent of DAYS_PER_YEAR = 40), so era timing is unchanged by the season calendar.
 */
export interface EraRequirement {
  population: number;
  food: number;
  wood: number;
  stone: number;
  /** Minimum days since founding. */
  minDays: number;
}

export const ERA_REQUIREMENTS: Readonly<Record<"medieval" | "modern", EraRequirement>> = {
  medieval: { population: 26, food: 70, wood: 90, stone: 45, minDays: 150 },
  modern: { population: 40, food: 120, wood: 220, stone: 160, minDays: 480 },
};

/** populationCap multiplier per era. */
export const ERA_CAP_MULT: Readonly<Record<SimEra, number>> = { stone: 1, medieval: 1.5, modern: 2.2 };
/** Production multiplier per era. */
export const ERA_PRODUCTION_MULT: Readonly<Record<SimEra, number>> = { stone: 1, medieval: 1.35, modern: 1.8 };
/** Days between natural births per era. */
export const ERA_BIRTH_INTERVAL_DAYS: Readonly<Record<SimEra, number>> = { stone: 4, medieval: 3, modern: 2 };

/** Per-human daily production by role (before efficiency/era multipliers). */
export const ROLE_PRODUCTION: Readonly<Record<HumanRole, Readonly<SimResources>>> = {
  bonde: { food: 1.1, wood: 0.04, stone: 0, faith: 0 },
  samler: { food: 0.7, wood: 0.35, stone: 0, faith: 0 },
  bygger: { food: 0.1, wood: 0.15, stone: 0.3, faith: 0 },
  utforsker: { food: 0.25, wood: 0.05, stone: 0.05, faith: 0.12 },
};
/** Food eaten per human per day. */
export const FOOD_PER_HUMAN_PER_DAY = 0.45;
/** Faith regenerated per day regardless of roles. */
export const FAITH_REGEN_PER_DAY = 0.6;
export const MAX_FAITH = 250;
export const DEFAULT_RESOURCES: Readonly<SimResources> = { food: 60, wood: 25, stone: 10, faith: 70 };

export const ERA_NAMES_NB: Readonly<Record<SimEra, string>> = {
  stone: "Steinalderen", medieval: "Middelalderen", modern: "Moderne tid",
};
