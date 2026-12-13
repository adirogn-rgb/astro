/**
 * Universim-inspired "Nugget" humans (~1.75 m, feet at y = 0, facing +Z) for instanced
 * rendering: big round head, chubby round tunic with a belly sash, short stubby legs and
 * arms, a hair rim + hat dome, a small backpack and an axe in the right hand. Closed faceted
 * lofts with linear vertex colours and per-vertex attributes:
 *  - aTintMask: tunic/sleeves are neutral white with mask 1 so
 *    InstancedMesh.setColorAt recolours ONLY clothing;
 *  - aPartId: 0 body, 1 head, 2/3 left/right leg, 4/5 left/right arm, 6 headwear (hair rim + hat),
 *    7 backpack, 8 hand tool, consumed by HumanMaterial's shader animation (legs swing about the hip,
 *    arms + tool about the shoulder, head + headwear nod about the neck, pack sways, idle belly breath);
 *  - aDnaRole: 0 fixed colour, else role + shade * 0.99 (1 skin, 2 hair, 3 hat, 4 gear tone) so the
 *    Livs-DNA of HumanRenderer recolours skin / hair / hat / pack per person in the same single draw call.
 * 376 triangles in ONE merged BufferGeometry (budget HUMAN_TRIANGLE_BUDGET = 380).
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
export const HUMAN_TRIANGLE_BUDGET = 380;
/** Luminance floor for every untinted vertex colour (no coal-black parts). */
export const HUMAN_LUMINANCE_FLOOR = 0.05;

/** Per-vertex colour-role attribute (mirrors HUMAN_ROLE_ATTRIBUTE in engine-render's humanMaterial). */
export const HUMAN_ROLE_ATTRIBUTE_NAME = "aDnaRole";
/** Colour roles recoloured by the Livs-DNA (mirrors HUMAN_COLOR_ROLES). */
export const HUMAN_COLOR_ROLE_IDS = { fixed: 0, skin: 1, hair: 2, hat: 3, gear: 4 } as const;
const ROLE_SHADE_SCALE = 0.99;

/** Default linear colours (authored in sRGB, converted once). Used when no Livs-DNA is uploaded. */
export const HUMAN_DEFAULT_COLORS: Readonly<{ skin: LinearRgb; hair: LinearRgb; hat: LinearRgb; trousers: LinearRgb; boots: LinearRgb; belt: LinearRgb; pack: LinearRgb }> = {
  skin: materials.srgbHexToLinear("#eab38a"),
  hair: materials.srgbHexToLinear("#8a5530"),
  hat: materials.srgbHexToLinear("#7a5a3a"),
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
  /** Hat dome colour (fallback when no Livs-DNA is uploaded). */
  readonly hat?: LinearRgb;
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
  readonly dx?: number;
  readonly dz?: number;
  /** y offset at the front (+Z) side; ring stays planar. */
  readonly tilt?: number;
}

