/**
 * Astro icon set — hand-drawn inline SVG stroke icons (24×24, stroke 1.7, round caps/joins).
 *
 * Pure strings, no DOM: safe in Node/tests. Every icon inherits colour via `currentColor`
 * and is decorative (`aria-hidden="true"`) — the surrounding control carries the norsk label.
 */
import type { AstroHudResources, HudPowerId, HudEraId, HudSeason, HudSpeed, HudViewMode } from "./types.js";

/** Rounds to one decimal for compact path strings. */
const r1 = (n: number): string => String(Math.round(n * 10) / 10);

/** Six-armed snowflake: spoke + outward-opening «V» branch on every arm (computed, perfectly symmetric). */
function snowflakePath(): string {
  const pt = (angleDeg: number, along: number, side: number): string => {
    const a = (angleDeg * Math.PI) / 180;
    // «along» går ut langs armen (0° = opp), «side» er sideforskyvning.
    const x = 12 + along * Math.sin(a) + side * Math.cos(a);
    const y = 12 - along * Math.cos(a) + side * Math.sin(a);
    return r1(x) + " " + r1(y);
  };
  let d = "";
  for (let k = 0; k < 6; k++) {
    const ang = k * 60;
    d += "<path d=\"M12 12L" + pt(ang, 9, 0) + "\"/>";
    d += "<path d=\"M" + pt(ang, 7.4, -2.3) + "L" + pt(ang, 5.4, 0) + "L" + pt(ang, 7.4, 2.3) + "\"/>";
  }
  return d;
}

