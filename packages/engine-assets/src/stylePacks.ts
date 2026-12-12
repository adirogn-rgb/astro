/**
 * Data-driven era style packs + culture modifiers for procedural buildings.
 * Owner: Astro 3D & Modeller.
 *
 * Every colour is LINEAR sRGB (authored as sRGB hex and converted once via
 * engine-render's srgbHexToLinear), harmonised with DEFAULT_EARTH_PALETTE.buildings
 * so buildings sit naturally under ACESFilmicToneMapping. The geometry builder
 * reads ONLY these profiles — no era branching in code.
 */
import { materials, type LinearRgb } from "@astro/engine-render";

/** Linear luminance floor every baked building vertex colour must stay above (no charcoal blobs). */
export const BUILDING_LUMINANCE_FLOOR = 0.05;

export type DefaultEraId = "stone" | "medieval" | "modern";
/** Era id: the three defaults plus any custom pack id. */
export type EraId = DefaultEraId | (string & {});
export type BuildingType = "house" | "hall" | "workshop" | "dockhouse";
export const BUILDING_TYPES: readonly BuildingType[] = ["house", "hall", "workshop", "dockhouse"];
export const DEFAULT_ERA_IDS: readonly DefaultEraId[] = ["stone", "medieval", "modern"];

export type RoofStyle = "conical" | "gable" | "hip" | "flat";
export type WindowStyle = "slit" | "small" | "standard" | "tall" | "panoramic";
export type EntranceStyle = "simple" | "porch" | "portico" | "loading" | "glazed";

/** Window dimensions per style (world units, before facade.windowScale). */
export const WINDOW_STYLES: Readonly<Record<WindowStyle, { readonly width: number; readonly height: number; readonly spacing: number }>> = {
  slit: { width: 0.3, height: 0.4, spacing: 1.7 },
  small: { width: 0.42, height: 0.55, spacing: 1.35 },
  standard: { width: 0.52, height: 0.78, spacing: 1.15 },
  tall: { width: 0.56, height: 1.02, spacing: 1.05 },
  panoramic: { width: 1.35, height: 1.0, spacing: 1.75 },
};

export interface EraPalette {
  readonly walls: readonly LinearRgb[];
  readonly roofs: readonly LinearRgb[];
  readonly plinth: LinearRgb;
  readonly plinthRim: LinearRgb;
  readonly trim: LinearRgb;
  readonly timber: LinearRgb;
  readonly bargeboard: LinearRgb;
  readonly chimney: LinearRgb;
  readonly door: LinearRgb;
  readonly shutter: LinearRgb;
  readonly glass: LinearRgb;
  readonly nightGlow: LinearRgb;
  readonly nightGlowIntensity: number;
  readonly propWood: LinearRgb;
  readonly propMetal: LinearRgb;
  readonly propAccent: LinearRgb;
  readonly propGreen: LinearRgb;
  readonly propStone: LinearRgb;
  readonly solar: LinearRgb;
}

export interface RoofProfile {
  readonly style: RoofStyle;
  readonly styleByType?: Partial<Record<BuildingType, RoofStyle>>;
  /** Pitch in degrees. */
  readonly pitch: number;
  readonly overhang: number;
  readonly thickness: number;
  readonly ridgeHeight: number;
  readonly hasBargeboards: boolean;
  /** Extra length of bargeboards past the ridge (crossed gable horns). */
  readonly bargeboardHorns: number;
  readonly hasChimney: boolean;
  readonly hasParapet: boolean;
  readonly hasDormers: boolean;
  readonly coneSegments: number;
}

export interface PlinthProfile {
  /** Height of the sharp plinth rim above y = 0 (= floor level). */
  readonly rimHeight: number;
  readonly rimOutset: number;
  /** Minimum plinth depth below y = 0 on flat ground. */
  readonly minDepth: number;
  readonly stairColor: LinearRgb;
  readonly stairSteps: number;
  readonly stepRise: number;
}

export interface FacadeProfile {
  readonly storiesByType: Readonly<Record<BuildingType, number>>;
  readonly storyHeight: number;
  readonly windowStyle: WindowStyle;
  readonly windowScale: number;
  readonly hasTimberFraming: boolean;
  readonly hasBalconies: boolean;
  readonly hasShutters: boolean;
  readonly hasArchLintels: boolean;
  readonly cornerPilasters: boolean;
  readonly windowSills: boolean;
}

