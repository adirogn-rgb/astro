/**
 * Stylised low-poly human 2.0 (~1.75 m, feet at y = 0, facing +Z) for instanced
 * rendering. Closed faceted lofts (legs, tunic + belt, arms, head, hair hood,
 * backpack) with linear vertex colours and two per-vertex attributes:
 *  - aTintMask: tunic/sleeves are neutral white with mask 1 so
 *    InstancedMesh.setColorAt recolours ONLY clothing;
 *  - aPartId: 0 body, 1 head/hair, 2/3 left/right leg, 4/5 left/right arm,
 *    consumed by HumanMaterial's shader limb animation. Legs hang from the hip
 *    pivot (HUMAN_HIP_Y) and arms from the shoulder pivot (HUMAN_SHOULDER_Y) so
 *    rotations about X stay seamless. 288 triangles.
 * Owner: Astro 3D & Modeller.
 */
import * as THREE from "three";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import {
  HUMAN_HIP_Y, HUMAN_NECK_Y, HUMAN_PART_ATTRIBUTE, HUMAN_PART_IDS, HUMAN_RIG_HEIGHT, HUMAN_SHOULDER_Y, HUMAN_TINT_ATTRIBUTE, HUMAN_WAIST_Y,
  HumanMaterial, HumanRenderer, materials,
  type HumanMaterialOptions, type HumanRendererOptions, type LinearRgb,
} from "@astro/engine-render";

export { HUMAN_HIP_Y, HUMAN_WAIST_Y, HUMAN_SHOULDER_Y, HUMAN_NECK_Y, HUMAN_PART_IDS } from "@astro/engine-render";

export const HUMAN_MODEL_HEIGHT = 1.75;
/** Hard triangle budget for the human model (mobile instancing). */
export const HUMAN_TRIANGLE_BUDGET = 320;
/** Luminance floor for every untinted vertex colour (no coal-black parts). */
export const HUMAN_LUMINANCE_FLOOR = 0.05;

/** Default linear colours (authored in sRGB, converted once). */
export const HUMAN_DEFAULT_COLORS: Readonly<{ skin: LinearRgb; hair: LinearRgb; trousers: LinearRgb; boots: LinearRgb; belt: LinearRgb; pack: LinearRgb }> = {
  skin: materials.srgbHexToLinear("#eab38a"),
  hair: materials.srgbHexToLinear("#8a5530"),
  trousers: materials.srgbHexToLinear("#6f5a46"),
  boots: materials.srgbHexToLinear("#634635"),
  belt: materials.srgbHexToLinear("#6b4426"),
  pack: materials.srgbHexToLinear("#a8743e"),
};

export interface HumanModelOptions {
  /** Total height in metres. Default HUMAN_MODEL_HEIGHT (1.75). */
  readonly height?: number;
  readonly skin?: LinearRgb;
  readonly hair?: LinearRgb;
  readonly trousers?: LinearRgb;
  readonly boots?: LinearRgb;
  readonly belt?: LinearRgb;
  /** Backpack / shoulder bag colour. */
  readonly pack?: LinearRgb;
  /** Reuse a shared material instead of creating one. */
  readonly material?: HumanMaterial;
  readonly materialOptions?: HumanMaterialOptions;
}

export interface HumanModelPart {
  readonly name: string;
  /** aPartId written on every vertex of this part. */
  readonly partId: number;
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
  readonly part: number[] = [];
  readonly parts: HumanModelPart[] = [];
  private partId = 0;
  get triangles(): number {
    return this.pos.length / 9;
  }
  tri(a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, band: Band): void {
    for (const v of [a, b, c]) {
      this.pos.push(v.x, v.y, v.z);
      this.col.push(band.color[0], band.color[1], band.color[2]);
      this.tint.push(band.tint);
      this.part.push(this.partId);
    }
  }
  /** Closed faceted loft: side bands + flat bottom/top caps, CCW outward winding. */
  loft(name: string, partId: number, rings: readonly Ring[], bands: readonly Band[], sides: number, place: LoftPlacement = {}): void {
    const first = this.triangles;
    this.partId = partId;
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
    this.parts.push({ name, partId, firstTriangle: first, triangleCount: this.triangles - first, tinted: bands.some((b) => b.tint > 0) });
  }
}

const grey = (k: number): LinearRgb => [k, k, k];

/**
 * Build the merged human geometry (one BufferGeometry, indexed, flat normals,
 * attributes position/normal/color/aTintMask/aPartId) + shared HumanMaterial.
 */
