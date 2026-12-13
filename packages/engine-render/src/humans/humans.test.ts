import { describe, expect, it } from "vitest";
import * as THREE from "three";
import {
  HUMAN_COLOR_ROLES, HUMAN_DNA_HAIR_ATTRIBUTE, HUMAN_DNA_HAT_ATTRIBUTE, HUMAN_DNA_MARKER, HUMAN_DNA_SKIN_ATTRIBUTE, HUMAN_NECK_Y,
  HUMAN_ROLE_ATTRIBUTE, HUMAN_ROLE_SHADE_SCALE, HUMAN_VERTEX_PARS, encodeHumanRole,
} from "./humanMaterial.js";
import {
  HUMAN_DNA_SCALE_MAX, HUMAN_DNA_SCALE_MIN, applyHumanTunicDna, createResolvedHumanDna, humanHash01, resolveHumanDna, resolveHumanEra,
  type HumanDna, type ResolvedHumanDna,
} from "./humanRenderer.js";
import {
  GOD_POWER_VFX_KINDS, GOD_POWER_VFX_MAX_DRAW_CALLS, GodPowerVfxRenderer, HUMAN_ACTIVITIES, HUMAN_ANIM_ATTRIBUTE, HUMAN_HIP_Y,
  HUMAN_PART_ATTRIBUTE, HUMAN_PART_IDS, HUMAN_SHOULDER_Y, HUMAN_TINT_ATTRIBUTE, HUMAN_TUNIC_PALETTES, HUMAN_WAIST_Y, HumanMaterial, HumanRenderer,
  createFallbackHumanGeometry, getHumanTunicColor, patchHumanShader, resolveHumanAnim, type HumanModelSource, type HumanRenderState,
} from "./index.js";

// engine-assets depends on engine-render, so the human builder is loaded at
// runtime (vitest alias) instead of a static import (would be a circular project ref).
interface HumanBuilderModule {
  HUMAN_MODEL_HEIGHT: number;
  HUMAN_TRIANGLE_BUDGET: number;
  HUMAN_LUMINANCE_FLOOR: number;
  buildHumanModel(o?: { height?: number }): HumanModelSource & {
    height: number; triangleCount: number;
    parts: readonly { name: string; partId: number; firstTriangle: number; triangleCount: number; tinted: boolean }[];
  };
  createHumanRenderer(o?: { maxHumans?: number }): HumanRenderer;
}
const ASSETS = "@astro/engine-assets";
const loadAssets = async (): Promise<HumanBuilderModule> => (await import(/* @vite-ignore */ ASSETS)) as unknown as HumanBuilderModule;

const lum = (r: number, g: number, b: number): number => 0.2126 * r + 0.7152 * g + 0.0722 * b;
const nrm0 = (g: THREE.BufferGeometry): THREE.BufferAttribute | THREE.InterleavedBufferAttribute => g.getAttribute("normal");

function triangles(g: THREE.BufferGeometry): number[][] {
  const pos = g.getAttribute("position");
  const idx = g.getIndex();
  const n = idx ? idx.count : pos.count;
  const out: number[][] = [];
  for (let i = 0; i < n; i += 3) {
    const t: number[] = [];
    for (let k = 0; k < 3; k++) {
      const v = idx ? idx.getX(i + k) : i + k;
      t.push(pos.getX(v), pos.getY(v), pos.getZ(v));
    }
    out.push(t);
  }
  return out;
}

const key = (x: number, y: number, z: number): string => Math.round(x * 1e4) + "," + Math.round(y * 1e4) + "," + Math.round(z * 1e4);

/** Closed (every directed edge has its reverse) + positive signed volume. */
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

