import { describe, expect, it } from "vitest";
import * as THREE from "three";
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
  it("is a valid, closed, ~1.75 m low-poly figure with outward normals", async () => {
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
    expect(bb.max.x - bb.min.x).toBeLessThan(0.75);

    const tris = triangles(g);
    expect(tris.length).toBe(m.triangleCount);
    expect(m.triangleCount).toBeGreaterThanOrEqual(120);
    expect(m.triangleCount).toBeLessThanOrEqual(A.HUMAN_TRIANGLE_BUDGET);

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
    expect(m.parts.map((p) => p.name)).toEqual(["legL", "legR", "tunic", "armL", "armR", "head", "hair", "backpack"]);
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
    // Head and hair are never tinted.
    const parts = Object.fromEntries(m.parts.map((p) => [p.name, p.tinted]));
    expect(parts["head"]).toBe(false);
    expect(parts["hair"]).toBe(false);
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
    expect(mat.customProgramCacheKey()).toBe("astro-human-v2");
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
  it("writes aPartId 0..5 on every vertex, with limbs hanging from their pivots", async () => {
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
      expect([0, 1, 2, 3, 4, 5]).toContain(id);
      seen.add(id);
      maxY.set(id, Math.max(maxY.get(id) ?? -1e9, pos.getY(i)));
      minY.set(id, Math.min(minY.get(id) ?? 1e9, pos.getY(i)));
    }
    expect([...seen].sort()).toEqual([0, 1, 2, 3, 4, 5]);
    for (const leg of [HUMAN_PART_IDS.legL, HUMAN_PART_IDS.legR]) {
      expect(minY.get(leg)!).toBeCloseTo(0, 4);
      expect(maxY.get(leg)!).toBeCloseTo(HUMAN_HIP_Y, 2);
    }
    for (const arm of [HUMAN_PART_IDS.armL, HUMAN_PART_IDS.armR]) {
      expect(Math.abs(maxY.get(arm)! - HUMAN_SHOULDER_Y)).toBeLessThan(0.05);
    }
    expect(minY.get(HUMAN_PART_IDS.head)!).toBeGreaterThan(1.3);
    // Parts report their ids; hair + head share id 1, tunic + backpack id 0.
    const ids = Object.fromEntries(m.parts.map((p) => [p.name, p.partId]));
    expect(ids).toMatchObject({ legL: 2, legR: 3, tunic: 0, armL: 4, armR: 5, head: 1, hair: 1, backpack: 0 });
    expect(m.triangleCount).toBeLessThanOrEqual(320);
    // Backpack sits on the back (-Z) and is untinted.
    const bp = m.parts.find((p) => p.name === "backpack")!;
    expect(bp.tinted).toBe(false);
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
