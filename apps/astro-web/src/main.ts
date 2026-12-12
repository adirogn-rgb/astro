/**
 * Astro web bootstrap — fullscreen SurfaceView + living simulation (Milepæl 3):
 * instanced humans, god powers with VFX, Nordic mobile-first HUD and procedural audio.
 */
import * as THREE from "three";
import { FixedTimestepLoop } from "@astro/engine-core";
import { generateWorld } from "@astro/engine-world";
import {
  DESKTOP_RENDER_BUDGET, MOBILE_RENDER_BUDGET, SurfaceView,
  type FrameContext, type ViewportSize,
} from "@astro/engine-render";
import { createAnimalRenderer, createHumanRenderer } from "@astro/engine-assets";
import {
  GOD_POWER_COSTS, createAstroSimulation,
  type AstroSimulation, type ChronicleEntry, type GodPowerId, type SimEra,
} from "@astro/game-astro";
import {
  createAstroAudio, mountAstroHud,
  type AstroHudUpdate, type ChronicleKind, type ChronicleUiEntry, type GodPowerUiId, type HudEraId, type HudSpeed,
} from "@astro/engine-ui";
import { createSettlementBuildings } from "./buildings.js";

const randomSeed = (): number => (Math.random() * 0xffffffff) >>> 0;

/** Tap vs. camera drag: max pointer travel in CSS px. */
const TAP_SLOP_PX = 8;
/** HUD refresh interval (seconds). */
const HUD_INTERVAL = 0.15;

const RETICLE_COLOR: Readonly<Record<GodPowerId, number>> = {
  spawn_humans: 0xffd27a, bless: 0xffe08a, rain: 0x8cc8ff, raise_land: 0xc9a46a, lower_land: 0x9c7a52,
};

const CHRONICLE_KIND: Readonly<Record<ChronicleEntry["category"], ChronicleKind>> = {
  founding: "info", population: "good", harvest: "good", era: "era", god_power: "good", settlement: "info",
};

