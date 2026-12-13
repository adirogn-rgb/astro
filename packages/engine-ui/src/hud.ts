/**
 * Mobile-first Norwegian HUD for Astro — vanilla DOM, no framework.
 *
 * Visual language: warm Nordic «slate glass + amber» with hand-drawn inline SVG icons (see icons.ts).
 * DOM is built once in `mountAstroHud`; `update()` only patches text/classes that changed,
 * so an open menu, a dragged slider or a scrolled chronicle is never torn down per frame.
 */
import type { AstroAudio } from "./audio.js";
import {
  CHRONICLE_MAX, GOD_POWER_HINT_NB, GOD_POWER_IDS, GOD_POWER_LABEL_NB, HUD_ERAS, HUD_ERA_LABEL_NB, HUD_SPEEDS,
  canAfford, chronicleSignature, formatCompact, formatFaithCost, formatHudDate, formatInteger, formatSpeed,
  formatTimeOfDay, normalizeChronicle,
} from "./format.js";
import { ERA_ICON, POWER_ICON, RESOURCE_ICON, SEASON_ICON, SPEED_ICON, VIEW_MODE_ICON, astroIconSvg, type AstroIconName } from "./icons.js";
import {
  HUD_SEASONS, HUD_SEASON_LABEL_NB, createDefaultHudState, isHudSeason, mergeHudState, nextSeason, seasonLabelNb,
} from "./model.js";
import { CURRENT_VERSION, PATCH_NOTES, markVersionSeen, shortVersion, shouldShowPatchNotes } from "./patchNotes.js";
import { injectAstroHudStyles } from "./styles.js";
import type {
  AstroHudCallbacks, AstroHudResources, AstroHudState, AstroHudUpdate, ChronicleUiEntry, HudEraId, HudPowerId, HudSeason, HudSpeed,
  HudViewMode,
} from "./types.js";

export interface AstroHudOptions {
  /** Initial state (merged over defaults). */
  readonly initialState?: AstroHudUpdate;
  /** If given, the HUD plays UI clicks / power sounds and keeps mute in sync. */
  readonly audio?: AstroAudio;
  /** How long (ms) the collapsed chronicle bar glows after a new entry. Default 4000. */
  readonly freshMs?: number;
  /** true = «Hva er nytt» åpnes ikke av seg selv ved montering (QA/tester). Knappen i menyen virker uansett. */
  readonly disableAutoPatchNotes?: boolean;
}

export interface AstroHudHandle {
  /** Root overlay element (already appended to the container). */
  readonly element: HTMLElement;
  /** Patch state; cheap to call every frame. */
  update(patch: AstroHudUpdate): void;
  getState(): AstroHudState;
  isMenuOpen(): boolean;
  setMenuOpen(open: boolean): void;
  isChronicleOpen(): boolean;
  setChronicleOpen(open: boolean): void;
  /** Åpner «Hva er nytt»-modalen (uten å lagre versjonen før den lukkes). */
  openPatchNotes(): void;
  /** Lukker «Hva er nytt»-modalen og husker at versjonen er sett. */
  closePatchNotes(): void;
  isPatchNotesOpen(): boolean;
  /** Removes DOM + listeners. Idempotent. */
  unmount(): void;
}

const RESOURCE_META: readonly { key: keyof AstroHudResources; label: string }[] = [
  { key: "population", label: "Befolkning" },
  { key: "food", label: "Mat" },
  { key: "wood", label: "Tre" },
  { key: "stone", label: "Stein" },
  { key: "faith", label: "Tro" },
];

/** Natural bokmål labels for the speed buttons (screen readers + tooltip). */
const SPEED_LABEL_NB: Readonly<Record<HudSpeed, string>> = {
  0: "Pause",
  1: "Normal fart (1×)",
  2: "Dobbel fart (2×)",
  4: "Firedobbel fart (4×)",
};

/** Korte, rene bokmål-etiketter for gudekreftene på smale skjermer (< 480 px). */
const GOD_POWER_SHORT_LABEL_NB: Readonly<Record<HudPowerId, string>> = {
  pointer: "Peiker",
  spawn_humans: "Folk",
  bless: "Velsign",
  rain: "Regn",
  raise_land: "Hev",
  lower_land: "Senk",
  meteor: "Meteor",
};

function h<K extends keyof HTMLElementTagNameMap>(tag: K, cls: string, parent?: HTMLElement | null, text?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  if (parent) parent.appendChild(e);
  return e;
}

function btn(cls: string, parent: HTMLElement, text?: string): HTMLButtonElement {
  const b = h("button", cls, parent, text);
  b.type = "button";
  return b;
}

