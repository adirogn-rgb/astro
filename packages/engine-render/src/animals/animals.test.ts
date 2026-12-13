import { describe, expect, it } from "vitest";
import * as THREE from "three";
import {
  ANIMAL_ANIM_ATTRIBUTE, ANIMAL_MAX_DRAW_CALLS, ANIMAL_PART_ATTRIBUTE, ANIMAL_SPECIES, AnimalMaterial, AnimalRenderer,
  createAnimalMaterial, createFallbackAnimalGeometry, patchAnimalShader, resolveAnimalAnim,
  type AnimalModelSource, type AnimalRenderState, type AnimalSpecies,
} from "./index.js";

// engine-assets depends on engine-render: load the builder at runtime (vitest alias), no static cycle.
interface AnimalBuilderModule {
  ANIMAL_TRIANGLE_BUDGET: number;
  ANIMAL_LUMINANCE_FLOOR: number;
  buildAnimalModel(species: AnimalSpecies): AnimalModelSource & {
    species: AnimalSpecies; triangleCount: number;
    parts: readonly { name: string; partId: number; firstTriangle: number; triangleCount: number }[];
  };
  buildAllAnimalModels(): Record<AnimalSpecies, AnimalModelSource>;
  createAnimalRenderer(o?: { maxPerSpecies?: number }): AnimalRenderer;
}
const ASSETS = "@astro/engine-assets";
const loadAssets = async (): Promise<AnimalBuilderModule> => (await import(/* @vite-ignore */ ASSETS)) as unknown as AnimalBuilderModule;
const lum = (r: number, g: number, b: number): number => 0.2126 * r + 0.7152 * g + 0.0722 * b;
const key = (x: number, y: number, z: number): string => Math.round(x * 1e4) + "," + Math.round(y * 1e4) + "," + Math.round(z * 1e4);

function closedVolume(pos: ArrayLike<number>, first: number, count: number): { open: number; volume: number } {
  const edges = new Map<string, number>();
  let volume = 0;
  for (let t = first; t < first + count; t++) {
    const o = t * 9;
    const ks: string[] = [];
    for (let k = 0; k < 3; k++) ks.push(key(pos[o + k * 3]!, pos[o + k * 3 + 1]!, pos[o + k * 3 + 2]!));
    for (let k = 0; k < 3; k++) {
      const e = ks[k] + ">" + ks[(k + 1) % 3];
      edges.set(e, (edges.get(e) ?? 0) + 1);
    }
    const a = new THREE.Vector3(pos[o]!, pos[o + 1]!, pos[o + 2]!);
    const b = new THREE.Vector3(pos[o + 3]!, pos[o + 4]!, pos[o + 5]!);
    const c = new THREE.Vector3(pos[o + 6]!, pos[o + 7]!, pos[o + 8]!);
    volume += a.dot(b.clone().cross(c)) / 6;
  }
  let open = 0;
  for (const [e, n] of edges) {
    const [p, q] = e.split(">");
    if ((edges.get(q + ">" + p) ?? 0) !== n) open++;
  }
  return { open, volume };
}

const EXPECT: Record<AnimalSpecies, { ids: number[]; minY: [number, number]; maxY: [number, number]; spanX?: [number, number] }> = {
  sheep: { ids: [0, 1, 2, 3, 4, 5], minY: [-1e-4, 1e-4], maxY: [0.8, 1.0] },
  deer: { ids: [0, 1, 2, 3, 4, 5], minY: [-1e-4, 1e-4], maxY: [1.4, 1.75] },
  bird: { ids: [0, 2, 3], minY: [-0.1, -0.01], maxY: [0.02, 0.12], spanX: [1.0, 1.2] },
  fish: { ids: [0, 2], minY: [-0.1, -0.02], maxY: [0.04, 0.12] },
  whale: { ids: [0, 2], minY: [-0.4, -0.15], maxY: [0.2, 0.45], spanX: [1.0, 1.5] },
};
/** Triangle range per species: land/air ≥ 100, fish ~40–60, whale ~120–160. */
const TRIS: Record<AnimalSpecies, [number, number]> = { sheep: [100, 400], deer: [100, 400], bird: [100, 400], fish: [40, 60], whale: [120, 160] };

