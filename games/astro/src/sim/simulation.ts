/**
 * AstroSimulation — deterministic 20 Hz settlement simulation.
 *
 * Pure TypeScript (no Three.js / DOM). All randomness comes from seeded
 * engine-core PRNG streams; the same layout + seed + call sequence always
 * yields bit-identical snapshots.
 */
import { createPrng, hashSeed, type Prng } from "@astro/engine-core";
import { OccupancyFlag, type SettlementLayout } from "@astro/engine-world";
import { Chronicle, TEXT, pick } from "./chronicle.js";
import {
  GOD_POWER_META, METEOR_STONE_BONUS, RAIN_BOOST_DAYS, RAIN_FOOD_MULT, TERRAIN_POWER_HEIGHT, computeCraterDelta, computeTerrainDelta,
} from "./godPowers.js";
import { AnimalSystem, collectSites, type Sites } from "./animals.js";
import { Separator, createHuman, decideNext, moveHuman, roleForId, toRenderData, type Human, type PoiSet } from "./humans.js";
import {
  DAYS_PER_YEAR, DEFAULT_RESOURCES, ECON_DAY_SCALE, ERA_BIRTH_INTERVAL_DAYS, ERA_CAP_MULT, ERA_PRODUCTION_MULT, ERA_REQUIREMENTS,
  FAITH_REGEN_PER_DAY, FIXED_DT, FOOD_PER_HUMAN_PER_DAY, MAX_FAITH, MAX_POPULATION, MAX_TICKS_PER_STEP,
  ROLE_PRODUCTION, SIM_HZ, TICKS_PER_DAY,
  type AstroSimOptions, type ChronicleCategory, type ChronicleEntry, type GodPowerEffect, type GodPowerId,
  type AnimalRenderData, type GodPowerResult, type HumanRenderData, type HumanRole, type SimEra, type SimResources, type SimSnapshot, type TimeScale,
} from "./types.js";
import { DAYS_PER_SEASON, SEASON_ORDER, computeSeasonState, getSeasonModifiers, seasonIndexForDay, type SeasonId, type SeasonState } from "./seasons.js";
import { WalkMap } from "./walkMap.js";

const POPULATION_MILESTONES = [25, 35, 50, 75, 100, 150, 200];
/** Personal space radius in tiles (world units at tileSize 1). */
const SEPARATION_RADIUS = 0.95;
const clamp01 = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : v);
const LOT_CAPACITY: Readonly<Record<string, number>> = { house: 4, longhouse: 6, workshop: 2, granary: 1, hall: 6, farm: 1 };

export class AstroSimulation {
  readonly layout: SettlementLayout;
  readonly map: WalkMap;
  readonly seed: number;
  private readonly rng: Prng;
  private readonly aiRng: Prng;
  private readonly chronicle = new Chronicle();
  private readonly humans: Human[] = [];
  private readonly pois: PoiSet;
  private readonly sites: Sites;
  private readonly animals: AnimalSystem;
  private readonly separator = new Separator();
  private reach: Uint8Array = new Uint8Array(0);
  private nameBase = 0;
  private readonly centerTileX: number;
  private readonly centerTileZ: number;
  private readonly baseCap: number;
  private readonly autoEra: boolean;
  private effects: GodPowerEffect[] = [];
  private nextHumanId = 1;
  private nextEffectId = 1;
  private accTicks = 0;
  private _tick = 0;
  private _timeScale: TimeScale;
  private _era: SimEra;
  private _year = 1;
  private _day = 1;
  private totalDays = 0;
  private readonly res: SimResources;
  private rainBoost = 0;
  private daysSinceBirth = 0;
  private milestoneIdx = 0;
  private yearTotals = { food: 0, wood: 0, stone: 0 };
  private seasonIdx = 0;