describe("buildHumanModel (engine-assets)", () => {
  it("is a valid, closed, ~1.75 m Nugget figure with outward normals and a 380-triangle budget", async () => {
    const A = await loadAssets();
    const m = A.buildHumanModel();
    const g = m.geometry;
    expect(m.height).toBeCloseTo(A.HUMAN_MODEL_HEIGHT, 5);
    expect(A.HUMAN_MODEL_HEIGHT).toBe(1.75);
    const pos = g.getAttribute("position");
    for (let i = 0; i < pos.array.length; i++) expect(Number.isFinite(pos.array[i]!)).toBe(true);
    const idx = g.getIndex();
    expect(idx).not.toBeNull();
    for (let i = 0; i < idx!.count; i++) {
      expect(Number.isInteger(idx!.getX(i))).toBe(true);
      expect(idx!.getX(i)).toBeGreaterThanOrEqual(0);
      expect(idx!.getX(i)).toBeLessThan(pos.count);
    }
    g.computeBoundingBox();
    const bb = g.boundingBox!;
    expect(bb.min.y).toBeCloseTo(0, 4);
    expect(bb.max.y).toBeGreaterThan(1.65);
    expect(bb.max.y).toBeLessThan(1.85);
    expect(bb.max.x - bb.min.x).toBeLessThan(0.9); // chubby Nugget, arms close to the body
    expect(bb.max.x - bb.min.x).toBeGreaterThan(0.6);

    const tris = triangles(g);
    expect(tris.length).toBe(m.triangleCount);
    expect(A.HUMAN_TRIANGLE_BUDGET).toBe(380);
    expect(m.triangleCount).toBeGreaterThanOrEqual(300);
    expect(m.triangleCount).toBeLessThanOrEqual(380);
    expect(g.getIndex()!.count / 3).toBe(m.triangleCount);
    // Nugget silhouette: big head, short legs (head >= 1/4 of the height, legs <= 1/3).
    const headPart = m.parts.find((p) => p.name === "head")!;
    expect(headPart.triangleCount).toBeGreaterThanOrEqual(80);
    expect(HUMAN_HIP_Y / A.HUMAN_MODEL_HEIGHT).toBeLessThan(0.34);
    expect((A.HUMAN_MODEL_HEIGHT - HUMAN_NECK_Y) / A.HUMAN_MODEL_HEIGHT).toBeGreaterThan(0.33);

    // Stored (flat) normals agree with the CCW winding, no degenerate faces.
    const nrm = g.getAttribute("normal");
    const ia = idx!;
    for (let i = 0; i < ia.count; i += 3) {
      const v = [ia.getX(i), ia.getX(i + 1), ia.getX(i + 2)];
      const p = v.map((j) => new THREE.Vector3(pos.getX(j), pos.getY(j), pos.getZ(j)));
      const fn = p[1]!.clone().sub(p[0]!).cross(p[2]!.clone().sub(p[0]!));
      expect(fn.length()).toBeGreaterThan(1e-8);
      for (const j of v) expect(fn.dot(new THREE.Vector3(nrm.getX(j), nrm.getY(j), nrm.getZ(j)))).toBeGreaterThan(0);
    }

    // Every part is a closed shell with positive (outward) volume.
    const src = (g.userData["partsSource"] as { positions: Float32Array }).positions;
    expect(m.parts.map((p) => p.name)).toEqual(["legL", "legR", "tunic", "armL", "armR", "head", "headwear", "backpack", "toolHaft", "toolBlade"]);
    expect(m.parts.reduce((n, p) => n + p.triangleCount, 0)).toBe(m.triangleCount);
    // Position / normal / colour / tint / part / role attributes all have one entry per vertex.
    for (const name of ["position", "normal", "color", HUMAN_TINT_ATTRIBUTE, HUMAN_PART_ATTRIBUTE, HUMAN_ROLE_ATTRIBUTE]) {
      const a = g.getAttribute(name);
      expect(a, name).toBeDefined();
      expect(a.count, name).toBe(pos.count);
      for (let i = 0; i < a.array.length; i++) expect(Number.isFinite(a.array[i]!)).toBe(true);
    }
    for (let i = 0; i < nrm0(g).count; i++) {
      const n = nrm0(g);
      expect(Math.hypot(n.getX(i), n.getY(i), n.getZ(i))).toBeCloseTo(1, 4);
    }
    for (const part of m.parts) {
      const r = closedVolume(src, part.firstTriangle, part.triangleCount);
      expect(r.open, part.name).toBe(0);
      expect(r.volume, part.name).toBeGreaterThan(0);
    }
    g.dispose();
    m.material.dispose();
  });

  it("has a MeshStandardMaterial with vertex colours and an aTintMask only on clothing", async () => {
    const A = await loadAssets();
    const m = A.buildHumanModel();
    expect(m.material.type).toBe("MeshStandardMaterial");
    expect(m.material).toBeInstanceOf(THREE.MeshStandardMaterial);
    expect(m.material.vertexColors).toBe(true);
    const g = m.geometry;
    const tint = g.getAttribute(HUMAN_TINT_ATTRIBUTE);
    const col = g.getAttribute("color");
    expect(tint).toBeDefined();
    let tinted = 0, untinted = 0;
    for (let i = 0; i < tint.count; i++) {
      const t = tint.getX(i);
      expect(t === 0 || t === 1).toBe(true);
      const l = lum(col.getX(i), col.getY(i), col.getZ(i));
      if (t === 1) {
        tinted++;
        expect(col.getX(i)).toBeCloseTo(col.getY(i), 5); // neutral (white/grey) under the instance tint
        expect(l).toBeGreaterThan(0.7);
      } else {
        untinted++;
        expect(l).toBeGreaterThan(A.HUMAN_LUMINANCE_FLOOR);
      }
    }
    expect(tinted).toBeGreaterThan(0);
    expect(untinted).toBeGreaterThan(0);
    // Head and headwear are never tinted.
    const parts = Object.fromEntries(m.parts.map((p) => [p.name, p.tinted]));
    expect(parts["head"]).toBe(false);
    expect(parts["headwear"]).toBe(false);
    expect(parts["tunic"]).toBe(true);
    const half = A.buildHumanModel({ height: 0.875 });
    half.geometry.computeBoundingBox();
    expect(half.geometry.boundingBox!.max.y).toBeCloseTo(0.875, 3);
  });

  it("patches the shader so instance colour is masked by aTintMask", () => {
    const shader = { vertexShader: THREE.ShaderLib.standard.vertexShader, fragmentShader: THREE.ShaderLib.standard.fragmentShader };
    patchHumanShader(shader);
    expect(shader.vertexShader).toContain("attribute float aTintMask;");
    expect(shader.vertexShader).toContain("mix( vec3( 1.0 ), instanceColor.rgb, aTintMask )");
    expect(shader.vertexShader).not.toContain("#include <color_vertex>");
    expect(shader.vertexShader).toContain("attribute float aPartId;");
    expect(shader.vertexShader).toContain("attribute vec4 aAnim;");
    expect(shader.vertexShader).toContain("uniform float uHumanRigScale;");
    // Angles are computed after beginnormal_vertex and reused after begin_vertex.
    const vs = shader.vertexShader;
    const iNormal = vs.indexOf("vec2 astroHumanA = astroHumanAngles( aPartId, aAnim );");
    const iBegin = vs.indexOf("transformed = astroHumanRotX( transformed, astroPivotY, astroHumanA.x );");
    expect(iNormal).toBeGreaterThan(vs.indexOf("#include <beginnormal_vertex>"));
    expect(iBegin).toBeGreaterThan(vs.indexOf("#include <begin_vertex>"));
    expect(iBegin).toBeGreaterThan(iNormal);
    expect(vs).toContain("objectNormal = astroHumanRotXDir(");
    expect(vs).toContain(String(HUMAN_HIP_Y));
    expect(vs).toContain(String(HUMAN_SHOULDER_Y));
    expect(vs).toContain(String(HUMAN_WAIST_Y));
    const mat = new HumanMaterial();
    expect(mat.type).toBe("MeshStandardMaterial");
    expect(mat.customProgramCacheKey()).toBe("astro-human-v3-nugget-dna");
    const compiled = { vertexShader: THREE.ShaderLib.standard.vertexShader, fragmentShader: THREE.ShaderLib.standard.fragmentShader, uniforms: {} as Record<string, { value: unknown }> };
    mat.onBeforeCompile(compiled as unknown as THREE.WebGLProgramParametersWithUniforms);
    expect(compiled.uniforms["uHumanRigScale"]).toBe(mat.rigScale);
    expect(mat.type).toBe("MeshStandardMaterial");
    mat.dispose();
  });
});

const flat = (y: number) => (_x: number, _z: number): number => y;
const crowd = (n: number, era = "medieval"): HumanRenderState[] =>
  Array.from({ length: n }, (_, i) => ({ x: i * 1.5, z: -i, yaw: i * 0.3, walkPhase: i * 0.7, role: "villager", era }));

