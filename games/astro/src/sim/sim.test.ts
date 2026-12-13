import { describe, expect, it } from "vitest";
import { OccupancyFlag, Terrain, generateDemoSettlement, generateWorld, type SettlementLayout } from "@astro/engine-world";
import {
  DAYS_PER_SEASON, DAYS_PER_YEAR, GLOBE_LANDING_SITES, SEASON_LABELS_NB, SEASON_MODIFIERS, SEASON_ORDER,
  computeSeasonState, getSeasonModifiers, seasonForYearProgress, seasonIndexForDay, type SeasonId,
  ERA_REQUIREMENTS, GOD_POWER_COSTS, MAX_SHEEP, NUGGET_NAMES, SIM_HZ, type AnimalKind, type AnimalSpecies, GOD_POWER_IDS, GOD_POWER_META, MAX_CHRONICLE_ENTRIES, TICKS_PER_DAY,
  createAstroSimulation, type AstroSimulation, type GodPowerId, type SimSnapshot,
} from "../index.js";

const world = generateWorld({ seed: 1234 });
const layoutA = generateDemoSettlement(world.terrain, 7);
const layoutB = generateDemoSettlement(world.terrain, 42);
const ts = layoutA.grid.tileSize;
const NB = /[a-zæøåA-ZÆØÅ]/;

/** Off-bridge water check against the authoritative SpatialGrid (unchanged terrain). */
function inWaterOffBridge(layout: SettlementLayout, s: SimSnapshot): number {
  let bad = 0;
  for (const h of s.humans) {
    const tx = Math.round(h.x / ts), tz = Math.round(h.z / ts);
    if (!layout.grid.inBounds(tx, tz)) { bad++; continue; }
    if (layout.grid.isWater(tx, tz) && !layout.grid.hasFlag(tx, tz, OccupancyFlag.BRIDGE)) bad++;
  }
  return bad;
}

function center(layout: SettlementLayout): { x: number; z: number } {
  return { x: layout.center.x, z: layout.center.z };
}

function runScript(sim: AstroSimulation, layout: SettlementLayout): void {
  const c = center(layout);
  sim.stepTicks(150);
  sim.applyGodPower("spawn_humans", c.x + 2, c.z + 1);
  sim.stepTicks(100);
  sim.applyGodPower("bless", c.x, c.z);
  sim.applyGodPower("rain", c.x, c.z);
  sim.stepTicks(100);
  sim.applyGodPower("raise_land", c.x + 6 * ts, c.z - 5 * ts);
  sim.applyGodPower("lower_land", c.x - 6 * ts, c.z + 5 * ts);
  sim.stepTicks(150);
}

describe("AstroSimulation — determinism", () => {
  it("same layout + seed + god-power sequence gives identical snapshots", () => {
    const a = createAstroSimulation({ layout: layoutA, seed: 99 });
    const b = createAstroSimulation({ layout: layoutA, seed: 99 });
    a.stepTicks(400); b.stepTicks(400);
    expect(a.getSnapshot()).toEqual(b.getSnapshot());
    runScript(a, layoutA); runScript(b, layoutA);
    const sa = a.getSnapshot(), sb = b.getSnapshot();
    expect(sa).toEqual(sb);
    expect(JSON.stringify(sa)).toBe(JSON.stringify(sb));
    expect(sa.tick).toBe(900);
  });

  it("different seeds diverge", () => {
    const a = createAstroSimulation({ layout: layoutA, seed: 1 });
    const b = createAstroSimulation({ layout: layoutA, seed: 2 });
    a.stepTicks(200); b.stepTicks(200);
    expect(JSON.stringify(a.getSnapshot().humans)).not.toBe(JSON.stringify(b.getSnapshot().humans));
  });
});

describe("AstroSimulation — humans", () => {
  for (const [name, layout] of [["A", layoutA], ["B", layoutB]] as const) {
    it("spawns 16–24 settlers that move and never stand in water off a bridge (layout " + name + ")", () => {
      const sim = createAstroSimulation({ layout });
      const s0 = sim.getSnapshot();
      expect(s0.population).toBeGreaterThanOrEqual(16);
      expect(s0.population).toBeLessThanOrEqual(24);
      expect(s0.humans.length).toBe(s0.population);
      expect(inWaterOffBridge(layout, s0)).toBe(0);
      for (const h of s0.humans) {
        expect(["samler", "bonde", "bygger", "utforsker"]).toContain(h.role);
        for (const v of [h.energy, h.food, h.mood]) { expect(v).toBeGreaterThanOrEqual(0); expect(v).toBeLessThanOrEqual(1); }
      }
      for (let t = 0; t < 600; t++) {
        sim.stepTick();
        if (t % 10 === 0) expect(inWaterOffBridge(layout, sim.getSnapshot())).toBe(0);
      }
      const s1 = sim.getSnapshot();
      expect(inWaterOffBridge(layout, s1)).toBe(0);
      for (const h of s1.humans) {
        expect(sim.isWalkableTile(Math.round(h.x / ts), Math.round(h.z / ts))).toBe(true);
        expect(Number.isFinite(h.y)).toBe(true);
      }
      const before = new Map(s0.humans.map((h) => [h.id, h]));
      let moved = 0, phased = 0;
      for (const h of s1.humans) {
        const b = before.get(h.id);
        if (!b) continue;
        if (Math.hypot(h.x - b.x, h.z - b.z) > 0.5 * ts) moved++;
        if (h.walkPhase !== b.walkPhase) phased++;
      }
      expect(moved).toBe(s0.population);
      expect(phased).toBe(s0.population);
      expect(s1.humans.some((h) => h.state === "walking")).toBe(true);
    });
  }

  it("initialPopulation is clamped to 16..24", () => {
    expect(createAstroSimulation({ layout: layoutA, initialPopulation: 3 }).population).toBe(16);
    expect(createAstroSimulation({ layout: layoutA, initialPopulation: 99 }).population).toBe(24);
    expect(createAstroSimulation({ layout: layoutA, initialPopulation: 20 }).population).toBe(20);
  });
});

describe("AstroSimulation — clock & timeScale", () => {
  it("timeScale 0 freezes, 1/2/4 run exactly 1x/2x/4x ticks per step", () => {
    const sim = createAstroSimulation({ layout: layoutA });
    sim.setTimeScale(0);
    const frozen = sim.getSnapshot();
    expect(sim.step(0.5)).toBe(0);
    expect(sim.getSnapshot()).toEqual(frozen);
    sim.setTimeScale(1);
    expect(sim.step(0.1)).toBe(2);
    sim.setTimeScale(2);
    expect(sim.step(0.1)).toBe(4);
    sim.setTimeScale(4);
    expect(sim.step(0.1)).toBe(8);
    expect(sim.tick).toBe(14);
    // Fractional accumulation: 3 x 1/60 s at 1x = 1 tick.
    sim.setTimeScale(1);
    let n = 0;
    for (let i = 0; i < 3; i++) n += sim.step(1 / 60);
    expect(n).toBe(1);
    // Spiral-of-death guard.
    expect(sim.step(10)).toBe(40);
  });

  it("advances day/year deterministically", () => {
    const sim = createAstroSimulation({ layout: layoutA });
    expect(sim.getSnapshot().year).toBe(1);
    expect(sim.getSnapshot().day).toBe(1);
    sim.stepTicks(TICKS_PER_DAY * 10);
    expect(sim.getSnapshot().day).toBe(11);
    sim.stepTicks(TICKS_PER_DAY * 30);
    const s = sim.getSnapshot();
    expect(s.year).toBe(2);
    expect(s.day).toBe(1);
    expect(s.simTime).toBeCloseTo(s.tick / 20, 9);
  });
});

