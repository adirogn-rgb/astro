/**
 * Road + bridge structure PBR materials: MeshStandardMaterial + onBeforeCompile, so Three's
 * linear PBR lighting, shadows, PMREM/IBL, fog and ACES tone mapping all work unchanged.
 * Patterns (dirt ruts, cobble setts, asphalt + sidewalks + muted markings) are procedural,
 * anti-aliased with fwidth and faded with distance; all noise comes from the shared 128x128
 * tile (no sin-hash). material.type stays "MeshStandardMaterial".
 */
import * as THREE from "three";
import { BiomeId } from "@astro/engine-world";
import type { LinearRgb, PaletteConfig } from "../types.js";
import { DEFAULT_EARTH_PALETTE, getBiomeEntry, mixLinear, scaleLinear } from "../materials/palette.js";
import { getDefaultProceduralTextures } from "../materials/proceduralTextures.js";
import { injectChunk, linearVec3 } from "../materials/shaderUtils.js";
import type { BridgeStructureMaterialOptions, BridgeStructureUniforms, RoadMaterialOptions, RoadMaterialUniforms } from "./types.js";

export const ROAD_VERTEX_PARS = /* glsl */ `
attribute float aRoadEra;
attribute vec4 aRoadFlags;
varying vec2 vAstroRoadUv;
varying float vAstroRoadEra;
varying vec4 vAstroRoadFlags;
varying vec3 vAstroRoadWorld;
`;

export const ROAD_VERTEX_MAIN = /* glsl */ `
{
  vAstroRoadUv = uv;
  vAstroRoadEra = aRoadEra;
  vAstroRoadFlags = aRoadFlags;
  vec4 astroRoadW = vec4( transformed, 1.0 );
  #ifdef USE_INSTANCING
    astroRoadW = instanceMatrix * astroRoadW;
  #endif
  vAstroRoadWorld = ( modelMatrix * astroRoadW ).xyz;
}
`;

export const ROAD_FRAGMENT_PARS = /* glsl */ `
uniform sampler2D uNoiseTex;
uniform vec3 uRoadDirt;
uniform vec3 uRoadDirtDark;
uniform vec3 uRoadGravel;
uniform vec3 uRoadCobble;
uniform vec3 uRoadFlagstone;
uniform vec3 uRoadCurb;
uniform vec3 uRoadAsphalt;
uniform vec3 uRoadSidewalk;
uniform vec3 uRoadMarking;
uniform vec3 uRoadShoulder;
uniform vec4 uRoadRough;
uniform vec2 uRoadDetailFade;
uniform vec2 uRoadDash;
uniform float uRoadMarkingStrength;
uniform float uRoadEdgeNoise;
varying vec2 vAstroRoadUv;
varying float vAstroRoadEra;
varying vec4 vAstroRoadFlags;
varying vec3 vAstroRoadWorld;
float astroRoadRoughness = 0.9;
float astroAaStep( float edge, float x, float w ) { return smoothstep( edge - w, edge + w, x ); }
float astroBand( float x, float a, float b, float w ) { return astroAaStep( a, x, w ) * ( 1.0 - astroAaStep( b, x, w ) ); }
`;