describe("HumanRenderer", () => {
  it("is one InstancedMesh with a MeshStandardMaterial and clamps to 256", async () => {
    const A = await loadAssets();
    const r = A.createHumanRenderer();
    expect(r.mesh.isInstancedMesh).toBe(true);
    expect(r.mesh.material.type).toBe("MeshStandardMaterial");
    expect(r.maxHumans).toBe(256);
    for (const n of [0, 1, 50, 256, 300]) {
      r.update(crowd(n), flat(2));
      expect(r.activeCount).toBe(Math.min(n, 256));
      expect(r.mesh.count).toBe(Math.min(n, 256));
      expect(r.drawCallCount).toBe(n > 0 ? 1 : 0);
      expect(r.mesh.visible).toBe(n > 0);
    }
    r.dispose();
  });

  it("places humans on the terrain with sway and yaw (bounce is in the shader)", () => {
    const r = new HumanRenderer({ maxHumans: 8 });
    const heightAt = (x: number, z: number): number => 0.5 * x + 0.25 * z;
    const humans: HumanRenderState[] = [
      { x: 4, z: 2, yaw: 0, walkPhase: 0 },
      { x: -2, z: 6, yaw: Math.PI / 2, walkPhase: Math.PI / 2 },
    ];
    const v0 = r.mesh.instanceMatrix.version;
    r.update(humans, heightAt);
    expect(r.mesh.instanceMatrix.version).toBeGreaterThan(v0);
    const m = new THREE.Matrix4(), p = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3();
    r.mesh.getMatrixAt(0, m);
    m.decompose(p, q, s);
    expect(p.x).toBeCloseTo(4, 5);
    expect(p.y).toBeCloseTo(2.5, 5);
    expect(p.z).toBeCloseTo(2, 5);
    r.mesh.getMatrixAt(1, m);
    m.decompose(p, q, s);
    expect(p.y).toBeCloseTo(-1 + 1.5, 5); // feet on the ground; walk bounce happens in the vertex shader
    const anim = r.animAttribute.array as Float32Array;
    expect(anim[4]).toBeCloseTo(Math.PI / 2, 5); // walkPhase
    expect(anim[5]).toBe(1); // implicit walking (walkPhase !== 0)
    const fwd = new THREE.Vector3(0, 0, 1).applyQuaternion(q);
    expect(fwd.x).toBeGreaterThan(0.9); // yaw π/2 faces +X
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(q);
    expect(Math.abs(up.x) + Math.abs(up.z)).toBeGreaterThan(0.03); // side sway (HUMAN_WALK_SWAY)
    for (const e of m.elements) expect(Number.isFinite(e)).toBe(true);
    r.dispose();
  });

  it("gives distinct tunic colours per era and role", () => {
    const eras = ["stone", "medieval", "modern"];
    const roles = ["villager", "farmer", "builder", "guard", "leader"];
    const all = new Set<string>();
    for (const era of eras) {
      const set = new Set<string>();
      for (const role of roles) {
        const c = getHumanTunicColor(era, role);
        expect(lum(c.r, c.g, c.b)).toBeGreaterThan(0.03);
        set.add(c.getHexString());
        all.add(c.getHexString());
      }
      expect(set.size).toBe(roles.length);
    }
    expect(all.size).toBeGreaterThanOrEqual(13);
    expect(getHumanTunicColor("medieval", "guard").getHex()).toBe(getHumanTunicColor("medieval", "guard").getHex());
    const target = new THREE.Color();
    expect(getHumanTunicColor("stone", "farmer", target)).toBe(target);

    const r = new HumanRenderer({ maxHumans: 4 });
    r.update([
      { x: 0, z: 0, yaw: 0, walkPhase: 0, era: "stone", role: "farmer" },
      { x: 1, z: 0, yaw: 0, walkPhase: 0, era: "modern", role: "farmer" },
    ], flat(0));
    const a = new THREE.Color(), b = new THREE.Color();
    r.mesh.getColorAt(0, a);
    r.mesh.getColorAt(1, b);
    expect(a.equals(b)).toBe(false);
    const ref = getHumanTunicColor("stone", "farmer");
    expect(a.r).toBeCloseTo(ref.r, 5);
    expect(a.g).toBeCloseTo(ref.g, 5);
    expect(a.b).toBeCloseTo(ref.b, 5);
    r.dispose();
  });

  it("works with the GL-free fallback figure (tint mask present)", () => {
    const g = createFallbackHumanGeometry();
    expect(g.getAttribute(HUMAN_TINT_ATTRIBUTE)).toBeDefined();
    const r = new HumanRenderer();
    r.update(crowd(10, "modern"), flat(1));
    expect(r.activeCount).toBe(10);
    r.dispose();
    r.dispose();
    g.dispose();
  });
});

