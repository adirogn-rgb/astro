/**
 * Shared human material: linear-PBR MeshStandardMaterial with vertex colours,
 * a per-vertex tint mask (InstancedMesh.setColorAt only recolours clothing,
 * aTintMask = 1) and shader-driven limb animation (Universim-style Nuggets):
 *   attribute float aPartId; // 0 body, 1 head, 2/3 left/right leg, 4/5 left/right arm,
 *                            // 6 headwear (hair rim + hat), 7 backpack, 8 hand tool
 *   attribute vec4  aAnim;   // per instance: (walkPhase, walkAmp, workAmp, carryAmp)
 * Legs swing about the hip pivot, arms (+ tool) about the shoulder pivot, head and
 * headwear nod about the neck, the pack sways, the upper body leans about the waist,
 * the belly breathes while idle and the whole figure bounces while walking.
 *
 * Livs-DNA (unique look per person, still ONE draw call): per vertex
 *   attribute float aDnaRole; // 0 fixed colour, else role + shade*0.99 (1 skin, 2 hair, 3 hat, 4 gear tone)
 * and per instance (written by HumanRenderer, 3 vec4 = 12 floats)
 *   attribute vec4 aDnaSkin;  // skin rgb (linear), headScale
 *   attribute vec4 aDnaHair;  // hair rgb (linear), gearTone 0..1 (pack / tool brightness)
 *   attribute vec4 aDnaHat;   // hat rgb (linear), marker (2 = DNA present, 1 = GL default => use vertex colours)
 * Vertex attribute budget: position, normal, color, aTintMask, aPartId, aDnaRole, aAnim,
 * aDnaSkin, aDnaHair, aDnaHat, instanceMatrix (4), instanceColor = 15 of the 16 WebGL2 minimum.
 * Owner: Astro 3D & Modeller.
 */
import * as THREE from "three";
import { injectChunk } from "../materials/shaderUtils.js";

/** Name of the per-vertex float attribute that gates instance tinting. */
export const HUMAN_TINT_ATTRIBUTE = "aTintMask";
/** Per-vertex body-part id attribute (see HUMAN_PART_IDS). */
export const HUMAN_PART_ATTRIBUTE = "aPartId";
/** Per-instance animation attribute: vec4(walkPhase, walkAmp, workAmp, carryAmp). */
export const HUMAN_ANIM_ATTRIBUTE = "aAnim";
/** Per-vertex colour-role attribute: 0 = fixed vertex colour, else role + shade * 0.99 (see HUMAN_COLOR_ROLES). */
export const HUMAN_ROLE_ATTRIBUTE = "aDnaRole";
/** Per-instance DNA attributes (vec4 each, see header). */
export const HUMAN_DNA_SKIN_ATTRIBUTE = "aDnaSkin";
export const HUMAN_DNA_HAIR_ATTRIBUTE = "aDnaHair";
export const HUMAN_DNA_HAT_ATTRIBUTE = "aDnaHat";
/** aDnaHat.w written by HumanRenderer; the WebGL default for a missing attribute is 1. */
export const HUMAN_DNA_MARKER = 2;
/** Vertex colour roles recoloured per instance by the Livs-DNA. */
export const HUMAN_COLOR_ROLES = { fixed: 0, skin: 1, hair: 2, hat: 3, gear: 4 } as const;
/** Largest shade fraction in aDnaRole (keeps role + shade strictly below role + 1). */
export const HUMAN_ROLE_SHADE_SCALE = 0.99;

/** Encode aDnaRole = role + shade * 0.99 (shade clamped to 0..1). */
export function encodeHumanRole(role: number, shade = 1): number {
  const s = shade < 0 ? 0 : shade > 1 ? 1 : shade;
  return role + s * HUMAN_ROLE_SHADE_SCALE;
}

/** Body-part ids written to aPartId by the builders (0..5 unchanged since Mennesker 2.0). */
export const HUMAN_PART_IDS = { body: 0, head: 1, legL: 2, legR: 3, armL: 4, armR: 5, headwear: 6, pack: 7, tool: 8 } as const;
export type HumanPartId = (typeof HUMAN_PART_IDS)[keyof typeof HUMAN_PART_IDS];

