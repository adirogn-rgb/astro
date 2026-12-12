/**
 * Shared human material: linear-PBR MeshStandardMaterial with vertex colours,
 * a per-vertex tint mask (InstancedMesh.setColorAt only recolours clothing,
 * aTintMask = 1) and shader-driven limb animation (Mennesker 2.0):
 *   attribute float aPartId; // 0 body, 1 head/hair, 2/3 left/right leg, 4/5 left/right arm
 *   attribute vec4  aAnim;   // per instance: (walkPhase, walkAmp, workAmp, carryAmp)
 * Legs swing about the hip pivot, arms about the shoulder pivot, the upper body
 * leans about the waist, and the whole figure bounces while walking.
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

/** Body-part ids written to aPartId by the builders. */
export const HUMAN_PART_IDS = { body: 0, head: 1, legL: 2, legR: 3, armL: 4, armR: 5 } as const;
export type HumanPartId = (typeof HUMAN_PART_IDS)[keyof typeof HUMAN_PART_IDS];

/** Rig pivots of the 1.75 m reference figure (metres, feet at y = 0). Shared by builder + shader. */
export const HUMAN_HIP_Y = 0.8;
export const HUMAN_WAIST_Y = 0.94;
export const HUMAN_SHOULDER_Y = 1.38;
export const HUMAN_NECK_Y = 1.42;
/** Reference height the rig pivots are authored for. */
export const HUMAN_RIG_HEIGHT = 1.75;
/** Shader animation amplitudes (radians / metres). */
export const HUMAN_ANIM = {
  legSwing: 0.65,
  armSwing: 0.55,
  bounce: 0.06,
  workBase: -1.05,
  workSwing: 0.85,
  workSupport: -0.35,
  carryLift: -0.85,
  workLean: 0.16,
  carryLean: 0.05,
} as const;

/** GLSL float literal. */
const f = (v: number): string => (Number.isInteger(v) ? v.toFixed(1) : String(v));

export const HUMAN_VERTEX_PARS = /* glsl */ `
attribute float aTintMask;
attribute float aPartId;
attribute vec4 aAnim;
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
// x = limb angle about its own pivot, y = upper-body lean about the waist (radians).
vec2 astroHumanAngles( float part, vec4 anim ) {
	float swing = sin( anim.x ) * anim.y;
	float work = anim.z;
	float carry = anim.w;
	float freeArm = clamp( 1.0 - work - carry, 0.0, 1.0 );
	float limb = 0.0;
	if ( part > 1.5 && part < 2.5 ) {
		limb = -swing * ${f(HUMAN_ANIM.legSwing)};
	} else if ( part > 2.5 && part < 3.5 ) {
		limb = swing * ${f(HUMAN_ANIM.legSwing)};
	} else if ( part > 3.5 && part < 4.5 ) {
		limb = swing * ${f(HUMAN_ANIM.armSwing)} * freeArm + ${f(HUMAN_ANIM.workSupport)} * work + ${f(HUMAN_ANIM.carryLift)} * carry;
	} else if ( part > 4.5 ) {
		limb = -swing * ${f(HUMAN_ANIM.armSwing)} * freeArm + ( ${f(HUMAN_ANIM.workBase)} + sin( anim.x * 2.0 ) * ${f(HUMAN_ANIM.workSwing)} ) * work + ${f(HUMAN_ANIM.carryLift)} * carry;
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

/** Appended after begin_vertex: limb swing about hip/shoulder, waist lean, walk bounce. */
export const HUMAN_BEGIN_VERTEX = /* glsl */ `
{
	float astroRigS = uHumanRigScale;
	if ( aPartId > 1.5 ) {
		float astroPivotY = ( aPartId < 3.5 ? ${f(HUMAN_HIP_Y)} : ${f(HUMAN_SHOULDER_Y)} ) * astroRigS;
		transformed = astroHumanRotX( transformed, astroPivotY, astroHumanA.x );
	}
	transformed = astroHumanRotX( transformed, ${f(HUMAN_WAIST_Y)} * astroRigS, astroHumanA.y );
	transformed.y += abs( sin( aAnim.x ) ) * ${f(HUMAN_ANIM.bounce)} * astroRigS * aAnim.y;
}
`;

/** Replacement for Three's color_vertex chunk: instance colour is masked by aTintMask. */
export const HUMAN_COLOR_VERTEX = /* glsl */ `
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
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
 * Keeps Three.js' built-in type "MeshStandardMaterial" (never overrides .type),
 * vertexColors = true. Expects aPartId (geometry) + aAnim (instanced) attributes,
 * which HumanRenderer and the builders always provide.
 */
export class HumanMaterial extends THREE.MeshStandardMaterial {
  readonly isHumanMaterial = true;
  /** Shared uniform object: rig scale for models that are not 1.75 m tall. */
  readonly rigScale: { value: number };

  constructor(options: HumanMaterialOptions = {}) {
    super({
      vertexColors: true,
      roughness: options.roughness ?? 0.82,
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
    return "astro-human-v2";
  }
}

export function createHumanMaterial(options: HumanMaterialOptions = {}): HumanMaterial {
  return new HumanMaterial(options);
}

/**
 * GL-free fallback figure (boxes, 72 triangles) used when no model is injected.
 * The app normally injects buildHumanModel() from @astro/engine-assets
 * (engine-assets depends on engine-render, so a direct import would be circular).
 * Carries aTintMask + aPartId so the animated material works unchanged.
 */
export function createFallbackHumanGeometry(): THREE.BufferGeometry {
  const P = HUMAN_PART_IDS;
  const legH = HUMAN_HIP_Y, armTop = HUMAN_SHOULDER_Y + 0.02, armBot = 0.82;
  const parts: { w: number; h: number; d: number; x: number; y: number; c: number; t: number; id: number }[] = [
    { w: 0.12, h: legH, d: 0.14, x: -0.095, y: legH / 2, c: 0.3, t: 0, id: P.legL },
    { w: 0.12, h: legH, d: 0.14, x: 0.095, y: legH / 2, c: 0.3, t: 0, id: P.legR },
    { w: 0.42, h: 0.78, d: 0.28, x: 0, y: 1.03, c: 1, t: 1, id: P.body },
    { w: 0.1, h: armTop - armBot, d: 0.1, x: -0.27, y: (armTop + armBot) / 2, c: 1, t: 1, id: P.armL },
    { w: 0.1, h: armTop - armBot, d: 0.1, x: 0.27, y: (armTop + armBot) / 2, c: 1, t: 1, id: P.armR },
    { w: 0.22, h: 0.33, d: 0.22, x: 0, y: 1.585, c: 0.65, t: 0, id: P.head },
  ];
  const pos: number[] = [], col: number[] = [], tint: number[] = [], part: number[] = [], idx: number[] = [];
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
  g.setIndex(idx);
  g.computeVertexNormals();
  g.computeBoundingBox();
  g.computeBoundingSphere();
  return g;
}