  constructor(options: AstroSimOptions) {
    this.layout = options.layout;
    this.seed = options.seed === undefined ? options.layout.seed >>> 0
      : typeof options.seed === "string" ? hashSeed(options.seed) : options.seed >>> 0;
    const root = createPrng(this.seed);
    this.rng = root.fork(0x51a7);
    this.aiRng = root.fork(0xa1a1);
    this.map = new WalkMap(options.layout);
    this._timeScale = options.timeScale ?? 1;
    this._era = options.era ?? "stone";
    this.autoEra = options.autoEra ?? true;
    if (options.initialSeason) { this.seasonIdx = SEASON_ORDER.indexOf(options.initialSeason); this._day = this.seasonIdx * DAYS_PER_SEASON + 4; }
    this.res = { ...DEFAULT_RESOURCES, ...(options.resources ?? {}) };
    this.centerTileX = options.layout.centerTile.x;
    this.centerTileZ = options.layout.centerTile.z;
    this.sites = collectSites(this.map, options.layout, root.fork(0x517e));
    this.pois = this.collectPois();

    let lotCap = 0;
    for (const lot of options.layout.lots) lotCap += LOT_CAPACITY[lot.buildingType] ?? 2;
    this.baseCap = Math.max(28, Math.min(36, lotCap));

    const lotsBonus = Math.min(4, Math.floor(options.layout.lots.length / 6));
    const wanted = options.initialPopulation ?? 16 + (this.seed % 5) + lotsBonus;
    const n = Math.max(16, Math.min(24, Math.round(wanted)));
    this.nameBase = this.rng.nextInt(0, 31);
    for (let i = 0; i < n; i++) this.spawnHumanAtIndex(-1, this.rng);
    this.animals = new AnimalSystem(this.map, this.sites, root.fork(0xa17a), this.seed);
    this.log("founding", pick(this.rng, TEXT.founding));
  }

  // ---------------------------------------------------------------------------
  // Clock
  // ---------------------------------------------------------------------------

  get tick(): number { return this._tick; }
  get simTime(): number { return this._tick * FIXED_DT; }
  get timeScale(): TimeScale { return this._timeScale; }
  get era(): SimEra { return this._era; }
  get year(): number { return this._year; }
  get day(): number { return this._day; }
  get population(): number { return this.humans.length; }
  get populationCap(): number { return Math.round(this.baseCap * ERA_CAP_MULT[this._era]); }
  get resources(): Readonly<SimResources> { return this.res; }

  setTimeScale(scale: TimeScale): void {
    this._timeScale = scale;
    if (scale === 0) this.accTicks = 0;
  }

  /** Advance by wall-clock seconds (x timeScale). Returns ticks run (capped at MAX_TICKS_PER_STEP). */
  step(dtSeconds: number): number {
    if (!(dtSeconds > 0) || this._timeScale === 0) return 0;
    this.accTicks += dtSeconds * this._timeScale * SIM_HZ;
    let n = Math.floor(this.accTicks + 1e-7);
    if (n > MAX_TICKS_PER_STEP) { n = MAX_TICKS_PER_STEP; this.accTicks = 0; } else this.accTicks = Math.max(0, this.accTicks - n);
    for (let i = 0; i < n; i++) this.stepTick();
    return n;
  }

  stepTicks(count: number): void {
    for (let i = 0; i < count; i++) this.stepTick();
  }

  /** One fixed 20 Hz tick. */
  stepTick(): void {
    this._tick++;
    const dt = FIXED_DT;
    for (const h of this.humans) this.updateHuman(h, dt);
    this.separator.run(this.humans, this.map, SEPARATION_RADIUS * this.map.tileSize, 0.03 * this.map.tileSize);
    this.animals.update(dt, this.humans, this.effects);
    if (this._tick % TICKS_PER_DAY === 0) this.dailyUpdate();
    const now = this.simTime;
    if (this.effects.length) this.effects = this.effects.filter((e) => now < e.startedAt + e.duration - 1e-9);
  }

  // ---------------------------------------------------------------------------
  // Seasons (10 days each, 40-day year)
  // ---------------------------------------------------------------------------

  /** Year progress in [0, 1), including the fraction of the current day. */
  private yearProgress(): number {
    return ((this._day - 1) + (this._tick % TICKS_PER_DAY) / TICKS_PER_DAY) / DAYS_PER_YEAR;
  }

  getSeason(): SeasonState {
    return computeSeasonState(this.yearProgress());
  }