/** Inner SVG markup (paths only) for every icon in the set. */
export const ASTRO_ICON_PATHS = {
  // ---- Ressurser ----
  population:
    '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19.5c.6-3.3 2.8-5.2 5.5-5.2s4.9 1.9 5.5 5.2"/>' +
    '<path d="M15.5 5.2a3 3 0 0 1 0 5.6"/><path d="M17.3 14.5c1.8.7 2.8 2.3 3.2 5"/>',
  food:
    '<path d="M12 21V7.5"/><path d="M12 8c-2.1-.3-3.4-1.8-3.4-4 2.1.3 3.4 1.8 3.4 4z"/><path d="M12 8c2.1-.3 3.4-1.8 3.4-4-2.1.3-3.4 1.8-3.4 4z"/>' +
    '<path d="M12 13c-2.3-.2-3.9-1.7-4.1-4 2.3.2 3.9 1.7 4.1 4z"/><path d="M12 13c2.3-.2 3.9-1.7 4.1-4-2.3.2-3.9 1.7-4.1 4z"/>' +
    '<path d="M12 18c-2.3-.2-3.9-1.7-4.1-4 2.3.2 3.9 1.7 4.1 4z"/><path d="M12 18c2.3-.2 3.9-1.7 4.1-4-2.3.2-3.9 1.7-4.1 4z"/>',
  wood: '<path d="M12 3 7.2 9.6h2.9L6 15.6h12l-4.1-6h2.9z"/><path d="M12 15.6V21"/><path d="M9.5 21h5"/>',
  stone:
    '<path d="M4.5 18 6.6 11l4.1-4.6 5.1 1.1 3.6 4.6.4 5.6-2.9 1.8H7.2z"/><path d="m10.7 6.4 1 4.6 3.6 1.5"/><path d="M11.7 11 9.4 15"/>',
  faith:
    '<path d="M11 3.5c.6 4 2.3 5.8 6.3 6.4-4 .6-5.7 2.3-6.3 6.3-.6-4-2.3-5.7-6.3-6.3 4-.6 5.7-2.4 6.3-6.4z"/>' +
    '<path d="M18.2 15.2v5"/><path d="M15.7 17.7h5"/>',
  // ---- Epoker ----
  era_stone: '<path d="M8 20.5V8.6C8 5.5 9.8 3 12 3s4 2.5 4 5.6v11.9"/><path d="M5 20.5h14"/><path d="M12 7.5v8.5"/><path d="m12 10.3 2-2"/><path d="m12 13.2-2 2"/>',
  era_medieval:
    '<path d="M5 20.5V9h2.5v2h3V9h3v2h3V9H19v11.5"/><path d="M10 20.5v-3.8a2 2 0 0 1 4 0v3.8"/><path d="M3.5 20.5h17"/><path d="M12 9V4.5l2.6 1.1L12 6.7"/>',
  era_modern:
    '<path d="M3.5 20.5h17"/><path d="M5 20.5v-9h5v9"/><path d="M10 20.5V4.5h6v16"/><path d="M16 20.5v-7.5h3.5v7.5"/>' +
    '<path d="M12.2 8h1.6"/><path d="M12.2 11h1.6"/><path d="M12.2 14h1.6"/><path d="M7 14.5h1"/><path d="M7 17h1"/>',
  era_auto: '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 4.5v3.8h-3.8"/><path d="M12 8.5v3.5l2.3 1.6"/>',
  // ---- Hastighet ----
  pause: '<rect x="6.5" y="5" width="3.6" height="14" rx="1.2"/><rect x="13.9" y="5" width="3.6" height="14" rx="1.2"/>',
  play: '<path d="M8 5.6v12.8a.8.8 0 0 0 1.2.7l10-6.4a.8.8 0 0 0 0-1.4l-10-6.4A.8.8 0 0 0 8 5.6z"/>',
  fast: '<path d="M3.8 6.6v10.8a.6.6 0 0 0 .95.5L12 12.5a.6.6 0 0 0 0-1L4.75 6.1a.6.6 0 0 0-.95.5z"/><path d="M12.3 6.6v10.8a.6.6 0 0 0 .95.5L20.5 12.5a.6.6 0 0 0 0-1l-7.25-5.4a.6.6 0 0 0-.95.5z"/>',
  fastest: '<path d="m3.5 7 5 5-5 5"/><path d="m10 7 5 5-5 5"/><path d="m16.5 7 4.5 5-4.5 5"/>',
  // ---- Gudekrefter ----
  pointer: '<path d="M5.5 4.2 19 9.9l-5.7 1.9-2.4 6.2z"/><path d="m13.3 11.8 5.4 5.4"/>',
  spawn_humans: '<circle cx="10" cy="7.5" r="3.4"/><path d="M3.5 20c.7-3.8 3.3-6 6.5-6 1.5 0 2.9.5 4 1.4"/><path d="M18 14v6"/><path d="M15 17h6"/>',
  bless:
    '<circle cx="12" cy="12" r="3.6"/><path d="M12 3v2.3"/><path d="M12 18.7V21"/><path d="M3 12h2.3"/><path d="M18.7 12H21"/>' +
    '<path d="m5.6 5.6 1.6 1.6"/><path d="m16.8 16.8 1.6 1.6"/><path d="m5.6 18.4 1.6-1.6"/><path d="m16.8 7.2 1.6-1.6"/>',
  rain: '<path d="M7.4 14.5h9.4a3.4 3.4 0 0 0 .5-6.8 5.4 5.4 0 0 0-10.4 1.1 2.9 2.9 0 0 0 .5 5.7z"/><path d="m8.5 17.5-1 2.5"/><path d="m12.5 17.5-1 2.5"/><path d="m16.5 17.5-1 2.5"/>',
  raise_land: '<path d="M2.5 20.5h19l-6.6-8.2-2.8 3.3-4.2-6.1z"/><path d="M17.5 9V3.2"/><path d="m15 5.6 2.5-2.4L20 5.6"/>',
  lower_land: '<path d="M2.5 13.5h4l3 5h5l3-5h4"/><path d="M12 3v8"/><path d="M9.5 8.6 12 11l2.5-2.4"/>',
  meteor:
    '<circle cx="15.6" cy="15.6" r="4.7"/><path d="M12.2 12.2 3.6 3.6"/><path d="M13.1 7.4 9.7 4"/><path d="M7.4 13.1 4 9.7"/>' +
    '<path d="M14.4 14.6a1.2 1.2 0 0 0 1.2 1.2"/>',
  // ---- Kontroller ----
  chronicle: '<path d="M12 6.6C10.5 5.4 8.3 4.6 4 4.6v13c4.3 0 6.5.8 8 2 1.5-1.2 3.7-2 8-2v-13c-4.3 0-6.5.8-8 2z"/><path d="M12 6.6v13"/>',
  sound_on: '<path d="M4 9.5h3l4.5-4v13L7 14.5H4z"/><path d="M15 9.2a4 4 0 0 1 0 5.6"/><path d="M17.6 6.6a7.6 7.6 0 0 1 0 10.8"/>',
  sound_off: '<path d="M4 9.5h3l4.5-4v13L7 14.5H4z"/><path d="m15.5 9.5 5 5"/><path d="m20.5 9.5-5 5"/>',
  menu: '<path d="M4.5 7h15"/><path d="M4.5 12h15"/><path d="M4.5 17h15"/>',
  close: '<path d="M6.5 6.5 17.5 17.5"/><path d="M17.5 6.5 6.5 17.5"/>',
  chevron_up: '<path d="m6 14.5 6-6 6 6"/>',
  chevron_down: '<path d="m6 9.5 6 6 6-6"/>',
  new_world: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.3 2.3 3.5 5.2 3.5 8.5s-1.2 6.2-3.5 8.5c-2.3-2.3-3.5-5.2-3.5-8.5S9.7 5.8 12 3.5z"/>',
  focus: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.6"/><path d="M12 2.5v3"/><path d="M12 18.5v3"/><path d="M2.5 12h3"/><path d="M18.5 12h3"/>',
  time: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  stats: '<path d="M3 20.5h18"/><path d="M6 17v-5"/><path d="M10.5 17V7"/><path d="M15 17v-7.5"/><path d="M19.5 17V4.5"/>',
  era: '<path d="M12 3.5 20 8l-8 4.5L4 8z"/><path d="m4 12 8 4.5 8-4.5"/><path d="m4 16 8 4.5 8-4.5"/>',
  sparkles:
    '<path d="M10 4.5c.6 3.6 2.4 5.4 6 6-3.6.6-5.4 2.4-6 6-.6-3.6-2.4-5.4-6-6 3.6-.6 5.4-2.4 6-6z"/>' +
    '<path d="M18.5 3.5v3.4"/><path d="M16.8 5.2h3.4"/><path d="M17.6 16.2v4"/><path d="M15.6 18.2h4"/>',
  lock: '<rect x="5.5" y="10.5" width="13" height="9.5" rx="2.2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/><path d="M12 14.4v2"/>',
  // ---- Klode / overflate ----
  globe:
    '<circle cx="12" cy="12" r="8.6"/><path d="M3.4 12h17.2"/>' +
    '<path d="M12 3.4c2.4 2.4 3.6 5.3 3.6 8.6s-1.2 6.2-3.6 8.6c-2.4-2.4-3.6-5.3-3.6-8.6S9.6 5.8 12 3.4z"/>' +
    '<path d="M5.1 7.6c4.2 1.5 9.6 1.5 13.8 0"/><path d="M5.1 16.4c4.2-1.5 9.6-1.5 13.8 0"/>',
  island:
    '<path d="M3.5 16.6 9 8.2l3.3 4.7 2.2-2.9 6 6.6z"/><circle cx="17.6" cy="5.8" r="1.6"/>' +
    '<path d="M3 19.9c1.5 0 1.5-1.1 3-1.1s1.5 1.1 3 1.1 1.5-1.1 3-1.1 1.5 1.1 3 1.1 1.5-1.1 3-1.1 1.5 1.1 3 1.1"/>',
  // ---- Årstider ----
  seasonSpring:
    '<circle cx="12" cy="9.5" r="1.5"/><circle cx="12" cy="5.1" r="2.3"/><circle cx="16.2" cy="8.1" r="2.3"/>' +
    '<circle cx="14.6" cy="13.1" r="2.3"/><circle cx="9.4" cy="13.1" r="2.3"/><circle cx="7.8" cy="8.1" r="2.3"/>' +
    '<path d="M12 15.6V21.5"/><path d="M12 19.2c2.4 0 3.8-1 4.2-3-2.4 0-3.8 1-4.2 3z"/>',
  seasonSummer:
    '<circle cx="12" cy="12" r="3.9"/><path d="M12 2.6v2.3"/><path d="M12 19.1v2.3"/><path d="M2.6 12h2.3"/><path d="M19.1 12h2.3"/>' +
    '<path d="m5.4 5.4 1.6 1.6"/><path d="m17 17 1.6 1.6"/><path d="m5.4 18.6 1.6-1.6"/><path d="m17 7 1.6-1.6"/>',
  seasonAutumn:
    '<path d="M4.5 19.5C4 11 8.5 5 19.5 4.5c.4 10-4.6 15.4-15 15z"/><path d="M4.5 19.5 16 8"/><path d="M4.5 19.5 3 21"/>' +
    '<path d="M9 15h2.8"/><path d="M9 15v-2.8"/><path d="M12.4 11.6h2.2"/><path d="M12.4 11.6V9.4"/>',
  seasonWinter: snowflakePath(),
} as const;

