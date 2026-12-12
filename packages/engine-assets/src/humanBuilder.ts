/**
 * Stylised low-poly human (~1.75 m, feet at y = 0, facing +Z) for instanced
 * rendering. Built from closed faceted lofts (legs, tunic, arms, head, hair)
 * with linear vertex colours and an aTintMask attribute: the tunic/sleeves are
 * neutral white with mask 1 so InstancedMesh.setColorAt recolours ONLY clothing
 * (see HumanMaterial in @astro/engine-render). ~232 triangles.
 * Owner: Astro 3D & Modeller.
 */
import * as THREE from "three";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import {
  HUMAN_TINT_ATTRIBUTE, HumanMaterial, HumanRenderer, materials,
  type HumanMaterialOptions, type HumanRendererOptions, type LinearRgb,
} from "@astro/engine-render";

export const HUMAN_MODEL_HEIGHT = 1.75;
/** Hard triangle budget for the human model (mobile instancing). */
export const HUMAN_TRIANGLE_BUDGET = 240;
/** Luminance floor for every untinted vertex colour (no coal-black parts). */
export const HUMAN_LUMINANCE_FLOOR = 0.05;

/** Default linear colours (authored in sRGB, converted once). */
export const HUMAN_DEFAULT_COLORS: Readonly<{ skin: LinearRgb; hair: LinearRgb; trousers: LinearRgb; boots: LinearRgb; belt: LinearRgb }> = {
  skin: materials.srgbHexToLinear("#e8b48c"),
  hair: materials.srgbHexToLinear("#8a5530"),
  trousers: materials.srgbHexToLinear("#6f5c4a"),
  boots: materials.srgbHexToLinear("#5e4636"),
  belt: materials.srgbHexToLinear("#7a5634"),
};

export interface HumanModelOptions {
  /** Total height in metres. Default HUMAN_MODEL_HEIGHT (1.75). */
  readonly height?: number;
  readonly skin?: LinearRgb;
  readonly hair?: LinearRgb;
  readonly trousers?: LinearRgb;
  readonly boots?: LinearRgb;
  readonly belt?: LinearRgb;
  /** Reuse a shared material instead of creating one. */
  readonly material?: HumanMaterial;
  readonly materialOptions?: HumanMaterialOptions;
}

export interface HumanModelPart {
  readonly name: string;
  /** First triangle in the NON-indexed build order (see geometry.userData.partsSource). */
  readonly firstTriangle: number;
  readonly triangleCount: number;
  readonly tinted: boolean;
}

export interface BuiltHumanModel {
  readonly geometry: THREE.BufferGeometry;
  readonly material: HumanMaterial;
  readonly height: number;
  readonly triangleCount: number;
  readonly parts: readonly HumanModelPart[];
}

interface Ring {
  readonly y: number;
  readonly rx: number;
  readonly rz: number;
  readonly dz?: number;
  /** y offset at the front (+Z) side; ring stays planar. */
  readonly tilt?: number;
}

interface Band {
  readonly color: LinearRgb;
  readonly tint: number;
}

interface LoftPlacement {
  readonly cx?: number;
  readonly cz?: number;
  /** Roll around the Z axis about (pivotX, pivotY), radians. */
  readonly roll?: number;
  readonly pivotX?: number;
  readonly pivotY?: number;
  readonly phase?: number;
}

class TriBuilder {
  readonly pos: number[] = [];
  readonly col: number[] = [];
  readonly tint: number[] = [];
  readonly parts: HumanModelPart[] = [];
  get triangles(): number {
    return this.pos.length / 9;
  }
  tri(a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, band: Band): void {
    for (const v of [a, b, c]) {
      this.pos.push(v.x, v.y, v.z);
      this.col.push(band.color[0], band.color[1], band.color[2]);
      this.tint.push(band.tint);
    }
  }
  /** Closed faceted loft: side bands + flat bottom/top caps, CCW outward winding. */
  loft(name: string, rings: readonly Ring[], bands: readonly Band[], sides: number, place: LoftPlacement = {}): void {
    const first = this.triangles;
    const cx = place.cx ?? 0, cz = place.cz ?? 0, roll = place.roll ?? 0, phase = place.phase ?? 0;
    const px = place.pivotX ?? cx, py = place.pivotY ?? 0;
    const cr = Math.cos(roll), sr = Math.sin(roll);
    const v: THREE.Vector3[][] = rings.map((r) => {
      const out: THREE.Vector3[] = [];
      for (let k = 0; k < sides; k++) {
        const a = phase + (k / sides) * Math.PI * 2;
        const ca = Math.cos(a), sa = Math.sin(a);
        const x = cx + ca * r.rx;
        const y = r.y + (r.tilt ?? 0) * sa;
        const z = cz + (r.dz ?? 0) + sa * r.rz;
        const dx = x - px, dy = y - py;
        out.push(new THREE.Vector3(px + dx * cr - dy * sr, py + dx * sr + dy * cr, z));
      }
      return out;
    });
    for (let i = 0; i < rings.length - 1; i++) {
      const band = bands[Math.min(i, bands.length - 1)]!;
      const lo = v[i]!, hi = v[i + 1]!;
      for (let k = 0; k < sides; k++) {
        const k1 = (k + 1) % sides;
        this.tri(lo[k]!, hi[k1]!, lo[k1]!, band);
        this.tri(lo[k]!, hi[k]!, hi[k1]!, band);
      }
    }
    const bottom = v[0]!, top = v[v.length - 1]!;
    const bBand = bands[0]!, tBand = bands[bands.length - 1]!;
    for (let k = 1; k < sides - 1; k++) {
      this.tri(bottom[0]!, bottom[k]!, bottom[k + 1]!, bBand);
      this.tri(top[0]!, top[k + 1]!, top[k]!, tBand);
    }
    this.parts.push({ name, firstTriangle: first, triangleCount: this.triangles - first, tinted: bands.some((b) => b.tint > 0) });
  }
}

