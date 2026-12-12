/**
 * Road & bridge rendering input contract (self-contained; mirrors engine-world RoadGraph
 * without importing it, so Astro Engine can adapt RoadGraph -> RoadNetworkInput).
 * Owner: Astro Tekstur & Materiale.
 *
 * Vertex conventions of road geometry (ground ribbons, plazas, caps, bridge decks):
 * - 'uv.x'  signed lateral offset from the centre line in metres (|u| <= halfWidth is paved,
 *           larger values are the soft outer shoulder skirt).
 * - 'uv.y'  arc length along the road in metres.
 * - 'aRoadEra'  0 = dirt, 1 = cobble, 2 = asphalt.
 * - 'aRoadFlags' vec4: x = junction mask (0 road .. 0.95 approaching a junction, 1 inside
 *           junction plazas / dead-end caps: centre line hidden, world-space pattern),
 *           y = shoulder fade (0 paved .. 1 outer skirt edge, drives alpha),
 *           z = paved half width in metres, w = sidewalk width in metres (0 = none).
 */
import type * as THREE from "three";
import type { PaletteConfig } from "../types.js";
import type { ProceduralTextureSet } from "../materials/proceduralTextures.js";

export type RoadEra = "dirt" | "cobble" | "asphalt";
export type HeightSampler = (x: number, z: number) => number;
export type RoadNodeKind = "normal" | "junction" | "endpoint" | "bridgeHead";

/** Numeric era id written to 'aRoadEra'. */
export const ROAD_ERA_INDEX: Readonly<Record<RoadEra, number>> = { dirt: 0, cobble: 1, asphalt: 2 };

export interface RoadNodeInput {
  readonly id: string;
  readonly x: number;
  readonly z: number;
  /** Optional fixed height (used by bridge heads); ground roads always drape onto the sampler. */
  readonly y?: number;
  /** Informational; topology (degree) decides plazas and caps. */
  readonly kind?: RoadNodeKind;
}

export interface RoadEdgeInput {
  readonly id: string;
  readonly from: string;
  readonly to: string;
  readonly era: RoadEra;
  /** Total paved width in metres incl. sidewalks. Defaults per era (see ROAD_DEFAULT_WIDTH). */
  readonly width?: number;
  /** Intermediate XZ control points (Catmull-Rom). */
  readonly controlPoints?: readonly { readonly x: number; readonly z: number }[];
  readonly isBridge?: boolean;
  /** Minimum deck clearance above ground/water in metres. */
  readonly bridgeClearance?: number;
  /** Asphalt sidewalks. Default true for asphalt, ignored otherwise. */
  readonly hasSidewalks?: boolean;
}

export interface RoadNetworkInput {
  readonly nodes: readonly RoadNodeInput[];
  readonly edges: readonly RoadEdgeInput[];
}

export interface RoadMeshOptions {
  /** Target sample spacing along roads (m). Default 0.6. */
  readonly step?: number;
  /** Vertical lift of the paved surface above the terrain (m). Default 0.035. */
  readonly lift?: number;
  /** Lift of the outer shoulder skirt edge (m); negative tucks the feathered edge under the terrain. Default -0.03. */
  readonly shoulderLift?: number;
  readonly defaultWidth?: Partial<Record<RoadEra, number>>;
  readonly shoulderWidth?: Partial<Record<RoadEra, number>>;
  /** Sidewalk width for asphalt (m). Default 1.6. */
  readonly sidewalkWidth?: number;
  /** Junction fillet radius (m). Default: derived from arm widths. */
  readonly filletRadius?: number;
  /** Length over which the junction mask ramps up in front of a plaza (m). Default 4. */
  readonly junctionRamp?: number;
  /** Segments of a dead-end half circle. Default 12. */
  readonly capSegments?: number;
  /** Finite-difference distance for terrain normals (m). Default 0.5. */
  readonly normalSampleDistance?: number;
  /** Material to use; otherwise a default road material is created and owned. */
  readonly material?: THREE.Material;
  readonly palette?: PaletteConfig;
}

export interface RoadMeshStats {
  readonly vertexCount: number;
  readonly triangleCount: number;
  readonly ribbonCount: number;
  readonly junctionCount: number;
  readonly deadEndCount: number;
  readonly bridgeEdgesSkipped: number;
  readonly skippedEdges: readonly string[];
}

export interface RoadJunctionInfo {
  readonly nodeId: string;
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly degree: number;
  readonly setbacks: readonly { readonly edgeId: string; readonly setback: number }[];
  /** Max distance from centre to the plaza boundary (m). */
  readonly radius: number;
}

export interface RoadDeadEndInfo {
  readonly nodeId: string;
  readonly edgeId: string;
  readonly x: number;
  readonly z: number;
  readonly radius: number;
}

export interface RoadMeshResult {
  readonly geometry: THREE.BufferGeometry;
  readonly mesh: THREE.Mesh;
  readonly material: THREE.Material;
  readonly ownsMaterial: boolean;
  readonly stats: RoadMeshStats;
  readonly junctions: readonly RoadJunctionInfo[];
  readonly deadEnds: readonly RoadDeadEndInfo[];
  /** Arc-length trims applied at edge ends (used to start bridges at plaza mouths). */
  readonly trims: ReadonlyMap<string, { readonly start: number; readonly end: number }>;
  readonly disposed: boolean;
  dispose(): void;
}

