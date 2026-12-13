import { afterEach, describe, expect, it, vi } from "vitest";
import {
  CHRONICLE_MAX, DEFAULT_POWER_COSTS, GOD_POWER_IDS, GOD_POWER_LABEL_NB, canAfford, createAstroAudio, createDefaultHudState,
  eraLabel, formatCompact, formatFaithCost, formatHudDate, formatInteger, formatSpeed, formatTimeOfDay, mergeHudState,
  mountAstroHud, normalizeChronicle, normalizeSpeed, type ChronicleUiEntry, type GodPowerUiId,
  HUD_SEASONS, HUD_SEASON_LABEL_NB, SEASON_ICON, VIEW_MODE_ICON, nextSeason, seasonLabelNb, type HudSiteInfo,
} from "./index.js";
import { ASTRO_HUD_CSS, ASTRO_HUD_STYLE_ID } from "./styles.js";
import { ASTRO_ICON_NAMES, ERA_ICON, POWER_ICON, RESOURCE_ICON, SPEED_ICON, astroIconSvg } from "./index.js";

const NBSP = "\u00a0";

// ---------------------------------------------------------------------------
// Minimal fake DOM (Vitest runs with environment "node").
// ---------------------------------------------------------------------------
type Listener = (e: { type: string; target: unknown; key?: string }) => void;
class FakeClassList {
  private s = new Set<string>();
  constructor(private owner: FakeEl) {}
  add(...c: string[]): void { c.forEach((x) => this.s.add(x)); this.sync(); }
  remove(...c: string[]): void { c.forEach((x) => this.s.delete(x)); this.sync(); }
  contains(c: string): boolean { return this.s.has(c); }
  toggle(c: string, force?: boolean): boolean {
    const on = force ?? !this.s.has(c);
    if (on) this.s.add(c); else this.s.delete(c);
    this.sync();
    return on;
  }
  setFrom(v: string): void { this.s = new Set(v.split(/\s+/).filter(Boolean)); }
  private sync(): void { this.owner._className = [...this.s].join(" "); }
}
class FakeEl {
  children: FakeEl[] = [];
  parent: FakeEl | null = null;
  attrs = new Map<string, string>();
  listeners = new Map<string, Listener[]>();
  _className = "";
  classList = new FakeClassList(this);
  _text = "";
  id = "";
  title = "";
  hidden = false;
  disabled = false;
  type = "";
  value = "";
  min = "";
  max = "";
  step = "";
  constructor(public tagName: string) {}
  get className(): string { return this._className; }
  set className(v: string) { this._className = v; this.classList.setFrom(v); }
  get textContent(): string { return this._text + this.children.map((c) => c.textContent).join(""); }
  set textContent(v: string) { this.children = []; this._text = v; }
  appendChild(c: FakeEl): FakeEl { c.parent = this; this.children.push(c); return c; }
  replaceChildren(...cs: FakeEl[]): void { this.children = []; this._text = ""; cs.forEach((c) => this.appendChild(c)); }
  remove(): void { if (this.parent) this.parent.children = this.parent.children.filter((c) => c !== this); this.parent = null; }
  contains(n: unknown): boolean { return n === this || this.children.some((c) => c.contains(n)); }
  setAttribute(k: string, v: string): void { this.attrs.set(k, v); }
  getAttribute(k: string): string | null { return this.attrs.get(k) ?? null; }
  removeAttribute(k: string): void { this.attrs.delete(k); }
  addEventListener(t: string, fn: Listener): void { this.listeners.set(t, [...(this.listeners.get(t) ?? []), fn]); }
  removeEventListener(t: string, fn: Listener): void { this.listeners.set(t, (this.listeners.get(t) ?? []).filter((f) => f !== fn)); }
  dispatch(type: string, extra: { key?: string } = {}): void { for (const fn of this.listeners.get(type) ?? []) fn({ type, target: this, ...extra }); }
  click(): void { this.dispatch("click"); }
  all(): FakeEl[] { return [this, ...this.children.flatMap((c) => c.all())]; }
  find(pred: (e: FakeEl) => boolean): FakeEl | undefined { return this.all().find(pred); }
  byClass(c: string): FakeEl[] { return this.all().filter((e) => e.classList.contains(c)); }
}
class FakeDoc extends FakeEl {
  head = new FakeEl("head");
  body = new FakeEl("body");
  constructor() { super("#document"); this.appendChild(this.head); this.appendChild(this.body); }
  createElement(tag: string): FakeEl { return new FakeEl(tag); }
  getElementById(id: string): FakeEl | null { return this.find((e) => e.id === id) ?? null; }
}

function setupDom(): { doc: FakeDoc; container: FakeEl } {
  const doc = new FakeDoc();
  (globalThis as unknown as { document: unknown }).document = doc;
  const container = doc.createElement("div");
  doc.body.appendChild(container);
  return { doc, container };
}

afterEach(() => {
  delete (globalThis as unknown as { document?: unknown }).document;
  vi.useRealTimers();
});

const mount = (container: FakeEl, cb = {}, opts = {}) => mountAstroHud(container as unknown as HTMLElement, cb, opts);
const attr = (c: FakeEl, name: string, v: string) => c.find((e) => e.getAttribute(name) === v);

