/**
 * Astro web bootstrap — fullscreen SurfaceView + compact Norwegian HUD.
 */
import * as THREE from "three";
import { FixedTimestepLoop } from "@astro/engine-core";
import { generateWorld } from "@astro/engine-world";
import {
  DESKTOP_RENDER_BUDGET, MOBILE_RENDER_BUDGET, SETTLEMENT_ERAS, SETTLEMENT_ERA_LABEL_NB, SurfaceView,
  type FrameContext, type SettlementEra, type ViewportSize,
} from "@astro/engine-render";
import { createSettlementBuildings } from "./buildings.js";

const randomSeed = (): number => (Math.random() * 0xffffffff) >>> 0;

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls: string, parent: HTMLElement, text = ""): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  e.className = cls;
  if (text) e.textContent = text;
  parent.appendChild(e);
  return e;
}

const fmtHours = (h: number): string => {
  const hh = Math.floor(h), mm = Math.floor((h - hh) * 60);
  return String(hh).padStart(2, "0") + ":" + String(mm).padStart(2, "0");
};

const fmtInt = (n: number): string => Math.round(n).toLocaleString("nb-NO");

function main(): void {
  const canvas = document.querySelector<HTMLCanvasElement>("#astro-canvas");
  const hudRoot = document.querySelector<HTMLElement>("#hud");
  const fallback = document.querySelector<HTMLElement>("#fallback");
  if (!canvas || !hudRoot) throw new Error("Astro: mangler #astro-canvas eller #hud");

  const isMobile = matchMedia("(pointer: coarse)").matches || Math.min(innerWidth, innerHeight) < 600;
  const budget = isMobile ? MOBILE_RENDER_BUDGET : DESKTOP_RENDER_BUDGET;
  const gl = canvas.getContext("webgl2", { antialias: !isMobile, alpha: false, powerPreference: "high-performance" });
  if (!gl) {
    canvas.style.display = "none";
    if (fallback) fallback.style.display = "grid";
    return;
  }
  const renderer = new THREE.WebGLRenderer({ canvas, context: gl, antialias: !isMobile });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const dprFor = (): number => Math.min(2, budget.dprRange[1], Math.max(budget.dprRange[0], devicePixelRatio || 1));
  const viewport = (): ViewportSize => ({ width: canvas.clientWidth || innerWidth, height: canvas.clientHeight || innerHeight, dpr: dprFor() });

  let seed = randomSeed();
  const view = new SurfaceView({ world: generateWorld({ seed }), budget, timeOfDayHours: 10, era: "medieval", buildings: createSettlementBuildings });
  view.mount(renderer, viewport());

  const resize = (): void => {
    const vp = viewport();
    renderer.setPixelRatio(vp.dpr);
    renderer.setSize(vp.width, vp.height, false);
    view.resize(vp);
  };
  addEventListener("resize", resize);
  addEventListener("orientationchange", resize);
  resize();

  // --- HUD (norsk bokmål) ---------------------------------------------------
  const panel = el("div", "astro-hud", hudRoot);
  const stats = el("div", "astro-hud-stats", panel);
  const fpsEl = el("span", "", stats);
  const callsEl = el("span", "", stats);
  const triEl = el("span", "", stats);
  const timeRow = el("label", "astro-hud-row", panel);
  const timeLabel = el("span", "astro-hud-time", timeRow, "Tid 10:00");
  const slider = el("input", "astro-hud-slider", timeRow);
  slider.type = "range"; slider.min = "0"; slider.max = "24"; slider.step = "0.1"; slider.value = "10";
  slider.setAttribute("aria-label", "Tid på døgnet");
  const row = el("div", "astro-hud-row", panel);
  const btn = el("button", "astro-hud-btn", row, "Ny verden (seed)");
  btn.type = "button";
  const seedEl = el("span", "astro-hud-seed", row, "Seed " + seed);

  // Epoke-velger (segmentert) + «Fokuser landsby».
  const eraRow = el("div", "astro-hud-seg", panel);
  eraRow.setAttribute("role", "group");
  eraRow.setAttribute("aria-label", "Epoke");
  const eraBtns = new Map<SettlementEra, HTMLButtonElement>();
  const markEra = (era: SettlementEra): void => {
    for (const [id, b] of eraBtns) {
      b.classList.toggle("active", id === era);
      b.setAttribute("aria-pressed", String(id === era));
    }
  };
  for (const era of SETTLEMENT_ERAS) {
    const b = el("button", "astro-hud-seg-btn", eraRow, SETTLEMENT_ERA_LABEL_NB[era]);
    b.type = "button";
    b.addEventListener("click", () => { view.setEra(era); markEra(era); });
    eraBtns.set(era, b);
  }
  markEra(view.getEra());
  const focusRow = el("div", "astro-hud-row", panel);
  const focusBtn = el("button", "astro-hud-btn", focusRow, "Fokuser landsby");
  focusBtn.type = "button";
  focusBtn.title = "Klikk igjen for nærbilde";
  let closeUp = false;
  focusBtn.addEventListener("click", () => {
    view.focusSettlement(closeUp);
    closeUp = !closeUp;
    focusBtn.textContent = closeUp ? "Fokuser landsby (nær)" : "Fokuser landsby";
  });

  slider.addEventListener("input", () => {
    const h = Number(slider.value) % 24;
    view.setTimeOfDay(h);
    timeLabel.textContent = "Tid " + fmtHours(h);
  });
  btn.addEventListener("click", () => {
    btn.disabled = true;
    btn.textContent = "Genererer …";
    // Let the HUD repaint before the (synchronous) generation runs.
    setTimeout(() => {
      seed = randomSeed();
      view.setWorld(generateWorld({ seed }));
      seedEl.textContent = "Seed " + seed;
      closeUp = false;
      focusBtn.textContent = "Fokuser landsby";
      btn.textContent = "Ny verden (seed)";
      btn.disabled = false;
    }, 30);
  });

  // --- Loop -------------------------------------------------------------------
  const loop = new FixedTimestepLoop({ simHz: 20 });
  let last = performance.now();
  let elapsed = 0;
  let fps = 60;
  let hudTimer = 0;
  const frame = { deltaSeconds: 0, elapsedSeconds: 0, alpha: 0, tick: 0, budget };
  renderer.setAnimationLoop((now: number) => {
    const dt = Math.min((now - last) / 1000, 0.25);
    last = now;
    elapsed += dt;
    if (dt > 0) fps += (1 / dt - fps) * 0.08;
    loop.advance(dt, () => {});
    frame.deltaSeconds = dt; frame.elapsedSeconds = elapsed; frame.alpha = loop.alpha; frame.tick = loop.tick;
    const ctx = frame as FrameContext;
    view.update(ctx);
    view.render(renderer, ctx);
    hudTimer += dt;
    if (hudTimer > 0.25) {
      hudTimer = 0;
      const s = view.getStats();
      fpsEl.textContent = Math.round(fps) + " FPS";
      callsEl.textContent = "Tegnekall " + s.drawCalls;
      triEl.textContent = "Triangler " + fmtInt(s.triangles);
      callsEl.classList.toggle("warn", s.drawCalls >= budget.maxDrawCalls);
    }
  });

  const st = view.getStats();
  console.info("[astro] SurfaceView klar — seed " + seed + ", " + budget.tier + "-budsjett, " + st.buildings + " bygg, " + st.bridges + " bruer");
}

main();
