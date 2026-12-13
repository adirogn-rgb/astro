/**
 * Animal material (sheep, deer, bird, fish, whale): linear-PBR MeshStandardMaterial with
 * vertex colours, flat shading and shader-driven animation.
 *   attribute float aPartId; // quadrupeds: 0 body, 1 head/neck, 2 FL, 3 FR, 4 BL, 5 BR
 *                            // bird: 0 body/beak/tail, 2 left wing (-X), 3 right wing (+X)
 *                            // fish/whale: 0 body/fins, 2 tail (fish: side-to-side, whale: fluke up-down)
 *   attribute vec4  aAnim;   // per instance: (phase, moveAmp, grazeAmp, flapAmp)
 * Owner: Astro 3D & Modeller.
 */
import * as THREE from "three";
import { injectChunk } from "../materials/shaderUtils.js";

export type AnimalSpecies = "sheep" | "deer" | "bird" | "fish" | "whale";
export const ANIMAL_SPECIES: readonly AnimalSpecies[] = ["sheep", "deer", "bird", "fish", "whale"];
/** Swimmers keep their own (simulation) y, like birds. */
export const AQUATIC_SPECIES: ReadonlySet<AnimalSpecies> = new Set<AnimalSpecies>(["fish", "whale"]);

export const ANIMAL_PART_ATTRIBUTE = "aPartId";
export const ANIMAL_ANIM_ATTRIBUTE = "aAnim";

/** Part ids written to aPartId. */
export const ANIMAL_PART_IDS = {
  body: 0, head: 1,
  legFL: 2, legFR: 3, legBL: 4, legBR: 5,
  wingL: 2, wingR: 3,
  tail: 2,
} as const;

/** Rig shared by animalBuilder (geometry) and the shader (pivots, metres, model space, facing +Z). */
export interface AnimalRig {
  /** Leg swing pivot height (top of the legs). */
  readonly legPivotY: number;
  readonly frontLegZ: number;
  readonly backLegZ: number;
  /** Neck pivot for grazing / head bob. */
  readonly neckPivotY: number;
  readonly neckPivotZ: number;
  /** Max leg swing at moveAmp = 1 (rad). */
  readonly legSwing: number;
  /** Head dip at grazeAmp = 1 (rad, + = nose down). */
  readonly grazeAngle: number;
  /** Body bob height at moveAmp = 1 (m). */
  readonly bob: number;
  /** Wing flap at flapAmp = 1 (rad). */
  readonly flap: number;
}

export const ANIMAL_RIGS: Readonly<Record<AnimalSpecies, AnimalRig>> = {
  sheep: { legPivotY: 0.42, frontLegZ: 0.24, backLegZ: -0.26, neckPivotY: 0.66, neckPivotZ: 0.28, legSwing: 0.55, grazeAngle: 1.05, bob: 0.03, flap: 0 },
  deer: { legPivotY: 0.78, frontLegZ: 0.3, backLegZ: -0.3, neckPivotY: 1.0, neckPivotZ: 0.3, legSwing: 0.62, grazeAngle: 1.2, bob: 0.05, flap: 0 },
  bird: { legPivotY: 0, frontLegZ: 0, backLegZ: 0, neckPivotY: 0, neckPivotZ: 0, legSwing: 0, grazeAngle: 0, bob: 0.045, flap: 0.72 },
  // Swimmers: backLegZ = tail pivot Z, legSwing = tail sweep (rad), bob = body sway.
  fish: { legPivotY: 0, frontLegZ: 0, backLegZ: -0.08, neckPivotY: 0, neckPivotZ: 0, legSwing: 0.55, grazeAngle: 0, bob: 0.12, flap: 0 },
  whale: { legPivotY: 0, frontLegZ: 0, backLegZ: -0.95, neckPivotY: 0, neckPivotZ: 0, legSwing: 0.42, grazeAngle: 0, bob: 0.05, flap: 0 },
};

const f = (v: number): string => (Number.isInteger(v) ? v.toFixed(1) : String(v));

export const ANIMAL_VERTEX_PARS = /* glsl */ `
attribute float aPartId;
attribute vec4 aAnim;
vec3 astroAnimRotX( vec3 p, float pivotY, float pivotZ, float a ) {
	float c = cos( a );
	float s = sin( a );
	float y = p.y - pivotY;
	float z = p.z - pivotZ;
	return vec3( p.x, pivotY + y * c - z * s, pivotZ + y * s + z * c );
}
vec3 astroAnimRotXDir( vec3 n, float a ) {
	float c = cos( a );
	float s = sin( a );
	return vec3( n.x, n.y * c - n.z * s, n.y * s + n.z * c );
}
vec3 astroAnimRotY( vec3 p, float pivotZ, float a ) {
	float c = cos( a );
	float s = sin( a );
	float z = p.z - pivotZ;
	return vec3( p.x * c + z * s, p.y, pivotZ - p.x * s + z * c );
}
vec3 astroAnimRotYDir( vec3 n, float a ) {
	float c = cos( a );
	float s = sin( a );
	return vec3( n.x * c + n.z * s, n.y, -n.x * s + n.z * c );
}
vec3 astroAnimRotZ( vec3 p, float a ) {
	float c = cos( a );
	float s = sin( a );
	return vec3( p.x * c - p.y * s, p.x * s + p.y * c, p.z );
}
`;