describe("buildAnimalModel (engine-assets)", () => {
  for (const sp of ["sheep", "deer", "bird", "fish", "whale"] as const) {
    it(sp + ": valid, closed, outward, warm and within budget", async () => {
      const A = await loadAssets();
      const m = A.buildAnimalModel(sp);
      const g = m.geometry;
      expect(m.species).toBe(sp);
      expect(m.material.type).toBe("MeshStandardMaterial");
      expect(m.material).toBeInstanceOf(AnimalMaterial);
      expect(m.material.vertexColors).toBe(true);
      expect(m.material.flatShading).toBe(true);
      const pos = g.getAttribute("position");
      for (let i = 0; i < pos.array.length; i++) expect(Number.isFinite(pos.array[i]!)).toBe(true);
      const idx = g.getIndex()!;
      expect(idx).not.toBeNull();
      expect(idx.count / 3).toBe(m.triangleCount);
      for (let i = 0; i < idx.count; i++) {
        const v = idx.getX(i);
        expect(Number.isInteger(v) && v >= 0 && v < pos.count).toBe(true);
      }
      expect(m.triangleCount).toBeGreaterThanOrEqual(TRIS[sp][0]);
      expect(m.triangleCount).toBeLessThanOrEqual(TRIS[sp][1]);
      expect(m.triangleCount).toBeLessThanOrEqual(A.ANIMAL_TRIANGLE_BUDGET);
      // Flat normals agree with CCW winding; no degenerate faces.
      const nrm = g.getAttribute("normal");
      for (let i = 0; i < idx.count; i += 3) {
        const v = [idx.getX(i), idx.getX(i + 1), idx.getX(i + 2)];
        const p = v.map((j) => new THREE.Vector3(pos.getX(j), pos.getY(j), pos.getZ(j)));
        const fn = p[1]!.clone().sub(p[0]!).cross(p[2]!.clone().sub(p[0]!));
        expect(fn.length()).toBeGreaterThan(1e-9);
        for (const j of v) expect(fn.dot(new THREE.Vector3(nrm.getX(j), nrm.getY(j), nrm.getZ(j)))).toBeGreaterThan(0);
      }
      // Every part closed with positive volume.
      const src = (g.userData["partsSource"] as { positions: Float32Array }).positions;
      for (const part of m.parts) {
        const r = closedVolume(src, part.firstTriangle, part.triangleCount);
        expect(r.open, part.name).toBe(0);
        expect(r.volume, part.name).toBeGreaterThan(0);
      }
      // aPartId on every vertex, expected ids present.
      const pid = g.getAttribute(ANIMAL_PART_ATTRIBUTE);
      expect(pid.count).toBe(pos.count);
      const ids = new Set<number>();
      for (let i = 0; i < pid.count; i++) ids.add(pid.getX(i));
      expect([...ids].sort()).toEqual(EXPECT[sp].ids);
      // Luminance floor.
      const col = g.getAttribute("color");
      for (let i = 0; i < col.count; i++) expect(lum(col.getX(i), col.getY(i), col.getZ(i))).toBeGreaterThan(A.ANIMAL_LUMINANCE_FLOOR);
      g.computeBoundingBox();
      const bb = g.boundingBox!;
      const e = EXPECT[sp];
      expect(bb.min.y).toBeGreaterThanOrEqual(e.minY[0]);
      expect(bb.min.y).toBeLessThanOrEqual(e.minY[1]);
      expect(bb.max.y).toBeGreaterThanOrEqual(e.maxY[0]);
      expect(bb.max.y).toBeLessThanOrEqual(e.maxY[1]);
      if (e.spanX) {
        expect(bb.max.x - bb.min.x).toBeGreaterThanOrEqual(e.spanX[0]);
        expect(bb.max.x - bb.min.x).toBeLessThanOrEqual(e.spanX[1]);
      }
      expect(bb.max.z).toBeGreaterThan(-bb.min.z * 0.5); // head toward +Z
      g.dispose();
      m.material.dispose();
    });
  }

  it("sheep wool is light cream, deer coat warm red-brown, bird has slate wing tips", async () => {
    const A = await loadAssets();
    const all = A.buildAllAnimalModels();
    const colorsOf = (sp: AnimalSpecies, part: number): THREE.Color[] => {
      const g = all[sp].geometry, c = g.getAttribute("color"), p = g.getAttribute(ANIMAL_PART_ATTRIBUTE);
      const out: THREE.Color[] = [];
      for (let i = 0; i < c.count; i++) if (p.getX(i) === part) out.push(new THREE.Color(c.getX(i), c.getY(i), c.getZ(i)));
      return out;
    };
    expect(colorsOf("sheep", 0).some((c) => lum(c.r, c.g, c.b) > 0.7)).toBe(true);
    expect(colorsOf("sheep", 2).every((c) => lum(c.r, c.g, c.b) < 0.2)).toBe(true);
    expect(colorsOf("deer", 0).some((c) => c.r > c.g * 1.5 && c.r > c.b * 2)).toBe(true);
    expect(colorsOf("bird", 2).some((c) => lum(c.r, c.g, c.b) < 0.15)).toBe(true);
    expect(colorsOf("bird", 0).some((c) => c.r > 0.7 && c.b < 0.2)).toBe(true); // yellow beak
    // Fish: silvery-blue back (blue > red) with a pale belly; whale: dark slate-blue back, pale belly.
    expect(colorsOf("fish", 0).some((c) => c.b > c.r * 1.3 && lum(c.r, c.g, c.b) > 0.15)).toBe(true);
    expect(colorsOf("fish", 0).some((c) => lum(c.r, c.g, c.b) > 0.7)).toBe(true);
    expect(colorsOf("whale", 0).some((c) => c.b > c.r * 1.5 && lum(c.r, c.g, c.b) < 0.12)).toBe(true);
    expect(colorsOf("whale", 0).some((c) => lum(c.r, c.g, c.b) > 0.4)).toBe(true);
    expect(colorsOf("whale", 2).length).toBeGreaterThan(0); // tail fluke
    for (const sp of ANIMAL_SPECIES) { all[sp].geometry.dispose(); all[sp].material.dispose(); }
  });
});