  /**
   * Jump to a season (day = season start + 4, so seasonProgress ~0.3–0.4 and the seasonal
   * visuals are clearly visible). Year, total days and resources stay untouched; a season change is chronicled.
   */
  setSeason(season: SeasonId): SeasonState {
    const idx = SEASON_ORDER.indexOf(season);
    const changed = idx !== this.seasonIdx;
    this.seasonIdx = idx;
    this._day = idx * DAYS_PER_SEASON + 4;
    if (changed) this.logSeason(season);
    return this.getSeason();
  }

  /** Next season: spring → summer → autumn → winter → spring. */
  cycleSeason(): SeasonState {
    return this.setSeason(SEASON_ORDER[(SEASON_ORDER.indexOf(this.getSeason().season) + 1) % 4]!);
  }

  private logSeason(season: SeasonId): void {
    this.log("settlement", pick(this.rng, TEXT.seasons[season]));
  }

  // ---------------------------------------------------------------------------
  // Era
  // ---------------------------------------------------------------------------

  setEra(era: SimEra): void {
    if (era === this._era) return;
    this._era = era;
    this.log("era", TEXT.era[era]);
  }

  private checkEraProgress(): void {
    if (!this.autoEra || this._era === "modern") return;
    const target = this._era === "stone" ? "medieval" : "modern";
    const req = ERA_REQUIREMENTS[target];
    if (this.population >= req.population && this.res.food >= req.food && this.res.wood >= req.wood
      && this.res.stone >= req.stone && this.totalDays * ECON_DAY_SCALE >= req.minDays) {
      this.res.wood -= req.wood * 0.5;
      this.res.stone -= req.stone * 0.5;
      this.setEra(target);
    }
  }

  // ---------------------------------------------------------------------------
  // God powers
  // ---------------------------------------------------------------------------

  applyGodPower(power: GodPowerId, worldX: number, worldZ: number): GodPowerResult {
    const meta = GOD_POWER_META[power];
    const map = this.map, ts = map.tileSize;
    const tile = map.tileOf(worldX, worldZ);
    if (!Number.isFinite(worldX) || !Number.isFinite(worldZ) || !map.inBounds(tile.x, tile.z)) {
      return { ok: false, reason: "invalid_location", power, cost: 0 };
    }
    if (this.res.faith < meta.cost) return { ok: false, reason: "insufficient_faith", power, cost: 0 };
    const radius = meta.radiusTiles * ts;
    const result: GodPowerResult = { ok: true, power, cost: meta.cost };

    switch (power) {
      case "spawn_humans": {
        const origin = map.nearestWalkable(tile.x, tile.z, 16);
        if (!origin) return { ok: false, reason: "invalid_location", power, cost: 0 };
        const want = 3 + (this.rng.chance(0.5) ? 1 : 0);
        const n = Math.max(0, Math.min(want, MAX_POPULATION - this.population));
        const ids: number[] = [];
        for (let i = 0; i < n; i++) {
          const ox = origin.x + this.rng.nextInt(-1, 1), oz = origin.z + this.rng.nextInt(-1, 1);
          const t = map.nearestWalkable(ox, oz, 4) ?? origin;
          ids.push(this.spawnHumanAtIndex(t.z * map.width + t.x, this.rng).id);
        }
        result.spawnedHumanIds = ids;
        this.log("god_power", pick(this.rng, TEXT.god.spawn_humans(n)));
        break;
      }
      case "bless": {
        for (const h of this.humans) {
          if (Math.hypot(h.x - worldX, h.z - worldZ) > radius) continue;
          h.mood = clamp01(h.mood + 0.35); h.energy = clamp01(h.energy + 0.4); h.food = clamp01(h.food + 0.3);
          h.blessed = 1;
        }
        this.res.food += 15; this.res.wood += 8; this.res.stone += 5;
        const lambs = this.animals.bless(worldX, worldZ, radius, getSeasonModifiers(this.getSeason().season).extraLambs);
        if (lambs.length) {
          result.spawnedAnimalIds = lambs;
          this.log("settlement", pick(this.rng, TEXT.wildlife.lambs(lambs.length)));
        }
        this.log("god_power", pick(this.rng, TEXT.god.bless));
        break;
      }
      case "rain": {
        this.rainBoost = Math.max(this.rainBoost, RAIN_BOOST_DAYS);
        this.res.food += 10;
        this.log("god_power", pick(this.rng, TEXT.god.rain));
        break;
      }
      case "meteor": {
        const delta = computeCraterDelta(worldX, worldZ, meta.radiusTiles, ts, map.width, map.depth);
        const waterChanged = map.applyHeightDeltas(delta.tileDeltas);
        this.resettleHumans(waterChanged);
        this.animals.resettle();
        this.res.stone += METEOR_STONE_BONUS;
        const escaped = this.panicHumans(worldX, worldZ, (meta.radiusTiles + 3) * ts);
        this.animals.scare(worldX, worldZ, (meta.radiusTiles + 6) * ts);
        result.terrainDelta = delta;
        if (escaped) this.log("settlement", pick(this.rng, TEXT.nugget.meteorEscape(escaped.name)));
        this.log("god_power", pick(this.rng, TEXT.meteor));
        break;
      }
      case "raise_land":
      case "lower_land": {
        const dh = power === "raise_land" ? TERRAIN_POWER_HEIGHT : -TERRAIN_POWER_HEIGHT;
        const delta = computeTerrainDelta(worldX, worldZ, meta.radiusTiles, dh, ts, map.width, map.depth);
        const waterChanged = map.applyHeightDeltas(delta.tileDeltas);
        this.resettleHumans(waterChanged);
        this.animals.resettle();
        result.terrainDelta = delta;
        this.log("god_power", pick(this.rng, TEXT.god[power]));
        break;
      }
    }
    this.res.faith -= meta.cost;
    const effect: GodPowerEffect = {
      id: this.nextEffectId++, type: power, x: worldX, y: map.surfaceY(worldX, worldZ), z: worldZ,
      radius, startedAt: this.simTime, duration: meta.duration,
    };
    this.effects.push(effect);
    result.effect = { ...effect };
    return result;
  }