const toUiChronicle = (entries: readonly ChronicleEntry[]): ChronicleUiEntry[] =>
  entries.map((e) => ({ id: e.id, year: e.year, day: e.day, text: e.text, kind: CHRONICLE_KIND[e.category] ?? "info" }));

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
  let era: SimEra = "stone";
  let eraOverride: HudEraId | null = null;
  const view = new SurfaceView({
    world: generateWorld({ seed }), budget, timeOfDayHours: 10, era,
    buildings: createSettlementBuildings, humanRenderer: createHumanRenderer({ castShadow: !isMobile }),
    animalRenderer: createAnimalRenderer({ castShadow: !isMobile }),
  });
  view.mount(renderer, viewport());

  const makeSim = (): AstroSimulation | null => {
    const layout = view.getSettlementLayout();
    if (!layout) return null;
    return createAstroSimulation({ layout, seed, era, initialPopulation: 20, autoEra: true });
  };
  let sim = makeSim();

  const resize = (): void => {
    const vp = viewport();
    renderer.setPixelRatio(vp.dpr);
    renderer.setSize(vp.width, vp.height, false);
    view.resize(vp);
  };
  addEventListener("resize", resize);
  addEventListener("orientationchange", resize);
  resize();

  // --- Audio + HUD ------------------------------------------------------------
  const audio = createAstroAudio();
  let activePower: GodPowerUiId = "pointer";
  let speed: HudSpeed = 1;
  let closeUp = false;
  let fps = 60;

  const hudState = (): AstroHudUpdate => {
    const s = view.getStats();
    const base: AstroHudUpdate = {
      era, eraOverride, speed, activePower, timeOfDayHours: view.getTimeOfDay(),
      stats: { fps: Math.round(fps), drawCalls: s.drawCalls, triangles: s.triangles, maxDrawCalls: budget.maxDrawCalls },
    };
    if (!sim) return base;
    const r = sim.resources;
    return {
      ...base,
      year: sim.year, day: sim.day,
      resources: { population: sim.population, food: r.food, wood: r.wood, stone: r.stone, faith: r.faith },
      chronicle: toUiChronicle(sim.getChronicle()),
    };
  };

  const applyEra = (next: SimEra, fanfare: boolean): void => {
    era = next;
    view.setEra(next);
    if (fanfare) audio.playEraFanfare(next);
  };

  const hud = mountAstroHud(hudRoot, {
    onSpeedChange(next) {
      speed = next;
      sim?.setTimeScale(next);
      hud.update({ speed });
    },
    onPowerSelect(power) {
      activePower = power;
      if (power === "pointer") view.setGodPowerReticle(0, 0, 1, false);
      hud.update({ activePower });
    },
    onTimeOfDayChange(hours) {
      view.setTimeOfDay(hours);
    },
    onEraOverride(choice) {
      eraOverride = choice;
      if (choice) {
        sim?.setEra(choice);
        applyEra(choice, true);
      }
      hud.update(hudState());
    },
    onFocusVillage() {
      view.focusSettlement(closeUp);
      closeUp = !closeUp;
    },
    onNewWorld() {
      hud.update({ newWorldBusy: true });
      // Let the HUD repaint before the (synchronous) generation runs.
      setTimeout(() => {
        seed = randomSeed();
        view.setWorld(generateWorld({ seed }));
        if (eraOverride === null) era = "stone";
        view.setEra(era);
        sim = makeSim();
        sim?.setTimeScale(speed);
        view.clearGodPowerEffects();
        closeUp = false;
        hud.update({ ...hudState(), newWorldBusy: false });
        console.info("[astro] ny verden — seed " + seed);
      }, 30);
    },
  }, {
    audio,
    initialState: { era, eraOverride, speed, activePower, timeOfDayHours: 10, powerCosts: { pointer: 0, ...GOD_POWER_COSTS }, showStats: true },
  });
  hud.update(hudState());

  // --- God powers: reticle on hover, apply on a short tap -----------------------
  const powerRadius = (power: GodPowerId): number => {
    const ts = view.currentWorld.terrain.data.tileSize;
    const tiles: Record<GodPowerId, number> = { spawn_humans: 2, bless: 8, rain: 12, raise_land: 4, lower_land: 4 };
    return tiles[power] * ts;
  };
  const pointers = new Map<number, { x: number; y: number; moved: number }>();
  let multiTouch = false;

  const updateReticle = (clientX: number, clientY: number): void => {
    if (activePower === "pointer") return;
    const hit = view.pickTerrainPoint(clientX, clientY);
    if (hit) view.setGodPowerReticle(hit.x, hit.z, powerRadius(activePower), true, RETICLE_COLOR[activePower]);
    else view.setGodPowerReticle(0, 0, 1, false);
  };

  const castPower = (power: GodPowerId, clientX: number, clientY: number): void => {
    if (!sim) return;
    const hit = view.pickTerrainPoint(clientX, clientY);
    if (!hit) return;
    const res = sim.applyGodPower(power, hit.x, hit.z);
    if (!res.ok) {
      audio.playUiClick();
      hud.update(hudState());
      return;
    }
    audio.playPower(power);
    if (res.terrainDelta?.tileDeltas.length) view.applyTerrainDeltas(res.terrainDelta.tileDeltas);
    view.syncGodPowerEffects(sim.getActiveEffects(), sim.simTime);
    view.updateHumans(sim.getHumans(), sim.era, 0);
    hud.update(hudState());
  };

  canvas.addEventListener("pointerdown", (e) => {
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, moved: 0 });
    if (pointers.size > 1) multiTouch = true;
  });
  canvas.addEventListener("pointermove", (e) => {
    const p = pointers.get(e.pointerId);
    if (p) p.moved = Math.max(p.moved, Math.hypot(e.clientX - p.x, e.clientY - p.y));
    if (!p || e.pointerType === "mouse") updateReticle(e.clientX, e.clientY);
  });
  const endPointer = (e: PointerEvent, cancelled: boolean): void => {
    const p = pointers.get(e.pointerId);
    pointers.delete(e.pointerId);
    const wasMulti = multiTouch;
    if (pointers.size === 0) multiTouch = false;
    if (!p || cancelled || wasMulti || p.moved >= TAP_SLOP_PX || activePower === "pointer") return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    updateReticle(e.clientX, e.clientY);
    castPower(activePower, e.clientX, e.clientY);
  };
  canvas.addEventListener("pointerup", (e) => endPointer(e, false));
  canvas.addEventListener("pointercancel", (e) => endPointer(e, true));
  canvas.addEventListener("pointerleave", (e) => {
    if (e.pointerType === "mouse") view.setGodPowerReticle(0, 0, 1, false);
  });

  // --- Loop -------------------------------------------------------------------
  const loop = new FixedTimestepLoop({ simHz: 20 });
  let last = performance.now();
  let elapsed = 0;
  let hudTimer = 0;
  const frame = { deltaSeconds: 0, elapsedSeconds: 0, alpha: 0, tick: 0, budget };
  renderer.setAnimationLoop((now: number) => {
    const dt = Math.min((now - last) / 1000, 0.25);
    last = now;
    elapsed += dt;
    if (dt > 0) fps += (1 / dt - fps) * 0.08;
    loop.advance(dt, () => {});
    if (sim) {
      sim.step(dt);
      if (sim.era !== era) applyEra(sim.era, true);
      view.updateHumans(sim.getHumans(), sim.era, dt);
      view.updateAnimals(sim.getAnimals(), dt);
      view.syncGodPowerEffects(sim.getActiveEffects(), sim.simTime);
    }
    frame.deltaSeconds = dt; frame.elapsedSeconds = elapsed; frame.alpha = loop.alpha; frame.tick = loop.tick;
    const ctx = frame as FrameContext;
    view.update(ctx);
    view.render(renderer, ctx);
    hudTimer += dt;
    if (hudTimer >= HUD_INTERVAL) {
      hudTimer = 0;
      hud.update(hudState());
    }
  });

  const st = view.getStats();
  console.info("[astro] SurfaceView klar — seed " + seed + ", " + budget.tier + "-budsjett, " + st.buildings + " bygg, " + st.bridges + " bruer, " + (sim?.population ?? 0) + " mennesker");
  // QA / debugging hook (read-only snapshot).
  (globalThis as unknown as { __astro?: unknown }).__astro = {
    get seed() { return seed; },
    get stats() { return view.getStats(); },
    get sim() { return sim; },
    get animals() { return view.getStats().animals; },
    get humans() { return view.getStats().humans; },
    view,
  };
}

main();
