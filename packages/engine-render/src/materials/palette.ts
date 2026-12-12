/**
 * Default data-driven Earth palette (vibrant, warm, tactile miniature style).
 *
 * Every colour in a {@link PaletteConfig} is in LINEAR sRGB space. Authoring is
 * done in familiar sRGB hex and converted once at module load with
 * {@link srgbHexToLinear}, so shaders and lighting never see gamma-encoded data.
 */
import { BiomeId } from "@astro/engine-world";
import type { BiomePaletteEntry, LinearRgb, MaterialStyle, PaletteConfig } from "../types.js";

// ---------------------------------------------------------------------------
// Colour helpers
// ---------------------------------------------------------------------------

/** Convert one sRGB-encoded channel in [0, 1] to linear light (IEC 61966-2-1). */
export function srgbChannelToLinear(c: number): number {
  const x = Math.min(1, Math.max(0, c));
  return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
}

/** Convert one linear channel in [0, 1] to sRGB encoding. */
export function linearChannelToSrgb(c: number): number {
  const x = Math.min(1, Math.max(0, c));
  return x <= 0.0031308 ? x * 12.92 : 1.055 * Math.pow(x, 1 / 2.4) - 0.055;
}

/** Convert a "#rrggbb" string or 0xrrggbb number (sRGB) into a {@link LinearRgb} triple. */
export function srgbHexToLinear(hex: string | number): LinearRgb {
  const n = typeof hex === "number" ? hex : Number.parseInt(hex.replace(/^#/, ""), 16);
  if (!Number.isFinite(n) || n < 0 || n > 0xffffff) {
    throw new RangeError("srgbHexToLinear: invalid colour " + String(hex));
  }
  const r = ((n >> 16) & 0xff) / 255;
  const g = ((n >> 8) & 0xff) / 255;
  const b = (n & 0xff) / 255;
  return [round5(srgbChannelToLinear(r)), round5(srgbChannelToLinear(g)), round5(srgbChannelToLinear(b))];
}

/** Scale a linear colour (e.g. to derive darker wet sand), clamped to [0, 1]. */
export function scaleLinear(c: LinearRgb, k: number): LinearRgb {
  return [clamp01(c[0] * k), clamp01(c[1] * k), clamp01(c[2] * k)];
}

/** Linear interpolation between two linear colours. */
export function mixLinear(a: LinearRgb, b: LinearRgb, t: number): LinearRgb {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}

/** Rec. 709 relative luminance of a linear colour. */
export function luminance(c: LinearRgb): number {
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}

function clamp01(x: number): number {
  return x < 0 ? 0 : x > 1 ? 1 : x;
}
function round5(x: number): number {
  return Math.round(x * 1e5) / 1e5;
}

// ---------------------------------------------------------------------------
// Texture layers in the shared procedural texture arrays
// ---------------------------------------------------------------------------

/** Layer indices of the baked terrain texture-array bundle. */
export const TERRAIN_LAYER = {
  grass: 0,
  forestFloor: 1,
  sand: 2,
  rock: 3,
  snow: 4,
} as const;

export type TerrainLayerName = keyof typeof TERRAIN_LAYER;
export type TerrainLayerIndex = (typeof TERRAIN_LAYER)[TerrainLayerName];

/** Number of layers in the baked terrain texture arrays. */
export const TERRAIN_LAYER_COUNT = 5;

// ---------------------------------------------------------------------------
// Default Earth palette
// ---------------------------------------------------------------------------

function style(hex: string, roughness: number, metalness = 0): MaterialStyle {
  return { albedo: srgbHexToLinear(hex), roughness, metalness };
}

function glow(hex: string, roughness: number, emissiveHex: string, emissiveIntensity: number): MaterialStyle {
  return {
    albedo: srgbHexToLinear(hex),
    roughness,
    metalness: 0,
    emissive: srgbHexToLinear(emissiveHex),
    emissiveIntensity,
  };
}

function biome(ground: MaterialStyle, textureLayer: TerrainLayerIndex, steep?: MaterialStyle): BiomePaletteEntry {
  return steep ? { ground, steep, textureLayer } : { ground, textureLayer };
}

/** Warm-grey granite used for cliffs. */
const GRANITE = style("#8f8479", 0.82);
const DARK_GRANITE = style("#756c64", 0.8);
const SANDSTONE = style("#c38a5c", 0.86);
const CLAY_BANK = style("#8a6d52", 0.9);

const EARTH_BIOMES: Readonly<Record<number, BiomePaletteEntry>> = {
  // Sea/lake beds: never grass, warm silt and sand that the water tints.
  [BiomeId.DeepOcean]: biome(style("#7c7458", 0.9), TERRAIN_LAYER.sand, CLAY_BANK),
  [BiomeId.Ocean]: biome(style("#9c8c62", 0.88), TERRAIN_LAYER.sand, CLAY_BANK),
  [BiomeId.ShallowWater]: biome(style("#cdb27a", 0.85), TERRAIN_LAYER.sand, CLAY_BANK),
  [BiomeId.Beach]: biome(style("#ecca86", 0.86), TERRAIN_LAYER.sand, SANDSTONE),
  [BiomeId.Grassland]: biome(style("#5fae3c", 0.9), TERRAIN_LAYER.grass, GRANITE),
  [BiomeId.Forest]: biome(style("#4b7a2e", 0.93), TERRAIN_LAYER.forestFloor, GRANITE),
  [BiomeId.Rainforest]: biome(style("#2f8236", 0.88), TERRAIN_LAYER.forestFloor, CLAY_BANK),
  [BiomeId.Savanna]: biome(style("#bfae4e", 0.9), TERRAIN_LAYER.grass, SANDSTONE),
  [BiomeId.Desert]: biome(style("#e6b56c", 0.88), TERRAIN_LAYER.sand, SANDSTONE),
  [BiomeId.Steppe]: biome(style("#a6ad58", 0.9), TERRAIN_LAYER.grass, GRANITE),
  [BiomeId.Taiga]: biome(style("#466f3a", 0.92), TERRAIN_LAYER.forestFloor, DARK_GRANITE),
  [BiomeId.Tundra]: biome(style("#94a074", 0.92), TERRAIN_LAYER.grass, DARK_GRANITE),
  [BiomeId.Snow]: biome(style("#f2f6fb", 0.62), TERRAIN_LAYER.snow, DARK_GRANITE),
  [BiomeId.Rock]: biome(style("#938779", 0.82), TERRAIN_LAYER.rock, GRANITE),
  [BiomeId.Mountain]: biome(style("#81786f", 0.8), TERRAIN_LAYER.rock, DARK_GRANITE),
  [BiomeId.Wetland]: biome(style("#55803f", 0.72), TERRAIN_LAYER.forestFloor, CLAY_BANK),
  [BiomeId.Farmland]: biome(style("#a3843f", 0.9), TERRAIN_LAYER.forestFloor, CLAY_BANK),
};

/**
 * Default Earth palette: lush emerald grass, rich forest floor, warm golden
 * sand, warm-grey granite, clean snow, turquoise shallows to deep azure ocean.
 * All colours linear; roughness/metalness in physically plausible ranges.
 */
export const DEFAULT_EARTH_PALETTE: PaletteConfig = {
  id: "earth-vibrant",
  body: "earth",
  biomes: EARTH_BIOMES,
  water: {
    shallow: srgbHexToLinear("#3fd6c8"),
    deep: srgbHexToLinear("#0a3f86"),
    foam: srgbHexToLinear("#f7fcfd"),
    // Red is absorbed fastest, blue slowest (per world unit of depth).
    absorption: [0.42, 0.1, 0.055],
    roughness: 0.06,
  },
  roads: {
    dirt: style("#a07c52", 0.95),
    gravel: style("#ab9b82", 0.92),
    cobble: style("#a08f7c", 0.8),
    flagstone: style("#b1a493", 0.78),
    curb: style("#bdb4a6", 0.75),
    asphalt: style("#3f4146", 0.72),
    sidewalk: style("#c2baad", 0.82),
    marking: style("#ece6d6", 0.6),
  },
  buildings: {
    thatch: style("#cda65c", 0.95),
    timber: style("#8e5c37", 0.82),
    plaster: style("#f0e4cc", 0.9),
    stone: style("#ada394", 0.85),
    brick: style("#ad5a3c", 0.86),
    roofTile: style("#bb5538", 0.7),
    slate: style("#55606b", 0.55),
    concrete: style("#b8b4ac", 0.88),
    glass: style("#93bccb", 0.06),
    metal: style("#aab0b7", 0.35, 1),
    gold: style("#e7b65a", 0.3, 1),
    dome: style("#e8ebef", 0.3),
    window: glow("#2d3b48", 0.15, "#ffc477", 2.2),
  },
  toneMapping: {
    exposure: 1.0,
  },
};

/** Foliage canopy style (instanced trees), harmonised with the palette grass/forest tones. */
export interface FoliageStyle {
  readonly leaf: MaterialStyle;
  readonly trunk: MaterialStyle;
  /** Warm tint for sun-facing leaves (linear). */
  readonly sunTint: LinearRgb;
  /** Cool tint for shadowed / downward-facing leaves (linear). */
  readonly shadowTint: LinearRgb;
}

export type FoliageVariant = "broadleaf" | "conifer" | "palm" | "autumn" | "shrub";

/** Default foliage styles for the vibrant Earth look. */
export const EARTH_FOLIAGE: Readonly<Record<FoliageVariant, FoliageStyle>> = {
  broadleaf: {
    leaf: style("#4f9e34", 0.78),
    trunk: style("#6e4a2e", 0.9),
    sunTint: srgbHexToLinear("#fff0c8"),
    shadowTint: srgbHexToLinear("#c8dcf0"),
  },
  conifer: {
    leaf: style("#2f6b3a", 0.82),
    trunk: style("#5e3f29", 0.9),
    sunTint: srgbHexToLinear("#f8f0cc"),
    shadowTint: srgbHexToLinear("#bfd4ea"),
  },
  palm: {
    leaf: style("#5fae3e", 0.72),
    trunk: style("#9a7a52", 0.9),
    sunTint: srgbHexToLinear("#fff2c4"),
    shadowTint: srgbHexToLinear("#cadff0"),
  },
  autumn: {
    leaf: style("#d98a2e", 0.78),
    trunk: style("#64432b", 0.9),
    sunTint: srgbHexToLinear("#fff0d0"),
    shadowTint: srgbHexToLinear("#d0d6ea"),
  },
  shrub: {
    leaf: style("#5a9a3a", 0.85),
    trunk: style("#6a4a30", 0.9),
    sunTint: srgbHexToLinear("#fff0c8"),
    shadowTint: srgbHexToLinear("#c8dcf0"),
  },
};

/** Look up a biome entry with a safe fallback (grassland, then first entry). */
export function getBiomeEntry(palette: PaletteConfig, biomeId: number): BiomePaletteEntry {
  const direct = palette.biomes[biomeId];
  if (direct) return direct;
  const grass = palette.biomes[BiomeId.Grassland];
  if (grass) return grass;
  for (const key of Object.keys(palette.biomes)) {
    const e = palette.biomes[Number(key)];
    if (e) return e;
  }
  throw new Error("Palette " + palette.id + " has no biome entries");
}

/** Ground style of the first preferred biome present in the palette, else the fallback. */
export function findBiomeStyle(palette: PaletteConfig, preferred: readonly number[], fallback: MaterialStyle): MaterialStyle {
  for (const id of preferred) {
    const e = palette.biomes[id];
    if (e) return e.ground;
  }
  return fallback;
}

/** Validate a palette (linear channels and roughness/metalness in [0,1]). Returns the problems found. */
export function validatePalette(palette: PaletteConfig): string[] {
  const problems: string[] = [];
  const rgb = (name: string, c: LinearRgb): void => {
    if (c.length !== 3 || c.some((v) => !Number.isFinite(v) || v < 0 || v > 1)) problems.push(name + ": colour out of linear range");
  };
  const unit = (name: string, v: number): void => {
    if (!Number.isFinite(v) || v < 0 || v > 1) problems.push(name + ": " + String(v) + " not in [0,1]");
  };
  const mat = (name: string, m: MaterialStyle): void => {
    rgb(name + ".albedo", m.albedo);
    unit(name + ".roughness", m.roughness);
    unit(name + ".metalness", m.metalness);
    if (m.emissive) rgb(name + ".emissive", m.emissive);
  };
  for (const [k, e] of Object.entries(palette.biomes)) {
    mat("biome " + k + ".ground", e.ground);
    if (e.steep) mat("biome " + k + ".steep", e.steep);
    if (e.textureLayer !== undefined && (e.textureLayer < 0 || e.textureLayer >= TERRAIN_LAYER_COUNT || !Number.isInteger(e.textureLayer))) {
      problems.push("biome " + k + ": bad textureLayer " + String(e.textureLayer));
    }
  }
  rgb("water.shallow", palette.water.shallow);
  rgb("water.deep", palette.water.deep);
  rgb("water.foam", palette.water.foam);
  for (const a of palette.water.absorption) if (!Number.isFinite(a) || a < 0) problems.push("water.absorption negative");
  unit("water.roughness", palette.water.roughness);
  for (const [k, m] of Object.entries(palette.roads)) mat("road " + k, m);
  for (const [k, m] of Object.entries(palette.buildings)) mat("building " + k, m);
  if (!(palette.toneMapping.exposure > 0)) problems.push("toneMapping.exposure must be > 0");
  return problems;
}
