/**
 * Shared season inputs for terrain, foliage and water materials.
 * Owner: Astro Tekstur & Materiale / Astro Vær & Atmosfære.
 *
 * All three values are in [0, 1]; { 0, 0, 0 } is the default lush summer look,
 * so materials look exactly as before until a season is applied.
 */
import type * as THREE from "three";

/** Live season parameters fed to every season-aware material. */
export interface SeasonUniforms {
  /** Winter snow blanket: 0 = only the high peaks, 1 = whole island under snow. */
  readonly snowCoverage: number;
  /** Autumn colour turn: gold / ochre / copper / rust-red leaves and grass. */
  readonly autumnWarmth: number;
  /** Fresh spring tint: light yellow-green meadows and young leaves. */
  readonly springTint: number;
}

/** Neutral (summer) season parameters. */
export const SUMMER_SEASON_UNIFORMS: SeasonUniforms = Object.freeze({ snowCoverage: 0, autumnWarmth: 0, springTint: 0 });

/** The three uniform objects shared by reference with compiled programs. */
export interface SeasonUniformSet {
  readonly uSeasonSnow: THREE.IUniform<number>;
  readonly uAutumnWarmth: THREE.IUniform<number>;
  readonly uSpringTint: THREE.IUniform<number>;
}

const clamp01 = (x: number | undefined): number | undefined =>
  x === undefined ? undefined : Number.isFinite(x) ? Math.min(1, Math.max(0, x)) : 0;

/** Clamp any season input to safe [0, 1] values (missing fields → 0). */
export function clampSeasonUniforms(params: Partial<SeasonUniforms>): SeasonUniforms {
  return {
    snowCoverage: clamp01(params.snowCoverage) ?? 0,
    autumnWarmth: clamp01(params.autumnWarmth) ?? 0,
    springTint: clamp01(params.springTint) ?? 0,
  };
}

/** Fresh uniform objects at the neutral summer values. */
export function createSeasonUniformSet(): SeasonUniformSet {
  return { uSeasonSnow: { value: 0 }, uAutumnWarmth: { value: 0 }, uSpringTint: { value: 0 } };
}

/**
 * Write season values into uniform objects in place (no shader recompile).
 * Fields left out of 'params' keep their current value.
 */
export function applySeasonUniforms(set: SeasonUniformSet, params: Partial<SeasonUniforms>): void {
  const s = clamp01(params.snowCoverage);
  const a = clamp01(params.autumnWarmth);
  const p = clamp01(params.springTint);
  if (s !== undefined) set.uSeasonSnow.value = s;
  if (a !== undefined) set.uAutumnWarmth.value = a;
  if (p !== undefined) set.uSpringTint.value = p;
}

/** Read the current values back from a uniform set. */
export function readSeasonUniforms(set: SeasonUniformSet): SeasonUniforms {
  return { snowCoverage: set.uSeasonSnow.value, autumnWarmth: set.uAutumnWarmth.value, springTint: set.uSpringTint.value };
}

/** Anything with a 'setSeasonUniforms' method (Terrain/Foliage/Water materials, Vegetation, weather particles). */
export interface SeasonAware {
  setSeasonUniforms(params: Partial<SeasonUniforms>): void;
}

/** True when 'x' exposes setSeasonUniforms(). */
export function isSeasonAware(x: unknown): x is SeasonAware {
  return typeof x === "object" && x !== null && typeof (x as { setSeasonUniforms?: unknown }).setSeasonUniforms === "function";
}

/** Apply season values to any number of materials/objects; plain Three.js materials are ignored. */
export function applySeasonToAll(targets: Iterable<unknown>, params: Partial<SeasonUniforms>): void {
  for (const t of targets) {
    if (Array.isArray(t)) applySeasonToAll(t, params);
    else if (isSeasonAware(t)) t.setSeasonUniforms(params);
  }
}

/**
 * GLSL helper shared by terrain and foliage: rich autumn hue from a 0..1 variety
 * value — gold → ochre → copper → rust-red → muted olive (linear albedo, pre-scale).
 * No sin-hash.
 */
export const SEASON_GLSL_COMMON = /* glsl */ `
vec3 astroAutumnHue( float n ) {
  n = fract( n );
  vec3 gold   = vec3( 0.62, 0.42, 0.06 );
  vec3 ochre  = vec3( 0.50, 0.28, 0.06 );
  vec3 copper = vec3( 0.52, 0.19, 0.05 );
  vec3 rust   = vec3( 0.42, 0.09, 0.04 );
  vec3 olive  = vec3( 0.30, 0.30, 0.09 );
  float k = n * 5.0;
  vec3 c = mix( gold, ochre, smoothstep( 0.0, 1.0, k ) );
  c = mix( c, copper, smoothstep( 1.0, 2.0, k ) );
  c = mix( c, rust, smoothstep( 2.0, 3.0, k ) );
  c = mix( c, olive, smoothstep( 3.0, 4.0, k ) );
  c = mix( c, gold, smoothstep( 4.0, 5.0, k ) );
  return c;
}
float astroLuma( vec3 c ) { return dot( c, vec3( 0.2126, 0.7152, 0.0722 ) ); }
float astroHash12( vec2 p ) {
  vec3 p3 = fract( vec3( p.xyx ) * 0.1031 );
  p3 += dot( p3, p3.yzx + 33.33 );
  return fract( ( p3.x + p3.y ) * p3.z );
}
`;