describe("Mennesker 2.0 — aPartId rig + aAnim activities", () => {
  it("writes aPartId 0..8 on every vertex, with limbs hanging from their pivots", async () => {
    const A = await loadAssets();
    const m = A.buildHumanModel();
    const g = m.geometry;
    const part = g.getAttribute(HUMAN_PART_ATTRIBUTE);
    const pos = g.getAttribute("position");
    expect(part).toBeDefined();
    expect(part.itemSize).toBe(1);
    expect(part.count).toBe(pos.count);
    const seen = new Set<number>();
    const maxY = new Map<number, number>(), minY = new Map<number, number>();
    for (let i = 0; i < part.count; i++) {
      const id = part.getX(i);
      expect([0, 1, 2, 3, 4, 5, 6, 7, 8]).toContain(id);
      seen.add(id);
      maxY.set(id, Math.max(maxY.get(id) ?? -1e9, pos.getY(i)));
      minY.set(id, Math.min(minY.get(id) ?? 1e9, pos.getY(i)));
    }
    expect([...seen].sort()).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8]);
    expect(HUMAN_PART_IDS).toEqual({ body: 0, head: 1, legL: 2, legR: 3, armL: 4, armR: 5, headwear: 6, pack: 7, tool: 8 });
    for (const leg of [HUMAN_PART_IDS.legL, HUMAN_PART_IDS.legR]) {
      expect(minY.get(leg)!).toBeCloseTo(0, 4);
      expect(maxY.get(leg)!).toBeCloseTo(HUMAN_HIP_Y, 2);
    }
    for (const arm of [HUMAN_PART_IDS.armL, HUMAN_PART_IDS.armR]) {
      expect(Math.abs(maxY.get(arm)! - HUMAN_SHOULDER_Y)).toBeLessThan(0.05);
    }
    expect(minY.get(HUMAN_PART_IDS.head)!).toBeGreaterThan(HUMAN_NECK_Y - 0.1);
    expect(minY.get(HUMAN_PART_IDS.headwear)!).toBeGreaterThan(1.4);
    expect(maxY.get(HUMAN_PART_IDS.headwear)!).toBeCloseTo(1.75, 3);
    // Parts report their ids; tunic = body, backpack = pack, axe = tool.
    const ids = Object.fromEntries(m.parts.map((p) => [p.name, p.partId]));
    expect(ids).toMatchObject({ legL: 2, legR: 3, tunic: 0, armL: 4, armR: 5, head: 1, headwear: 6, backpack: 7, toolHaft: 8, toolBlade: 8 });
    expect(m.triangleCount).toBeLessThanOrEqual(380);
    // Backpack sits on the back (-Z) and is untinted; the axe is in the right hand (+X) in front of the body.
    const bp = m.parts.find((p) => p.name === "backpack")!;
    expect(bp.tinted).toBe(false);
    const srcPos = (g.userData["partsSource"] as { positions: Float32Array }).positions;
    const cz = (p: { firstTriangle: number; triangleCount: number }, axis: number): number => {
      let sum = 0;
      for (let v = p.firstTriangle * 3; v < (p.firstTriangle + p.triangleCount) * 3; v++) sum += srcPos[v * 3 + axis]!;
      return sum / (p.triangleCount * 3);
    };
    expect(cz(bp, 2)).toBeLessThan(-0.2);
    expect(cz(m.parts.find((p) => p.name === "toolHaft")!, 0)).toBeGreaterThan(0.3);
    expect(cz(m.parts.find((p) => p.name === "toolBlade")!, 2)).toBeGreaterThan(0.05);
    const fb = createFallbackHumanGeometry();
    expect(fb.getAttribute(HUMAN_PART_ATTRIBUTE).count).toBe(fb.getAttribute("position").count);
    fb.dispose();
    g.dispose();
    m.material.dispose();
  });

  it("scales the rig with the model height", async () => {
    const A = await loadAssets();
    const half = A.buildHumanModel({ height: 0.875 });
    expect((half.material as HumanMaterial).rigScale.value).toBeCloseTo(0.5, 6);
    half.geometry.dispose();
    half.material.dispose();
  });

  it("has an InstancedBufferAttribute aAnim (4 floats per human) updated without reallocation", async () => {
    const A = await loadAssets();
    const r = A.createHumanRenderer();
    const attr = r.mesh.geometry.getAttribute(HUMAN_ANIM_ATTRIBUTE) as THREE.InstancedBufferAttribute;
    expect(attr).toBe(r.animAttribute);
    expect(attr.isInstancedBufferAttribute).toBe(true);
    expect(attr.itemSize).toBe(4);
    expect(attr.array.length).toBe(256 * 4);
    const arr = attr.array;
    const v0 = attr.version;
    r.update(crowd(40), flat(0));
    expect(attr.array).toBe(arr);
    expect(attr.version).toBeGreaterThan(v0);
    for (let i = 0; i < 40 * 4; i++) expect(Number.isFinite(arr[i]!)).toBe(true);
    expect(r.drawCallCount).toBe(1);
    r.dispose();
  });

  it("maps every activity onto (walkPhase, walkAmp, workAmp, carryAmp)", () => {
    expect(HUMAN_ACTIVITIES).toEqual(["idle", "walking", "working", "carrying", "resting"]);
    const out = new Float32Array(4);
    const base: HumanRenderState = { x: 0, z: 0, yaw: 0, walkPhase: 1.2 };
    resolveHumanAnim({ ...base, activity: "walking" }, 0, 0, out);
    expect([out[0], out[1], out[2], out[3]]).toEqual([Math.fround(1.2), 1, 0, 0]);
    resolveHumanAnim({ ...base, activity: "working" }, 2, 0, out);
    expect(out[2]).toBe(1);
    expect(out[1]).toBe(0);
    resolveHumanAnim({ ...base, activity: "carrying" }, 0, 0, out);
    expect(out[3]).toBe(1);
    expect(out[1]).toBeGreaterThan(0.5);
    resolveHumanAnim({ ...base, walkPhase: 0, activity: "carrying" }, 0, 0, out);
    expect(out[1]).toBe(0);
    resolveHumanAnim({ ...base, activity: "resting" }, 0, 0, out);
    expect(out[1]).toBeLessThan(0.05);
    expect(out[3]).toBeGreaterThan(0);
    expect(out[3]).toBeLessThan(0.5);
    resolveHumanAnim({ ...base, activity: "idle" }, 0, 0, out);
    expect(out[1]).toBeGreaterThan(0);
    expect(out[1]).toBeLessThan(0.1);
    expect(out[2]! + out[3]!).toBe(0);
    // Backwards compatible: no activity => walking when walkPhase !== 0, idle breathing otherwise.
    resolveHumanAnim(base, 0, 0, out);
    expect(out[1]).toBe(1);
    resolveHumanAnim({ ...base, walkPhase: 0 }, 0, 0, out);
    expect(out[1]).toBeGreaterThan(0);
    expect(out[1]).toBeLessThan(0.1);
    // Stationary activities animate over time (renderer clock).
    resolveHumanAnim({ ...base, activity: "working" }, 0, 0, out);
    const p0 = out[0];
    resolveHumanAnim({ ...base, activity: "working" }, 0.5, 0, out);
    expect(out[0]).not.toBe(p0);

    const r = new HumanRenderer({ maxHumans: 8 });
    const acts = HUMAN_ACTIVITIES.map((activity, i) => ({ x: i, z: 0, yaw: 0, walkPhase: 0.5, activity, variant: i }));
    r.update(acts, flat(0), 0.016);
    const a = r.animAttribute.array as Float32Array;
    expect(a[2 * 4 + 2]).toBe(1); // working
    expect(a[3 * 4 + 3]).toBe(1); // carrying
    expect(r.activeCount).toBe(5);
    r.dispose();
  });

  it("uses rich, warm (not pale grey) stone-age colours and lively variants", () => {
    for (const c of HUMAN_TUNIC_PALETTES.stone) {
      const mx = Math.max(...c), mn = Math.min(...c);
      expect(mx - mn).toBeGreaterThan(0.12); // saturated, not pale grey/white
      expect(c[0]).toBeGreaterThan(c[2]); // warm: red over blue
      expect(lum(c[0], c[1], c[2])).toBeLessThan(0.6); // not near-white
      expect(lum(c[0], c[1], c[2])).toBeGreaterThan(0.03);
    }
    for (const era of ["stone", "medieval", "modern"] as const) expect(HUMAN_TUNIC_PALETTES[era].length).toBeGreaterThanOrEqual(8);
    const set = new Set<string>();
    for (let v = 0; v < 12; v++) set.add(getHumanTunicColor("medieval", "villager", new THREE.Color(), v).getHexString());
    expect(set.size).toBeGreaterThanOrEqual(6);
    // variant omitted keeps the old deterministic role colour.
    expect(getHumanTunicColor("stone", "farmer").getHex()).toBe(getHumanTunicColor("stone", "farmer", new THREE.Color()).getHex());
  });
});

