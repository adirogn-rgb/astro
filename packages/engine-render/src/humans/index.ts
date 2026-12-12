/**
 * Instanced humans (1 draw call, shader limb animation) and god-power VFX (<= 3 draw calls).
 * Owner: Astro 3D & Modeller.
 */
export {
  HUMAN_TINT_ATTRIBUTE,
  HUMAN_PART_ATTRIBUTE,
  HUMAN_ANIM_ATTRIBUTE,
  HUMAN_PART_IDS,
  HUMAN_HIP_Y,
  HUMAN_WAIST_Y,
  HUMAN_SHOULDER_Y,
  HUMAN_NECK_Y,
  HUMAN_RIG_HEIGHT,
  HUMAN_ANIM,
  HUMAN_VERTEX_PARS,
  HUMAN_BEGINNORMAL_VERTEX,
  HUMAN_BEGIN_VERTEX,
  HUMAN_COLOR_VERTEX,
  HumanMaterial,
  createHumanMaterial,
  createFallbackHumanGeometry,
  patchHumanShader,
} from "./humanMaterial.js";
export type { HumanMaterialOptions, HumanPartId } from "./humanMaterial.js";

export {
  HUMAN_MAX_INSTANCES,
  HUMAN_WALK_BOUNCE,
  HUMAN_WALK_SWAY,
  HUMAN_IDLE_BREATH,
  HUMAN_ROLES,
  HUMAN_ACTIVITIES,
  HUMAN_TUNIC_PALETTES,
  HumanRenderer,
  getHumanTunicColor,
  resolveHumanAnim,
  resolveHumanEra,
} from "./humanRenderer.js";
export type { HumanRenderState, HumanActivity, HeightQuery, HumanModelSource, HumanRendererOptions, HumanEraPalette } from "./humanRenderer.js";

export {
  GOD_POWER_VFX_KINDS,
  GOD_POWER_VFX_PROFILES,
  GOD_POWER_VFX_MAX_DRAW_CALLS,
  GOD_POWER_MAX_EFFECTS,
  GodPowerVfxRenderer,
} from "./godPowerVfx.js";
export type { GodPowerVfxKind, GodPowerVfxOptions } from "./godPowerVfx.js";