describe("AstroSimulation — resources & growth", () => {
  it("produces food/wood/stone/faith and grows the population up to the cap", () => {
    const sim = createAstroSimulation({ layout: layoutA, autoEra: false });
    const s0 = sim.getSnapshot();
    sim.stepTicks(TICKS_PER_DAY * 40);
    const s1 = sim.getSnapshot();
    expect(s1.resources.wood).toBeGreaterThan(s0.resources.wood);
    expect(s1.resources.stone).toBeGreaterThan(s0.resources.stone);
    expect(s1.resources.faith).toBeGreaterThan(s0.resources.faith);
    expect(s1.resources.food).not.toBe(s0.resources.food);
    expect(s1.population).toBeGreaterThan(s0.population);
    let sawPopulationLine = s1.chronicle.some((e) => e.category === "population");
    for (let d = 0; d < 200; d++) {
      sim.stepTicks(TICKS_PER_DAY);
      if (sim.getChronicle().some((e) => e.category === "population")) sawPopulationLine = true;
    }
    const s2 = sim.getSnapshot();
    expect(s2.population).toBe(s2.populationCap);
    expect(s2.era).toBe("stone");
    expect(sawPopulationLine).toBe(true);
  });
});

describe("AstroSimulation — eras", () => {
  it("progresses stone → medieval → modern automatically", () => {
    const sim = createAstroSimulation({ layout: layoutA });
    const capStone = sim.populationCap;
    // ERA_REQUIREMENTS.minDays is in legacy days of 10 ticks (economy is scaled with ECON_DAY_SCALE).
    sim.stepTicks(ERA_REQUIREMENTS.medieval.minDays * 10 - 60);
    expect(sim.era).toBe("stone");
    let ticks = 0;
    while (sim.era === "stone" && ticks < 4000) { sim.stepTick(); ticks++; }
    expect(sim.era).toBe("medieval");
    const eraTexts: string[] = sim.getChronicle().filter((e) => e.category === "era").map((e) => e.text);
    expect(sim.populationCap).toBeGreaterThan(capStone);
    while (sim.era === "medieval" && ticks < 12000) { sim.stepTick(); ticks++; }
    expect(sim.era).toBe("modern");
    eraTexts.push(...sim.getChronicle().filter((e) => e.category === "era").map((e) => e.text));
    expect(eraTexts).toContain("Landsbyen trer inn i Middelalderen! Steinhus, kirker og brosteinsgater tar form.");
    expect(eraTexts.some((t) => t.startsWith("Landsbyen trer inn i Moderne tid!"))).toBe(true);
  });

  it("supports manual setEra override with a chronicle entry", () => {
    const sim = createAstroSimulation({ layout: layoutA });
    const cap = sim.populationCap;
    const n = sim.getChronicle().length;
    sim.setEra("modern");
    expect(sim.era).toBe("modern");
    expect(sim.populationCap).toBeGreaterThan(cap);
    const last = sim.getChronicle().at(-1)!;
    expect(last.category).toBe("era");
    expect(last.text).toMatch(/Moderne tid/);
    sim.setEra("modern");
    expect(sim.getChronicle().length).toBe(n + 1);
    expect(createAstroSimulation({ layout: layoutA, era: "medieval" }).era).toBe("medieval");
  });
});

describe("AstroSimulation — god powers & chronicle", () => {
  it("exports cheap costs and Norwegian metadata for all six powers", () => {
    expect(GOD_POWER_IDS.length).toBe(6);
    for (const id of GOD_POWER_IDS) {
      expect(GOD_POWER_COSTS[id]).toBe(GOD_POWER_META[id].cost);
      expect(GOD_POWER_COSTS[id]).toBeGreaterThanOrEqual(8);
      expect(GOD_POWER_COSTS[id]).toBeLessThanOrEqual(18);
      expect(GOD_POWER_META[id].name).toMatch(NB);
    }
  });

  it("every power spends faith, returns its effect data and the effect expires", () => {
    const sim = createAstroSimulation({ layout: layoutA });
    const c = center(layoutA);
    sim.stepTicks(20);
    for (const id of GOD_POWER_IDS) {
      const faith = sim.getSnapshot().resources.faith;
      const chron = sim.getChronicle().at(-1)!.id;
      const pop = sim.population;
      const r = sim.applyGodPower(id, c.x + 1 * ts, c.z + 1 * ts);
      expect(r.ok).toBe(true);
      expect(r.power).toBe(id);
      expect(r.cost).toBe(GOD_POWER_COSTS[id]);
      expect(sim.getSnapshot().resources.faith).toBeCloseTo(faith - GOD_POWER_COSTS[id], 6);
      expect(r.effect).toBeDefined();
      expect(r.effect!.type).toBe(id);
      expect(r.effect!.duration).toBe(GOD_POWER_META[id].duration);
      expect(sim.getActiveEffects().some((e) => e.id === r.effect!.id)).toBe(true);
      const entry = sim.getChronicle().at(-1)!;
      expect(entry.id).toBeGreaterThan(chron);
      expect(entry.category).toBe("god_power");
      expect(entry.text).toMatch(NB);
      if (id === "spawn_humans") {
        expect(r.spawnedHumanIds!.length).toBeGreaterThanOrEqual(3);
        expect(r.spawnedHumanIds!.length).toBeLessThanOrEqual(4);
        expect(sim.population).toBe(pop + r.spawnedHumanIds!.length);
        expect(inWaterOffBridge(layoutA, sim.getSnapshot())).toBe(0);
      }
      if (id === "rain") expect(sim.getSnapshot().rainBoostRemaining).toBeGreaterThan(0);
      if (id === "raise_land" || id === "lower_land") {
        const d = r.terrainDelta!;
        expect(d.tileDeltas.length).toBeGreaterThan(10);
        const sign = id === "raise_land" ? 1 : -1;
        for (const t of d.tileDeltas) expect(Math.sign(t.delta)).toBe(sign);
        const peak = Math.max(...d.tileDeltas.map((t) => Math.abs(t.delta)));
        expect(peak).toBeLessThanOrEqual(Math.abs(d.deltaHeight) + 1e-9);
        expect(peak).toBeGreaterThan(Math.abs(d.deltaHeight) * 0.8);
      }
      sim.stepTicks(Math.ceil(GOD_POWER_META[id].duration * 20) + 1);
      expect(sim.getActiveEffects().some((e) => e.id === r.effect!.id)).toBe(false);
    }
  });

  it("bless raises mood of nearby settlers", () => {
    const sim = createAstroSimulation({ layout: layoutA });
    const h = sim.getHumans()[0]!;
    const before = sim.getHumans().filter((x) => Math.hypot(x.x - h.x, x.z - h.z) < 3 * ts).map((x) => x.mood);
    sim.applyGodPower("bless", h.x, h.z);
    const after = sim.getHumans().filter((x) => before.length && Math.hypot(x.x - h.x, x.z - h.z) < 3 * ts).map((x) => x.mood);
    expect(after.reduce((a, b) => a + b, 0)).toBeGreaterThan(before.reduce((a, b) => a + b, 0));
  });

  it("lowering land under settlers keeps everyone on dry land or bridges", () => {
    const sim = createAstroSimulation({ layout: layoutA, resources: { faith: 200 } });
    for (let i = 0; i < 6; i++) {
      const h = sim.getHumans()[i]!;
      const r = sim.applyGodPower("lower_land", h.x, h.z);
      expect(r.ok).toBe(true);
      for (const p of sim.getHumans()) expect(sim.isWalkableTile(Math.round(p.x / ts), Math.round(p.z / ts))).toBe(true);
      sim.stepTicks(30);
    }
    sim.stepTicks(300);
    for (const p of sim.getHumans()) expect(sim.isWalkableTile(Math.round(p.x / ts), Math.round(p.z / ts))).toBe(true);
  });

  it("fails cleanly on insufficient faith or invalid location", () => {
    const sim = createAstroSimulation({ layout: layoutA, resources: { faith: 5 } });
    const c = center(layoutA);
    const snap = sim.getSnapshot();
    for (const id of GOD_POWER_IDS as readonly GodPowerId[]) {
      const r = sim.applyGodPower(id, c.x, c.z);
      expect(r).toEqual({ ok: false, reason: "insufficient_faith", power: id, cost: 0 });
    }
    expect(sim.getSnapshot()).toEqual(snap);
    const rich = createAstroSimulation({ layout: layoutA });
    const bad = rich.applyGodPower("bless", -1000, -1000);
    expect(bad.ok).toBe(false);
    expect(bad.reason).toBe("invalid_location");
    expect(bad.cost).toBe(0);
  });

  it("chronicle is Norwegian and a ring buffer of max 40 entries", () => {
    const sim = createAstroSimulation({ layout: layoutA, resources: { faith: 250 } });
    const first = sim.getChronicle()[0]!;
    expect(first.category).toBe("founding");
    expect(first.year).toBe(1);
    expect(first.text).toMatch(/bosetter|mennesker/);
    const c = center(layoutA);
    for (let i = 0; i < 30; i++) { sim.applyGodPower(i % 2 ? "rain" : "bless", c.x, c.z); sim.stepTicks(5); }
    sim.stepTicks(TICKS_PER_DAY * 400);
    const ch = sim.getChronicle();
    expect(ch.length).toBe(MAX_CHRONICLE_ENTRIES);
    expect(ch[0]!.category).not.toBe("founding");
    for (let i = 1; i < ch.length; i++) expect(ch[i]!.id).toBe(ch[i - 1]!.id + 1);
    for (const e of ch) {
      expect(e.text.length).toBeGreaterThan(10);
      expect(e.text).not.toMatch(/undefined|NaN/);
    }
    expect(ch.some((e) => /[æøå]/.test(e.text))).toBe(true);
  });
});


