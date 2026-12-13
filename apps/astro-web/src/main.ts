/**
 * Astro web bootstrap — fullscreen SurfaceView + living simulation (Milepæl 3):
 * instanced humans, god powers with VFX, Nordic mobile-first HUD and procedural audio.
 * Milepæl 4: 3D Earth globe (GlobeView) with four seasons and an Orbit ↔ Surface transition;
 * both views share one WebGLRenderer/canvas and only the active view renders each frame.
 * Milepæl 5: Universim-style continuous zoom — one zoomT ∈ [0, 1] flies seamlessly from the
 * village close-up up through a sunlit cloud veil to the full Earth (and back), never hard-cutting.
 */
import * as THREE from "three";
import { FixedTimestepLoop } from "@astro/engine-core";
import { generateWorld } from "@astro/engine-world";
import {
  DESKTOP_RENDER_BUDGET, GlobeView, MOBILE_RENDER_BUDGET, SurfaceView,
  ZoomCompositor, ZoomController, ZoomInput, ZOOM_GLOBE_T, ZOOM_ORBIT_START, ZOOM_LAND_T,
  cloudVeilOpacity, globeBlendForT, globeDistanceForT, hudViewModeForT, isGlobeInputZone, isSurfaceInputZone,
  seasonVeilTint, shortestLonDelta, smoothstep, surfaceDistanceForT, surfacePitchForT, zoomZoneForT,
  type FrameContext, type GlobePin, type GlobeSeasonState, type ViewportSize,
} from "@astro/engine-render";
import { createAnimalRenderer, createHumanRenderer } from "@astro/engine-assets";
import {
  GLOBE_LANDING_SITES, GOD_POWER_COSTS, computeSeasonState, createAstroSimulation,
  type AstroSimulation, type ChronicleEntry, type GlobeLandingSite, type GodPowerId, type SeasonId, type SeasonState, type SimEra,
} from "@astro/game-astro";
import {
  createAstroAudio, mountAstroHud,
  type AstroHudUpdate, type HudSiteInfo, type HudViewMode, type ChronicleKind, type ChronicleUiEntry, type GodPowerUiId, type HudEraId, type HudSpeed,
} from "@astro/engine-ui";
import { createSettlementBuildings } from "./buildings.js";

const randomSeed = (): number => (Math.random() * 0xffffffff) >>> 0;

/** Tap vs. camera drag: max pointer travel in CSS px. */
const TAP_SLOP_PX = 8;
/** HUD refresh interval (seconds). */
const HUD_INTERVAL = 0.15;

const RETICLE_COLOR: Readonly<Record<GodPowerId, number>> = {
  spawn_humans: 0xffd27a, bless: 0xffe08a, rain: 0x8cc8ff, raise_land: 0xc9a46a, lower_land: 0x9c7a52, meteor: 0xff7a3a,
};
/** Meteor impact: PA-style plasma core, double shock rings and low-poly smoke crown. */
const METEOR_EXPLOSION_SCALE = 1.45;

const CHRONICLE_KIND: Readonly<Record<ChronicleEntry["category"], ChronicleKind>> = {
  founding: "info", population: "good", harvest: "good", era: "era", god_power: "good", settlement: "info",
};

const toUiChronicle = (entries: readonly ChronicleEntry[]): ChronicleUiEntry[] =>
  entries.map((e) => ({ id: e.id, year: e.year, day: e.day, text: e.text, kind: CHRONICLE_KIND[e.category] ?? "info" }));

/** World starts in vibrant Nordic summer. */
const INITIAL_SEASON: SeasonId = "summer";
/** Globe camera distance at zoomT = 1 on a landscape screen (Earth radius = 1). */
const GLOBE_ORBIT_FAR = 3.1;
/**
 * game-astro's yearProgress starts at the spring equinox (0 = early spring),
 * the globe's at 1 January: shift by ~20 March (79/365).
 */