describe("Livs-DNA — unique Nuggets in one draw call", () => {
  const dnaKey = (d: ResolvedHumanDna): string =>
    [d.height, d.width, d.headScale, ...d.skin, ...d.hair, ...d.hat, d.tunicShade, d.tunicHue, d.gearTone].map((v) => v.toFixed(4)).join("|");
  const eras = ["stone", "medieval", "modern"] as const;

  it("keeps type MeshStandardMaterial (r187 rule) and a unique program cache key", () => {
    const a = new HumanMaterial();
    const b = new HumanMaterial({ roughness: 0.5 });
    expect(a.type).toBe("MeshStandardMaterial");
    expect(Object.getPrototypeOf(a)).toBe(HumanMaterial.prototype);
    expect(a).toBeInstanceOf(THREE.MeshStandardMaterial);
    expect(a.name).toBe("AstroHumanMaterial");
    const key = a.customProgramCacheKey();
    expect(key).toBe(b.customProgramCacheKey()); // stable across instances (one shared program)
    expect(key).toMatch(/^astro-human-v3/);
    expect(key).not.toBe("astro-human-v2");
    expect(key).not.toBe(new THREE.MeshStandardMaterial().customProgramCacheKey());
    expect(a.vertexColors).toBe(true);
    a.dispose();
    b.dispose();
  });

  it("declares the DNA attributes in the vertex shader and paints skin / hair / hat by colour role", () => {
    const shader = { vertexShader: THREE.ShaderLib.standard.vertexShader, fragmentShader: THREE.ShaderLib.standard.fragmentShader };
    patchHumanShader(shader);
    const vs = shader.vertexShader;
    for (const decl of ["attribute float aDnaRole;", "attribute vec4 aDnaSkin;", "attribute vec4 aDnaHair;", "attribute vec4 aDnaHat;"]) {
      expect(vs).toContain(decl);
    }
    expect(vs).toContain("vColor.rgb *= astroHumanPaint( color );");
    expect(HUMAN_VERTEX_PARS).toContain("aDnaHat.w < 1.5"); // GL default marker 1 => authored vertex colours
    expect(HUMAN_DNA_MARKER).toBeGreaterThan(1.5);
    // head scaling + neck pivot + belly breath + tool/pack pivots are in the begin_vertex patch
    expect(vs).toContain("transformed = astroNeck + ( transformed - astroNeck ) * aDnaSkin.w;");
    expect(vs).toContain("astroPivotY = " + String(HUMAN_SHOULDER_Y) + " * astroRigS;");
    expect(vs).toContain("astroPivotY = " + String(HUMAN_NECK_Y) + " * astroRigS;");
    // every GLSL snippet stays WebGL2-clean: no leftover template markers
    expect(vs).not.toContain("undefined");
    expect(vs).not.toContain("NaN");
  });

  it("encodes colour roles on the Nugget vertices (skin head, hair rim + hat dome, gear pack/tool)", async () => {
    const A = await loadAssets();
    expect(encodeHumanRole(3, 1)).toBeCloseTo(3 + HUMAN_ROLE_SHADE_SCALE, 6);
    expect(encodeHumanRole(1, -2)).toBe(1);
    const m = A.buildHumanModel();
    const g = m.geometry;
    const role = g.getAttribute(HUMAN_ROLE_ATTRIBUTE);
    const part = g.getAttribute(HUMAN_PART_ATTRIBUTE);
    const byPart = new Map<number, Set<number>>();
    for (let i = 0; i < role.count; i++) {
      const v = role.getX(i);
      const r = Math.floor(v + 0.001);
      expect(r).toBeGreaterThanOrEqual(0);
      expect(r).toBeLessThanOrEqual(4);
      expect(v - r).toBeLessThanOrEqual(HUMAN_ROLE_SHADE_SCALE + 1e-6);
      const id = part.getX(i);
      if (!byPart.has(id)) byPart.set(id, new Set());
      byPart.get(id)!.add(r);
    }
    expect([...byPart.get(HUMAN_PART_IDS.head)!]).toEqual([HUMAN_COLOR_ROLES.skin]);
    expect([...byPart.get(HUMAN_PART_IDS.headwear)!].sort()).toEqual([HUMAN_COLOR_ROLES.hair, HUMAN_COLOR_ROLES.hat]);
    expect([...byPart.get(HUMAN_PART_IDS.pack)!]).toEqual([HUMAN_COLOR_ROLES.gear]);
    expect(byPart.get(HUMAN_PART_IDS.body)!.has(HUMAN_COLOR_ROLES.fixed)).toBe(true);
    expect(byPart.get(HUMAN_PART_IDS.armL)!.has(HUMAN_COLOR_ROLES.skin)).toBe(true); // hands share the DNA skin tone
    g.dispose();
    m.material.dispose();
  });

  it("resolves deterministic, unique DNA per variant with height/width in 0.86..1.14", () => {
    expect([HUMAN_DNA_SCALE_MIN, HUMAN_DNA_SCALE_MAX]).toEqual([0.86, 1.14]);
    for (const era of eras) {
      const keys = new Set<string>();
      let minH = 9, maxH = 0, minW = 9, maxW = 0, minSkin = 9, maxSkin = 0, tallSlim = 0, shortRound = 0, bare = 0;
      const hats = new Set<string>(), hairs = new Set<string>(), skins = new Set<string>();
      for (let v = 0; v < 64; v++) {
        const a = resolveHumanDna({ variant: v, era });
        const again = resolveHumanDna({ variant: v, era }, createResolvedHumanDna());
        expect(dnaKey(a)).toBe(dnaKey(again)); // deterministic
        keys.add(dnaKey(a));
        expect(a.height).toBeGreaterThanOrEqual(0.86);
        expect(a.height).toBeLessThanOrEqual(1.14);
        expect(a.width).toBeGreaterThanOrEqual(0.86);
        expect(a.width).toBeLessThanOrEqual(1.14);
        minH = Math.min(minH, a.height); maxH = Math.max(maxH, a.height);
        minW = Math.min(minW, a.width); maxW = Math.max(maxW, a.width);
        minSkin = Math.min(minSkin, a.skinTone); maxSkin = Math.max(maxSkin, a.skinTone);
        if (a.height > 1.06 && a.width < 0.94) tallSlim++;
        if (a.height < 0.94 && a.width > 1.06) shortRound++;
        if (a.bareHeaded) bare++;
        for (const c of [...a.skin, ...a.hair, ...a.hat]) {
          expect(Number.isFinite(c)).toBe(true);
          expect(c).toBeGreaterThanOrEqual(0);
          expect(c).toBeLessThanOrEqual(1);
        }
        expect(lum(a.skin[0], a.skin[1], a.skin[2])).toBeGreaterThan(0.02);
        expect(lum(a.hair[0], a.hair[1], a.hair[2])).toBeGreaterThan(0.004);
        hats.add(a.hat.map((x) => x.toFixed(3)).join());
        hairs.add(a.hair.map((x) => x.toFixed(3)).join());
        skins.add(a.skin.map((x) => x.toFixed(3)).join());
      }
      expect(keys.size).toBe(64); // no two Nuggets alike
      expect(maxH - minH).toBeGreaterThan(0.2);
      expect(maxW - minW).toBeGreaterThan(0.2);
      expect(maxSkin - minSkin).toBeGreaterThan(0.7);
      expect(tallSlim).toBeGreaterThan(0); // height and width are independent
      expect(shortRound).toBeGreaterThan(0);
      expect(bare).toBeGreaterThan(2);
      expect(bare).toBeLessThan(64);
      expect(skins.size).toBeGreaterThanOrEqual(56);
      expect(hairs.size).toBeGreaterThanOrEqual(60);
      expect(hats.size).toBeGreaterThan(8);
    }
  });

  it("makes skin tones continuous: light -> dark with a warm (r >= g >= b) hue", () => {
    const light = resolveHumanDna({ dna: { skinTone: 0 } });
    const mid = resolveHumanDna({ dna: { skinTone: 0.5 } });
    const dark = resolveHumanDna({ dna: { skinTone: 1 } });
    const L = (d: ResolvedHumanDna): number => lum(d.skin[0], d.skin[1], d.skin[2]);
    expect(L(light)).toBeGreaterThan(L(mid));
    expect(L(mid)).toBeGreaterThan(L(dark));
    let prev = Infinity;
    for (let i = 0; i <= 20; i++) {
      const d = resolveHumanDna({ dna: { skinTone: i / 20 } });
      expect(d.skin[0]).toBeGreaterThanOrEqual(d.skin[1]);
      expect(d.skin[1]).toBeGreaterThanOrEqual(d.skin[2]);
      expect(L(d)).toBeLessThan(prev); // strictly continuous / monotonic
      expect(prev - L(d) < 0.12 || prev === Infinity).toBe(true); // no jumps
      prev = L(d);
    }
  });

  it("is neutral without variant/dna (legacy look) and honours explicit dna overrides + clamping", () => {
    const n = resolveHumanDna({});
    expect(n.seeded).toBe(false);
    expect([n.height, n.width, n.headScale, n.tunicShade, n.tunicHue, n.phase]).toEqual([1, 1, 1, 1, 0, 0]);
    expect(n.bareHeaded).toBe(true);
    const ex: HumanDna = { height: 2, width: 0.1, headScale: 5, skinTone: 7, hairColor: 0xff0000, hatColor: 0x0000ff, tunicShade: 9, tunicHue: -9, gearTone: 3, phase: 1.25 };
    const d = resolveHumanDna({ variant: 3, dna: ex, era: "medieval" });
    expect([d.height, d.width, d.headScale, d.skinTone, d.tunicShade, d.tunicHue, d.gearTone, d.phase]).toEqual([1.14, 0.86, 1.1, 1, 1.2, -0.08, 1, 1.25]);
    expect(d.hair[0]).toBeCloseTo(1, 5);
    expect(d.hair[1]).toBeCloseTo(0, 5);
    expect(d.hat[2]).toBeCloseTo(1, 5);
    expect(d.bareHeaded).toBe(false); // an explicit hat colour means a hat
    expect(resolveHumanDna({ variant: 3, dna: { hatColor: 0x00ff00, bareHeaded: true } }).hat[1]).toBeCloseTo(resolveHumanDna({ variant: 3, dna: { hatColor: 0x00ff00, bareHeaded: true } }).hair[1], 6);
    // numeric dna (game-astro HumanRenderData.dna, 0..1) is an extra seed mixed with the variant
    const x = resolveHumanDna({ variant: 2, dna: 0.123 });
    const y = resolveHumanDna({ variant: 2, dna: 0.876 });
    const z = resolveHumanDna({ variant: 2 });
    expect(dnaKey(x)).not.toBe(dnaKey(y));
    expect(dnaKey(x)).not.toBe(dnaKey(z));
    expect(dnaKey(resolveHumanDna({ variant: 2, dna: 0.123 }))).toBe(dnaKey(x));
    // non-finite input never produces NaN
    const bad = resolveHumanDna({ variant: Number.NaN, dna: { height: Number.NaN } });
    for (const v of [bad.height, bad.width, bad.headScale, ...bad.skin, ...bad.hair, ...bad.hat]) expect(Number.isFinite(v)).toBe(true);
    expect(humanHash01(5, 1)).toBeGreaterThanOrEqual(0);
    expect(humanHash01(5, 1)).toBeLessThan(1);
    expect(humanHash01(5, 1)).not.toBe(humanHash01(5, 2));
    expect(resolveHumanEra("stone_age")).toBe("stone");
  });

  it("uploads DNA per instance: scale 0.86..1.14, skin/hair/hat attributes, unique looks, 1 draw call", () => {
    const r = new HumanRenderer({ maxHumans: 64 });
    const states: HumanRenderState[] = Array.from({ length: 64 }, (_, i) => ({
      x: i, z: 0, yaw: 0, walkPhase: 0, role: "villager", era: "medieval", variant: i,
    }));
    r.update(states, flat(0));
    expect(r.mesh.isInstancedMesh).toBe(true);
    expect(r.drawCallCount).toBe(1);
    const geo = r.mesh.geometry;
    for (const name of [HUMAN_DNA_SKIN_ATTRIBUTE, HUMAN_DNA_HAIR_ATTRIBUTE, HUMAN_DNA_HAT_ATTRIBUTE]) {
      const a = geo.getAttribute(name) as THREE.InstancedBufferAttribute;
      expect(a.isInstancedBufferAttribute).toBe(true);
      expect(a.itemSize).toBe(4);
      expect(a.array.length).toBe(64 * 4);
      expect(a.version).toBeGreaterThan(0);
    }
    expect(r.dnaSkinAttribute).toBe(geo.getAttribute("aDnaSkin"));
    const skin = r.dnaSkinAttribute.array as Float32Array, hair = r.dnaHairAttribute.array as Float32Array, hat = r.dnaHatAttribute.array as Float32Array;
    const m = new THREE.Matrix4(), p = new THREE.Vector3(), q = new THREE.Quaternion(), sc = new THREE.Vector3();
    const looks = new Set<string>(), tunics = new Set<string>();
    const col = new THREE.Color();
    for (let i = 0; i < 64; i++) {
      r.mesh.getMatrixAt(i, m);
      m.decompose(p, q, sc);
      expect(sc.y).toBeGreaterThanOrEqual(0.86 - 1e-5);
      expect(sc.y).toBeLessThanOrEqual(1.14 + 1e-5);
      expect(sc.x).toBeGreaterThanOrEqual(0.86 - 1e-5);
      expect(sc.x).toBeLessThanOrEqual(1.14 + 1e-5);
      expect(sc.z).toBeCloseTo(sc.x, 5);
      const ref = resolveHumanDna(states[i]!);
      expect(sc.y).toBeCloseTo(ref.height, 5);
      expect(sc.x).toBeCloseTo(ref.width, 5);
      expect(skin[i * 4]).toBeCloseTo(ref.skin[0], 5);
      expect(skin[i * 4 + 3]).toBeCloseTo(ref.headScale, 5);
      expect(hair[i * 4 + 1]).toBeCloseTo(ref.hair[1], 5);
      expect(hair[i * 4 + 3]).toBeCloseTo(ref.gearTone, 5);
      expect(hat[i * 4 + 2]).toBeCloseTo(ref.hat[2], 5);
      expect(hat[i * 4 + 3]).toBe(HUMAN_DNA_MARKER);
      r.mesh.getColorAt(i, col);
      tunics.add(col.getHexString());
      looks.add([sc.x, sc.y, skin[i * 4], hair[i * 4], hat[i * 4], col.getHexString()].map((v) => (typeof v === "number" ? v.toFixed(3) : v)).join("|"));
      expect(p.y).toBeCloseTo(0, 5); // feet stay on the ground whatever the height scale
    }
    expect(looks.size).toBe(64);
    expect(tunics.size).toBeGreaterThanOrEqual(40);
    // draw calls stay 1 when the crowd grows / DNA is re-uploaded
    r.update(states.slice(0, 10), flat(0));
    expect(r.drawCallCount).toBe(1);
    r.dispose();
  });

  it("gives warm, era-specific tunics with subtle individual hue/brightness nuance", () => {
    for (const era of eras) {
      const base = getHumanTunicColor(era, "farmer");
      const set = new Set<string>();
      for (let v = 0; v < 64; v++) {
        const d = resolveHumanDna({ variant: v, era });
        const c = applyHumanTunicDna(getHumanTunicColor(era, "farmer", new THREE.Color(), v), d);
        expect(lum(c.r, c.g, c.b)).toBeGreaterThan(0.02);
        expect(Math.max(c.r, c.g, c.b)).toBeLessThanOrEqual(1);
        set.add(c.getHexString());
      }
      expect(set.size).toBeGreaterThanOrEqual(30);
      expect(base.getHex()).toBe(getHumanTunicColor(era, "farmer").getHex());
    }
    // neutral DNA leaves the legacy role colour untouched; hue shift changes it
    const c = getHumanTunicColor("stone", "guard");
    const same = applyHumanTunicDna(c.clone(), { tunicShade: 1, tunicHue: 0 });
    expect(same.getHex()).toBe(c.getHex());
    const shifted = applyHumanTunicDna(c.clone(), { tunicShade: 1.1, tunicHue: 0.04 });
    expect(shifted.getHex()).not.toBe(c.getHex());
    // eras differ for the same role + variant
    const e = new Set(eras.map((era) => getHumanTunicColor(era, "builder", new THREE.Color(), 4).getHexString()));
    expect(e.size).toBe(3);
  });

  it("desynchronises animation with a per-person DNA phase and stays backwards compatible", () => {
    const r = new HumanRenderer({ maxHumans: 8 });
    const legacy: HumanRenderState[] = [{ x: 0, z: 0, yaw: 0, walkPhase: 1, role: "farmer", era: "stone" }];
    r.update(legacy, flat(0));
    const anim = r.animAttribute.array as Float32Array;
    expect(anim[0]).toBeCloseTo(1, 5); // no variant/dna => no phase offset
    expect(anim[1]).toBe(1);
    const m = new THREE.Matrix4(), p = new THREE.Vector3(), q = new THREE.Quaternion(), sc = new THREE.Vector3();
    r.mesh.getMatrixAt(0, m);
    m.decompose(p, q, sc);
    expect([sc.x, sc.y, sc.z].map((v) => +v.toFixed(5))).toEqual([1, 1, 1]);
    const skin = r.dnaSkinAttribute.array as Float32Array;
    expect(skin[3]).toBe(1); // headScale neutral
    expect((r.dnaHatAttribute.array as Float32Array)[3]).toBe(HUMAN_DNA_MARKER);

    const same: HumanRenderState[] = [0, 1, 2, 3].map((variant) => ({ x: variant, z: 0, yaw: 0, walkPhase: 1, activity: "walking", variant }));
    r.update(same, flat(0));
    const phases = new Set([0, 1, 2, 3].map((i) => anim[i * 4]!.toFixed(4)));
    expect(phases.size).toBe(4);
    for (let i = 0; i < 4; i++) expect(Math.abs(anim[i * 4]! - 1)).toBeLessThanOrEqual(0.7 + 1e-5);
    // explicit dna object + numeric dna are accepted on the render state
    r.update([
      { x: 0, z: 0, yaw: 0, walkPhase: 0, dna: { height: 1.1, width: 0.9, skinTone: 0.9 } },
      { x: 1, z: 0, yaw: 0, walkPhase: 0, dna: 0.37, variant: 5 },
    ], flat(0));
    r.mesh.getMatrixAt(0, m);
    m.decompose(p, q, sc);
    expect(sc.y).toBeCloseTo(1.1, 5);
    expect(sc.x).toBeCloseTo(0.9, 5);
    expect(r.drawCallCount).toBe(1);
    r.dispose();
  });

  it("GL-free fallback figure also carries aDnaRole so the DNA shader never reads a missing attribute", () => {
    const g = createFallbackHumanGeometry();
    const role = g.getAttribute(HUMAN_ROLE_ATTRIBUTE);
    expect(role.count).toBe(g.getAttribute("position").count);
    let skin = 0;
    for (let i = 0; i < role.count; i++) if (Math.floor(role.getX(i) + 0.001) === HUMAN_COLOR_ROLES.skin) skin++;
    expect(skin).toBeGreaterThan(0);
    const r = new HumanRenderer({ maxHumans: 4 });
    r.update([{ x: 0, z: 0, yaw: 0, walkPhase: 0, variant: 1 }], flat(0));
    expect(r.mesh.geometry.getAttribute(HUMAN_ROLE_ATTRIBUTE)).toBeDefined();
    r.dispose();
    g.dispose();
  });
});

