/**
 * Charming low-poly 3D animals for instanced rendering (sheep, deer, bird, fish, whale).
 * Each model is a set of closed faceted lofts (CCW outward winding, flat
 * normals) with warm linear vertex colours and a per-vertex aPartId consumed by
 * AnimalMaterial's shader animation (legs, head/neck, wings). Models face +Z.
 *  - sheep: ~0.9 m, feet at y = 0; fluffy cream wool body, dark legs, droopy ears.
 *  - deer:  ~1.5 m incl. antlers, feet at y = 0; red-brown with pale belly, white tail.
 *  - bird:  gull centred at y = 0, ~1.1 m wingspan, yellow beak, slate wing tips.
 *  - fish:  silvery-blue fjord fish centred at y = 0, ~0.5 m, forked tail (aPartId 2).
 *  - whale: dark slate-blue Nordic whale centred at y = 0, ~2.6 m, pale belly, flippers, fluke (aPartId 2).
 * Owner: Astro 3D & Modeller.
 */
import * as THREE from "three";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import {
  ANIMAL_PART_ATTRIBUTE, ANIMAL_PART_IDS, ANIMAL_RIGS, ANIMAL_SPECIES, AnimalMaterial, AnimalRenderer, materials,
  type AnimalMaterialOptions, type AnimalRendererOptions, type AnimalSpecies, type LinearRgb,
} from "@astro/engine-render";

/** Hard triangle budget per animal model (mobile instancing). */
export const ANIMAL_TRIANGLE_BUDGET = 400;
/** Luminance floor for every vertex colour (no coal-black parts). */
export const ANIMAL_LUMINANCE_FLOOR = 0.05;

const hex = materials.srgbHexToLinear;
export const ANIMAL_DEFAULT_COLORS = {
  sheep: { wool: hex("#f2e8d2"), woolShade: hex("#e4d6b8"), face: hex("#5c504a"), ear: hex("#6a5a52"), leg: hex("#5c4636"), hoof: hex("#5a463c") },
  deer: { coat: hex("#a8582c"), belly: hex("#d9b48a"), leg: hex("#8a4c2a"), hoof: hex("#5e4232"), muzzle: hex("#6e4a36"), tail: hex("#f4eee2"), antler: hex("#dcc6a0") },
  bird: { body: hex("#f4f4f2"), wing: hex("#c4ccd4"), tip: hex("#4a5662"), beak: hex("#f0b828"), tail: hex("#dfe3e8") },
  fish: { back: hex("#5f86a8"), belly: hex("#dfe8ee"), head: hex("#7a9cb8"), tail: hex("#4f7699") },
  whale: { back: hex("#3e5468"), belly: hex("#b9c6d0"), fin: hex("#34485c"), fluke: hex("#3a5064") },
} as const;

export interface AnimalModelOptions {
  /** Reuse a shared material instead of creating one. */
  readonly material?: AnimalMaterial;
  readonly materialOptions?: AnimalMaterialOptions;
}

export interface AnimalModelPart {
  readonly name: string;
  readonly partId: number;
  /** First triangle in the NON-indexed build order (geometry.userData.partsSource). */
  readonly firstTriangle: number;
  readonly triangleCount: number;
}

export interface BuiltAnimalModel {
  readonly species: AnimalSpecies;
  readonly geometry: THREE.BufferGeometry;
  readonly material: AnimalMaterial;
  readonly triangleCount: number;
  readonly parts: readonly AnimalModelPart[];
}

type V3 = readonly [number, number, number];
interface ARing { readonly c: V3; readonly r1: number; readonly r2: number }
interface LoftOpts { readonly phase?: number; readonly belly?: LinearRgb }

const Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1);