/** Species-specific vertex snippets: [after beginnormal_vertex, after begin_vertex]. */
export function animalShaderSnippets(species: AnimalSpecies): { readonly normal: string; readonly position: string } {
  const r = ANIMAL_RIGS[species];
  if (species === "fish") {
    // Side-to-side tail beat + gentle whole-body S-sway (yaw about the tail pivot).
    return {
      normal: `
float astroTailA = sin( aAnim.x * 2.0 ) * ${f(r.legSwing)} * aAnim.y;
float astroSwayA = sin( aAnim.x * 2.0 + 1.2 ) * ${f(r.bob)} * aAnim.y;
float astroNA = astroSwayA + ( aPartId > 1.5 ? astroTailA : 0.0 );
objectNormal = astroAnimRotYDir( objectNormal, astroNA );
`,
      position: `
if ( aPartId > 1.5 ) transformed = astroAnimRotY( transformed, ${f(r.backLegZ)}, astroTailA );
transformed = astroAnimRotY( transformed, 0.0, astroSwayA );
`,
    };
  }
  if (species === "whale") {
    // Slow up-down fluke stroke (pitch about the tail pivot) + soft body undulation.
    return {
      normal: `
float astroFlukeA = aPartId > 1.5 ? sin( aAnim.x ) * ${f(r.legSwing)} * aAnim.y : 0.0;
objectNormal = astroAnimRotXDir( objectNormal, astroFlukeA );
`,
      position: `
if ( aPartId > 1.5 ) transformed = astroAnimRotX( transformed, 0.0, ${f(r.backLegZ)}, astroFlukeA );
transformed.y += sin( aAnim.x + transformed.z * 0.9 ) * ${f(r.bob)} * aAnim.y;
`,
    };
  }
  if (species === "bird") {
    return {
      normal: `
float astroWingA = 0.0;
if ( aPartId > 1.5 ) astroWingA = ( aPartId < 2.5 ? -1.0 : 1.0 ) * sin( aAnim.x ) * ${f(r.flap)} * aAnim.w;
objectNormal = astroAnimRotZ( objectNormal, astroWingA );
`,
      position: `
if ( aPartId > 1.5 ) transformed = astroAnimRotZ( transformed, astroWingA );
transformed.y += cos( aAnim.x ) * ${f(r.bob)} * aAnim.w;
`,
    };
  }
  return {
    normal: `
float astroLegA = 0.0;
float astroHeadA = 0.0;
if ( aPartId > 1.5 ) {
	float astroPair = ( aPartId < 2.5 || aPartId > 4.5 ) ? 1.0 : -1.0;
	astroLegA = sin( aAnim.x ) * astroPair * ${f(r.legSwing)} * aAnim.y;
} else if ( aPartId > 0.5 ) {
	astroHeadA = aAnim.z * ( ${f(r.grazeAngle)} + sin( aAnim.x * 3.0 ) * 0.08 ) + sin( aAnim.x * 2.0 ) * 0.07 * aAnim.y;
}
objectNormal = astroAnimRotXDir( objectNormal, astroLegA + astroHeadA );
`,
    position: `
if ( aPartId > 1.5 ) {
	float astroLegZ = aPartId < 3.5 ? ${f(r.frontLegZ)} : ${f(r.backLegZ)};
	transformed = astroAnimRotX( transformed, ${f(r.legPivotY)}, astroLegZ, astroLegA );
} else if ( aPartId > 0.5 ) {
	transformed = astroAnimRotX( transformed, ${f(r.neckPivotY)}, ${f(r.neckPivotZ)}, astroHeadA );
}
transformed.y += abs( sin( aAnim.x ) ) * ${f(r.bob)} * aAnim.y;
`,
  };
}

/** Patch Three.js standard shader sources in place for one species. */
export function patchAnimalShader(shader: { vertexShader: string; fragmentShader: string }, species: AnimalSpecies): void {
  const s = animalShaderSnippets(species);
  let vs = shader.vertexShader;
  vs = injectChunk(vs, "common", ANIMAL_VERTEX_PARS, "after", "animal vertex");
  vs = injectChunk(vs, "beginnormal_vertex", s.normal, "after", "animal vertex");
  vs = injectChunk(vs, "begin_vertex", s.position, "after", "animal vertex");
  shader.vertexShader = vs;
}

export interface AnimalMaterialOptions {
  readonly roughness?: number;
  readonly metalness?: number;
  readonly flatShading?: boolean;
}