export const ROAD_FRAGMENT_COLOR = /* glsl */ `
{
  float jm = vAstroRoadFlags.x;
  float shoulder = clamp( vAstroRoadFlags.y, 0.0, 1.0 );
  float hw = max( vAstroRoadFlags.z, 0.05 );
  float sw = max( vAstroRoadFlags.w, 0.0 );
  float lat = abs( vAstroRoadUv.x );
  float along = vAstroRoadUv.y;
  vec2 wxz = vAstroRoadWorld.xz;
  float plaza = step( 0.975, jm );
  vec2 pc = mix( vec2( vAstroRoadUv.x, along ), wxz, plaza );
  // All derivatives before any branching (uniform control flow).
  float fpx = max( length( fwidth( pc ) ), 1e-4 );
  float latAa = max( fwidth( lat ), 1e-4 );
  float alongAa = max( fwidth( along ), 1e-4 );
  float jmAa = max( fwidth( jm ), 1e-4 );
  float uAa = max( fwidth( vAstroRoadUv.x ), 1e-4 );
  float viewDist = length( vViewPosition );
  float detail = ( 1.0 - smoothstep( uRoadDetailFade.x, uRoadDetailFade.y, viewDist ) ) * ( 1.0 - smoothstep( 0.06, 0.25, fpx ) );
  vec4 nLo = texture( uNoiseTex, wxz * 0.071 + vec2( 0.13, 0.57 ) );
  vec4 nHi = texture( uNoiseTex, wxz * 0.43 + vec2( 0.71, 0.29 ) );
  float era = vAstroRoadEra;
  vec3 col;
  float rough;
  if ( era < 0.5 ) {
    // Dirt / gravel track: warm, organic, two worn wheel ruts and a grassy crown.
    // ruts/crown follow the ribbon only; they fade out before plazas/caps (no fan-shaped rings)
    float trackW = 1.0 - smoothstep( 0.5, 0.97, jm );
    float rut = exp( -pow( ( lat - hw * 0.42 ) / ( hw * 0.14 ), 2.0 ) ) * trackW;
    float crown = ( 1.0 - smoothstep( 0.0, hw * 0.2, lat ) ) * trackW;
    col = mix( uRoadDirt, uRoadDirtDark, clamp( nLo.r * 0.8 + rut * 0.35 - 0.2, 0.0, 1.0 ) );
    col = mix( col, uRoadGravel, smoothstep( 0.55, 0.8, nHi.g ) * 0.5 * detail );
    col = mix( col, uRoadShoulder, crown * smoothstep( 0.45, 0.75, nLo.g ) * 0.35 );
    col *= mix( 1.0, 0.86 + 0.28 * nHi.b, detail );
    rough = uRoadRough.x - rut * 0.06;
  } else if ( era < 1.5 ) {
    // Cobble setts in running bond, mortar joints, per-stone tint, warm stone curb.
    vec2 sz = vec2( 0.26, 0.18 );
    vec2 sc = pc / sz;
    float row = floor( sc.y );
    sc.x += 0.5 * mod( row, 2.0 );
    vec2 cell = floor( sc );
    vec2 f = fract( sc );
    vec2 dj = min( f, 1.0 - f ) * sz;
    float joint = min( dj.x, dj.y );
    float stone = astroAaStep( 0.012 + 0.006 * nHi.r, joint, fpx );
    vec4 sId = textureLod( uNoiseTex, cell * vec2( 0.1373, 0.0917 ) + vec2( 0.31, 0.77 ), 0.0 );
    vec3 sCol = mix( uRoadCobble, uRoadFlagstone, sId.g ) * ( 0.84 + 0.32 * sId.r );
    float dome = smoothstep( 0.0, 0.06, joint );
    vec3 pat = mix( uRoadCobble * 0.55, sCol * ( 0.8 + 0.2 * dome ), stone );
    vec3 avg = mix( uRoadCobble, uRoadFlagstone, 0.5 ) * 0.9;
    col = mix( avg, pat, detail );
    rough = mix( uRoadRough.y + 0.08, uRoadRough.y - 0.06 * sId.b, stone * detail );
    float curb = astroAaStep( hw - 0.24, lat, latAa ) * ( 1.0 - astroAaStep( hw + 0.02, lat, latAa ) );
    float curbJ = textureLod( uNoiseTex, vec2( floor( pc.y / 0.7 ) * 0.173, 0.5 ), 0.0 ).g;
    col = mix( col, uRoadCurb * ( 0.9 + 0.2 * curbJ ), curb );
    rough = mix( rough, uRoadRough.w, curb );
  } else {
    // Asphalt: charcoal with aggregate, muted dashed centre line, edge lines or sidewalks, crosswalks.
    float roadw = hw - sw;
    col = uRoadAsphalt * ( 0.86 + 0.28 * nLo.r ) * mix( 1.0, 0.9 + 0.2 * nHi.g, detail );
    rough = uRoadRough.z + ( nLo.g - 0.5 ) * 0.08;
    // centre/edge lines are fully gone before the crosswalk band (jm 0.3..0.85) and the plaza
    float noJunction = 1.0 - smoothstep( 0.1, 0.22, jm );
    float ratio = uRoadDash.x / max( uRoadDash.y, 1e-3 );
    float fa = fract( along / max( uRoadDash.y, 1e-3 ) );
    float dw = alongAa / max( uRoadDash.y, 1e-3 );
    float dash = smoothstep( 0.0, dw, fa ) * ( 1.0 - smoothstep( ratio - dw, ratio + dw, fa ) );
    float center = ( 1.0 - astroAaStep( 0.06, lat, latAa ) ) * dash * noJunction * step( 2.4, roadw );
    float edgeLine = astroBand( lat, roadw - 0.38, roadw - 0.26, latAa ) * ( 1.0 - step( 0.01, sw ) ) * noJunction;
    float cwStripe = astroBand( fract( vAstroRoadUv.x / 0.9 + 0.25 ), 0.1, 0.55, uAa / 0.9 );
    float crosswalk = astroBand( jm, 0.3, 0.85, jmAa ) * ( 1.0 - astroAaStep( roadw - 0.3, lat, latAa ) ) * cwStripe * ( 1.0 - plaza );
    float markAmt = max( max( center, edgeLine ), crosswalk ) * uRoadMarkingStrength * mix( 0.6, 1.0, detail ) * ( 0.8 + 0.2 * nHi.r );
    col = mix( col, uRoadMarking, markAmt );
    rough = mix( rough, uRoadRough.w * 0.8, markAmt );
    if ( sw > 0.0 ) {
      float side = astroAaStep( roadw, lat, latAa ) * ( 1.0 - astroAaStep( hw + 0.02, lat, latAa ) );
      float curbBand = astroBand( lat, roadw, roadw + 0.16, latAa );
      float sj = min( fract( pc.y / 1.2 ), 1.0 - fract( pc.y / 1.2 ) ) * 1.2;
      float slabJ = 1.0 - astroAaStep( 0.012, sj, alongAa + fpx * 0.5 );
      vec3 swCol = uRoadSidewalk * ( 0.92 + 0.16 * nHi.g ) * ( 1.0 - 0.25 * slabJ * detail );
      swCol = mix( swCol, uRoadCurb, curbBand );
      col = mix( col, swCol, side );
      rough = mix( rough, uRoadRough.w, side );
    }
  }
  // Soft shoulder: the skirt beyond the paved edge is always warm earth (never curb/sidewalk
  // white), feathered with noise that is pinned to 0 at both ends so alpha is exactly 1 at the
  // paved edge and exactly 0 at the outer (terrain-tucked) edge: no hard rim, no floating lip.
  float skirt = max( smoothstep( 0.0, 0.2, shoulder ), astroAaStep( hw + 0.03, lat, latAa ) );
  vec3 earth = uRoadShoulder * ( 0.86 + 0.28 * nLo.b ) * mix( 1.0, 0.9 + 0.2 * nHi.g, detail );
  col = mix( col, earth, skirt * 0.85 );
  float jitter = ( nHi.r - 0.5 ) * uRoadEdgeNoise * ( era < 0.5 ? 1.6 : 0.8 );
  float e = clamp( shoulder + jitter * 4.0 * shoulder * ( 1.0 - shoulder ), 0.0, 1.0 );
  diffuseColor.rgb *= col;
  diffuseColor.a *= 1.0 - smoothstep( 0.04, 0.96, e );
  rough = mix( rough, uRoadRough.x, skirt );
  astroRoadRoughness = clamp( rough, 0.04, 1.0 );
}
`;

