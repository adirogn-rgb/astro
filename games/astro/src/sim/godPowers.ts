/** God powers: costs, metadata and smooth terrain deltas. */
import type { GodPowerId, GodPowerMeta, TerrainDelta } from "./types.js";

export const GOD_POWER_META: Readonly<Record<GodPowerId, Readonly<GodPowerMeta>>> = {
  spawn_humans: { name: "Skap mennesker", description: "Sender 3–4 nye bosettere til verden.", cost: 12, radiusTiles: 2, duration: 2.5 },
  bless: { name: "Velsignelse", description: "Gir glede, krefter og mat til folk i nærheten.", cost: 10, radiusTiles: 8, duration: 4 },
  rain: { name: "Regn", description: "Vanner åkrene og gir rikere avlinger i mange dager.", cost: 8, radiusTiles: 12, duration: 6 },
  raise_land: { name: "Hev land", description: "Løfter terrenget mykt rundt et punkt.", cost: 10, radiusTiles: 4, duration: 2 },
  lower_land: { name: "Senk land", description: "Senker terrenget mykt rundt et punkt.", cost: 10, radiusTiles: 4, duration: 2 },
  meteor: { name: "Meteor", description: "En brennende meteor lager et krater og avdekker 14 stein.", cost: 18, radiusTiles: 5, duration: 3.5 },
};

export const GOD_POWER_COSTS: Readonly<Record<GodPowerId, number>> = {
  spawn_humans: GOD_POWER_META.spawn_humans.cost,
  bless: GOD_POWER_META.bless.cost,
  rain: GOD_POWER_META.rain.cost,
  raise_land: GOD_POWER_META.raise_land.cost,
  lower_land: GOD_POWER_META.lower_land.cost,
  meteor: GOD_POWER_META.meteor.cost,
};

/** Peak height change of raise/lower land (world units). */
export const TERRAIN_POWER_HEIGHT = 1.5;
/** Days of boosted food production after rain. */
export const RAIN_BOOST_DAYS = 12;
/** Food production multiplier while rain boost is active. */
export const RAIN_FOOD_MULT = 1.6;

/**
 * Smooth (cosine-squared falloff) height change around a world point.
 * Tiles outside the map are skipped; tiles with |delta| < 1e-4 are omitted.
 */
export function computeTerrainDelta(
  worldX: number, worldZ: number, radiusTiles: number, deltaHeight: number,
  tileSize: number, width: number, depth: number,
): TerrainDelta {
  const cx = worldX / tileSize, cz = worldZ / tileSize;
  const tileDeltas: TerrainDelta["tileDeltas"] = [];
  const x0 = Math.max(0, Math.floor(cx - radiusTiles)), x1 = Math.min(width - 1, Math.ceil(cx + radiusTiles));
  const z0 = Math.max(0, Math.floor(cz - radiusTiles)), z1 = Math.min(depth - 1, Math.ceil(cz + radiusTiles));
  for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) {
    const d = Math.hypot(x - cx, z - cz) / radiusTiles;
    if (d >= 1) continue;
    const c = Math.cos(d * Math.PI * 0.5);
    const delta = deltaHeight * c * c;
    if (Math.abs(delta) < 1e-4) continue;
    tileDeltas.push({ tileX: x, tileZ: z, delta });
  }
  return { centerX: worldX, centerZ: worldZ, radius: radiusTiles * tileSize, deltaHeight, tileDeltas };
}

/** Stone revealed by a meteor impact. */
export const METEOR_STONE_BONUS = 14;
/** Crater centre depth (world units) and rim height. */
export const METEOR_CRATER_DEPTH = 1.4;
export const METEOR_RIM_HEIGHT = 0.4;

/**
 * Deterministic crater profile: bowl for r < 0.65 (down to -METEOR_CRATER_DEPTH at the centre),
 * raised rim for 0.65 <= r <= 1 (peaking around +0.4). r = distance / radius.
 */
export function computeCraterDelta(
  worldX: number, worldZ: number, radiusTiles: number,
  tileSize: number, width: number, depth: number,
): TerrainDelta {
  const cx = worldX / tileSize, cz = worldZ / tileSize;
  const tileDeltas: TerrainDelta["tileDeltas"] = [];
  const x0 = Math.max(0, Math.floor(cx - radiusTiles)), x1 = Math.min(width - 1, Math.ceil(cx + radiusTiles));
  const z0 = Math.max(0, Math.floor(cz - radiusTiles)), z1 = Math.min(depth - 1, Math.ceil(cz + radiusTiles));
  for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) {
    const r = Math.hypot(x - cx, z - cz) / radiusTiles;
    if (r > 1) continue;
    let delta: number;
    if (r < 0.65) delta = -METEOR_CRATER_DEPTH * 0.5 * (1 + Math.cos(Math.PI * (r / 0.65)));
    else delta = METEOR_RIM_HEIGHT * Math.sqrt(Math.sin(Math.PI * (r - 0.65) / 0.35));
    if (Math.abs(delta) < 1e-4) continue;
    tileDeltas.push({ tileX: x, tileZ: z, delta });
  }
  return { centerX: worldX, centerZ: worldZ, radius: radiusTiles * tileSize, deltaHeight: -METEOR_CRATER_DEPTH, tileDeltas };
}