const SIM_TO_GLOBE_YEAR_OFFSET = 79 / 365;
/** Push season to the views when the year moved at least this much (or the season changed). */
const SEASON_PUSH_EPS = 0.002;

/** Pull the camera back on narrow (portrait) screens so the whole Earth fits. */
const orbitFarFor = (vp: { width: number; height: number }): number =>
  GLOBE_ORBIT_FAR * Math.max(1, 0.7 / Math.max(0.3, vp.width / Math.max(1, vp.height)));

const toGlobePin = (s: GlobeLandingSite): GlobePin => ({ id: s.id, nameNb: s.nameNb, lat: s.lat, lon: s.lon, isHome: s.isHome, unlocked: s.unlocked });
const toHudSite = (s: GlobeLandingSite): HudSiteInfo => ({ id: s.id, nameNb: s.nameNb, regionNb: s.regionNb, descriptionNb: s.descriptionNb, unlocked: s.unlocked });
const siteById = (id: string): GlobeLandingSite | undefined => GLOBE_LANDING_SITES.find((s) => s.id === id);
const HOME_SITE: GlobeLandingSite = GLOBE_LANDING_SITES.find((s) => s.isHome) ?? GLOBE_LANDING_SITES[0]!;

const toGlobeSeason = (s: SeasonState): GlobeSeasonState => ({
  yearProgress: (((s.yearProgress + SIM_TO_GLOBE_YEAR_OFFSET) % 1) + 1) % 1,
  snowCoverage: s.snowCoverage, autumnWarmth: s.autumnWarmth, springTint: s.springTint,
  season: s.season, cityGlow: 1,
});