/** Rig pivots of the 1.75 m reference Nugget (metres, feet at y = 0): short legs, chubby body, big head. */
export const HUMAN_HIP_Y = 0.58;
export const HUMAN_WAIST_Y = 0.8;
export const HUMAN_SHOULDER_Y = 1.05;
export const HUMAN_NECK_Y = 1.12;
/** Reference height the rig pivots are authored for. */
export const HUMAN_RIG_HEIGHT = 1.75;
/** Shader animation amplitudes (radians / metres). */
export const HUMAN_ANIM = {
  legSwing: 0.75,
  armSwing: 0.6,
  bounce: 0.05,
  workBase: -1.05,
  workSwing: 0.85,
  workSupport: -0.35,
  carryLift: -0.85,
  workLean: 0.16,
  carryLean: 0.05,
  /** Head nod while walking / working / carrying (radians, + = chin down). */
  nodWalk: 0.05,
  nodWork: 0.22,
  nodWorkSwing: 0.14,
  nodCarry: 0.04,
  /** Hat lag behind the head nod (radians per walk amplitude). */
  hatLag: 0.035,
  /** Backpack sway about the shoulders (radians per walk amplitude). */
  packSway: 0.09,
  /** Idle belly breathing (fractional xz scale of the body part). */
  breath: 0.016,
} as const;

/** GLSL float literal. */
const f = (v: number): string => (Number.isInteger(v) ? v.toFixed(1) : String(v));

export const HUMAN_VERTEX_PARS = /* glsl */ `
attribute float aTintMask;
attribute float aPartId;
attribute float aDnaRole;
attribute vec4 aAnim;
attribute vec4 aDnaSkin;
attribute vec4 aDnaHair;
attribute vec4 aDnaHat;
uniform float uHumanRigScale;
vec3 astroHumanRotX( vec3 p, float pivotY, float a ) {
	float c = cos( a );
	float s = sin( a );
	float y = p.y - pivotY;
	return vec3( p.x, pivotY + y * c - p.z * s, y * s + p.z * c );
}
vec3 astroHumanRotXDir( vec3 n, float a ) {
	float c = cos( a );
	float s = sin( a );
	return vec3( n.x, n.y * c - n.z * s, n.y * s + n.z * c );
}
// Livs-DNA: per instance skin / hair / hat colour for vertices with a colour role (else the authored colour).
vec3 astroHumanPaint( vec3 base ) {
	float role = floor( aDnaRole + 0.001 );
	if ( role < 0.5 || aDnaHat.w < 1.5 ) return base;
	float shade = ( aDnaRole - role ) / ${f(HUMAN_ROLE_SHADE_SCALE)};
	if ( role < 1.5 ) return aDnaSkin.rgb * shade;
	if ( role < 2.5 ) return aDnaHair.rgb * shade;
	if ( role < 3.5 ) return aDnaHat.rgb * shade;
	return base * mix( 0.7, 1.3, aDnaHair.w );
}
// x = part angle about its own pivot, y = upper-body lean about the waist (radians).
// Parts: 0 body, 1 head, 2/3 legs, 4/5 arms, 6 headwear, 7 pack, 8 tool (follows the right arm).
vec2 astroHumanAngles( float part, vec4 anim ) {
	float swing = sin( anim.x ) * anim.y;
	float work = anim.z;
	float carry = anim.w;
	float freeArm = clamp( 1.0 - work - carry, 0.0, 1.0 );
	float nod = sin( anim.x * 2.0 + 0.6 ) * anim.y * ${f(HUMAN_ANIM.nodWalk)}
		+ ( ${f(HUMAN_ANIM.nodWork)} + sin( anim.x * 2.0 + 0.8 ) * ${f(HUMAN_ANIM.nodWorkSwing)} ) * work + ${f(HUMAN_ANIM.nodCarry)} * carry;
	float limb = 0.0;
	if ( part > 1.5 && part < 2.5 ) {
		limb = -swing * ${f(HUMAN_ANIM.legSwing)};
	} else if ( part > 2.5 && part < 3.5 ) {
		limb = swing * ${f(HUMAN_ANIM.legSwing)};
	} else if ( part > 3.5 && part < 4.5 ) {
		limb = swing * ${f(HUMAN_ANIM.armSwing)} * freeArm + ${f(HUMAN_ANIM.workSupport)} * work + ${f(HUMAN_ANIM.carryLift)} * carry;
	} else if ( ( part > 4.5 && part < 5.5 ) || part > 7.5 ) {
		limb = -swing * ${f(HUMAN_ANIM.armSwing)} * freeArm + ( ${f(HUMAN_ANIM.workBase)} + sin( anim.x * 2.0 ) * ${f(HUMAN_ANIM.workSwing)} ) * work + ${f(HUMAN_ANIM.carryLift)} * carry;
	} else if ( part > 6.5 && part < 7.5 ) {
		limb = sin( anim.x * 2.0 - 0.9 ) * anim.y * ${f(HUMAN_ANIM.packSway)};
	} else if ( part > 5.5 && part < 6.5 ) {
		limb = nod + sin( anim.x * 2.0 - 1.1 ) * anim.y * ${f(HUMAN_ANIM.hatLag)};
	} else if ( part > 0.5 && part < 1.5 ) {
		limb = nod;
	}
	float lean = ( part < 1.5 || part > 3.5 ) ? ${f(HUMAN_ANIM.workLean)} * work + ${f(HUMAN_ANIM.carryLean)} * carry : 0.0;
	return vec2( limb, lean );
}
`;