describe("GodPowerVfxRenderer", () => {
  const ground = (x: number, z: number): number => 1 + 0.1 * x - 0.05 * z;

  it("uses at most 3 draw calls and nothing when idle", () => {
    const v = new GodPowerVfxRenderer({ heightAt: ground });
    expect(GOD_POWER_VFX_MAX_DRAW_CALLS).toBeLessThanOrEqual(4);
    expect(v.group.children.length).toBe(3);
    expect(v.drawCallCount).toBe(0);
    for (const k of GOD_POWER_VFX_KINDS) v.trigger(k, 2, 3, 6);
    v.setReticle(0, 0, 3, true);
    v.update(0.3);
    expect(v.drawCallCount).toBe(3);
    expect(v.drawCallCount).toBeLessThanOrEqual(GOD_POWER_VFX_MAX_DRAW_CALLS);
    v.dispose();
  });

  it("triggers all 5 kinds, animates them and expires back to 0", () => {
    const v = new GodPowerVfxRenderer({ maxRings: 32, maxRaindrops: 200 });
    expect(GOD_POWER_VFX_KINDS).toEqual(["bless", "spawn_humans", "rain", "raise_land", "lower_land"]);
    for (const k of GOD_POWER_VFX_KINDS) {
      v.trigger(k, 5, -5, 4);
      expect(v.activeEffectCount).toBe(1);
      v.update(0.25, ground);
      if (k === "rain") expect(v.raindropCount).toBeGreaterThan(0);
      else expect(v.ringCount).toBeGreaterThan(0);
      const m = new THREE.Matrix4();
      const mesh = v.group.children[k === "rain" ? 1 : 0] as THREE.InstancedMesh;
      mesh.getMatrixAt(0, m);
      for (const e of m.elements) expect(Number.isFinite(e)).toBe(true);
      for (let i = 0; i < 90; i++) v.update(0.1, ground);
      expect(v.activeEffectCount).toBe(0);
      expect(v.ringCount).toBe(0);
      expect(v.raindropCount).toBe(0);
      expect(v.drawCallCount).toBe(0);
    }
    v.dispose();
  });

  it("rain falls toward the ground and rings expand (bless) / contract (lower_land)", () => {
    const v = new GodPowerVfxRenderer({ heightAt: ground });
    v.trigger("rain", 0, 0, 5);
    v.update(0.05);
    const drops = v.group.children[1] as THREE.InstancedMesh;
    const m = new THREE.Matrix4(), p = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3();
    drops.getMatrixAt(0, m);
    m.decompose(p, q, s);
    const y0 = p.y;
    expect(Math.hypot(p.x, p.z)).toBeLessThanOrEqual(5.001);
    v.update(0.05);
    drops.getMatrixAt(0, m);
    m.decompose(p, q, s);
    expect(p.y).toBeLessThan(y0);
    v.clear();
    expect(v.activeEffectCount).toBe(0);
    expect(v.drawCallCount).toBe(0);

    const rings = v.group.children[0] as THREE.InstancedMesh;
    const scaleAt = (kind: "bless" | "lower_land", t: number): number => {
      v.clear();
      v.trigger(kind, 0, 0, 10);
      v.update(t);
      rings.getMatrixAt(0, m);
      m.decompose(p, q, s);
      return s.x;
    };
    expect(scaleAt("bless", 0.6)).toBeGreaterThan(scaleAt("bless", 0.2));
    expect(scaleAt("lower_land", 0.6)).toBeLessThan(scaleAt("lower_land", 0.2));
    v.dispose();
  });

  it("recycles the oldest effect when the pool is full", () => {
    const v = new GodPowerVfxRenderer();
    for (let i = 0; i < 40; i++) v.trigger(i % 2 ? "rain" : "bless", i, 0);
    expect(v.activeEffectCount).toBeLessThanOrEqual(16);
    v.update(0.1);
    expect(v.raindropCount).toBeLessThanOrEqual(v.maxRaindrops);
    expect(v.ringCount).toBeLessThanOrEqual(v.maxRings);
    v.dispose();
  });

  it("setReticle updates visibility, position, radius and colour", () => {
    const v = new GodPowerVfxRenderer({ heightAt: ground });
    const ret = v.reticleMesh as THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
    v.setReticle(10, 4, 2.5, true, 0x44ccff);
    expect(ret.visible).toBe(true);
    expect(ret.position.x).toBe(10);
    expect(ret.position.z).toBe(4);
    expect(ret.position.y).toBeCloseTo(ground(10, 4) + 0.15, 6);
    expect(ret.scale.x).toBeCloseTo(2.5, 6);
    expect(ret.material.color.getHex()).toBe(0x44ccff);
    expect(v.drawCallCount).toBe(1);
    v.setReticle(0, 0, 1, true, new THREE.Color(1, 0, 0));
    expect(ret.material.color.r).toBe(1);
    v.setReticle(0, 0, 1, false);
    expect(ret.visible).toBe(false);
    expect(v.drawCallCount).toBe(0);
    v.clear();
    v.dispose();
    v.dispose();
    expect(v.group.children.length).toBe(0);
    expect(() => v.update(0.1)).not.toThrow();
    expect(() => v.trigger("bless", 0, 0)).not.toThrow();
  });
});
