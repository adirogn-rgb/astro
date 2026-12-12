/**
 * Sky, sun/day-night cycle, weather and atmospheric lighting.
 * Owner: Astro Vær & Atmosfære. Other agents: consume, do not edit.
 *
 * Placeholder exports for Milestone 1 scaffolding.
 */
import type { AtmosphereState } from "../types.js";

export type { AtmosphereState, WeatherKind } from "../types.js";

/** Provides the current {@link AtmosphereState}; implemented by the atmosphere module. */
export interface AtmosphereProvider {
  /** Current atmosphere snapshot (treat as read-only). */
  readonly state: AtmosphereState;
  /** Advance atmosphere/weather by `deltaSeconds` of render time. */
  update(deltaSeconds: number, tick: number): void;
}

/** True once real atmosphere implementations have landed. */
export const ATMOSPHERE_IMPLEMENTED = false;