/** Appended after beginnormal_vertex: rotate normals with the limbs (sum of two X rotations). */
export const HUMAN_BEGINNORMAL_VERTEX = /* glsl */ `
vec2 astroHumanA = astroHumanAngles( aPartId, aAnim );
objectNormal = astroHumanRotXDir( objectNormal, astroHumanA.x + astroHumanA.y );
`;

/**
 * Appended after begin_vertex: DNA head scale + idle belly breathing, then limb / nod / sway about
 * the part pivot, waist lean and walk bounce.
 */
export const HUMAN_BEGIN_VERTEX = /* glsl */ `
{
	float astroRigS = uHumanRigScale;
	bool astroIsHead = ( aPartId > 0.5 && aPartId < 1.5 ) || ( aPartId > 5.5 && aPartId < 6.5 );
	if ( astroIsHead ) {
		vec3 astroNeck = vec3( 0.0, ${f(HUMAN_NECK_Y)} * astroRigS, 0.0 );
		transformed = astroNeck + ( transformed - astroNeck ) * aDnaSkin.w;
	}
	if ( aPartId < 0.5 ) {
		float astroIdle = 1.0 - smoothstep( 0.05, 0.2, aAnim.y );
		float astroBreath = 1.0 + sin( aAnim.x ) * astroIdle * ${f(HUMAN_ANIM.breath)};
		transformed.xz *= astroBreath;
	}
	float astroPivotY = ${f(HUMAN_HIP_Y)} * astroRigS;
	if ( ( aPartId > 3.5 && aPartId < 5.5 ) || aPartId > 6.5 ) {
		astroPivotY = ${f(HUMAN_SHOULDER_Y)} * astroRigS;
	} else if ( astroIsHead ) {
		astroPivotY = ${f(HUMAN_NECK_Y)} * astroRigS;
	}
	transformed = astroHumanRotX( transformed, astroPivotY, astroHumanA.x );
	transformed = astroHumanRotX( transformed, ${f(HUMAN_WAIST_Y)} * astroRigS, astroHumanA.y );
	transformed.y += abs( sin( aAnim.x ) ) * ${f(HUMAN_ANIM.bounce)} * astroRigS * aAnim.y;
}
`;

/** Replacement for Three's color_vertex chunk: instance colour is masked by aTintMask, DNA paints skin/hair/hat. */
export const HUMAN_COLOR_VERTEX = /* glsl */ `
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= astroHumanPaint( color );
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= mix( vec3( 1.0 ), instanceColor.rgb, aTintMask );
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif
`;

/** Patch Three.js standard shader sources in place (exported for tests / custom materials). */
export function patchHumanShader(shader: { vertexShader: string; fragmentShader: string }): void {
  let vs = shader.vertexShader;
  vs = injectChunk(vs, "common", HUMAN_VERTEX_PARS, "after", "human vertex");
  vs = injectChunk(vs, "color_vertex", HUMAN_COLOR_VERTEX, "replace", "human vertex");
  vs = injectChunk(vs, "beginnormal_vertex", HUMAN_BEGINNORMAL_VERTEX, "after", "human vertex");
  vs = injectChunk(vs, "begin_vertex", HUMAN_BEGIN_VERTEX, "after", "human vertex");
  shader.vertexShader = vs;
}

export interface HumanMaterialOptions {
  readonly roughness?: number;
  readonly metalness?: number;
  /** Faceted low-poly look. Default true. */
  readonly flatShading?: boolean;
  /** Model height / HUMAN_RIG_HEIGHT, scales the rig pivots. Default 1. */
  readonly rigScale?: number;
}