// ---------------------------------------------------------------------------
describe("formatering (nb-NO)", () => {
  it("formaterer dato som «År X · Dag Y»", () => {
    expect(formatHudDate(12, 3)).toBe("År 12 · Dag 3");
    expect(formatHudDate(NaN, 7.9)).toBe("År 0 · Dag 7");
  });
  it("grupperer tall og komprimerer store ressurser", () => {
    expect(formatInteger(1234567)).toBe("1" + NBSP + "234" + NBSP + "567");
    expect(formatInteger(-42)).toBe("−42");
    expect(formatCompact(999)).toBe("999");
    expect(formatCompact(9999)).toBe("9" + NBSP + "999");
    expect(formatCompact(12_345)).toBe("12,3k");
    expect(formatCompact(20_000)).toBe("20k");
    expect(formatCompact(2_400_000)).toBe("2,4" + NBSP + "mill.");
    expect(formatCompact(3_000_000_000)).toBe("3" + NBSP + "mrd.");
    expect(formatCompact(Infinity)).toBe("–");
  });
  it("formaterer tid på døgnet", () => {
    expect(formatTimeOfDay(12)).toBe("12:00");
    expect(formatTimeOfDay(13.5)).toBe("13:30");
    expect(formatTimeOfDay(24)).toBe("00:00");
    expect(formatTimeOfDay(-1)).toBe("23:00");
    expect(formatTimeOfDay(23.999)).toBe("00:00");
  });
  it("har norske epokenavn, krefter, kostnader og hastigheter", () => {
    expect(eraLabel("stone")).toBe("Steinalder");
    expect(eraLabel("medieval")).toBe("Middelalder");
    expect(eraLabel("modern")).toBe("Moderne");
    expect(eraLabel(null)).toBe("Automatisk");
    expect(GOD_POWER_IDS).toEqual(["pointer", "spawn_humans", "bless", "rain", "raise_land", "lower_land"]);
    expect(GOD_POWER_LABEL_NB.raise_land).toBe("Hev land");
    expect(formatFaithCost(0)).toBe("Gratis");
    expect(formatFaithCost(15)).toBe("15 tro");
    expect(formatSpeed(0)).toBe("Pause");
    expect(formatSpeed(4)).toBe("4×");
    expect(normalizeSpeed(0)).toBe(0);
    expect(normalizeSpeed(1)).toBe(1);
    expect(normalizeSpeed(2.2)).toBe(2);
    expect(normalizeSpeed(8)).toBe(4);
    expect(canAfford(4, 5)).toBe(false);
    expect(canAfford(0, 0)).toBe(true);
  });
});

describe("HUD-tilstand", () => {
  it("slår sammen ressurser og kostnader per nøkkel", () => {
    const s = mergeHudState(createDefaultHudState(), { year: 5, resources: { faith: 30 }, powerCosts: { rain: 7 } });
    expect(s.year).toBe(5);
    expect(s.resources).toEqual({ population: 0, food: 0, wood: 0, stone: 0, faith: 30 });
    expect(s.powerCosts.rain).toBe(7);
    expect(s.powerCosts.bless).toBe(DEFAULT_POWER_COSTS.bless);
  });
  it("begrenser krøniken til 40, nyeste først", () => {
    const entries: ChronicleUiEntry[] = Array.from({ length: 55 }, (_, i) => ({ id: i, year: 1 + Math.floor(i / 10), day: (i % 10) + 1, text: "Hendelse " + i }));
    const out = normalizeChronicle(entries);
    expect(out).toHaveLength(CHRONICLE_MAX);
    expect(out[0]?.text).toBe("Hendelse 54");
    expect(out[39]?.text).toBe("Hendelse 15");
    const tie = normalizeChronicle([{ year: 2, day: 1, text: "a" }, { year: 2, day: 1, text: "b" }]);
    expect(tie.map((e) => e.text)).toEqual(["b", "a"]);
  });
});