/** Small props, only built at detailTier >= 2. */
export interface PropProfile {
  readonly hasFence: boolean;
  readonly hasCrates: boolean;
  readonly hasBarrels: boolean;
  readonly hasFirepit: boolean;
  readonly hasPlanters: boolean;
  readonly hasSolarPanels: boolean;
  readonly hasWoodpile: boolean;
}

/** Baked ambient occlusion in the colour attribute. */
export interface AoProfile {
  readonly groundStrength: number;
  readonly groundHeight: number;
  readonly eaveStrength: number;
  readonly eaveBand: number;
  readonly soffitShade: number;
}

/** Per building-type proportions and silhouette features. */
export interface BuildingTypeProfile {
  /** Fraction of the footprint the main volume (+annex) fills. */
  readonly bodyFill: number;
  readonly heightScale: number;
  readonly doorWidth: number;
  readonly entrance: EntranceStyle;
  /** Fraction of body width used by a lean-to side annex (0 = none). */
  readonly annexFraction: number;
  /** Ridge turret / belfry / rooftop stair tower. */
  readonly ridgeTurret: boolean;
  /** Tall forge / ventilation stack (silhouette, tier 0). */
  readonly forgeChimney: boolean;
  /** Jetty deck in front of the door (dockhouse). */
  readonly dockDeck: boolean;
}

export interface EraStylePack {
  readonly id: string;
  readonly label: string;
  readonly palette: EraPalette;
  readonly roof: RoofProfile;
  readonly plinth: PlinthProfile;
  readonly facade: FacadeProfile;
  readonly props: PropProfile;
  readonly ao: AoProfile;
  readonly buildingTypes: Readonly<Record<BuildingType, BuildingTypeProfile>>;
  /** Milestone 1 compatibility alias of roof.pitch. */
  readonly roofPitchDegrees: number;
  /** Milestone 1 compatibility alias of roof.overhang. */
  readonly eavesOverhang: number;
}

/** Optional culture override: tints and roof/prop tweaks without era logic in code. */
export interface CultureModifier {
  readonly id: string;
  readonly label?: string;
  /** Multiplicative linear tints. */
  readonly wallTint?: LinearRgb;
  readonly roofTint?: LinearRgb;
  readonly trimTint?: LinearRgb;
  readonly roofPitchScale?: number;
  readonly overhangScale?: number;
  readonly roofStyleByType?: Partial<Record<BuildingType, RoofStyle>>;
  readonly palette?: Partial<EraPalette>;
  readonly props?: Partial<PropProfile>;
}

// ---------------------------------------------------------------------------

const hex = (h: string): LinearRgb => materials.srgbHexToLinear(h);
const BLD = materials.DEFAULT_EARTH_PALETTE.buildings;
/** Pull an albedo from the shared engine palette so terrain and buildings never diverge. */
const pal = (key: string, fallback: string): LinearRgb => BLD[key]?.albedo ?? hex(fallback);
const WINDOW_GLOW: LinearRgb = BLD["window"]?.emissive ?? hex("#ffc477");
const WINDOW_GLOW_INTENSITY = BLD["window"]?.emissiveIntensity ?? 2.2;

const BASE_TYPES: Readonly<Record<BuildingType, BuildingTypeProfile>> = {
  house: { bodyFill: 0.76, heightScale: 1, doorWidth: 0.62, entrance: "simple", annexFraction: 0, ridgeTurret: false, forgeChimney: false, dockDeck: false },
  hall: { bodyFill: 0.9, heightScale: 1.22, doorWidth: 0.95, entrance: "portico", annexFraction: 0, ridgeTurret: true, forgeChimney: false, dockDeck: false },
  workshop: { bodyFill: 0.86, heightScale: 1.08, doorWidth: 1.15, entrance: "loading", annexFraction: 0.3, ridgeTurret: false, forgeChimney: true, dockDeck: false },
  dockhouse: { bodyFill: 0.84, heightScale: 1.05, doorWidth: 1.25, entrance: "loading", annexFraction: 0, ridgeTurret: false, forgeChimney: false, dockDeck: true },
};

