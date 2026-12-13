/**
 * @astro/engine-ui — mobile-first Norwegian HUD + procedural Web Audio (Milepæl 3).
 */
import type { SimClock } from "@astro/engine-core";

export type {
  AstroHudCallbacks, AstroHudResources, AstroHudState, AstroHudStats, AstroHudUpdate,
  ChronicleKind, ChronicleUiEntry, GodPowerUiId, HudCallbacks, HudPowerId, HudEraId, HudSeason, HudSiteInfo, HudSnapshot, HudSpeed,
  HudViewMode,
} from "./types.js";
export { mountAstroHud, type AstroHudHandle, type AstroHudOptions } from "./hud.js";
export { createAstroAudio, type AstroAudio, type AstroAudioOptions } from "./audio.js";
export { ASTRO_HUD_CSS, ASTRO_HUD_STYLE_ID, injectAstroHudStyles } from "./styles.js";
export {
  HUD_SEASONS, HUD_SEASON_LABEL_NB, createDefaultHudState, isHudSeason, mergeHudState, nextSeason, seasonLabelNb,
} from "./model.js";
export {
  ASTRO_ICON_NAMES, ASTRO_ICON_PATHS, ERA_ICON, POWER_ICON, RESOURCE_ICON, SEASON_ICON, SPEED_ICON, VIEW_MODE_ICON, astroIconSvg,
  type AstroIconName, type AstroIconOptions,
} from "./icons.js";
export {
  CHRONICLE_MAX, DEFAULT_POWER_COSTS, GOD_POWER_HINT_NB, GOD_POWER_IDS, GOD_POWER_LABEL_NB, HUD_ERAS, HUD_ERA_LABEL_NB, HUD_SPEEDS,
  canAfford, chronicleSignature, eraLabel, formatCompact, formatFaithCost, formatHudDate, formatInteger, formatSpeed,
  formatTimeOfDay, normalizeChronicle, normalizeSpeed,
} from "./format.js";

export {
  CURRENT_VERSION, PATCH_NOTES, PATCH_NOTES_STORAGE_KEY, getLastSeenVersion, markVersionSeen, shortVersion, shouldShowPatchNotes,
  type PatchNoteEntry,
} from "./patchNotes.js";

// ---- Milepæl 1 (beholdt for bakoverkompatibilitet) ----
export interface HudModel {
  readonly clock: Pick<SimClock, "day" | "year" | "timeScale">;
  readonly fps: number;
}

/** Minimal HUD from Milestone 1: writes a status line into the container. */
export function mountHud(container: HTMLElement): { update(model: HudModel): void; dispose(): void } {
  const el = document.createElement("div");
  el.className = "astro-hud-status";
  container.appendChild(el);
  return {
    update(model) {
      el.textContent = "År " + model.clock.year + " · Dag " + model.clock.day + " · " + Math.round(model.fps) + " FPS";
    },
    dispose() {
      el.remove();
    },
  };
}

export const ENGINE_UI_VERSION = "0.1.0";