describe("mountAstroHud", () => {
  it("injiserer CSS én gang og respekterer safe-area og touch-mål", () => {
    const { doc, container } = setupDom();
    const a = mount(container);
    const b = mount(container);
    expect(doc.head.children.filter((c) => c.id === ASTRO_HUD_STYLE_ID)).toHaveLength(1);
    for (const side of ["top", "right", "bottom", "left"]) expect(ASTRO_HUD_CSS).toContain("env(safe-area-inset-" + side);
    expect(ASTRO_HUD_CSS).toContain("min-width: 44px");
    expect(ASTRO_HUD_CSS).toContain("min-height: 44px");
    expect(ASTRO_HUD_CSS).toContain("touch-action: manipulation");
    expect(ASTRO_HUD_CSS).toContain("pointer-events: none !important");
    a.unmount();
    b.unmount();
    expect(container.children).toHaveLength(0);
  });

  it("viser dato, epoke, ressurser og krefter på norsk", () => {
    const { container } = setupDom();
    const hud = mount(container, {}, { initialState: { year: 3, day: 14, era: "medieval", resources: { population: 1234, faith: 12 } } });
    const root = hud.element as unknown as FakeEl;
    expect(root.byClass("astro-ui-date-text")[0]?.textContent).toBe("År 3 · Dag 14");
    expect(root.byClass("astro-ui-era")[0]?.textContent).toBe("Middelalder");
    const pop = attr(root, "data-resource", "population");
    expect(pop?.getAttribute("aria-label")).toBe("Befolkning: 1" + NBSP + "234");
    const bless = attr(root, "data-power", "bless");
    expect(bless?.textContent).toContain("Velsignelse");
    expect(bless?.textContent).toContain("15 tro");
    expect(bless?.classList.contains("is-unaffordable")).toBe(true);
    expect(attr(root, "data-power", "pointer")?.textContent).toContain("Gratis");
    expect(attr(root, "data-power", "pointer")?.getAttribute("aria-pressed")).toBe("true");
    hud.unmount();
  });

  it("kaller callbacks for hastighet, krefter, meny og epoke", () => {
    const { container } = setupDom();
    const calls: string[] = [];
    const hud = mount(container, {
      onSpeedChange: (s: number) => calls.push("speed:" + s),
      onPowerSelect: (p: GodPowerUiId) => calls.push("power:" + p),
      onEraOverride: (e: string | null) => calls.push("era:" + e),
      onNewWorld: () => calls.push("new"),
      onFocusVillage: () => calls.push("focus"),
      onMuteChange: (m: boolean) => calls.push("mute:" + m),
      onStatsToggle: (s: boolean) => calls.push("stats:" + s),
      onTimeOfDayChange: (h: number) => calls.push("time:" + h),
      onMenuToggle: (o: boolean) => calls.push("menu:" + o),
    });
    const root = hud.element as unknown as FakeEl;
    attr(root, "data-speed", "4")?.click();
    expect(hud.getState().speed).toBe(4);
    expect(attr(root, "data-speed", "4")?.classList.contains("is-active")).toBe(true);
    attr(root, "data-power", "rain")?.click();
    expect(hud.getState().activePower).toBe("rain");

    const menuBtn = root.byClass("astro-ui-menu-btn")[0];
    menuBtn?.click();
    expect(hud.isMenuOpen()).toBe(true);
    attr(root, "data-era", "modern")?.click();
    attr(root, "data-era", "auto")?.click();
    root.find((e) => e.tagName === "button" && e.textContent === "Ny verden")?.click();
    root.find((e) => e.tagName === "button" && e.textContent === "Fokuser landsby")?.click();
    const switches = root.byClass("astro-ui-switch");
    switches[0]?.click();
    expect(switches[0]?.getAttribute("aria-checked")).toBe("false");
    switches[1]?.click();
    const slider = root.byClass("astro-ui-slider")[0] as FakeEl;
    slider.value = "18.5";
    slider.dispatch("input");
    expect(root.byClass("astro-ui-time-value")[0]?.textContent).toBe("18:30");

    // Oppdatering per frame skal ikke lukke menyen.
    for (let i = 0; i < 5; i++) hud.update({ day: i, timeOfDayHours: 6 });
    expect(hud.isMenuOpen()).toBe(true);
    // Escape lukker.
    (globalThis as unknown as { document: FakeDoc }).document.dispatch("keydown", { key: "Escape" });
    expect(hud.isMenuOpen()).toBe(false);

    expect(calls).toEqual([
      "speed:4", "power:rain", "menu:true", "era:modern", "era:null", "new", "focus",
      "mute:true", "stats:true", "time:18.5", "menu:false",
    ]);
    hud.unmount();
  });

  it("lukker menyen ved trykk utenfor, men ikke ved trykk inni", () => {
    const { doc, container } = setupDom();
    const hud = mount(container);
    hud.setMenuOpen(true);
    const root = hud.element as unknown as FakeEl;
    const slider = root.byClass("astro-ui-slider")[0] as FakeEl;
    for (const fn of doc.listeners.get("pointerdown") ?? []) fn({ type: "pointerdown", target: slider });
    expect(hud.isMenuOpen()).toBe(true);
    for (const fn of doc.listeners.get("pointerdown") ?? []) fn({ type: "pointerdown", target: doc.body });
    expect(hud.isMenuOpen()).toBe(false);
    hud.unmount();
    expect(doc.listeners.get("pointerdown") ?? []).toHaveLength(0);
  });

  it("sammenleggbar krønike: siste linje, maks 40 i listen, markerer nye hendelser", () => {
    vi.useFakeTimers();
    const { container } = setupDom();
    const hud = mount(container, {}, { freshMs: 1000 });
    const root = hud.element as unknown as FakeEl;
    const latest = root.byClass("astro-ui-chronicle-latest")[0];
    expect(latest?.textContent).toBe("Ingen hendelser ennå");
    const chron = root.byClass("astro-ui-chronicle")[0] as FakeEl;
    const list = root.byClass("astro-ui-chronicle-list")[0] as FakeEl;

    const entries = Array.from({ length: 50 }, (_, i) => ({ id: i, year: 1, day: i + 1, text: "Hendelse " + i }));
    hud.update({ chronicle: entries.slice(0, 1) });
    hud.update({ chronicle: entries });
    expect(latest?.textContent).toBe("Hendelse 49");
    expect(chron.classList.contains("is-fresh")).toBe(true);
    vi.advanceTimersByTime(1100);
    expect(chron.classList.contains("is-fresh")).toBe(false);
    expect(list.hidden).toBe(true);

    root.byClass("astro-ui-chronicle-bar")[0]?.click();
    expect(hud.isChronicleOpen()).toBe(true);
    expect(list.hidden).toBe(false);
    expect(list.children).toHaveLength(40);
    expect(list.children[0]?.textContent).toBe("År 1 · Dag 50Hendelse 49");
    hud.setChronicleOpen(false);
    expect(list.hidden).toBe(true);
    hud.unmount();
  });

  it("viser FPS/tegnekall bare når slått på og data finnes", () => {
    const { container } = setupDom();
    const hud = mount(container);
    const root = hud.element as unknown as FakeEl;
    const badge = root.byClass("astro-ui-stats")[0] as FakeEl;
    hud.update({ stats: { fps: 59.6, drawCalls: 120, maxDrawCalls: 100 } });
    expect(badge.hidden).toBe(true);
    hud.update({ showStats: true });
    expect(badge.hidden).toBe(false);
    expect(badge.textContent).toBe("60 FPS · Tegnekall 120");
    expect(badge.byClass("is-warn")).toHaveLength(1);
    hud.update({ newWorldBusy: true });
    const nw = root.find((e) => e.tagName === "button" && e.textContent === "Genererer …");
    expect(nw?.disabled).toBe(true);
    hud.unmount();
  });
});