describe("AnimalMaterial", () => {
  it("patches ShaderLib.standard per species with aPartId/aAnim, keeping the built-in type", () => {
    for (const sp of ANIMAL_SPECIES) {
      const shader = { vertexShader: THREE.ShaderLib.standard.vertexShader, fragmentShader: THREE.ShaderLib.standard.fragmentShader };
      patchAnimalShader(shader, sp);
      const vs = shader.vertexShader;
      expect(vs).toContain("attribute float aPartId;");
      expect(vs).toContain("attribute vec4 aAnim;");
      expect(vs.indexOf("objectNormal = astroAnim")).toBeGreaterThan(vs.indexOf("#include <beginnormal_vertex>"));
      if (sp === "bird") {
        expect(vs).toContain("transformed = astroAnimRotZ( transformed, astroWingA );");
        expect(vs).toContain("0.72");
      } else if (sp === "fish") {
        expect(vs).toContain("astroAnimRotY( transformed");
        expect(vs).toContain("astroTailA");
      } else if (sp === "whale") {
        expect(vs).toContain("astroFlukeA");
      } else {
        expect(vs).toContain("astroLegA");
        expect(vs).toContain("astroHeadA");
      }
      const mat = createAnimalMaterial(sp);
      expect(mat.type).toBe("MeshStandardMaterial");
      expect(mat.vertexColors).toBe(true);
      expect(mat.flatShading).toBe(true);
      expect(mat.customProgramCacheKey()).toBe("astro-animal-v1-" + sp);
      mat.dispose();
      const fb = createFallbackAnimalGeometry(sp);
      expect(fb.getAttribute(ANIMAL_PART_ATTRIBUTE).count).toBe(fb.getAttribute("position").count);
      fb.dispose();
    }
  });

  it("maps states to (phase, moveAmp, grazeAmp, flapAmp)", () => {
    const o = [0, 0, 0, 0];
    resolveAnimalAnim("sheep", "grazing", 1, o);
    expect(o).toEqual([1, 0, 1, 0]);
    resolveAnimalAnim("deer", "walking", 2, o);
    expect(o[1]).toBeGreaterThan(0);
    expect(o[2]).toBe(0);
    resolveAnimalAnim("deer", "fleeing", 2, o);
    expect(o[1]).toBeGreaterThan(1);
    resolveAnimalAnim("sheep", "idle", 2, o);
    expect(o.slice(1)).toEqual([0, 0, 0]);
    resolveAnimalAnim("bird", "flying", 3, o);
    expect(o).toEqual([3, 0, 0, 1]);
    resolveAnimalAnim("bird", undefined, 3, o);
    expect(o[3]).toBe(1);
    resolveAnimalAnim("bird", "gliding", 3, o);
    expect(o[3]).toBeGreaterThan(0);
    expect(o[3]).toBeLessThan(0.5);
    resolveAnimalAnim("sheep", undefined, Number.NaN, o);
    expect(o).toEqual([0, 0, 0, 0]);
    resolveAnimalAnim("fish", "swimming", 1.5, o);
    expect(o).toEqual([1.5, 1, 0, 0]);
    resolveAnimalAnim("whale", undefined, 2, o);
    expect(o[1]).toBe(1);
    expect(o[3]).toBe(0);
  });
});

