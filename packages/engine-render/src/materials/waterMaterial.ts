/**
 * Water PBR material: MeshStandardMaterial + onBeforeCompile (keeps Three's
 * lights, shadows, PMREM/IBL Fresnel reflections, fog and tone mapping).
 *
 * - Beer-Lambert absorption: 'T = exp(-absorption * depth)' blends clear
 *   turquoise shallows into deep azure ocean, and drives opacity so the
 *   (sandy) seabed shows through in the shallows.
 * - Animated, noise-modulated shoreline foam bands washing towards the coast.
 * - Two scrolling wave-normal layers from the tileable noise tile (slope field
 *   in B/A), each faded by pixel footprint (fwidth) and camera distance to stop
 *   mobile shimmer; lost detail is moved into roughness instead.
 * - Fresnel sky fallback (when no env map) + soft-clamped specular (no neon clipping).
 *
 * Geometry input: 'aWaterDepth' (float, world units of water above the bed).
 * No sin-hash anywhere: all noise comes from the baked tile.
 */
import * as THREE from "three";
import type { AtmosphereState, LinearRgb, PaletteConfig } from "../types.js";
import { DEFAULT_EARTH_PALETTE, mixLinear } from "./palette.js";
import { getDefaultProceduralTextures, type ProceduralTextureSet } from "./proceduralTextures.js";
import { injectChunk, linearVec3 } from "./shaderUtils.js";

export interface WaterMaterialOptions {
  readonly textures?: ProceduralTextureSet;
  /** Read per-vertex depth from 'aWaterDepth'. Default true; otherwise 'defaultDepth' is used everywhere. */
  readonly depthAttribute?: boolean;
  /** Depth used when 'depthAttribute' is false. Default 6. */
  readonly defaultDepth?: number;
  /** Wave-normal tiling per world unit for the two layers. Default [1/14, 1/5.5]. */
  readonly waveScale?: readonly [number, number];
  /** Wave strength (normal tilt). Default 0.32. */
  readonly waveStrength?: number;
  /** Wind direction (XZ) for wave scrolling. Default [0.8, 0.6]. */
  readonly windDirection?: readonly [number, number];
  /** Wave scroll speed (texture tiles per second, before scale). Default 0.035. */
  readonly waveSpeed?: number;
  /** Depth (world units) of the shoreline foam band. Default 0.9. */
  readonly foamWidth?: number;
  /** Foam band travel speed. Default 0.18. */
  readonly foamSpeed?: number;
  /** Foam amount multiplier in [0, 1+]. Default 1. */
  readonly foamAmount?: number;
  /** How see-through the shallows are, [0, 1]. Default 0.85. */
  readonly clarity?: number;
  /** Minimum opacity at zero depth. Default 0.18. */
  readonly minOpacity?: number;
  /** Fallback sky colour (linear) for Fresnel reflection when no env map is bound. */
  readonly skyColor?: LinearRgb;
  /** Strength of the fallback sky reflection. Default 0.35 (set 0 when using PMREM env maps). */
  readonly skyReflection?: number;
  /** Soft-clamp knee for outgoing radiance (specular). Default 2.5. */
  readonly highlightClamp?: number;
  /** Camera distance range over which wave detail fades. Default [120, 700]. */
  readonly detailFade?: readonly [number, number];
}

export interface WaterUniforms {
  readonly uNoiseTex: THREE.IUniform<THREE.DataTexture>;
  readonly uTime: THREE.IUniform<number>;
  readonly uShallowColor: THREE.IUniform<THREE.Vector3>;
  readonly uDeepColor: THREE.IUniform<THREE.Vector3>;
  readonly uFoamColor: THREE.IUniform<THREE.Vector3>;
  readonly uAbsorption: THREE.IUniform<THREE.Vector3>;
  readonly uClarity: THREE.IUniform<number>;
  readonly uMinOpacity: THREE.IUniform<number>;
  readonly uDefaultDepth: THREE.IUniform<number>;
  readonly uWaveScale: THREE.IUniform<THREE.Vector2>;
  readonly uWaveDir: THREE.IUniform<THREE.Vector4>;
  readonly uWaveStrength: THREE.IUniform<number>;
  readonly uFoamWidth: THREE.IUniform<number>;
  readonly uFoamSpeed: THREE.IUniform<number>;
  readonly uFoamAmount: THREE.IUniform<number>;
  readonly uSkyColor: THREE.IUniform<THREE.Vector3>;
  readonly uSkyReflection: THREE.IUniform<number>;
  readonly uHighlightClamp: THREE.IUniform<number>;
  readonly uDetailFade: THREE.IUniform<THREE.Vector2>;
}

