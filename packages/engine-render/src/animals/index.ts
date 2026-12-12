/**
 * Instanced 3D animals (sheep, deer, bird): max 3 draw calls, shader animation.
 * Owner: Astro 3D & Modeller.
 */
export {
  ANIMAL_SPECIES,
  ANIMAL_PART_ATTRIBUTE,
  ANIMAL_ANIM_ATTRIBUTE,
  ANIMAL_PART_IDS,
  ANIMAL_RIGS,
  ANIMAL_VERTEX_PARS,
  AnimalMaterial,
  animalShaderSnippets,
  createAnimalMaterial,
  createFallbackAnimalGeometry,
  patchAnimalShader,
} from "./animalMaterial.js";
export type { AnimalSpecies, AnimalRig, AnimalMaterialOptions } from "./animalMaterial.js";

export {
  ANIMAL_MAX_PER_SPECIES,
  ANIMAL_MAX_DRAW_CALLS,
  AnimalRenderer,
  resolveAnimalAnim,
} from "./animalRenderer.js";
export type { AnimalRenderState, AnimalModelSource, AnimalRendererOptions } from "./animalRenderer.js";