  /**
   * Meteor shock: Nuggets near the impact get a small safe shove away and run off a few tiles
   * (only onto reachable walkable tiles; nobody is hurt). Returns the closest affected human.
   */
  private panicHumans(ix: number, iz: number, radius: number): Human | null {
    const map = this.map, ts = map.tileSize, W = map.width;
    let nearest: Human | null = null, nd = Infinity;
    for (const h of this.humans) {
      let dx = h.x - ix, dz = h.z - iz, d = Math.hypot(dx, dz);
      if (d > radius) continue;
      if (d < 1e-3) { const ang = h.id * 2.399963; dx = Math.cos(ang); dz = Math.sin(ang); d = 1; }
      const ux = dx / d, uz = dz / d;
      for (const k of [0.8, 0.5, 0.25]) {
        const nx = h.x + ux * k * ts, nz = h.z + uz * k * ts;
        if (map.isWalkableWorld(nx, nz)) { h.x = nx; h.z = nz; break; }
      }
      h.safeX = h.x; h.safeZ = h.z; h.y = map.surfaceY(h.x, h.z);
      h.mood = clamp01(h.mood - 0.1);
      h.path = []; h.pathPos = 0; h.panicT = 2.5; h.intent = "idle";
      const goalX = ix + ux * (radius + 2 * ts), goalZ = iz + uz * (radius + 2 * ts);
      const g = map.nearestWalkable(goalX / ts, goalZ / ts, 5);
      const cur = map.tileOf(h.x, h.z);
      const path = g && this.reach[g.z * W + g.x] === 1 ? map.findPath(cur.x, cur.z, g.x, g.z) : null;
      if (path && path.length) {
        h.goal = g!.z * W + g!.x; h.path = path;
        h.activity = h.carrying ? "carrying" : "walking";
      } else { h.activity = "idle"; h.timer = 0.8; }
      if (d < nd) { nd = d; nearest = h; }
    }
    return nearest;
  }

  /** After a terrain edit: put anyone on non-walkable ground back on safe land and refresh heights. */
  private resettleHumans(waterChanged: boolean): void {
    const map = this.map;
    for (const h of this.humans) {
      if (!map.isWalkableWorld(h.x, h.z)) {
        const t = map.tileOf(h.x, h.z);
        const safe = map.nearestWalkable(t.x, t.z, 32) ?? map.nearestWalkable(this.centerTileX, this.centerTileZ, 64);
        if (safe) { h.x = safe.x * map.tileSize; h.z = safe.z * map.tileSize; }
      }
      h.safeX = h.x; h.safeZ = h.z;
      h.y = map.surfaceY(h.x, h.z);
      if (waterChanged && (h.activity === "walking" || h.activity === "carrying")) { h.path = []; h.pathPos = 0; h.activity = "idle"; h.intent = "idle"; h.timer = 0.2; }
    }
  }