export function buildHumanModel(options: HumanModelOptions = {}): BuiltHumanModel {
  const skin: Band = { color: options.skin ?? HUMAN_DEFAULT_COLORS.skin, tint: 0 };
  const hair: Band = { color: options.hair ?? HUMAN_DEFAULT_COLORS.hair, tint: 0 };
  const trousers: Band = { color: options.trousers ?? HUMAN_DEFAULT_COLORS.trousers, tint: 0 };
  const boots: Band = { color: options.boots ?? HUMAN_DEFAULT_COLORS.boots, tint: 0 };
  const belt: Band = { color: options.belt ?? HUMAN_DEFAULT_COLORS.belt, tint: 0 };
  const pack: Band = { color: options.pack ?? HUMAN_DEFAULT_COLORS.pack, tint: 0 };
  const packFlap: Band = { color: options.belt ?? HUMAN_DEFAULT_COLORS.belt, tint: 0 };
  const tunic: Band = { color: grey(1), tint: 1 };
  const sleeve: Band = { color: grey(0.93), tint: 1 };
  const collar: Band = { color: grey(0.8), tint: 1 };
  const P = HUMAN_PART_IDS;

  const b = new TriBuilder();
  // Legs: boot (toe pushed forward) + trousers up to the hip pivot, 6 facets.
  for (const side of [-1, 1]) {
    b.loft(side < 0 ? "legL" : "legR", side < 0 ? P.legL : P.legR, [
      { y: 0, rx: 0.072, rz: 0.1, dz: 0.032 },
      { y: 0.16, rx: 0.068, rz: 0.074, dz: 0.01 },
      { y: HUMAN_HIP_Y, rx: 0.09, rz: 0.09 },
    ], [boots, trousers], 6, { cx: side * 0.095, phase: 0 });
  }
  // Tunic: flared hem, contrast belt around the waist pivot, chest, shoulders, collar; 8 facets.
  b.loft("tunic", P.body, [
    { y: 0.62, rx: 0.25, rz: 0.19 },
    { y: HUMAN_WAIST_Y - 0.045, rx: 0.205, rz: 0.156 },
    { y: HUMAN_WAIST_Y + 0.045, rx: 0.207, rz: 0.157 },
    { y: HUMAN_SHOULDER_Y - 0.03, rx: 0.218, rz: 0.148 },
    { y: HUMAN_NECK_Y, rx: 0.095, rz: 0.085 },
  ], [tunic, belt, tunic, collar], 8, { phase: Math.PI / 8 });
  // Arms: hand + sleeve hanging from the shoulder pivot, 5 facets, slight outward roll.
  for (const side of [-1, 1]) {
    const x = side * 0.272;
    b.loft(side < 0 ? "armL" : "armR", side < 0 ? P.armL : P.armR, [
      { y: 0.8, rx: 0.042, rz: 0.046 },
      { y: 0.95, rx: 0.05, rz: 0.052 },
      { y: HUMAN_SHOULDER_Y + 0.02, rx: 0.07, rz: 0.07 },
    ], [skin, sleeve], 5, { cx: x, pivotX: x, pivotY: HUMAN_SHOULDER_Y, roll: side * 0.08, phase: Math.PI / 2 });
  }
  // Head: neck, jaw, cheeks, crown; 6 facets with a flat face forward.
  b.loft("head", P.head, [
    { y: HUMAN_NECK_Y - 0.02, rx: 0.052, rz: 0.052 },
    { y: 1.5, rx: 0.11, rz: 0.114, dz: 0.01 },
    { y: 1.63, rx: 0.12, rz: 0.124, dz: 0.005 },
    { y: 1.71, rx: 0.08, rz: 0.084 },
  ], [skin], 6, { phase: 0 });
  // Fuller hair hood: tilted hem (low at the back, fringe at the front), 6 facets.
  b.loft("hair", P.head, [
    { y: 1.565, rx: 0.136, rz: 0.142, dz: -0.016, tilt: 0.05 },
    { y: 1.675, rx: 0.13, rz: 0.135, dz: -0.01 },
    { y: HUMAN_MODEL_HEIGHT, rx: 0.068, rz: 0.072, dz: -0.008 },
  ], [hair], 6, { phase: 0 });
  // Small backpack / shoulder bag on the back: instant facing + silhouette read.
  b.loft("backpack", P.body, [
    { y: 1.0, rx: 0.15, rz: 0.08 },
    { y: 1.27, rx: 0.16, rz: 0.086 },
    { y: 1.33, rx: 0.12, rz: 0.065 },
  ], [pack, packFlap], 4, { cz: -0.2, phase: Math.PI / 4 });

  const raw = new THREE.BufferGeometry();
  raw.setAttribute("position", new THREE.Float32BufferAttribute(b.pos, 3));
  raw.setAttribute("color", new THREE.Float32BufferAttribute(b.col, 3));
  raw.setAttribute(HUMAN_TINT_ATTRIBUTE, new THREE.Float32BufferAttribute(b.tint, 1));
  raw.setAttribute(HUMAN_PART_ATTRIBUTE, new THREE.Float32BufferAttribute(b.part, 1));
  raw.computeVertexNormals(); // non-indexed => flat facet normals

  const height = options.height ?? HUMAN_MODEL_HEIGHT;
  const k = height / HUMAN_MODEL_HEIGHT;
  if (height !== HUMAN_MODEL_HEIGHT) raw.scale(k, k, k);
  const geometry = mergeVertices(raw, 1e-5);
  raw.dispose();
  geometry.name = "AstroHuman";
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  const triangleCount = b.triangles;
  geometry.userData["triangleCount"] = triangleCount;
  geometry.userData["parts"] = b.parts;
  geometry.userData["partsSource"] = { positions: Float32Array.from(b.pos).map((p) => p * k) };

  const material = options.material ?? new HumanMaterial({ ...(options.materialOptions ?? {}), rigScale: height / HUMAN_RIG_HEIGHT });
  if (options.material) options.material.rigScale.value = height / HUMAN_RIG_HEIGHT;
  return { geometry, material, height, triangleCount, parts: b.parts };
}

/** Shared human material (MeshStandardMaterial, vertexColors, aTintMask tint, aPartId/aAnim limb animation). */
export function createHumanMaterial(options: HumanMaterialOptions = {}): HumanMaterial {
  return new HumanMaterial(options);
}

/** Convenience: a HumanRenderer (1 draw call, default 256 instances) using buildHumanModel(). */
export function createHumanRenderer(options: Omit<HumanRendererOptions, "model"> & { readonly model?: HumanModelOptions } = {}): HumanRenderer {
  const { model, ...rest } = options;
  return new HumanRenderer({ ...rest, model: buildHumanModel(model ?? {}) });
}
