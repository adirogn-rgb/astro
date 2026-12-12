/**
 * Instanced humans (1 draw call) and god-power VFX (<= 3 draw calls).
 * Owner: Astro 3D & Modeller.
 */
export {
  HUMAN_TINT_ATTRIBUTE,
  HUMAN_VERTEX_PARS,
  HUMAN_COLOR_VERTEX,
  HumanMaterial,
  createHumanMaterial,
  createFallbackHumanGeometry,
  patchHumanShader,
} from "./humanMaterial.js";
export type { HumanMaterialOptions } from "./humanMaterial.js";

export {
  HUMAN_MAX_INSTANCES,
  HUMAN_WALK_BOUNCE,
  HUMAN_WALK_SWAY,
  HUMAN_ROLES,
  HUMAN_TUNIC_PALETTES,
  HumanRenderer,
  getHumanTunicColor,
  resolveHumanEra,
} from "./humanRenderer.js";
export type { HumanRenderState, HeightQuery, HumanModelSource, HumanRendererOptions, HumanEraPalette } from "./humanRenderer.js";

export {
  GOD_POWER_VFX_KINDS,
  GOD_POWER_VFX_PROFILES,
  GOD_POWER_VFX_MAX_DRAW_CALLS,
  GOD_POWER_MAX_EFFECTS,
  GodPowerVfxRenderer,
} from "./godPowerVfx.js";
export type { GodPowerVfxKind, GodPowerVfxOptions } from "./godPowerVfx.js";
