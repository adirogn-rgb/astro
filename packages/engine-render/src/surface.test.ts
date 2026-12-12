import { describe, expect, it } from "vitest";
import * as THREE from "three";
import { generateWorld } from "@astro/engine-world";
import { buildChunkGeometryData, chunkIndices, createChunkGeometry, lodIndexCount, lodVertexCount, lodVertexSide, TERRAIN_ATTRIBUTES } from "./terrainMesh.js";
import { WaterSurfaces } from "./water.js";
import { Vegetation } from "./vegetation.js";
import { CameraRig } from "./cameraRig.js";

const world = generateWorld({ seed: 77, erosionDroplets: 5000 });
const t = world.terrain;

describe("chunk terrain geometry", () => {
  it("has 33/17/9 vertices per side plus skirts", () => {
    expect([lodVertexSide(0), lodVertexSide(1), lodVertexSide(2)]).toEqual([33, 17, 9]);
    for (const lod of [0, 1, 2] as const) {
      const d = buildChunkGeometryData(t, 3, 4, lod);
      expect(d.positions.length).toBe(lodVertexCount(lod) * 3);
      const idx = chunkIndices(lod);
      expect(idx.length).toBe(lodIndexCount(lod));
      for (const i of idx) expect(i).toBeLessThan(lodVertexCount(lod));
    }
  });

  it("shares identical edge vertices with neighbouring chunks at every LOD", () => {
    for (const lod of [0, 1, 2] as const) {
      const a = buildChunkGeometryData(t, 2, 2, lod), b = buildChunkGeometryData(t, 3, 2, lod);
      const n = lodVertexSide(lod);
      for (let j = 0; j < n; j++) {
        const va = j * n + n - 1, vb = j * n;
        expect(a.positions[va * 3]).toBe(b.positions[vb * 3]);
        expect(a.positions[va * 3 + 1]).toBe(b.positions[vb * 3 + 1]);
      }
    }
  });

  it("LOD vertices are a subset of LOD 0 (cracks only at skirts)", () => {
    const l0 = buildChunkGeometryData(t, 1, 1, 0), l2 = buildChunkGeometryData(t, 1, 1, 2);
    for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) {
      expect(l2.positions[(j * 9 + i) * 3 + 1]).toBe(l0.positions[(j * 4 * 33 + i * 4) * 3 + 1]);
    }
    // Skirt vertices hang below their edge vertex.
    expect(l2.positions[81 * 3 + 1]!).toBeLessThan(l2.positions[1]!);
  });

  it("exposes all terrain attributes and upward normals", () => {
    const g = createChunkGeometry(buildChunkGeometryData(t, 4, 4, 0), 0);
    for (const name of [...Object.values(TERRAIN_ATTRIBUTES), "position", "normal", "color", "aGround", "aSteep", "aLayers"]) {
      expect(g.getAttribute(name)).toBeDefined();
    }
    const nrm = g.getAttribute("normal");
    for (let i = 0; i < 33 * 33; i++) expect(nrm.getY(i)).toBeGreaterThan(0);
    // Front faces point up (CCW seen from above).
    const p = g.getAttribute("position"), idx = g.index!;
    const a = new THREE.Vector3().fromBufferAttribute(p, idx.getX(0));
    const b = new THREE.Vector3().fromBufferAttribute(p, idx.getX(1));
    const c = new THREE.Vector3().fromBufferAttribute(p, idx.getX(2));
    expect(new THREE.Vector3().crossVectors(b.sub(a), c.sub(a)).y).toBeGreaterThan(0);
  });
});

describe("water, vegetation and camera", () => {
  it("builds ocean plane + inland water", () => {
    const w = new WaterSurfaces(t, new THREE.MeshBasicMaterial());
    expect(w.ocean.position.y).toBe(t.data.seaLevel);
    expect(w.triangles).toBeGreaterThanOrEqual(2);
    w.rebuild();
    w.dispose();
  });

  it("scatters instanced trees within the budget (2 meshes)", () => {
    const v = new Vegetation(t, world.seed, new THREE.MeshBasicMaterial(), new THREE.MeshBasicMaterial(), 1500);
    expect(v.count).toBeGreaterThan(100);
    expect(v.count).toBeLessThanOrEqual(1500);
    expect(v.group.children.length).toBe(2);
    v.dispose();
  });

  it("camera rig clamps to terrain, bounds and zoom-dependent pitch", () => {
    const rig = new CameraRig({ bounds: { minX: 0, maxX: 256, minZ: 0, maxZ: 256 }, heightAt: (x, z) => t.sampleHeight(x, z), maxDistance: 300 });
    const cam = new THREE.PerspectiveCamera();
    rig.zoomBy(0.001);
    rig.rotateBy(0, -10);
    rig.panPixels(1e6, 1e6);
    for (let i = 0; i < 200; i++) rig.update(1 / 30, cam);
    expect(rig.state.distance).toBeCloseTo(6, 0);
    expect(rig.state.target.x).toBeGreaterThanOrEqual(0);
    expect(rig.state.target.x).toBeLessThanOrEqual(256);
    expect(cam.position.y).toBeGreaterThanOrEqual(Math.max(0, t.sampleHeight(cam.position.x, cam.position.z)) + 1.49);
    const [minClose] = rig.pitchLimits(6), [minFar] = rig.pitchLimits(300);
    expect(minFar).toBeGreaterThan(minClose);
    expect(rig.state.pitch).toBeGreaterThanOrEqual(minClose - 1e-3);
  });
});