export const ROAD_FRAGMENT_ROUGHNESS = /* glsl */ `
float roughnessFactor = astroRoadRoughness;
`;

/** Apply the road GLSL injections to Three's standard shaders. */
export function patchRoadShader(vertexShader: string, fragmentShader: string): { vertexShader: string; fragmentShader: string } {
  let vs = injectChunk(vertexShader, "common", ROAD_VERTEX_PARS, "after", "road vertex");
  vs = injectChunk(vs, "begin_vertex", ROAD_VERTEX_MAIN, "after", "road vertex");
  let fs = injectChunk(fragmentShader, "common", ROAD_FRAGMENT_PARS, "after", "road fragment");
  fs = injectChunk(fs, "color_fragment", ROAD_FRAGMENT_COLOR, "after", "road fragment");
  fs = injectChunk(fs, "roughnessmap_fragment", ROAD_FRAGMENT_ROUGHNESS, "replace", "road fragment");
  return { vertexShader: vs, fragmentShader: fs };
}

function road(palette: PaletteConfig, key: string, fallback: LinearRgb): { albedo: LinearRgb; roughness: number } {
  const m = palette.roads[key];
  return m ? { albedo: m.albedo, roughness: m.roughness } : { albedo: fallback, roughness: 0.85 };
}

export class RoadMaterial extends THREE.MeshStandardMaterial {
  readonly isAstroRoadMaterial = true;
  readonly astroUniforms: RoadMaterialUniforms;
  readonly palette: PaletteConfig;
  readonly options: RoadMaterialOptions;
  lastCompiled: { vertexShader: string; fragmentShader: string } | null = null;

