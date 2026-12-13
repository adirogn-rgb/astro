/** Chronicle ring buffer with Norwegian (bokmål) entries. */
import type { Prng } from "@astro/engine-core";
import { MAX_CHRONICLE_ENTRIES, type ChronicleCategory, type ChronicleEntry } from "./types.js";

export class Chronicle {
  private readonly items: ChronicleEntry[] = [];
  private nextId = 1;

  add(year: number, day: number, category: ChronicleCategory, text: string): ChronicleEntry {
    const e: ChronicleEntry = { id: this.nextId++, year, day, category, text };
    this.items.push(e);
    while (this.items.length > MAX_CHRONICLE_ENTRIES) this.items.shift();
    return e;
  }

  get entries(): readonly ChronicleEntry[] {
    return this.items;
  }

  /** Total entries ever written. */
  get totalWritten(): number {
    return this.nextId - 1;
  }

  copy(): ChronicleEntry[] {
    return this.items.map((e) => ({ ...e }));
  }
}

/** Pick one template deterministically. */
export function pick<T>(rng: Prng, list: readonly T[]): T {
  return list[rng.nextInt(0, list.length - 1)]!;
}

export const TEXT = {
  founding: [
    "De første bosetterne tenner bål ved torget og grunnlegger landsbyen.",
    "En liten flokk mennesker slår seg ned ved torget. Røyken fra det første bålet stiger mot himmelen.",
  ],
  population: (n: number): string[] => [
    "Landsbyen teller nå " + n + " innbyggere. Det summer av liv mellom husene.",
    "Barnelatter fyller tunene – landsbyen har vokst til " + n + " sjeler.",
    n + " mennesker kaller nå landsbyen sitt hjem.",
  ],
  harvestGood: [
    "God høst! Låvene fylles med korn, og ingen skal gå sultne i vinter.",
    "Åkrene bugner. Bøndene bærer kornet hjem i lange rekker.",
    "En rik høst gir glede ved bålene, og folk synger langt utover kvelden.",
  ],
  fishing: [
    "Rikt fiske! Båtene kommer tunglastet inn til bryggen.",
    "Havet er gavmildt i år – fiskehjellene henger fulle.",
  ],
  forestry: [
    "Skogsdriften går godt. Nye tømmerstokker stables opp ved husene.",
    "Øksehugg runger i skogkanten mens vedstablene vokser.",
  ],
  quarry: [
    "Byggerne bryter ny stein og legger grunnmurer for framtiden.",
  ],
  leanSeason: [
    "En mager sesong. Folk strammer beltet og ser bekymret mot himmelen.",
  ],
  newYear: (y: number): string => "Et nytt år begynner – år " + y + " i landsbyens historie.",
  era: {
    medieval: "Landsbyen trer inn i Middelalderen! Steinhus, kirker og brosteinsgater tar form.",
    modern: "Landsbyen trer inn i Moderne tid! Lyset fra lyktene sprer seg langs nye, brede gater.",
    stone: "Landsbyen vender tilbake til Steinalderens enkle liv.",
  },
  meteor: [
    "En brennende meteor slo ned med drønn og sjokkbølge — ny malm avdekket!",
    "Himmelen flenges av en ildkule — meteoren får bakken til å skjelve, og i krateret glitrer fersk stein.",
    "Med et brak av ild og røyk faller en meteor fra stjernene og etterlater et rykende krater.",
  ],
  nugget: {
    bonde: (n: string, autumn: boolean): string[] => autumn
      ? ["Nugget-bonden " + n + " fylte kornlageret etter en god høst.", "Nugget-bonden " + n + " bar inn de siste kornbåndene før frosten."]
      : ["Nugget-bonden " + n + " pløyde en ny åker ved elva.", "Nugget-bonden " + n + " sådde korn og ba en stille bønn om regn."],
    bygger: (n: string): string[] => [
      "Nugget-byggeren " + n + " reiste et nytt langhus!",
      "Nugget-byggeren " + n + " la nytt tak på kornboden før regnet kom.",
      "Nugget-byggeren " + n + " murte en solid grunnmur av stein.",
    ],
    samler: (n: string): string[] => [
      "Nugget-samleren " + n + " kom hjem med favnen full av ved fra skogkanten.",
      "Nugget-samleren " + n + " fant en stor flekk med bær og delte med alle.",
    ],
    utforsker: (n: string): string[] => [
      "Nugget-utforskeren " + n + " fant en ny sti langs fjorden.",
      "Nugget-utforskeren " + n + " krysset brua i morgentåka og så havet åpne seg.",
    ],
    born: (n: string): string[] => [
      "Lille " + n + " ser dagens lys – landsbyen har fått en ny Nugget!",
      "En ny Nugget er født: " + n + " ble tatt imot med sang rundt bålet.",
    ],
    meteorEscape: (n: string): string[] => [
      "Nugget " + n + " kastet seg unna da meteoren slo ned – skremt, men helt uskadd.",
      "Nugget " + n + " løp av sted med hjertet i halsen, og slapp unna uten en skramme.",
    ],
  },
  seasons: {
    spring: [
      "Våren har kommet — snøen smelter i fjordene.",
      "Bekkene bruser av smeltevann, og de første grønne skuddene titter fram på enga.",
      "Lerka synger over åkrene. Våren vekker landsbyen til live.",
    ],
    summer: [
      "Sommeren varmer øya og åkrene står i full vekst.",
      "Lyse netter og lange dager – folk arbeider og ler ute til langt på kveld.",
      "Solen står høyt over fjorden, og eng og åker duver i varmen.",
    ],
    autumn: [
      "Høsten farger liene i gull og kobber.",
      "Kornet høstes, og røyken fra bålene blander seg med duften av modne epler.",
      "Vinden bærer gule blader over torget – tid for å samle inn før vinteren.",
    ],
    winter: [
      "Vinteren legger et hvitt teppe over øya.",
      "Frosten biter i kinnene, men ilden i husene gløder lunt.",
      "Snøen knirker under føttene, og landsbyen samles tett rundt varmen.",
    ],
  },
  wildlife: {
    sheep: [
      "En flokk med sauer beiter fredelig på enga ved landsbyen.",
      "Sauene vandrer sakte over de grønne engene, og bjellene klinger mellom åsene.",
    ],
    deer: [
      "Hjortene viser seg i skogkanten i morgentåka og forsvinner stille mellom trærne.",
      "En liten hjorteflokk streifer langs skogkanten og ser nysgjerrig mot landsbyen.",
    ],
    birds: [
      "Sjøfugler seiler høyt over fjorden og skriker over kysten.",
      "Måkene svever i store sirkler over bryggene og landsbyen.",
    ],
    lambs: (n: number): string[] => [
      n === 1 ? "Et nytt lam kommer til verden på enga – gudenes velsignelse er over flokken."
        : (n === 2 ? "To" : "Tre") + " nye lam kommer til verden på enga – gudenes velsignelse er over flokken.",
      n === 1 ? "Et lite lam hopper rundt mellom sauene, velsignet av gudene."
        : "Små lam hopper rundt mellom sauene, velsignet av gudene.",
    ],
  },
  god: {
    spawn_humans: (n: number): string[] => [
      "Gudene sender " + n + " nye mennesker til verden. De ser seg undrende rundt.",
      "Et lysskjær fra himmelen – " + n + " nye bosettere står plutselig på bakken.",
    ],
    bless: [
      "Gudene velsigner folket. Et varmt lys senker seg over landsbyen.",
      "En guddommelig velsignelse fyller hjertene med mot og glede.",
    ],
    rain: [
      "Gudene sender regn. Jorda drikker, og åkrene grønnes på nytt.",
      "Mørke skyer samler seg, og et velsignet regn faller over markene.",
    ],
    raise_land: [
      "Jorden skjelver, og landet hever seg mot himmelen.",
      "Med en guddommelig hånd løftes bakken til en ny høyde.",
    ],
    lower_land: [
      "Bakken synker sakte, som om jorden selv puster ut.",
      "Gudene trykker landet ned, og en ny senkning tar form.",
    ],
  },
} as const;