class AnimalTris {
  readonly pos: number[] = [];
  readonly col: number[] = [];
  readonly part: number[] = [];
  readonly parts: AnimalModelPart[] = [];
  get triangles(): number {
    return this.pos.length / 9;
  }
  /**
   * Closed loft through ring centres (rings perpendicular to the overall
   * first->last direction). Winding is fixed up to outward by signed volume.
   */
  loft(name: string, partId: number, rings: readonly ARing[], bands: readonly LinearRgb[], sides: number, opts: LoftOpts = {}): void {
    const first = rings[0]!.c, last = rings[rings.length - 1]!.c;
    const d = new THREE.Vector3(last[0] - first[0], last[1] - first[1], last[2] - first[2]).normalize();
    const ref = Math.abs(d.y) > 0.9 ? Z : Y;
    const u = new THREE.Vector3().crossVectors(ref, d).normalize();
    const v = new THREE.Vector3().crossVectors(d, u).normalize();
    const phase = opts.phase ?? 0;
    const pts = rings.map((r) => {
      const out: THREE.Vector3[] = [];
      for (let k = 0; k < sides; k++) {
        const a = phase + (k / sides) * Math.PI * 2;
        out.push(new THREE.Vector3(r.c[0], r.c[1], r.c[2]).addScaledVector(u, Math.cos(a) * r.r1).addScaledVector(v, Math.sin(a) * r.r2));
      }
      return out;
    });
    const tris: { a: THREE.Vector3; b: THREE.Vector3; c: THREE.Vector3; col: LinearRgb }[] = [];
    for (let i = 0; i < rings.length - 1; i++) {
      const band = bands[Math.min(i, bands.length - 1)]!;
      const lo = pts[i]!, hi = pts[i + 1]!;
      const cy = (rings[i]!.c[1] + rings[i + 1]!.c[1]) / 2, ry = (rings[i]!.r2 + rings[i + 1]!.r2) / 2;
      for (let k = 0; k < sides; k++) {
        const k1 = (k + 1) % sides;
        const facetY = (lo[k]!.y + lo[k1]!.y + hi[k]!.y + hi[k1]!.y) / 4;
        const col = opts.belly && facetY < cy - ry * 0.45 ? opts.belly : band;
        tris.push({ a: lo[k]!, b: hi[k1]!, c: lo[k1]!, col });
        tris.push({ a: lo[k]!, b: hi[k]!, c: hi[k1]!, col });
      }
    }
    const bottom = pts[0]!, top = pts[pts.length - 1]!;
    for (let k = 1; k < sides - 1; k++) {
      tris.push({ a: bottom[0]!, b: bottom[k]!, c: bottom[k + 1]!, col: bands[0]! });
      tris.push({ a: top[0]!, b: top[k + 1]!, c: top[k]!, col: bands[bands.length - 1]! });
    }
    let vol = 0;
    for (const t of tris) vol += t.a.dot(new THREE.Vector3().crossVectors(t.b, t.c));
    const flip = vol < 0;
    const start = this.triangles;
    for (const t of tris) {
      const seq = flip ? [t.a, t.c, t.b] : [t.a, t.b, t.c];
      for (const p of seq) {
        this.pos.push(p.x, p.y, p.z);
        this.col.push(t.col[0], t.col[1], t.col[2]);
        this.part.push(partId);
      }
    }
    this.parts.push({ name, partId, firstTriangle: start, triangleCount: this.triangles - start });
  }
}

const mirror = (s: number, p: V3): V3 => [p[0] * s, p[1], p[2]];