const grey = (k: number): LinearRgb => [k, k, k];

/**
 * Build the merged human geometry (one BufferGeometry, indexed, flat normals,
 * attributes position/normal/color/aTintMask) + shared HumanMaterial.
 */
export function buildHumanModel(options: HumanModelOptions = {}): BuiltHumanModel {
  const skin: Band = { color: options.skin ?? HUMAN_DEFAULT_COLORS.skin, tint: 0 };
  const hair: Band = { color: options.hair ?? HUMAN_DEFAULT_COLORS.hair, tint: 0 };
  const trousers: Band = { color: options.trousers ?? HUMAN_DEFAULT_COLORS.trousers, tint: 0 };
  const boots: Band = { color: options.boots ?? HUMAN_DEFAULT_COLORS.boots, tint: 0 };
  const belt: Band = { color: options.belt ?? HUMAN_DEFAULT_COLORS.belt, tint: 0 };
  const tunic: Band = { color: grey(1), tint: 1 };
  const sleeve: Band = { color: grey(0.93), tint: 1 };
  const collar: Band = { color: grey(0.78), tint: 1 };

  const b = new TriBuilder();
  // Legs: boot (toe pushed forward) + trousers, 5 facets.
  for (const side of [-1, 1]) {
    b.loft(side < 0 ? "legL" : "legR", [
      { y: 0, rx: 0.07, rz: 0.095, dz: 0.03 },
      { y: 0.17, rx: 0.066, rz: 0.072, dz: 0.008 },
      { y: 0.78, rx: 0.088, rz: 0.088 },
    ], [boots, trousers], 5, { cx: side * 0.095, phase: Math.PI / 2 });
  }
  // Tunic: flared hem, leather belt, chest, shoulders, collar; 8 facets.
  b.loft("tunic", [
    { y: 0.64, rx: 0.25, rz: 0.19 },
    { y: 0.9, rx: 0.205, rz: 0.155 },
    { y: 0.98, rx: 0.205, rz: 0.155 },
    { y: 1.36, rx: 0.215, rz: 0.145 },
    { y: 1.44, rx: 0.09, rz: 0.08 },
  ], [tunic, belt, tunic, collar], 8, { phase: Math.PI / 8 });
  // Arms: sleeve + hand, 4 facets, slight outward roll.
  for (const side of [-1, 1]) {
    const x = side * 0.27;
    b.loft(side < 0 ? "armL" : "armR", [
      { y: 0.8, rx: 0.038, rz: 0.042 },
      { y: 0.96, rx: 0.048, rz: 0.05 },
      { y: 1.4, rx: 0.068, rz: 0.068 },
    ], [skin, sleeve], 4, { cx: x, pivotX: x, pivotY: 1.38, roll: side * 0.09, phase: Math.PI / 4 });
  }
  // Head: neck, jaw, cheeks, crown; 6 facets with a flat face forward.
  b.loft("head", [
    { y: 1.4, rx: 0.05, rz: 0.05 },
    { y: 1.5, rx: 0.108, rz: 0.112, dz: 0.008 },
    { y: 1.63, rx: 0.118, rz: 0.122, dz: 0.004 },
    { y: 1.71, rx: 0.078, rz: 0.082 },
  ], [skin], 6, { phase: 0 });
  // Hair cap: tilted hem (low at the back, fringe at the front), 6 facets.
  b.loft("hair", [
    { y: 1.575, rx: 0.13, rz: 0.136, dz: -0.012, tilt: 0.045 },
    { y: HUMAN_MODEL_HEIGHT, rx: 0.07, rz: 0.075, dz: -0.006 },
  ], [hair], 6, { phase: 0 });

  const raw = new THREE.BufferGeometry();
  raw.setAttribute("position", new THREE.Float32BufferAttribute(b.pos, 3));
  raw.setAttribute("color", new THREE.Float32BufferAttribute(b.col, 3));
  raw.setAttribute(HUMAN_TINT_ATTRIBUTE, new THREE.Float32BufferAttribute(b.tint, 1));
  raw.computeVertexNormals(); // non-indexed => flat facet normals

  const height = options.height ?? HUMAN_MODEL_HEIGHT;
  if (height !== HUMAN_MODEL_HEIGHT) {
    const k = height / HUMAN_MODEL_HEIGHT;
    raw.scale(k, k, k);
  }
  const geometry = mergeVertices(raw, 1e-5);
  raw.dispose();
  geometry.name = "AstroHuman";
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  const triangleCount = b.triangles;
  geometry.userData["triangleCount"] = triangleCount;
  geometry.userData["parts"] = b.parts;
  geometry.userData["partsSource"] = { positions: Float32Array.from(b.pos).map((p) => p * (height / HUMAN_MODEL_HEIGHT)) };

  const material = options.material ?? new HumanMaterial(options.materialOptions ?? {});
  return { geometry, material, height, triangleCount, parts: b.parts };
}

/** Shared human material (MeshStandardMaterial, vertexColors, aTintMask-masked instance tint). */
export function createHumanMaterial(options: HumanMaterialOptions = {}): HumanMaterial {
  return new HumanMaterial(options);
}

/** Convenience: a HumanRenderer (1 draw call, default 256 instances) using buildHumanModel(). */
export function createHumanRenderer(options: Omit<HumanRendererOptions, "model"> & { readonly model?: HumanModelOptions } = {}): HumanRenderer {
  const { model, ...rest } = options;
  return new HumanRenderer({ ...rest, model: buildHumanModel(model ?? {}) });
}