  constructor(palette: PaletteConfig = DEFAULT_EARTH_PALETTE, options: RoadMaterialOptions = {}) {
    const transparent = options.transparent ?? true;
    super({
      color: 0xffffff,
      roughness: 0.85,
      metalness: 0,
      transparent,
      depthWrite: true,
      polygonOffset: options.polygonOffset ?? true,
      polygonOffsetFactor: options.polygonOffsetFactor ?? -1,
      polygonOffsetUnits: options.polygonOffsetUnits ?? -2,
    });
    // Never override this.type: Three r187 resolves the built-in shader by material.type.
    this.name = "AstroRoadMaterial";
    this.palette = palette;
    this.options = options;
    const tex = options.textures ?? getDefaultProceduralTextures();
    const dirt = road(palette, "dirt", [0.35, 0.2, 0.09]);
    const gravel = road(palette, "gravel", [0.4, 0.33, 0.23]);
    const cobble = road(palette, "cobble", [0.35, 0.28, 0.2]);
    const flag = road(palette, "flagstone", [0.43, 0.37, 0.29]);
    const curb = road(palette, "curb", [0.5, 0.45, 0.38]);
    const asphalt = road(palette, "asphalt", [0.05, 0.05, 0.06]);
    const sidewalk = road(palette, "sidewalk", [0.54, 0.49, 0.42]);
    const marking = road(palette, "marking", [0.83, 0.79, 0.68]);
    const grass = getBiomeEntry(palette, BiomeId.Grassland).ground.albedo;
    const [f0, f1] = options.detailFade ?? [60, 420];
    const [dash, period] = options.centerLineDash ?? [3, 7];
    this.astroUniforms = {
      uNoiseTex: { value: tex.noise },
      uRoadDirt: { value: linearVec3(dirt.albedo) },
      uRoadDirtDark: { value: linearVec3(scaleLinear(dirt.albedo, 0.72)) },
      uRoadGravel: { value: linearVec3(gravel.albedo) },
      uRoadCobble: { value: linearVec3(cobble.albedo) },
      uRoadFlagstone: { value: linearVec3(flag.albedo) },
      // warm, natural stone/concrete: tone the near-white palette entries down so they don't read as
      // neon white under ACES in full sun
      uRoadCurb: { value: linearVec3(mixLinear(scaleLinear(curb.albedo, 0.72), dirt.albedo, 0.12)) },
      uRoadAsphalt: { value: linearVec3(asphalt.albedo) },
      uRoadSidewalk: { value: linearVec3(mixLinear(scaleLinear(sidewalk.albedo, 0.74), dirt.albedo, 0.1)) },
      uRoadMarking: { value: linearVec3(mixLinear(scaleLinear(marking.albedo, 0.68), dirt.albedo, 0.06)) },
      uRoadShoulder: { value: linearVec3(mixLinear(dirt.albedo, grass, 0.45)) },
      uRoadRough: { value: new THREE.Vector4(dirt.roughness, cobble.roughness, asphalt.roughness, sidewalk.roughness) },
      uRoadDetailFade: { value: new THREE.Vector2(f0, Math.max(f0 + 1, f1)) },
      uRoadDash: { value: new THREE.Vector2(dash, Math.max(dash + 0.1, period)) },
      uRoadMarkingStrength: { value: Math.min(1, Math.max(0, options.markingStrength ?? 0.6)) },
      uRoadEdgeNoise: { value: options.edgeNoise ?? 0.35 },
    };
    this.defines = { ...(this.defines ?? {}), ASTRO_ROAD: "" };
  }