/**
 * Keeps Three.js' built-in type "MeshStandardMaterial" (never overrides .type; r187 rule),
 * vertexColors = true. Expects aPartId / aDnaRole (geometry) + aAnim / aDnaSkin / aDnaHair / aDnaHat
 * (instanced) attributes, which the builders and HumanRenderer always provide. Shader caching goes
 * through this.name + customProgramCacheKey().
 */
export class HumanMaterial extends THREE.MeshStandardMaterial {
  readonly isHumanMaterial = true;
  /** Shared uniform object: rig scale for models that are not 1.75 m tall. */
  readonly rigScale: { value: number };

  constructor(options: HumanMaterialOptions = {}) {
    super({
      vertexColors: true,
      roughness: options.roughness ?? 0.86,
      metalness: options.metalness ?? 0,
      flatShading: options.flatShading ?? true,
    });
    this.name = "AstroHumanMaterial";
    this.rigScale = { value: options.rigScale ?? 1 };
  }

  override onBeforeCompile(shader: THREE.WebGLProgramParametersWithUniforms): void {
    shader.uniforms["uHumanRigScale"] = this.rigScale;
    patchHumanShader(shader);
  }

  override customProgramCacheKey(): string {
    return "astro-human-v3-nugget-dna";
  }
}

export function createHumanMaterial(options: HumanMaterialOptions = {}): HumanMaterial {
  return new HumanMaterial(options);
}

/**
 * GL-free fallback figure (boxes, 72 triangles, Nugget proportions) used when no model is injected.
 * The app normally injects buildHumanModel() from @astro/engine-assets
 * (engine-assets depends on engine-render, so a direct import would be circular).
 * Carries aTintMask + aPartId (+ a skin colour role on the head) so the animated, DNA-aware material works unchanged.
 */
export function createFallbackHumanGeometry(): THREE.BufferGeometry {
  const P = HUMAN_PART_IDS;
  const legH = HUMAN_HIP_Y, armTop = HUMAN_SHOULDER_Y + 0.04, armBot = 0.6;
  const skinRole = encodeHumanRole(HUMAN_COLOR_ROLES.skin, 1);
  const parts: { w: number; h: number; d: number; x: number; y: number; c: number; t: number; id: number; role: number }[] = [
    { w: 0.17, h: legH, d: 0.2, x: -0.12, y: legH / 2, c: 0.3, t: 0, id: P.legL, role: 0 },
    { w: 0.17, h: legH, d: 0.2, x: 0.12, y: legH / 2, c: 0.3, t: 0, id: P.legR, role: 0 },
    { w: 0.52, h: 0.7, d: 0.42, x: 0, y: 0.8, c: 1, t: 1, id: P.body, role: 0 },
    { w: 0.12, h: armTop - armBot, d: 0.12, x: -0.35, y: (armTop + armBot) / 2, c: 1, t: 1, id: P.armL, role: 0 },
    { w: 0.12, h: armTop - armBot, d: 0.12, x: 0.35, y: (armTop + armBot) / 2, c: 1, t: 1, id: P.armR, role: 0 },
    { w: 0.5, h: 0.58, d: 0.5, x: 0, y: 1.42, c: 0.65, t: 0, id: P.head, role: skinRole },
  ];
  const pos: number[] = [], col: number[] = [], tint: number[] = [], part: number[] = [], role: number[] = [], idx: number[] = [];
  for (const p of parts) {
    const b = new THREE.BoxGeometry(p.w, p.h, p.d);
    b.translate(p.x, p.y, 0);
    const base = pos.length / 3;
    const bp = b.getAttribute("position");
    for (let i = 0; i < bp.count; i++) {
      pos.push(bp.getX(i), bp.getY(i), bp.getZ(i));
      col.push(p.c, p.c * (p.t ? 1 : 0.8), p.c * (p.t ? 1 : 0.65));
      tint.push(p.t);
      part.push(p.id);
      role.push(p.role);
    }
    const bi = b.getIndex();
    if (bi) for (let i = 0; i < bi.count; i++) idx.push(base + bi.getX(i));
    b.dispose();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute(HUMAN_TINT_ATTRIBUTE, new THREE.Float32BufferAttribute(tint, 1));
  g.setAttribute(HUMAN_PART_ATTRIBUTE, new THREE.Float32BufferAttribute(part, 1));
  g.setAttribute(HUMAN_ROLE_ATTRIBUTE, new THREE.Float32BufferAttribute(role, 1));
  g.setIndex(idx);
  g.computeVertexNormals();
  g.computeBoundingBox();
  g.computeBoundingSphere();
  return g;
}
