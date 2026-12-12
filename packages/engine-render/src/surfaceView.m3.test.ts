import { describe, expect, it } from "vitest";
import { generateWorld } from "@astro/engine-world";
import { SurfaceView } from "./surfaceView.js";
import { DESKTOP_RENDER_BUDGET } from "./types.js";
import { HumanRenderer } from "./humans/humanRenderer.js";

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
});
