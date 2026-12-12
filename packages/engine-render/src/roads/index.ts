/**
 * Roads & bridges (Milestone 2, Phase 2A). Owner: Astro Tekstur & Materiale.
 * Self-contained input contract (no engine-world import); see types.ts for vertex conventions.
 */
import * as THREE from "three";
import type { HeightSampler, RoadNetworkInput, RoadNetworkMeshOptions, RoadNetworkMeshResult } from "./types.js";
import { buildRoadMesh } from "./roadMesh.js";
import { buildBridgesMesh } from "./bridgeMesh.js";

export type * from "./types.js";
export { ROAD_ERA_INDEX } from "./types.js";
export { ArcPolyline, catmullRomPoint, densePolyline, safeHeight } from "./spline.js";
export type { Vec2 } from "./spline.js";
export {
  buildRoadMesh,
  RoadGeometryBuilder,
  terrainNormal,
  roadDimensions,
  analyzeNetwork,
  edgePath,
  ROAD_DEFAULT_WIDTH,
  ROAD_DEFAULT_SHOULDER,
  ROAD_DEFAULT_SIDEWALK,
} from "./roadMesh.js";
export { buildBridgeMesh, buildBridgesMesh, buildUpLockedFrames, bridgeStyles, StructureBuilder } from "./bridgeMesh.js";
export type { BridgeFrame, PartStyle } from "./bridgeMesh.js";
export {
  RoadMaterial,
  createRoadMaterial,
  patchRoadShader,
  BridgeStructureMaterial,
  createBridgeStructureMaterial,
  patchBridgeStructureShader,
  ROAD_VERTEX_PARS,
  ROAD_VERTEX_MAIN,
  ROAD_FRAGMENT_PARS,
  ROAD_FRAGMENT_COLOR,
  ROAD_FRAGMENT_ROUGHNESS,
  STRUCT_VERTEX_PARS,
  STRUCT_VERTEX_MAIN,
  STRUCT_FRAGMENT_PARS,
  STRUCT_FRAGMENT_COLOR,
  STRUCT_FRAGMENT_HELPERS,
} from "./roadMaterial.js";

/** Ground roads + bridges in one group; bridges start at junction plaza mouths. */
export function buildRoadNetworkMesh(network: RoadNetworkInput, heightAt: HeightSampler, options: RoadNetworkMeshOptions = {}): RoadNetworkMeshResult {
  const roads = buildRoadMesh(network, heightAt, options);
  const bridges = buildBridgesMesh(network, heightAt, {
    ...(options.palette ? { palette: options.palette } : {}),
    ...(options.lift !== undefined ? { lift: options.lift } : {}),
    ...(options.defaultWidth ? { defaultWidth: options.defaultWidth } : {}),
    ...(options.sidewalkWidth !== undefined ? { sidewalkWidth: options.sidewalkWidth } : {}),
    ...(options.bridge ?? {}),
    trims: roads.trims,
  });
  const group = new THREE.Group();
  group.name = "AstroRoadNetwork";
  group.add(roads.mesh, bridges.group);
  let disposed = false;
  return {
    group, roads, bridges,
    get disposed() {
      return disposed;
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      roads.dispose();
      bridges.dispose();
      group.clear();
    },
  };
}
