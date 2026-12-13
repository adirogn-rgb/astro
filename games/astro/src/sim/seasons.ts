/**
 * Deterministic seasons: 10 days per season, 40 days per year (spring → summer → autumn → winter).
 * Pure functions of yearProgress, with smoothstep visuals that wrap seamlessly over the new year.
 */

export type SeasonId = "spring" | "summer" | "autumn" | "winter";
export type SeasonLabelNb = "Vår" | "Sommer" | "Høst" | "Vinter";

export const SEASON_ORDER: readonly SeasonId[] = ["spring", "summer", "autumn", "winter"];
export const SEASON_LABELS_NB: Readonly<Record<SeasonId, SeasonLabelNb>> = {
  spring: "Vår", summer: "Sommer", autumn: "Høst", winter: "Vinter",
};
export const DAYS_PER_SEASON = 10;
/** Maximum axial tilt (23.4 degrees) in radians. */
export const MAX_AXIAL_TILT_RAD = (23.4 * Math.PI) / 180;

export interface SeasonState {
  season: SeasonId;
  labelNb: SeasonLabelNb;
  /** 0..1 within the current season. */
  seasonProgress: number;
  /** 0..1 over the whole year. */
  yearProgress: number;
  /** 0 in summer, rises late autumn, 1.0 at midwinter (0.875), melts through spring. */
  snowCoverage: number;
  /** Peaks (1.0) at mid-autumn (0.625). */
  autumnWarmth: number;
  /** Peaks (1.0) at mid-spring (0.125). */
  springTint: number;
  /** +23.4° at midsummer (0.375), 0 at the equinoxes, -23.4° at midwinter (0.875). */
  axialTiltRad: number;
}

export interface SeasonModifiers {
  /** Food production multiplier. */
  foodMult: number;
  /** Wood production multiplier. */
  woodMult: number;
  /** Extra lambs from the bless god power (within MAX_SHEEP). */
  extraLambs: number;
  /** Daily mood support for settlers who are resting (cosy village warmth). */
  restMoodBonus: number;
  descriptionNb: string;
}

export const SEASON_MODIFIERS: Readonly<Record<SeasonId, Readonly<SeasonModifiers>>> = {
  spring: { foodMult: 1.15, woodMult: 1, extraLambs: 1, restMoodBonus: 0, descriptionNb: "+15 % mat og ekstra lam ved velsignelse." },
  summer: { foodMult: 1.25, woodMult: 1, extraLambs: 0, restMoodBonus: 0, descriptionNb: "+25 % mat." },
  autumn: { foodMult: 1.2, woodMult: 1.2, extraLambs: 0, restMoodBonus: 0, descriptionNb: "+20 % mat og tre." },
  winter: { foodMult: 0.75, woodMult: 1, extraLambs: 0, restMoodBonus: 0.08, descriptionNb: "-25 % mat, men lun stemning rundt husene." },
};

export function getSeasonModifiers(season: SeasonId): Readonly<SeasonModifiers> {
  return SEASON_MODIFIERS[season];
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = x <= edge0 ? 0 : x >= edge1 ? 1 : (x - edge0) / (edge1 - edge0);
  return t * t * (3 - 2 * t);
}

const wrap01 = (p: number): number => {
  const w = p - Math.floor(p);
  return w >= 1 ? 0 : w;
};

/** Season for a year progress in [0, 1): [0,.25) spring, [.25,.5) summer, [.5,.75) autumn, [.75,1) winter. */
export function seasonForYearProgress(yearProgress: number): SeasonId {
  return SEASON_ORDER[Math.min(3, Math.floor(wrap01(yearProgress) * 4))]!;
}

export function seasonIndexForDay(day: number): number {
  const d = Math.max(1, Math.floor(day));
  return Math.min(3, Math.floor((d - 1) / DAYS_PER_SEASON));
}

/** All seasonal parameters for a year progress (wrapped into [0, 1)). */
export function computeSeasonState(yearProgress: number): SeasonState {
  const p = wrap01(yearProgress);
  const idx = Math.min(3, Math.floor(p * 4));
  const season = SEASON_ORDER[idx]!;
  const q = p < 0.5 ? p + 1 : p; // snow wraps around the new year
  const snowCoverage = q <= 0.875 ? smoothstep(0.62, 0.875, q) : 1 - smoothstep(0.875, 1.25, q);
  return {
    season,
    labelNb: SEASON_LABELS_NB[season],
    seasonProgress: Math.min(0.999999, p * 4 - idx),
    yearProgress: p,
    snowCoverage,
    autumnWarmth: 1 - smoothstep(0, 0.125, Math.abs(p - 0.625)),
    springTint: 1 - smoothstep(0, 0.125, Math.abs(p - 0.125)),
    axialTiltRad: Math.sin(2 * Math.PI * (p - 0.125)) * MAX_AXIAL_TILT_RAD,
  };
}
