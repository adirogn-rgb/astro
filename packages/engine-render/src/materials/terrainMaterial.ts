/**
 * Terrain PBR material: MeshStandardMaterial + onBeforeCompile, so it keeps
 * Three.js lights, shadows, PMREM/IBL, fog and tone mapping for free.
 *
 * Inputs (geometry attributes, all optional but recommended):
 * - 'aBiome'   float: BiomeId per vertex (default 'biomeSource: "biomeId"', matches
 *   engine-render terrainMesh TERRAIN_ATTRIBUTES). Colours are looked up per VERTEX
 *   from a small palette LUT texture and then interpolated, giving soft biome blends.
 * - or 'aGround'  vec4: linear biome ground albedo (rgb) + roughness (a)  ('biomeSource: "attributes"')
 * - 'aSteep'   vec4: linear cliff/steep albedo (rgb) + roughness (a)
 * - 'aLayers'  vec4: texture-layer weights (grass, forestFloor, sand, snow); rock = 1 - sum
 * - 'aWaterDepth'   float: explicit water depth above the vertex (>= 0)
 * - 'aShoreWetness' float: explicit shore wetness in [0, 1]
 * Use {@link createTerrainBiomeAttributes} to fill the first three from biome ids.
 *
 * The shader also derives depth/wetness from 'uWaterLevel - worldPos.y', so
 * submerged beds and the wet shore band are ALWAYS sand/silt, never grass.
 * No sin-hash: all detail comes from the baked texture arrays + noise tile.
 */
import * as THREE from "three";
import { BiomeId } from "@astro/engine-world";
import type { AtmosphereState, LinearRgb, PaletteConfig } from "../types.js";
import {
  DEFAULT_EARTH_PALETTE,
  TERRAIN_LAYER,
  findBiomeStyle,
  getBiomeEntry,
  mixLinear,
  scaleLinear,
} from "./palette.js";
import { getDefaultProceduralTextures, type ProceduralTextureSet } from "./proceduralTextures.js";
import { injectChunk, linearVec3 } from "./shaderUtils.js";
import {
  SEASON_GLSL_COMMON,
  applySeasonUniforms,
  createSeasonUniformSet,
  readSeasonUniforms,
  type SeasonUniformSet,
  type SeasonUniforms,
} from "./season.js";

export type TerrainBiomeSource = "biomeId" | "attributes" | "procedural";

/** Max biome id supported by the LUT (BiomeId values are < 64). */
export const BIOME_LUT_SIZE = 64;

export interface TerrainMaterialOptions {
  /** Texture set to sample. Default: shared {@link getDefaultProceduralTextures}. */
  readonly textures?: ProceduralTextureSet;
  /** World-space water surface height. Default 0. */
  readonly waterLevel?: number;
  /** Detail texture repeats per world unit. Default 1/6 (one tile per 6 units). */
  readonly textureScale?: number;
  /** Noise-tile repeats per world unit (breakup/macro variation). Default 1/48. */
  readonly noiseScale?: number;
  /** Height of the wet shore band above the water level. Default 0.6. */
  readonly wetBand?: number;
  /** Height where snow starts accumulating on flat ground. Default 38. */
  readonly snowLine?: number;
  /** Slope (1 - normal.y) range blending ground to cliff rock. Default [0.22, 0.42]. */
  readonly rockSlope?: readonly [start: number, end: number];
  /** Camera distance range over which detail normals fade out. Default [80, 450]. */
  readonly detailFade?: readonly [start: number, end: number];
  /** Detail normal strength. Default 0.65. */
  readonly normalStrength?: number;
  /**
   * Where biome data comes from:
   * - "biomeId" (default): float 'aBiome' attribute + palette LUT texture (vertex texelFetch)
   * - "attributes": pre-baked 'aGround'/'aSteep'/'aLayers' (see {@link createTerrainBiomeAttributes})
   * - "procedural": height/slope-only classification (grass, shore sand, rock, snow)
   */
  readonly biomeSource?: TerrainBiomeSource;
  /** Use flat shading (low-poly look). Default false. */
  readonly flatShading?: boolean;
}

