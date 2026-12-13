/**
 * Procedural Web Audio for Astro — zero external sound files.
 *
 * - Lazy: no AudioContext is created until the first sound or unlock.
 * - iOS Safari: resumes the context on the first pointerdown/touchstart/keydown.
 * - Headless/Node: every method is a safe no-op and never throws.
 */
import type { HudEraId, HudPowerId } from "./types.js";

export interface AstroAudio {
  /** True when Web Audio exists in this environment. */
  isAvailable(): boolean;
  /** Creates/resumes the context; call from a user gesture. Resolves true when running. */
  unlock(): Promise<boolean>;
  setMuted(muted: boolean): void;
  isMuted(): boolean;
  /** Master volume 0..1. */
  setVolume(volume: number): void;
  getVolume(): number;
  /** Soft wooden click for UI. */
  playUiClick(): void;
  /** Warm harmonic chord. */
  playBless(): void;
  /** Warm rising arpeggio. */
  playSpawnHumans(): void;
  /** Muffled filtered rain noise. */
  playRain(): void;
  /** Soft earth thump (pitch rises for raise, falls for lower). */
  playEarth(direction: "raise" | "lower"): void;
  /** Bright Nordic three-note fanfare for an era change. */
  playEraFanfare(era?: HudEraId): void;
  /** Dispatches the right sound for a god power. */
  playPower(power: HudPowerId): void;
  /** Removes unlock listeners and closes the context. Idempotent. */
  dispose(): void;
}

export interface AstroAudioOptions {
  readonly muted?: boolean;
  /** 0..1, default 0.6. */
  readonly volume?: number;
  /** Attach first-gesture unlock listeners to `window` (default true). */
  readonly autoUnlock?: boolean;
  /** Custom context factory (tests / shared context). */
  readonly createContext?: () => AudioContext;
}

type AudioCtor = new () => AudioContext;

function findAudioCtor(): AudioCtor | null {
  try {
    const g = globalThis as unknown as { AudioContext?: AudioCtor; webkitAudioContext?: AudioCtor };
    return g.AudioContext ?? g.webkitAudioContext ?? null;
  } catch {
    return null;
  }
}

const clamp01 = (v: number): number => (Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0);

const ERA_ROOT_HZ: Readonly<Record<HudEraId, number>> = { stone: 293.66, medieval: 329.63, modern: 369.99 }; // D4, E4, F#4

const UNLOCK_EVENTS = ["pointerdown", "touchstart", "touchend", "mousedown", "keydown"] as const;

