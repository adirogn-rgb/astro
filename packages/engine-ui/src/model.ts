/**
 * Pure HUD state helpers (no DOM) — easy to unit-test in Node.
 */
import { DEFAULT_POWER_COSTS } from "./format.js";
import type { AstroHudState, AstroHudUpdate, HudSeason } from "./types.js";

/** Årstidene i rekkefølge (vår → vinter). */
export const HUD_SEASONS: readonly HudSeason[] = ["spring", "summer", "autumn", "winter"];

/** Norske bokmål-navn på årstidene. */
export const HUD_SEASON_LABEL_NB: Readonly<Record<HudSeason, string>> = {
  spring: "Vår",
  summer: "Sommer",
  autumn: "Høst",
  winter: "Vinter",
};

export function isHudSeason(value: unknown): value is HudSeason {
  return typeof value === "string" && (HUD_SEASONS as readonly string[]).includes(value);
}

/** Norsk navn for en årstid; ukjent verdi faller trygt tilbake til «Sommer». */
export function seasonLabelNb(season: HudSeason | null | undefined): string {
  return isHudSeason(season) ? HUD_SEASON_LABEL_NB[season] : HUD_SEASON_LABEL_NB.summer;
}

/** Neste årstid i syklusen vår → sommer → høst → vinter → vår. */
export function nextSeason(season: HudSeason | null | undefined): HudSeason {
  const i = isHudSeason(season) ? HUD_SEASONS.indexOf(season) : 1;
  return HUD_SEASONS[(i + 1) % HUD_SEASONS.length] as HudSeason;
}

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
    viewMode: "surface",
    season: "summer",
    seasonLabel: "Sommer",
    selectedSite: null,
  };
}

/**
 * Shallow merge; `resources` and `powerCosts` merge per key. Returns a new object.
 * Bytter `season` uten ny `seasonLabel`, utledes navnet automatisk (Vår/Sommer/Høst/Vinter).
 */
export function mergeHudState(prev: AstroHudState, patch: AstroHudUpdate): AstroHudState {
  const { resources, powerCosts, ...rest } = patch;
  const next: AstroHudState = {
    ...prev,
    ...rest,
    resources: resources ? { ...prev.resources, ...resources } : prev.resources,
    powerCosts: powerCosts ? { ...prev.powerCosts, ...powerCosts } : prev.powerCosts,
  };
  if (patch.season !== undefined && !patch.seasonLabel) return { ...next, seasonLabel: seasonLabelNb(patch.season) };
  return next;
}