/** Uniforms owned by the terrain material (shared by reference with the compiled program). */
export interface TerrainUniforms extends SeasonUniformSet {
  readonly uAlbedoArray: THREE.IUniform<THREE.DataArrayTexture>;
  readonly uNormalArray: THREE.IUniform<THREE.DataArrayTexture>;
  readonly uRoughArray: THREE.IUniform<THREE.DataArrayTexture>;
  readonly uNoiseTex: THREE.IUniform<THREE.DataTexture>;
  readonly uTexScale: THREE.IUniform<number>;
  readonly uNoiseScale: THREE.IUniform<number>;
  readonly uWaterLevel: THREE.IUniform<number>;
  readonly uWetBand: THREE.IUniform<number>;
  readonly uSnowLine: THREE.IUniform<number>;
  readonly uSnowCover: THREE.IUniform<number>;
  readonly uSurfaceWetness: THREE.IUniform<number>;
  readonly uRockSlope: THREE.IUniform<THREE.Vector2>;
  readonly uDetailFade: THREE.IUniform<THREE.Vector2>;
  readonly uNormalStrength: THREE.IUniform<number>;
  readonly uSeabedColor: THREE.IUniform<THREE.Vector3>;
  readonly uDeepSeabedColor: THREE.IUniform<THREE.Vector3>;
  readonly uWetSandColor: THREE.IUniform<THREE.Vector3>;
  readonly uRockColor: THREE.IUniform<THREE.Vector3>;
  readonly uRockRoughness: THREE.IUniform<number>;
  readonly uSnowColor: THREE.IUniform<THREE.Vector3>;
  readonly uSnowRoughness: THREE.IUniform<number>;
  readonly uGrassColor: THREE.IUniform<THREE.Vector3>;
  readonly uGrassRoughness: THREE.IUniform<number>;
  readonly uBiomeLut: THREE.IUniform<THREE.DataTexture>;
}

// ---------------------------------------------------------------------------
// GLSL (GLSL3 via Three's WebGL2 prefix: 'attribute'/'varying'/'texture2D' are macros)
// ---------------------------------------------------------------------------

export const TERRAIN_VERTEX_PARS = /* glsl */ `
#if defined( ASTRO_BIOME_ATTRIBUTES )
attribute vec4 aGround;
attribute vec4 aSteep;
attribute vec4 aLayers;
#elif defined( ASTRO_BIOME_ID )
attribute float aBiome;
uniform highp sampler2D uBiomeLut;
#else
uniform vec3 uGrassColor;
uniform float uGrassRoughness;
uniform vec3 uRockColor;
uniform float uRockRoughness;
#endif
attribute float aWaterDepth;
attribute float aShoreWetness;
varying vec3 vAstroWorldPos;
varying vec3 vAstroWorldNormal;
varying vec4 vAstroGround;
varying vec4 vAstroSteep;
varying vec4 vAstroLayers;
varying vec2 vAstroWater;
`;

export const TERRAIN_VERTEX_MAIN = /* glsl */ `
{
  vec4 astroWp = vec4( transformed, 1.0 );
  mat3 astroNm = mat3( modelMatrix );
  #ifdef USE_BATCHING
    astroWp = batchingMatrix * astroWp;
    astroNm = astroNm * mat3( batchingMatrix );
  #endif
  #ifdef USE_INSTANCING
    astroWp = instanceMatrix * astroWp;
    astroNm = astroNm * mat3( instanceMatrix );
  #endif
  astroWp = modelMatrix * astroWp;
  vAstroWorldPos = astroWp.xyz;
  vAstroWorldNormal = normalize( astroNm * objectNormal );
  #if defined( ASTRO_BIOME_ATTRIBUTES )
    vAstroGround = aGround;
    vAstroSteep = aSteep;
    vAstroLayers = aLayers;
  #elif defined( ASTRO_BIOME_ID )
    int astroBid = clamp( int( aBiome + 0.5 ), 0, 63 );
    vAstroGround = texelFetch( uBiomeLut, ivec2( astroBid, 0 ), 0 );
    vAstroSteep = texelFetch( uBiomeLut, ivec2( astroBid, 1 ), 0 );
    vAstroLayers = texelFetch( uBiomeLut, ivec2( astroBid, 2 ), 0 );
  #else
    vAstroGround = vec4( uGrassColor, uGrassRoughness );
    vAstroSteep = vec4( uRockColor, uRockRoughness );
    vAstroLayers = vec4( 1.0, 0.0, 0.0, 0.0 );
  #endif
  vAstroWater = vec2( max( aWaterDepth, 0.0 ), clamp( aShoreWetness, 0.0, 1.0 ) );
}
`;