export function createAstroAudio(options: AstroAudioOptions = {}): AstroAudio {
  const factory: (() => AudioContext) | null = options.createContext ?? (() => {
    const C = findAudioCtor();
    if (!C) throw new Error("no audio");
    return new C();
  });
  const available = options.createContext !== undefined || findAudioCtor() !== null;
  let muted = options.muted ?? false;
  let volume = clamp01(options.volume ?? 0.6);
  let ctx: AudioContext | null = null;
  let master: GainNode | null = null;
  let noise: AudioBuffer | null = null;
  let disposed = false;
  let failed = false;
  let resumeRequestedAt = -Infinity;
  const lastPlayed = new Map<string, number>();
  const win: Window | null = typeof window !== "undefined" && typeof window.addEventListener === "function" ? window : null;

  const now = (): number => (typeof performance !== "undefined" ? performance.now() : Date.now());

  function ensure(): AudioContext | null {
    if (ctx || disposed || failed || !available || !factory) return ctx;
    try {
      ctx = factory();
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.knee.value = 12;
      comp.ratio.value = 4;
      master = ctx.createGain();
      master.gain.value = muted ? 0 : volume;
      master.connect(comp);
      comp.connect(ctx.destination);
    } catch {
      failed = true;
      ctx = null;
      master = null;
    }
    return ctx;
  }

  function getNoise(c: AudioContext): AudioBuffer {
    if (noise) return noise;
    const len = Math.max(1, Math.floor(c.sampleRate * 1.5));
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    let seed = 0x2f6b1a3d; // deterministic LCG — no Math.random in audio path
    for (let i = 0; i < len; i++) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      d[i] = seed / 2147483648 - 1;
    }
    noise = buf;
    return buf;
  }

  /** Returns a ready context or null (muted / unavailable / long-suspended). Rate-limits per key. */
  function ready(key: string, minGapMs: number): AudioContext | null {
    if (muted || disposed) return null;
    const t = now();
    const last = lastPlayed.get(key);
    if (last !== undefined && t - last < minGapMs) return null;
    const c = ensure();
    if (!c || !master) return null;
    if (c.state === "suspended") {
      // Schedule only right after a gesture-triggered resume, never as a late burst.
      if (t - resumeRequestedAt > 600) {
        void unlock();
        return null;
      }
    } else if (c.state === "closed") {
      return null;
    }
    lastPlayed.set(key, t);
    return c;
  }

  function env(g: GainNode, t0: number, peak: number, attack: number, release: number): void {
    const p = g.gain;
    p.cancelScheduledValues(t0);
    p.setValueAtTime(0.0001, t0);
    p.linearRampToValueAtTime(peak, t0 + attack);
    p.exponentialRampToValueAtTime(0.0001, t0 + attack + release);
  }

  function tone(c: AudioContext, dest: AudioNode, type: OscillatorType, freq: number, t0: number, peak: number, attack: number, release: number, detune = 0): void {
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t0);
    if (detune) o.detune.setValueAtTime(detune, t0);
    env(g, t0, peak, attack, release);
    o.connect(g);
    g.connect(dest);
    o.start(t0);
    o.stop(t0 + attack + release + 0.05);
    o.onended = () => { try { o.disconnect(); g.disconnect(); } catch { /* ignore */ } };
  }

  function noiseBurst(c: AudioContext, dest: AudioNode, t0: number, dur: number): { src: AudioBufferSourceNode; g: GainNode } {
    const src = c.createBufferSource();
    src.buffer = getNoise(c);
    src.loop = dur > 1.4;
    const g = c.createGain();
    src.connect(g);
    g.connect(dest);
    src.start(t0);
    src.stop(t0 + dur + 0.05);
    src.onended = () => { try { src.disconnect(); g.disconnect(); } catch { /* ignore */ } };
    return { src, g };
  }

  function lowpass(c: AudioContext, freq: number, q = 0.7): BiquadFilterNode {
    const f = c.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = freq;
    f.Q.value = q;
    f.connect(master as GainNode);
    return f;
  }

  const safe = (fn: () => void): void => {
    try { fn(); } catch { /* audio must never break the game */ }
  };

  function unlock(): Promise<boolean> {
    if (disposed) return Promise.resolve(false);
    try {
      const c = ensure();
      if (!c) return Promise.resolve(false);
      if (c.state === "running") return Promise.resolve(true);
      resumeRequestedAt = now();
      // iOS: play a 1-sample silent buffer inside the gesture.
      safe(() => {
        const b = c.createBuffer(1, 1, c.sampleRate);
        const s = c.createBufferSource();
        s.buffer = b;
        s.connect(c.destination);
        s.start(0);
      });
      const p = c.resume();
      return Promise.resolve(p).then(() => c.state === "running", () => false);
    } catch {
      return Promise.resolve(false);
    }
  }

  const onGesture = (): void => {
    void unlock().then((ok) => { if (ok) detach(); });
  };
  let attached = false;
  function detach(): void {
    if (!attached || !win) return;
    attached = false;
    for (const ev of UNLOCK_EVENTS) win.removeEventListener(ev, onGesture, true);
  }
  if ((options.autoUnlock ?? true) && win && available) {
    attached = true;
    for (const ev of UNLOCK_EVENTS) win.addEventListener(ev, onGesture, { capture: true, passive: true });
  }

  const api: AstroAudio = {
    isAvailable: () => available && !failed,
    unlock,
    setMuted(m) {
      muted = !!m;
      safe(() => {
        if (ctx && master) master.gain.setTargetAtTime(muted ? 0 : volume, ctx.currentTime, 0.03);
      });
    },
    isMuted: () => muted,
    setVolume(v) {
      volume = clamp01(v);
      safe(() => {
        if (ctx && master && !muted) master.gain.setTargetAtTime(volume, ctx.currentTime, 0.03);
      });
    },
    getVolume: () => volume,

    playUiClick() {
      safe(() => {
        const c = ready("click", 35);
        if (!c) return;
        const t = c.currentTime + 0.005;
        // Hollow wooden "tok": short band-passed noise + quickly falling sine.
        const bp = c.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.value = 1900;
        bp.Q.value = 5;
        bp.connect(master as GainNode);
        const n = noiseBurst(c, bp, t, 0.05);
        env(n.g, t, 0.22, 0.002, 0.04);
        const o = c.createOscillator();
        const g = c.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(820, t);
        o.frequency.exponentialRampToValueAtTime(430, t + 0.06);
        env(g, t, 0.18, 0.002, 0.07);
        o.connect(g);
        g.connect(master as GainNode);
        o.start(t);
        o.stop(t + 0.1);
        o.onended = () => { try { o.disconnect(); g.disconnect(); bp.disconnect(); } catch { /* ignore */ } };
      });
    },

    playBless() {
      safe(() => {
        const c = ready("bless", 250);
        if (!c) return;
        const t = c.currentTime + 0.01;
        const lp = lowpass(c, 2400);
        // G major add9, warm: sine + soft triangle, slightly detuned.
        const chord = [196.0, 246.94, 293.66, 392.0, 440.0];
        chord.forEach((f, i) => {
          tone(c, lp, "sine", f, t + i * 0.015, 0.09, 0.12, 1.6);
          tone(c, lp, "triangle", f * 2, t + i * 0.015, 0.025, 0.2, 1.2, i % 2 ? 4 : -4);
        });
      });
    },

    playSpawnHumans() {
      safe(() => {
        const c = ready("spawn", 200);
        if (!c) return;
        const t = c.currentTime + 0.01;
        const lp = lowpass(c, 2200);
        // A major pentatonic, gentle rising arpeggio over a warm root.
        tone(c, lp, "sine", 110, t, 0.07, 0.08, 1.1);
        [220, 277.18, 329.63, 440, 554.37].forEach((f, i) => {
          tone(c, lp, "triangle", f, t + i * 0.06, 0.07, 0.02, 0.6);
          tone(c, lp, "sine", f, t + i * 0.06, 0.05, 0.03, 0.9);
        });
      });
    },

    playRain() {
      safe(() => {
        const c = ready("rain", 600);
        if (!c) return;
        const t = c.currentTime + 0.01;
        const dur = 2.2;
        const lp = lowpass(c, 1300, 0.5);
        const hp = c.createBiquadFilter();
        hp.type = "highpass";
        hp.frequency.value = 280;
        hp.connect(lp);
        const n = noiseBurst(c, hp, t, dur);
        const p = n.g.gain;
        p.setValueAtTime(0.0001, t);
        p.linearRampToValueAtTime(0.16, t + 0.45);
        p.setValueAtTime(0.16, t + dur - 0.9);
        p.exponentialRampToValueAtTime(0.0001, t + dur);
        lp.frequency.setValueAtTime(900, t);
        lp.frequency.linearRampToValueAtTime(1500, t + dur * 0.5);
        lp.frequency.linearRampToValueAtTime(800, t + dur);
        // A few soft droplets.
        [0.25, 0.7, 1.15, 1.5].forEach((dt, i) => tone(c, lp, "sine", 1400 + i * 230, t + dt, 0.025, 0.003, 0.08));
      });
    },

    playEarth(direction) {
      safe(() => {
        const c = ready("earth", 120);
        if (!c) return;
        const t = c.currentTime + 0.005;
        const up = direction === "raise";
        const lp = lowpass(c, 420, 0.9);
        const o = c.createOscillator();
        const g = c.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(up ? 52 : 78, t);
        o.frequency.exponentialRampToValueAtTime(up ? 84 : 44, t + 0.35);
        env(g, t, 0.42, 0.01, 0.45);
        o.connect(g);
        g.connect(lp);
        o.start(t);
        o.stop(t + 0.55);
        o.onended = () => { try { o.disconnect(); g.disconnect(); } catch { /* ignore */ } };
        const n = noiseBurst(c, lp, t, 0.3);
        env(n.g, t, 0.2, 0.005, 0.25);
      });
    },

    playEraFanfare(era) {
      safe(() => {
        const c = ready("fanfare", 800);
        if (!c) return;
        const t = c.currentTime + 0.02;
        const root = ERA_ROOT_HZ[era ?? "medieval"] ?? 329.63;
        const lp = lowpass(c, 4200);
        // Root – fifth – octave, like a bright lur/horn call; last note held.
        const notes: readonly [number, number, number][] = [
          [root, 0, 0.32],
          [root * 1.5, 0.2, 0.32],
          [root * 2, 0.4, 1.4],
        ];
        for (const [f, dt, rel] of notes) {
          tone(c, lp, "triangle", f, t + dt, 0.12, 0.02, rel);
          tone(c, lp, "sine", f * 2, t + dt, 0.035, 0.03, rel * 0.8, 3);
          tone(c, lp, "sawtooth", f, t + dt, 0.012, 0.04, rel * 0.6, -6);
        }
        tone(c, lp, "sine", root / 2, t + 0.4, 0.06, 0.15, 1.5);
      });
    },

    playPower(power) {
      switch (power) {
        case "pointer": api.playUiClick(); break;
        case "spawn_humans": api.playSpawnHumans(); break;
        case "bless": api.playBless(); break;
        case "rain": api.playRain(); break;
        case "raise_land": api.playEarth("raise"); break;
        case "lower_land": api.playEarth("lower"); break;
        case "meteor": api.playEarth("lower"); break;
        default: break;
      }
    },

    dispose() {
      if (disposed) return;
      disposed = true;
      detach();
      const c = ctx;
      ctx = null;
      master = null;
      noise = null;
      if (c) safe(() => { void Promise.resolve(c.close()).catch(() => undefined); });
    },
  };
  return api;
}