  // ---------------------------------------------------------------------------
  // Read API
  // ---------------------------------------------------------------------------

  getHumans(): readonly HumanRenderData[] { return this.humans.map(toRenderData); }
  getAnimals(): readonly AnimalRenderData[] { return this.animals.render(); }
  getChronicle(): readonly ChronicleEntry[] { return this.chronicle.copy(); }
  getActiveEffects(): readonly GodPowerEffect[] { return this.effects.map((e) => ({ ...e })); }
  /** True when (tileX, tileZ) is dry land or a bridge (and not a building). */
  isWalkableTile(tileX: number, tileZ: number): boolean { return this.map.isWalkable(tileX, tileZ); }
  /** True when (tileX, tileZ) is water in the simulation's current terrain. */
  isWaterTile(tileX: number, tileZ: number): boolean { return this.map.isWater(tileX, tileZ); }
  isBridgeTile(tileX: number, tileZ: number): boolean { return this.map.isBridge(tileX, tileZ); }

  getSnapshot(): SimSnapshot {
    return {
      tick: this._tick,
      simTime: this.simTime,
      year: this._year,
      day: this._day,
      totalDays: this.totalDays,
      timeScale: this._timeScale,
      era: this._era,
      resources: { ...this.res },
      population: this.population,
      populationCap: this.populationCap,
      humans: this.humans.map(toRenderData),
      animals: this.animals.render(),
      animalCount: this.animals.count(),
      chronicle: this.chronicle.copy(),
      effects: this.effects.map((e) => ({ ...e })),
      rainBoostRemaining: this.rainBoost,
      season: this.getSeason(),
    };
  }

  // ---------------------------------------------------------------------------
  // Internals
  // ---------------------------------------------------------------------------

  private log(category: ChronicleCategory, text: string): void {
    this.chronicle.add(this._year, this._day, category, text);
  }