export const TERRAIN_FRAGMENT_PARS = /* glsl */ `
uniform highp sampler2DArray uAlbedoArray;
uniform highp sampler2DArray uNormalArray;
uniform highp sampler2DArray uRoughArray;
uniform sampler2D uNoiseTex;
uniform float uTexScale;
uniform float uNoiseScale;
uniform float uWaterLevel;
uniform float uWetBand;
uniform float uSnowLine;
uniform float uSnowCover;
uniform float uSurfaceWetness;
uniform vec2 uRockSlope;
uniform vec2 uDetailFade;
uniform float uNormalStrength;
uniform vec3 uSeabedColor;
uniform vec3 uDeepSeabedColor;
uniform vec3 uWetSandColor;
uniform vec3 uRockColor;
uniform float uRockRoughness;
uniform vec3 uSnowColor;
uniform float uSnowRoughness;
varying vec3 vAstroWorldPos;
varying vec3 vAstroWorldNormal;
varying vec4 vAstroGround;
varying vec4 vAstroSteep;
varying vec4 vAstroLayers;
varying vec2 vAstroWater;

struct AstroLayerSample {
  vec3 albedo;
  vec2 slope;
  float rough;
};

// Explicit-gradient sampling: valid inside the weight branches below.
AstroLayerSample astroSampleLayer( float layer, vec2 uv, vec2 gx, vec2 gy ) {
  AstroLayerSample s;
  vec3 c = vec3( uv, layer );
  s.albedo = textureGrad( uAlbedoArray, c, gx, gy ).rgb * 2.0;
  s.slope = textureGrad( uNormalArray, c, gx, gy ).xy * 2.0 - 1.0;
  s.rough = textureGrad( uRoughArray, c, gx, gy ).r;
  return s;
}

float astroLayerRoughness( float base, float tex ) {
  return clamp( base + ( tex - 0.8 ) * 0.6, 0.04, 1.0 );
}
`;

/** Season uniforms + helpers (uSeasonSnow / uAutumnWarmth / uSpringTint; 0,0,0 = summer). */
export const TERRAIN_SEASON_PARS = /* glsl */ `
uniform float uSeasonSnow;
uniform float uAutumnWarmth;
uniform float uSpringTint;
` + SEASON_GLSL_COMMON;