// ---------------------------------------------------------------------------
describe("SVG-ikoner og designsystem", () => {
  const EMOJI = /[\p{Extended_Pictographic}\u2600-\u27BF\u2190-\u21FF\u25A0-\u25FF\u2630\u275A]/u;
  const html = (e: FakeEl | undefined): string => (e as unknown as { innerHTML?: string } | undefined)?.innerHTML ?? "";

  it("har enhetlige, dekorative strekikoner for alle ressurser, epoker, hastigheter og krefter", () => {
    const required = [
      ...Object.values(RESOURCE_ICON), ...Object.values(ERA_ICON), ...Object.values(POWER_ICON), ...Object.values(SPEED_ICON),
      "chronicle", "sound_on", "sound_off", "menu", "close", "chevron_up",
    ];
    for (const name of required) expect(ASTRO_ICON_NAMES).toContain(name);
    for (const name of ASTRO_ICON_NAMES) {
      const svg = astroIconSvg(name);
      expect(svg.startsWith("<svg")).toBe(true);
      expect(svg).toContain('viewBox="0 0 24 24"');
      expect(svg).toContain('fill="none"');
      expect(svg).toContain('stroke="currentColor"');
      expect(svg).toContain('stroke-width="1.7"');
      expect(svg).toContain('stroke-linecap="round"');
      expect(svg).toContain('stroke-linejoin="round"');
      expect(svg).toContain('aria-hidden="true"');
      expect(svg.endsWith("</svg>")).toBe(true);
    }
    expect(astroIconSvg("bless", { size: 20, className: "x" })).toContain('width="20"');
  });

  it("HUD-en bruker SVG i stedet for emoji/Unicode-symboler", () => {
    const { container } = setupDom();
    const hud = mount(container, {}, { initialState: { era: "modern" } });
    const root = hud.element as unknown as FakeEl;
    expect(EMOJI.test(root.textContent)).toBe(false);
    for (const id of GOD_POWER_IDS) {
      const iconEl = attr(root, "data-power", id)?.byClass("astro-ui-power-icon")[0];
      expect(html(iconEl)).toContain('data-icon="' + POWER_ICON[id] + '"');
    }
    expect(html(root.byClass("astro-ui-era-icon")[0])).toContain('data-icon="era_modern"');
    hud.update({ era: "stone" });
    expect(html(root.byClass("astro-ui-era-icon")[0])).toContain('data-icon="era_stone"');
    expect(html(attr(root, "data-speed", "0")?.byClass("astro-ui-speed-icon")[0])).toContain('data-icon="pause"');
    expect(attr(root, "data-speed", "0")?.getAttribute("aria-label")).toBe("Pause");
    expect(attr(root, "data-speed", "2")?.textContent).toBe("2×");
    expect(html(root.byClass("astro-ui-chronicle-chevron")[0])).toContain("<svg");
    hud.unmount();
  });

  it("stilarket har glass-fallback, tabulære tall, fokus, redusert bevegelse og høy kontrast", () => {
    expect(ASTRO_HUD_CSS).toContain("backdrop-filter: var(--aui-blur)");
    expect(ASTRO_HUD_CSS).toContain("blur(18px) saturate(150%)");
    expect(ASTRO_HUD_CSS).toContain("@supports not");
    expect(ASTRO_HUD_CSS).toContain("font-variant-numeric: tabular-nums");
    expect(ASTRO_HUD_CSS).toContain(":focus-visible");
    expect(ASTRO_HUD_CSS).toContain("prefers-reduced-motion: reduce");
    expect(ASTRO_HUD_CSS).toContain("prefers-contrast: more");
    expect(ASTRO_HUD_CSS).toContain("cubic-bezier(0.22, 1, 0.36, 1)");
    expect(ASTRO_HUD_CSS).toContain("#e5b567");
  });

  it("menyen kan lukkes med egen knapp og krøniken med Escape", () => {
    const { container } = setupDom();
    const hud = mount(container);
    const root = hud.element as unknown as FakeEl;
    hud.setMenuOpen(true);
    root.byClass("astro-ui-menu-close")[0]?.click();
    expect(hud.isMenuOpen()).toBe(false);
    hud.setChronicleOpen(true);
    (globalThis as unknown as { document: FakeDoc }).document.dispatch("keydown", { key: "Escape" });
    expect(hud.isChronicleOpen()).toBe(false);
    hud.unmount();
  });
});

