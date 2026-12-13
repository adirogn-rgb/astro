/**
 * Instanced animal renderer: one THREE.InstancedMesh per species (sheep, deer,
 * bird, fish, whale) => at most 5 draw calls, 0 when idle (empty meshes are hidden).
 * Per-instance aAnim = vec4(phase, moveAmp, grazeAmp, flapAmp) drives the
 * shader animation (see animalMaterial.ts). Zero per-frame allocations.
 * Owner: Astro 3D & Modeller.
 */
import * as THREE from "three";
import { ANIMAL_ANIM_ATTRIBUTE, ANIMAL_SPECIES, AQUATIC_SPECIES, AnimalMaterial, createFallbackAnimalGeometry, type AnimalSpecies } from "./animalMaterial.js";
import type { HeightQuery } from "../humans/humanRenderer.js";

export interface AnimalRenderState {
  species: AnimalSpecies;
  x: number;
  /** World height; used by birds, fish and whales (land animals stand on heightAt(x, z)). */
  y: number;
  z: number;
  /** Heading in radians around +Y (0 = facing +Z). */
  yaw: number;
  /** Gait / flap phase in radians. */
  phase: number;
  /** e.g. "idle" | "grazing" | "walking" | "trotting" | "fleeing" | "flying" | "gliding" | "perched". */
  state?: string;
  /** Uniform scale. Default 1. */
  scale?: number;
}

/** Structural match of engine-assets BuiltAnimalModel (injected: no package cycle). */
export interface AnimalModelSource {
  readonly geometry: THREE.BufferGeometry;
  readonly material: THREE.MeshStandardMaterial;
  readonly triangleCount?: number;
}

export interface AnimalRendererOptions {
  /** Instance capacity per species. Default 128. */
  maxPerSpecies?: number;
  /** e.g. buildAllAnimalModels() from @astro/engine-assets. Missing species use box fallbacks. */
  models?: Partial<Record<AnimalSpecies, AnimalModelSource>>;
  castShadow?: boolean;
  receiveShadow?: boolean;
  /** Dispose model geometry/material in dispose(). Default true. */
  disposeModels?: boolean;
}

export const ANIMAL_MAX_PER_SPECIES = 128;
export const ANIMAL_MAX_DRAW_CALLS = 5;

/**
 * Map species + state onto out[offset..offset+3] = (phase, moveAmp, grazeAmp, flapAmp).
 * Unknown/omitted state: land animals walk when phase !== 0 (else idle), birds fly.
 */
export function resolveAnimalAnim(species: AnimalSpecies, state: string | undefined, phase: number, out: Float32Array | number[], offset = 0): void {
  const ph = Number.isFinite(phase) ? phase : 0;
  let move = 0, graze = 0, flap = 0;
  if (AQUATIC_SPECIES.has(species)) {
    switch (state) {
      case "idle": case "resting": case "floating": move = 0.35; break;
      case "fleeing": case "darting": move = 1.4; break;
      default: move = 1; break;
    }
  } else if (species === "bird") {
    switch (state) {
      case "gliding": case "soaring": flap = 0.22; break;
      case "idle": case "perched": case "landed": case "resting": flap = 0; break;
      case "fleeing": flap = 1.3; break;
      default: flap = 1; break;
    }
  } else {
    switch (state) {
      case "grazing": case "eating": graze = 1; break;
      case "walking": move = 0.7; break;
      case "trotting": case "running": move = 1; break;
      case "fleeing": move = 1.25; break;
      case "idle": case "resting": case "standing": break;
      default: move = ph !== 0 ? 0.7 : 0; break;
    }
  }
  out[offset] = ph;
  out[offset + 1] = move;
  out[offset + 2] = graze;
  out[offset + 3] = flap;
}

interface SpeciesSlot {
  readonly mesh: THREE.InstancedMesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
  readonly anim: THREE.InstancedBufferAttribute;
  count: number;
}

export class AnimalRenderer {
  readonly group = new THREE.Group();
  readonly maxPerSpecies: number;
  private readonly slots: Record<AnimalSpecies, SpeciesSlot>;
  private readonly disposeModels: boolean;
  private readonly euler = new THREE.Euler(0, 0, 0, "YXZ");
  private readonly quat = new THREE.Quaternion();
  private readonly pos = new THREE.Vector3();
  private readonly scl = new THREE.Vector3(1, 1, 1);
  private readonly matrix = new THREE.Matrix4();
  private disposed = false;

