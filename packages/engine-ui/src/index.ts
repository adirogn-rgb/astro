/**
 * @astro/engine-ui — HUD and WebAudio. Placeholder for Milestone 1.
 */
import type { SimClock } from "@astro/engine-core";

export interface HudModel {
  readonly clock: Pick<SimClock, "day" | "year" | "timeScale">;
  readonly fps: number;
}

/** Minimal HUD: writes a status line into the HUD container. */
export function mountHud(container: HTMLElement): { update(model: HudModel): void; dispose(): void } {
  const el = document.createElement("div");
  el.className = "astro-hud-status";
  container.appendChild(el);
  return {
    update(model) {
      el.textContent = `År ${model.clock.year} · Dag ${model.clock.day} · ${Math.round(model.fps)} FPS`;
    },
    dispose() {
      el.remove();
    },
  };
}

export const ENGINE_UI_VERSION = "0.1.0";