  private collectPois(): PoiSet {
    const map = this.map, L = this.layout, W = map.width;
    const idx = (x: number, z: number): number => z * W + x;
    const cx = L.centerTile.x, cz = L.centerTile.z;
    // Plaza start tile → reachable walkable component (no human/POI on unreachable islets).
    const start = map.nearestWalkable(cx, cz, 48);
    if (!start) throw new Error("AstroSimulation: settlement has no walkable plaza or land");
    this.reach = map.reachableFrom(start.x, start.z, 44);
    const ok = (i: number): boolean => this.reach[i] === 1;
    const plaza: number[] = [], doors: number[] = [], farms: number[] = [], docks: number[] = [], roads: number[] = [];
    const bridges: number[] = [], shore: number[] = [], far: number[] = [], storage: number[] = [];
    for (let z = L.plaza.z; z < L.plaza.z + L.plaza.depth; z++)
      for (let x = L.plaza.x; x < L.plaza.x + L.plaza.width; x++) if (map.isWalkable(x, z) && ok(idx(x, z))) plaza.push(idx(x, z));
    if (!plaza.length) plaza.push(idx(start.x, start.z));
    for (const lot of L.lots) {
      if (lot.buildingType === "farm") {
        const f = lot.footprint;
        for (let z = f.z; z < f.z + f.depth; z++) for (let x = f.x; x < f.x + f.width; x++) if (map.isWalkable(x, z) && ok(idx(x, z))) farms.push(idx(x, z));
      } else if (map.isWalkable(lot.doorTile.x, lot.doorTile.z) && ok(idx(lot.doorTile.x, lot.doorTile.z))) {
        const i = idx(lot.doorTile.x, lot.doorTile.z);
        doors.push(i);
        if (lot.buildingType === "granary" || lot.buildingType === "hall") storage.push(i);
      }
    }
    for (const d of L.docks) if (map.isWalkable(d.accessTile.x, d.accessTile.z) && ok(idx(d.accessTile.x, d.accessTile.z))) docks.push(idx(d.accessTile.x, d.accessTile.z));
    const g = L.grid;
    for (let i = 0; i < g.occupancyMask.length; i++) {
      const m = g.occupancyMask[i]!;
      if (!(m & (OccupancyFlag.ROAD | OccupancyFlag.BRIDGE)) || !ok(i)) continue;
      const x = i % W, z = (i - x) / W;
      if (!map.isWalkable(x, z)) continue;
      roads.push(i);
      if ((m & OccupancyFlag.BRIDGE) && map.isBridge(x, z)) bridges.push(i);
    }
    // Shore + far-out tiles within the reachable area.
    for (let z = Math.max(1, cz - 36); z <= Math.min(map.depth - 2, cz + 36); z++) {
      for (let x = Math.max(1, cx - 36); x <= Math.min(W - 2, cx + 36); x++) {
        const i = idx(x, z);
        if (!ok(i) || !map.isDry(x, z)) continue;
        const d = Math.hypot(x - cx, z - cz);
        if (map.isWater(x + 1, z) || map.isWater(x - 1, z) || map.isWater(x, z + 1) || map.isWater(x, z - 1)) { if ((x + z) % 2 === 0) shore.push(i); }
        else if (d >= 13 && (x + 2 * z) % 3 === 0) far.push(i);
      }
    }
    const inReach = (list: number[]): number[] => list.filter(ok);
    const groves: number[] = [];
    for (const s of this.sites.woodSites) {
      const sx = s % W, sz = Math.floor(s / W);
      for (let dz = -3; dz <= 3; dz++) for (let dx = -3; dx <= 3; dx++) {
        const x = sx + dx, z = sz + dz, i = idx(x, z);
        if (map.isWalkable(x, z) && ok(i)) groves.push(i);
      }
    }
    const meadows = inReach(this.sites.meadows).filter((_, k) => k % 3 === 0);
    return { plaza, doors, farms, docks, roads, groves, meadows, bridges, shore, far, storage: storage.length ? storage : plaza };
  }

  /** Role-based, village-wide start tile (spreads settlers over farms, doors, roads, shore). */
  private startTileFor(role: HumanRole, rng: Prng): number {
    const p = this.pois;
    const any = (l: readonly number[]): number => (l.length ? l[rng.nextInt(0, l.length - 1)]! : -1);
    const roll = rng.nextFloat();
    let t = -1;
    switch (role) {
      case "bonde": t = roll < 0.7 ? any(p.farms) : any(p.doors); break;
      case "samler": t = roll < 0.4 ? any(p.meadows) : roll < 0.7 ? any(p.roads) : any(p.doors); break;
      case "bygger": t = roll < 0.6 ? any(p.doors) : any(p.roads); break;
      case "utforsker": t = roll < 0.35 ? any(p.bridges) : roll < 0.65 ? any(p.shore) : any(p.roads); break;
    }
    if (t < 0) t = any(p.doors);
    if (t < 0) t = any(p.roads);
    return t < 0 ? p.plaza[0]! : t;
  }

  /** Spawn a settler at tile index (or -1 = role-based start spot). */
  private spawnHumanAtIndex(tileIndex: number, rng: Prng): Human {
    const W = this.map.width;
    const id = this.nextHumanId;
    const role = roleForId(id);
    let ti = tileIndex < 0 ? this.startTileFor(role, rng) : tileIndex;
    let tx = ti % W, tz = Math.floor(ti / W);
    if (!this.map.isWalkable(tx, tz)) {
      const t = this.map.nearestWalkable(tx, tz, 48) ?? this.map.nearestWalkable(this.centerTileX, this.centerTileZ, 64)!;
      tx = t.x; tz = t.z; ti = tz * W + tx;
    }
    const homes = this.pois.doors.length ? this.pois.doors : this.pois.plaza;
    const home = homes[(id - 1) % homes.length]!;
    this.nextHumanId++;
    const h = createHuman(id, role, tx, tz, home, this.map, rng, this.nameBase);
    if (role === "bonde" && this.pois.farms.includes(ti)) { h.activity = "working"; h.intent = "work"; h.timer = rng.nextRange(1, 6); }
    this.humans.push(h);
    return h;
  }