/** Decorative inline SVG icon wrapper (no text content, so labels/tests stay clean). */
function icon(name: AstroIconName, cls: string, parent: HTMLElement): HTMLSpanElement {
  const s = h("span", "astro-ui-icon" + (cls ? " " + cls : ""), parent);
  s.setAttribute("aria-hidden", "true");
  s.innerHTML = astroIconSvg(name);
  return s;
}

/** Sets text only when it changed (avoids layout churn). */
function setText(el: HTMLElement, cache: Map<HTMLElement, string>, text: string): void {
  if (cache.get(el) === text) return;
  cache.set(el, text);
  el.textContent = text;
}

function setPressed(el: HTMLElement, on: boolean): void {
  el.classList.toggle("is-active", on);
  el.setAttribute("aria-pressed", on ? "true" : "false");
}

/**
 * Mounts the HUD into `container` (should be a positioned, full-viewport overlay such as `#hud`).
 * Injects the stylesheet once.
 */
export function mountAstroHud(container: HTMLElement, callbacks: AstroHudCallbacks = {}, options: AstroHudOptions = {}): AstroHudHandle {
  injectAstroHudStyles(document);
  const audio = options.audio;
  const freshMs = options.freshMs ?? 4000;
  let state: AstroHudState = options.initialState ? mergeHudState(createDefaultHudState(), options.initialState) : createDefaultHudState();
  if (audio) audio.setMuted(state.muted);
  const textCache = new Map<HTMLElement, string>();
  let menuOpen = false;
  let chronicleOpen = false;
  let sliderDragging = false;
  let lastChronicleSig = "";
  let renderedListSig = "";
  let renderedEra = "";
  let visibleChronicle: ChronicleUiEntry[] = [];
  let freshTimer: ReturnType<typeof setTimeout> | undefined;
  let mounted = true;

  const click = (): void => { audio?.playUiClick(); };

  // ---------- Root ----------
  const root = h("div", "astro-ui", container);
  root.setAttribute("data-astro-ui", "");

  // ---------- Topplinje ----------
  const top = h("div", "astro-ui-top", root);
  const datePill = h("div", "astro-ui-date astro-ui-pill", top);
  datePill.setAttribute("role", "status");
  datePill.setAttribute("aria-live", "off");
  const dateText = h("span", "astro-ui-date-text", datePill);
  const eraBadge = h("span", "astro-ui-era", datePill);
  const eraIcon = h("span", "astro-ui-icon astro-ui-era-icon", eraBadge);
  eraIcon.setAttribute("aria-hidden", "true");
  const eraText = h("span", "astro-ui-era-text", eraBadge);

  const resRow = h("div", "astro-ui-res astro-ui-scroll", top);
  resRow.setAttribute("role", "group");
  resRow.setAttribute("aria-label", "Ressurser");
  const resValueEls = new Map<keyof AstroHudResources, { pill: HTMLElement; value: HTMLElement }>();
  for (const m of RESOURCE_META) {
    const pill = h("span", "astro-ui-res-pill astro-ui-pill", resRow);
    pill.setAttribute("data-resource", m.key);
    pill.setAttribute("role", "img");
    icon(RESOURCE_ICON[m.key], "astro-ui-res-icon", pill);
    h("span", "astro-ui-res-label", pill, m.label);
    const value = h("span", "astro-ui-res-value", pill);
    resValueEls.set(m.key, { pill, value });
  }

  // Årstid-pille + Klode/Overflate-knapp (alltid synlig, begge moduser).
  const tools = h("div", "astro-ui-tools", top);
  tools.setAttribute("role", "group");
  tools.setAttribute("aria-label", "Årstid og visning");
  const seasonBtn = btn("astro-ui-season-btn astro-ui-ctl", tools);
  const seasonIcon = h("span", "astro-ui-icon astro-ui-season-icon", seasonBtn);
  seasonIcon.setAttribute("aria-hidden", "true");
  const seasonText = h("span", "astro-ui-season-text", seasonBtn);
  seasonBtn.addEventListener("click", () => {
    click();
    state = mergeHudState(state, { season: nextSeason(state.season) });
    render();
    callbacks.onCycleSeason?.();
  });
  const viewBtn = btn("astro-ui-view-btn astro-ui-ctl", tools);
  const viewIcon = h("span", "astro-ui-icon astro-ui-view-icon", viewBtn);
  viewIcon.setAttribute("aria-hidden", "true");
  const viewText = h("span", "astro-ui-view-text", viewBtn);
  viewBtn.addEventListener("click", () => {
    click();
    const target: HudViewMode = state.viewMode === "globe" ? "surface" : "globe";
    state = mergeHudState(state, { viewMode: target });
    render();
    callbacks.onToggleViewMode?.(target);
  });

  const right = h("div", "astro-ui-top-right", top);
  const rightRow = h("div", "astro-ui-top-right-row", right);
  const speedPill = h("div", "astro-ui-speed astro-ui-pill astro-ui-ctl", rightRow);
  speedPill.setAttribute("role", "group");
  speedPill.setAttribute("aria-label", "Hastighet");
  const speedBtns = new Map<HudSpeed, HTMLButtonElement>();
  for (const sp of HUD_SPEEDS) {
    const b = btn("astro-ui-speed-btn", speedPill);
    icon(SPEED_ICON[sp], "astro-ui-speed-icon", b);
    if (sp !== 0) h("span", "astro-ui-speed-text", b, formatSpeed(sp));
    else b.classList.add("is-pause");
    b.setAttribute("aria-label", SPEED_LABEL_NB[sp]);
    b.title = SPEED_LABEL_NB[sp];
    b.setAttribute("data-speed", String(sp));
    b.addEventListener("click", () => {
      click();
      state = mergeHudState(state, { speed: sp });
      render();
      callbacks.onSpeedChange?.(sp);
    });
    speedBtns.set(sp, b);
  }
  const menuBtn = btn("astro-ui-menu-btn astro-ui-pill astro-ui-ctl", rightRow);
  icon("menu", "astro-ui-menu-icon-open", menuBtn);
  icon("close", "astro-ui-menu-icon-close", menuBtn);
  menuBtn.setAttribute("aria-label", "Meny og innstillinger");
  menuBtn.setAttribute("aria-haspopup", "dialog");
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.title = "Meny og innstillinger";

  const statsBadge = h("div", "astro-ui-stats", right);
  statsBadge.setAttribute("aria-hidden", "true");
  const fpsEl = h("span", "", statsBadge);
  h("span", "", statsBadge, " · ");
  const callsEl = h("span", "", statsBadge);
  statsBadge.hidden = true;

  // ---------- Meny ----------
  const menu = h("div", "astro-ui-menu astro-ui-panel", right);
  menu.id = "astro-ui-menu-" + Math.floor(Math.random() * 1e9).toString(36);
  menuBtn.setAttribute("aria-controls", menu.id);
  menu.setAttribute("role", "dialog");
  menu.setAttribute("aria-label", "Innstillinger");
  menu.hidden = true;
  const menuHead = h("div", "astro-ui-menu-head", menu);
  h("div", "astro-ui-menu-title", menuHead, "Innstillinger");
  const menuClose = btn("astro-ui-menu-close astro-ui-ctl", menuHead);
  icon("close", "", menuClose);
  menuClose.setAttribute("aria-label", "Lukk innstillinger");
  menuClose.title = "Lukk";

  const timeField = h("label", "astro-ui-field", menu);
  const timeHead = h("span", "astro-ui-field-head", timeField);
  const timeTitle = h("span", "astro-ui-field-title", timeHead);
  icon("time", "", timeTitle);
  h("span", "", timeTitle, "Tid på døgnet");
  const timeValue = h("span", "astro-ui-time-value", timeHead);
  const slider = h("input", "astro-ui-slider", timeField);
  slider.type = "range";
  slider.min = "0";
  slider.max = "24";
  slider.step = "0.25";
  slider.setAttribute("aria-label", "Tid på døgnet");
  const endDrag = (): void => { sliderDragging = false; };
  slider.addEventListener("pointerdown", () => { sliderDragging = true; });
  slider.addEventListener("pointerup", endDrag);
  slider.addEventListener("pointercancel", endDrag);
  slider.addEventListener("change", endDrag);
  slider.addEventListener("input", () => {
    const hours = Math.min(24, Math.max(0, Number(slider.value) || 0));
    state = mergeHudState(state, { timeOfDayHours: hours });
    setText(timeValue, textCache, formatTimeOfDay(hours));
    slider.setAttribute("aria-valuetext", formatTimeOfDay(hours));
    callbacks.onTimeOfDayChange?.(hours);
  });

  const eraField = h("div", "astro-ui-field", menu);
  const eraHead = h("span", "astro-ui-field-head", eraField);
  const eraTitle = h("span", "astro-ui-field-title", eraHead);
  icon("era", "", eraTitle);
  h("span", "", eraTitle, "Epoke");
  const eraSeg = h("div", "astro-ui-seg", eraField);
  eraSeg.setAttribute("role", "group");
  eraSeg.setAttribute("aria-label", "Epoke");
  const eraBtns = new Map<HudEraId | "auto", HTMLButtonElement>();
  const eraChoices: readonly (HudEraId | "auto")[] = ["auto", ...HUD_ERAS];
  for (const choice of eraChoices) {
    const b = btn("astro-ui-ctl", eraSeg);
    icon(choice === "auto" ? "era_auto" : ERA_ICON[choice], "", b);
    h("span", "", b, choice === "auto" ? "Automatisk" : HUD_ERA_LABEL_NB[choice]);
    b.setAttribute("data-era", choice);
    b.addEventListener("click", () => {
      click();
      const override = choice === "auto" ? null : choice;
      state = mergeHudState(state, override ? { eraOverride: override, era: override } : { eraOverride: null });
      render();
      callbacks.onEraOverride?.(override);
    });
    eraBtns.set(choice, b);
  }

  const actions = h("div", "astro-ui-actions", menu);
  const newWorldBtn = btn("astro-ui-menu-action astro-ui-ctl", actions);
  icon("new_world", "", newWorldBtn);
  const newWorldText = h("span", "", newWorldBtn, "Ny verden");
  newWorldBtn.addEventListener("click", () => {
    if (state.newWorldBusy) return;
    click();
    callbacks.onNewWorld?.();
  });
  const focusBtn = btn("astro-ui-menu-action astro-ui-ctl", actions);
  icon("focus", "", focusBtn);
  h("span", "", focusBtn, "Fokuser landsby");
  focusBtn.addEventListener("click", () => {
    click();
    callbacks.onFocusVillage?.();
  });

  const newsBtn = btn("astro-ui-menu-action astro-ui-news-btn astro-ui-ctl", actions);
  icon("sparkles", "", newsBtn);
  h("span", "astro-ui-news-btn-text", newsBtn, "Hva er nytt");
  h("span", "astro-ui-news-badge", newsBtn, "v" + shortVersion());
  newsBtn.setAttribute("aria-haspopup", "dialog");
  newsBtn.addEventListener("click", () => {
    click();
    setMenuOpen(false);
    openPatchNotes();
  });

  const makeSwitch = (label: string, icons: readonly AstroIconName[]): HTMLButtonElement => {
    const b = btn("astro-ui-switch astro-ui-ctl", menu);
    b.setAttribute("role", "switch");
    const lab = h("span", "astro-ui-switch-label", b);
    icons.forEach((n, i) => icon(n, "astro-ui-switch-icon" + (icons.length > 1 ? " astro-ui-switch-icon-" + (i === 0 ? "on" : "off") : ""), lab));
    h("span", "", lab, label);
    const track = h("span", "astro-ui-switch-track", b);
    track.setAttribute("aria-hidden", "true");
    return b;
  };
  const soundSwitch = makeSwitch("Lyd", ["sound_on", "sound_off"]);
  soundSwitch.addEventListener("click", () => {
    const muted = !state.muted;
    state = mergeHudState(state, { muted });
    if (audio) audio.setMuted(muted);
    if (!muted) click();
    render();
    callbacks.onMuteChange?.(muted);
  });
  const statsSwitch = makeSwitch("Vis FPS og tegnekall", ["stats"]);
  statsSwitch.addEventListener("click", () => {
    click();
    const show = !state.showStats;
    state = mergeHudState(state, { showStats: show });
    render();
    callbacks.onStatsToggle?.(show);
  });

  const setMenuOpen = (open: boolean, notify = true): void => {
    if (open === menuOpen) return;
    menuOpen = open;
    menu.hidden = !open;
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.classList.toggle("is-active", open);
    if (open) syncSlider(true);
    if (notify) callbacks.onMenuToggle?.(open);
  };
  menuBtn.addEventListener("click", () => {
    click();
    setMenuOpen(!menuOpen);
  });
  menuClose.addEventListener("click", () => {
    click();
    setMenuOpen(false);
    menuBtn.focus?.();
  });

  // ---------- Bunn ----------
  const bottom = h("div", "astro-ui-bottom", root);
  const chronicle = h("section", "astro-ui-chronicle astro-ui-panel", bottom);
  chronicle.setAttribute("aria-label", "Krønike");
  const chronBar = btn("astro-ui-chronicle-bar astro-ui-ctl", chronicle);
  chronBar.setAttribute("aria-expanded", "false");
  icon("chronicle", "astro-ui-chronicle-icon", chronBar);
  h("span", "astro-ui-chronicle-title", chronBar, "Krønike");
  const chronLatest = h("span", "astro-ui-chronicle-latest", chronBar);
  chronLatest.setAttribute("aria-live", "polite");
  const chevron = h("span", "astro-ui-chronicle-chevron", chronBar);
  chevron.setAttribute("aria-hidden", "true");
  chevron.innerHTML = astroIconSvg("chevron_up");
  const chronList = h("ol", "astro-ui-chronicle-list astro-ui-scroll", chronicle);
  chronList.id = menu.id + "-kronike";
  chronList.setAttribute("aria-label", "Hendelser i krøniken, nyeste først");
  chronBar.setAttribute("aria-controls", chronList.id);
  chronList.hidden = true;

  const setChronicleOpen = (open: boolean, notify = true): void => {
    if (open === chronicleOpen) return;
    chronicleOpen = open;
    chronList.hidden = !open;
    chronicle.classList.toggle("is-open", open);
    chronBar.setAttribute("aria-expanded", open ? "true" : "false");
    chronBar.setAttribute("aria-label", open ? "Lukk krønike" : "Åpne krønike");
    if (open) {
      chronicle.classList.remove("is-fresh");
      renderChronicleList();
    }
    if (notify) callbacks.onChronicleToggle?.(open);
  };
  chronBar.setAttribute("aria-label", "Åpne krønike");
  chronBar.addEventListener("click", () => {
    click();
    setChronicleOpen(!chronicleOpen);
  });

  const powers = h("div", "astro-ui-powers astro-ui-panel astro-ui-scroll", bottom);
  powers.setAttribute("role", "toolbar");
  powers.setAttribute("aria-label", "Gudekrefter");
  powers.setAttribute("aria-orientation", "horizontal");
  const powerEls = new Map<HudPowerId, { b: HTMLButtonElement; cost: HTMLElement }>();
  for (const id of GOD_POWER_IDS) {
    const b = btn("astro-ui-power astro-ui-ctl", powers);
    b.setAttribute("data-power", id);
    icon(POWER_ICON[id], "astro-ui-power-icon", b);
    const label = h("span", "astro-ui-power-label", b);
    // Fullt navn fra 480 px; kort mobil-etikett under 480 px (ren CSS-veksling).
    // Det fulle navnet står alltid i title/aria-label på knappen.
    h("span", "astro-ui-power-label-full", label, GOD_POWER_LABEL_NB[id]);
    const short = h("span", "astro-ui-power-label-short", label, GOD_POWER_SHORT_LABEL_NB[id]);
    short.setAttribute("aria-hidden", "true");
    const cost = h("span", "astro-ui-power-cost", b);
    b.addEventListener("click", () => {
      if (audio) audio.playPower(id);
      state = mergeHudState(state, { activePower: id });
      render();
      callbacks.onSelectPower?.(id);
      callbacks.onPowerSelect?.(id);
    });
    powerEls.set(id, { b, cost });
  }
  // Piltaster flytter fokus mellom gudekreftene (WAI-ARIA toolbar-mønster).
  const onPowersKey = (e: Event): void => {
    const key = (e as KeyboardEvent).key;
    if (key !== "ArrowLeft" && key !== "ArrowRight" && key !== "Home" && key !== "End") return;
    const list = [...powerEls.values()].map((p) => p.b);
    const active = typeof document !== "undefined" ? (document.activeElement as HTMLElement | null) : null;
    const cur = Math.max(0, list.findIndex((b) => b === active));
    const next = key === "Home" ? 0 : key === "End" ? list.length - 1 : (cur + (key === "ArrowRight" ? 1 : -1) + list.length) % list.length;
    list[next]?.focus?.();
    e.preventDefault?.();
  };
  powers.addEventListener("keydown", onPowersKey);

  // ---------- Klode-bunnbar (kun i klode-modus) ----------
  const globeBar = h("section", "astro-ui-globe astro-ui-panel", root);
  globeBar.setAttribute("aria-label", "Jordkloden");
  globeBar.hidden = true;
  const site = h("div", "astro-ui-site", globeBar);
  site.setAttribute("role", "group");
  site.setAttribute("aria-label", "Valgt region");
  const siteEmpty = h("p", "astro-ui-site-empty", site, "Velg en region på kloden");
  const siteInfo = h("div", "astro-ui-site-info", site);
  const siteHead = h("div", "astro-ui-site-head", siteInfo);
  const siteName = h("span", "astro-ui-site-name", siteHead);
  const siteSep = h("span", "astro-ui-site-sep", siteHead, " · ");
  siteSep.setAttribute("aria-hidden", "true");
  const siteRegion = h("span", "astro-ui-site-region", siteHead);
  const siteDesc = h("p", "astro-ui-site-desc", siteInfo);
  const landBtn = btn("astro-ui-land-btn astro-ui-ctl", siteInfo);
  const landIcon = h("span", "astro-ui-icon astro-ui-land-icon", landBtn);
  landIcon.setAttribute("aria-hidden", "true");
  const landText = h("span", "astro-ui-land-text", landBtn);
  landBtn.addEventListener("click", () => {
    const s = state.selectedSite;
    if (!s || !s.unlocked) return;
    click();
    callbacks.onLandOnSite?.(s.id);
  });
  const seasonSeg = h("div", "astro-ui-season-seg", globeBar);
  seasonSeg.setAttribute("role", "group");
  seasonSeg.setAttribute("aria-label", "Årstid");
  const seasonSegBtns = new Map<HudSeason, HTMLButtonElement>();
  for (const sn of HUD_SEASONS) {
    const b = btn("astro-ui-season-opt astro-ui-ctl", seasonSeg);
    b.setAttribute("data-season", sn);
    icon(SEASON_ICON[sn], "astro-ui-season-opt-icon", b);
    h("span", "astro-ui-season-opt-text", b, HUD_SEASON_LABEL_NB[sn]);
    b.addEventListener("click", () => {
      click();
      state = mergeHudState(state, { season: sn });
      render();
      callbacks.onSelectSeason?.(sn);
    });
    seasonSegBtns.set(sn, b);
  }

  // ---------- «Hva er nytt»-modal ----------
  const newsOverlay = h("div", "astro-ui-news", root);
  newsOverlay.hidden = true;
  const newsCard = h("section", "astro-ui-news-card astro-ui-panel", newsOverlay);
  const newsTitleId = menu.id + "-nyheter";
  newsCard.setAttribute("role", "dialog");
  newsCard.setAttribute("aria-modal", "true");
  newsCard.setAttribute("aria-labelledby", newsTitleId);
  const newsHead = h("header", "astro-ui-news-head", newsCard);
  const newsHeadText = h("div", "astro-ui-news-head-text", newsHead);
  h("span", "astro-ui-news-version", newsHeadText, "v" + CURRENT_VERSION);
  const newsTitle = h("h2", "astro-ui-news-title", newsHeadText, "Hva er nytt i Astro v" + shortVersion());
  newsTitle.id = newsTitleId;
  const newsClose = btn("astro-ui-news-close astro-ui-ctl", newsHead);
  icon("close", "", newsClose);
  newsClose.setAttribute("aria-label", "Lukk «Hva er nytt»");
  newsClose.title = "Lukk";
  const newsBody = h("div", "astro-ui-news-body", newsCard);
  PATCH_NOTES.forEach((entry, i) => {
    const sec = h("section", "astro-ui-news-entry" + (i === 0 ? " is-latest" : ""), newsBody);
    sec.setAttribute("data-version", entry.version);
    const head = h("h3", "astro-ui-news-entry-head", sec);
    h("span", "astro-ui-news-entry-version", head, "v" + entry.version);
    h("span", "astro-ui-news-entry-title", head, entry.titleNb);
    if (entry.dateNb) h("span", "astro-ui-news-entry-date", head, entry.dateNb);
    const list = h("ul", "astro-ui-news-list", sec);
    for (const line of entry.highlightsNb) h("li", "", list, line);
  });
  const newsFoot = h("footer", "astro-ui-news-foot", newsCard);
  const newsPlay = btn("astro-ui-news-play astro-ui-ctl", newsFoot, "Spill videre");

  let newsOpen = false;
  let newsReturnFocus: HTMLElement | null = null;
  function openPatchNotes(): void {
    if (newsOpen || !mounted) return;
    newsOpen = true;
    newsReturnFocus = typeof document !== "undefined" ? (document.activeElement as HTMLElement | null) : null;
    newsOverlay.hidden = false;
    newsBody.scrollTop = 0;
    newsPlay.focus?.();
  }
  function closePatchNotes(): void {
    if (!newsOpen) return;
    newsOpen = false;
    newsOverlay.hidden = true;
    markVersionSeen(CURRENT_VERSION);
    newsReturnFocus?.focus?.();
    newsReturnFocus = null;
  }
  newsPlay.addEventListener("click", () => { click(); closePatchNotes(); });
  newsClose.addEventListener("click", () => { click(); closePatchNotes(); });
  newsOverlay.addEventListener("click", (e) => { if (e.target === newsOverlay) closePatchNotes(); });
  // Enkel fokusfelle: Tab veksler mellom lukk-knappen og «Spill videre».
  newsOverlay.addEventListener("keydown", (e) => {
    const ke = e as KeyboardEvent;
    if (ke.key !== "Tab") return;
    const active = typeof document !== "undefined" ? document.activeElement : null;
    const [first, last] = [newsClose, newsPlay];
    if (ke.shiftKey && active === first) { last.focus?.(); e.preventDefault?.(); }
    else if (!ke.shiftKey && active === last) { first.focus?.(); e.preventDefault?.(); }
  });

  // ---------- Global lyttere ----------
  const onDocPointerDown = (e: Event): void => {
    if (!menuOpen) return;
    const t = e.target as Node | null;
    if (t && (menu.contains(t) || menuBtn.contains(t))) return;
    setMenuOpen(false);
  };
  const onKeyDown = (e: Event): void => {
    if ((e as KeyboardEvent).key !== "Escape") return;
    if (newsOpen) {
      closePatchNotes();
    } else if (menuOpen) {
      setMenuOpen(false);
      menuBtn.focus?.();
    } else if (chronicleOpen) {
      setChronicleOpen(false);
      chronBar.focus?.();
    }
  };
  document.addEventListener("pointerdown", onDocPointerDown, true);
  document.addEventListener("keydown", onKeyDown);

  // ---------- Rendering ----------
  function syncSlider(force: boolean): void {
    const hours = state.timeOfDayHours;
    const label = formatTimeOfDay(hours);
    setText(timeValue, textCache, label);
    if (sliderDragging && !force) return;
    const v = String(Math.min(24, Math.max(0, Number.isFinite(hours) ? hours : 0)));
    if (slider.value !== v) slider.value = v;
    slider.setAttribute("aria-valuetext", label);
  }

  function renderChronicleList(): void {
    const sig = chronicleSignature(visibleChronicle);
    if (sig === renderedListSig) return;
    renderedListSig = sig;
    const items: HTMLElement[] = [];
    if (visibleChronicle.length === 0) {
      items.push(h("li", "astro-ui-chronicle-empty", null, "Ingen hendelser ennå."));
    }
    for (const entry of visibleChronicle) {
      const li = h("li", "astro-ui-chronicle-item");
      li.setAttribute("data-kind", entry.kind ?? "info");
      h("time", "astro-ui-chronicle-date", li, formatHudDate(entry.year, entry.day));
      h("span", "astro-ui-chronicle-text", li, entry.text);
      items.push(li);
    }
    chronList.replaceChildren(...items);
  }

  let renderedSeason = "";
  let renderedView = "";
  let renderedLandIcon = "";

  function renderGlobeAndSeason(): void {
    const s = state;
    const view: HudViewMode = s.viewMode === "globe" ? "globe" : "surface";
    const season: HudSeason = isHudSeason(s.season) ? s.season : "summer";
    const label = s.seasonLabel && s.seasonLabel.trim() ? s.seasonLabel : seasonLabelNb(season);
    const isGlobe = view === "globe";

    root.setAttribute("data-view-mode", view);
    root.setAttribute("data-season", season);
    // Overflatens ressurser, krønike og gudekraft-dokk skjules helt i klode-modus.
    resRow.hidden = isGlobe;
    bottom.hidden = isGlobe;
    chronicle.hidden = isGlobe;
    powers.hidden = isGlobe;
    globeBar.hidden = !isGlobe;

    // Årstid-pille
    seasonBtn.setAttribute("data-season", season);
    setText(seasonText, textCache, label);
    const seasonAria = "Årstid: " + label + ". Trykk for å bytte årstid";
    if (seasonBtn.getAttribute("aria-label") !== seasonAria) {
      seasonBtn.setAttribute("aria-label", seasonAria);
      seasonBtn.title = seasonAria;
    }
    if (renderedSeason !== season) {
      renderedSeason = season;
      seasonIcon.innerHTML = astroIconSvg(SEASON_ICON[season]);
    }

    // Klode ↔ Overflate
    viewBtn.setAttribute("data-view", view);
    const viewLabel = isGlobe ? "Overflate" : "Klode";
    setText(viewText, textCache, viewLabel);
    const viewAria = isGlobe ? "Overflate: tilbake til landskapet" : "Klode: vis hele jordkloden";
    if (viewBtn.getAttribute("aria-label") !== viewAria) {
      viewBtn.setAttribute("aria-label", viewAria);
      viewBtn.title = viewAria;
    }
    if (renderedView !== view) {
      renderedView = view;
      viewIcon.innerHTML = astroIconSvg(VIEW_MODE_ICON[view]);
    }

    // Klode-bunnbar: årstidsvelger + regionkort
    for (const [sn, b] of seasonSegBtns) setPressed(b, sn === season);
    const sel = s.selectedSite ?? null;
    siteEmpty.hidden = sel !== null;
    siteInfo.hidden = sel === null;
    if (sel) {
      setText(siteName, textCache, sel.nameNb);
      setText(siteRegion, textCache, sel.regionNb);
      setText(siteDesc, textCache, sel.descriptionNb);
      siteDesc.hidden = !sel.descriptionNb;
      const unlocked = sel.unlocked === true;
      site.setAttribute("data-unlocked", unlocked ? "true" : "false");
      landBtn.disabled = !unlocked;
      landBtn.setAttribute("aria-disabled", unlocked ? "false" : "true");
      landBtn.classList.toggle("is-locked", !unlocked);
      setText(landText, textCache, unlocked ? "Land i " + sel.nameNb : "Låst region · Kommer snart");
      const li = unlocked ? "island" : "lock";
      if (renderedLandIcon !== li) {
        renderedLandIcon = li;
        landIcon.innerHTML = astroIconSvg(li);
      }
    } else {
      site.setAttribute("data-unlocked", "false");
    }
  }

  function render(): void {
    if (!mounted) return;
    const s = state;
    renderGlobeAndSeason();
    setText(dateText, textCache, formatHudDate(s.year, s.day));
    setText(eraText, textCache, HUD_ERA_LABEL_NB[s.era] ?? "");
    if (renderedEra !== s.era) {
      renderedEra = s.era;
      eraBadge.setAttribute("data-era", s.era);
      const eraIconName = ERA_ICON[s.era];
      eraIcon.innerHTML = eraIconName ? astroIconSvg(eraIconName) : "";
    }

    for (const m of RESOURCE_META) {
      const r = resValueEls.get(m.key);
      if (!r) continue;
      const v = s.resources[m.key];
      const txt = formatCompact(v);
      if (textCache.get(r.value) !== txt) {
        setText(r.value, textCache, txt);
        const full = m.label + ": " + formatInteger(v);
        r.pill.setAttribute("aria-label", full);
        r.pill.title = full;
      }
    }

    for (const [sp, b] of speedBtns) setPressed(b, sp === s.speed);
    speedPill.setAttribute("data-current-speed", String(s.speed));

    const eraKey: HudEraId | "auto" = s.eraOverride ?? "auto";
    for (const [k, b] of eraBtns) setPressed(b, k === eraKey);

    newWorldBtn.disabled = s.newWorldBusy;
    newWorldBtn.setAttribute("aria-busy", s.newWorldBusy ? "true" : "false");
    newWorldBtn.classList.toggle("is-busy", s.newWorldBusy);
    setText(newWorldText, textCache, s.newWorldBusy ? "Genererer …" : "Ny verden");

    soundSwitch.setAttribute("aria-checked", s.muted ? "false" : "true");
    statsSwitch.setAttribute("aria-checked", s.showStats ? "true" : "false");

    const showBadge = s.showStats && s.stats !== null;
    statsBadge.hidden = !showBadge;
    if (showBadge && s.stats) {
      const st = s.stats;
      setText(fpsEl, textCache, st.fps !== undefined ? Math.round(st.fps) + " FPS" : "– FPS");
      setText(callsEl, textCache, st.drawCalls !== undefined ? "Tegnekall " + formatInteger(st.drawCalls) : "Tegnekall –");
      callsEl.classList.toggle("is-warn", st.drawCalls !== undefined && st.maxDrawCalls !== undefined && st.drawCalls >= st.maxDrawCalls);
    }

    if (menuOpen) syncSlider(false);

    for (const [id, p] of powerEls) {
      const cost = s.powerCosts[id] ?? 0;
      const afford = canAfford(s.resources.faith, cost);
      setPressed(p.b, id === s.activePower);
      p.b.classList.toggle("is-unaffordable", !afford);
      p.b.classList.toggle("is-free", !(cost > 0));
      setText(p.cost, textCache, formatFaithCost(cost));
      const title = GOD_POWER_LABEL_NB[id] + " – " + GOD_POWER_HINT_NB[id] + " (" + formatFaithCost(cost) + ")" + (afford ? "" : " · Ikke nok tro");
      if (p.b.title !== title) {
        p.b.title = title;
        p.b.setAttribute("aria-label", title);
      }
    }

    // Krønike
    const sig = chronicleSignature(s.chronicle);
    if (sig !== lastChronicleSig) {
      const hadEntries = lastChronicleSig !== "";
      lastChronicleSig = sig;
      visibleChronicle = normalizeChronicle(s.chronicle, CHRONICLE_MAX);
      const latest = visibleChronicle[0];
      setText(chronLatest, textCache, latest ? latest.text : "Ingen hendelser ennå");
      chronicle.setAttribute("data-latest-kind", latest?.kind ?? "info");
      if (latest && hadEntries && !chronicleOpen) {
        chronicle.classList.add("is-fresh");
        if (freshTimer !== undefined) clearTimeout(freshTimer);
        freshTimer = setTimeout(() => { chronicle.classList.remove("is-fresh"); freshTimer = undefined; }, freshMs);
      }
      if (chronicleOpen) renderChronicleList();
    }
  }

  render();
  if (!options.disableAutoPatchNotes && shouldShowPatchNotes()) openPatchNotes();

  return {
    element: root,
    update(patch) {
      if (!mounted) return;
      state = mergeHudState(state, patch);
      if (audio && patch.muted !== undefined) audio.setMuted(patch.muted);
      render();
    },
    getState: () => state,
    isMenuOpen: () => menuOpen,
    setMenuOpen: (open) => setMenuOpen(open, false),
    isChronicleOpen: () => chronicleOpen,
    setChronicleOpen: (open) => setChronicleOpen(open, false),
    openPatchNotes,
    closePatchNotes,
    isPatchNotesOpen: () => newsOpen,
    unmount() {
      if (!mounted) return;
      mounted = false;
      if (freshTimer !== undefined) clearTimeout(freshTimer);
      document.removeEventListener("pointerdown", onDocPointerDown, true);
      document.removeEventListener("keydown", onKeyDown);
      powers.removeEventListener("keydown", onPowersKey);
      root.remove();
    },
  };
}
