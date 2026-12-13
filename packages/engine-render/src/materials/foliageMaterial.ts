/**
 * Foliage material for instanced trees/shrubs (THREE.InstancedMesh ready).
 *
 * - Supports 'instanceColor' and 'vertexColors' (Three multiplies them in automatically).
 * - Matte leafy PBR, colour harmonised with the palette grass tone.
 * - Seasons: fresh spring green, per-tree autumn hues (broadleaf only), winter snow on
 *   crowns. Optional per-instance float attribute 'aTreeKind' (1 = conifer, 0 = broadleaf).
 * - Warm sunlit tops / cool shaded undersides, per-instance hue variation and
 *   gentle wind sway, all driven by the shared noise tile (no sin-hash).
 */
import * as THREE from "three";
import { BiomeId } from "@astro/engine-world";
import type { PaletteConfig } from "../types.js";
import { DEFAULT_EARTH_PALETTE, EARTH_FOLIAGE, getBiomeEntry, mixLinear, type FoliageStyle, type FoliageVariant } from "./palette.js";
import { getDefaultProceduralTextures, type ProceduralTextureSet } from "./proceduralTextures.js";
import { injectChunk, linearColor, linearVec3 } from "./shaderUtils.js";
import {
  SEASON_GLSL_COMMON,
  applySeasonUniforms,
  createSeasonUniformSet,
  readSeasonUniforms,
  type SeasonUniformSet,
  type SeasonUniforms,
} from "./season.js";

export interface FoliageMaterialOptions {
  readonly textures?: ProceduralTextureSet;
  /** Foliage style variant. Default "broadleaf". */
  readonly variant?: FoliageVariant;
  /** Override the style entirely. */
  readonly style?: FoliageStyle;
  /** Which part of the tree this material shades. Default "leaf". */
  readonly part?: "leaf" | "trunk";
  /** How much the leaf colour is pulled towards the palette grass tone, [0, 1]. Default 0.2. */
  readonly paletteHarmony?: number;
  /** Use geometry vertex colours. Default false ('instanceColor' always works). */
  readonly vertexColors?: boolean;
  /** Enable wind sway (vertex shader). Default true for leaves, false for trunks. */
  readonly wind?: boolean;
  /** Sway amplitude in object units at the reference height. Default 0.12. */
  readonly swayAmount?: number;
  /** Object-space height at which sway reaches full amplitude. Default 3. */
  readonly swayHeight?: number;
  /** Per-instance hue variation strength, [0, 1]. Default 0.6. */
  readonly hueVariation?: number;
  readonly flatShading?: boolean;
}

export interface FoliageUniforms extends SeasonUniformSet {
  readonly uNoiseTex: THREE.IUniform<THREE.DataTexture>;
  readonly uTime: THREE.IUniform<number>;
  readonly uWindDir: THREE.IUniform<THREE.Vector2>;
  readonly uWindSpeed: THREE.IUniform<number>;
  readonly uSwayAmount: THREE.IUniform<number>;
  readonly uSwayHeight: THREE.IUniform<number>;
  readonly uSunTint: THREE.IUniform<THREE.Vector3>;
  readonly uShadowTint: THREE.IUniform<THREE.Vector3>;
  readonly uHueVariation: THREE.IUniform<number>;
}

export const FOLIAGE_VERTEX_PARS = /* glsl */ `
uniform sampler2D uNoiseTex;
uniform float uTime;
uniform vec2 uWindDir;
uniform float uWindSpeed;
uniform float uSwayAmount;
uniform float uSwayHeight;
attribute float aTreeKind;
varying vec3 vAstroWorldNormal;
varying float vAstroTint;
varying vec3 vAstroBase;
varying float vAstroKind;
varying vec2 vAstroSeasonN;
`;

export const FOLIAGE_VERTEX_MAIN = /* glsl */ `
{
  vec3 astroBase = vec3( 0.0 );
  mat3 astroRot = mat3( modelMatrix );
  vec4 astroBase4 = vec4( 0.0, 0.0, 0.0, 1.0 );
  #ifdef USE_INSTANCING
    astroBase4 = instanceMatrix * astroBase4;
    astroRot = astroRot * mat3( instanceMatrix );
  #endif
  #ifdef USE_BATCHING
    astroBase4 = batchingMatrix * astroBase4;
    astroRot = astroRot * mat3( batchingMatrix );
  #endif
  astroBase = ( modelMatrix * astroBase4 ).xyz;
  vAstroWorldNormal = normalize( astroRot * objectNormal );
  vAstroTint = textureLod( uNoiseTex, astroBase.xz * 0.0173 + vec2( 0.21, 0.83 ), 0.0 ).g;
  vAstroBase = astroBase;
  vAstroKind = aTreeKind;
  vAstroSeasonN = textureLod( uNoiseTex, astroBase.xz * 0.0731 + vec2( 0.57, 0.13 ), 0.0 ).rb;
  #ifdef ASTRO_FOLIAGE_WIND
    vec4 astroGust = textureLod( uNoiseTex, astroBase.xz * 0.011 - uWindDir * ( uTime * uWindSpeed * 0.02 ), 0.0 );
    float astroH = clamp( position.y / max( uSwayHeight, 1e-3 ), 0.0, 1.5 );
    vec2 astroSway = ( astroGust.ba * 2.0 - 1.0 ) * 0.6 + uWindDir * ( 0.25 + 0.75 * astroGust.r );
    transformed.xz += astroSway * ( astroH * astroH * uSwayAmount );
  #endif
}
`;

