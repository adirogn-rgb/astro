/**
 * Pure Norwegian (nb-NO) formatting helpers — deterministic, no Intl dependency.
 */
import type { ChronicleUiEntry, HudEraId, HudPowerId, HudSpeed } from "./types.js";

export const HUD_ERAS: readonly HudEraId[] = ["stone", "medieval", "modern"];
export const HUD_ERA_LABEL_NB: Readonly<Record<HudEraId, string>> = { stone: "Steinalder", medieval: "Middelalder", modern: "Moderne" };

export const HUD_SPEEDS: readonly HudSpeed[] = [0, 1, 2, 4];

export const GOD_POWER_IDS: readonly HudPowerId[] = ["pointer", "spawn_humans", "bless", "rain", "raise_land", "lower_land", "meteor"];
export const GOD_POWER_LABEL_NB: Readonly<Record<HudPowerId, string>> = {
  pointer: "Peiker",
  spawn_humans: "Skap mennesker",
  bless: "Velsignelse",
  rain: "Regnskur",
  raise_land: "Hev land",
  lower_land: "Senk land",
  meteor: "Meteor",
};
export const GOD_POWER_HINT_NB: Readonly<Record<HudPowerId, string>> = {
  pointer: "Panorer og se deg rundt",
  spawn_humans: "Sett ut nye mennesker",
  bless: "Gi folket ditt fremgang",
  rain: "La det regne over landet",
  raise_land: "Løft terrenget",
  lower_land: "Senk terrenget",
  meteor: "La en glødende meteoritt styrte ned",
};
/** Default faith costs (override via `AstroHudState.powerCosts`). */
export const DEFAULT_POWER_COSTS: Readonly<Record<HudPowerId, number>> = {
  pointer: 0,
  spawn_humans: 10,
  bless: 15,
  rain: 20,
  raise_land: 5,
  lower_land: 5,
  meteor: 18,
};

/** Maximum number of chronicle entries the HUD renders. */
export const CHRONICLE_MAX = 40;

const NBSP = "\u00a0";

const safeInt = (n: number): number => (Number.isFinite(n) ? Math.trunc(n) : 0);

/** «År 12 · Dag 3» */
export function formatHudDate(year: number, day: number): string {
  return "År " + safeInt(year) + " · Dag " + safeInt(day);
}

/** Groups digits with non-breaking spaces: 1234567 → «1 234 567». */
export function formatInteger(n: number): string {
  if (!Number.isFinite(n)) return "–";
  const r = Math.round(n);
  const s = String(Math.abs(r)).replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
  return (r < 0 ? "−" : "") + s;
}

function oneDecimal(v: number): string {
  const r = Math.round(v * 10) / 10;
  const txt = Number.isInteger(r) ? String(r) : r.toFixed(1);
  return txt.replace(".", ",");
}

/** Compact resource count: 999 → «999», 12 345 → «12,3k», 2 400 000 → «2,4 mill.», 3e9 → «3 mrd.». */
export function formatCompact(n: number): string {
  if (!Number.isFinite(n)) return "–";
  const a = Math.abs(n);
  const sign = n < 0 ? "−" : "";
  if (a < 10_000) return formatInteger(n);
  if (a < 999_950) return sign + oneDecimal(a / 1000) + "k";
  if (a < 999_950_000) return sign + oneDecimal(a / 1_000_000) + NBSP + "mill.";
  return sign + oneDecimal(a / 1_000_000_000) + NBSP + "mrd.";
}

/** Wraps to 0..24 and returns «HH:MM». 24 → «00:00», 13.5 → «13:30». */
export function formatTimeOfDay(hours: number): string {
  const h = Number.isFinite(hours) ? ((hours % 24) + 24) % 24 : 0;
  let totalMin = Math.round(h * 60);
  if (totalMin >= 24 * 60) totalMin = 0;
  const hh = Math.floor(totalMin / 60), mm = totalMin % 60;
  return String(hh).padStart(2, "0") + ":" + String(mm).padStart(2, "0");
}

export function eraLabel(era: HudEraId | null | undefined): string {
  return era ? HUD_ERA_LABEL_NB[era] : "Automatisk";
}

/** 0 → «Gratis», 5 → «5 tro». */
export function formatFaithCost(cost: number): string {
  if (!Number.isFinite(cost) || cost <= 0) return "Gratis";
  return formatInteger(cost) + " tro";
}

export function formatSpeed(speed: HudSpeed): string {
  return speed === 0 ? "Pause" : speed + "×";
}

/** Maps any time-scale multiplier to the nearest speed-pill choice. */
export function normalizeSpeed(timeScale: number): HudSpeed {
  if (!Number.isFinite(timeScale) || timeScale <= 0) return 0;
  if (timeScale < 1.5) return 1;
  if (timeScale < 3) return 2;
  return 4;
}

export function canAfford(faith: number, cost: number): boolean {
  return !(cost > 0) || faith >= cost;
}

/**
 * Newest first (by year, day, then input order — later wins on ties), capped at `max` (default 40).
 */
export function normalizeChronicle(entries: readonly ChronicleUiEntry[], max: number = CHRONICLE_MAX): ChronicleUiEntry[] {
  const idx = entries.map((e, i) => ({ e, i }));
  idx.sort((a, b) => (safeInt(b.e.year) - safeInt(a.e.year)) || (safeInt(b.e.day) - safeInt(a.e.day)) || (b.i - a.i));
  return idx.slice(0, Math.max(0, max)).map((x) => x.e);
}

/** Cheap identity for change detection of the visible chronicle. */
export function chronicleSignature(entries: readonly ChronicleUiEntry[]): string {
  const top = entries[0];
  return entries.length + "|" + (top ? String(top.id ?? "") + "|" + top.year + "|" + top.day + "|" + top.text : "");
}
