/**
 * Terrain chunk renderer: ALL chunks and LODs live in one THREE.BatchedMesh
 * (multi-draw → ~1 draw call for the whole terrain). Per-chunk frustum culling
 * and distance-based LOD selection run on the CPU each frame without allocating.
 * Positions are world-space and instance matrices identity, so custom terrain
 * ShaderMaterials work even if they ignore the batching matrix.
 */
import * as THREE from "three";
import { CHUNK_SIZE, type ChunkLod, type Terrain } from "@astro/engine-world";
import type { PaletteConfig } from "./types.js";
import { buildChunkGeometryData, createChunkGeometry, lodIndexCount, lodVertexCount } from "./terrainMesh.js";

const LODS: readonly ChunkLod[] = [0, 1, 2];

export interface TerrainRendererOptions {
  /** Multiplier on LOD switch distances (mobile < 1). Default 1. */
  lodDistanceScale?: number;
  palette?: PaletteConfig;
}

export class TerrainChunkRenderer {
  readonly mesh: THREE.BatchedMesh;
  readonly chunkCount: number;
  private readonly geomIds: Int32Array;
  private readonly instanceIds: Int32Array;
  private readonly currentLod: Int8Array;
  private readonly stale: Uint8Array;
  private readonly minY: Float32Array;
  private readonly maxY: Float32Array;
  private readonly visible: Uint8Array;
  private readonly box = new THREE.Box3();
  private readonly lodScale: number;
  private readonly palette: PaletteConfig | undefined;
  visibleChunks = 0;
  readonly lodCounts: [number, number, number] = [0, 0, 0];

  constructor(private readonly terrain: Terrain, material: THREE.Material, opts: TerrainRendererOptions = {}) {
    this.chunkCount = terrain.chunksX * terrain.chunksZ;
    this.lodScale = opts.lodDistanceScale ?? 1;
    this.palette = opts.palette;
    let verts = 0, idx = 0;
    for (const l of LODS) { verts += lodVertexCount(l); idx += lodIndexCount(l); }
    this.mesh = new THREE.BatchedMesh(this.chunkCount, verts * this.chunkCount, idx * this.chunkCount, material);
    this.mesh.name = "terrain";
    this.mesh.frustumCulled = false;
    this.mesh.perObjectFrustumCulled = false;
    this.mesh.sortObjects = false;
    this.geomIds = new Int32Array(this.chunkCount * 3);
    this.instanceIds = new Int32Array(this.chunkCount);
    this.currentLod = new Int8Array(this.chunkCount);
    this.stale = new Uint8Array(this.chunkCount * 3);
    this.minY = new Float32Array(this.chunkCount);
    this.maxY = new Float32Array(this.chunkCount);
    this.visible = new Uint8Array(this.chunkCount);
    for (let c = 0; c < this.chunkCount; c++) {
      const cx = c % terrain.chunksX, cz = Math.floor(c / terrain.chunksX);
      for (const l of LODS) {
        const data = buildChunkGeometryData(terrain, cx, cz, l, this.palette);
        const g = createChunkGeometry(data, l, this.palette);
        this.geomIds[c * 3 + l] = this.mesh.addGeometry(g, lodVertexCount(l), lodIndexCount(l));
        g.dispose();
        if (l === 0) { this.minY[c] = data.minY; this.maxY[c] = data.maxY; }
      }
      this.instanceIds[c] = this.mesh.addInstance(this.geomIds[c * 3 + 2]!);
      this.currentLod[c] = 2;
      this.visible[c] = 1;
    }
  }

  private rebuildGeometry(c: number, lod: ChunkLod): void {
    const cx = c % this.terrain.chunksX, cz = Math.floor(c / this.terrain.chunksX);
    const data = buildChunkGeometryData(this.terrain, cx, cz, lod, this.palette);
    const g = createChunkGeometry(data, lod, this.palette);
    this.mesh.setGeometryAt(this.geomIds[c * 3 + lod]!, g);
    g.dispose();
    if (lod === 0) { this.minY[c] = data.minY; this.maxY[c] = data.maxY; }
    this.stale[c * 3 + lod] = 0;
  }

  /** Incremental rebuild after an edit: current LOD now, other LODs lazily on switch. */
  rebuildChunk(cx: number, cz: number): void {
    if (cx < 0 || cz < 0 || cx >= this.terrain.chunksX || cz >= this.terrain.chunksZ) return;
    const c = cz * this.terrain.chunksX + cx;
    const cur = this.currentLod[c]! as ChunkLod;
    for (const l of LODS) this.stale[c * 3 + l] = 1;
    this.rebuildGeometry(c, 0);
    if (cur !== 0) this.rebuildGeometry(c, cur);
  }

  /** Frustum culling + LOD selection. Call once per frame after the camera moved. */
  update(camera: THREE.Camera, frustum: THREE.Frustum): void {
    const ts = this.terrain.data.tileSize;
    const size = CHUNK_SIZE * ts;
    const d0 = size * 2.2 * this.lodScale, d1 = size * 4.6 * this.lodScale;
    const cp = camera.position;
    this.lodCounts[0] = this.lodCounts[1] = this.lodCounts[2] = 0;
    let vis = 0;
    for (let c = 0; c < this.chunkCount; c++) {
      const cx = c % this.terrain.chunksX, cz = Math.floor(c / this.terrain.chunksX);
      this.box.min.set(cx * size, this.minY[c]!, cz * size);
      this.box.max.set((cx + 1) * size, this.maxY[c]! + 1, (cz + 1) * size);
      const inView = frustum.intersectsBox(this.box);
      if ((this.visible[c] === 1) !== inView) {
        this.visible[c] = inView ? 1 : 0;
        this.mesh.setVisibleAt(this.instanceIds[c]!, inView);
      }
      if (!inView) continue;
      vis++;
      const dist = this.box.distanceToPoint(cp);
      const lod: ChunkLod = dist < d0 ? 0 : dist < d1 ? 1 : 2;
      if (lod !== this.currentLod[c]) {
        if (this.stale[c * 3 + lod]) this.rebuildGeometry(c, lod);
        this.mesh.setGeometryIdAt(this.instanceIds[c]!, this.geomIds[c * 3 + lod]!);
        this.currentLod[c] = lod;
      }
      this.lodCounts[lod]++;
    }
    this.visibleChunks = vis;
  }

  /** Triangles of the currently visible terrain chunks. */
  visibleTriangles(): number {
    return (this.lodCounts[0] * lodIndexCount(0) + this.lodCounts[1] * lodIndexCount(1) + this.lodCounts[2] * lodIndexCount(2)) / 3;
  }

  dispose(): void {
    this.mesh.removeFromParent();
    this.mesh.dispose();
  }
}
