/**
 * Shared, framework-free types for the Astro HUD (norsk bokmål UI).
 */

/** God-power IDs used by the HUD power bar (snake_case, matches game/action IDs). */
export type GodPowerUiId = "pointer" | "spawn_humans" | "bless" | "rain" | "raise_land" | "lower_land" | "meteor";

/** Alias av `GodPowerUiId`: alle gudekrefter i HUD-dokken (inkl. «meteor», som også finnes i simuleringen). */
export type HudPowerId = GodPowerUiId;

/** Era IDs — identical to `SettlementEra` in @astro/engine-render and `DefaultEraId` in @astro/engine-assets. */
export type HudEraId = "stone" | "medieval" | "modern";

/** Simulation speed choices shown in the speed pill (0 = pause). */
export type HudSpeed = 0 | 1 | 2 | 4;

/** Kamera-/visningsmodus: nærbilde av overflaten eller hele jordkloden sett fra verdensrommet. */
export type HudViewMode = "surface" | "globe";

/** Årstid (norsk bokmål: Vår, Sommer, Høst, Vinter). */
export type HudSeason = "spring" | "summer" | "autumn" | "winter";

/** Region/sted på kloden som spilleren kan velge og lande på. */
export interface HudSiteInfo {
  readonly id: string;
  /** Stedsnavn, f.eks. «Nordfjord». */
  readonly nameNb: string;
  /** Land/region, f.eks. «Norge». */
  readonly regionNb: string;
  /** Kort beskrivelse på norsk bokmål. */
  readonly descriptionNb: string;
  /** false = låst («Kommer snart»). */
  readonly unlocked: boolean;
}

/** Visual tone of a chronicle entry. */
export type ChronicleKind = "info" | "era" | "good" | "bad";

export interface ChronicleUiEntry {
  /** Optional stable ID (helps the HUD detect new entries). */
  readonly id?: string | number;
  readonly year: number;
  readonly day: number;
  /** Ferdig norsk tekst, f.eks. «Landsbyen Fjellvik ble grunnlagt». */
  readonly text: string;
  readonly kind?: ChronicleKind;
}

export interface AstroHudResources {
  readonly population: number;
  readonly food: number;
  readonly wood: number;
  readonly stone: number;
  readonly faith: number;
}

export interface AstroHudStats {
  readonly fps?: number;
  readonly drawCalls?: number;
  readonly triangles?: number;
  /** Draw-call budget; the badge turns orange at/above it. */
  readonly maxDrawCalls?: number;
}

/** Full HUD state. Feed partial patches through `AstroHudHandle.update`. */
export interface AstroHudState {
  readonly year: number;
  readonly day: number;
  /** Era currently shown in the world (badge). */
  readonly era: HudEraId;
  /** Manual era override chosen in the menu; `null` = automatisk. */
  readonly eraOverride: HudEraId | null;
  readonly resources: AstroHudResources;
  readonly speed: HudSpeed;
  readonly activePower: HudPowerId;
  /** Faith cost per power (0 = «Gratis»). */
  readonly powerCosts: Readonly<Record<HudPowerId, number>>;
  /** Chronicle entries in any order; the HUD shows the newest 40. */
  readonly chronicle: readonly ChronicleUiEntry[];
  /** Time of day in hours, 0..24. */
  readonly timeOfDayHours: number;
  readonly muted: boolean;
  /** Show the compact FPS / draw-call badge. */
  readonly showStats: boolean;
  readonly stats: AstroHudStats | null;
  /** Disables «Ny verden» and shows «Genererer …» while true. */
  readonly newWorldBusy: boolean;
  /** Overflate (standard) eller klode. Utelatt = «surface». */
  readonly viewMode?: HudViewMode;
  /** Gjeldende årstid. Utelatt = «summer». */
  readonly season?: HudSeason;
  /** Norsk årstidsnavn; utelatt = utledet fra `season` (Vår/Sommer/Høst/Vinter). */
  readonly seasonLabel?: string;
  /** Valgt region i klode-modus; utelatt/null = ingen valgt. */
  readonly selectedSite?: HudSiteInfo | null;
}

/** Alias: hele HUD-tilstanden («snapshot»). */
export type HudSnapshot = AstroHudState;

/** Patch accepted by `update`: any subset; `resources`/`powerCosts` merge per key. */
export type AstroHudUpdate = Partial<Omit<AstroHudState, "resources" | "powerCosts">> & {
  readonly resources?: Partial<AstroHudResources>;
  readonly powerCosts?: Partial<Record<HudPowerId, number>>;
};

/** All callbacks are optional; the HUD never touches the simulation itself. */
export interface AstroHudCallbacks {
  onSpeedChange?(speed: HudSpeed): void;
  onPowerSelect?(power: GodPowerUiId): void;
  /** Alias av `onPowerSelect` (kalles for alle krefter, inkl. «meteor»). */
  onSelectPower?(power: HudPowerId): void;
  /** Hours 0..24 while the slider is dragged. */
  onTimeOfDayChange?(hours: number): void;
  /** `null` = tilbake til automatisk epoke. */
  onEraOverride?(era: HudEraId | null): void;
  onNewWorld?(): void;
  onFocusVillage?(): void;
  onMuteChange?(muted: boolean): void;
  onStatsToggle?(show: boolean): void;
  onMenuToggle?(open: boolean): void;
  onChronicleToggle?(open: boolean): void;
  /** Klode ↔ Overflate-knappen i topplinjen; `mode` er modusen det bes om. */
  onToggleViewMode?(mode: HudViewMode): void;
  /** Årstid-pillen: bytt til neste årstid. */
  onCycleSeason?(): void;
  /** Årstidsvelgeren i klode-modus. */
  onSelectSeason?(season: HudSeason): void;
  /** «Land i …»-knappen (kun for åpne regioner). */
  onLandOnSite?(siteId: string): void;
}

/** Alias: alle HUD-callbacks. */
export type HudCallbacks = AstroHudCallbacks;