  constructor(options: AnimalRendererOptions = {}) {
    this.maxPerSpecies = Math.max(1, Math.floor(options.maxPerSpecies ?? ANIMAL_MAX_PER_SPECIES));
    this.disposeModels = options.disposeModels ?? true;
    this.group.name = "AstroAnimals";
    const make = (sp: AnimalSpecies): SpeciesSlot => {
      const model = options.models?.[sp];
      const geometry = model?.geometry ?? createFallbackAnimalGeometry(sp);
      const material = model?.material ?? new AnimalMaterial(sp);
      const anim = new THREE.InstancedBufferAttribute(new Float32Array(this.maxPerSpecies * 4), 4);
      anim.setUsage(THREE.DynamicDrawUsage);
      geometry.setAttribute(ANIMAL_ANIM_ATTRIBUTE, anim);
      if (!geometry.boundingSphere) geometry.computeBoundingSphere();
      const mesh = new THREE.InstancedMesh(geometry, material, this.maxPerSpecies);
      mesh.name = "AstroAnimals_" + sp;
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      mesh.castShadow = options.castShadow ?? true;
      mesh.receiveShadow = options.receiveShadow ?? false;
      mesh.count = 0;
      mesh.visible = false;
      this.group.add(mesh);
      return { mesh, anim, count: 0 };
    };
    this.slots = { sheep: make("sheep"), deer: make("deer"), bird: make("bird"), fish: make("fish"), whale: make("whale") };
  }

  getMesh(species: AnimalSpecies): THREE.InstancedMesh<THREE.BufferGeometry, THREE.MeshStandardMaterial> {
    return this.slots[species].mesh;
  }

  getCount(species: AnimalSpecies): number {
    return this.slots[species].count;
  }

  get totalCount(): number {
    let n = 0;
    for (const sp of ANIMAL_SPECIES) n += this.slots[sp].count;
    return n;
  }

  /** Draw calls this frame: one per species with at least one instance (max 5). */
  get drawCallCount(): number {
    let n = 0;
    for (const sp of ANIMAL_SPECIES) if (this.slots[sp].count > 0) n++;
    return n;
  }

  /** Upload all animals. heightAt is queried once per land animal (sheep, deer), never for birds, fish or whales. */
  update(animals: readonly AnimalRenderState[], heightAt: HeightQuery): void {
    if (this.disposed) return;
    const s = this.slots;
    for (const sp of ANIMAL_SPECIES) s[sp].count = 0;
    for (let i = 0; i < animals.length; i++) {
      const a = animals[i]!;
      const slot = s[a.species];
      if (!slot || slot.count >= this.maxPerSpecies) continue;
      const k = slot.count++;
      let y: number;
      if (a.species === "bird" || AQUATIC_SPECIES.has(a.species)) y = a.y;
      else y = heightAt(a.x, a.z);
      this.pos.set(a.x, Number.isFinite(y) ? y : 0, a.z);
      this.euler.set(0, Number.isFinite(a.yaw) ? a.yaw : 0, 0);
      this.quat.setFromEuler(this.euler);
      const sc = a.scale !== undefined && Number.isFinite(a.scale) && a.scale > 0 ? a.scale : 1;
      this.scl.set(sc, sc, sc);
      this.matrix.compose(this.pos, this.quat, this.scl);
      slot.mesh.setMatrixAt(k, this.matrix);
      resolveAnimalAnim(a.species, a.state, a.phase, slot.anim.array as Float32Array, k * 4);
    }
    for (const sp of ANIMAL_SPECIES) {
      const slot = s[sp];
      slot.mesh.count = slot.count;
      slot.mesh.visible = slot.count > 0;
      if (slot.count > 0) {
        slot.mesh.instanceMatrix.needsUpdate = true;
        slot.anim.needsUpdate = true;
        slot.mesh.computeBoundingSphere();
      }
    }
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    for (const sp of ANIMAL_SPECIES) {
      const slot = this.slots[sp];
      slot.count = 0;
      slot.mesh.removeFromParent();
      slot.mesh.dispose();
      if (this.disposeModels) {
        slot.mesh.geometry.dispose();
        slot.mesh.material.dispose();
      }
    }
    this.group.removeFromParent();
  }
}