  private planNext(h: Human): void {
    const map = this.map, W = map.width;
    const cur = map.tileOf(h.x, h.z);
    for (let attempt = 0; attempt < 3; attempt++) {
      const d = decideNext(h, this.pois, this.aiRng);
      if (d.goal < 0) { h.intent = d.intent; h.goal = -1; this.arrive(h); return; }
      const path = map.findPath(cur.x, cur.z, d.goal % W, Math.floor(d.goal / W));
      if (!path) continue;
      h.goal = d.goal; h.intent = d.intent; h.path = path; h.pathPos = 0;
      if (!path.length) { this.arrive(h); return; }
      h.activity = h.carrying ? "carrying" : "walking";
      return;
    }
    // Nothing reachable right now: orient for a moment.
    h.intent = "idle"; h.activity = "idle";
    h.timer = 1 + this.aiRng.nextFloat();
  }

  private arrive(h: Human): void {
    const r = this.aiRng;
    h.path = []; h.pathPos = 0;
    switch (h.intent) {
      case "work": h.activity = "working"; h.timer = r.nextRange(8, 16); break;
      case "visit": h.activity = "working"; h.timer = r.nextRange(6, 12); break;
      case "deliver": h.carrying = false; h.activity = "idle"; h.timer = r.nextRange(0.6, 1.4); h.mood = clamp01(h.mood + 0.02); break;
      case "rest": h.activity = "resting"; h.timer = r.nextRange(5, 11); break;
      case "explore": h.activity = "idle"; h.timer = r.nextRange(1.5, 3.5); break;
      case "idle": h.activity = "idle"; h.timer = r.nextRange(1, 2.5); break;
    }
  }

  private updateHuman(h: Human, dt: number): void {
    if (h.blessed > 0) h.blessed = Math.max(0, h.blessed - dt / 20);
    if (h.panicT > 0) h.panicT = Math.max(0, h.panicT - dt);
    if (h.activity === "walking" || h.activity === "carrying") {
      const done = moveHuman(h, this.map, dt);
      if (done) {
        const t = this.map.tileOf(h.x, h.z);
        if (t.z * this.map.width + t.x === h.goal) this.arrive(h);
        else { h.activity = "idle"; h.intent = "idle"; h.timer = 0.3; }
      }
      return;
    }
    h.timer -= dt;
    if (h.activity === "resting") h.energy = clamp01(h.energy + 0.12 * dt);
    else if (h.activity === "working") h.energy = clamp01(h.energy - 0.006 * dt);
    else h.energy = clamp01(h.energy + 0.01 * dt);
    if (h.timer <= 0) {
      if (h.activity === "working" && h.intent === "work") h.carrying = true;
      this.planNext(h);
    }
  }

