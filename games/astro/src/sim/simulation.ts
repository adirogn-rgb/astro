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
  GOD_POWER_META, RAIN_BOOST_DAYS, RAIN_FOOD_MULT, TERRAIN_POWER_HEIGHT, computeTerrainDelta,
} from "./godPowers.js";
import { chooseGoal, createHuman, moveHuman, roleForId, toRenderData, type Human, type PoiSet } from "./humans.js";
import {
  DAYS_PER_YEAR, DEFAULT_RESOURCES, ERA_BIRTH_INTERVAL_DAYS, ERA_CAP_MULT, ERA_PRODUCTION_MULT, ERA_REQUIREMENTS,
  FAITH_REGEN_PER_DAY, FIXED_DT, FOOD_PER_HUMAN_PER_DAY, MAX_FAITH, MAX_POPULATION, MAX_TICKS_PER_STEP,
  ROLE_PRODUCTION, SIM_HZ, TICKS_PER_DAY,
  type AstroSimOptions, type ChronicleCategory, type ChronicleEntry, type GodPowerEffect, type GodPowerId,
  type GodPowerResult, type HumanRenderData, type SimEra, type SimResources, type SimSnapshot, type TimeScale,
} from "./types.js";
import { WalkMap } from "./walkMap.js";

const POPULATION_MILESTONES = [25, 35, 50, 75, 100, 150, 200];
const SEASON_DAYS = 60;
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
  private season = { food: 0, wood: 0, stone: 0 };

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
    this.res = { ...DEFAULT_RESOURCES, ...(options.resources ?? {}) };
    this.centerTileX = options.layout.centerTile.x;
    this.centerTileZ = options.layout.centerTile.z;
    this.pois = this.collectPois();

    let lotCap = 0;
    for (const lot of options.layout.lots) lotCap += LOT_CAPACITY[lot.buildingType] ?? 2;
    this.baseCap = Math.max(28, Math.min(36, lotCap));

    const lotsBonus = Math.min(4, Math.floor(options.layout.lots.length / 6));
    const wanted = options.initialPopulation ?? 16 + (this.seed % 5) + lotsBonus;
    const n = Math.max(16, Math.min(24, Math.round(wanted)));
    const spawnPool = [...this.pois.plaza, ...this.pois.doors];
    for (let i = 0; i < n; i++) {
      const t = spawnPool.length ? spawnPool[i % spawnPool.length]! : this.pois.plaza[0] ?? -1;
      this.spawnHumanAtIndex(t, this.rng);
    }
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
    if (this._tick % TICKS_PER_DAY === 0) this.dailyUpdate();
    const now = this.simTime;
    if (this.effects.length) this.effects = this.effects.filter((e) => now < e.startedAt + e.duration - 1e-9);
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
      && this.res.stone >= req.stone && this.totalDays >= req.minDays) {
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
        this.log("god_power", pick(this.rng, TEXT.god.bless));
        break;
      }
      case "rain": {
        this.rainBoost = Math.max(this.rainBoost, RAIN_BOOST_DAYS);
        this.res.food += 10;
        this.log("god_power", pick(this.rng, TEXT.god.rain));
        break;
      }
      case "raise_land":
      case "lower_land": {
        const dh = power === "raise_land" ? TERRAIN_POWER_HEIGHT : -TERRAIN_POWER_HEIGHT;
        const delta = computeTerrainDelta(worldX, worldZ, meta.radiusTiles, dh, ts, map.width, map.depth);
        const waterChanged = map.applyHeightDeltas(delta.tileDeltas);
        this.resettleHumans(waterChanged);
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
      if (waterChanged && h.state === "walking") { h.path = []; h.pathPos = 0; h.state = "working"; h.timer = 0.2; }
    }
  }

  // ---------------------------------------------------------------------------
  // Read API
  // ---------------------------------------------------------------------------

  getHumans(): readonly HumanRenderData[] { return this.humans.map(toRenderData); }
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
      chronicle: this.chronicle.copy(),
      effects: this.effects.map((e) => ({ ...e })),
      rainBoostRemaining: this.rainBoost,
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
    const plaza: number[] = [], doors: number[] = [], farms: number[] = [], docks: number[] = [], roads: number[] = [];
    for (let z = L.plaza.z; z < L.plaza.z + L.plaza.depth; z++)
      for (let x = L.plaza.x; x < L.plaza.x + L.plaza.width; x++) if (map.isWalkable(x, z)) plaza.push(idx(x, z));
    if (!plaza.length) {
      const t = map.nearestWalkable(L.centerTile.x, L.centerTile.z, 48);
      if (t) plaza.push(idx(t.x, t.z));
    }
    for (const lot of L.lots) {
      if (lot.buildingType === "farm") {
        const f = lot.footprint;
        for (let z = f.z; z < f.z + f.depth; z++) for (let x = f.x; x < f.x + f.width; x++) if (map.isWalkable(x, z)) farms.push(idx(x, z));
      } else if (map.isWalkable(lot.doorTile.x, lot.doorTile.z)) doors.push(idx(lot.doorTile.x, lot.doorTile.z));
    }
    for (const d of L.docks) if (map.isWalkable(d.accessTile.x, d.accessTile.z)) docks.push(idx(d.accessTile.x, d.accessTile.z));
    const g = L.grid;
    for (let i = 0; i < g.occupancyMask.length; i++) {
      if (!(g.occupancyMask[i]! & (OccupancyFlag.ROAD | OccupancyFlag.BRIDGE))) continue;
      const x = i % W, z = (i - x) / W;
      if (map.isWalkable(x, z)) roads.push(i);
    }
    if (!plaza.length) throw new Error("AstroSimulation: settlement has no walkable plaza or land");
    return { plaza, doors, farms, docks, roads };
  }

  private spawnHumanAtIndex(tileIndex: number, rng: Prng): Human {
    const W = this.map.width;
    let tx = tileIndex % W, tz = Math.floor(tileIndex / W);
    if (tileIndex < 0 || !this.map.isWalkable(tx, tz)) {
      const t = this.map.nearestWalkable(tileIndex < 0 ? this.centerTileX : tx, tileIndex < 0 ? this.centerTileZ : tz, 48)!;
      tx = t.x; tz = t.z;
    }
    const homes = this.pois.doors.length ? this.pois.doors : this.pois.plaza;
    const home = homes[(this.nextHumanId - 1) % homes.length]!;
    const h = createHuman(this.nextHumanId, roleForId(this.nextHumanId++), tx, tz, home, this.map, rng);
    // Jittered spawn must still be on a safe tile.
    if (!this.map.isWalkableWorld(h.x, h.z)) { h.x = tx * this.map.tileSize; h.z = tz * this.map.tileSize; h.safeX = h.x; h.safeZ = h.z; h.y = this.map.surfaceY(h.x, h.z); }
    this.humans.push(h);
    return h;
  }

  private planNext(h: Human): void {
    const map = this.map, W = map.width;
    const cur = map.tileOf(h.x, h.z);
    const wantsRest = h.energy < 0.3;
    for (let attempt = 0; attempt < 3; attempt++) {
      const goal = wantsRest && attempt === 0 ? h.home
        : chooseGoal(h, map, this.pois, this.aiRng, this.centerTileX, this.centerTileZ);
      if (goal < 0) continue;
      const path = map.findPath(cur.x, cur.z, goal % W, Math.floor(goal / W));
      if (!path) continue;
      h.goal = goal; h.path = path; h.pathPos = 0;
      if (!path.length) { this.arrive(h); return; }
      h.state = "walking";
      return;
    }
    // Nothing reachable right now: idle briefly in place (local work).
    h.state = "working";
    h.timer = 1 + this.aiRng.nextFloat();
  }

  private arrive(h: Human): void {
    h.path = []; h.pathPos = 0;
    if (h.goal === h.home && h.energy < 0.5) { h.state = "resting"; h.timer = this.aiRng.nextRange(3, 6); }
    else { h.state = "working"; h.timer = this.aiRng.nextRange(1.5, 4.5); }
  }

  private updateHuman(h: Human, dt: number): void {
    if (h.blessed > 0) h.blessed = Math.max(0, h.blessed - dt / 20);
    if (h.state === "walking") {
      const done = moveHuman(h, this.map, dt);
      if (done) {
        const t = this.map.tileOf(h.x, h.z);
        if (t.z * this.map.width + t.x === h.goal) this.arrive(h);
        else { h.state = "working"; h.timer = 0.3; }
      }
      return;
    }
    h.timer -= dt;
    if (h.state === "resting") h.energy = clamp01(h.energy + 0.12 * dt);
    else h.energy = clamp01(h.energy - 0.006 * dt);
    if (h.timer <= 0) this.planNext(h);
  }

  private dailyUpdate(): void {
    this.totalDays++;
    this._day++;
    if (this._day > DAYS_PER_YEAR) {
      this._day = 1;
      this._year++;
      this.log("settlement", TEXT.newYear(this._year));
    }
    // Production.
    const eraMult = ERA_PRODUCTION_MULT[this._era];
    const rainMult = this.rainBoost > 0 ? RAIN_FOOD_MULT : 1;
    let food = 0, wood = 0, stone = 0, faith = FAITH_REGEN_PER_DAY;
    for (const h of this.humans) {
      const eff = (0.55 + 0.45 * (h.energy + h.mood) * 0.5) * eraMult;
      const p = ROLE_PRODUCTION[h.role];
      food += p.food * eff * rainMult; wood += p.wood * eff; stone += p.stone * eff; faith += p.faith * eff;
    }
    // Consumption.
    const need = this.population * FOOD_PER_HUMAN_PER_DAY;
    const available = this.res.food + food;
    const ratio = need > 0 ? Math.min(1, available / need) : 1;
    this.res.food = Math.max(0, available - need);
    this.res.wood += wood;
    this.res.stone += stone;
    this.res.faith = Math.min(MAX_FAITH, this.res.faith + faith);
    this.season.food += food - need; this.season.wood += wood; this.season.stone += stone;
    if (this.rainBoost > 0) this.rainBoost--;
    // Per-human needs & mood.
    const plenty = clamp01(this.res.food / Math.max(1, need * 10));
    for (const h of this.humans) {
      h.food = clamp01(h.food - 0.2 + 0.3 * ratio);
      const target = 0.25 + 0.35 * h.food + 0.2 * h.energy + 0.15 * plenty + 0.25 * h.blessed;
      h.mood = clamp01(h.mood + (target - h.mood) * 0.1);
    }
    // Births.
    this.daysSinceBirth++;
    if (this.daysSinceBirth >= ERA_BIRTH_INTERVAL_DAYS[this._era] && this.population < this.populationCap
      && this.res.food >= this.population * 0.6 + 12) {
      this.daysSinceBirth = 0;
      this.res.food -= 6;
      const pool = [...this.pois.plaza, ...this.pois.doors];
      this.spawnHumanAtIndex(pool[this.rng.nextInt(0, pool.length - 1)]!, this.rng);
    }
    this.checkMilestones();
    if (this.totalDays % SEASON_DAYS === 0) this.seasonReport();
    this.checkEraProgress();
  }

  private checkMilestones(): void {
    while (this.milestoneIdx < POPULATION_MILESTONES.length && this.population >= POPULATION_MILESTONES[this.milestoneIdx]!) {
      this.log("population", pick(this.rng, TEXT.population(POPULATION_MILESTONES[this.milestoneIdx]!)));
      this.milestoneIdx++;
    }
  }

  private seasonReport(): void {
    const s = this.season, pop = Math.max(1, this.population);
    if (s.food > pop * 4) this.log("harvest", pick(this.rng, this.layout.docks.length && this.rng.chance(0.4) ? TEXT.fishing : TEXT.harvestGood));
    else if (s.wood > pop * 6) this.log("harvest", pick(this.rng, TEXT.forestry));
    else if (s.stone > pop * 4) this.log("harvest", pick(this.rng, TEXT.quarry));
    else if (s.food < 0) this.log("harvest", pick(this.rng, TEXT.leanSeason));
    this.season = { food: 0, wood: 0, stone: 0 };
  }
}

/** Create a deterministic Astro simulation for a generated settlement. */
export function createAstroSimulation(options: AstroSimOptions): AstroSimulation {
  return new AstroSimulation(options);
}