export const FOLIAGE_FRAGMENT_PARS = /* glsl */ `
uniform vec3 uSunTint;
uniform vec3 uShadowTint;
uniform float uHueVariation;
uniform float uSeasonSnow;
uniform float uAutumnWarmth;
uniform float uSpringTint;
varying vec3 vAstroWorldNormal;
varying float vAstroTint;
varying vec3 vAstroBase;
varying float vAstroKind;
varying vec2 vAstroSeasonN;
` + SEASON_GLSL_COMMON;

export const FOLIAGE_FRAGMENT_COLOR = /* glsl */ `
{
  float astroUp = clamp( normalize( vAstroWorldNormal ).y * 0.5 + 0.5, 0.0, 1.0 );
  diffuseColor.rgb *= mix( uShadowTint, uSunTint, astroUp );
  vec3 astroHue = mix( vec3( 1.08, 1.0, 0.84 ), vec3( 0.9, 1.03, 1.02 ), vAstroTint );
  diffuseColor.rgb *= mix( vec3( 1.0 ), astroHue, uHueVariation );
}
`;

/**
 * Seasonal foliage colour (after the base foliage colour). All-zero season
 * uniforms leave the colour untouched (summer).
 */
export const FOLIAGE_FRAGMENT_SEASON = /* glsl */ `
{
  vec3 astroC = diffuseColor.rgb;
  float astroKind = clamp( vAstroKind, 0.0, 1.0 );
  float astroBroad = 1.0 - astroKind;
  float astroTreeRnd = astroHash12( floor( vAstroBase.xz * 3.0 ) + 0.5 );
  #ifdef ASTRO_FOLIAGE_LEAF
    float astroL = astroLuma( astroC );
    // Spring: young light yellow-green leaves (conifers only get fresh tips).
    vec3 astroSpring = astroC * vec3( 1.16, 1.26, 0.8 ) + vec3( 0.015, 0.025, 0.0 );
    astroC = mix( astroC, astroSpring, uSpringTint * ( 0.35 + 0.65 * astroBroad ) );
    // Autumn: every broadleaf tree picks its own gold/ochre/copper/rust/olive hue; some turn earlier.
    float astroVar = fract( vAstroSeasonN.x * 0.8 + astroTreeRnd * 0.6 );
    vec3 astroAut = astroAutumnHue( astroVar );
    astroAut *= clamp( astroL / max( astroLuma( astroAut ), 1e-3 ) * 1.25, 0.6, 1.6 );
    float astroEarly = vAstroSeasonN.y * 0.5 + astroTreeRnd * 0.5;
    float astroTurn = smoothstep( 0.0, 0.55, uAutumnWarmth * 1.35 - astroEarly * 0.45 ) * astroBroad;
    astroC = mix( astroC, astroAut, astroTurn );
    // Conifers stay dark green, deepening slightly in autumn/winter.
    astroC *= mix( 1.0, 0.9, max( uAutumnWarmth, uSeasonSnow ) * astroKind );
    // Winter broadleaf: bare, muted brown-grey crowns under the snow.
    astroC = mix( astroC, vec3( 0.11, 0.095, 0.085 ) * ( 0.8 + 0.4 * astroTreeRnd ), uSeasonSnow * astroBroad * 0.65 );
  #endif
  // Snow on upward-facing surfaces (ACES-safe ~0.86 albedo, cool blue-grey sides).
  float astroUpN = normalize( vAstroWorldNormal ).y;
  float astroHold = mix( 0.75, 1.0, astroKind );
  float astroSnowAmt = uSeasonSnow * astroHold * smoothstep( 0.05 - 0.35 * uSeasonSnow, 0.55, astroUpN + ( vAstroSeasonN.x - 0.5 ) * 0.3 );
  vec3 astroSnowCol = mix( vec3( 0.68, 0.75, 0.86 ), vec3( 0.86, 0.88, 0.91 ), clamp( astroUpN, 0.0, 1.0 ) );
  diffuseColor.rgb = mix( astroC, astroSnowCol, clamp( astroSnowAmt, 0.0, 1.0 ) );
}
`;

/** Apply the foliage GLSL injections. */
export function patchFoliageShader(vertexShader: string, fragmentShader: string): { vertexShader: string; fragmentShader: string } {
  let vs = injectChunk(vertexShader, "common", FOLIAGE_VERTEX_PARS, "after", "foliage vertex");
  vs = injectChunk(vs, "begin_vertex", FOLIAGE_VERTEX_MAIN, "after", "foliage vertex");
  let fs = injectChunk(fragmentShader, "common", FOLIAGE_FRAGMENT_PARS, "after", "foliage fragment");
  fs = injectChunk(fs, "color_fragment", FOLIAGE_FRAGMENT_COLOR + FOLIAGE_FRAGMENT_SEASON, "after", "foliage fragment");
  return { vertexShader: vs, fragmentShader: fs };
}