export const TERRAIN_FRAGMENT_MAP = /* glsl */ `
vec3 astroP = vAstroWorldPos;
vec3 astroN = normalize( vAstroWorldNormal );
float astroDist = length( cameraPosition - astroP );
float astroDetail = 1.0 - smoothstep( uDetailFade.x, uDetailFade.y, astroDist );
vec4 astroNz = texture2D( uNoiseTex, astroP.xz * uNoiseScale );
vec4 astroNzFar = texture2D( uNoiseTex, astroP.xz * uNoiseScale * 0.173 + vec2( 0.31, 0.67 ) );

// --- Water depth & shore wetness (explicit attributes OR derived from water level)
float astroDepth = max( vAstroWater.x, uWaterLevel - astroP.y );
float astroSub = smoothstep( 0.0, 0.12, astroDepth );
float astroAbove = astroP.y - uWaterLevel + ( astroNz.g - 0.5 ) * uWetBand * 0.5;
float astroWet = max( vAstroWater.y, 1.0 - smoothstep( 0.0, uWetBand, astroAbove ) );
astroWet = clamp( max( astroWet, astroSub ), 0.0, 1.0 );
// Shore + bed are forced to sand/silt: grass can never bleed into lake edges.
float astroShore = smoothstep( 0.2, 0.65, astroWet );

// --- Slope / rock / snow weights
float astroSlope = 1.0 - clamp( astroN.y, 0.0, 1.0 );
float astroSteep = smoothstep( uRockSlope.x, uRockSlope.y, astroSlope + ( astroNz.r - 0.5 ) * 0.08 );
vec4 astroLw = clamp( vAstroLayers, 0.0, 1.0 );
float astroRockW = clamp( 1.0 - dot( astroLw, vec4( 1.0 ) ), 0.0, 1.0 );
astroLw = mix( astroLw, vec4( 0.0, 0.0, 1.0, 0.0 ), astroShore );
astroRockW *= 1.0 - astroShore;
astroLw *= 1.0 - astroSteep;
astroRockW = astroRockW * ( 1.0 - astroSteep ) + astroSteep;
// Winter: the snow line creeps down from the peaks to the shore as uSeasonSnow -> 1.
float astroSeasonS = uSeasonSnow * uSeasonSnow * ( 3.0 - 2.0 * uSeasonSnow );
float astroSeasonLine = mix( uSnowLine, uWaterLevel - 2.0, astroSeasonS );
float astroSnowH = smoothstep( astroSeasonLine - 3.0, astroSeasonLine + 3.0, astroP.y + ( astroNzFar.r - 0.5 ) * 8.0 );
// Snow clings to slightly steeper slopes in deep winter; true cliffs stay dark rock.
float astroFlat = 1.0 - smoothstep( 0.22 + 0.1 * uSeasonSnow, 0.5 + 0.08 * uSeasonSnow, astroSlope + ( astroNz.g - 0.5 ) * 0.1 );
float astroSnow = clamp( max( astroSnowH, uSnowCover ) * astroFlat * ( 1.0 - astroShore ), 0.0, 1.0 );
astroLw *= 1.0 - astroSnow;
astroRockW *= 1.0 - astroSnow;
astroLw.w += astroSnow;
float astroWsum = max( dot( astroLw, vec4( 1.0 ) ) + astroRockW, 1e-4 );
astroLw /= astroWsum;
astroRockW /= astroWsum;

// --- Seasons: spring freshness / autumn turn on green ground (all 0 = summer)
vec3 astroSeasonGround = vAstroGround.rgb;
{
  vec3 astroG0 = vAstroGround.rgb;
  float astroGreen = clamp( ( astroG0.g - max( astroG0.r, astroG0.b ) ) / max( astroG0.g, 1e-3 ) * 2.5, 0.0, 1.0 );
  // Spring: fresh light yellow-green meadows.
  vec3 astroSpring = astroG0 * vec3( 1.18, 1.22, 0.78 ) + vec3( 0.012, 0.02, 0.0 );
  astroSeasonGround = mix( astroSeasonGround, astroSpring, uSpringTint * astroGreen );
  // Autumn: varied gold / ochre / copper / rust / olive patches, luminance-matched.
  float astroVar = astroNzFar.g * 0.7 + astroNz.b * 0.3;
  vec3 astroAut = astroAutumnHue( astroVar );
  astroAut *= astroLuma( astroG0 ) / max( astroLuma( astroAut ), 1e-3 ) * 1.05;
  float astroTurn = uAutumnWarmth * astroGreen * smoothstep( 0.0, 0.6, uAutumnWarmth * 1.3 - astroNzFar.r * 0.3 + 0.15 );
  // Meadows turn more muted than trees: keep a quarter of the green.
  astroSeasonGround = mix( astroSeasonGround, mix( astroAut, astroG0, 0.25 ), astroTurn );
}
// Snow albedo: ACES-safe (~0.84-0.9 linear in winter) with cool blue-grey on slopes.
vec3 astroSnowTint = uSnowColor * mix( 1.0, 0.94, uSeasonSnow );
astroSnowTint *= mix( vec3( 1.0 ), vec3( 0.8, 0.87, 0.98 ), clamp( astroSlope * 3.0 + ( 0.5 - astroNz.r ) * 0.3, 0.0, 1.0 ) * 0.7 * uSeasonSnow );

// --- Base colours (palette, linear)
vec3 astroGroundCol = mix( astroSeasonGround, uWetSandColor, astroShore );
vec3 astroBedCol = mix( uSeabedColor, uDeepSeabedColor, smoothstep( 1.0, 10.0, astroDepth ) );
astroGroundCol = mix( astroGroundCol, astroBedCol, astroSub );
float astroGroundRough = mix( vAstroGround.a, 0.85, astroShore );
vec3 astroCliffCol = dot( vAstroSteep.rgb, vec3( 1.0 ) ) > 0.0001 ? vAstroSteep.rgb : uRockColor;
float astroCliffRough = vAstroSteep.a > 0.0 && vAstroSteep.a <= 1.0 ? vAstroSteep.a : uRockRoughness;
// Layered rock strata from the noise tile (sampled along height).
float astroStrata = texture2D( uNoiseTex, vec2( astroP.y * 0.045 + astroNz.r * 0.12, 0.37 ) ).g;
astroCliffCol *= mix( 0.82, 1.14, astroStrata );

// --- Detail layers (top projection; triplanar for rock)
vec2 astroUv = astroP.xz * uTexScale;
vec2 astroGx = dFdx( astroUv );
vec2 astroGy = dFdy( astroUv );
vec3 astroAlb = vec3( 0.0 );
vec3 astroPert = vec3( 0.0 );
float astroRough = 0.0;
AstroLayerSample astroS;
if ( astroLw.x > 0.003 ) {
  astroS = astroSampleLayer( 0.0, astroUv, astroGx, astroGy );
  astroAlb += astroLw.x * astroGroundCol * astroS.albedo;
  astroPert += astroLw.x * vec3( astroS.slope.x, 0.0, astroS.slope.y );
  astroRough += astroLw.x * astroLayerRoughness( astroGroundRough, astroS.rough );
}
if ( astroLw.y > 0.003 ) {
  astroS = astroSampleLayer( 1.0, astroUv, astroGx, astroGy );
  astroAlb += astroLw.y * astroGroundCol * astroS.albedo;
  astroPert += astroLw.y * vec3( astroS.slope.x, 0.0, astroS.slope.y );
  astroRough += astroLw.y * astroLayerRoughness( astroGroundRough, astroS.rough );
}
if ( astroLw.z > 0.003 ) {
  astroS = astroSampleLayer( 2.0, astroUv, astroGx, astroGy );
  astroAlb += astroLw.z * astroGroundCol * astroS.albedo;
  astroPert += astroLw.z * vec3( astroS.slope.x, 0.0, astroS.slope.y );
  astroRough += astroLw.z * astroLayerRoughness( astroGroundRough, astroS.rough );
}
if ( astroLw.w > 0.003 ) {
  astroS = astroSampleLayer( 4.0, astroUv, astroGx, astroGy );
  astroAlb += astroLw.w * astroSnowTint * astroS.albedo;
  astroPert += astroLw.w * 0.6 * vec3( astroS.slope.x, 0.0, astroS.slope.y );
  astroRough += astroLw.w * astroLayerRoughness( uSnowRoughness, astroS.rough );
}
if ( astroRockW > 0.003 ) {
  vec3 astroBw = pow( abs( astroN ), vec3( 4.0 ) );
  astroBw /= max( astroBw.x + astroBw.y + astroBw.z, 1e-4 );
  vec3 astroRockAlb = vec3( 0.0 );
  vec3 astroRockPert = vec3( 0.0 );
  float astroRockTex = 0.0;
  if ( astroBw.y > 0.02 ) {
    astroS = astroSampleLayer( 3.0, astroUv, astroGx, astroGy );
    astroRockAlb += astroBw.y * astroS.albedo;
    astroRockPert += astroBw.y * vec3( astroS.slope.x, 0.0, astroS.slope.y );
    astroRockTex += astroBw.y * astroS.rough;
  }
  if ( astroBw.x > 0.02 ) {
    vec2 uvx = astroP.zy * uTexScale;
    astroS = astroSampleLayer( 3.0, uvx, dFdx( uvx ), dFdy( uvx ) );
    astroRockAlb += astroBw.x * astroS.albedo;
    astroRockPert += astroBw.x * vec3( 0.0, astroS.slope.y, astroS.slope.x );
    astroRockTex += astroBw.x * astroS.rough;
  }
  if ( astroBw.z > 0.02 ) {
    vec2 uvz = astroP.xy * uTexScale;
    astroS = astroSampleLayer( 3.0, uvz, dFdx( uvz ), dFdy( uvz ) );
    astroRockAlb += astroBw.z * astroS.albedo;
    astroRockPert += astroBw.z * vec3( astroS.slope.x, astroS.slope.y, 0.0 );
    astroRockTex += astroBw.z * astroS.rough;
  }
  astroAlb += astroRockW * astroCliffCol * astroRockAlb;
  astroPert += astroRockW * 1.3 * astroRockPert;
  astroRough += astroRockW * astroLayerRoughness( astroCliffRough, astroRockTex );
}

// Macro variation hides tiling at distance.
astroAlb *= mix( 0.9, 1.1, astroNzFar.r );
// Wet shore: crisp darkening + glossier surface just above the waterline; rain wets everything a bit.
float astroWetDry = max( astroWet * ( 1.0 - astroSub ), uSurfaceWetness * 0.6 * ( 1.0 - astroSnow ) );
astroAlb *= mix( 1.0, 0.58, astroWetDry );
astroRough = mix( astroRough, 0.28, astroWetDry );
astroPert *= astroDetail * uNormalStrength * ( 1.0 - 0.6 * astroWetDry );

diffuseColor.rgb *= max( astroAlb, vec3( 0.0 ) );
`;