function buildSheep(t: AnimalTris): void {
  const C = ANIMAL_DEFAULT_COLORS.sheep, R = ANIMAL_RIGS.sheep, P = ANIMAL_PART_IDS;
  const legs: [string, number, number, number][] = [
    ["legFL", P.legFL, -1, R.frontLegZ], ["legFR", P.legFR, 1, R.frontLegZ],
    ["legBL", P.legBL, -1, R.backLegZ], ["legBR", P.legBR, 1, R.backLegZ],
  ];
  for (const [name, id, s, z] of legs) {
    const x = s * 0.13;
    t.loft(name, id, [
      { c: [x, 0, z], r1: 0.046, r2: 0.05 },
      { c: [x, 0.07, z], r1: 0.042, r2: 0.045 },
      { c: [x, R.legPivotY, z], r1: 0.052, r2: 0.056 },
    ], [C.hoof, C.leg], 5, { phase: Math.PI / 2 });
  }
  // Fluffy wool body: one 8-facet loft with a rounder mid-section + shaded belly.
  t.loft("wool", P.body, [
    { c: [0, 0.57, -0.43], r1: 0.13, r2: 0.12 },
    { c: [0, 0.58, -0.34], r1: 0.25, r2: 0.23 },
    { c: [0, 0.6, -0.08], r1: 0.3, r2: 0.27 },
    { c: [0, 0.6, 0.16], r1: 0.28, r2: 0.26 },
    { c: [0, 0.62, 0.32], r1: 0.21, r2: 0.2 },
    { c: [0, 0.64, 0.39], r1: 0.11, r2: 0.11 },
  ], [C.wool], 8, { phase: Math.PI / 8, belly: C.woolShade });
  t.loft("tail", P.body, [
    { c: [0, 0.66, -0.4], r1: 0.06, r2: 0.06 },
    { c: [0, 0.6, -0.5], r1: 0.035, r2: 0.04 },
  ], [C.wool], 4, { phase: Math.PI / 4 });
  // Head (aPartId 1): cute dark face with a woolly cap ring.
  t.loft("head", P.head, [
    { c: [0, 0.68, 0.33], r1: 0.085, r2: 0.09 },
    { c: [0, 0.74, 0.45], r1: 0.1, r2: 0.11 },
    { c: [0, 0.72, 0.57], r1: 0.075, r2: 0.08 },
    { c: [0, 0.69, 0.64], r1: 0.042, r2: 0.045 },
  ], [C.wool, C.face, C.face], 6, { phase: Math.PI / 2 });
  for (const s of [-1, 1]) {
    t.loft(s < 0 ? "earL" : "earR", P.head, [
      { c: mirror(s, [0.085, 0.77, 0.47]), r1: 0.026, r2: 0.04 },
      { c: mirror(s, [0.17, 0.71, 0.44]), r1: 0.014, r2: 0.022 },
    ], [C.ear], 4, { phase: Math.PI / 4 });
  }
}

function buildDeer(t: AnimalTris): void {
  const C = ANIMAL_DEFAULT_COLORS.deer, R = ANIMAL_RIGS.deer, P = ANIMAL_PART_IDS;
  const legs: [string, number, number, number][] = [
    ["legFL", P.legFL, -1, R.frontLegZ], ["legFR", P.legFR, 1, R.frontLegZ],
    ["legBL", P.legBL, -1, R.backLegZ], ["legBR", P.legBR, 1, R.backLegZ],
  ];
  for (const [name, id, s, z] of legs) {
    const x = s * 0.1;
    t.loft(name, id, [
      { c: [x, 0, z], r1: 0.03, r2: 0.034 },
      { c: [x, 0.08, z], r1: 0.028, r2: 0.03 },
      { c: [x, 0.36, z], r1: 0.034, r2: 0.04 },
      { c: [x, R.legPivotY, z], r1: 0.058, r2: 0.07 },
    ], [C.hoof, C.leg, C.coat], 5, { phase: Math.PI / 2 });
  }
  // Body with pale belly.
  t.loft("body", P.body, [
    { c: [0, 0.94, -0.45], r1: 0.1, r2: 0.1 },
    { c: [0, 0.95, -0.37], r1: 0.17, r2: 0.2 },
    { c: [0, 0.96, -0.06], r1: 0.2, r2: 0.23 },
    { c: [0, 0.99, 0.24], r1: 0.19, r2: 0.22 },
    { c: [0, 1.02, 0.4], r1: 0.12, r2: 0.15 },
  ], [C.coat], 8, { phase: Math.PI / 8, belly: C.belly });
  t.loft("tail", P.body, [
    { c: [0, 1.02, -0.42], r1: 0.045, r2: 0.04 },
    { c: [0, 0.94, -0.52], r1: 0.03, r2: 0.025 },
  ], [C.tail], 4, { phase: Math.PI / 4 });
  // Neck + head + ears + branched antlers (aPartId 1).
  t.loft("neck", P.head, [
    { c: [0, 1.0, R.neckPivotZ], r1: 0.085, r2: 0.1 },
    { c: [0, 1.3, 0.5], r1: 0.06, r2: 0.07 },
  ], [C.coat], 6, { phase: Math.PI / 2 });
  t.loft("head", P.head, [
    { c: [0, 1.33, 0.45], r1: 0.07, r2: 0.08 },
    { c: [0, 1.35, 0.54], r1: 0.078, r2: 0.085 },
    { c: [0, 1.29, 0.72], r1: 0.035, r2: 0.04 },
  ], [C.coat, C.muzzle], 6, { phase: Math.PI / 2 });
  for (const s of [-1, 1]) {
    t.loft(s < 0 ? "earL" : "earR", P.head, [
      { c: mirror(s, [0.05, 1.4, 0.48]), r1: 0.02, r2: 0.03 },
      { c: mirror(s, [0.15, 1.44, 0.45]), r1: 0.01, r2: 0.018 },
    ], [C.coat], 4, { phase: Math.PI / 4 });
    const antler: [V3, V3][] = [
      [[0.035, 1.39, 0.5], [0.13, 1.56, 0.44]],   // main beam
      [[0.13, 1.56, 0.44], [0.2, 1.63, 0.36]],    // beam tip
      [[0.085, 1.47, 0.47], [0.1, 1.58, 0.56]],   // brow tine
      [[0.12, 1.53, 0.45], [0.08, 1.64, 0.43]],   // crown tine
    ];
    antler.forEach(([a, b2], i) => {
      t.loft((s < 0 ? "antlerL" : "antlerR") + i, P.head, [
        { c: mirror(s, a), r1: 0.017, r2: 0.017 },
        { c: mirror(s, b2), r1: 0.009, r2: 0.009 },
      ], [C.antler], 3);
    });
  }
}

