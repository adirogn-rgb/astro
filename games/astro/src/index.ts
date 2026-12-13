/**
 * @astro/game-astro — game entry point. Wires engine packages together.
 * Placeholder for Milestone 1: returns metadata proving the workspace graph links.
 */
import { FixedTimestepLoop, createPrng } from "@astro/engine-core";
import { CHUNK_SIZE } from "@astro/engine-world";
import { ENGINE_RENDER_VERSION } from "@astro/engine-render";

export interface GameInfo {
  readonly name: string;
  readonly chunkSize: number;
  readonly simHz: number;
  readonly seedSample: number;
  readonly renderVersion: string;
}

export function createGameInfo(seed = "astro"): GameInfo {
  const loop = new FixedTimestepLoop({ simHz: 20 });
  return {
    name: "Astro",
    chunkSize: CHUNK_SIZE,
    simHz: loop.simHz,
    seedSample: createPrng(seed).nextUint32(),
    renderVersion: ENGINE_RENDER_VERSION,
  };
}

// ---------------------------------------------------------------------------
// Milestone 3 — deterministic 20 Hz settlement simulation
// ---------------------------------------------------------------------------
export {
  AstroSimulation, createAstroSimulation, WalkMap,
  GOD_POWER_COSTS, GOD_POWER_META, GOD_POWER_IDS, METEOR_STONE_BONUS, METEOR_CRATER_DEPTH, METEOR_RIM_HEIGHT, NUGGET_NAMES, nuggetName, computeCraterDelta, ECON_DAY_SCALE, AnimalSystem, RAIN_BOOST_DAYS, RAIN_FOOD_MULT, TERRAIN_POWER_HEIGHT, computeTerrainDelta,
  SIM_HZ, FIXED_DT, MAX_TICKS_PER_STEP, TICKS_PER_DAY, DAYS_PER_YEAR, MAX_CHRONICLE_ENTRIES, MAX_POPULATION,
  SEASON_ORDER, SEASON_LABELS_NB, SEASON_MODIFIERS, DAYS_PER_SEASON, MAX_AXIAL_TILT_RAD, getSeasonModifiers, computeSeasonState, seasonForYearProgress, seasonIndexForDay,
  smoothstep, GLOBE_LANDING_SITES,
  MAX_SHEEP, MAX_DEER, SIM_ERAS, ERA_REQUIREMENTS, ERA_CAP_MULT, ERA_PRODUCTION_MULT, ERA_NAMES_NB, ROLE_PRODUCTION, DEFAULT_RESOURCES,
} from "./sim/index.js";
export type {
  AstroSimOptions, SimSnapshot, SimResources, HumanRenderData, HumanRole, HumanState, GodPowerId, GodPowerEffect,
  GodPowerResult, GodPowerMeta, HumanActivity, AnimalRenderData, AnimalSpecies, AnimalState, AnimalKind, TerrainDelta, TerrainTileDelta, ChronicleEntry, ChronicleCategory, SimEra, TimeScale,
  EraRequirement, SeasonId, SeasonLabelNb, SeasonState, SeasonModifiers, GlobeLandingSite,
} from "./sim/index.js";