// ---------------------------------------------------------------------------
// Humans 2.0 (activities, variants, spread) and wildlife
// ---------------------------------------------------------------------------

const angDiff = (a: number, b: number): number => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
const syncState = { walking: "walking", carrying: "walking", working: "working", resting: "resting", idle: "resting" } as const;

describe("AstroSimulation — humans 2.0", () => {
  it("gives every settler a variant 0..7, a coherent activity/state pair and a spread of looks", () => {
    const sim = createAstroSimulation({ layout: layoutA });
    for (let t = 0; t < 400; t++) {
      sim.stepTick();
      if (t % 40 !== 0) continue;
      for (const h of sim.getHumans()) {
        expect(Number.isInteger(h.variant)).toBe(true);
        expect(h.variant).toBeGreaterThanOrEqual(0);
        expect(h.variant).toBeLessThanOrEqual(7);
        expect(h.state).toBe(syncState[h.activity]);
      }
    }
    sim.applyGodPower("spawn_humans", layoutA.center.x, layoutA.center.z);
    expect(new Set(sim.getHumans().map((h) => h.variant)).size).toBeGreaterThanOrEqual(5);
  });

  it("runs real role routines: walking, working, carrying and resting all occur", () => {
    const sim = createAstroSimulation({ layout: layoutA });
    const seen = new Set<string>();
    const carriers = new Set<string>();
    const workers = new Set<string>();
    for (let t = 0; t < 2400; t++) {
      sim.stepTick();
      if (t % 5 !== 0) continue;
      for (const h of sim.getHumans()) {
        seen.add(h.activity);
        if (h.activity === "carrying") carriers.add(h.role);
        if (h.activity === "working") workers.add(h.role);
      }
    }
    for (const a of ["walking", "working", "carrying", "resting", "idle"]) expect(seen.has(a)).toBe(true);
    expect([...carriers].every((r) => r === "bonde" || r === "samler")).toBe(true);
    expect(carriers.has("bonde") || carriers.has("samler")).toBe(true);
    expect(workers.has("bygger")).toBe(true);
    expect(workers.has("bonde")).toBe(true);
  });

  for (const [name, layout] of [["A", layoutA], ["B", layoutB]] as const) {
    it("spreads settlers over the village instead of clumping at the plaza (layout " + name + ")", () => {
      const sim = createAstroSimulation({ layout });
      const c = layout.center;
      const nearCenter = (list: readonly { x: number; z: number }[]): number =>
        list.filter((h) => Math.hypot(h.x - c.x, h.z - c.z) < 4 * ts).length / list.length;
      const cellsOf = (list: readonly { x: number; z: number }[]): number =>
        new Set(list.map((h) => Math.floor(h.x / (4 * ts)) + "," + Math.floor(h.z / (4 * ts)))).size;
      const s0 = sim.getHumans();
      expect(nearCenter(s0)).toBeLessThan(0.5);
      expect(cellsOf(s0)).toBeGreaterThanOrEqual(6);
      let closePairs = 0, samples = 0;
      for (let t = 0; t < 600; t++) {
        sim.stepTick();
        if (t % 10 !== 0) continue;
        const hs = sim.getHumans();
        samples++;
        for (let i = 0; i < hs.length; i++) for (let j = i + 1; j < hs.length; j++) {
          if (Math.hypot(hs[i]!.x - hs[j]!.x, hs[i]!.z - hs[j]!.z) < 0.4 * ts) closePairs++;
        }
      }
      const s1 = sim.getHumans();
      expect(nearCenter(s1)).toBeLessThan(0.4);
      expect(cellsOf(s1)).toBeGreaterThanOrEqual(10);
      expect(closePairs / samples).toBeLessThan(1);
      expect(inWaterOffBridge(layout, sim.getSnapshot())).toBe(0);
    });
  }
});

