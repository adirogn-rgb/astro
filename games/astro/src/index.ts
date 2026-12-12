/**
 * @astro/game-astro — game entry point. Wires engine packages together.
 * Placeholder for Milestone 1: returns metadata proving the workspace graph links.
 */
import { FixedTimestepLoop, createPrng } from "@astro/engine-core";
import { CHUNK_SIZE } from "@astro/engine-world";
import { ENGINE_RENDER_VERSION } from "@astro/engine-render";

export interface GameInfo {
  readonly name: string;
  readonly chunkSize: number;
  readonly simHz: number;
  readonly seedSample: number;
  readonly renderVersion: string;
}

export function createGameInfo(seed = "astro"): GameInfo {
  const loop = new FixedTimestepLoop({ simHz: 20 });
  return {
    name: "Astro",
    chunkSize: CHUNK_SIZE,
    simHz: loop.simHz,
    seedSample: createPrng(seed).nextUint32(),
    renderVersion: ENGINE_RENDER_VERSION,
  };
}