interface Band {
  /** Authored linear colour (shade already multiplied in); used as is when no DNA is uploaded. */
  readonly color: LinearRgb;
  readonly tint: number;
  /** Livs-DNA colour role (0 = fixed) and shade multiplier applied to the DNA colour. */
  readonly role: number;
  readonly shade: number;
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
  readonly role: number[] = [];
  readonly parts: HumanModelPart[] = [];
  private partId = 0;
  get triangles(): number {
    return this.pos.length / 9;
  }
  tri(a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, band: Band): void {
    const role = band.role > 0 ? band.role + Math.min(1, Math.max(0, band.shade)) * ROLE_SHADE_SCALE : 0;
    for (const v of [a, b, c]) {
      this.pos.push(v.x, v.y, v.z);
      this.col.push(band.color[0], band.color[1], band.color[2]);
      this.tint.push(band.tint);
      this.part.push(this.partId);
      this.role.push(role);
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
        const x = cx + (r.dx ?? 0) + ca * r.rx;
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
const scaled = (c: LinearRgb, k: number): LinearRgb => [c[0] * k, c[1] * k, c[2] * k];

/**
 * Build the merged Nugget geometry (one BufferGeometry, indexed, flat normals,
 * attributes position/normal/color/aTintMask/aPartId/aDnaRole) + shared HumanMaterial.
 */
export function buildHumanModel(options: HumanModelOptions = {}): BuiltHumanModel {
  const R = HUMAN_COLOR_ROLE_IDS;
  const skinC = options.skin ?? HUMAN_DEFAULT_COLORS.skin;
  const hairC = options.hair ?? HUMAN_DEFAULT_COLORS.hair;
  const hatC = options.hat ?? HUMAN_DEFAULT_COLORS.hat;
  const packC = options.pack ?? HUMAN_DEFAULT_COLORS.pack;
  const beltC = options.belt ?? HUMAN_DEFAULT_COLORS.belt;
  const skin: Band = { color: skinC, tint: 0, role: R.skin, shade: 1 };
  const neck: Band = { color: scaled(skinC, 0.85), tint: 0, role: R.skin, shade: 0.85 };
  const hair: Band = { color: hairC, tint: 0, role: R.hair, shade: 1 };
  const hat: Band = { color: hatC, tint: 0, role: R.hat, shade: 1 };
  const trousers: Band = { color: options.trousers ?? HUMAN_DEFAULT_COLORS.trousers, tint: 0, role: R.fixed, shade: 1 };
  const boots: Band = { color: options.boots ?? HUMAN_DEFAULT_COLORS.boots, tint: 0, role: R.fixed, shade: 1 };
  const belt: Band = { color: beltC, tint: 0, role: R.fixed, shade: 1 };
  const pack: Band = { color: packC, tint: 0, role: R.gear, shade: 1 };
  const packFlap: Band = { color: scaled(packC, 0.78), tint: 0, role: R.gear, shade: 1 };
  const wood: Band = { color: materials.srgbHexToLinear("#7a5230"), tint: 0, role: R.gear, shade: 1 };
  const blade: Band = { color: materials.srgbHexToLinear("#a2a29a"), tint: 0, role: R.fixed, shade: 1 };
  const tunic: Band = { color: grey(1), tint: 1, role: R.fixed, shade: 1 };
  const sleeve: Band = { color: grey(0.93), tint: 1, role: R.fixed, shade: 1 };
  const collar: Band = { color: grey(0.8), tint: 1, role: R.fixed, shade: 1 };
  const P = HUMAN_PART_IDS;

  const b = new TriBuilder();
  // Stubby legs: boot (toe pushed forward) + trousers up to the hip pivot, 5 facets.
  for (const side of [-1, 1]) {
    b.loft(side < 0 ? "legL" : "legR", side < 0 ? P.legL : P.legR, [
      { y: 0, rx: 0.085, rz: 0.12, dz: 0.04 },
      { y: 0.16, rx: 0.08, rz: 0.085, dz: 0.01 },
      { y: HUMAN_HIP_Y, rx: 0.105, rz: 0.105 },
    ], [boots, trousers], 5, { cx: side * 0.12, phase: Math.PI / 2 });
  }
  // Round chubby tunic: flared hem, widest belly, contrast sash, chest/shoulders, collar; 8 facets.
  b.loft("tunic", P.body, [
    { y: 0.46, rx: 0.27, rz: 0.22 },
    { y: 0.68, rx: 0.31, rz: 0.25 },
    { y: HUMAN_WAIST_Y + 0.06, rx: 0.28, rz: 0.23 },
    { y: HUMAN_SHOULDER_Y - 0.01, rx: 0.25, rz: 0.2 },
    { y: HUMAN_NECK_Y + 0.02, rx: 0.12, rz: 0.1 },
  ], [tunic, belt, tunic, collar], 8, { phase: Math.PI / 8 });
  // Short swinging arms: hand + sleeve hanging from the shoulder pivot, 5 facets, slight outward roll.
  for (const side of [-1, 1]) {
    const x = side * 0.345;
    b.loft(side < 0 ? "armL" : "armR", side < 0 ? P.armL : P.armR, [
      { y: 0.6, rx: 0.055, rz: 0.055 },
      { y: 0.78, rx: 0.065, rz: 0.065 },
      { y: HUMAN_SHOULDER_Y + 0.04, rx: 0.09, rz: 0.09 },
    ], [skin, sleeve], 5, { cx: x, pivotX: x, pivotY: HUMAN_SHOULDER_Y, roll: side * 0.1, phase: Math.PI / 2 });
  }
  // Big round Nugget head (readable on a phone): neck, jaw, cheeks, brow, crown; 10 facets, flat face forward.
  b.loft("head", P.head, [
    { y: HUMAN_NECK_Y - 0.04, rx: 0.09, rz: 0.09 },
    { y: 1.2, rx: 0.215, rz: 0.215 },
    { y: 1.38, rx: 0.275, rz: 0.27 },
    { y: 1.56, rx: 0.25, rz: 0.25 },
    { y: 1.7, rx: 0.13, rz: 0.13 },
  ], [neck, skin], 10, { phase: 0 });
  // Headwear: hair rim (fringe, tilted hem) + hat dome, one part (nods a bit behind the head), 10 facets.
  b.loft("headwear", P.headwear, [
    { y: 1.54, rx: 0.275, rz: 0.275, dz: -0.01, tilt: 0.04 },
    { y: 1.66, rx: 0.27, rz: 0.27, dz: -0.005 },
    { y: HUMAN_MODEL_HEIGHT, rx: 0.1, rz: 0.1, dz: -0.005 },
  ], [hair, hat], 10, { phase: 0 });
  // Small backpack on the back: instant facing + silhouette read, 4 facets.
  b.loft("backpack", P.pack, [
    { y: 0.66, rx: 0.17, rz: 0.09 },
    { y: 0.92, rx: 0.2, rz: 0.11 },
    { y: 1.02, rx: 0.13, rz: 0.07 },
  ], [pack, packFlap], 4, { cz: -0.3, phase: Math.PI / 4 });
  // Hand tool (axe) in the right fist: haft + forward-flaring blade, rotates with the right arm.
  const handX = 0.345 + 0.045;
  b.loft("toolHaft", P.tool, [
    { y: 0.5, rx: 0.022, rz: 0.022 },
    { y: 0.98, rx: 0.022, rz: 0.022 },
  ], [wood], 4, { cx: handX, phase: Math.PI / 4 });
  b.loft("toolBlade", P.tool, [
    { y: 0.86, rx: 0.018, rz: 0.05, dz: 0.06 },
    { y: 0.98, rx: 0.018, rz: 0.11, dz: 0.08 },
  ], [blade], 4, { cx: handX, phase: Math.PI / 4 });

  const raw = new THREE.BufferGeometry();
  raw.setAttribute("position", new THREE.Float32BufferAttribute(b.pos, 3));
  raw.setAttribute("color", new THREE.Float32BufferAttribute(b.col, 3));
  raw.setAttribute(HUMAN_TINT_ATTRIBUTE, new THREE.Float32BufferAttribute(b.tint, 1));
  raw.setAttribute(HUMAN_PART_ATTRIBUTE, new THREE.Float32BufferAttribute(b.part, 1));
  raw.setAttribute(HUMAN_ROLE_ATTRIBUTE_NAME, new THREE.Float32BufferAttribute(b.role, 1));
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

/** Shared human material (MeshStandardMaterial, vertexColors, aTintMask tint, aPartId/aAnim animation, Livs-DNA colours). */
export function createHumanMaterial(options: HumanMaterialOptions = {}): HumanMaterial {
  return new HumanMaterial(options);
}

/** Convenience: a HumanRenderer (1 draw call, default 256 instances) using buildHumanModel(). */
export function createHumanRenderer(options: Omit<HumanRendererOptions, "model"> & { readonly model?: HumanModelOptions } = {}): HumanRenderer {
  const { model, ...rest } = options;
  return new HumanRenderer({ ...rest, model: buildHumanModel(model ?? {}) });
}