// ---------------------------------------------------------------------------
describe("layout-fikser før publisering", () => {
  it("gudekreftene har kort mobil-etikett og fullt navn, og fullt navn i title/aria-label", () => {
    const { container } = setupDom();
    const hud = mount(container);
    const root = hud.element as unknown as FakeEl;
    const shorts: Record<string, string> = { pointer: "Peiker", spawn_humans: "Folk", bless: "Velsign", rain: "Regn", raise_land: "Hev", lower_land: "Senk" };
    for (const id of GOD_POWER_IDS) {
      const b = attr(root, "data-power", id) as FakeEl;
      expect(b.byClass("astro-ui-power-label-full")[0]?.textContent).toBe(GOD_POWER_LABEL_NB[id]);
      const short = b.byClass("astro-ui-power-label-short")[0];
      expect(short?.textContent).toBe(shorts[id]);
      expect(short?.getAttribute("aria-hidden")).toBe("true");
      expect(b.getAttribute("aria-label")).toContain(GOD_POWER_LABEL_NB[id]);
      expect(b.title).toContain(GOD_POWER_LABEL_NB[id]);
    }
    hud.unmount();
  });

  it("CSS: ingen orddeling i kraftetiketter, korte etiketter < 480 px, to topprader < 1280 px, bunnfast dokk", () => {
    const labelRule = ASTRO_HUD_CSS.slice(ASTRO_HUD_CSS.indexOf(".astro-ui-power-label {"));
    expect(labelRule.slice(0, labelRule.indexOf("}"))).toContain("white-space: nowrap");
    expect(ASTRO_HUD_CSS).not.toContain("overflow-wrap: anywhere");
    expect(ASTRO_HUD_CSS).not.toContain("hyphens: auto");
    expect(ASTRO_HUD_CSS).toContain("@media (max-width: 479px)");
    expect(ASTRO_HUD_CSS).toMatch(/@media \(max-width: 479px\) \{\s*\.astro-ui-power-label-full \{ display: none; \}/);
    expect(ASTRO_HUD_CSS).toContain("@media (max-width: 1279px)");
    expect(ASTRO_HUD_CSS).toContain('grid-template-areas: "date tools right" "res res res"');
    expect(ASTRO_HUD_CSS).toContain('grid-template-areas: "date res tools right"');
    // Desktop: krønikelisten er et absolutt lag over linjen, dokken forankret nederst.
    const desktop = ASTRO_HUD_CSS.slice(ASTRO_HUD_CSS.indexOf("@media (min-width: 1100px)"));
    expect(desktop).toContain("position: absolute");
    expect(desktop).toContain("bottom: calc(100% + 1px)");
    expect(desktop).toContain(".astro-ui-powers { align-self: end; }");
  });
});

// ---------------------------------------------------------------------------
describe("årstider og klode ↔ overflate", () => {
  const html = (e: FakeEl | undefined): string => (e as unknown as { innerHTML?: string } | undefined)?.innerHTML ?? "";
  const nordfjord: HudSiteInfo = { id: "nordfjord", nameNb: "Nordfjord", regionNb: "Norge", descriptionNb: "Dype fjorder, bratte fjell og små gårder ved vannkanten.", unlocked: true };
  const alpene: HudSiteInfo = { id: "alpene", nameNb: "Alpene", regionNb: "Sentral-Europa", descriptionNb: "Høye topper og brede daler.", unlocked: false };
  const SEASON_COLOURS = { spring: "#7cd493", summer: "#f0be67", autumn: "#e68a52", winter: "#8fd0f8" };

  it("har trygge standardverdier og norske årstidsnavn", () => {
    const d = createDefaultHudState();
    expect(d.viewMode).toBe("surface");
    expect(d.season).toBe("summer");
    expect(d.seasonLabel).toBe("Sommer");
    expect(d.selectedSite).toBeNull();
    expect(HUD_SEASONS).toEqual(["spring", "summer", "autumn", "winter"]);
    expect(HUD_SEASONS.map((s) => HUD_SEASON_LABEL_NB[s])).toEqual(["Vår", "Sommer", "Høst", "Vinter"]);
    expect(seasonLabelNb("autumn")).toBe("Høst");
    expect(seasonLabelNb(undefined)).toBe("Sommer");
    expect(nextSeason("winter")).toBe("spring");
    expect(nextSeason("spring")).toBe("summer");
    // Utledet navn når kun `season` oppgis; eget navn vinner.
    expect(mergeHudState(d, { season: "winter" }).seasonLabel).toBe("Vinter");
    expect(mergeHudState(d, { season: "spring", seasonLabel: "Vårløsning" }).seasonLabel).toBe("Vårløsning");
    expect(mergeHudState(d, { year: 9 }).seasonLabel).toBe("Sommer");
  });

  it("HUD uten nye felter fungerer som før (overflate, Sommer, ingen klodebar)", () => {
    const { container } = setupDom();
    const hud = mount(container, {}, { initialState: { year: 2 } });
    const root = hud.element as unknown as FakeEl;
    expect(root.getAttribute("data-view-mode")).toBe("surface");
    expect(root.getAttribute("data-season")).toBe("summer");
    expect(root.byClass("astro-ui-season-text")[0]?.textContent).toBe("Sommer");
    expect(root.byClass("astro-ui-view-text")[0]?.textContent).toBe("Klode");
    expect(root.byClass("astro-ui-globe")[0]?.hidden).toBe(true);
    expect(root.byClass("astro-ui-res")[0]?.hidden).toBe(false);
    expect(root.byClass("astro-ui-powers")[0]?.hidden).toBe(false);
    expect(hud.getState().viewMode).toBe("surface");
    hud.unmount();
  });

  it("har seks nye skarpe strekikoner i samme stil", () => {
    const names = ["globe", "island", "seasonSpring", "seasonSummer", "seasonAutumn", "seasonWinter"] as const;
    for (const n of names) {
      expect(ASTRO_ICON_NAMES).toContain(n);
      const svg = astroIconSvg(n);
      expect(svg).toContain('data-icon="' + n + '"');
      expect(svg).toContain('stroke="currentColor"');
      expect(svg).toContain('stroke-width="1.7"');
      expect(svg).toContain('aria-hidden="true"');
      expect(svg).toContain("<path");
      expect(svg).not.toContain("NaN");
      expect(svg).not.toContain("undefined");
    }
    expect(ASTRO_ICON_NAMES).toContain("lock");
    expect(SEASON_ICON).toEqual({ spring: "seasonSpring", summer: "seasonSummer", autumn: "seasonAutumn", winter: "seasonWinter" });
    expect(VIEW_MODE_ICON).toEqual({ surface: "globe", globe: "island" });
    // Snøfnugget har seks armer med grener.
    expect(astroIconSvg("seasonWinter").split("<path").length - 1).toBe(12);
  });

  it("årstid-pillen viser ikon, navn og farge per årstid, og kaller onCycleSeason", () => {
    const { container } = setupDom();
    const calls: string[] = [];
    const hud = mount(container, { onCycleSeason: () => calls.push("cycle") });
    const root = hud.element as unknown as FakeEl;
    const pill = root.byClass("astro-ui-season-btn")[0] as FakeEl;
    expect(pill.getAttribute("aria-label")).toBe("Årstid: Sommer. Trykk for å bytte årstid");
    expect(pill.getAttribute("data-season")).toBe("summer");
    expect(html(root.byClass("astro-ui-season-icon")[0])).toContain('data-icon="seasonSummer"');
    for (const [season, label] of [["spring", "Vår"], ["autumn", "Høst"], ["winter", "Vinter"]] as const) {
      hud.update({ season });
      expect(pill.getAttribute("data-season")).toBe(season);
      expect(pill.textContent).toBe(label);
      expect(pill.getAttribute("aria-label")).toBe("Årstid: " + label + ". Trykk for å bytte årstid");
      expect(html(root.byClass("astro-ui-season-icon")[0])).toContain('data-icon="' + SEASON_ICON[season] + '"');
      expect(ASTRO_HUD_CSS).toContain('[data-season="' + season + '"] { --season: ' + SEASON_COLOURS[season] + "; }");
    }
    hud.update({ season: "summer", seasonLabel: "Sommer" });
    pill.click();
    expect(calls).toEqual(["cycle"]);
    // Trygt uten callback.
    const hud2 = mount(container);
    ((hud2.element as unknown as FakeEl).byClass("astro-ui-season-btn")[0] as FakeEl).click();
    hud.unmount();
    hud2.unmount();
  });

  it("Klode/Overflate-knappen bytter tekst, ikon og kaller onToggleViewMode", () => {
    const { container } = setupDom();
    const modes: string[] = [];
    const hud = mount(container, { onToggleViewMode: (m: string) => modes.push(m) });
    const root = hud.element as unknown as FakeEl;
    const b = root.byClass("astro-ui-view-btn")[0] as FakeEl;
    expect(b.textContent).toBe("Klode");
    expect(html(root.byClass("astro-ui-view-icon")[0])).toContain('data-icon="globe"');
    b.click();
    expect(modes).toEqual(["globe"]);
    expect(hud.getState().viewMode).toBe("globe");
    expect(b.textContent).toBe("Overflate");
    expect(b.getAttribute("data-view")).toBe("globe");
    expect(html(root.byClass("astro-ui-view-icon")[0])).toContain('data-icon="island"');
    b.click();
    expect(modes).toEqual(["globe", "surface"]);
    expect(b.textContent).toBe("Klode");
    // Styrt utenfra via update().
    hud.update({ viewMode: "globe" });
    expect(b.textContent).toBe("Overflate");
    hud.unmount();
  });

  it("klode-modus skjuler ressurser, krønike og gudekraft-dokk og viser klodebaren", () => {
    const { container } = setupDom();
    const hud = mount(container, {}, { initialState: { viewMode: "globe", selectedSite: nordfjord } });
    const root = hud.element as unknown as FakeEl;
    expect(root.getAttribute("data-view-mode")).toBe("globe");
    expect(root.byClass("astro-ui-res")[0]?.hidden).toBe(true);
    expect(root.byClass("astro-ui-powers")[0]?.hidden).toBe(true);
    expect(root.byClass("astro-ui-chronicle")[0]?.hidden).toBe(true);
    expect(root.byClass("astro-ui-bottom")[0]?.hidden).toBe(true);
    expect(root.byClass("astro-ui-globe")[0]?.hidden).toBe(false);
    // Topplinjen er fortsatt synlig.
    expect(root.byClass("astro-ui-tools")[0]?.hidden).toBe(false);
    expect(root.byClass("astro-ui-season-btn")).toHaveLength(1);
    hud.update({ viewMode: "surface" });
    expect(root.byClass("astro-ui-res")[0]?.hidden).toBe(false);
    expect(root.byClass("astro-ui-powers")[0]?.hidden).toBe(false);
    expect(root.byClass("astro-ui-bottom")[0]?.hidden).toBe(false);
    expect(root.byClass("astro-ui-globe")[0]?.hidden).toBe(true);
    hud.unmount();
  });

  it("regionkortet viser navn, region, beskrivelse og «Land i Nordfjord» kaller onLandOnSite", () => {
    const { container } = setupDom();
    const landed: string[] = [];
    const hud = mount(container, { onLandOnSite: (id: string) => landed.push(id) }, { initialState: { viewMode: "globe", selectedSite: nordfjord } });
    const root = hud.element as unknown as FakeEl;
    expect(root.byClass("astro-ui-site-head")[0]?.textContent).toBe("Nordfjord · Norge");
    expect(root.byClass("astro-ui-site-desc")[0]?.textContent).toBe(nordfjord.descriptionNb);
    const land = root.byClass("astro-ui-land-btn")[0] as FakeEl;
    expect(land.textContent).toBe("Land i Nordfjord");
    expect(land.disabled).toBe(false);
    expect(land.getAttribute("aria-disabled")).toBe("false");
    expect(html(root.byClass("astro-ui-land-icon")[0])).toContain('data-icon="island"');
    land.click();
    expect(landed).toEqual(["nordfjord"]);
    expect(root.byClass("astro-ui-site-empty")[0]?.hidden).toBe(true);
    hud.unmount();
  });

  it("låst region viser låst-tilstand og kaller aldri onLandOnSite", () => {
    const { container } = setupDom();
    const landed: string[] = [];
    const hud = mount(container, { onLandOnSite: (id: string) => landed.push(id) }, { initialState: { viewMode: "globe", selectedSite: alpene } });
    const root = hud.element as unknown as FakeEl;
    const land = root.byClass("astro-ui-land-btn")[0] as FakeEl;
    expect(land.textContent).toBe("Låst region · Kommer snart");
    expect(land.disabled).toBe(true);
    expect(land.getAttribute("aria-disabled")).toBe("true");
    expect(land.classList.contains("is-locked")).toBe(true);
    expect(html(root.byClass("astro-ui-land-icon")[0])).toContain('data-icon="lock"');
    expect(root.byClass("astro-ui-site-head")[0]?.textContent).toBe("Alpene · Sentral-Europa");
    land.click();
    expect(landed).toEqual([]);
    hud.unmount();
  });

  it("uten valgt region vises en pen fallback, og regionen kan byttes", () => {
    const { container } = setupDom();
    const hud = mount(container, {}, { initialState: { viewMode: "globe" } });
    const root = hud.element as unknown as FakeEl;
    expect(root.byClass("astro-ui-site-empty")[0]?.textContent).toBe("Velg en region på kloden");
    expect(root.byClass("astro-ui-site-empty")[0]?.hidden).toBe(false);
    expect(root.byClass("astro-ui-site-info")[0]?.hidden).toBe(true);
    hud.update({ selectedSite: nordfjord });
    expect(root.byClass("astro-ui-site-empty")[0]?.hidden).toBe(true);
    expect(root.byClass("astro-ui-site-info")[0]?.hidden).toBe(false);
    hud.update({ selectedSite: null });
    expect(root.byClass("astro-ui-site-empty")[0]?.hidden).toBe(false);
    hud.unmount();
  });

  it("årstidsvelgeren har fire knapper (Vår, Sommer, Høst, Vinter) og kaller onSelectSeason", () => {
    const { container } = setupDom();
    const picked: string[] = [];
    const hud = mount(container, { onSelectSeason: (s: string) => picked.push(s) }, { initialState: { viewMode: "globe" } });
    const root = hud.element as unknown as FakeEl;
    const opts = root.byClass("astro-ui-season-opt");
    expect(opts.map((o) => o.textContent)).toEqual(["Vår", "Sommer", "Høst", "Vinter"]);
    expect(opts.map((o) => o.getAttribute("aria-pressed"))).toEqual(["false", "true", "false", "false"]);
    for (const season of ["spring", "summer", "autumn", "winter"] as const) {
      (attr(root, "data-season", season) === undefined ? undefined : opts.find((o) => o.getAttribute("data-season") === season))?.click();
      const pressed = opts.filter((o) => o.getAttribute("aria-pressed") === "true");
      expect(pressed).toHaveLength(1);
      expect(pressed[0]?.getAttribute("data-season")).toBe(season);
    }
    expect(picked).toEqual(["spring", "summer", "autumn", "winter"]);
    expect(root.byClass("astro-ui-season-btn")[0]?.textContent).toBe("Vinter");
    hud.unmount();
  });

  it("CSS: nowrap og ≥ 44 px på nye knapper, to rader < 1280 px, klodebar og tilgjengelighet", () => {
    // Alle regelblokker med nøyaktig denne selektoren (basis + overstyringer), samlet.
    const rule = (sel: string): string => {
      let out = "";
      for (let i = ASTRO_HUD_CSS.indexOf(sel + " {"); i >= 0; i = ASTRO_HUD_CSS.indexOf(sel + " {", i + 1)) out += ASTRO_HUD_CSS.slice(i, ASTRO_HUD_CSS.indexOf("}", i));
      return out;
    };
    for (const sel of [".astro-ui .astro-ui-season-btn, .astro-ui .astro-ui-view-btn", ".astro-ui .astro-ui-season-opt", ".astro-ui .astro-ui-land-btn"]) {
      expect(rule(sel)).toContain("white-space: nowrap");
      expect(rule(sel)).toMatch(/min-height: (44|46|48|54)px/);
    }
    expect(rule(".astro-ui .astro-ui-season-btn, .astro-ui .astro-ui-view-btn")).toContain("min-height: 44px");
    expect(ASTRO_HUD_CSS).toContain("grid-template-areas: \"date right\" \"tools tools\" \"res res\"");
    expect(ASTRO_HUD_CSS).toContain(".astro-ui-season-seg { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr));");
    expect(ASTRO_HUD_CSS).toContain("env(safe-area-inset-bottom");
    expect(ASTRO_HUD_CSS).toContain("aui-drawer-up");
    expect(ASTRO_HUD_CSS).toContain("prefers-contrast: more");
    expect(ASTRO_HUD_CSS).toContain("prefers-reduced-motion: reduce");
  });
});

// ---------------------------------------------------------------------------
describe("createAstroAudio", () => {
  it("er trygg no-op i Node uten AudioContext", async () => {
    expect(typeof (globalThis as { AudioContext?: unknown }).AudioContext).toBe("undefined");
    const a = createAstroAudio();
    expect(a.isAvailable()).toBe(false);
    expect(() => {
      a.playUiClick(); a.playBless(); a.playSpawnHumans(); a.playRain();
      a.playEarth("raise"); a.playEarth("lower"); a.playEraFanfare("modern"); a.playEraFanfare();
      for (const p of GOD_POWER_IDS) a.playPower(p);
    }).not.toThrow();
    await expect(a.unlock()).resolves.toBe(false);
    expect(a.isMuted()).toBe(false);
    a.setMuted(true);
    expect(a.isMuted()).toBe(true);
    a.setVolume(2);
    expect(a.getVolume()).toBe(1);
    a.dispose();
    a.dispose();
  });

  it("oppretter AudioContext lat og hopper over lyd når dempet", async () => {
    const created: string[] = [];
    const param = () => ({
      value: 0,
      setValueAtTime: vi.fn(), linearRampToValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn(),
      setTargetAtTime: vi.fn(), cancelScheduledValues: vi.fn(),
    });
    const node = (kind: string) => {
      created.push(kind);
      return {
        connect: vi.fn(), disconnect: vi.fn(), start: vi.fn(), stop: vi.fn(), onended: null,
        gain: param(), frequency: param(), detune: param(), Q: param(), threshold: param(), knee: param(), ratio: param(),
        type: "", buffer: null, loop: false,
      };
    };
    let contexts = 0;
    const fakeCtx = () => {
      contexts++;
      return {
        state: "running", currentTime: 0, sampleRate: 8000, destination: {},
        createGain: () => node("gain"), createOscillator: () => node("osc"), createBiquadFilter: () => node("filter"),
        createBufferSource: () => node("src"), createDynamicsCompressor: () => node("comp"),
        createBuffer: (_c: number, len: number) => ({ getChannelData: () => new Float32Array(len) }),
        resume: () => Promise.resolve(), close: vi.fn(() => Promise.resolve()),
      } as unknown as AudioContext;
    };
    const a = createAstroAudio({ createContext: fakeCtx, muted: true });
    expect(a.isAvailable()).toBe(true);
    expect(contexts).toBe(0);
    a.playBless();
    expect(contexts).toBe(0);
    a.setMuted(false);
    a.playEraFanfare("stone");
    expect(contexts).toBe(1);
    expect(created.filter((k) => k === "osc").length).toBeGreaterThanOrEqual(10);
    a.playRain();
    a.playPower("raise_land");
    a.playUiClick();
    expect(contexts).toBe(1);
    await expect(a.unlock()).resolves.toBe(true);
    a.dispose();
    a.playUiClick();
    expect(contexts).toBe(1);
  });

  it("HUD-en spiller lyd og synkroniserer demping", () => {
    const { container } = setupDom();
    const audio = createAstroAudio();
    const power = vi.spyOn(audio, "playPower");
    const hud = mount(container, {}, { audio });
    const root = hud.element as unknown as FakeEl;
    attr(root, "data-power", "bless")?.click();
    expect(power).toHaveBeenCalledWith("bless");
    hud.update({ muted: true });
    expect(audio.isMuted()).toBe(true);
    hud.unmount();
  });
});
