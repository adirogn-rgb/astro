/**
 * Pure HUD state helpers (no DOM) — easy to unit-test in Node.
 */
import { DEFAULT_POWER_COSTS } from "./format.js";
import type { AstroHudState, AstroHudUpdate } from "./types.js";

export function createDefaultHudState(): AstroHudState {
  return {
    year: 1,
    day: 1,
    era: "stone",
    eraOverride: null,
    resources: { population: 0, food: 0, wood: 0, stone: 0, faith: 0 },
    speed: 1,
    activePower: "pointer",
    powerCosts: { ...DEFAULT_POWER_COSTS },
    chronicle: [],
    timeOfDayHours: 10,
    muted: false,
    showStats: false,
    stats: null,
    newWorldBusy: false,
  };
}

/** Shallow merge; `resources` and `powerCosts` merge per key. Returns a new object. */
export function mergeHudState(prev: AstroHudState, patch: AstroHudUpdate): AstroHudState {
  const { resources, powerCosts, ...rest } = patch;
  return {
    ...prev,
    ...rest,
    resources: resources ? { ...prev.resources, ...resources } : prev.resources,
    powerCosts: powerCosts ? { ...prev.powerCosts, ...powerCosts } : prev.powerCosts,
  };
}
