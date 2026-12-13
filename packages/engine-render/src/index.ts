export * from "./types.js";
export * as materials from "./materials/index.js";
export * as atmosphere from "./atmosphere/index.js";
export * from "./terrainMesh.js";
export * from "./terrainRenderer.js";
export * from "./water.js";
export * from "./vegetation.js";
export * from "./cameraRig.js";
export * from "./settlementRenderer.js";
export * from "./surfaceView.js";
export * from "./roads/index.js";
export * from "./humans/index.js";
export * from "./animals/index.js";
export * from "./globe/index.js";
export * from "./transition/index.js";
export { SeasonalWeatherSystem, SEASONAL_WEATHER_THRESHOLD } from "./atmosphere/index.js";
export { applySeasonToAll, type SeasonUniforms } from "./materials/index.js";

/** Engine-render package version marker. */
export const ENGINE_RENDER_VERSION = "0.1.0";