export const TERRAIN_FRAGMENT_ROUGHNESS = /* glsl */ `
float roughnessFactor = clamp( roughness * astroRough, 0.04, 1.0 );
`;

export const TERRAIN_FRAGMENT_NORMAL = /* glsl */ `
{
  vec3 astroWn = normalize( astroN + astroPert );
  normal = normalize( ( viewMatrix * vec4( astroWn, 0.0 ) ).xyz );
  #ifdef DOUBLE_SIDED
    normal *= faceDirection;
  #endif
}
`;

/** Apply the terrain GLSL injections to Three's MeshStandardMaterial shaders. */
export function patchTerrainShader(vertexShader: string, fragmentShader: string): { vertexShader: string; fragmentShader: string } {
  let vs = injectChunk(vertexShader, "common", TERRAIN_VERTEX_PARS, "after", "terrain vertex");
  vs = injectChunk(vs, "worldpos_vertex", TERRAIN_VERTEX_MAIN, "after", "terrain vertex");
  let fs = injectChunk(fragmentShader, "common", TERRAIN_FRAGMENT_PARS + TERRAIN_SEASON_PARS, "after", "terrain fragment");
  fs = injectChunk(fs, "map_fragment", TERRAIN_FRAGMENT_MAP, "replace", "terrain fragment");
  fs = injectChunk(fs, "roughnessmap_fragment", TERRAIN_FRAGMENT_ROUGHNESS, "replace", "terrain fragment");
  fs = injectChunk(fs, "normal_fragment_maps", TERRAIN_FRAGMENT_NORMAL, "replace", "terrain fragment");
  return { vertexShader: vs, fragmentShader: fs };
}

