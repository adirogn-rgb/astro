/**
 * @astro/engine-core — shared simulation contracts.
 *
 * Headless by design: this package must never import Three.js or reference DOM
 * globals, so it runs unchanged in Node (Vitest, headless pacing tests) and in
 * Web Workers.
 */

/** Stable handle for a simulation entity (index + generation packed into a uint32). */
export type EntityId = number & { readonly __brand: "EntityId" };

/** Identifier for a simulation zone, e.g. `"earth-surface"`, `"moon-surface"`, `"solar-system"`. */
export type ZoneId = string & { readonly __brand: "ZoneId" };

/** Identifier for a celestial body simulated by the game (`earth`, `moon`, `mars`, …). */
export type BodyId = "earth" | "moon" | "mars" | (string & {});

/** Cast a raw number to an {@link EntityId}. Use only in ECS internals. */
export const asEntityId = (n: number): EntityId => n as EntityId;
/** Cast a raw string to a {@link ZoneId}. */
export const asZoneId = (s: string): ZoneId => s as ZoneId;

/**
 * Shared simulation clock. All zones advance on the same fixed-step clock so
 * surface simulations and orbital transfers stay in sync.
 */
export interface SimClock {
  /** Fixed simulation frequency in Hz (default 20). */
  readonly simHz: number;
  /** Duration of one simulation tick in seconds (`1 / simHz`). */
  readonly tickSeconds: number;
  /** Number of simulation ticks completed since the world started. */
  tick: number;
  /** Simulated seconds elapsed (`tick * tickSeconds`). */
  simSeconds: number;
  /** In-game days elapsed (macro pacing uses days/years). */
  day: number;
  /** In-game years elapsed. */
  year: number;
  /** Current time scale multiplier (0 = paused, 1 = normal, 4 = fast, …). */
  timeScale: number;
}

/**
 * Events emitted by the simulation and consumed by rendering, UI, chronicle,
 * religion and diplomacy. Discriminated on `type`; payload is plain data so it
 * can be structured-cloned across a Worker boundary.
 */
export interface SimEvent<TType extends string = string, TPayload = unknown> {
  /** Event kind, namespaced by subsystem, e.g. `"terrain:chunk-dirty"`, `"god:meteor"`. */
  readonly type: TType;
  /** Simulation tick at which the event was produced. */
  readonly tick: number;
  /** Zone that produced the event, if zone-specific. */
  readonly zone?: ZoneId;
  /** Plain-data payload. */
  readonly payload: TPayload;
}

/** Collector that systems push events into during a tick. */
export interface SimEventSink {
  emit<T extends SimEvent>(event: T): void;
}
