/**
 * Oppdateringslogg («Hva er nytt») for Astro — ren data + trygge localStorage-hjelpere (ingen DOM).
 *
 * Alle `localStorage`-kall er pakket i try/catch, så modulen tåler SSR, privatmodus og tester uten `localStorage`.
 */

/** Gjeldende spillversjon (semver). Økes når oppdateringsloggen skal vises på nytt. */
export const CURRENT_VERSION = "0.5.0";

/** Nøkkelen i `localStorage` som husker siste versjon spilleren har sett. */
export const PATCH_NOTES_STORAGE_KEY = "astro_last_seen_version";

export interface PatchNoteEntry {
  /** Semver, f.eks. «0.5.0». */
  readonly version: string;
  /** Tittel på norsk bokmål. */
  readonly titleNb: string;
  /** Valgfri dato på norsk, f.eks. «13. desember 2026». */
  readonly dateNb?: string;
  /** Korte, konkrete punkter på norsk bokmål. */
  readonly highlightsNb: readonly string[];
}

/** Nyeste versjon først. */
export const PATCH_NOTES: readonly PatchNoteEntry[] = [
  {
    version: "0.5.0",
    titleNb: "Ny planet, Nugget-folk og Meteor",
    dateNb: "13. desember 2026",
    highlightsNb: [
      "Jordkloden i ny drakt: ekte 3D-fjell og kystlinjer, 760 små 3D-trær, blankt hav og opplyste bosetninger.",
      "Nugget-folk: runde, sjarmerende innbyggere der hver eneste har sitt eget Livs-DNA – høyde, hudtone, hår, hatt og norsk navn.",
      "Ny gudekraft: Meteor (18 tro). Glødende plasmakjerne, doble sjokkbølger og røykskyer – og et krater full av stein.",
      "Liv i fjorden: fiskestimer og hvaler som dykker og puster.",
      "Roligere år: hver årstid varer nå ca. 19 sekunder på 1×.",
      "«Hva er nytt»: denne lappen vises etter hver oppdatering, og du finner den alltid igjen i menyen.",
    ],
  },
  {
    version: "0.4.0",
    titleNb: "Jordkloden og årstidene",
    highlightsNb: [
      "Full 3D-jordklode du kan snurre rundt og utforske.",
      "Bytt mellom Klode og Overflate med ett trykk.",
      "Fire årstider: Vår, Sommer, Høst og Vinter, med snøgrense og høstfarger.",
    ],
  },
  {
    version: "0.3.0",
    titleNb: "Nordisk skiferglass",
    highlightsNb: [
      "Nytt, nordisk skiferglass-grensesnitt med varme gullaksenter.",
      "Egendefinerte, skarpe SVG-ikoner for ressurser, epoker, hastigheter og gudekrefter.",
      "Mobil-først oppsett for iPhone og iPhone Duo, både sammenbrettet og utbrettet.",
    ],
  },
];

function safeStorage(): Storage | null {
  try {
    const s = (globalThis as { localStorage?: Storage }).localStorage;
    return s ?? null;
  } catch {
    return null;
  }
}

/** Siste versjon spilleren har sett, eller `null` (aldri sett / ingen lagring). */
export function getLastSeenVersion(): string | null {
  try {
    const v = safeStorage()?.getItem(PATCH_NOTES_STORAGE_KEY);
    return typeof v === "string" && v ? v : null;
  } catch {
    return null;
  }
}

/** Husker at `version` er sett (standard: `CURRENT_VERSION`). Feil ignoreres stille. */
export function markVersionSeen(version: string = CURRENT_VERSION): void {
  try {
    safeStorage()?.setItem(PATCH_NOTES_STORAGE_KEY, version);
  } catch {
    /* privatmodus / full lagring: ikke kritisk */
  }
}

/** `true` hvis spilleren ikke har sett `currentVersion` ennå. */
export function shouldShowPatchNotes(currentVersion: string = CURRENT_VERSION): boolean {
  return getLastSeenVersion() !== currentVersion;
}

/** «0.5.0» → «0.5» (til korte merker og titler). */
export function shortVersion(version: string = CURRENT_VERSION): string {
  return version.split(".").slice(0, 2).join(".");
}
