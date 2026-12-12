import { describe, expect, it } from "vitest";
import * as THREE from "three";
import { generateWorld } from "@astro/engine-world";
import { buildChunkGeometryData, chunkIndices, createChunkGeometry, lodIndexCount, lodVertexCount, lodVertexSide, TERRAIN_ATTRIBUTES } from "./terrainMesh.js";
import { WaterSurfaces } from "./water.js";
import { Vegetation } from "./vegetation.js";
import { CameraRig } from "./cameraRig.js";
import { resolveSettlementFocus } from "./surfaceView.js";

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

// ---------------------------------------------------------------------------
// Phase 2B: settlement integration
// ---------------------------------------------------------------------------
import { OccupancyFlag, RESERVATION_FLAGS } from "@astro/engine-world";
import {
  SettlementRenderer, buildSettlementPlacements, createFallbackBuildings, isSettlementPrepared, mapLotBuildingType,
  nightGlowFromHours, nightGlowFromSunHeight, prepareSettlement, roadGraphToNetworkInput, settlementFocus,
} from "./settlementRenderer.js";
import { treeBlockMask } from "./vegetation.js";

const sWorld = generateWorld({ seed: 77, erosionDroplets: 5000 });
const st = sWorld.terrain;
const heightsBefore = new Float32Array(st.data.heights);
const layout = prepareSettlement(sWorld, "medieval")!;