function main(): void {
  const canvas = document.querySelector<HTMLCanvasElement>("#astro-canvas");
  const hudRoot = document.querySelector<HTMLElement>("#hud");
  const fallback = document.querySelector<HTMLElement>("#fallback");
  if (!canvas || !hudRoot) throw new Error("Astro: mangler #astro-canvas eller #hud");
  const canvasEl: HTMLCanvasElement = canvas;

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
  // Several passes per frame during the cloud dive: reset the counters once per frame ourselves.
  renderer.info.autoReset = false;

  const dprFor = (): number => Math.min(2, budget.dprRange[1], Math.max(budget.dprRange[0], devicePixelRatio || 1));
  const viewport = (): ViewportSize => ({ width: canvas.clientWidth || innerWidth, height: canvas.clientHeight || innerHeight, dpr: dprFor() });

  let seed = randomSeed();
  let era: SimEra = "stone";
  let eraOverride: HudEraId | null = null;
  let viewMode: HudViewMode = "globe";
  const view = new SurfaceView({
    world: generateWorld({ seed }), budget, timeOfDayHours: 10, era,
    buildings: createSettlementBuildings, humanRenderer: createHumanRenderer({ castShadow: !isMobile }),
    animalRenderer: createAnimalRenderer({ castShadow: !isMobile }),
  });
  // Globe owns the canvas input at start (zoomT = 0.86): surface camera controls stay detached.
  view.setInputEnabled(false);
  const zoom = new ZoomController({ initialT: ZOOM_GLOBE_T });
  view.mount(renderer, viewport());

  // Season source of truth: the simulation (fallback state when the world has no settlement site).
  let fallbackSeason: SeasonState = computeSeasonState((["spring", "summer", "autumn", "winter"].indexOf(INITIAL_SEASON) * 10 + 4) / 40);
  const makeSim = (): AstroSimulation | null => {
    const layout = view.getSettlementLayout();
    if (!layout) return null;
    return createAstroSimulation({ layout, seed, era, initialPopulation: 20, autoEra: true, initialSeason: fallbackSeason.season });
  };
  let sim = makeSim();
  const currentSeason = (): SeasonState => sim?.getSeason() ?? fallbackSeason;

  // --- Globe (orbit view) -------------------------------------------------------
  let selectedSite: HudSiteInfo | null = toHudSite(HOME_SITE);
  const globe = new GlobeView({
    pins: GLOBE_LANDING_SITES.map(toGlobePin),
    initialLat: HOME_SITE.lat - 6, initialLon: HOME_SITE.lon + 2,
    initialDistance: globeDistanceForT(ZOOM_GLOBE_T, orbitFarFor(viewport())),
    minDistance: 1.03,
    // Landing is driven by the continuous zoom, not by a distance threshold.
    zoomToSurfaceThreshold: 0,
    pixelRatio: dprFor(),
    onSelectPin(pin) {
      const site = siteById(pin.id);
      if (!site) return;
      selectedSite = toHudSite(site);
      globe.focusLatLon(site.lat, site.lon);
      audio.playUiClick();
      hud.update({ selectedSite });
    },
    onZoomToSurface(siteId) {
      const site = siteById(siteId);
      if (site?.unlocked) {
        selectedSite = toHudSite(site);
        setViewMode("surface");
      } else {
        // Locked region: show it in the card and stay in orbit.
        if (site) selectedSite = toHudSite(site);
        zoom.flyTo(Math.max(zoom.zoomT, 0.9));
        hud.update({ selectedSite });
      }
    },
  });
  globe.zoomInputEnabled = false;
  globe.attachControls(canvas);
  // One shared wheel / pinch zoom for both views.
  const zoomInput = new ZoomInput((dz) => zoom.zoomBy(dz));
  zoomInput.attach(canvas);
  const compositor = new ZoomCompositor({ samples: isMobile ? 0 : 4 });

  let lastPushed: { season: SeasonId; yearProgress: number } | null = null;
  const pushSeason = (force = false): void => {
    const s = currentSeason();
    if (!force && lastPushed && lastPushed.season === s.season && Math.abs(s.yearProgress - lastPushed.yearProgress) < SEASON_PUSH_EPS) return;
    lastPushed = { season: s.season, yearProgress: s.yearProgress };
    globe.setSeasonState(toGlobeSeason(s));
    view.setSeasonState(s);
  };
  const setSeason = (season: SeasonId): SeasonState => {
    if (sim) sim.setSeason(season);
    else fallbackSeason = computeSeasonState((["spring", "summer", "autumn", "winter"].indexOf(season) * 10 + 4) / 40);
    pushSeason(true);
    const s = currentSeason();
    hud.update({ season: s.season, seasonLabel: s.labelNb });
    return s;
  };

  const resize = (): void => {
    const vp = viewport();
    renderer.setPixelRatio(vp.dpr);
    renderer.setSize(vp.width, vp.height, false);
    view.resize(vp);
    globe.resize(vp.width, vp.height);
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

  /** Draw calls / triangles of whichever view rendered last frame (renderer.info). */
  const frameStats = { drawCalls: 0, triangles: 0 };
  const hudState = (): AstroHudUpdate => {
    const season = currentSeason();
    const base: AstroHudUpdate = {
      era, eraOverride, speed, activePower, timeOfDayHours: view.getTimeOfDay(),
      stats: { fps: Math.round(fps), drawCalls: frameStats.drawCalls, triangles: frameStats.triangles, maxDrawCalls: budget.maxDrawCalls },
      viewMode, season: season.season, seasonLabel: season.labelNb, selectedSite,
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
    onToggleViewMode(mode) {
      setViewMode(mode);
    },
    onCycleSeason() {
      if (sim) sim.cycleSeason();
      else {
        const order: SeasonId[] = ["spring", "summer", "autumn", "winter"];
        setSeason(order[(order.indexOf(fallbackSeason.season) + 1) % 4]!);
        return;
      }
      pushSeason(true);
      hud.update(hudState());
    },
    onSelectSeason(season) {
      setSeason(season);
    },
    onLandOnSite(siteId) {
      const site = siteById(siteId);
      if (!site?.unlocked) return;
      selectedSite = toHudSite(site);
      setViewMode("surface");
    },
    onFocusVillage() {
      const f = view.getSettlementFocus(closeUp);
      view.rig.flyTo({ target: f.target, yaw: f.yaw });
      zoom.flyTo(closeUp ? 0.1 : ZOOM_LAND_T);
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
        updateSurfaceRange();
        pushSeason(true);
        view.clearGodPowerEffects();
        closeUp = false;
        hud.update({ ...hudState(), newWorldBusy: false });
        console.info("[astro] ny verden — seed " + seed);
      }, 30);
    },
  }, {
    audio,
    initialState: {
      era, eraOverride, speed, activePower, timeOfDayHours: 10, powerCosts: { pointer: 0, ...GOD_POWER_COSTS }, showStats: true,
      viewMode, season: currentSeason().season, seasonLabel: currentSeason().labelNb, selectedSite,
    },
  });

  // --- Continuous zoom: Surface <-> clouds <-> Orbit ----------------------------
  /** Buttons never hard-cut: they fly along the same continuous zoom curve. */
  function setViewMode(mode: HudViewMode): void {
    if (mode === "globe") zoom.flyToGlobe();
    else zoom.flyToSurface();
    audio.playUiClick();
  }

  const homeTargetFor = (t: number): { lat: number; lon: number } => {
    const off = smoothstep(ZOOM_ORBIT_START, 0.95, t);
    return { lat: HOME_SITE.lat - 6 * off, lon: HOME_SITE.lon + 2 * off };
  };
  /** The globe orientation the user left it at (free rotation in high orbit). */
  let globeFree = homeTargetFor(ZOOM_GLOBE_T);
  let prevZoomT = zoom.zoomT;
  let surfaceInput = false;
  let surfaceRange = { near: 20, far: 400 };
  const updateSurfaceRange = (): void => {
    const t = view.currentWorld.terrain;
    const w = t.width * t.data.tileSize;
    const close = view.getSettlementFocus(true);
    surfaceRange = { near: Math.max(8, close.distance * 0.55), far: Math.max(close.distance * 2, w * 1.05) };
  };
  updateSurfaceRange();

  /** Per-frame: input ownership, both cameras and the HUD from the single zoomT. */
  const applyZoom = (z: number): void => {
    // Coming down out of orbit: put the surface camera over the village (it is still invisible).
    if (z < ZOOM_ORBIT_START && prevZoomT >= ZOOM_ORBIT_START) {
      const f = view.getSettlementFocus(false);
      view.rig.flyTo({ target: f.target, yaw: f.yaw }, true);
    }
    prevZoomT = z;
    // Gesture ownership: surface below 0.48, globe above 0.62, neither in the clouds.
    const wantSurface = isSurfaceInputZone(z);
    if (wantSurface !== surfaceInput) {
      surfaceInput = wantSurface;
      view.setInputEnabled(wantSurface);
      if (!wantSurface) { pointers.clear(); multiTouch = false; view.setGodPowerReticle(0, 0, 1, false); }
    }
    view.rig.zoomInputEnabled = false;
    const wantGlobe = isGlobeInputZone(z);
    if (wantGlobe !== globe.controlsAttached) {
      if (wantGlobe) globe.attachControls(canvasEl);
      else globe.detachControls();
    }
    canvasEl.style.touchAction = "none";
    // Surface camera.
    if (z < ZOOM_ORBIT_START) view.rig.setFraming(surfaceDistanceForT(z, surfaceRange.near, surfaceRange.far), surfacePitchForT(z));
    // Globe camera: locks onto Nordfjord below ~0.8, free rotation above.
    if (z > 0.45) {
      const lock = 1 - smoothstep(0.66, 0.8, z);
      const dist = globeDistanceForT(z, orbitFarFor(viewport()));
      if (lock > 0) {
        const tgt = homeTargetFor(z);
        globe.setView(globeFree.lat + (tgt.lat - globeFree.lat) * lock, globeFree.lon + shortestLonDelta(globeFree.lon, tgt.lon) * lock, dist);
        if (lock >= 0.999) globeFree = homeTargetFor(ZOOM_GLOBE_T);
      } else {
        globeFree = { lat: globe.lat, lon: globe.lon };
        globe.setDistance(dist, true);
      }
    }
    // HUD layout switches at the cloud midpoint (CSS fades it in).
    const vm = hudViewModeForT(z);
    if (vm !== viewMode) {
      viewMode = vm;
      hud.update(hudState());
    }
    hudRoot!.classList.toggle("is-zoom-flight", zoomZoneForT(z) === "transition");
  };

  // Gentle HUD glide instead of popping when the layout switches mid-cloud.
  const hudStyle = document.createElement("style");
  hudStyle.textContent = [
    "@keyframes astroHudGlide { from { opacity: 0; } to { opacity: 1; } }",
    "#hud .astro-ui-globe:not([hidden]), #hud .astro-ui-bottom:not([hidden]), #hud .astro-ui-res:not([hidden]) { animation: astroHudGlide .55s cubic-bezier(.2,.7,.2,1) backwards; transition: opacity .35s ease; }",
    "#hud.is-zoom-flight .astro-ui-globe, #hud.is-zoom-flight .astro-ui-bottom, #hud.is-zoom-flight .astro-ui-res { opacity: .6; }",
  ].join("\n");
  document.head.appendChild(hudStyle);

  pushSeason(true);
  hud.update(hudState());

  // --- God powers: reticle on hover, apply on a short tap -----------------------
  const powerRadius = (power: GodPowerId): number => {
    const ts = view.currentWorld.terrain.data.tileSize;
    const tiles: Record<GodPowerId, number> = { spawn_humans: 2, bless: 8, rain: 12, raise_land: 4, lower_land: 4, meteor: 5 };
    return tiles[power] * ts;
  };
  const pointers = new Map<number, { x: number; y: number; moved: number }>();
  let multiTouch = false;

  const updateReticle = (clientX: number, clientY: number): void => {
    if (activePower === "pointer" || !isSurfaceInputZone(zoom.zoomT)) return;
    const hit = view.pickTerrainPoint(clientX, clientY);
    if (hit) view.setGodPowerReticle(hit.x, hit.z, powerRadius(activePower), true, RETICLE_COLOR[activePower]);
    else view.setGodPowerReticle(0, 0, 1, false);
  };

  /** Apply a god power at world (x, z); returns whether the simulation accepted it. */
  const castAt = (power: GodPowerId, worldX: number, worldZ: number): boolean => {
    if (!sim) return false;
    const res = sim.applyGodPower(power, worldX, worldZ);
    if (!res.ok) {
      audio.playUiClick();
      hud.update(hudState());
      return false;
    }
    audio.playPower(power);
    if (res.terrainDelta?.tileDeltas.length) view.applyTerrainDeltas(res.terrainDelta.tileDeltas);
    if (power === "meteor") view.spawnExplosion(worldX, worldZ, METEOR_EXPLOSION_SCALE);
    view.syncGodPowerEffects(sim.getActiveEffects(), sim.simTime);
    view.updateHumans(sim.getHumans(), sim.era, 0);
    hud.update(hudState());
    return true;
  };

  const castPower = (power: GodPowerId, clientX: number, clientY: number): void => {
    if (!sim || !isSurfaceInputZone(zoom.zoomT)) return;
    const hit = view.pickTerrainPoint(clientX, clientY);
    if (!hit) return;
    castAt(power, hit.x, hit.z);
  };

  canvas.addEventListener("pointerdown", (e) => {
    if (!isSurfaceInputZone(zoom.zoomT)) return;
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
    const z = zoom.update(dt);
    const zone = zoomZoneForT(z);
    applyZoom(z);
    // The simulation keeps ticking in both modes (seasons advance on the globe too).
    if (sim) {
      sim.step(dt);
      if (sim.era !== era) applyEra(sim.era, true);
      if (zone !== "orbit") {
        view.updateHumans(sim.getHumans(), sim.era, dt); // HumanRenderData carries dna → unique Livs-DNA per Nugget
        view.updateAnimals(sim.getAnimals(), dt);
        view.syncGodPowerEffects(sim.getActiveEffects(), sim.simTime);
      }
    }
    pushSeason();
    frame.deltaSeconds = dt; frame.elapsedSeconds = elapsed; frame.alpha = loop.alpha; frame.tick = loop.tick;
    const ctx = frame as FrameContext;
    renderer.info.reset();
    if (zone === "orbit") {
      globe.update(dt);
      globe.render(renderer);
    } else if (zone === "surface") {
      view.update(ctx);
      view.render(renderer, ctx);
    } else {
      // Atmospheric dive: both views into HDR targets, composited through the cloud veil.
      view.update(ctx);
      globe.update(dt);
      compositor.render(renderer, () => view.render(renderer, ctx), () => globe.render(renderer), {
        blend: globeBlendForT(z), veil: cloudVeilOpacity(z), zoomT: z, time: elapsed, tint: seasonVeilTint(currentSeason()),
      });
    }
    compositor.tick(dt);
    frameStats.drawCalls = renderer.info.render.calls;
    frameStats.triangles = renderer.info.render.triangles;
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
    get viewMode() { return viewMode; },
    view,
    globe,
  };
  // Small debug hook for automated QA.
  const getStats = () => ({
    viewMode,
    zoomT: zoom.zoomT,
    zone: zoomZoneForT(zoom.zoomT),
    flying: zoom.isFlying,
    veil: cloudVeilOpacity(zoom.zoomT),
    blend: globeBlendForT(zoom.zoomT),
    compositorAllocated: compositor.allocated,
    surfaceInput: view.isInputEnabled,
    globeInput: globe.controlsAttached,
    globeDistance: globe.distance,
    surfaceDistance: view.rig.state.distance,
    season: currentSeason().season,
    seasonLabel: currentSeason().labelNb,
    yearProgress: currentSeason().yearProgress,
    snowCoverage: currentSeason().snowCoverage,
    autumnWarmth: currentSeason().autumnWarmth,
    drawCalls: frameStats.drawCalls,
    triangles: frameStats.triangles,
    fps: Math.round(fps),
    selectedSite: selectedSite?.id ?? null,
    weatherMode: view.seasonalWeather.mode,
    weatherVisible: view.seasonalWeather.points.visible,
    surface: { ...view.getStats() },
  });
  (globalThis as unknown as { __ASTRO_DEBUG__?: unknown }).__ASTRO_DEBUG__ = {
    setZoomT: (t: number) => zoom.setZoomT(t),
    flyToSurface: () => zoom.flyToSurface(),
    flyToGlobe: () => zoom.flyToGlobe(),
    setViewMode, setSeason, getStats,
    openPatchNotes: () => hud.openPatchNotes(),
    closePatchNotes: () => hud.closePatchNotes(),
    isPatchNotesOpen: () => hud.isPatchNotesOpen(),
    /** Cast a meteor at world (x, z) (defaults to the village centre); returns whether it hit. */
    castMeteor: (x?: number, z?: number): boolean => {
      const c = view.getSettlementFocus(true).target;
      // QA only: make sure there is enough faith for the demo cast.
      if (sim) (sim.resources as { faith: number }).faith = Math.max(sim.resources.faith, GOD_POWER_COSTS.meteor);
      return castAt("meteor", x ?? c.x, z ?? c.z);
    },
    get explosions() { return { active: view.explosions.activeCount, drawCalls: view.explosions.drawCallCount }; },
    get animalCounts() { return { draw: view.getStats().animals, sim: (sim?.getAnimals() ?? []).reduce<Record<string, number>>((m, a) => { m[a.species] = (m[a.species] ?? 0) + 1; return m; }, {}) }; },
  };
}

main();
