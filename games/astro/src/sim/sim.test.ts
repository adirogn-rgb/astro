import { describe, expect, it } from "vitest";
import { OccupancyFlag, generateDemoSettlement, generateWorld, type SettlementLayout } from "@astro/engine-world";
import {
  ERA_REQUIREMENTS, GOD_POWER_COSTS, GOD_POWER_IDS, GOD_POWER_META, MAX_CHRONICLE_ENTRIES, TICKS_PER_DAY,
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
    sim.stepTicks(TICKS_PER_DAY * 350);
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
    sim.stepTicks(TICKS_PER_DAY * 200);
    const s2 = sim.getSnapshot();
    expect(s2.population).toBe(s2.populationCap);
    expect(s2.era).toBe("stone");
    expect(s2.chronicle.some((e) => e.category === "population")).toBe(true);
  });
});

describe("AstroSimulation — eras", () => {
  it("progresses stone → medieval → modern automatically", () => {
    const sim = createAstroSimulation({ layout: layoutA });
    const capStone = sim.populationCap;
    sim.stepTicks(TICKS_PER_DAY * (ERA_REQUIREMENTS.medieval.minDays - 5));
    expect(sim.era).toBe("stone");
    let ticks = 0;
    while (sim.era === "stone" && ticks < 4000) { sim.stepTick(); ticks++; }
    expect(sim.era).toBe("medieval");
    expect(sim.populationCap).toBeGreaterThan(capStone);
    while (sim.era === "medieval" && ticks < 12000) { sim.stepTick(); ticks++; }
    expect(sim.era).toBe("modern");
    const eraTexts = sim.getChronicle().filter((e) => e.category === "era").map((e) => e.text);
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
  it("exports cheap costs and Norwegian metadata for all five powers", () => {
    expect(GOD_POWER_IDS.length).toBe(5);
    for (const id of GOD_POWER_IDS) {
      expect(GOD_POWER_COSTS[id]).toBe(GOD_POWER_META[id].cost);
      expect(GOD_POWER_COSTS[id]).toBeGreaterThanOrEqual(8);
      expect(GOD_POWER_COSTS[id]).toBeLessThanOrEqual(15);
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
    expect(first.text).toMatch(/bosettere|mennesker/);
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