// ---------------------------------------------------------------------------
// Material
// ---------------------------------------------------------------------------

const SEABED_IDS = [BiomeId.ShallowWater, BiomeId.Beach];
const DEEP_BED_IDS = [BiomeId.DeepOcean, BiomeId.Ocean];
const ROCK_IDS = [BiomeId.Rock, BiomeId.Mountain];

/** Terrain material (MeshStandardMaterial with injected Astro terrain shading). */
export class TerrainMaterial extends THREE.MeshStandardMaterial {
  readonly isAstroTerrainMaterial = true;
  readonly astroUniforms: TerrainUniforms;
  readonly palette: PaletteConfig;
  readonly options: TerrainMaterialOptions;
  /** Last patched shader sources (for debugging/tests). */
  lastCompiled: { vertexShader: string; fragmentShader: string } | null = null;

  constructor(palette: PaletteConfig = DEFAULT_EARTH_PALETTE, options: TerrainMaterialOptions = {}) {
    super({ color: 0xffffff, roughness: 1, metalness: 0, flatShading: options.flatShading ?? false });
    // Keep Three.js' built-in type ("MeshStandardMaterial"): r187 looks up the built-in
    // shader/uniforms by material.type, so a custom type breaks shader compilation.
    this.name = "AstroTerrainMaterial";
    this.palette = palette;
    this.options = options;
    const tex = options.textures ?? getDefaultProceduralTextures();
    this.biomeLut = createBiomeLookupTexture(palette);
    const fallback = getBiomeEntry(palette, BiomeId.Grassland).ground;
    const beach = findBiomeStyle(palette, SEABED_IDS, fallback);
    const deepBed = findBiomeStyle(palette, DEEP_BED_IDS, beach);
    const rock = findBiomeStyle(palette, ROCK_IDS, fallback);
    const snow = findBiomeStyle(palette, [BiomeId.Snow], { albedo: [0.9, 0.92, 0.95], roughness: 0.6, metalness: 0 });
    const grass = getBiomeEntry(palette, BiomeId.Grassland).ground;
    const wetSand: LinearRgb = scaleLinear(findBiomeStyle(palette, [BiomeId.Beach], beach).albedo, 0.78);
    const rs = options.rockSlope ?? [0.22, 0.42];
    const df = options.detailFade ?? [80, 450];
    this.astroUniforms = {
      uAlbedoArray: { value: tex.albedoArray },
      uNormalArray: { value: tex.normalArray },
      uRoughArray: { value: tex.roughnessArray },
      uNoiseTex: { value: tex.noise },
      uTexScale: { value: options.textureScale ?? 1 / 6 },
      uNoiseScale: { value: options.noiseScale ?? 1 / 48 },
      uWaterLevel: { value: options.waterLevel ?? 0 },
      uWetBand: { value: options.wetBand ?? 0.6 },
      uSnowLine: { value: options.snowLine ?? 38 },
      uSnowCover: { value: 0 },
      uSurfaceWetness: { value: 0 },
      uRockSlope: { value: new THREE.Vector2(rs[0], rs[1]) },
      uDetailFade: { value: new THREE.Vector2(df[0], df[1]) },
      uNormalStrength: { value: options.normalStrength ?? 0.65 },
      uSeabedColor: { value: linearVec3(mixLinear(beach.albedo, wetSand, 0.4)) },
      uDeepSeabedColor: { value: linearVec3(deepBed.albedo) },
      uWetSandColor: { value: linearVec3(wetSand) },
      uRockColor: { value: linearVec3(rock.albedo) },
      uRockRoughness: { value: rock.roughness },
      uSnowColor: { value: linearVec3(snow.albedo) },
      uSnowRoughness: { value: snow.roughness },
      uGrassColor: { value: linearVec3(grass.albedo) },
      uGrassRoughness: { value: grass.roughness },
      uBiomeLut: { value: this.biomeLut },
      ...createSeasonUniformSet(),
    };
    this.biomeSource = options.biomeSource ?? "biomeId";
    const defines: Record<string, string> = { ...(this.defines ?? {}), ASTRO_TERRAIN: "" };
    if (this.biomeSource === "attributes") defines["ASTRO_BIOME_ATTRIBUTES"] = "";
    if (this.biomeSource === "biomeId") defines["ASTRO_BIOME_ID"] = "";
    this.defines = defines;
  }

