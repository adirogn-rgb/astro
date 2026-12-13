/** Landing regions on the globe. Only the home island is unlocked at the start. */

export interface GlobeLandingSite {
  id: string;
  nameNb: string;
  regionNb: string;
  /** Degrees, -90..90. */
  lat: number;
  /** Degrees, -180..180. */
  lon: number;
  biome: string;
  unlocked: boolean;
  isHome: boolean;
  descriptionNb: string;
}

export const GLOBE_LANDING_SITES: readonly GlobeLandingSite[] = [
  {
    id: "nordfjord", nameNb: "Nordfjord", regionNb: "Norge", lat: 62.5, lon: 7.1, biome: "nordic_fjord",
    unlocked: true, isHome: true,
    descriptionNb: "Hjemmeøya vår: dype fjorder, grønne enger og bratte fjell. Her tenner de første bosetterne bålet.",
  },
  {
    id: "alps", nameNb: "Alpene", regionNb: "Sentral-Europa", lat: 46.5, lon: 8.0, biome: "alpine_peaks",
    unlocked: false, isHome: false,
    descriptionNb: "Høye tinder, brede daler og klare innsjøer. Et landskap for fjellfolk og seterliv.",
  },
  {
    id: "sahara", nameNb: "Sahara-oasen", regionNb: "Nord-Afrika", lat: 23.8, lon: 11.2, biome: "desert_oasis",
    unlocked: false, isHome: false,
    descriptionNb: "Gylne sanddyner rundt en grønn oase med palmer og kildevann, der hvert dråpe teller.",
  },
  {
    id: "kyoto", nameNb: "Kyoto-bukta", regionNb: "Øst-Asia", lat: 35.0, lon: 135.7, biome: "temperate_bay",
    unlocked: false, isHome: false,
    descriptionNb: "En mild bukt med skogkledde åser, risterrasser og rolige fiskevær.",
  },
  {
    id: "patagonia", nameNb: "Patagonia", regionNb: "Sør-Amerika", lat: -50.9, lon: -73.0, biome: "subpolar_steppe",
    unlocked: false, isHome: false,
    descriptionNb: "Vindfull steppe under store himler, med isbreer i vest og lange horisonter.",
  },
];
