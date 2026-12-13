import { describe, expect, it } from "vitest";
import { generateWorld } from "@astro/engine-world";
import { SurfaceView } from "./surfaceView.js";
import { DESKTOP_RENDER_BUDGET } from "./types.js";
import { HumanRenderer } from "./humans/humanRenderer.js";
import { AnimalRenderer } from "./animals/animalRenderer.js";

describe("SurfaceView Milestone 3 API", () => {
  it("applies terrain deltas safely, queues chunk rebuilds and samples heights", () => {
    const world = generateWorld({ seed: 4242, erosionDroplets: 2000 });
    const view = new SurfaceView({ world, budget: DESKTOP_RENDER_BUDGET, settlement: false });
    const t = world.terrain, ts = t.data.tileSize;
    const x = 40, z = 40;
    const before = view.getTerrainHeightAt(x * ts, z * ts);
    t.dirty.clear();
    const n = view.applyTerrainDeltas([
      { tx: x, tz: z, delta: 1.5 },
      { tileX: x + 1, tileZ: z, delta: 0.5 },
      { tx: -5, tz: 3, delta: 1 },
      { tx: x, tz: z + 1, delta: Number.NaN },
      { tx: x, tz: z + 2, delta: 999 },
    ]);
    expect(n).toBe(3);
    expect(view.getTerrainHeightAt(x * ts, z * ts)).toBeCloseTo(before + 1.5, 4);
    expect(t.dirty.size).toBeGreaterThan(0);
    expect(view.applyTerrainDeltas([])).toBe(0);
    expect(view.getSettlementLayout()).toBeNull();
  });

  it("drives humans and god-power effects without a renderer", () => {
    const world = generateWorld({ seed: 99, erosionDroplets: 2000 });
    const humanRenderer = new HumanRenderer({ maxHumans: 8 });
    const view = new SurfaceView({ world, budget: DESKTOP_RENDER_BUDGET, settlement: false, humanRenderer });
    view.updateHumans([{ x: 10, z: 10, yaw: 0, walkPhase: 0, role: "bonde" }, { x: 12, y: 3, z: 12, yaw: 1, walkPhase: 1 }], "stone", 0.016);
    expect(humanRenderer.activeCount).toBe(2);
    view.syncGodPowerEffects([{ id: 1, type: "bless", x: 20, z: 20, radius: 8, startedAt: 0, duration: 4 }], 0.1);
    view.syncGodPowerEffects([{ id: 1, type: "bless", x: 20, z: 20, radius: 8, startedAt: 0, duration: 4 }], 0.2);
    view.setGodPowerReticle(20, 20, 4, true, 0xffcc66);
    view.setGodPowerReticle(Number.NaN, 0, 4, true);
    view.setWorld(generateWorld({ seed: 100, erosionDroplets: 1000 }));
    expect(view.pickTerrainPoint(10, 10)).toBeNull();
    view.dispose();
  });

  it("updates animals (land on terrain, birds own y) and resets on setWorld", () => {
    const world = generateWorld({ seed: 7, erosionDroplets: 1000 });
    const animalRenderer = new AnimalRenderer({ maxPerSpecies: 8 });
    const view = new SurfaceView({ world, budget: DESKTOP_RENDER_BUDGET, settlement: false, animalRenderer });
    view.updateAnimals([
      { species: "sheep", x: 30, y: 99, z: 30, yaw: 0, phase: 1, state: "grazing", scale: 0.6 },
      { species: "deer", x: 40, z: 40, yaw: 1, phase: 2, state: "walking" },
      { species: "bird", x: 50, y: 60, z: 50, yaw: 2, phase: 3 },
      { species: "dragon", x: 1, z: 1, yaw: 0, phase: 0 },
    ], 0.016);
    expect(animalRenderer.totalCount).toBe(3);
    expect(view.getStats().animals).toBe(3);
    const m = new (animalRenderer.getMesh("sheep").instanceMatrix.array.constructor as Float32ArrayConstructor)(0);
    void m;
    const e = animalRenderer.getMesh("sheep").instanceMatrix.array as Float32Array;
    expect(e[0]).toBeCloseTo(0.6, 4); // scale respected
    expect(e[13]).toBeCloseTo(view.getTerrainHeightAt(30, 30), 3); // sheep ignores y, stands on terrain
    expect((animalRenderer.getMesh("bird").instanceMatrix.array as Float32Array)[13]).toBeCloseTo(60, 4);
    view.setWorld(generateWorld({ seed: 8, erosionDroplets: 500 }));
    expect(animalRenderer.totalCount).toBe(0);
    view.dispose();
  });

  it("v0.5: spawns PA explosions on the terrain, forwards Livs-DNA and renders fish + whales", () => {
    const world = generateWorld({ seed: 11, erosionDroplets: 1000 });
    const humanRenderer = new HumanRenderer({ maxHumans: 4 });
    const animalRenderer = new AnimalRenderer({ maxPerSpecies: 8 });
    const view = new SurfaceView({ world, budget: DESKTOP_RENDER_BUDGET, settlement: false, humanRenderer, animalRenderer });
    expect(view.explosions.activeCount).toBe(0);
    expect(view.explosions.drawCallCount).toBe(0);
    view.spawnExplosion(30, 30, 1.45);
    view.spawnExplosion(Number.NaN, 30);
    expect(view.explosions.activeCount).toBe(1);
    expect(view.explosions.drawCallCount).toBe(3);
    expect(view.explosions.group.parent).not.toBeNull();
    view.updateHumans([{ x: 10, z: 10, yaw: 0, walkPhase: 0, variant: 2, dna: 0.73 }, { x: 11, z: 10, yaw: 0, walkPhase: 0, variant: 2, dna: 0.12 }], "stone", 0.016);
    expect(humanRenderer.activeCount).toBe(2);
    view.updateAnimals([
      { species: "fish", x: 20, y: -0.35, z: 20, yaw: 0, phase: 1, state: "swimming" },
      { species: "whale", x: 25, y: -0.3, z: 25, yaw: 1, phase: 2, state: "swimming", scale: 1.8 },
    ], 0.016);
    expect(animalRenderer.getCount("fish")).toBe(1);
    expect(animalRenderer.getCount("whale")).toBe(1);
    expect((animalRenderer.getMesh("fish").instanceMatrix.array as Float32Array)[13]).toBeCloseTo(-0.35, 4);
    view.clearGodPowerEffects();
    expect(view.explosions.activeCount).toBe(0);
    view.dispose();
    expect(view.explosions.isDisposed).toBe(true);
  });
});