describe("settlement integration (Fase 2B)", () => {
  it("generates + grades exactly once per terrain", () => {
    expect(layout).not.toBeNull();
    expect(isSettlementPrepared(st)).toBe(true);
    let changed = 0;
    for (let i = 0; i < heightsBefore.length; i++) if (st.data.heights[i] !== heightsBefore[i]) changed++;
    expect(changed).toBeGreaterThan(0);
    expect(st.dirty.size).toBe(0);
    const snap = new Float32Array(st.data.heights);
    expect(prepareSettlement(sWorld, "modern")).toBe(layout);
    expect(st.data.heights).toEqual(snap);
  });

  it("never places trees on or within 1 tile of reserved tiles", () => {
    const w = st.data.width, d = st.data.depth;
    const mask = treeBlockMask(layout.grid, w, d, 1);
    // 3x3 dilation check on a reserved tile.
    const lot = layout.lots[0]!;
    expect(mask[lot.footprint.z * w + lot.footprint.x - 1]).toBe(1);
    const v = new Vegetation(st, sWorld.seed, new THREE.MeshBasicMaterial(), new THREE.MeshBasicMaterial(), 20000, layout.grid);
    expect(v.count).toBeGreaterThan(100);
    const m = new THREE.Matrix4(), p = new THREE.Vector3();
    for (let k = 0; k < v.count; k++) {
      v.trunks.getMatrixAt(k, m);
      p.setFromMatrixPosition(m);
      const tx = Math.floor(p.x / st.data.tileSize), tz = Math.floor(p.z / st.data.tileSize);
      for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
        expect(layout.grid.getMask(tx + dx, tz + dz) & RESERVATION_FLAGS).toBe(OccupancyFlag.NONE);
      }
    }
    v.dispose();
  });

  it("adapts RoadGraphData to RoadNetworkInput (ids, control points, bridges, era override)", () => {
    const net = roadGraphToNetworkInput(layout.roads);
    expect(net.nodes.length).toBe(layout.roads.nodes.length);
    expect(net.edges.length).toBeGreaterThan(0);
    const ids = new Set(net.nodes.map((n) => n.id));
    net.edges.forEach((e, i) => {
      const src = layout.roads.edges[i]!;
      expect(ids.has(e.from) && ids.has(e.to)).toBe(true);
      expect(e.controlPoints!.length).toBe(Math.max(0, src.points.length - 2));
      expect(e.isBridge).toBe(src.isBridge);
      expect(e.era).toBe(src.era);
    });
    for (const e of net.edges.filter((x) => x.isBridge)) {
      expect(net.nodes.find((n) => n.id === e.from)!.kind).toBe("bridgeHead");
    }
    const asphalt = roadGraphToNetworkInput(layout.roads, { eraOverride: "asphalt" });
    expect(asphalt.edges.every((e) => e.era === "asphalt" && e.width! > 0)).toBe(true);
  });

  it("maps lot/dock types to asset building types", () => {
    expect(["house", "longhouse", "granary", "hall", "workshop", "farm", "docks"].map(mapLotBuildingType))
      .toEqual(["house", "house", "house", "hall", "workshop", null, "dockhouse"]);
    const pl = buildSettlementPlacements(layout, st, "stone", 1);
    const nonFarm = layout.lots.filter((l) => l.buildingType !== "farm");
    expect(pl.length).toBe(nonFarm.length + layout.docks.length);
    nonFarm.forEach((lot, i) => {
      const p = pl[i]!;
      expect(p.spec.groundY).toBe(lot.padY);
      expect(p.spec.minCornerY).toBeLessThanOrEqual(lot.padY);
      expect(p.rotationY).toBe(lot.facingAngle);
      expect(p.spec.era).toBe("stone");
      expect(p.spec.detailTier).toBe(1);
      expect(p.spec.footprintWidth * p.spec.footprintDepth).toBe(lot.footprint.width * lot.footprint.depth * st.data.tileSize ** 2);
    });
    expect(pl.slice(nonFarm.length).every((p) => p.spec.buildingType === "dockhouse")).toBe(true);
  });

  it("builds roads + bridges + buildings without GL, restyles on setEra and disposes", () => {
    const r = new SettlementRenderer({ terrain: st, layout, era: "stone", detailTier: 1, buildings: createFallbackBuildings });
    expect(r.roads).not.toBeNull();
    expect(r.buildings).not.toBeNull();
    const eraAttr = (): number => r.roads!.roads.geometry.getAttribute("aRoadEra").getX(0);
    expect(eraAttr()).toBe(0);
    expect(r.drawCallEstimate).toBeLessThan(20);
    r.setEra("modern");
    expect(r.currentEra).toBe("modern");
    expect(eraAttr()).toBe(2);
    expect(r.placements.every((p) => p.spec.era === "modern")).toBe(true);
    r.setNightGlow(0.9);
    const old = r.roads!;
    r.dispose();
    expect(old.disposed).toBe(true);
    expect(r.group.children.length).toBe(0);
  });

  it("night glow is ~0 at noon, rises through dusk and is high at night", () => {
    expect(nightGlowFromHours(12)).toBeLessThan(0.01);
    expect(nightGlowFromHours(0)).toBeGreaterThanOrEqual(0.85);
    expect(nightGlowFromSunHeight(0.1)).toBeGreaterThan(nightGlowFromSunHeight(0.25));
    expect(nightGlowFromSunHeight(-0.02)).toBeGreaterThan(nightGlowFromSunHeight(0.1));
  });

  it("focuses the camera on the village (close-up nearer)", () => {
    const far = settlementFocus(layout, st, false), near = settlementFocus(layout, st, true);
    expect(near.distance).toBeLessThan(far.distance);
    expect(Math.hypot(far.target.x - layout.center.x, far.target.z - layout.center.z)).toBeLessThan(30);
    const rig = new CameraRig({ bounds: { minX: 0, maxX: 256, minZ: 0, maxZ: 256 }, heightAt: (x, z) => st.sampleHeight(x, z), maxDistance: 358 });
    rig.flyTo(far, true);
    expect(rig.state.target.x).toBeCloseTo(far.target.x, 5);
    rig.flyTo(near);
    const cam = new THREE.PerspectiveCamera();
    for (let i = 0; i < 120; i++) rig.update(1 / 30, cam);
    expect(rig.state.distance).toBeCloseTo(near.distance, 0);
  });
  it("gives SurfaceView close-up focus comfortable bird's-eye distance above rooftops", () => {
    const rawNear = settlementFocus(layout, st, true);
    const overview = resolveSettlementFocus(layout, st, false);
    const closeUp = resolveSettlementFocus(layout, st, true);
    expect(closeUp.distance).toBeGreaterThanOrEqual(rawNear.distance * 1.75);
    expect(closeUp.distance).toBeLessThan(overview.distance);
    expect(closeUp.pitch).toBeGreaterThanOrEqual(0.6);
    expect(closeUp.pitch).toBeLessThan(overview.pitch);
  });
});