  private dailyUpdate(): void {
    this.totalDays++;
    this._day++;
    if (this._day > DAYS_PER_YEAR) {
      this._day = 1;
      this._year++;
    }
    const si = seasonIndexForDay(this._day);
    if (si !== this.seasonIdx) { this.seasonIdx = si; this.logSeason(SEASON_ORDER[si]!); }
    const mods = getSeasonModifiers(SEASON_ORDER[this.seasonIdx]!);
    // Production.
    const eraMult = ERA_PRODUCTION_MULT[this._era];
    const rainMult = this.rainBoost > 0 ? RAIN_FOOD_MULT : 1;
    const S = ECON_DAY_SCALE;
    let food = 0, wood = 0, stone = 0, faith = FAITH_REGEN_PER_DAY * S;
    for (const h of this.humans) {
      const eff = (0.55 + 0.45 * (h.energy + h.mood) * 0.5) * eraMult * S;
      const p = ROLE_PRODUCTION[h.role];
      food += p.food * eff * rainMult * mods.foodMult; wood += p.wood * eff * mods.woodMult; stone += p.stone * eff; faith += p.faith * eff;
    }
    // Consumption.
    const need = this.population * FOOD_PER_HUMAN_PER_DAY * S;
    const available = this.res.food + food;
    const ratio = need > 0 ? Math.min(1, available / need) : 1;
    this.res.food = Math.max(0, available - need);
    this.res.wood += wood;
    this.res.stone += stone;
    this.res.faith = Math.min(MAX_FAITH, this.res.faith + faith);
    this.yearTotals.food += food - need; this.yearTotals.wood += wood; this.yearTotals.stone += stone;
    if (this.rainBoost > 0) this.rainBoost--;
    // Per-human needs & mood.
    const plenty = clamp01(this.res.food / Math.max(1, need * 10));
    for (const h of this.humans) {
      h.food = clamp01(h.food - 0.2 + 0.3 * ratio);
      const target = 0.25 + 0.35 * h.food + 0.2 * h.energy + 0.15 * plenty + 0.25 * h.blessed + (h.activity === "resting" ? mods.restMoodBonus : 0);
      h.mood = clamp01(h.mood + (target - h.mood) * 0.1);
    }
    // Births.
    this.daysSinceBirth += S;
    if (this.daysSinceBirth >= ERA_BIRTH_INTERVAL_DAYS[this._era] && this.population < this.populationCap
      && this.res.food >= this.population * 0.6 + 12) {
      this.daysSinceBirth = 0;
      this.res.food -= 6;
      const pool = [...this.pois.plaza, ...this.pois.doors];
      const baby = this.spawnHumanAtIndex(pool[this.rng.nextInt(0, pool.length - 1)]!, this.rng);
      if (this.rng.chance(0.4)) this.log("population", pick(this.rng, TEXT.nugget.born(baby.name)));
    }
    this.namedEvent();
    this.checkMilestones();
    this.wildlifeChronicle();
    if (this._day === 30) this.seasonReport(); // end of autumn: harvest report
    this.checkEraProgress();
  }

  /** Every few days a named Nugget does something worth a chronicle line. */
  private namedEvent(): void {
    if (this.totalDays % 4 !== 0 || !this.humans.length || !this.rng.chance(0.55)) return;
    const h = this.humans[this.rng.nextInt(0, this.humans.length - 1)]!;
    const T = TEXT.nugget;
    const lines = h.role === "bonde" ? T.bonde(h.name, SEASON_ORDER[this.seasonIdx] === "autumn")
      : h.role === "bygger" ? T.bygger(h.name) : h.role === "samler" ? T.samler(h.name) : T.utforsker(h.name);
    this.log("settlement", pick(this.rng, lines));
  }

  private wildlifeChronicle(): void {
    const td = this.totalDays, W = TEXT.wildlife;
    if (td === 3 && this.animals.count("sheep")) this.log("settlement", pick(this.rng, W.sheep));
    else if (td === 7 && this.animals.count("deer")) this.log("settlement", pick(this.rng, W.deer));
    else if (td === 12 && this.animals.count("bird")) this.log("settlement", pick(this.rng, W.birds));
    else if (td > 12 && td % 75 === 0) {
      const all = [...W.sheep, ...W.deer, ...W.birds];
      this.log("settlement", pick(this.rng, all));
    }
  }

  private checkMilestones(): void {
    while (this.milestoneIdx < POPULATION_MILESTONES.length && this.population >= POPULATION_MILESTONES[this.milestoneIdx]!) {
      this.log("population", pick(this.rng, TEXT.population(POPULATION_MILESTONES[this.milestoneIdx]!)));
      this.milestoneIdx++;
    }
  }

  private seasonReport(): void {
    const s = this.yearTotals, pop = Math.max(1, this.population);
    if (s.food > pop * 3 * ECON_DAY_SCALE) this.log("harvest", pick(this.rng, this.layout.docks.length && this.rng.chance(0.4) ? TEXT.fishing : TEXT.harvestGood));
    else if (s.wood > pop * 4 * ECON_DAY_SCALE) this.log("harvest", pick(this.rng, TEXT.forestry));
    else if (s.stone > pop * 3 * ECON_DAY_SCALE) this.log("harvest", pick(this.rng, TEXT.quarry));
    else if (s.food < 0) this.log("harvest", pick(this.rng, TEXT.leanSeason));
    this.yearTotals = { food: 0, wood: 0, stone: 0 };
  }
}

/** Create a deterministic Astro simulation for a generated settlement. */
export function createAstroSimulation(options: AstroSimOptions): AstroSimulation {
  return new AstroSimulation(options);
}