describe("AstroSimulation — wildlife", () => {
  const onDryLand = (layout: SettlementLayout, a: { x: number; z: number }): boolean => {
    const tx = Math.round(a.x / ts), tz = Math.round(a.z / ts);
    return layout.grid.inBounds(tx, tz) && !layout.grid.isWater(tx, tz) && !layout.grid.hasFlag(tx, tz, OccupancyFlag.BUILDING);
  };

  for (const [name, layout] of [["A", layoutA], ["B", layoutB]] as const) {
    it("starts with 10–16 sheep, 6–10 deer and 8–12 birds; land animals never enter water (layout " + name + ")", () => {
      const sim = createAstroSimulation({ layout });
      const a0 = sim.getAnimals();
      const count = (sp: string): number => a0.filter((a) => a.species === sp).length;
      expect(count("sheep")).toBeGreaterThanOrEqual(10);
      expect(count("sheep")).toBeLessThanOrEqual(16);
      expect(count("deer")).toBeGreaterThanOrEqual(6);
      expect(count("deer")).toBeLessThanOrEqual(10);
      expect(count("bird")).toBeGreaterThanOrEqual(8);
      expect(count("bird")).toBeLessThanOrEqual(12);
      expect(sim.getSnapshot().animalCount).toBe(a0.length);
      expect(new Set(a0.map((a) => a.id)).size).toBe(a0.length);
      const states = new Set<string>();
      const lastPhase = new Map<number, number>(a0.map((a) => [a.id, a.phase]));
      let moved = 0;
      const start = new Map(a0.map((a) => [a.id, a]));
      for (let t = 0; t < 600; t++) {
        sim.stepTick();
        const as = sim.getAnimals();
        for (const a of as) {
          states.add(a.species + ":" + a.state);
          if (a.species === "bird") {
            expect(a.state).toBe("flying");
            expect(a.phase).toBeGreaterThan(lastPhase.get(a.id)!);
            const ground = layout.grid.sampleHeight(a.x / ts, a.z / ts);
            expect(a.y).toBeGreaterThanOrEqual(Math.max(layout.grid.seaLevel, ground + 4) + 3.9);
            expect(a.y).toBeLessThan(Math.max(layout.grid.seaLevel, ground + 4) + 22);
          } else if (a.species === "fish" || a.species === "whale") {
            expect(a.state).toBe("swimming");
          } else {
            expect(onDryLand(layout, a)).toBe(true);
            expect(["grazing", "walking", "resting"]).toContain(a.state);
          }
          expect(Number.isFinite(a.y) && Number.isFinite(a.yaw)).toBe(true);
          lastPhase.set(a.id, a.phase);
        }
      }
      for (const a of sim.getAnimals()) {
        const b = start.get(a.id)!;
        if (Math.hypot(a.x - b.x, a.z - b.z) > 0.5 * ts) moved++;
      }
      expect(moved).toBeGreaterThanOrEqual(a0.length - 6);
      expect(states.has("sheep:grazing") && states.has("sheep:walking")).toBe(true);
      expect(states.has("deer:grazing") || states.has("deer:resting")).toBe(true);
    });
  }

  it("birds face their flight direction and fly over both water and land", () => {
    const sim = createAstroSimulation({ layout: layoutA });
    sim.stepTicks(10);
    const a = sim.getAnimals().filter((x) => x.species === "bird");
    sim.stepTick();
    const b = sim.getAnimals().filter((x) => x.species === "bird");
    for (let i = 0; i < a.length; i++) {
      const dx = b[i]!.x - a[i]!.x, dz = b[i]!.z - a[i]!.z;
      expect(Math.hypot(dx, dz)).toBeGreaterThan(0);
      expect(angDiff(b[i]!.yaw, Math.atan2(dx, dz))).toBeLessThan(0.2);
    }
    let over = { water: 0, land: 0 };
    for (let t = 0; t < 400; t++) {
      sim.stepTick();
      for (const x of sim.getAnimals()) if (x.species === "bird") over[sim.isWaterTile(Math.round(x.x / ts), Math.round(x.z / ts)) ? "water" : "land"]++;
    }
    expect(over.water).toBeGreaterThan(0);
    expect(over.land).toBeGreaterThan(0);
  });

  it("deer trot away from a fresh god power right next to them", () => {
    const sim = createAstroSimulation({ layout: layoutA });
    const deer = sim.getAnimals().find((a) => a.species === "deer")!;
    const before = sim.getAnimals().find((a) => a.id === deer.id)!;
    expect(sim.applyGodPower("rain", before.x, before.z).ok).toBe(true);
    sim.stepTicks(5);
    const early = sim.getAnimals().find((a) => a.id === deer.id)!;
    expect(early.state).toBe("walking");
    sim.stepTicks(35);
    const after = sim.getAnimals().find((a) => a.id === deer.id)!;
    expect(Math.hypot(after.x - before.x, after.z - before.z)).toBeGreaterThan(2 * ts);
    expect(onDryLand(layoutA, after)).toBe(true);
  });

  it("bless can add 1–2 lambs below the sheep cap and never exceeds it", () => {
    const sim = createAstroSimulation({ layout: layoutA, resources: { faith: 250 } });
    const sheepCount = (): number => sim.getAnimals().filter((a) => a.species === "sheep").length;
    sim.setSeason("summer");
    const first = sim.getAnimals().find((a) => a.species === "sheep")!;
    const n0 = sheepCount();
    const r = sim.applyGodPower("bless", first.x, first.z);
    expect(r.ok).toBe(true);
    expect(r.spawnedAnimalIds!.length).toBeGreaterThanOrEqual(1);
    expect(r.spawnedAnimalIds!.length).toBeLessThanOrEqual(2);
    expect(sheepCount()).toBe(n0 + r.spawnedAnimalIds!.length);
    expect(sim.getSnapshot().animalCount).toBe(sim.getAnimals().length);
    for (const id of r.spawnedAnimalIds!) {
      const lamb = sim.getAnimals().find((a) => a.id === id)!;
      expect(lamb.species).toBe("sheep");
      expect(lamb.scale).toBeLessThan(0.7);
      expect(onDryLand(layoutA, lamb)).toBe(true);
    }
    const lambLine = sim.getChronicle().find((e) => /lam/.test(e.text));
    expect(lambLine).toBeDefined();
    let lastSpawn: number[] | undefined = r.spawnedAnimalIds;
    for (let i = 0; i < 24; i++) {
      const rr = sim.applyGodPower("bless", first.x, first.z);
      lastSpawn = rr.spawnedAnimalIds;
      expect(sheepCount()).toBeLessThanOrEqual(MAX_SHEEP);
      sim.stepTicks(20);
    }
    expect(sheepCount()).toBe(MAX_SHEEP);
    expect(lastSpawn).toBeUndefined();
  });

  it("wildlife lines appear in the chronicle in Norwegian bokmål", () => {
    const sim = createAstroSimulation({ layout: layoutA });
    sim.stepTicks(TICKS_PER_DAY * 15);
    const texts = sim.getChronicle().filter((e) => e.category === "settlement").map((e) => e.text);
    expect(texts.some((t) => /[Ss]auer|[Ss]auene/.test(t))).toBe(true);
    expect(texts.some((t) => /[Hh]jort/.test(t))).toBe(true);
    expect(texts.some((t) => /[Ss]jøfugler|[Mm]åkene/.test(t))).toBe(true);
  });

  it("lowering land under animals moves them safely onto dry land", () => {
    const sim = createAstroSimulation({ layout: layoutA, resources: { faith: 250 } });
    for (let i = 0; i < 10; i++) {
      const a = sim.getAnimals().filter((x) => x.species === "sheep" || x.species === "deer")[i]!;
      expect(sim.applyGodPower("lower_land", a.x, a.z).ok).toBe(true);
      for (const x of sim.getAnimals()) {
        if (x.species !== "sheep" && x.species !== "deer") continue;
        expect(sim.isWaterTile(Math.round(x.x / ts), Math.round(x.z / ts))).toBe(false);
      }
      sim.stepTicks(25);
    }
    sim.stepTicks(200);
    for (const x of sim.getAnimals()) {
      if (x.species !== "sheep" && x.species !== "deer") continue;
      expect(sim.isWaterTile(Math.round(x.x / ts), Math.round(x.z / ts))).toBe(false);
    }
  });

  it("is deterministic for animals and humans over many ticks with god powers", () => {
    const make = (): AstroSimulation => createAstroSimulation({ layout: layoutB, seed: 5, resources: { faith: 200 } });
    const a = make(), b = make();
    for (const sim of [a, b]) {
      sim.stepTicks(300);
      const an = sim.getAnimals().find((x) => x.species === "sheep")!;
      sim.applyGodPower("bless", an.x, an.z);
      sim.applyGodPower("rain", layoutB.center.x, layoutB.center.z);
      sim.stepTicks(200);
      sim.applyGodPower("lower_land", an.x, an.z);
      sim.applyGodPower("spawn_humans", layoutB.center.x, layoutB.center.z);
      sim.stepTicks(400);
    }
    expect(JSON.stringify(a.getAnimals())).toBe(JSON.stringify(b.getAnimals()));
    expect(JSON.stringify(a.getHumans())).toBe(JSON.stringify(b.getHumans()));
    expect(a.getSnapshot()).toEqual(b.getSnapshot());
    expect(a.getAnimals().length).toBeGreaterThan(0);
  });
});


