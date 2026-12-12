/**
 * Instanced forest/vegetation: one InstancedMesh for all trunks + one for all
 * crowns (2 draw calls for every tree). Broadleaf vs conifer silhouettes come
 * from per-instance scale; colour variation from instanceColor.
 */
import * as THREE from "three";
import { createPrng } from "@astro/engine-core";
import { BiomeId, type Terrain } from "@astro/engine-world";

/** Tree density per tile and conifer flag per biome. */
const DENSITY: Readonly<Record<number, readonly [density: number, conifer: number]>> = {
  [BiomeId.Forest]: [0.55, 0.15],
  [BiomeId.Rainforest]: [0.75, 0],
  [BiomeId.Taiga]: [0.5, 1],
  [BiomeId.Savanna]: [0.05, 0],
  [BiomeId.Grassland]: [0.035, 0.2],
  [BiomeId.Wetland]: [0.12, 0.3],
  [BiomeId.Steppe]: [0.015, 0.5],
  [BiomeId.Tundra]: [0.01, 1],
  [BiomeId.Mountain]: [0.02, 1],
};

function crownGeometry(): THREE.BufferGeometry {
  // Two stacked low-poly lobes: reads as broadleaf at 1:1 scale, conifer when stretched.
  const a = new THREE.IcosahedronGeometry(0.42, 0);
  a.translate(0, 0.95, 0);
  const b = new THREE.ConeGeometry(0.34, 0.6, 6);
  b.translate(0, 1.35, 0);
  const merged = mergeNonIndexed([a, b]);
  a.dispose(); b.dispose();
  return merged;
}

function mergeNonIndexed(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const flat = parts.map((p) => (p.index ? p.toNonIndexed() : p));
  let n = 0;
  for (const f of flat) n += f.getAttribute("position").count;
  const P = new Float32Array(n * 3), N = new Float32Array(n * 3);
  let o = 0;
  for (const f of flat) {
    const pos = f.getAttribute("position").array as Float32Array;
    P.set(pos, o);
    f.computeVertexNormals();
    N.set(f.getAttribute("normal").array as Float32Array, o);
    o += pos.length;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(P, 3));
  g.setAttribute("normal", new THREE.BufferAttribute(N, 3));
  for (const f of flat) if (!parts.includes(f)) f.dispose();
  return g;
}

export class Vegetation {
  readonly group = new THREE.Group();
  readonly trunks: THREE.InstancedMesh;
  readonly crowns: THREE.InstancedMesh;
  readonly maxTrees: number;
  private readonly trunkGeo: THREE.BufferGeometry;
  private readonly crownGeo: THREE.BufferGeometry;

  constructor(private readonly terrain: Terrain, private readonly seed: number, trunkMat: THREE.Material, crownMat: THREE.Material, maxTrees: number) {
    this.maxTrees = maxTrees;
    this.group.name = "vegetation";
    this.trunkGeo = new THREE.CylinderGeometry(0.05, 0.09, 0.8, 5);
    this.trunkGeo.translate(0, 0.4, 0);
    this.crownGeo = crownGeometry();
    this.trunks = new THREE.InstancedMesh(this.trunkGeo, trunkMat, maxTrees);
    this.crowns = new THREE.InstancedMesh(this.crownGeo, crownMat, maxTrees);
    for (const m of [this.trunks, this.crowns]) {
      m.castShadow = true;
      m.receiveShadow = false;
      m.frustumCulled = true;
    }
    this.trunks.name = "tree-trunks";
    this.crowns.name = "tree-crowns";
    this.group.add(this.trunks, this.crowns);
    this.rebuild();
  }

  get count(): number { return this.crowns.count; }

  /** Re-scatter trees from biomes/heights (call after biome or height edits). */
  rebuild(): void {
    const t = this.terrain;
    const { width: w, depth: d, tileSize, biomeIds, slope } = t.data;
    const rng = createPrng(this.seed ^ 0x7ee5);
    // Pass 1: candidates (deterministic); pass 2: stride-sample down to the budget.
    const cand: number[] = [];
    const jitter: number[] = [];
    for (let i = 0; i < w * d; i++) {
      const e = DENSITY[biomeIds[i]!];
      const r = rng.nextFloat(), jx = rng.nextFloat(), jz = rng.nextFloat();
      if (!e || slope[i]! > 0.9 || t.waterDepth[i]! > 0 || r >= e[0]) continue;
      cand.push(i);
      jitter.push(jx, jz, rng.nextFloat() < e[1] ? 1 : 0);
    }
    const stride = Math.max(1, cand.length / this.maxTrees);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
    const col = new THREE.Color();
    let k = 0;
    for (let f = 0; f < cand.length && k < this.maxTrees; f += stride) {
      const c = Math.floor(f);
      const i = cand[c]!;
      const x = (i % w) + 0.15 + jitter[c * 3]! * 0.7, z = Math.floor(i / w) + 0.15 + jitter[c * 3 + 1]! * 0.7;
      const conifer = jitter[c * 3 + 2] === 1;
      const h = 0.8 + rng.nextFloat() * 0.7;
      p.set(x * tileSize, t.sampleHeight(x, z) - 0.05, z * tileSize);
      q.setFromAxisAngle(up, rng.nextFloat() * Math.PI * 2);
      if (conifer) s.set(0.7 * h, 1.5 * h, 0.7 * h); else s.set(h * (0.9 + rng.nextFloat() * 0.4), h, h * (0.9 + rng.nextFloat() * 0.4));
      m.compose(p, q, s);
      this.trunks.setMatrixAt(k, m);
      this.crowns.setMatrixAt(k, m);
      const v = 0.85 + rng.nextFloat() * 0.3;
      if (conifer) col.setRGB(0.75 * v, 0.9 * v, 0.8 * v); else col.setRGB(v * (0.9 + rng.nextFloat() * 0.2), v, v * 0.85);
      this.crowns.setColorAt(k, col);
      col.setRGB(v, v * 0.95, v * 0.9);
      this.trunks.setColorAt(k, col);
      k++;
    }
    this.trunks.count = this.crowns.count = k;
    this.trunks.instanceMatrix.needsUpdate = this.crowns.instanceMatrix.needsUpdate = true;
    if (this.trunks.instanceColor) this.trunks.instanceColor.needsUpdate = true;
    if (this.crowns.instanceColor) this.crowns.instanceColor.needsUpdate = true;
    this.trunks.computeBoundingSphere();
    this.crowns.computeBoundingSphere();
  }

  get triangles(): number {
    const tri = (g: THREE.BufferGeometry): number => (g.index ? g.index.count : g.getAttribute("position").count) / 3;
    return this.count * (tri(this.trunkGeo) + tri(this.crownGeo));
  }

  dispose(): void {
    this.group.removeFromParent();
    this.trunks.dispose();
    this.crowns.dispose();
    this.trunkGeo.dispose();
    this.crownGeo.dispose();
  }
}