export const WATER_VERTEX_PARS = /* glsl */ `
#ifdef ASTRO_WATER_DEPTH_ATTRIBUTE
attribute float aWaterDepth;
#else
uniform float uDefaultDepth;
#endif
varying vec3 vAstroWorldPos;
varying vec3 vAstroWorldNormal;
varying float vAstroDepth;
`;

export const WATER_VERTEX_MAIN = /* glsl */ `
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
  #ifdef ASTRO_WATER_DEPTH_ATTRIBUTE
    vAstroDepth = max( aWaterDepth, 0.0 );
  #else
    vAstroDepth = uDefaultDepth;
  #endif
}
`;

export const WATER_FRAGMENT_PARS = /* glsl */ `
uniform sampler2D uNoiseTex;
uniform float uTime;
uniform vec3 uShallowColor;
uniform vec3 uDeepColor;
uniform vec3 uFoamColor;
uniform vec3 uAbsorption;
uniform float uClarity;
uniform float uMinOpacity;
uniform vec2 uWaveScale;
uniform vec4 uWaveDir;
uniform float uWaveStrength;
uniform float uFoamWidth;
uniform float uFoamSpeed;
uniform float uFoamAmount;
uniform vec3 uSkyColor;
uniform float uSkyReflection;
uniform float uHighlightClamp;
uniform vec2 uDetailFade;
varying vec3 vAstroWorldPos;
varying vec3 vAstroWorldNormal;
varying float vAstroDepth;

// Soft knee: linear below k, asymptotically approaches 2k above it.
vec3 astroSoftClamp( vec3 x, float k ) {
  vec3 e = max( x - vec3( k ), vec3( 0.0 ) );
  return min( x, vec3( k ) ) + e / ( vec3( 1.0 ) + e / k );
}
`;

export const WATER_FRAGMENT_MAP = /* glsl */ `
vec3 astroP = vAstroWorldPos;
vec3 astroView = normalize( cameraPosition - astroP );
float astroDist = length( cameraPosition - astroP );
float astroDepth = max( vAstroDepth, 0.0 );
float astroDetail = 1.0 - smoothstep( uDetailFade.x, uDetailFade.y, astroDist );

// --- Distance/footprint-filtered wave normals (slope field in noise B/A)
vec2 astroFw = fwidth( astroP.xz );
float astroFoot = max( astroFw.x, astroFw.y );
float astroA1 = ( 1.0 - smoothstep( 0.012, 0.07, astroFoot * uWaveScale.x ) ) * astroDetail;
float astroA2 = ( 1.0 - smoothstep( 0.012, 0.07, astroFoot * uWaveScale.y ) ) * astroDetail;
vec2 astroD1 = texture2D( uNoiseTex, astroP.xz * uWaveScale.x + uWaveDir.xy * uTime ).ba * 2.0 - 1.0;
vec2 astroD2 = texture2D( uNoiseTex, astroP.xz * uWaveScale.y + uWaveDir.zw * uTime ).ba * 2.0 - 1.0;
float astroCalm = 0.35 + 0.65 * smoothstep( 0.0, 1.2, astroDepth );
vec2 astroSlope = ( astroD1 * astroA1 + astroD2 * astroA2 * 0.6 ) * uWaveStrength * astroCalm;
vec3 astroWn = normalize( normalize( vAstroWorldNormal ) + vec3( -astroSlope.x, 0.0, -astroSlope.y ) );
float astroFilterLoss = 1.0 - max( astroA1, astroA2 );
float astroFres = pow( 1.0 - clamp( dot( astroWn, astroView ), 0.0, 1.0 ), 5.0 );

// --- Beer-Lambert absorption: turquoise shallows -> deep azure
vec3 astroT = exp( -uAbsorption * astroDepth );
vec3 astroBody = mix( uDeepColor, uShallowColor, astroT );
float astroTavg = dot( astroT, vec3( 1.0 / 3.0 ) );
float astroAlpha = mix( 1.0, uMinOpacity, clamp( astroTavg * uClarity, 0.0, 1.0 ) );
astroAlpha = mix( astroAlpha, 1.0, astroFres * 0.75 );

// --- Shoreline foam: crisp edge + bands washing towards the coast
float astroNzA = texture2D( uNoiseTex, astroP.xz * 0.11 + vec2( uTime * 0.013, -uTime * 0.009 ) ).g;
float astroNzB = texture2D( uNoiseTex, astroP.xz * 0.037 - vec2( uTime * 0.007, uTime * 0.004 ) ).r;
float astroBand = 1.0 - smoothstep( 0.0, uFoamWidth, astroDepth + ( astroNzB - 0.5 ) * uFoamWidth * 0.6 );
float astroPhase = fract( astroDepth / max( uFoamWidth, 1e-3 ) * 1.6 - uTime * uFoamSpeed + astroNzB * 1.7 );
float astroAaw = clamp( fwidth( astroPhase ) * 1.5, 0.01, 0.2 );
float astroWash = smoothstep( 0.55, 0.55 + astroAaw + 0.04, astroPhase ) * ( 1.0 - smoothstep( 0.7, 0.9, astroPhase ) );
float astroEdge = 1.0 - smoothstep( 0.02, 0.1 + 0.1 * astroNzA, astroDepth );
float astroFoam = astroEdge * ( 0.75 + 0.25 * astroNzA )
  + astroWash * astroBand * smoothstep( 0.3, 0.55, astroNzA ) * ( 0.4 + 0.6 * astroDetail );
astroFoam = clamp( astroFoam * uFoamAmount, 0.0, 1.0 );

diffuseColor.rgb *= mix( astroBody, uFoamColor, astroFoam );
diffuseColor.a *= max( astroAlpha, astroFoam );
`;