// ---------------------------------------------------------------------------
// Seasons & globe landing sites
// ---------------------------------------------------------------------------

describe("seasons — pure functions", () => {
  it("uses 10 days per season and a 40-day year", () => {
    expect(DAYS_PER_SEASON).toBe(10);
    expect(DAYS_PER_YEAR).toBe(40);
    expect(SEASON_ORDER).toEqual(["spring", "summer", "autumn", "winter"]);
    expect(SEASON_LABELS_NB).toEqual({ spring: "Vår", summer: "Sommer", autumn: "Høst", winter: "Vinter" });
    expect(seasonForYearProgress(0)).toBe("spring");
    expect(seasonForYearProgress(0.2499)).toBe("spring");
    expect(seasonForYearProgress(0.25)).toBe("summer");
    expect(seasonForYearProgress(0.5)).toBe("autumn");
    expect(seasonForYearProgress(0.75)).toBe("winter");
    expect(seasonForYearProgress(0.9999)).toBe("winter");
    expect(computeSeasonState(0.375).seasonProgress).toBeCloseTo(0.5, 9);
    expect(computeSeasonState(0.375).labelNb).toBe("Sommer");
    const days = [1, 10, 11, 20, 21, 30, 31, 40].map((d) => SEASON_ORDER[seasonIndexForDay(d)]);
    expect(days).toEqual(["spring", "spring", "summer", "summer", "autumn", "autumn", "winter", "winter"]);
  });

  it("has smooth, bounded seasonal curves that peak in their season", () => {
    expect(computeSeasonState(0.375).snowCoverage).toBe(0);
    for (let p = 0.25; p < 0.55; p += 0.01) expect(computeSeasonState(p).snowCoverage).toBe(0);
    expect(computeSeasonState(0.875).snowCoverage).toBeCloseTo(1, 9);
    expect(computeSeasonState(0.7).snowCoverage).toBeGreaterThan(0.2);
    expect(computeSeasonState(0.7).snowCoverage).toBeLessThan(0.99);
    expect(computeSeasonState(0.125).snowCoverage).toBeGreaterThan(0);
    expect(computeSeasonState(0.125).snowCoverage).toBeLessThan(0.5);
    expect(computeSeasonState(0.625).autumnWarmth).toBeCloseTo(1, 9);
    for (const p of [0, 0.125, 0.375, 0.875]) expect(computeSeasonState(p).autumnWarmth).toBe(0);
    expect(computeSeasonState(0.125).springTint).toBeCloseTo(1, 9);
    for (const p of [0.375, 0.625, 0.875, 0]) expect(computeSeasonState(p).springTint).toBe(0);
    const tilt = 23.4 * Math.PI / 180;
    expect(computeSeasonState(0.375).axialTiltRad).toBeCloseTo(tilt, 9);
    expect(computeSeasonState(0.875).axialTiltRad).toBeCloseTo(-tilt, 9);
    expect(computeSeasonState(0.125).axialTiltRad).toBeCloseTo(0, 9);
    expect(computeSeasonState(0.625).axialTiltRad).toBeCloseTo(0, 9);
    for (let p = 0; p < 1; p += 0.005) {
      const s = computeSeasonState(p);
      for (const v of [s.snowCoverage, s.autumnWarmth, s.springTint, s.seasonProgress, s.yearProgress]) {
        expect(v).toBeGreaterThanOrEqual(0);
        expect(v).toBeLessThanOrEqual(1);
      }
      expect(Math.abs(s.axialTiltRad)).toBeLessThanOrEqual(tilt + 1e-12);
    }
  });

  it("has no jumps over the new year or anywhere else", () => {
    const a = computeSeasonState(0.999), b = computeSeasonState(0.001);
    expect(Math.abs(a.snowCoverage - b.snowCoverage)).toBeLessThan(0.01);
    expect(Math.abs(a.springTint - b.springTint)).toBeLessThan(0.01);
    expect(Math.abs(a.autumnWarmth - b.autumnWarmth)).toBeLessThan(0.01);
    expect(Math.abs(a.axialTiltRad - b.axialTiltRad)).toBeLessThan(0.01);
    expect(computeSeasonState(1.25)).toEqual(computeSeasonState(0.25));
    let prev = computeSeasonState(0);
    for (let i = 1; i <= 4000; i++) {
      const s = computeSeasonState(i / 4000);
      expect(Math.abs(s.snowCoverage - prev.snowCoverage)).toBeLessThan(0.01);
      expect(Math.abs(s.autumnWarmth - prev.autumnWarmth)).toBeLessThan(0.01);
      expect(Math.abs(s.springTint - prev.springTint)).toBeLessThan(0.01);
      expect(Math.abs(s.axialTiltRad - prev.axialTiltRad)).toBeLessThan(0.01);
      prev = s;
    }
  });
});