function types(over: Partial<Record<BuildingType, Partial<BuildingTypeProfile>>>): Readonly<Record<BuildingType, BuildingTypeProfile>> {
  return {
    house: { ...BASE_TYPES.house, ...over.house },
    hall: { ...BASE_TYPES.hall, ...over.hall },
    workshop: { ...BASE_TYPES.workshop, ...over.workshop },
    dockhouse: { ...BASE_TYPES.dockhouse, ...over.dockhouse },
  };
}

function pack(p: Omit<EraStylePack, "roofPitchDegrees" | "eavesOverhang">): EraStylePack {
  return { ...p, roofPitchDegrees: p.roof.pitch, eavesOverhang: p.roof.overhang };
}

/** Stone age: warm wattle/timber huts and longhouses with thick thatch, dry-stone plinth. */
export const STYLE_PACK_STONE: EraStylePack = pack({
  id: "stone",
  label: "Steinalder – hytter og langhus",
  palette: {
    walls: [hex("#c39463"), hex("#b5875a"), hex("#cfa271")],
    roofs: [pal("thatch", "#cda65c"), hex("#c49b52"), hex("#d6b26c")],
    plinth: hex("#9c917f"),
    plinthRim: hex("#b6a993"),
    trim: hex("#8a6040"),
    timber: pal("timber", "#8e5c37"),
    bargeboard: hex("#8a6040"),
    chimney: hex("#a99c88"),
    door: hex("#7a5434"),
    shutter: hex("#8a6040"),
    glass: hex("#8a6a44"),
    nightGlow: hex("#ffb060"),
    nightGlowIntensity: 1.8,
    propWood: hex("#9a6a40"),
    propMetal: hex("#8f8a82"),
    propAccent: hex("#ff9a3c"),
    propGreen: hex("#6fa64a"),
    propStone: hex("#a39886"),
    solar: hex("#4a6a96"),
  },
  roof: { style: "gable", styleByType: { house: "conical" }, pitch: 48, overhang: 0.45, thickness: 0.24, ridgeHeight: 0.16, hasBargeboards: true, bargeboardHorns: 0.32, hasChimney: false, hasParapet: false, hasDormers: false, coneSegments: 10 },
  plinth: { rimHeight: 0.26, rimOutset: 0.12, minDepth: 0.45, stairColor: hex("#ab9d86"), stairSteps: 2, stepRise: 0.2 },
  facade: {
    storiesByType: { house: 1, hall: 1, workshop: 1, dockhouse: 1 },
    storyHeight: 1.55, windowStyle: "slit", windowScale: 1, hasTimberFraming: true, hasBalconies: false, hasShutters: false, hasArchLintels: false, cornerPilasters: false, windowSills: false,
  },
  props: { hasFence: true, hasCrates: false, hasBarrels: false, hasFirepit: true, hasPlanters: false, hasSolarPanels: false, hasWoodpile: true },
  ao: { groundStrength: 0.36, groundHeight: 0.9, eaveStrength: 0.28, eaveBand: 0.6, soffitShade: 0.74 },
  buildingTypes: types({ hall: { entrance: "porch", heightScale: 1.25 }, workshop: { annexFraction: 0.28 } }),
});