  override onBeforeCompile(shader: THREE.WebGLProgramParametersWithUniforms): void {
    Object.assign(shader.uniforms, this.astroUniforms);
    const patched = patchRoadShader(shader.vertexShader, shader.fragmentShader);
    shader.vertexShader = patched.vertexShader;
    shader.fragmentShader = patched.fragmentShader;
    this.lastCompiled = patched;
  }

  override customProgramCacheKey(): string {
    return "astro-road-v2";
  }

  override clone(): this {
    return new RoadMaterial(this.palette, this.options) as this;
  }
}

/** Create the road material (ground ribbons, plazas, caps and bridge decks). */
export function createRoadMaterial(palette: PaletteConfig = DEFAULT_EARTH_PALETTE, options: RoadMaterialOptions = {}): RoadMaterial {
  return new RoadMaterial(palette, options);
}

// ---------------------------------------------------------------------------
// Bridge structure material (vertex/instance coloured, per-part PBR via aAstroStruct)
// ---------------------------------------------------------------------------

export const STRUCT_VERTEX_PARS = /* glsl */ `
attribute vec3 aAstroStruct;
varying vec3 vAstroStruct;
varying vec3 vAstroStructWorld;
varying vec3 vAstroStructNormal;
`;

export const STRUCT_VERTEX_MAIN = /* glsl */ `
{
  vAstroStruct = aAstroStruct;
  vec4 astroSW = vec4( transformed, 1.0 );
  mat3 astroSR = mat3( modelMatrix );
  #ifdef USE_INSTANCING
    astroSW = instanceMatrix * astroSW;
    astroSR = astroSR * mat3( instanceMatrix );
  #endif
  vAstroStructWorld = ( modelMatrix * astroSW ).xyz;
  vAstroStructNormal = normalize( astroSR * objectNormal );
}
`;

export const STRUCT_FRAGMENT_PARS = /* glsl */ `
uniform sampler2D uNoiseTex;
uniform vec2 uStructDetailFade;
varying vec3 vAstroStruct;
varying vec3 vAstroStructWorld;
varying vec3 vAstroStructNormal;
float astroStructRough = 0.85;
`;

export const STRUCT_FRAGMENT_COLOR = /* glsl */ `
{
  vec3 n = normalize( vAstroStructNormal );
  vec3 w = vAstroStructWorld;
  vec3 an = abs( n );
  vec2 pc = an.y > 0.7 ? w.xz : ( an.x > an.z ? w.zy : w.xy );
  float fpx = max( length( fwidth( pc ) ), 1e-4 );
  float detail = ( 1.0 - smoothstep( uStructDetailFade.x, uStructDetailFade.y, length( vViewPosition ) ) ) * ( 1.0 - smoothstep( 0.05, 0.2, fpx ) );
  vec4 nA = texture( uNoiseTex, pc * 0.21 + vec2( 0.17, 0.43 ) );
  vec4 nS = texture( uNoiseTex, vec2( ( w.x + w.z ) * 0.37, w.y * 0.06 ) );
  vec4 nG = texture( uNoiseTex, vec2( pc.x * 0.05, pc.y * 1.7 ) );
  float pattern = vAstroStruct.z;
  float tone = 0.88 + 0.24 * nA.r;
  // stone blocks (running bond, 0.55 x 0.3 m)
  vec2 bs = vec2( 0.55, 0.3 );
  vec2 bc = pc / bs;
  bc.x += 0.5 * mod( floor( bc.y ), 2.0 );
  vec2 bf = min( fract( bc ), 1.0 - fract( bc ) ) * bs;
  float mortar = 1.0 - astroStructStep( 0.015, min( bf.x, bf.y ), fpx );
  float isStone = 1.0 - step( 0.5, abs( pattern - 1.0 ) );
  float isWood = 1.0 - step( 0.5, abs( pattern - 2.0 ) );
  tone *= 1.0 - 0.35 * mortar * isStone * detail;
  tone *= mix( 1.0, 0.82 + 0.36 * nG.g, isWood * detail );
  float grime = smoothstep( 0.35, 0.8, nS.r ) * 0.18 + ( n.y < -0.5 ? 0.12 : 0.0 );
  diffuseColor.rgb *= tone * ( 1.0 - grime * mix( 0.5, 1.0, detail ) );
  astroStructRough = clamp( vAstroStruct.x + ( nA.g - 0.5 ) * 0.1 + mortar * isStone * 0.08, 0.04, 1.0 );
}
`;