export interface BridgeMeshOptions {
  readonly step?: number;
  readonly lift?: number;
  /** Default clearance above ground/water (m). Default 1.8. */
  readonly clearance?: number;
  /** Water surface height; deck clears max(ground, water). */
  readonly waterLevel?: number;
  /** Deck slab thickness (m). Default 0.4. */
  readonly deckThickness?: number;
  /** Max abutment block height (m); deeper drops get slender piers. Default 0.75. */
  readonly maxAbutmentHeight?: number;
  /** Intermediate pier spacing (m). Default 9. */
  readonly pierSpacing?: number;
  /** Pier embedding below ground (m). Default 0.3. */
  readonly pierEmbed?: number;
  /** Spans at least this long (cobble/asphalt) get extruded arch ribs. Default 16. */
  readonly archRibMinSpan?: number;
  /** Arch rise limits as fractions of span. Default [0.03, 0.22]. */
  readonly archRange?: readonly [number, number];
  readonly defaultWidth?: Partial<Record<RoadEra, number>>;
  readonly sidewalkWidth?: number;
  /** Arc-length trims per edge id (e.g. junction setbacks from buildRoadMesh). */
  readonly trims?: ReadonlyMap<string, { readonly start: number; readonly end: number }>;
  /**
   * Whole road network (set automatically by buildBridgesMesh / buildRoadNetworkMesh). When given,
   * the deck follows the exact ground-ribbon spline and shares end tangents at bridgeheads.
   */
  readonly network?: RoadNetworkInput;
  readonly roadMaterial?: THREE.Material;
  readonly structureMaterial?: THREE.Material;
  readonly palette?: PaletteConfig;
}

export type BridgeVerticalKind = "post" | "pier" | "abutment" | "abutmentPier" | "spandrel";

export interface BridgeVerticalInfo {
  readonly kind: BridgeVerticalKind;
  readonly x: number;
  readonly z: number;
  readonly top: number;
  readonly bottom: number;
  readonly width: number;
  readonly depth: number;
  /** Terrain height under the element. */
  readonly groundY: number;
}

export interface BridgeProfileSample {
  readonly s: number;
  readonly x: number;
  readonly y: number;
  readonly z: number;
}

export interface BridgeMeshResult {
  readonly edgeId: string;
  readonly era: RoadEra;
  readonly group: THREE.Group;
  readonly deckGeometry: THREE.BufferGeometry;
  readonly structureGeometry: THREE.BufferGeometry;
  readonly deckMesh: THREE.Mesh;
  readonly structureMesh: THREE.Mesh;
  readonly instanced: readonly THREE.InstancedMesh[];
  readonly verticals: readonly BridgeVerticalInfo[];
  readonly profile: readonly BridgeProfileSample[];
  readonly length: number;
  readonly archHeight: number;
  readonly deckThickness: number;
  readonly hasArchRib: boolean;
  /** Deck top height at arc length s (m). */
  deckHeightAt(s: number): number;
  readonly disposed: boolean;
  dispose(): void;
}

export interface BridgesMeshResult {
  readonly group: THREE.Group;
  readonly bridges: readonly BridgeMeshResult[];
  readonly skippedEdges: readonly string[];
  readonly disposed: boolean;
  dispose(): void;
}

export interface RoadNetworkMeshOptions extends RoadMeshOptions {
  readonly bridge?: Omit<BridgeMeshOptions, "trims">;
}

export interface RoadNetworkMeshResult {
  readonly group: THREE.Group;
  readonly roads: RoadMeshResult;
  readonly bridges: BridgesMeshResult;
  readonly disposed: boolean;
  dispose(): void;
}

export interface RoadMaterialOptions {
  readonly textures?: ProceduralTextureSet;
  /** Default true (soft shoulder alpha fade). */
  readonly transparent?: boolean;
  readonly polygonOffset?: boolean;
  readonly polygonOffsetFactor?: number;
  readonly polygonOffsetUnits?: number;
  /** Camera distances over which pattern detail fades out. Default [60, 420]. */
  readonly detailFade?: readonly [number, number];
  /** Centre line dash length and period (m). Default [3, 7]. */
  readonly centerLineDash?: readonly [number, number];
  /** Marking strength [0..1] (muted). Default 0.72. */
  readonly markingStrength?: number;
  /** Organic edge noise amount. Default 0.35. */
  readonly edgeNoise?: number;
}

export interface RoadMaterialUniforms {
  readonly uNoiseTex: THREE.IUniform<THREE.DataTexture>;
  readonly uRoadDirt: THREE.IUniform<THREE.Vector3>;
  readonly uRoadDirtDark: THREE.IUniform<THREE.Vector3>;
  readonly uRoadGravel: THREE.IUniform<THREE.Vector3>;
  readonly uRoadCobble: THREE.IUniform<THREE.Vector3>;
  readonly uRoadFlagstone: THREE.IUniform<THREE.Vector3>;
  readonly uRoadCurb: THREE.IUniform<THREE.Vector3>;
  readonly uRoadAsphalt: THREE.IUniform<THREE.Vector3>;
  readonly uRoadSidewalk: THREE.IUniform<THREE.Vector3>;
  readonly uRoadMarking: THREE.IUniform<THREE.Vector3>;
  readonly uRoadShoulder: THREE.IUniform<THREE.Vector3>;
  /** Roughness: x dirt, y cobble, z asphalt, w sidewalk/curb. */
  readonly uRoadRough: THREE.IUniform<THREE.Vector4>;
  readonly uRoadDetailFade: THREE.IUniform<THREE.Vector2>;
  readonly uRoadDash: THREE.IUniform<THREE.Vector2>;
  readonly uRoadMarkingStrength: THREE.IUniform<number>;
  readonly uRoadEdgeNoise: THREE.IUniform<number>;
}

export interface BridgeStructureMaterialOptions {
  readonly textures?: ProceduralTextureSet;
  readonly detailFade?: readonly [number, number];
}

export interface BridgeStructureUniforms {
  readonly uNoiseTex: THREE.IUniform<THREE.DataTexture>;
  readonly uStructDetailFade: THREE.IUniform<THREE.Vector2>;
}