describe("AstroSimulation — seasons", () => {
  it("cycles spring → summer → autumn → winter → spring with the 40-day year", () => {
    const sim = createAstroSimulation({ layout: layoutA, autoEra: false });
    expect(sim.getSeason().season).toBe("spring");
    expect(sim.getSnapshot().season.season).toBe("spring");
    const seen: string[] = ["spring"];
    for (let d = 1; d <= 40; d++) {
      sim.stepTicks(TICKS_PER_DAY);
      const s = sim.getSeason().season;
      if (s !== seen.at(-1)) seen.push(s);
    }
    expect(seen).toEqual(["spring", "summer", "autumn", "winter", "spring"]);
    const snap = sim.getSnapshot();
    expect(snap.year).toBe(2);
    expect(snap.day).toBe(1);
    // Exact boundaries.
    const s2 = createAstroSimulation({ layout: layoutA });
    s2.stepTicks(TICKS_PER_DAY * 10 - 1);
    expect(s2.getSeason().season).toBe("spring");
    s2.stepTicks(1);
    expect(s2.day).toBe(11);
    expect(s2.getSeason().season).toBe("summer");
  });

  it("setSeason / cycleSeason jump with visible parameters, keep year + resources and chronicle it", () => {
    const sim = createAstroSimulation({ layout: layoutA });
    sim.stepTicks(TICKS_PER_DAY * 2 + 3);
    const before = sim.getSnapshot();
    const w = sim.setSeason("winter");
    expect(w.season).toBe("winter");
    expect(w.labelNb).toBe("Vinter");
    expect(w.snowCoverage).toBeGreaterThan(0.6);
    expect(sim.day).toBeGreaterThanOrEqual(31);
    expect(sim.day).toBeLessThanOrEqual(40);
    const a = sim.setSeason("autumn");
    expect(a.season).toBe("autumn");
    expect(a.autumnWarmth).toBeGreaterThan(0.6);
    expect(a.snowCoverage).toBe(0);
    const sp = sim.setSeason("spring");
    expect(sp.season).toBe("spring");
    expect(sp.springTint).toBeGreaterThan(0.4);
    const su = sim.setSeason("summer");
    expect(su.season).toBe("summer");
    expect(su.snowCoverage).toBe(0);
    const after = sim.getSnapshot();
    expect(after.year).toBe(before.year);
    expect(after.totalDays).toBe(before.totalDays);
    expect(after.resources).toEqual(before.resources);
    expect(after.season.season).toBe("summer");
    const lines = sim.getChronicle().filter((e) => e.category === "settlement").map((e) => e.text);
    expect(lines.some((t) => /Vinteren|Frosten|Snøen/.test(t))).toBe(true);
    expect(lines.some((t) => /Høsten|Kornet|gule blader/.test(t))).toBe(true);
    expect(lines.some((t) => /Våren|Bekkene|Lerka/.test(t))).toBe(true);
    expect(lines.some((t) => /Sommeren|Lyse netter|Solen står/.test(t))).toBe(true);
    // Same season again: no new chronicle entry.
    const n = sim.getChronicle().length;
    sim.setSeason("summer");
    expect(sim.getChronicle().length).toBe(n);
    // Cycle order.
    sim.setSeason("spring");
    expect(sim.cycleSeason().season).toBe("summer");
    expect(sim.cycleSeason().season).toBe("autumn");
    expect(sim.cycleSeason().season).toBe("winter");
    expect(sim.cycleSeason().season).toBe("spring");
    expect(sim.getSnapshot().year).toBe(before.year);
    expect(createAstroSimulation({ layout: layoutA, initialSeason: "autumn" }).getSeason().season).toBe("autumn");
  });

  it("writes Norwegian chronicle entries at natural season changes", () => {
    const sim = createAstroSimulation({ layout: layoutA });
    sim.stepTicks(TICKS_PER_DAY * 11);
    expect(sim.getChronicle().some((e) => /Sommeren|Lyse netter|Solen står/.test(e.text))).toBe(true);
    sim.stepTicks(TICKS_PER_DAY * 10);
    expect(sim.getChronicle().some((e) => /Høsten|Kornet|gule blader/.test(e.text))).toBe(true);
    sim.stepTicks(TICKS_PER_DAY * 10);
    expect(sim.getChronicle().some((e) => /Vinteren legger et hvitt teppe/.test(e.text) || /Frosten|Snøen knirker/.test(e.text))).toBe(true);
  });

  it("season modifiers: summer out-produces winter, autumn boosts wood, spring blesses extra lambs", () => {
    expect(SEASON_MODIFIERS.spring.foodMult).toBe(1.15);
    expect(SEASON_MODIFIERS.summer.foodMult).toBe(1.25);
    expect(SEASON_MODIFIERS.autumn.foodMult).toBe(1.2);
    expect(SEASON_MODIFIERS.autumn.woodMult).toBe(1.2);
    expect(SEASON_MODIFIERS.winter.foodMult).toBe(0.75);
    expect(getSeasonModifiers("winter")).toBe(SEASON_MODIFIERS.winter);
    const gain = (season: SeasonId, key: "food" | "wood"): number => {
      const sim = createAstroSimulation({ layout: layoutA, autoEra: false, initialSeason: season, resources: { food: 1000, wood: 0 } });
      sim.stepTicks(TICKS_PER_DAY * 2); // let days settle inside the season
      const r0 = sim.getSnapshot().resources[key];
      // measure exactly 4 days inside the season (days 6..9 of the season)
      sim.stepTicks(TICKS_PER_DAY * 4);
      return sim.getSnapshot().resources[key] - r0;
    };
    // Same layout/seed: only the season differs (food has constant consumption, so compare net production).
    expect(gain("summer", "food")).toBeGreaterThan(gain("winter", "food"));
    expect(gain("spring", "food")).toBeGreaterThan(gain("winter", "food"));
    expect(gain("autumn", "wood")).toBeGreaterThan(gain("summer", "wood"));

    const lambs = (season: SeasonId): number[] => {
      const out: number[] = [];
      for (let k = 0; k < 6; k++) {
        const sim = createAstroSimulation({ layout: layoutA, seed: 100 + k, resources: { faith: 250 } });
        sim.setSeason(season);
        const sheep = sim.getAnimals().find((a) => a.species === "sheep")!;
        const r = sim.applyGodPower("bless", sheep.x, sheep.z);
        out.push(r.spawnedAnimalIds?.length ?? 0);
      }
      return out;
    };
    const spring = lambs("spring"), summer = lambs("summer");
    expect(Math.min(...spring)).toBeGreaterThanOrEqual(2);
    expect(Math.max(...spring)).toBeLessThanOrEqual(3);
    expect(Math.max(...summer)).toBeLessThanOrEqual(2);
    // Spring never exceeds MAX_SHEEP.
    const sim = createAstroSimulation({ layout: layoutA, resources: { faith: 250 } });
    sim.setSeason("spring");
    const s0 = sim.getAnimals().find((a) => a.species === "sheep")!;
    for (let i = 0; i < 24; i++) { sim.applyGodPower("bless", s0.x, s0.z); sim.stepTicks(5); }
    expect(sim.getAnimals().filter((a) => a.species === "sheep").length).toBe(MAX_SHEEP);
  });

  it("is deterministic with season changes", () => {
    const make = (): AstroSimulation => createAstroSimulation({ layout: layoutA, seed: 11, resources: { faith: 200 } });
    const a = make(), b = make();
    for (const sim of [a, b]) {
      sim.stepTicks(250);
      sim.cycleSeason();
      sim.stepTicks(300);
      sim.setSeason("winter");
      sim.applyGodPower("bless", layoutA.center.x, layoutA.center.z);
      sim.stepTicks(300);
    }
    expect(JSON.stringify(a.getSnapshot())).toBe(JSON.stringify(b.getSnapshot()));
  });
});

describe("GLOBE_LANDING_SITES", () => {
  it("has 5 valid regions with Nordfjord as the unlocked home", () => {
    expect(GLOBE_LANDING_SITES.length).toBe(5);
    expect(GLOBE_LANDING_SITES.map((s) => s.id)).toEqual(["nordfjord", "alps", "sahara", "kyoto", "patagonia"]);
    expect(new Set(GLOBE_LANDING_SITES.map((s) => s.id)).size).toBe(5);
    for (const s of GLOBE_LANDING_SITES) {
      expect(s.lat).toBeGreaterThanOrEqual(-90);
      expect(s.lat).toBeLessThanOrEqual(90);
      expect(s.lon).toBeGreaterThanOrEqual(-180);
      expect(s.lon).toBeLessThanOrEqual(180);
      expect(s.nameNb.length).toBeGreaterThan(2);
      expect(s.regionNb.length).toBeGreaterThan(2);
      expect(s.descriptionNb.length).toBeGreaterThan(20);
      expect(s.biome).toMatch(/^[a-z_]+$/);
    }
    const home = GLOBE_LANDING_SITES.find((s) => s.id === "nordfjord")!;
    expect(home).toMatchObject({ nameNb: "Nordfjord", regionNb: "Norge", lat: 62.5, lon: 7.1, biome: "nordic_fjord", unlocked: true, isHome: true });
    expect(GLOBE_LANDING_SITES.filter((s) => s.isHome).length).toBe(1);
    expect(GLOBE_LANDING_SITES.filter((s) => s.unlocked).map((s) => s.id)).toEqual(["nordfjord"]);
    const by = Object.fromEntries(GLOBE_LANDING_SITES.map((s) => [s.id, s]));
    expect(by.alps).toMatchObject({ lat: 46.5, lon: 8.0, biome: "alpine_peaks" });
    expect(by.sahara).toMatchObject({ lat: 23.8, lon: 11.2, biome: "desert_oasis" });
    expect(by.kyoto).toMatchObject({ lat: 35.0, lon: 135.7, biome: "temperate_bay" });
    expect(by.patagonia).toMatchObject({ lat: -50.9, lon: -73.0, biome: "subpolar_steppe" });
  });
});


// ---------------------------------------------------------------------------
// Astro v0.5 — meteor, Nugget DNA & names, calmer seasons, sea life
// ---------------------------------------------------------------------------