export const STRUCT_FRAGMENT_HELPERS = /* glsl */ `
float astroStructStep( float edge, float x, float w ) { return smoothstep( edge - w, edge + w, x ); }
`;

export function patchBridgeStructureShader(vertexShader: string, fragmentShader: string): { vertexShader: string; fragmentShader: string } {
  let vs = injectChunk(vertexShader, "common", STRUCT_VERTEX_PARS, "after", "bridge vertex");
  vs = injectChunk(vs, "begin_vertex", STRUCT_VERTEX_MAIN, "after", "bridge vertex");
  let fs = injectChunk(fragmentShader, "common", STRUCT_FRAGMENT_PARS + STRUCT_FRAGMENT_HELPERS, "after", "bridge fragment");
  fs = injectChunk(fs, "color_fragment", STRUCT_FRAGMENT_COLOR, "after", "bridge fragment");
  fs = injectChunk(fs, "roughnessmap_fragment", "float roughnessFactor = astroStructRough;", "replace", "bridge fragment");
  fs = injectChunk(fs, "metalnessmap_fragment", "float metalnessFactor = vAstroStruct.y;", "replace", "bridge fragment");
  return { vertexShader: vs, fragmentShader: fs };
}

export class BridgeStructureMaterial extends THREE.MeshStandardMaterial {
  readonly isAstroBridgeStructureMaterial = true;
  readonly astroUniforms: BridgeStructureUniforms;
  readonly palette: PaletteConfig;
  readonly options: BridgeStructureMaterialOptions;
  lastCompiled: { vertexShader: string; fragmentShader: string } | null = null;

  constructor(palette: PaletteConfig = DEFAULT_EARTH_PALETTE, options: BridgeStructureMaterialOptions = {}) {
    super({ color: 0xffffff, roughness: 0.85, metalness: 0, vertexColors: true });
    this.name = "AstroBridgeStructureMaterial";
    this.palette = palette;
    this.options = options;
    const tex = options.textures ?? getDefaultProceduralTextures();
    const [f0, f1] = options.detailFade ?? [50, 360];
    this.astroUniforms = {
      uNoiseTex: { value: tex.noise },
      uStructDetailFade: { value: new THREE.Vector2(f0, Math.max(f0 + 1, f1)) },
    };
    this.defines = { ...(this.defines ?? {}), ASTRO_BRIDGE: "" };
  }

  override onBeforeCompile(shader: THREE.WebGLProgramParametersWithUniforms): void {
    Object.assign(shader.uniforms, this.astroUniforms);
    const patched = patchBridgeStructureShader(shader.vertexShader, shader.fragmentShader);
    shader.vertexShader = patched.vertexShader;
    shader.fragmentShader = patched.fragmentShader;
    this.lastCompiled = patched;
  }

  override customProgramCacheKey(): string {
    return "astro-bridge-structure-v1";
  }

  override clone(): this {
    return new BridgeStructureMaterial(this.palette, this.options) as this;
  }
}

/** Create the bridge structure material (deck slab, beams, parapets, piers, abutments). */
export function createBridgeStructureMaterial(
  palette: PaletteConfig = DEFAULT_EARTH_PALETTE,
  options: BridgeStructureMaterialOptions = {},
): BridgeStructureMaterial {
  return new BridgeStructureMaterial(palette, options);
}