/** Medieval: plaster + timber-framed gable houses, tile/slate roofs, granite plinth. */
export const STYLE_PACK_MEDIEVAL: EraStylePack = pack({
  id: "medieval",
  label: "Middelalder – bindingsverk og steinhus",
  palette: {
    walls: [pal("plaster", "#f0e4cc"), hex("#ecd4a8"), hex("#e6d9c2"), hex("#dcc29c")],
    roofs: [pal("roofTile", "#bb5538"), hex("#ad5b3c"), hex("#6b7682"), hex("#c46a42")],
    plinth: hex("#a3988a"),
    plinthRim: pal("stone", "#ada394"),
    trim: hex("#f3ead9"),
    timber: hex("#7f5232"),
    bargeboard: hex("#7f5232"),
    chimney: hex("#b4664a"),
    door: hex("#8f4f2e"),
    shutter: hex("#4f7d5c"),
    glass: hex("#5d7d93"),
    nightGlow: WINDOW_GLOW,
    nightGlowIntensity: WINDOW_GLOW_INTENSITY,
    propWood: hex("#a0703f"),
    propMetal: hex("#8a8f96"),
    propAccent: hex("#e0566a"),
    propGreen: hex("#5f9e3e"),
    propStone: hex("#a69b8b"),
    solar: hex("#4a6a96"),
  },
  roof: { style: "gable", styleByType: { dockhouse: "hip" }, pitch: 50, overhang: 0.34, thickness: 0.14, ridgeHeight: 0.12, hasBargeboards: true, bargeboardHorns: 0, hasChimney: true, hasParapet: false, hasDormers: true, coneSegments: 10 },
  plinth: { rimHeight: 0.34, rimOutset: 0.1, minDepth: 0.5, stairColor: hex("#a79c89"), stairSteps: 3, stepRise: 0.18 },
  facade: {
    storiesByType: { house: 2, hall: 2, workshop: 1, dockhouse: 2 },
    storyHeight: 1.45, windowStyle: "standard", windowScale: 0.9, hasTimberFraming: true, hasBalconies: false, hasShutters: true, hasArchLintels: false, cornerPilasters: false, windowSills: true,
  },
  props: { hasFence: true, hasCrates: true, hasBarrels: true, hasFirepit: false, hasPlanters: true, hasSolarPanels: false, hasWoodpile: false },
  ao: { groundStrength: 0.34, groundHeight: 1.0, eaveStrength: 0.26, eaveBand: 0.55, soffitShade: 0.74 },
  buildingTypes: types({ hall: { heightScale: 1.3 } }),
});

/** Modern: clean terraced/apartment blocks, flat roofs with parapet, balconies, big glazing. */
export const STYLE_PACK_MODERN: EraStylePack = pack({
  id: "modern",
  label: "Moderne – rekkehus og leilighetsbygg",
  palette: {
    walls: [hex("#f2efe8"), hex("#e7e2d7"), hex("#dad3c6"), pal("brick", "#ad5a3c")],
    roofs: [hex("#7a8088"), hex("#868b91"), hex("#6f767e")],
    plinth: pal("concrete", "#b8b4ac"),
    plinthRim: hex("#d6d2ca"),
    trim: hex("#565c65"),
    timber: hex("#a87a52"),
    bargeboard: hex("#565c65"),
    chimney: hex("#9aa0a7"),
    door: hex("#3f7194"),
    shutter: hex("#565c65"),
    glass: hex("#82a9c0"),
    nightGlow: hex("#ffd08a"),
    nightGlowIntensity: 2.0,
    propWood: hex("#b08458"),
    propMetal: pal("metal", "#aab0b7"),
    propAccent: hex("#f2b440"),
    propGreen: hex("#5aa246"),
    propStone: hex("#c2bdb4"),
    solar: hex("#4a6a9c"),
  },
  roof: { style: "flat", pitch: 4, overhang: 0.24, thickness: 0.18, ridgeHeight: 0.1, hasBargeboards: false, bargeboardHorns: 0, hasChimney: false, hasParapet: true, hasDormers: false, coneSegments: 10 },
  plinth: { rimHeight: 0.22, rimOutset: 0.06, minDepth: 0.4, stairColor: hex("#cbc7bf"), stairSteps: 2, stepRise: 0.16 },
  facade: {
    storiesByType: { house: 2, hall: 4, workshop: 1, dockhouse: 2 },
    storyHeight: 1.3, windowStyle: "panoramic", windowScale: 0.82, hasTimberFraming: false, hasBalconies: true, hasShutters: false, hasArchLintels: false, cornerPilasters: true, windowSills: false,
  },
  props: { hasFence: true, hasCrates: false, hasBarrels: false, hasFirepit: false, hasPlanters: true, hasSolarPanels: true, hasWoodpile: false },
  ao: { groundStrength: 0.3, groundHeight: 1.0, eaveStrength: 0.18, eaveBand: 0.45, soffitShade: 0.78 },
  buildingTypes: types({ hall: { heightScale: 1, entrance: "glazed", doorWidth: 1.4 } }),
});