  /** Per-material biome LUT (64×3 RGBA float: ground, steep, layer weights). */
  readonly biomeLut: THREE.DataTexture;
  readonly biomeSource: TerrainBiomeSource;

  /**
   * Live season update (no shader recompile): values are clamped to [0, 1].
   * { snowCoverage: 0, autumnWarmth: 0, springTint: 0 } is the default summer look.
   */
  setSeasonUniforms(params: Partial<SeasonUniforms>): void {
    applySeasonUniforms(this.astroUniforms, params);
  }

  /** Current season values. */
  getSeasonUniforms(): SeasonUniforms {
    return readSeasonUniforms(this.astroUniforms);
  }

  override dispose(): void {
    this.biomeLut.dispose();
    super.dispose();
  }

  override onBeforeCompile(shader: THREE.WebGLProgramParametersWithUniforms): void {
    Object.assign(shader.uniforms, this.astroUniforms);
    const patched = patchTerrainShader(shader.vertexShader, shader.fragmentShader);
    shader.vertexShader = patched.vertexShader;
    shader.fragmentShader = patched.fragmentShader;
    this.lastCompiled = patched;
  }

  override customProgramCacheKey(): string {
    return "astro-terrain-v2-" + this.biomeSource;
  }

  override clone(): this {
    return new TerrainMaterial(this.palette, this.options) as this;
  }
}

/** Create the terrain material for a palette (see {@link TerrainMaterialOptions}). */
export function createTerrainMaterial(
  palette: PaletteConfig = DEFAULT_EARTH_PALETTE,
  options: TerrainMaterialOptions = {},
): TerrainMaterial {
  return new TerrainMaterial(palette, options);
}

/** Update the water level used for derived depth/wetness. */
export function setTerrainWaterLevel(material: TerrainMaterial, waterLevel: number): void {
  material.astroUniforms.uWaterLevel.value = waterLevel;
}

/** Feed weather into the terrain (rain-darkened ground, snow cover). */
export function updateTerrainAtmosphere(
  material: TerrainMaterial,
  atmosphere: Pick<AtmosphereState, "surfaceWetness" | "snowCover">,
): void {
  material.astroUniforms.uSurfaceWetness.value = clamp01(atmosphere.surfaceWetness);
  material.astroUniforms.uSnowCover.value = clamp01(atmosphere.snowCover);
}

function clamp01(x: number): number {
  return Number.isFinite(x) ? Math.min(1, Math.max(0, x)) : 0;
}