export type AstroIconName = keyof typeof ASTRO_ICON_PATHS;

export const ASTRO_ICON_NAMES = Object.keys(ASTRO_ICON_PATHS) as readonly AstroIconName[];

export const RESOURCE_ICON: Readonly<Record<keyof AstroHudResources, AstroIconName>> = {
  population: "population",
  food: "food",
  wood: "wood",
  stone: "stone",
  faith: "faith",
};

export const ERA_ICON: Readonly<Record<HudEraId, AstroIconName>> = {
  stone: "era_stone",
  medieval: "era_medieval",
  modern: "era_modern",
};

export const POWER_ICON: Readonly<Record<HudPowerId, AstroIconName>> = {
  pointer: "pointer",
  spawn_humans: "spawn_humans",
  bless: "bless",
  rain: "rain",
  raise_land: "raise_land",
  lower_land: "lower_land",
  meteor: "meteor",
};

/** Årstid → ikon. */
export const SEASON_ICON: Readonly<Record<HudSeason, AstroIconName>> = {
  spring: "seasonSpring",
  summer: "seasonSummer",
  autumn: "seasonAutumn",
  winter: "seasonWinter",
};

/** Ikonet på Klode/Overflate-knappen: viser målet (overflate → klode-ikon, klode → øy-ikon). */
export const VIEW_MODE_ICON: Readonly<Record<HudViewMode, AstroIconName>> = {
  surface: "globe",
  globe: "island",
};

export const SPEED_ICON: Readonly<Record<HudSpeed, AstroIconName>> = {
  0: "pause",
  1: "play",
  2: "fast",
  4: "fastest",
};

export interface AstroIconOptions {
  /** Extra class on the <svg> (always gets `astro-ui-svg`). */
  readonly className?: string;
  /** Rendered size in px (default: 1em via CSS). */
  readonly size?: number;
}

/** Returns a complete inline <svg> string for `name` (decorative, aria-hidden). */
export function astroIconSvg(name: AstroIconName, options: AstroIconOptions = {}): string {
  const cls = "astro-ui-svg" + (options.className ? " " + options.className : "");
  const size = options.size !== undefined && Number.isFinite(options.size) ? ' width="' + options.size + '" height="' + options.size + '"' : "";
  return (
    '<svg class="' + cls + '" data-icon="' + name + '" viewBox="0 0 24 24"' + size +
    ' fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"' +
    ' aria-hidden="true" focusable="false">' + ASTRO_ICON_PATHS[name] + "</svg>"
  );
}
