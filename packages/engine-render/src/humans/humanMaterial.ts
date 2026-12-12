/**
 * Shared human material: linear-PBR MeshStandardMaterial with vertex colours and
 * a per-vertex tint mask, so InstancedMesh.setColorAt only recolours clothing
 * (aTintMask = 1) and never skin, hair or boots (aTintMask = 0).
 * Owner: Astro 3D & Modeller.
 */
import * as THREE from "three";
import { injectChunk } from "../materials/shaderUtils.js";

/** Name of the per-vertex float attribute that gates instance tinting. */
export const HUMAN_TINT_ATTRIBUTE = "aTintMask";

export const HUMAN_VERTEX_PARS = /* glsl */ `
attribute float aTintMask;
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
  shader.vertexShader = vs;
}

export interface HumanMaterialOptions {
  readonly roughness?: number;
  readonly metalness?: number;
  /** Faceted low-poly look. Default true. */
  readonly flatShading?: boolean;
}

/**
 * Keeps Three.js' built-in type "MeshStandardMaterial" (never overrides .type),
 * vertexColors = true.
 */
export class HumanMaterial extends THREE.MeshStandardMaterial {
  readonly isHumanMaterial = true;

  constructor(options: HumanMaterialOptions = {}) {
    super({
      vertexColors: true,
      roughness: options.roughness ?? 0.82,
      metalness: options.metalness ?? 0,
      flatShading: options.flatShading ?? true,
    });
    this.name = "AstroHumanMaterial";
  }

  override onBeforeCompile(shader: THREE.WebGLProgramParametersWithUniforms): void {
    patchHumanShader(shader);
  }

  override customProgramCacheKey(): string {
    return "astro-human-v1";
  }
}

export function createHumanMaterial(options: HumanMaterialOptions = {}): HumanMaterial {
  return new HumanMaterial(options);
}

/**
 * GL-free fallback figure (boxes, ~60 triangles) used when no model is injected.
 * The app normally injects buildHumanModel() from @astro/engine-assets
 * (engine-assets depends on engine-render, so a direct import would be circular).
 */
export function createFallbackHumanGeometry(): THREE.BufferGeometry {
  const parts: { w: number; h: number; d: number; x: number; y: number; c: number; t: number }[] = [
    { w: 0.12, h: 0.76, d: 0.14, x: -0.095, y: 0.38, c: 0.3, t: 0 },
    { w: 0.12, h: 0.76, d: 0.14, x: 0.095, y: 0.38, c: 0.3, t: 0 },
    { w: 0.42, h: 0.72, d: 0.28, x: 0, y: 1.02, c: 1, t: 1 },
    { w: 0.1, h: 0.56, d: 0.1, x: -0.27, y: 1.08, c: 1, t: 1 },
    { w: 0.1, h: 0.56, d: 0.1, x: 0.27, y: 1.08, c: 1, t: 1 },
    { w: 0.22, h: 0.3, d: 0.22, x: 0, y: 1.6, c: 0.65, t: 0 },
  ];
  const pos: number[] = [], col: number[] = [], tint: number[] = [], idx: number[] = [];
  for (const p of parts) {
    const b = new THREE.BoxGeometry(p.w, p.h, p.d);
    b.translate(p.x, p.y, 0);
    const base = pos.length / 3;
    const bp = b.getAttribute("position");
    for (let i = 0; i < bp.count; i++) {
      pos.push(bp.getX(i), bp.getY(i), bp.getZ(i));
      col.push(p.c, p.c * (p.t ? 1 : 0.8), p.c * (p.t ? 1 : 0.65));
      tint.push(p.t);
    }
    const bi = b.getIndex();
    if (bi) for (let i = 0; i < bi.count; i++) idx.push(base + bi.getX(i));
    b.dispose();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute(HUMAN_TINT_ATTRIBUTE, new THREE.Float32BufferAttribute(tint, 1));
  g.setIndex(idx);
  g.computeVertexNormals();
  g.computeBoundingBox();
  g.computeBoundingSphere();
  return g;
}