export const WATER_FRAGMENT_ROUGHNESS = /* glsl */ `
float roughnessFactor = clamp( roughness + astroFilterLoss * 0.12 + astroFoam * 0.55, 0.02, 1.0 );
`;

export const WATER_FRAGMENT_NORMAL = /* glsl */ `
normal = normalize( ( viewMatrix * vec4( astroWn, 0.0 ) ).xyz );
`;

export const WATER_FRAGMENT_EMISSIVE = /* glsl */ `
totalEmissiveRadiance += uSkyColor * ( uSkyReflection * astroFres * ( 1.0 - astroFoam ) );
`;

export const WATER_FRAGMENT_OPAQUE = /* glsl */ `
outgoingLight = astroSoftClamp( outgoingLight, uHighlightClamp );
`;

/** Apply the water GLSL injections to Three's MeshStandardMaterial shaders. */
export function patchWaterShader(vertexShader: string, fragmentShader: string): { vertexShader: string; fragmentShader: string } {
  let vs = injectChunk(vertexShader, "common", WATER_VERTEX_PARS, "after", "water vertex");
  vs = injectChunk(vs, "worldpos_vertex", WATER_VERTEX_MAIN, "after", "water vertex");
  let fs = injectChunk(fragmentShader, "common", WATER_FRAGMENT_PARS, "after", "water fragment");
  fs = injectChunk(fs, "map_fragment", WATER_FRAGMENT_MAP, "replace", "water fragment");
  fs = injectChunk(fs, "roughnessmap_fragment", WATER_FRAGMENT_ROUGHNESS, "replace", "water fragment");
  fs = injectChunk(fs, "normal_fragment_maps", WATER_FRAGMENT_NORMAL, "replace", "water fragment");
  fs = injectChunk(fs, "emissivemap_fragment", WATER_FRAGMENT_EMISSIVE, "after", "water fragment");
  fs = injectChunk(fs, "opaque_fragment", WATER_FRAGMENT_OPAQUE, "before", "water fragment");
  return { vertexShader: vs, fragmentShader: fs };
}

/** Water material (MeshStandardMaterial with injected Astro water shading). */
export class WaterMaterial extends THREE.MeshStandardMaterial {
  readonly isAstroWaterMaterial = true;
  readonly astroUniforms: WaterUniforms;
  readonly palette: PaletteConfig;
  readonly options: WaterMaterialOptions;
  lastCompiled: { vertexShader: string; fragmentShader: string } | null = null;
  private readonly waveSpeed: number;
  private readonly windDir: THREE.Vector2;