describe("god power: meteor", () => {
  const impactPoint = (sim: AstroSimulation): { x: number; z: number } => {
    const h = sim.getHumans()[0]!;
    return { x: Math.round(h.x / ts) * ts, z: Math.round(h.z / ts) * ts };
  };

  it("costs 18, has Norwegian meta and a crater delta with a bowl and a raised rim", () => {
    expect(GOD_POWER_COSTS.meteor).toBe(18);
    expect(GOD_POWER_META.meteor).toMatchObject({ name: "Meteor", cost: 18, radiusTiles: 5, duration: 3.5 });
    expect(GOD_POWER_IDS).toContain("meteor");
    const sim = createAstroSimulation({ layout: layoutA });
    const p = impactPoint(sim);
    const faith = sim.getSnapshot().resources.faith;
    const stone = sim.getSnapshot().resources.stone;
    const r = sim.applyGodPower("meteor", p.x, p.z);
    expect(r.ok).toBe(true);
    expect(r.cost).toBe(18);
    expect(sim.getSnapshot().resources.faith).toBeCloseTo(faith - 18, 6);
    expect(sim.getSnapshot().resources.stone).toBeCloseTo(stone + 14, 6);
    expect(r.effect).toMatchObject({ type: "meteor", duration: 3.5 });
    expect(r.effect!.radius).toBeCloseTo(5 * ts, 9);
    const d = r.terrainDelta!;
    const neg = d.tileDeltas.filter((t) => t.delta < 0), pos = d.tileDeltas.filter((t) => t.delta > 0);
    expect(neg.length).toBeGreaterThan(8);
    expect(pos.length).toBeGreaterThan(8);
    expect(Math.min(...neg.map((t) => t.delta))).toBeLessThanOrEqual(-1.3);
    expect(Math.min(...neg.map((t) => t.delta))).toBeGreaterThanOrEqual(-1.4 - 1e-9);
    const rim = Math.max(...pos.map((t) => t.delta));
    expect(rim).toBeGreaterThanOrEqual(0.34);
    expect(rim).toBeLessThanOrEqual(0.45);
    const cx = d.centerX / ts, cz = d.centerZ / ts;
    for (const t of neg) expect(Math.hypot(t.tileX - cx, t.tileZ - cz) / 5).toBeLessThan(0.66);
    for (const t of pos) expect(Math.hypot(t.tileX - cx, t.tileZ - cz) / 5).toBeGreaterThanOrEqual(0.64);
    expect(sim.getActiveEffects().some((e) => e.type === "meteor")).toBe(true);
    sim.stepTicks(Math.ceil(3.5 * 20) + 1);
    expect(sim.getActiveEffects().some((e) => e.type === "meteor")).toBe(false);
  });

  it("fails cleanly without enough faith", () => {
    const sim = createAstroSimulation({ layout: layoutA, resources: { faith: 17 } });
    const r = sim.applyGodPower("meteor", layoutA.center.x, layoutA.center.z);
    expect(r).toEqual({ ok: false, reason: "insufficient_faith", power: "meteor", cost: 0 });
  });

  it("shoves Nuggets to safety without losses or anyone in water, and scares animals", () => {
    const sim = createAstroSimulation({ layout: layoutA, resources: { faith: 250 } });
    sim.stepTicks(60);
    const p = impactPoint(sim);
    const before = sim.getHumans();
    const deerBefore = sim.getAnimals().filter((a) => a.species === "deer" || a.species === "sheep");
    // Put a deer next to the impact via a second meteor-independent check: scare radius is radius + 6 tiles.
    const nearDeer = deerBefore.find((a) => Math.hypot(a.x - p.x, a.z - p.z) < 11 * ts);
    const nearHumans = before.filter((h) => Math.hypot(h.x - p.x, h.z - p.z) <= 8 * ts);
    expect(nearHumans.length).toBeGreaterThan(0);
    const mean = (list: readonly { x: number; z: number }[]): number => list.reduce((s, h) => s + Math.hypot(h.x - p.x, h.z - p.z), 0) / list.length;
    const d0 = mean(nearHumans);
    sim.applyGodPower("meteor", p.x, p.z);
    expect(sim.getHumans().length).toBe(before.length);
    const ids = new Set(before.map((h) => h.id));
    for (let t = 0; t < 120; t++) {
      sim.stepTick();
      if (t % 10 === 0) {
        const nowIds = new Set(sim.getHumans().map((h) => h.id));
        for (const id of ids) expect(nowIds.has(id)).toBe(true); // nobody lost (births may add)
        for (const h of sim.getHumans()) {
          const tx = Math.round(h.x / ts), tz = Math.round(h.z / ts);
          expect(sim.isWaterTile(tx, tz) && !sim.isBridgeTile(tx, tz)).toBe(false);
          expect(sim.isWalkableTile(tx, tz)).toBe(true);
          expect(Number.isFinite(h.y)).toBe(true);
        }
      }
      if (t === 20) {
        const after = sim.getHumans().filter((h) => nearHumans.some((n) => n.id === h.id));
        expect(mean(after)).toBeGreaterThan(d0);
      }
    }
    expect(inWaterOffBridge(layoutA, sim.getSnapshot())).toBe(0);
    if (nearDeer) {
      const now = sim.getAnimals().find((a) => a.id === nearDeer.id)!;
      expect(sim.isWaterTile(Math.round(now.x / ts), Math.round(now.z / ts))).toBe(false);
    }
  });

  it("makes sheep and deer at the impact run away", () => {
    const sim = createAstroSimulation({ layout: layoutA, resources: { faith: 250 } });
    const deer = sim.getAnimals().find((a) => a.species === "deer")!;
    const sheep = sim.getAnimals().find((a) => a.species === "sheep")!;
    for (const a of [deer, sheep]) {
      const s = createAstroSimulation({ layout: layoutA, resources: { faith: 250 } });
      const before = s.getAnimals().find((x) => x.id === a.id)!;
      s.applyGodPower("meteor", before.x + 2 * ts, before.z);
      s.stepTicks(30);
      const after = s.getAnimals().find((x) => x.id === a.id)!;
      expect(Math.hypot(after.x - (before.x + 2 * ts), after.z - before.z)).toBeGreaterThan(2.5 * ts);
      expect(after.state).toBe("walking");
      expect(s.isWaterTile(Math.round(after.x / ts), Math.round(after.z / ts))).toBe(false);
    }
    expect(sim.getAnimals().length).toBeGreaterThan(0);
  });

  it("writes dramatic Norwegian chronicle lines", () => {
    const sim = createAstroSimulation({ layout: layoutA });
    const p = impactPoint(sim);
    sim.applyGodPower("meteor", p.x, p.z);
    const ch = sim.getChronicle();
    const last = ch.at(-1)!;
    expect(last.category).toBe("god_power");
    expect(last.text).toMatch(/meteor/i);
    expect(last.text).toMatch(/[æøå—]|drønn|ild|krater/);
    expect(ch.some((e) => /kastet seg unna|løp av sted/.test(e.text) && /Nugget/.test(e.text))).toBe(true);
  });
});