/** Keeps Three.js' built-in type "MeshStandardMaterial" (never overrides .type). */
export class AnimalMaterial extends THREE.MeshStandardMaterial {
  readonly isAnimalMaterial = true;
  readonly species: AnimalSpecies;

  constructor(species: AnimalSpecies, options: AnimalMaterialOptions = {}) {
    super({
      vertexColors: true,
      roughness: options.roughness ?? (species === "sheep" ? 0.95 : 0.8),
      metalness: options.metalness ?? 0,
      flatShading: options.flatShading ?? true,
    });
    this.species = species;
    this.name = "AstroAnimalMaterial_" + species;
  }

  override onBeforeCompile(shader: THREE.WebGLProgramParametersWithUniforms): void {
    patchAnimalShader(shader, this.species);
  }

  override customProgramCacheKey(): string {
    return "astro-animal-v1-" + this.species;
  }
}

export function createAnimalMaterial(species: AnimalSpecies, options: AnimalMaterialOptions = {}): AnimalMaterial {
  return new AnimalMaterial(species, options);
}

/**
 * GL-free box fallback per species (with aPartId + colours) so AnimalRenderer
 * works without engine-assets (which depends on engine-render: no cycle).
 */
export function createFallbackAnimalGeometry(species: AnimalSpecies): THREE.BufferGeometry {
  const r = ANIMAL_RIGS[species];
  type Box = { w: number; h: number; d: number; x: number; y: number; z: number; c: readonly [number, number, number]; id: number };
  const boxes: Box[] = [];
  if (species === "fish" || species === "whale") {
    const k = species === "fish" ? 1 : 4.5;
    const back: [number, number, number] = species === "fish" ? [0.38, 0.5, 0.62] : [0.05, 0.08, 0.13];
    boxes.push({ w: 0.1 * k, h: 0.1 * k, d: 0.4 * k, x: 0, y: 0, z: 0.05 * k, c: back, id: 0 });
    boxes.push({ w: species === "fish" ? 0.02 : 0.6, h: species === "fish" ? 0.1 : 0.04, d: 0.12 * k, x: 0, y: 0, z: -0.2 * k, c: back, id: 2 });
  } else if (species === "bird") {
    const white: [number, number, number] = [0.85, 0.86, 0.88];
    boxes.push({ w: 0.12, h: 0.1, d: 0.42, x: 0, y: 0, z: 0, c: white, id: 0 });
    boxes.push({ w: 0.48, h: 0.02, d: 0.12, x: -0.3, y: 0, z: 0, c: [0.5, 0.53, 0.56], id: 2 });
    boxes.push({ w: 0.48, h: 0.02, d: 0.12, x: 0.3, y: 0, z: 0, c: [0.5, 0.53, 0.56], id: 3 });
  } else {
    const body: [number, number, number] = species === "sheep" ? [0.82, 0.78, 0.68] : [0.42, 0.17, 0.07];
    const leg: [number, number, number] = species === "sheep" ? [0.12, 0.07, 0.045] : [0.22, 0.1, 0.05];
    const L = r.legPivotY, bw = species === "sheep" ? 0.5 : 0.4;
    boxes.push({ w: bw, h: species === "sheep" ? 0.4 : 0.36, d: Math.abs(r.frontLegZ - r.backLegZ) + 0.3, x: 0, y: L + 0.12, z: (r.frontLegZ + r.backLegZ) / 2, c: body, id: 0 });
    boxes.push({ w: 0.16, h: 0.18, d: 0.26, x: 0, y: r.neckPivotY + 0.12, z: r.neckPivotZ + 0.18, c: leg, id: 1 });
    const ids = [2, 3, 4, 5];
    for (let k = 0; k < 4; k++) {
      const x = (k % 2 === 0 ? -1 : 1) * bw * 0.28;
      const z = k < 2 ? r.frontLegZ : r.backLegZ;
      boxes.push({ w: 0.08, h: L, d: 0.08, x, y: L / 2, z, c: leg, id: ids[k]! });
    }
  }
  const pos: number[] = [], col: number[] = [], part: number[] = [], idx: number[] = [];
  for (const p of boxes) {
    const b = new THREE.BoxGeometry(p.w, p.h, p.d);
    b.translate(p.x, p.y, p.z);
    const base = pos.length / 3;
    const bp = b.getAttribute("position");
    for (let i = 0; i < bp.count; i++) {
      pos.push(bp.getX(i), bp.getY(i), bp.getZ(i));
      col.push(p.c[0], p.c[1], p.c[2]);
      part.push(p.id);
    }
    const bi = b.getIndex();
    if (bi) for (let i = 0; i < bi.count; i++) idx.push(base + bi.getX(i));
    b.dispose();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute(ANIMAL_PART_ATTRIBUTE, new THREE.Float32BufferAttribute(part, 1));
  g.setIndex(idx);
  g.computeVertexNormals();
  g.computeBoundingBox();
  g.computeBoundingSphere();
  g.name = "AstroAnimalFallback_" + species;
  return g;
}