function buildBird(t: AnimalTris): void {
  const C = ANIMAL_DEFAULT_COLORS.bird, P = ANIMAL_PART_IDS;
  t.loft("body", P.body, [
    { c: [0, -0.005, -0.2], r1: 0.035, r2: 0.03 },
    { c: [0, 0, -0.06], r1: 0.085, r2: 0.078 },
    { c: [0, 0.01, 0.08], r1: 0.078, r2: 0.075 },
    { c: [0, 0.03, 0.17], r1: 0.055, r2: 0.058 },
    { c: [0, 0.035, 0.24], r1: 0.05, r2: 0.05 },
    { c: [0, 0.03, 0.28], r1: 0.025, r2: 0.025 },
  ], [C.body], 6, { phase: Math.PI / 2 });
  t.loft("beak", P.body, [
    { c: [0, 0.028, 0.275], r1: 0.016, r2: 0.014 },
    { c: [0, 0.018, 0.36], r1: 0.004, r2: 0.005 },
  ], [C.beak], 4, { phase: Math.PI / 4 });
  t.loft("tail", P.body, [
    { c: [0, 0, -0.17], r1: 0.05, r2: 0.012 },
    { c: [0, 0.005, -0.31], r1: 0.07, r2: 0.008 },
  ], [C.tail], 4);
  for (const s of [-1, 1]) {
    t.loft(s < 0 ? "wingL" : "wingR", s < 0 ? P.wingL : P.wingR, [
      { c: mirror(s, [0.05, 0.01, 0.02]), r1: 0.11, r2: 0.022 },
      { c: mirror(s, [0.3, 0.02, 0.0]), r1: 0.095, r2: 0.016 },
      { c: mirror(s, [0.46, 0.015, -0.03]), r1: 0.07, r2: 0.011 },
      { c: mirror(s, [0.55, 0.01, -0.06]), r1: 0.025, r2: 0.006 },
    ], [C.wing, C.wing, C.tip], 4);
  }
}

function buildFish(t: AnimalTris): void {
  const C = ANIMAL_DEFAULT_COLORS.fish, P = ANIMAL_PART_IDS;
  // Streamlined 5-sided body (silver-blue back, pale belly), nose toward +Z. 46 tris.
  t.loft("body", P.body, [
    { c: [0, 0, -0.1], r1: 0.018, r2: 0.03 },
    { c: [0, 0.004, 0.0], r1: 0.042, r2: 0.07 },
    { c: [0, 0.006, 0.1], r1: 0.05, r2: 0.082 },
    { c: [0, 0.004, 0.18], r1: 0.038, r2: 0.058 },
    { c: [0, 0, 0.25], r1: 0.012, r2: 0.016 },
  ], [C.back, C.back, C.head, C.head], 5, { phase: Math.PI / 2, belly: C.belly });
  // Forked tail fin (aPartId 2, beats side to side about rig.backLegZ). 8 tris.
  t.loft("tail", P.tail, [
    { c: [0, 0, -0.09], r1: 0.008, r2: 0.02 },
    { c: [0, 0, -0.24], r1: 0.012, r2: 0.09 },
  ], [C.tail], 3, { phase: Math.PI / 2 });
}

