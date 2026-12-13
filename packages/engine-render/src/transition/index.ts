/**
 * Universim-style continuous zoom (surface ↔ atmosphere ↔ orbit) and the cloud-veil compositor.
 */
export * from "./zoomTransition.js";
export {
  createCloudVeilMaterial, seasonVeilTint, CLOUD_VEIL_SHADER_SOURCES, CLOUD_VEIL_VERTEX, CLOUD_VEIL_FRAGMENT,
  type CloudVeilMaterial, type CloudVeilUniforms, type CloudVeilSeasonInput,
} from "./cloudVeil.js";
