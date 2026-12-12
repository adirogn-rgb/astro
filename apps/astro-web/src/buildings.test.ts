import { describe, expect, it } from "vitest";
import { generateWorld } from "@astro/engine-world";
import { buildSettlementPlacements, prepareSettlement, SettlementRenderer } from "@astro/engine-render";
import { createSettlementBuildings } from "./buildings.js";

describe("batched settlement buildings (engine-assets)", () => {
  const world = generateWorld({ seed: 77, erosionDroplets: 5000 });
  const layout = prepareSettlement(world, "medieval")!;

  it("builds every lot + dock house in a handful of draw calls", () => {
    const placements = buildSettlementPlacements(layout, world.terrain, "medieval", 2);
    const b = createSettlementBuildings(placements, { detailTier: 2, castShadow: true });
    expect(b.stats!.buildings).toBe(placements.length);
    expect(b.stats!.drawCalls).toBeGreaterThan(0);
    expect(b.stats!.drawCalls).toBeLessThanOrEqual(4);
    b.setNightGlow(0.9);
    b.dispose();
  });

  it("rebuilds all three eras through SettlementRenderer", () => {
    const r = new SettlementRenderer({ terrain: world.terrain, layout, era: "stone", detailTier: 1, buildings: createSettlementBuildings });
    for (const era of ["medieval", "modern", "stone"] as const) {
      r.setEra(era);
      expect(r.buildings).not.toBeNull();
      expect(r.drawCallEstimate).toBeLessThan(20);
    }
    r.dispose();
  });
});
