/**
 * Fixed-timestep simulation loop with render interpolation.
 *
 * The simulation advances in fixed ticks (default 20 Hz) independent of the
 * display refresh rate; rendering interpolates between the previous and current
 * tick using {@link FixedTimestepLoop.alpha}.
 */

export interface FixedTimestepOptions {
  /** Simulation frequency in Hz. Default 20. */
  simHz?: number;
  /** Maximum frame delta accepted, in seconds (spiral-of-death guard). Default 0.25. */
  maxFrameSeconds?: number;
  /** Maximum simulation ticks per frame. Default 8. */
  maxTicksPerFrame?: number;
}

export interface FixedTimestepStats {
  /** Total ticks executed since construction. */
  totalTicks: number;
  /** Ticks executed during the most recent `advance` call. */
  ticksThisFrame: number;
}

export class FixedTimestepLoop {
  readonly simHz: number;
  readonly tickSeconds: number;
  readonly maxFrameSeconds: number;
  readonly maxTicksPerFrame: number;

  private accumulator = 0;
  private ticks = 0;
  private lastTicksThisFrame = 0;

  constructor(options: FixedTimestepOptions = {}) {
    this.simHz = options.simHz ?? 20;
    if (!(this.simHz > 0)) throw new RangeError("simHz must be > 0");
    this.tickSeconds = 1 / this.simHz;
    this.maxFrameSeconds = options.maxFrameSeconds ?? 0.25;
    this.maxTicksPerFrame = options.maxTicksPerFrame ?? 8;
  }

  /** Number of simulation ticks completed. */
  get tick(): number {
    return this.ticks;
  }

  /**
   * Interpolation factor in [0, 1): how far the render frame is between the
   * previous and the next simulation tick.
   */
  get alpha(): number {
    return Math.min(1, this.accumulator / this.tickSeconds);
  }

  get stats(): FixedTimestepStats {
    return { totalTicks: this.ticks, ticksThisFrame: this.lastTicksThisFrame };
  }

  /**
   * Feed elapsed real time (seconds, already multiplied by time scale).
   * Calls `onTick(tickSeconds, tickIndex)` zero or more times and returns the
   * number of ticks executed.
   */
  advance(frameSeconds: number, onTick: (dt: number, tick: number) => void): number {
    const dt = Math.max(0, Math.min(frameSeconds, this.maxFrameSeconds));
    this.accumulator += dt;
    let executed = 0;
    // Small epsilon avoids missing a tick due to floating point drift.
    while (this.accumulator + 1e-9 >= this.tickSeconds && executed < this.maxTicksPerFrame) {
      onTick(this.tickSeconds, this.ticks);
      this.ticks++;
      executed++;
      this.accumulator -= this.tickSeconds;
      if (this.accumulator < 0) this.accumulator = 0;
    }
    if (executed === this.maxTicksPerFrame && this.accumulator >= this.tickSeconds) {
      // Drop backlog instead of spiralling.
      this.accumulator = this.accumulator % this.tickSeconds;
    }
    this.lastTicksThisFrame = executed;
    return executed;
  }

  /** Reset the loop to tick 0 with an empty accumulator. */
  reset(): void {
    this.accumulator = 0;
    this.ticks = 0;
    this.lastTicksThisFrame = 0;
  }
}

/** Linear interpolation helper for render-side smoothing between ticks. */
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