export class FoliageMaterial extends THREE.MeshStandardMaterial {
  readonly isAstroFoliageMaterial = true;
  readonly astroUniforms: FoliageUniforms;
  readonly palette: PaletteConfig;
  readonly options: FoliageMaterialOptions;
  lastCompiled: { vertexShader: string; fragmentShader: string } | null = null;

  constructor(palette: PaletteConfig = DEFAULT_EARTH_PALETTE, options: FoliageMaterialOptions = {}) {
    const style = options.style ?? EARTH_FOLIAGE[options.variant ?? "broadleaf"];
    const part = options.part ?? "leaf";
    const base = part === "leaf" ? style.leaf : style.trunk;
    const grass = getBiomeEntry(palette, BiomeId.Grassland).ground.albedo;
    const harmony = part === "leaf" ? Math.min(1, Math.max(0, options.paletteHarmony ?? 0.2)) : 0;
    const albedo = mixLinear(base.albedo, grass, harmony);
    super({
      color: linearColor(albedo),
      roughness: base.roughness,
      metalness: base.metalness,
      vertexColors: options.vertexColors ?? false,
      flatShading: options.flatShading ?? false,
    });
    // Keep Three.js' built-in type ("MeshStandardMaterial"): r187 looks up the built-in
    // shader/uniforms by material.type, so a custom type breaks shader compilation.
    this.name = "AstroFoliageMaterial";
    this.palette = palette;
    this.options = options;
    const tex = options.textures ?? getDefaultProceduralTextures();
    this.astroUniforms = {
      uNoiseTex: { value: tex.noise },
      uTime: { value: 0 },
      uWindDir: { value: new THREE.Vector2(0.8, 0.6) },
      uWindSpeed: { value: 1 },
      uSwayAmount: { value: options.swayAmount ?? 0.12 },
      uSwayHeight: { value: options.swayHeight ?? 3 },
      uSunTint: { value: linearVec3(style.sunTint) },
      uShadowTint: { value: linearVec3(style.shadowTint) },
      uHueVariation: { value: part === "leaf" ? (options.hueVariation ?? 0.6) : 0.2 },
      ...createSeasonUniformSet(),
    };
    this.defines = { ...(this.defines ?? {}), ASTRO_FOLIAGE: "" };
    if (options.wind ?? part === "leaf") this.defines["ASTRO_FOLIAGE_WIND"] = "";
    if (part === "leaf") this.defines["ASTRO_FOLIAGE_LEAF"] = "";
  }

  /**
   * Live season update (no shader recompile): values are clamped to [0, 1].
   * Broadleaf crowns turn autumn colours and go bare/snowy in winter; conifers
   * ('aTreeKind' = 1) stay green and hold snow.
   */
  setSeasonUniforms(params: Partial<SeasonUniforms>): void {
    applySeasonUniforms(this.astroUniforms, params);
  }

  /** Current season values. */
  getSeasonUniforms(): SeasonUniforms {
    return readSeasonUniforms(this.astroUniforms);
  }

  override onBeforeCompile(shader: THREE.WebGLProgramParametersWithUniforms): void {
    Object.assign(shader.uniforms, this.astroUniforms);
    const patched = patchFoliageShader(shader.vertexShader, shader.fragmentShader);
    shader.vertexShader = patched.vertexShader;
    shader.fragmentShader = patched.fragmentShader;
    this.lastCompiled = patched;
  }

  override customProgramCacheKey(): string {
    return (
      "astro-foliage-v2" +
      (this.defines?.["ASTRO_FOLIAGE_WIND"] !== undefined ? "-w" : "") +
      (this.defines?.["ASTRO_FOLIAGE_LEAF"] !== undefined ? "-leaf" : "-trunk")
    );
  }

  override clone(): this {
    return new FoliageMaterial(this.palette, this.options) as this;
  }
}

/** Create a foliage material for instanced trees (see {@link FoliageMaterialOptions}). */
export function createFoliageMaterial(
  palette: PaletteConfig = DEFAULT_EARTH_PALETTE,
  options: FoliageMaterialOptions = {},
): FoliageMaterial {
  return new FoliageMaterial(palette, options);
}

/** Update wind animation time (seconds) and optionally wind direction/speed. */
export function updateFoliageTime(
  material: FoliageMaterial,
  timeSec: number,
  wind?: { readonly x: number; readonly z: number; readonly speed: number },
): void {
  if (Number.isFinite(timeSec)) material.astroUniforms.uTime.value = timeSec % 3600;
  if (wind && wind.x * wind.x + wind.z * wind.z > 1e-8) {
    material.astroUniforms.uWindDir.value.set(wind.x, wind.z).normalize();
    material.astroUniforms.uWindSpeed.value = Math.max(0, wind.speed);
  }
}