describe("Nugget DNA and names", () => {
  it("gives every Nugget dna in [0,1), a Norwegian name and distinct starting names", () => {
    const sim = createAstroSimulation({ layout: layoutA });
    const hs = sim.getHumans();
    for (const h of hs) {
      expect(h.dna).toBeGreaterThanOrEqual(0);
      expect(h.dna).toBeLessThan(1);
      expect(NUGGET_NAMES).toContain(h.name);
    }
    expect(new Set(hs.map((h) => h.name)).size).toBe(hs.length);
    expect(NUGGET_NAMES.length).toBeGreaterThanOrEqual(24);
    for (const n of ["Torstein", "Astrid", "Halvor", "Sigrid", "Håkon", "Sunniva", "Vilde"]) expect(NUGGET_NAMES).toContain(n);
    expect(new Set(hs.map((h) => h.dna)).size).toBeGreaterThan(hs.length - 2);
    sim.applyGodPower("spawn_humans", layoutA.center.x, layoutA.center.z);
    for (const h of sim.getHumans()) expect(NUGGET_NAMES).toContain(h.name);
  });

  it("is deterministic per seed", () => {
    const a = createAstroSimulation({ layout: layoutA, seed: 3 }), b = createAstroSimulation({ layout: layoutA, seed: 3 });
    expect(a.getHumans().map((h) => [h.name, h.dna])).toEqual(b.getHumans().map((h) => [h.name, h.dna]));
    const c = createAstroSimulation({ layout: layoutA, seed: 4 });
    expect(c.getHumans().map((h) => h.dna)).not.toEqual(a.getHumans().map((h) => h.dna));
    a.stepTicks(1500); b.stepTicks(1500);
    expect(JSON.stringify(a.getHumans())).toBe(JSON.stringify(b.getHumans()));
  });

  it("names Nuggets in chronicle events", () => {
    const sim = createAstroSimulation({ layout: layoutA });
    const named: string[] = [];
    for (let d = 0; d < 160; d++) {
      sim.stepTicks(TICKS_PER_DAY);
      for (const e of sim.getChronicle()) if (/Nugget/.test(e.text) && !named.includes(e.text)) named.push(e.text);
    }
    expect(named.length).toBeGreaterThanOrEqual(5);
    for (const t of named) expect(NUGGET_NAMES.some((n) => t.includes(n))).toBe(true);
    expect(named.some((t) => /Nugget-(bonden|byggeren|samleren|utforskeren) /.test(t))).toBe(true);
  });
});

describe("calmer season pace", () => {
  it("lasts 18–20 s per season and 72–80 s per year at 1x", () => {
    const season = (DAYS_PER_SEASON * TICKS_PER_DAY) / SIM_HZ;
    expect(season).toBeGreaterThanOrEqual(18);
    expect(season).toBeLessThanOrEqual(20);
    expect(season * 4).toBeGreaterThanOrEqual(72);
    expect(season * 4).toBeLessThanOrEqual(80);
    expect(DAYS_PER_YEAR).toBe(40);
    const sim = createAstroSimulation({ layout: layoutA });
    sim.setTimeScale(1);
    let ticks = 0;
    while (sim.getSeason().season === "spring") ticks += sim.step(1 / 20);
    expect(ticks / SIM_HZ).toBeCloseTo(season, 0);
    expect(sim.getSeason().season).toBe("summer");
  });

  it("setSeason / cycleSeason still jump instantly and keep year and resources", () => {
    const sim = createAstroSimulation({ layout: layoutA });
    sim.stepTicks(200);
    const s = sim.getSnapshot();
    expect(sim.setSeason("winter").snowCoverage).toBeGreaterThan(0.6);
    expect(sim.cycleSeason().season).toBe("spring");
    expect(sim.cycleSeason().season).toBe("summer");
    const a = sim.getSnapshot();
    expect(a.year).toBe(s.year);
    expect(a.resources).toEqual(s.resources);
    expect(a.season.season).toBe("summer");
    expect(a.day).toBeGreaterThan(DAYS_PER_SEASON);
    expect(a.day).toBeLessThanOrEqual(2 * DAYS_PER_SEASON);
  });
});

describe("sea life: fish and whales", () => {
  const seaAnimals = (sim: AstroSimulation) => sim.getAnimals().filter((a) => a.species === "fish" || a.species === "whale");

  for (const [name, layout] of [["A", layoutA], ["B", layoutB]] as const) {
    it("keeps fish and whales swimming in water below the surface for 500 ticks (layout " + name + ")", () => {
      const sim = createAstroSimulation({ layout });
      const g = layout.grid;
      const a0 = sim.getAnimals();
      const fish = a0.filter((a) => a.species === "fish"), whales = a0.filter((a) => a.species === "whale");
      expect(fish.length).toBeGreaterThanOrEqual(12);
      expect(fish.length).toBeLessThanOrEqual(16);
      expect(whales.length).toBeGreaterThanOrEqual(2);
      expect(whales.length).toBeLessThanOrEqual(3);
      for (const w of whales) { expect(w.scale).toBeGreaterThanOrEqual(1.6); expect(w.scale).toBeLessThanOrEqual(2.0); }
      const lastPhase = new Map(seaAnimals(sim).map((a) => [a.id, a.phase]));
      const start = new Map(seaAnimals(sim).map((a) => [a.id, a]));
      for (let t = 0; t < 500; t++) {
        sim.stepTick();
        for (const a of seaAnimals(sim)) {
          const tx = Math.round(a.x / ts), tz = Math.round(a.z / ts);
          expect(g.isWater(tx, tz)).toBe(true);
          expect(sim.isWaterTile(tx, tz)).toBe(true);
          expect(g.hasFlag(tx, tz, OccupancyFlag.BUILDING | OccupancyFlag.ROAD | OccupancyFlag.BRIDGE)).toBe(false);
          const surface = g.waterSurface[tz * g.width + tx]!;
          const bed = g.heights[tz * g.width + tx]!;
          expect(a.state).toBe("swimming");
          expect(a.phase).toBeGreaterThan(lastPhase.get(a.id)!);
          lastPhase.set(a.id, a.phase);
          if (a.species === "fish") {
            expect(a.y).toBeLessThanOrEqual(surface - 0.2);
            expect(surface - bed).toBeGreaterThanOrEqual(0.2);
          } else {
            expect(a.y).toBeLessThanOrEqual(surface + 0.1);
            expect(a.y).toBeGreaterThanOrEqual(surface - 0.9);
            expect(surface - bed).toBeGreaterThanOrEqual(0.7);
          }
          expect(Number.isFinite(a.yaw) && Number.isFinite(a.y)).toBe(true);
        }
      }
      let moved = 0;
      for (const a of seaAnimals(sim)) { const b = start.get(a.id)!; if (Math.hypot(a.x - b.x, a.z - b.z) > 1.5 * ts) moved++; }
      expect(moved).toBeGreaterThanOrEqual(seaAnimals(sim).length - 3);
      expect(sim.getSnapshot().animalCount).toBe(sim.getAnimals().length);
    });
  }

  it("is fully deterministic for sea life", () => {
    const make = (): AstroSimulation => createAstroSimulation({ layout: layoutA, seed: 21 });
    const a = make(), b = make();
    a.stepTicks(700); b.stepTicks(700);
    expect(JSON.stringify(seaAnimals(a))).toBe(JSON.stringify(seaAnimals(b)));
    expect(seaAnimals(a).length).toBeGreaterThan(0);
  });

  it("spawns fewer or no sea animals when the map has no deep water, without crashing", () => {
    const t = new Terrain({ chunksX: 2, chunksZ: 2 });
    const { width: w, depth: d, heights } = t.data;
    for (let z = 0; z < d; z++) for (let x = 0; x < w; x++) heights[z * w + x] = 1;
    t.recomputeSlope();
    t.rebuildWaterBodies();
    const layout = generateDemoSettlement(t, 3);
    const sim = createAstroSimulation({ layout });
    expect(sim.getAnimals().filter((a) => a.species === "fish" || a.species === "whale").length).toBe(0);
    expect(sim.getAnimals().filter((a) => a.species === "sheep").length).toBeGreaterThanOrEqual(10);
    sim.stepTicks(200);
    expect(sim.getSnapshot().animalCount).toBe(sim.getAnimals().length);
  });

  it("exports AnimalKind as an alias of AnimalSpecies", () => {
    const k: AnimalKind = "whale";
    const s: AnimalSpecies = k;
    expect(s).toBe("whale");
  });
});
