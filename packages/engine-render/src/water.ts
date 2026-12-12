/**
 * Water surfaces: one large ocean plane at sea level (2 triangles; terrain
 * depth-occludes it at the coast) + one merged mesh for lakes and rivers built
 * from Terrain.waterSurface. Total: 2 draw calls.
 */
import * as THREE from "three";
import { type Terrain, WATER_CLASS_LAKE, WATER_CLASS_RIVER } from "@astro/engine-world";

export class WaterSurfaces {
  readonly group = new THREE.Group();
  readonly ocean: THREE.Mesh;
  inland: THREE.Mesh;

  constructor(private readonly terrain: Terrain, private readonly material: THREE.Material) {
    this.group.name = "water";
    const { width, depth, tileSize, seaLevel } = terrain.data;
    const span = Math.max(width, depth) * tileSize * 8;
    const g = new THREE.PlaneGeometry(span, span, 1, 1);
    g.rotateX(-Math.PI / 2);
    // Depth attribute for the water shader (open ocean = deep).
    g.setAttribute("aWaterDepth", new THREE.BufferAttribute(new Float32Array(4).fill(12), 1));
    this.ocean = new THREE.Mesh(g, material);
    this.ocean.name = "ocean";
    this.ocean.position.set((width * tileSize) / 2, seaLevel, (depth * tileSize) / 2);
    this.ocean.renderOrder = 1;
    this.inland = new THREE.Mesh(this.buildInlandGeometry(), material);
    this.inland.name = "inland-water";
    this.inland.renderOrder = 1;
    this.group.add(this.ocean, this.inland);
  }

  /** Rebuild lakes/rivers after terrain or water edits. */
  rebuild(): void {
    const old = this.inland.geometry;
    this.inland.geometry = this.buildInlandGeometry();
    old.dispose();
    this.ocean.position.y = this.terrain.data.seaLevel;
  }

  get triangles(): number {
    const idx = this.inland.geometry.index;
    return 2 + (idx ? idx.count / 3 : 0);
  }

  private buildInlandGeometry(): THREE.BufferGeometry {
    const t = this.terrain;
    const { width: w, depth: d, tileSize } = t.data;
    const cls = t.waterClass, surf = t.waterSurface, wd = t.waterDepth;
    let count = 0;
    for (let i = 0; i < w * d; i++) if (cls[i] === WATER_CLASS_LAKE || cls[i] === WATER_CLASS_RIVER) count++;
    const P = new Float32Array(count * 12), N = new Float32Array(count * 12), D = new Float32Array(count * 4);
    const I = count * 4 > 65535 ? new Uint32Array(count * 6) : new Uint16Array(count * 6);
    const isInland = (x: number, z: number): boolean => {
      if (x < 0 || z < 0 || x >= w || z >= d) return false;
      const c = cls[z * w + x];
      return c === WATER_CLASS_LAKE || c === WATER_CLASS_RIVER;
    };
    // Corner surface = mean surface of adjacent inland water tiles (smooth river slopes).
    const cornerH = (vx: number, vz: number): number => {
      let s = 0, k = 0;
      for (let oz = -1; oz <= 0; oz++) for (let ox = -1; ox <= 0; ox++) if (isInland(vx + ox, vz + oz)) { s += surf[(vz + oz) * w + vx + ox]!; k++; }
      return k ? s / k : 0;
    };
    let q = 0;
    for (let z = 0; z < d; z++) for (let x = 0; x < w; x++) {
      if (!isInland(x, z)) continue;
      const i = z * w + x;
      const corners = [[x, z], [x + 1, z], [x, z + 1], [x + 1, z + 1]] as const;
      for (let c = 0; c < 4; c++) {
        const [vx, vz] = corners[c]!;
        const v = q * 4 + c;
        P[v * 3] = vx * tileSize; P[v * 3 + 1] = cornerH(vx, vz) + 0.02; P[v * 3 + 2] = vz * tileSize;
        N[v * 3 + 1] = 1;
        D[v] = Math.max(0.3, wd[i]!);
      }
      const b = q * 4;
      I.set([b, b + 2, b + 1, b + 1, b + 2, b + 3], q * 6);
      q++;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(P, 3));
    g.setAttribute("normal", new THREE.BufferAttribute(N, 3));
    g.setAttribute("aWaterDepth", new THREE.BufferAttribute(D, 1));
    g.setIndex(new THREE.BufferAttribute(I, 1));
    g.computeBoundingSphere();
    return g;
  }

  dispose(): void {
    this.group.removeFromParent();
    this.ocean.geometry.dispose();
    this.inland.geometry.dispose();
  }
}
