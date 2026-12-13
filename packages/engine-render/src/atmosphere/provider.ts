/**
 * Atmosphere provider contract (consumed by lighting, materials and UI).
 * Owner: Astro Vær & Atmosfære.
 */
import type { AtmosphereState } from "../types.js";

/** Provides the current {@link AtmosphereState}; implemented by the atmosphere module. */
export interface AtmosphereProvider {
  /** Current atmosphere snapshot (treat as read-only). */
  readonly state: AtmosphereState;
  /** Advance atmosphere/weather by `deltaSeconds` of render time. */
  update(deltaSeconds: number, tick: number): void;
  /** Optional seasonal sun path / sky palette (see AtmosphereSystem.setSeason). */
  setSeason?(season: "spring" | "summer" | "autumn" | "winter", seasonProgress: number, yearProgress: number): void;
}
