/**
 * SurfaceView — the 3D terrain surface scene (implements SceneView).
 *
 * Integrates:
 * - TerrainChunkRenderer (BatchedMesh, per-chunk frustum culling + 3 LODs with skirts)
 * - WaterSurfaces (ocean plane + lakes/rivers), Vegetation (2 InstancedMeshes)
 * - TerrainMaterial / WaterMaterial / FoliageMaterial from ./materials
 * - createAtmosphereSystem (sky dome, sun/moon, fog, day-night) from ./atmosphere
 * - Demo settlement (engine-world): generated + graded BEFORE terrain chunks,
 *   water and vegetation are built; roads/bridges (./roads) and batched
 *   buildings (injected factory, see settlementRenderer.ts) with live night glow.
 * Every integration has a safe fallback so the view always renders.
 */
import * as THREE from "three";
import { asZoneId } from "@astro/engine-core";
import type { GeneratedWorld, SettlementLayout } from "@astro/engine-world";
import type { FrameContext, RenderBudget, SceneView, ViewportSize } from "./types.js";
import * as materials from "./materials/index.js";
import * as atmosphere from "./atmosphere/index.js";
import { TerrainChunkRenderer } from "./terrainRenderer.js";
import { WaterSurfaces } from "./water.js";
import { Vegetation } from "./vegetation.js";
import { CameraRig } from "./cameraRig.js";
import {
  SettlementRenderer, nightGlowFromAtmosphere, nightGlowFromHours, prepareSettlement, settlementFocus,
  type SettlementBuildingsFactory, type SettlementEra, type SettlementFocus,
} from "./settlementRenderer.js";
import { GodPowerVfxRenderer, type GodPowerVfxKind } from "./humans/godPowerVfx.js";
import type { HumanActivity, HumanRenderer, HumanRenderState } from "./humans/humanRenderer.js";
import type { AnimalRenderer, AnimalRenderState } from "./animals/animalRenderer.js";
import { ExplosionVfxManager } from "./globe/explosionVfx.js";

/** World units of explosion radius per unit of spawnExplosion scale, per tile (≈ meteor crater footprint at 1.45). */
export const SURFACE_EXPLOSION_TILE_SCALE = 5;

/** Plain human data accepted by SurfaceView.updateHumans (structurally matches game-astro HumanRenderData). */
export interface SurfaceHumanInput {
  x: number;
  z: number;
  /** Optional ground height from the simulation (bridge decks); falls back to the terrain. */
  y?: number;
  yaw: number;
  walkPhase: number;
  role?: string;
  /** Animation state (idle/walking/working/carrying/resting). */
  activity?: HumanActivity | string;
  /** Per-person look variant (clothing/hair). */
  variant?: number;
  /** Livs-DNA seed in [0, 1) (game-astro HumanRenderData.dna): unique height, build, skin, hair and hat. */
  dna?: number;
}

/** Plain animal data accepted by SurfaceView.updateAnimals (structurally matches game-astro AnimalRenderData). */
export interface SurfaceAnimalInput {
  species: string;
  x: number;
  /** Used by birds only; land animals stand on the terrain. */
  y?: number;
  z: number;
  yaw: number;
  phase: number;
  state?: string;
  scale?: number;
}

const HUMAN_ACTIVITY_SET: ReadonlySet<string> = new Set(["idle", "walking", "working", "carrying", "resting"]);
const ANIMAL_SPECIES_SET: ReadonlySet<string> = new Set(["sheep", "deer", "bird", "fish", "whale"]);

/** Active god-power effect (structurally matches game-astro GodPowerEffect). */
export interface SurfaceGodPowerEffect {
  id: number;
  type: string;
  x: number;
  z: number;
  radius: number;
  startedAt: number;
  duration: number;
}

/** A tile height change; accepts both {tx, tz} and game-astro's {tileX, tileZ}. */
export type SurfaceTileDelta = { tx: number; tz: number; delta: number } | { tileX: number; tileZ: number; delta: number };

/** Largest per-tile change accepted in one applyTerrainDeltas call (world units). */
export const MAX_TERRAIN_DELTA_PER_EDIT = 6;
/** Season input for SurfaceView.setSeasonState (structurally matches game-astro SeasonState). */
export interface SurfaceSeasonInput {
  season: "spring" | "summer" | "autumn" | "winter";
  seasonProgress: number;
  yearProgress: number;
  snowCoverage: number;
  autumnWarmth: number;
  springTint: number;
}