export const DEFAULT_STYLE_PACKS: Readonly<Record<DefaultEraId, EraStylePack>> = {
  stone: STYLE_PACK_STONE,
  medieval: STYLE_PACK_MEDIEVAL,
  modern: STYLE_PACK_MODERN,
};

/** Example culture modifiers. */
export const CULTURE_MODIFIERS: Readonly<Record<string, CultureModifier>> = {
  nordic: { id: "nordic", label: "Nordisk", wallTint: [0.96, 0.98, 1.04], roofTint: [0.92, 0.96, 1.02], roofPitchScale: 1.1, overhangScale: 1.1 },
  mediterranean: { id: "mediterranean", label: "Middelhav", wallTint: [1.04, 1.0, 0.92], roofTint: [1.06, 0.96, 0.9], roofPitchScale: 0.7, overhangScale: 0.8, roofStyleByType: { house: "hip" } },
};

const clamp01 = (x: number): number => (x < 0 ? 0 : x > 1 ? 1 : x);
const tintRgb = (c: LinearRgb, t: LinearRgb): LinearRgb => [clamp01(c[0] * t[0]), clamp01(c[1] * t[1]), clamp01(c[2] * t[2])];

/** Return a new pack with the culture modifier applied (or the pack itself when none). */
export function applyCultureModifier(base: EraStylePack, modifier?: CultureModifier): EraStylePack {
  if (!modifier) return base;
  const p0: EraPalette = { ...base.palette, ...modifier.palette };
  const wt = modifier.wallTint;
  const rt = modifier.roofTint;
  const tt = modifier.trimTint;
  const palette: EraPalette = {
    ...p0,
    walls: wt ? p0.walls.map((c) => tintRgb(c, wt)) : p0.walls,
    roofs: rt ? p0.roofs.map((c) => tintRgb(c, rt)) : p0.roofs,
    trim: tt ? tintRgb(p0.trim, tt) : p0.trim,
  };
  const pitch = Math.min(65, Math.max(0, base.roof.pitch * (modifier.roofPitchScale ?? 1)));
  const overhang = Math.max(0, base.roof.overhang * (modifier.overhangScale ?? 1));
  const roof: RoofProfile = { ...base.roof, pitch, overhang, styleByType: { ...base.roof.styleByType, ...modifier.roofStyleByType } };
  return {
    ...base,
    id: base.id + "+" + modifier.id,
    label: base.label + " (" + (modifier.label ?? modifier.id) + ")",
    palette,
    roof,
    props: { ...base.props, ...modifier.props },
    roofPitchDegrees: pitch,
    eavesOverhang: overhang,
  };
}

/** Validate a pack: linear colours in [0,1] above the luminance floor, sane dimensions. */
export function validateStylePack(p: EraStylePack): string[] {
  const problems: string[] = [];
  const rgb = (name: string, c: LinearRgb): void => {
    if (c.length !== 3 || c.some((v) => !Number.isFinite(v) || v < 0 || v > 1)) problems.push(name + ": out of linear range");
    else if (materials.luminance(c) < BUILDING_LUMINANCE_FLOOR) problems.push(name + ": luminance below floor");
  };
  const pl = p.palette;
  pl.walls.forEach((c, i) => rgb("walls[" + i + "]", c));
  pl.roofs.forEach((c, i) => rgb("roofs[" + i + "]", c));
  if (pl.walls.length === 0 || pl.roofs.length === 0) problems.push("palette needs at least one wall and roof colour");
  for (const k of ["plinth", "plinthRim", "trim", "timber", "bargeboard", "chimney", "door", "shutter", "glass", "propWood", "propMetal", "propAccent", "propGreen", "propStone", "solar"] as const) rgb(k, pl[k]);
  rgb("plinth.stairColor", p.plinth.stairColor);
  if (!(p.roof.pitch >= 0 && p.roof.pitch < 75)) problems.push("roof.pitch out of range");
  if (!(p.plinth.minDepth > 0)) problems.push("plinth.minDepth must be > 0");
  if (!(p.facade.storyHeight > 0.5)) problems.push("facade.storyHeight too small");
  return problems;
}