  constructor(palette: PaletteConfig = DEFAULT_EARTH_PALETTE, options: WaterMaterialOptions = {}) {
    super({
      color: 0xffffff,
      roughness: palette.water.roughness,
      metalness: 0,
      transparent: true,
      depthWrite: true,
    });
    // Keep Three.js' built-in type ("MeshStandardMaterial"): r187 looks up the built-in
    // shader/uniforms by material.type, so a custom type breaks shader compilation.
    this.name = "AstroWaterMaterial";
    this.palette = palette;
    this.options = options;
    const tex = options.textures ?? getDefaultProceduralTextures();
    const ws = options.waveScale ?? [1 / 14, 1 / 5.5];
    const wd = options.windDirection ?? [0.8, 0.6];
    this.windDir = new THREE.Vector2(wd[0], wd[1]);
    if (this.windDir.lengthSq() < 1e-8) this.windDir.set(1, 0);
    this.windDir.normalize();
    this.waveSpeed = options.waveSpeed ?? 0.035;
    const df = options.detailFade ?? [120, 700];
    const w = palette.water;
    this.astroUniforms = {
      uNoiseTex: { value: tex.noise },
      uTime: { value: 0 },
      uShallowColor: { value: linearVec3(w.shallow) },
      uDeepColor: { value: linearVec3(w.deep) },
      uFoamColor: { value: linearVec3(w.foam) },
      uAbsorption: { value: linearVec3(w.absorption) },
      uClarity: { value: options.clarity ?? 0.85 },
      uMinOpacity: { value: options.minOpacity ?? 0.18 },
      uDefaultDepth: { value: options.defaultDepth ?? 6 },
      uWaveScale: { value: new THREE.Vector2(ws[0], ws[1]) },
      uWaveDir: { value: new THREE.Vector4() },
      uWaveStrength: { value: options.waveStrength ?? 0.32 },
      uFoamWidth: { value: options.foamWidth ?? 0.9 },
      uFoamSpeed: { value: options.foamSpeed ?? 0.18 },
      uFoamAmount: { value: options.foamAmount ?? 1 },
      uSkyColor: { value: linearVec3(options.skyColor ?? mixLinear(w.shallow, [0.55, 0.75, 1.0], 0.7)) },
      uSkyReflection: { value: options.skyReflection ?? 0.35 },
      uHighlightClamp: { value: options.highlightClamp ?? 2.5 },
      uDetailFade: { value: new THREE.Vector2(df[0], df[1]) },
    };
    this.updateWaveDirections();
    this.defines = { ...(this.defines ?? {}), ASTRO_WATER: "" };
    if (options.depthAttribute ?? true) this.defines["ASTRO_WATER_DEPTH_ATTRIBUTE"] = "";
  }

  /** Recompute scroll vectors for the two wave layers from the wind direction. */
  private updateWaveDirections(): void {
    const d = this.windDir;
    const s = this.waveSpeed;
    // Layer 2 travels ~35 degrees off the wind for a crossed, non-repeating look.
    const c = 0.819, sn = 0.574;
    this.astroUniforms.uWaveDir.value.set(d.x * s, d.y * s, (d.x * c - d.y * sn) * s * 1.6, (d.x * sn + d.y * c) * s * 1.6);
  }

  /** Change wind direction (XZ, any length) used for wave scrolling. */
  setWind(x: number, z: number): void {
    if (x * x + z * z < 1e-8) return;
    this.windDir.set(x, z).normalize();
    this.updateWaveDirections();
  }

  override onBeforeCompile(shader: THREE.WebGLProgramParametersWithUniforms): void {
    Object.assign(shader.uniforms, this.astroUniforms);
    const patched = patchWaterShader(shader.vertexShader, shader.fragmentShader);
    shader.vertexShader = patched.vertexShader;
    shader.fragmentShader = patched.fragmentShader;
    this.lastCompiled = patched;
  }

  override customProgramCacheKey(): string {
    return "astro-water-v1" + ((this.options.depthAttribute ?? true) ? "-a" : "-u");
  }

  override clone(): this {
    return new WaterMaterial(this.palette, this.options) as this;
  }
}

/** Create the water material for a palette (see {@link WaterMaterialOptions}). */
export function createWaterMaterial(
  palette: PaletteConfig = DEFAULT_EARTH_PALETTE,
  options: WaterMaterialOptions = {},
): WaterMaterial {
  return new WaterMaterial(palette, options);
}

/**
 * Update the animation time (seconds) of a water material. Non-finite values
 * are ignored; time is wrapped to keep float precision on long sessions.
 */
export function updateWaterTime(material: WaterMaterial, timeSec: number): void {
  if (!Number.isFinite(timeSec)) return;
  // 3600 s wrap: scroll offsets are fractions of a tileable texture, so only a
  // rare, tiny jump in the foam phase occurs once an hour.
  material.astroUniforms.uTime.value = timeSec % 3600;
}

/** Feed sky colour and wind from the atmosphere into the water. */
export function updateWaterAtmosphere(
  material: WaterMaterial,
  atmosphere: Pick<AtmosphereState, "horizonColor" | "zenithColor" | "wind">,
): void {
  const sky = mixLinear(atmosphere.horizonColor, atmosphere.zenithColor, 0.35);
  material.astroUniforms.uSkyColor.value.set(sky[0], sky[1], sky[2]);
  material.setWind(atmosphere.wind.x, atmosphere.wind.z);
  const calm = Math.min(1, Math.max(0, atmosphere.wind.speed / 12));
  material.astroUniforms.uWaveStrength.value = (material.options.waveStrength ?? 0.32) * (0.7 + 0.6 * calm);
}