const VFX_KINDS: ReadonlySet<string> = new Set<GodPowerVfxKind>(["bless", "spawn_humans", "rain", "raise_land", "lower_land"]);

export interface SurfaceViewOptions {
  world: GeneratedWorld;
  budget: RenderBudget;
  /** Initial time of day in hours [0, 24). Default 10. */
  timeOfDayHours?: number;
  /** Element receiving camera input. Default: the renderer canvas. */
  inputElement?: HTMLElement;
  /** Building/road style era. Default "medieval". */
  era?: SettlementEra;
  /** Generate the demo settlement. Default true. */
  settlement?: boolean;
  /** Building mesh factory, e.g. buildBatchedBuildingsMesh from @astro/engine-assets. Default: box fallback. */
  buildings?: SettlementBuildingsFactory;
  /** Instanced human renderer, e.g. createHumanRenderer() from @astro/engine-assets (injected: no package cycle). */
  humanRenderer?: HumanRenderer;
  /** Instanced animal renderer (sheep, deer, birds), e.g. createAnimalRenderer() from @astro/engine-assets. */
  animalRenderer?: AnimalRenderer;
}

export interface SurfaceStats {
  drawCalls: number;
  triangles: number;
  /** Chunks in the world. */
  activeChunks: number;
  /** Chunks passing frustum culling. */
  visibleChunks: number;
  lodCounts: readonly [number, number, number];
  visibleInstances: number;
  pendingDirtyChunks: number;
  materialsActive: boolean;
  atmosphereActive: boolean;
  buildings: number;
  bridges: number;
  /** Meshes owned by the settlement (roads, bridges, building chunks). */
  settlementMeshes: number;
  nightGlow: number;
  era: SettlementEra;
  /** Humans drawn this frame. */
  humans: number;
  /** Active god-power VFX effects. */
  vfxEffects: number;
  /** Animals drawn this frame. */
  animals: number;
}

/**
 * Camera framing for SurfaceView.focusSettlement().
 * Gives close-up framing ~1.9x more breathing room and a slightly higher oblique
 * bird's-eye pitch so 3-5 houses, road junctions and bridges sit cleanly in view
 * instead of clipping near a rooftop.
 */
export function resolveSettlementFocus(
  layout: SettlementLayout,
  terrain: GeneratedWorld["terrain"],
  closeUp = false,
): SettlementFocus {
  const f = settlementFocus(layout, terrain, closeUp);
  if (!closeUp) return f;
  const overview = settlementFocus(layout, terrain, false);
  const ts = terrain.data.tileSize;
  const distance = Math.min(overview.distance * 0.72, Math.max(22 * ts, f.distance * 1.9));
  const pitch = Math.max(0.62, Math.min(overview.pitch - 0.1, f.pitch + 0.12));
  return { ...f, distance, pitch };
}

export class SurfaceView implements SceneView {
  readonly id = "surface";
  readonly zone = asZoneId("earth-surface");
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(50, 1, 0.5, 2000);
  rig!: CameraRig;
  private world: GeneratedWorld;
  private readonly budget: RenderBudget;
  private renderer: THREE.WebGLRenderer | null = null;
  private terrainR: TerrainChunkRenderer | null = null;
  private water: WaterSurfaces | null = null;
  private veg: Vegetation | null = null;
  private atmo: atmosphere.AtmosphereSystem | null = null;
  private fallbackLights: THREE.Group | null = null;
  private terrainMat: THREE.Material | null = null;
  private waterMat: THREE.Material | null = null;
  private trunkMat: THREE.Material | null = null;
  private crownMat: THREE.Material | null = null;
  private materialsActive = false;
  private hours: number;
  private readonly frustum = new THREE.Frustum();
  private readonly projView = new THREE.Matrix4();
  private readonly inputElement: HTMLElement | undefined;
  private readonly stats: SurfaceStats = {
    drawCalls: 0, triangles: 0, activeChunks: 0, visibleChunks: 0, lodCounts: [0, 0, 0],
    visibleInstances: 0, pendingDirtyChunks: 0, materialsActive: false, atmosphereActive: false,
    buildings: 0, bridges: 0, settlementMeshes: 0, nightGlow: 0, era: "medieval", humans: 0, vfxEffects: 0, animals: 0,
  };
  private readonly humanR: HumanRenderer | null;
  private readonly animalR: AnimalRenderer | null;
  private animalStates: AnimalRenderState[] = [];
  private animalYs: number[] = [];
  private readonly vfx = new GodPowerVfxRenderer();
  private readonly seenEffects = new Set<number>();
  private humanStates: HumanRenderState[] = [];
  private humanYs: number[] = [];
  private readonly raycaster = new THREE.Raycaster();
  private readonly ndc = new THREE.Vector2();
  private era: SettlementEra;
  private readonly settlementEnabled: boolean;
  private readonly buildingsFactory: SettlementBuildingsFactory | undefined;
  private layout: SettlementLayout | null = null;
  private settlementR: SettlementRenderer | null = null;
  /** Seasonal snowflakes / falling leaves around the camera target (1 draw call, hidden in spring/summer). */
  readonly seasonalWeather = new atmosphere.SeasonalWeatherSystem();
  private seasonUniforms: materials.SeasonUniforms = { ...materials.SUMMER_SEASON_UNIFORMS };
  private inputEnabled = true;
  private readonly weatherCenter = new THREE.Vector3();