describe("AnimalRenderer", () => {
  const herd = (): AnimalRenderState[] => [
    { species: "sheep", x: 1, y: 99, z: 2, yaw: 0, phase: 0.4, state: "grazing" },
    { species: "sheep", x: 3, y: 99, z: 2, yaw: 1, phase: 1.1, state: "walking", scale: 1.2 },
    { species: "deer", x: -4, y: 99, z: 5, yaw: Math.PI / 2, phase: 2, state: "trotting" },
    { species: "bird", x: 0, y: 12, z: 0, yaw: 0.5, phase: 0.9, state: "flying" },
  ];

  it("uses one InstancedMesh per species: max 3 draw calls, 0 when idle", async () => {
    const A = await loadAssets();
    const r = A.createAnimalRenderer();
    expect(r.maxPerSpecies).toBe(128);
    expect(r.group.children.length).toBe(5);
    for (const sp of ANIMAL_SPECIES) {
      const mesh = r.getMesh(sp);
      expect(mesh.isInstancedMesh).toBe(true);
      expect(mesh.material.type).toBe("MeshStandardMaterial");
      const anim = mesh.geometry.getAttribute(ANIMAL_ANIM_ATTRIBUTE) as THREE.InstancedBufferAttribute;
      expect(anim.isInstancedBufferAttribute).toBe(true);
      expect(anim.itemSize).toBe(4);
      expect(anim.array.length).toBe(128 * 4);
    }
    expect(r.drawCallCount).toBe(0);
    r.update([], () => 0);
    expect(r.drawCallCount).toBe(0);
    for (const sp of ANIMAL_SPECIES) expect(r.getMesh(sp).visible).toBe(false);
    r.update(herd(), () => 0);
    expect(r.drawCallCount).toBe(3);
    expect(r.drawCallCount).toBeLessThanOrEqual(ANIMAL_MAX_DRAW_CALLS);
    expect(r.totalCount).toBe(4);
    expect(r.getCount("sheep")).toBe(2);
    expect(r.getCount("deer")).toBe(1);
    expect(r.getCount("bird")).toBe(1);
    r.update(herd().filter((a) => a.species === "sheep"), () => 0);
    expect(r.drawCallCount).toBe(1);
    expect(r.getMesh("bird").visible).toBe(false);
    // Clamp per species.
    const many: AnimalRenderState[] = Array.from({ length: 200 }, (_, i) => ({ species: "bird", x: i, y: 5, z: 0, yaw: 0, phase: i }));
    r.update(many, () => 0);
    expect(r.getCount("bird")).toBe(128);
    r.dispose();
  });

  it("birds use their own y; sheep/deer stand on heightAt; scale + yaw applied", async () => {
    const A = await loadAssets();
    const r = A.createAnimalRenderer({ maxPerSpecies: 16 });
    const calls: [number, number][] = [];
    const heightAt = (x: number, z: number): number => { calls.push([x, z]); return 0.5 * x + z; };
    r.update(herd(), heightAt);
    expect(calls.length).toBe(3); // never queried for the bird
    const m = new THREE.Matrix4(), p = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3();
    r.getMesh("sheep").getMatrixAt(0, m);
    m.decompose(p, q, s);
    expect(p.y).toBeCloseTo(0.5 * 1 + 2, 5);
    r.getMesh("sheep").getMatrixAt(1, m);
    m.decompose(p, q, s);
    expect(s.x).toBeCloseTo(1.2, 5);
    r.getMesh("deer").getMatrixAt(0, m);
    m.decompose(p, q, s);
    expect(p.y).toBeCloseTo(-2 + 5, 5);
    expect(new THREE.Vector3(0, 0, 1).applyQuaternion(q).x).toBeGreaterThan(0.9);
    r.getMesh("bird").getMatrixAt(0, m);
    m.decompose(p, q, s);
    expect(p.y).toBeCloseTo(12, 5);
    for (const e of m.elements) expect(Number.isFinite(e)).toBe(true);
    r.dispose();
  });

  it("grazing / walking / flying update aAnim without reallocating", async () => {
    const A = await loadAssets();
    const r = A.createAnimalRenderer({ maxPerSpecies: 8 });
    const sheepAnim = r.getMesh("sheep").geometry.getAttribute(ANIMAL_ANIM_ATTRIBUTE) as THREE.InstancedBufferAttribute;
    const birdAnim = r.getMesh("bird").geometry.getAttribute(ANIMAL_ANIM_ATTRIBUTE) as THREE.InstancedBufferAttribute;
    const arr = sheepAnim.array, v0 = sheepAnim.version;
    r.update(herd(), () => 0);
    expect(sheepAnim.array).toBe(arr);
    expect(sheepAnim.version).toBeGreaterThan(v0);
    const sa = sheepAnim.array as Float32Array, ba = birdAnim.array as Float32Array;
    expect(sa[2]).toBe(1); // grazing sheep: grazeAmp
    expect(sa[1]).toBe(0);
    expect(sa[4 + 1]).toBeGreaterThan(0); // walking sheep: moveAmp
    expect(sa[4 + 2]).toBe(0);
    expect(ba[3]).toBe(1); // flying bird: flapAmp
    expect(ba[0]).toBeCloseTo(0.9, 5);
    r.dispose();
  });

  it("renders all 5 species (fish + whale keep their own y) in ≤ 5 draw calls", async () => {
    const A = await loadAssets();
    const r = A.createAnimalRenderer({ maxPerSpecies: 16 });
    let queries = 0;
    r.update([
      ...herd(),
      { species: "fish", x: 4, y: -0.35, z: 6, yaw: 0, phase: 1, state: "swimming" },
      { species: "fish", x: 5, y: -0.4, z: 6, yaw: 0, phase: 2, state: "swimming" },
      { species: "whale", x: 9, y: -0.3, z: 2, yaw: 1, phase: 0.5, state: "swimming", scale: 1.8 },
    ], () => { queries++; return 7; });
    expect(queries).toBe(3); // only sheep + deer
    expect(r.drawCallCount).toBe(5);
    expect(r.drawCallCount).toBeLessThanOrEqual(ANIMAL_MAX_DRAW_CALLS);
    expect(ANIMAL_MAX_DRAW_CALLS).toBe(5);
    expect(r.getCount("fish")).toBe(2);
    expect(r.getCount("whale")).toBe(1);
    const m = new THREE.Matrix4(), p = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3();
    r.getMesh("fish").getMatrixAt(0, m);
    m.decompose(p, q, s);
    expect(p.y).toBeCloseTo(-0.35, 5);
    r.getMesh("whale").getMatrixAt(0, m);
    m.decompose(p, q, s);
    expect(p.y).toBeCloseTo(-0.3, 5);
    expect(s.x).toBeCloseTo(1.8, 5);
    for (const sp of ANIMAL_SPECIES) expect(r.getMesh(sp).material.type).toBe("MeshStandardMaterial");
    const fishAnim = r.getMesh("fish").geometry.getAttribute(ANIMAL_ANIM_ATTRIBUTE) as THREE.InstancedBufferAttribute;
    expect((fishAnim.array as Float32Array)[1]).toBe(1);
    r.dispose();
  });

  it("works without engine-assets (fallback boxes) and dispose() is idempotent", () => {
    const r = new AnimalRenderer({ maxPerSpecies: 4 });
    r.update([{ species: "deer", x: 0, y: 0, z: 0, yaw: 0, phase: 0, state: "grazing" }], () => 1);
    expect(r.drawCallCount).toBe(1);
    const scene = new THREE.Scene();
    scene.add(r.group);
    r.dispose();
    r.dispose();
    expect(r.group.parent).toBeNull();
    expect(r.group.children.length).toBe(0);
    expect(r.totalCount).toBe(0);
    expect(() => r.update([], () => 0)).not.toThrow();
  });
});