function buildWhale(t: AnimalTris): void {
  const C = ANIMAL_DEFAULT_COLORS.whale, P = ANIMAL_PART_IDS;
  // Chunky 8-sided body: rounded head, high back, tapering tail stock. 108 tris.
  t.loft("body", P.body, [
    { c: [0, 0.02, -1.15], r1: 0.07, r2: 0.06 },
    { c: [0, 0.04, -0.85], r1: 0.16, r2: 0.15 },
    { c: [0, 0.05, -0.4], r1: 0.3, r2: 0.29 },
    { c: [0, 0.04, 0.1], r1: 0.36, r2: 0.34 },
    { c: [0, 0.02, 0.6], r1: 0.33, r2: 0.3 },
    { c: [0, 0.0, 1.0], r1: 0.22, r2: 0.2 },
    { c: [0, -0.02, 1.25], r1: 0.08, r2: 0.07 },
  ], [C.back], 8, { phase: Math.PI / 8, belly: C.belly });
  // Pectoral flippers angled down and back. 16 tris.
  for (const s of [-1, 1]) {
    t.loft(s < 0 ? "flipperL" : "flipperR", P.body, [
      { c: mirror(s, [0.26, -0.12, 0.55]), r1: 0.09, r2: 0.03 },
      { c: mirror(s, [0.62, -0.26, 0.3]), r1: 0.035, r2: 0.012 },
    ], [C.fin], 3);
  }
  // Tail fluke: two flat lobes (aPartId 2, strokes up/down about rig.backLegZ). 24 tris.
  for (const s of [-1, 1]) {
    t.loft(s < 0 ? "flukeL" : "flukeR", P.tail, [
      { c: mirror(s, [0.02, 0.02, -1.12]), r1: 0.12, r2: 0.035 },
      { c: mirror(s, [0.5, 0.04, -1.38]), r1: 0.06, r2: 0.012 },
    ], [C.fluke], 4);
  }
}

const BUILDERS: Record<AnimalSpecies, (t: AnimalTris) => void> = { sheep: buildSheep, deer: buildDeer, bird: buildBird, fish: buildFish, whale: buildWhale };

/** Build one merged animal geometry (indexed, flat normals, position/normal/color/aPartId) + material. */
export function buildAnimalModel(species: AnimalSpecies, options: AnimalModelOptions = {}): BuiltAnimalModel {
  const t = new AnimalTris();
  BUILDERS[species](t);
  const raw = new THREE.BufferGeometry();
  raw.setAttribute("position", new THREE.Float32BufferAttribute(t.pos, 3));
  raw.setAttribute("color", new THREE.Float32BufferAttribute(t.col, 3));
  raw.setAttribute(ANIMAL_PART_ATTRIBUTE, new THREE.Float32BufferAttribute(t.part, 1));
  raw.computeVertexNormals();
  const geometry = mergeVertices(raw, 1e-5);
  raw.dispose();
  geometry.name = "AstroAnimal_" + species;
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  geometry.userData["triangleCount"] = t.triangles;
  geometry.userData["parts"] = t.parts;
  geometry.userData["partsSource"] = { positions: Float32Array.from(t.pos) };
  const material = options.material ?? new AnimalMaterial(species, options.materialOptions ?? {});
  return { species, geometry, material, triangleCount: t.triangles, parts: t.parts };
}

/** All five animal models keyed by species. */
export function buildAllAnimalModels(options: { readonly materialOptions?: AnimalMaterialOptions } = {}): Record<AnimalSpecies, BuiltAnimalModel> {
  const o: AnimalModelOptions = options.materialOptions ? { materialOptions: options.materialOptions } : {};
  const out = {} as Record<AnimalSpecies, BuiltAnimalModel>;
  for (const sp of ANIMAL_SPECIES) out[sp] = buildAnimalModel(sp, o);
  return out;
}

/** Convenience: an AnimalRenderer (max 5 draw calls, 0 idle) wired to all five built models. */
export function createAnimalRenderer(options: Omit<AnimalRendererOptions, "models"> & { readonly materialOptions?: AnimalMaterialOptions } = {}): AnimalRenderer {
  const { materialOptions, ...rest } = options;
  return new AnimalRenderer({ ...rest, models: buildAllAnimalModels(materialOptions ? { materialOptions } : {}) });
}