  constructor(options: SurfaceViewOptions) {
    this.world = options.world;
    this.budget = options.budget;
    this.hours = options.timeOfDayHours ?? 10;
    this.inputElement = options.inputElement;
    this.era = options.era ?? "medieval";
    this.stats.era = this.era;
    this.settlementEnabled = options.settlement ?? true;
    this.buildingsFactory = options.buildings;
    this.humanR = options.humanRenderer ?? null;
    this.animalR = options.animalRenderer ?? null;
    if (this.humanR) this.scene.add(this.humanR.mesh);
    if (this.animalR) this.scene.add(this.animalR.group);
    this.scene.add(this.vfx.group);
    this.scene.add(this.explosions.group);
    this.seasonalWeather.attach(this.scene);
  }

  mount(renderer: THREE.WebGLRenderer, viewport: ViewportSize): void {
    this.renderer = renderer;
    this.createMaterials();
    this.createLighting(renderer);
    this.buildWorld();
    if (this.inputEnabled) this.rig.attach(this.inputElement ?? renderer.domElement);
    this.resize(viewport);
  }

  private createMaterials(): void {
    const palette = materials.palettes.get(materials.DEFAULT_EARTH_PALETTE.id) ?? materials.DEFAULT_EARTH_PALETTE;
    try {
      this.terrainMat = materials.createTerrainMaterial(palette, {
        waterLevel: this.world.terrain.data.seaLevel,
        snowLine: this.world.heightScale * 0.8,
        textureScale: 1 / 3,
      });
      this.waterMat = materials.createWaterMaterial(palette);
      this.trunkMat = materials.createFoliageMaterial(palette, { part: "trunk", variant: "broadleaf" });
      this.crownMat = materials.createFoliageMaterial(palette, { part: "leaf", variant: "broadleaf" });
      this.materialsActive = true;
    } catch (err) {
      console.warn("[astro] materials unavailable, using fallback", err);
      this.terrainMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 });
      this.waterMat = new THREE.MeshStandardMaterial({ color: 0x2a6f9e, transparent: true, opacity: 0.82, roughness: 0.15, metalness: 0.05 });
      this.trunkMat = new THREE.MeshStandardMaterial({ color: 0x5a3d22, roughness: 1 });
      this.crownMat = new THREE.MeshStandardMaterial({ color: 0x2f6b2a, roughness: 0.9, flatShading: true });
      this.materialsActive = false;
    }
  }

  private createLighting(renderer: THREE.WebGLRenderer): void {
    const size = Math.max(this.world.terrain.width, this.world.terrain.depth) * this.world.terrain.data.tileSize;
    try {
      this.atmo = atmosphere.createAtmosphereSystem(renderer, this.scene, this.budget, {
        body: this.world.terrain.body,
        timeOfDay: this.hours / 24,
        dayLengthSeconds: 0,
        viewDistance: 160,
        shadowExtent: Math.min(160, size * 0.4),
        skyRadius: 1500,
      });
    } catch (err) {
      console.warn("[astro] atmosphere unavailable, using fallback lighting", err);
      this.atmo = null;
      const g = new THREE.Group();
      g.add(new THREE.HemisphereLight(0xbfd4ff, 0x3a3226, 0.9));
      const sun = new THREE.DirectionalLight(0xfff1dd, 2.4);
      sun.position.set(200, 300, 120);
      g.add(sun);
      this.scene.add(g);
      this.scene.background = new THREE.Color(0x87a9d8);
      this.scene.fog = new THREE.FogExp2(0x9fb8d8, 0.0018);
      this.fallbackLights = g;
    }
  }

  private buildWorld(): void {
    const t = this.world.terrain;
    const palette = materials.palettes.get(materials.DEFAULT_EARTH_PALETTE.id);
    const mobile = this.budget.tier === "mobile";
    // 1. Settlement + soft grading first (once per terrain), so chunks, water
    //    and trees are built from the graded heightfield.
    this.layout = this.settlementEnabled ? prepareSettlement(this.world, this.era) : null;
    this.terrainR = new TerrainChunkRenderer(t, this.terrainMat!, { lodDistanceScale: mobile ? 0.75 : 1.15, ...(palette ? { palette } : {}) });
    this.terrainR.mesh.receiveShadow = true;
    this.terrainR.mesh.castShadow = !mobile;
    this.water = new WaterSurfaces(t, this.waterMat!);
    this.veg = new Vegetation(t, this.world.seed, this.trunkMat!, this.crownMat!, mobile ? 2500 : 9000, this.layout?.grid ?? null);
    this.scene.add(this.terrainR.mesh, this.water.group, this.veg.group);
    if (this.layout) {
      this.settlementR = new SettlementRenderer({
        terrain: t, layout: this.layout, era: this.era, detailTier: mobile ? 1 : 2, castShadow: !mobile,
        ...(this.buildingsFactory ? { buildings: this.buildingsFactory } : {}),
        ...(palette ? { palette } : {}),
      });
      this.scene.add(this.settlementR.group);
    }
    const ts = t.data.tileSize;
    const bounds = { minX: 0, maxX: t.width * ts, minZ: 0, maxZ: t.depth * ts };
    const center = { x: bounds.maxX / 2, z: bounds.maxZ / 2 };
    // Default camera: oblique view over the village (falls back to the map centre).
    const f = this.focusFor(false);
    const initial = f ? { target: f.target, distance: f.distance, yaw: f.yaw, pitch: f.pitch } : { target: center, distance: t.width * ts * 0.65 };
    if (!this.rig) {
      this.rig = new CameraRig({ bounds, heightAt: (x, z) => t.sampleHeight(x / ts, z / ts), maxDistance: t.width * ts * 1.4, initial });
    } else {
      const fresh = new CameraRig({ bounds, heightAt: (x, z) => t.sampleHeight(x / ts, z / ts), maxDistance: t.width * ts * 1.4, initial });
      const el = this.inputElement ?? this.renderer?.domElement;
      this.rig.detach();
      this.rig = fresh;
      if (el && this.inputEnabled) this.rig.attach(el);
    }
    this.applySeasonToMaterials();
    this.stats.activeChunks = this.terrainR.chunkCount;
    this.updateSettlementStats();
  }

  private focusFor(closeUp: boolean): SettlementFocus | null {
    return this.layout ? resolveSettlementFocus(this.layout, this.world.terrain, closeUp) : null;
  }

  private updateSettlementStats(): void {
    const s = this.stats;
    s.buildings = this.settlementR?.buildingCount ?? 0;
    s.bridges = this.settlementR?.bridgeCount ?? 0;
    s.settlementMeshes = this.settlementR?.drawCallEstimate ?? 0;
    s.era = this.era;
  }

  private disposeWorld(): void {
    this.terrainR?.dispose();
    this.water?.dispose();
    this.veg?.dispose();
    this.settlementR?.dispose();
    this.terrainR = null; this.water = null; this.veg = null; this.settlementR = null;
  }

  /** Building/road style era. Rebuilds only houses + roads; terrain, grading and camera are kept. */
  setEra(era: SettlementEra): void {
    if (era === this.era) return;
    this.era = era;
    this.settlementR?.setEra(era);
    this.updateSettlementStats();
  }

  getEra(): SettlementEra { return this.era; }

  /** Current demo settlement (null when the world has no buildable site). */
  get settlement(): SettlementLayout | null { return this.layout; }

  /**
   * Glide the camera to an oblique bird's-eye view over the village and coast
   * (closeUp = true: lower and nearer the houses). Falls back to the map centre.
   */
  focusSettlement(closeUp = false): void {
    if (!this.rig) return;
    const f = this.focusFor(closeUp);
    if (f) { this.rig.flyTo(f); return; }
    const t = this.world.terrain, ts = t.data.tileSize;
    this.rig.flyTo({ target: { x: t.width * ts / 2, z: t.depth * ts / 2 }, distance: t.width * ts * 0.65 });
  }

  /** Settlement framing (or map-centre fallback) for the continuous zoom driver. */
  getSettlementFocus(closeUp = false): { target: { x: number; z: number }; distance: number; yaw: number; pitch: number } {
    const f = this.focusFor(closeUp);
    if (f) return { target: { x: f.target.x, z: f.target.z }, distance: f.distance, yaw: f.yaw, pitch: f.pitch };
    const t = this.world.terrain, ts = t.data.tileSize;
    return { target: { x: t.width * ts / 2, z: t.depth * ts / 2 }, distance: t.width * ts * (closeUp ? 0.3 : 0.65), yaw: Math.PI * 0.25, pitch: 0.9 };
  }

  /** Replace the world (e.g. "Ny verden") without reloading. */
  setWorld(world: GeneratedWorld): void {
    this.world = world;
    this.resetLiveLayers();
    if (!this.renderer) return;
    this.disposeWorld();
    if (this.materialsActive && this.terrainMat instanceof materials.TerrainMaterial) {
      materials.setTerrainWaterLevel(this.terrainMat, world.terrain.data.seaLevel);
    }
    this.buildWorld();
  }

  /** Alias of setWorld. */
  rebuildWorld(world: GeneratedWorld): void {
    this.setWorld(world);
  }

  get currentWorld(): GeneratedWorld { return this.world; }

  // ---------------------------------------------------------------------------
  // Milestone 3: simulation-facing API (humans, god powers, terrain sculpting)
  // ---------------------------------------------------------------------------

  /** Settlement layout to feed createAstroSimulation (null when the world has no buildable site). */
  getSettlementLayout(): SettlementLayout | null { return this.layout; }

  /** Terrain height in world units at world (x, z) (bilinear, clamped to the map). */
  getTerrainHeightAt(x: number, z: number): number {
    const t = this.world.terrain, ts = t.data.tileSize;
    const y = t.sampleHeight(x / ts, z / ts);
    return Number.isFinite(y) ? y : 0;
  }

  private readonly heightQuery = (x: number, z: number): number => this.getTerrainHeightAt(x, z);

  /** Planetary Annihilation-style explosions (plasma core, double shock rings, low-poly smoke): 3 draw calls while alive, 0 idle. */
  readonly explosions = new ExplosionVfxManager({ seed: 0x5eed });
  private readonly explosionPos = new THREE.Vector3();
  private readonly explosionUp = new THREE.Vector3(0, 1, 0);

  /** Spawn a PA-style shockwave + smoke-cloud explosion on the terrain at world (x, z), along the up normal. */
  spawnExplosion(worldX: number, worldZ: number, scale = 1.35): void {
    if (!Number.isFinite(worldX) || !Number.isFinite(worldZ)) return;
    const ts = this.world.terrain.data.tileSize;
    this.explosionPos.set(worldX, this.getTerrainHeightAt(worldX, worldZ), worldZ);
    this.explosions.spawnExplosion(this.explosionPos, this.explosionUp, Math.max(0.05, scale) * SURFACE_EXPLOSION_TILE_SCALE * ts);
  }

  /** Push the simulation's humans to the instanced renderer (no-op without a humanRenderer). */
  updateHumans(humans: readonly SurfaceHumanInput[], era: string, dtSeconds = 0): void {
    if (!this.humanR) return;
    const n = Math.min(humans.length, this.humanR.maxHumans);
    const states = this.humanStates, ys = this.humanYs;
    while (states.length < n) states.push({ x: 0, z: 0, yaw: 0, walkPhase: 0 });
    states.length = n; ys.length = n;
    for (let i = 0; i < n; i++) {
      const h = humans[i]!, st = states[i]!;
      st.x = h.x; st.z = h.z; st.yaw = h.yaw; st.walkPhase = h.walkPhase; st.era = era;
      if (h.role !== undefined) st.role = h.role; else delete st.role;
      if (h.activity !== undefined && HUMAN_ACTIVITY_SET.has(h.activity)) st.activity = h.activity as HumanActivity; else delete st.activity;
      if (h.variant !== undefined) st.variant = h.variant; else delete st.variant;
      if (h.dna !== undefined && Number.isFinite(h.dna)) st.dna = h.dna; else delete st.dna;
      ys[i] = h.y !== undefined && Number.isFinite(h.y) ? h.y : this.getTerrainHeightAt(h.x, h.z);
    }
    // HumanRenderer queries ground once per human, in order: serve the simulation heights (bridge decks).
    let cursor = 0;
    this.humanR.update(states, (x, z) => (cursor < ys.length ? ys[cursor++]! : this.getTerrainHeightAt(x, z)), dtSeconds > 0 ? dtSeconds : 0);
    this.stats.humans = this.humanR.activeCount;
  }

  /**
   * Push the simulation's animals to the instanced renderer. Land animals (sheep, deer) stand on the
   * terrain, birds keep their own y; per-animal scale (lambs/fawns) is forwarded.
   */
  updateAnimals(animals: readonly SurfaceAnimalInput[], _dtSeconds = 0): void {
    if (!this.animalR) return;
    const states = this.animalStates;
    let n = 0;
    for (const a of animals) {
      if (!ANIMAL_SPECIES_SET.has(a.species) || !Number.isFinite(a.x) || !Number.isFinite(a.z)) continue;
      let st = states[n];
      if (!st) { st = { species: "sheep", x: 0, y: 0, z: 0, yaw: 0, phase: 0 }; states[n] = st; }
      st.species = a.species as AnimalRenderState["species"];
      st.x = a.x; st.z = a.z; st.y = a.y !== undefined && Number.isFinite(a.y) ? a.y : this.getTerrainHeightAt(a.x, a.z) + 12;
      st.yaw = a.yaw; st.phase = a.phase;
      if (a.state !== undefined) st.state = a.state; else delete st.state;
      if (a.scale !== undefined) st.scale = a.scale; else delete st.scale;
      n++;
    }
    states.length = n;
    this.animalR.update(states, this.heightQuery);
    this.stats.animals = this.animalR.totalCount;
  }

  /** Trigger VFX for effects not seen before; forget effects that ended. */
  syncGodPowerEffects(effects: readonly SurfaceGodPowerEffect[], simTimeSeconds: number): void {
    const live = new Set<number>();
    for (const e of effects) {
      live.add(e.id);
      if (this.seenEffects.has(e.id)) continue;
      this.seenEffects.add(e.id);
      if (!VFX_KINDS.has(e.type)) continue;
      if (Number.isFinite(simTimeSeconds) && e.startedAt + e.duration < simTimeSeconds) continue;
      if (!Number.isFinite(e.x) || !Number.isFinite(e.z)) continue;
      this.vfx.trigger(e.type as GodPowerVfxKind, e.x, e.z, e.radius);
    }
    for (const id of this.seenEffects) if (!live.has(id)) this.seenEffects.delete(id);
  }

  /** Ground reticle under the pointer while a god power is armed. */
  setGodPowerReticle(x: number, z: number, radius: number, visible: boolean, color?: number): void {
    if (visible && (!Number.isFinite(x) || !Number.isFinite(z))) visible = false;
    this.vfx.setReticle(x, z, radius, visible, color);
  }

  /** Remove all VFX + reticle (e.g. on "Ny verden"). */
  clearGodPowerEffects(): void {
    this.vfx.clear();
    this.explosions.clear();
    this.vfx.setReticle(0, 0, 1, false);
    this.seenEffects.clear();
  }

  private resetLiveLayers(): void {
    this.clearGodPowerEffects();
    this.humanR?.update([], this.heightQuery);
    this.animalR?.update([], this.heightQuery);
    this.animalStates.length = 0;
    this.stats.humans = 0;
    this.stats.animals = 0;
    this.stats.vfxEffects = 0;
  }

  /**
   * World point under client (pointer/touch) coordinates: ray-marches the heightfield
   * (water counts as a surface at sea level). Null when the ray misses the map.
   */
  pickTerrainPoint(clientX: number, clientY: number): { x: number; y: number; z: number } | null {
    const el = this.renderer?.domElement;
    if (!el || !this.rig) return null;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    this.ndc.set(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    this.camera.updateMatrixWorld();
    this.raycaster.setFromCamera(this.ndc, this.camera);
    const ray = this.raycaster.ray;
    return this.marchHeightfield(ray.origin, ray.direction);
  }

  private marchHeightfield(o: THREE.Vector3, d: THREE.Vector3): { x: number; y: number; z: number } | null {
    const t = this.world.terrain, ts = t.data.tileSize;
    const sizeX = t.width * ts, sizeZ = t.depth * ts, sea = t.data.seaLevel;
    const surf = (x: number, z: number): number => Math.max(this.getTerrainHeightAt(x, z), sea);
    const inside = (x: number, z: number): boolean => x >= 0 && z >= 0 && x <= sizeX && z <= sizeZ;
    const step = ts * 0.5;
    const maxDist = Math.hypot(sizeX, sizeZ) * 2 + Math.abs(o.y) * 2;
    let prev = 0;
    let prevAbove = o.y - surf(o.x, o.z) > 0;
    for (let dist = step; dist <= maxDist; dist += step) {
      const x = o.x + d.x * dist, y = o.y + d.y * dist, z = o.z + d.z * dist;
      const above = y - surf(x, z) > 0;
      if (prevAbove && !above && inside(x, z)) {
        let lo = prev, hi = dist;
        for (let i = 0; i < 14; i++) {
          const mid = (lo + hi) / 2;
          const mx = o.x + d.x * mid, my = o.y + d.y * mid, mz = o.z + d.z * mid;
          if (my - surf(mx, mz) > 0) lo = mid; else hi = mid;
        }
        const hx = o.x + d.x * hi, hz = o.z + d.z * hi;
        return { x: hx, y: surf(hx, hz), z: hz };
      }
      prevAbove = above;
      prev = dist;
      if (d.y >= 0 && y > this.world.heightScale * 2 + sea + 50) break;
    }
    return null;
  }

  /**
   * Apply gentle tile height changes (raise_land / lower_land) to the terrain heightfield,
   * refresh slope + water bodies and queue chunk rebuilds (drained in update()).
   * Returns the number of tiles changed.
   */
  applyTerrainDeltas(tileDeltas: ReadonlyArray<SurfaceTileDelta>): number {
    const t = this.world.terrain;
    const { width: w, depth: dz, heights } = t.data;
    let minX = Infinity, minZ = Infinity, maxX = -Infinity, maxZ = -Infinity, changed = 0;
    for (const td of tileDeltas) {
      const x = "tx" in td ? td.tx : td.tileX, z = "tx" in td ? td.tz : td.tileZ;
      if (!Number.isInteger(x) || !Number.isInteger(z) || x < 0 || z < 0 || x >= w || z >= dz) continue;
      if (!Number.isFinite(td.delta) || td.delta === 0) continue;
      const delta = Math.max(-MAX_TERRAIN_DELTA_PER_EDIT, Math.min(MAX_TERRAIN_DELTA_PER_EDIT, td.delta));
      const i = z * w + x;
      const next = heights[i]! + delta;
      if (!Number.isFinite(next)) continue;
      heights[i] = next;
      changed++;
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (z < minZ) minZ = z; if (z > maxZ) maxZ = z;
    }
    if (changed === 0) return 0;
    try {
      t.recomputeSlope();
      t.rebuildWaterBodies();
    } catch (err) {
      console.warn("[astro] water/slope refresh failed after terrain edit", err);
    }
    const cx = (minX + maxX) / 2, cz = (minZ + maxZ) / 2;
    const radius = Math.hypot(maxX - minX, maxZ - minZ) / 2 + 1;
    t.dirty.markRadiusDirty(cx, cz, radius, { heights: true, water: true, biomes: true });
    return changed;
  }

  /**
   * Apply a season (game-astro SeasonState): seasonal sun path/sky in the atmosphere,
   * snow / autumn colours / spring tint on terrain, water and vegetation, and
   * snowflakes or falling leaves. Material values come from the simulation state,
   * so the surface matches the globe and the gameplay season exactly.
   */
  setSeasonState(state: SurfaceSeasonInput): void {
    this.atmo?.setSeason(state.season, state.seasonProgress, state.yearProgress);
    this.seasonUniforms = materials.clampSeasonUniforms({
      snowCoverage: state.snowCoverage, autumnWarmth: state.autumnWarmth, springTint: state.springTint,
    });
    this.applySeasonToMaterials();
    if (this.atmo) this.seasonalWeather.setWeatherState(this.atmo.getState());
  }

  /** Season values currently applied to materials and seasonal weather. */
  getSeasonUniforms(): materials.SeasonUniforms { return { ...this.seasonUniforms }; }

  private applySeasonToMaterials(): void {
    const su = this.seasonUniforms;
    if (this.materialsActive) materials.applySeasonToAll([this.terrainMat, this.waterMat, this.trunkMat, this.crownMat], su);
    this.veg?.setSeasonUniforms(su);
    this.seasonalWeather.setSeasonUniforms(su);
  }

  /**
   * Enable/disable camera + pointer input (e.g. while the globe view owns the canvas),
   * so the globe and surface controls never fight over the same pointer events.
   */
  setInputEnabled(enabled: boolean): void {
    if (enabled === this.inputEnabled) return;
    this.inputEnabled = enabled;
    if (!this.rig) return;
    if (enabled) {
      const el = this.inputElement ?? this.renderer?.domElement;
      if (el) this.rig.attach(el);
    } else {
      this.rig.detach();
    }
  }

  get isInputEnabled(): boolean { return this.inputEnabled; }

  /** Time of day in hours [0, 24). */
  setTimeOfDay(hours: number): void {
    this.hours = ((hours % 24) + 24) % 24;
    this.atmo?.setTimeOfDay(this.hours / 24);
  }

  getTimeOfDay(): number { return this.hours; }

  getStats(): Readonly<SurfaceStats> { return this.stats; }

  update(frame: FrameContext): void {
    const dt = Math.min(frame.deltaSeconds, 0.1);
    this.rig.update(dt, this.camera);
    this.camera.updateMatrixWorld();
    // Incremental terrain edits within the per-frame budget.
    const t = this.world.terrain;
    if (t.dirty.size > 0 && this.terrainR) {
      let water = false, veg = false;
      for (const c of t.dirty.drainBudget(frame.budget.chunkRebuildBudgetMs, () => performance.now())) {
        this.terrainR.rebuildChunk(c.coord.cx, c.coord.cz);
        water ||= c.flags.water || c.flags.heights;
        veg ||= c.flags.biomes || c.flags.heights;
      }
      if (water) this.water?.rebuild();
      if (veg) this.veg?.rebuild(this.layout?.grid ?? null);
    }
    this.projView.multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse);
    this.frustum.setFromProjectionMatrix(this.projView);
    this.terrainR?.update(this.camera, this.frustum);
    // Atmosphere + material uniforms.
    const target = this.rig.state.target;
    let glow = nightGlowFromHours(this.hours);
    if (this.atmo) {
      this.atmo.setViewDistance(this.rig.state.distance);
      this.atmo.update(dt, target);
      const st = this.atmo.getState();
      glow = nightGlowFromAtmosphere(st);
      if (this.materialsActive) {
        if (this.terrainMat instanceof materials.TerrainMaterial) materials.updateTerrainAtmosphere(this.terrainMat, st);
        if (this.waterMat instanceof materials.WaterMaterial) materials.updateWaterAtmosphere(this.waterMat, st);
        if (this.crownMat instanceof materials.FoliageMaterial) materials.updateFoliageTime(this.crownMat, frame.elapsedSeconds, st.wind);
      }
    }
    if (this.materialsActive && this.waterMat instanceof materials.WaterMaterial) materials.updateWaterTime(this.waterMat, frame.elapsedSeconds);
    this.vfx.update(dt, this.heightQuery);
    this.explosions.update(dt);
    if (this.seasonalWeather.points.visible) {
      if (this.atmo) this.seasonalWeather.setWeatherState(this.atmo.getState());
      this.weatherCenter.set(target.x, this.getTerrainHeightAt(target.x, target.z), target.z);
      this.seasonalWeather.update(dt, this.weatherCenter);
    }
    this.stats.vfxEffects = this.vfx.activeEffectCount;
    // Warm window glow through dusk and night (smooth, driven by sun height).
    this.settlementR?.setNightGlow(glow);
    this.stats.nightGlow = glow;
  }

  render(renderer: THREE.WebGLRenderer, _frame: FrameContext): void {
    renderer.render(this.scene, this.camera);
    const info = renderer.info.render;
    const s = this.stats;
    s.drawCalls = info.calls;
    s.triangles = info.triangles;
    s.visibleChunks = this.terrainR?.visibleChunks ?? 0;
    s.lodCounts = this.terrainR ? [this.terrainR.lodCounts[0], this.terrainR.lodCounts[1], this.terrainR.lodCounts[2]] : [0, 0, 0];
    s.visibleInstances = this.veg?.count ?? 0;
    s.pendingDirtyChunks = this.world.terrain.dirty.size;
    s.materialsActive = this.materialsActive;
    s.atmosphereActive = this.atmo !== null;
  }

  resize(viewport: ViewportSize): void {
    this.camera.aspect = viewport.width / Math.max(1, viewport.height);
    this.camera.updateProjectionMatrix();
    this.seasonalWeather.setViewport(viewport.height * viewport.dpr, this.camera.fov);
  }

  dispose(): void {
    this.rig?.detach();
    this.seasonalWeather.dispose();
    this.disposeWorld();
    this.vfx.dispose();
    this.explosions.dispose();
    this.humanR?.dispose();
    this.animalR?.dispose();
    this.atmo?.dispose();
    this.fallbackLights?.removeFromParent();
    for (const m of [this.terrainMat, this.waterMat, this.trunkMat, this.crownMat]) m?.dispose();
    this.renderer = null;
  }
}