function biomeRows(palette: PaletteConfig, id: number, rockFallback: { albedo: LinearRgb; roughness: number }): [number[], number[], number[]] {
  const e = getBiomeEntry(palette, id);
  const st = e.steep ?? rockFallback;
  const l = [0, 0, 0, 0];
  switch (e.textureLayer ?? TERRAIN_LAYER.grass) {
    case TERRAIN_LAYER.grass: l[0] = 1; break;
    case TERRAIN_LAYER.forestFloor: l[1] = 1; break;
    case TERRAIN_LAYER.sand: l[2] = 1; break;
    case TERRAIN_LAYER.snow: l[3] = 1; break;
    default: break; // rock = 1 - sum
  }
  return [
    [e.ground.albedo[0], e.ground.albedo[1], e.ground.albedo[2], e.ground.roughness],
    [st.albedo[0], st.albedo[1], st.albedo[2], st.roughness],
    l,
  ];
}

/**
 * Build the 64×3 RGBA float biome LUT read in the vertex shader:
 * row 0 = ground albedo + roughness, row 1 = steep albedo + roughness,
 * row 2 = texture-layer weights (grass, forestFloor, sand, snow; rock = 1 - sum).
 */
export function createBiomeLookupTexture(palette: PaletteConfig): THREE.DataTexture {
  const data = new Float32Array(BIOME_LUT_SIZE * 3 * 4);
  const rockFallback = findBiomeStyle(palette, ROCK_IDS, getBiomeEntry(palette, BiomeId.Grassland).ground);
  for (let id = 0; id < BIOME_LUT_SIZE; id++) {
    const rows = biomeRows(palette, id, rockFallback);
    for (let row = 0; row < 3; row++) data.set(rows[row] ?? [0, 0, 0, 0], (row * BIOME_LUT_SIZE + id) * 4);
  }
  const tex = new THREE.DataTexture(data, BIOME_LUT_SIZE, 3, THREE.RGBAFormat, THREE.FloatType);
  tex.name = "astro.terrain.biomeLut." + palette.id;
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Per-vertex biome attributes for {@link TerrainMaterial}. */
export interface TerrainBiomeAttributes {
  readonly aGround: THREE.BufferAttribute;
  readonly aSteep: THREE.BufferAttribute;
  readonly aLayers: THREE.BufferAttribute;
}

/**
 * Build 'aGround', 'aSteep' and 'aLayers' from one biome id per vertex.
 * Colours interpolate across triangles, giving soft biome transitions.
 */
export function createTerrainBiomeAttributes(
  palette: PaletteConfig,
  biomeIdsPerVertex: ArrayLike<number>,
): TerrainBiomeAttributes {
  const n = biomeIdsPerVertex.length;
  const ground = new Float32Array(n * 4);
  const steep = new Float32Array(n * 4);
  const layers = new Float32Array(n * 4);
  const cache = new Map<number, { g: Float32Array; s: Float32Array; l: Float32Array }>();
  const rockFallback = findBiomeStyle(palette, ROCK_IDS, getBiomeEntry(palette, BiomeId.Grassland).ground);
  for (let i = 0; i < n; i++) {
    const id = biomeIdsPerVertex[i] ?? BiomeId.Grassland;
    let c = cache.get(id);
    if (!c) {
      const rows = biomeRows(palette, id, rockFallback);
      c = { g: Float32Array.from(rows[0]), s: Float32Array.from(rows[1]), l: Float32Array.from(rows[2]) };
      cache.set(id, c);
    }
    ground.set(c.g, i * 4);
    steep.set(c.s, i * 4);
    layers.set(c.l, i * 4);
  }
  return {
    aGround: new THREE.BufferAttribute(ground, 4),
    aSteep: new THREE.BufferAttribute(steep, 4),
    aLayers: new THREE.BufferAttribute(layers, 4),
  };
}

/** Convenience: write biome attributes (and optional water attributes) onto a geometry. */
export function applyTerrainAttributes(
  geometry: THREE.BufferGeometry,
  palette: PaletteConfig,
  biomeIdsPerVertex: ArrayLike<number>,
  water?: { readonly waterDepth?: Float32Array; readonly shoreWetness?: Float32Array },
): void {
  const a = createTerrainBiomeAttributes(palette, biomeIdsPerVertex);
  geometry.setAttribute("aGround", a.aGround);
  geometry.setAttribute("aSteep", a.aSteep);
  geometry.setAttribute("aLayers", a.aLayers);
  if (water?.waterDepth) geometry.setAttribute("aWaterDepth", new THREE.BufferAttribute(water.waterDepth, 1));
  if (water?.shoreWetness) geometry.setAttribute("aShoreWetness", new THREE.BufferAttribute(water.shoreWetness, 1));
}
