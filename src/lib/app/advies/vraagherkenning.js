// Van een getypte zin naar een adviessituatie.
//
// De lijst met zestien situaties werkt voor wie weet wat hij zoekt. Wie midden
// in iets zit, zoekt niet: die typt "ik moet steeds achter afspraken aan" en
// wil verder. Deze module legt die zin naast de situaties en zegt wat er het
// dichtst bij ligt.
//
// Vier uitkomsten, en de grens ertussen is met opzet voorzichtig gelegd.
//
//   onveilig   er staan woorden in die om een mens vragen, niet om een
//              advieskaart. Dit gaat vóór alles, ook als de rest van de zin
//              prima bij een situatie past.
//   duidelijk  één situatie steekt er met kop en schouders bovenuit. Ook dan
//              wordt er bevestigd en niet aangenomen: het advies hangt ervan af.
//   keuze      er zijn meerdere verklaringen. "Achter afspraken aan" kan
//              onduidelijk eigenaarschap zijn of botsende prioriteiten, en dat
//              vraagt een andere aanpak. Dan kiest de gebruiker, niet wij.
//   onbekend   niets in de buurt. Dan geen gezocht advies maar een vraag terug,
//              en daarna een eerste stap die ook zonder diagnose werkt.
//
// Deterministisch: dezelfde zin levert dezelfde uitkomst. Geen taalmodel, geen
// externe dienst, geen kosten per vraag.

import { SITUATIES, situatie, situatiesPerGroep } from "../../../data/app/situaties.js";
import { ONVEILIG, VRAAGVARIANTEN } from "../../../data/app/vraagherkenning.js";
import { maakZoeker, normaliseer } from "../zoeken.js";

/** Hieronder noemen we niets een treffer. */
export const DREMPEL = 3;

/** Zoveel punten moet de eerste voorliggen om zonder keuze door te mogen. */
export const VOORSPRONG = 2.5;

/** Meer dan drie keuzes is geen hulp meer maar dezelfde lijst in het klein. */
export const MAX_KEUZES = 3;

/** Zoveel keer vragen we door; daarna komt er een stap die altijd werkt. */
export const MAX_VERDUIDELIJKINGEN = 2;

const varianten = (s) => VRAAGVARIANTEN[s.id] || { vraagt: [], woorden: [] };

const zoek = maakZoeker({
  items: SITUATIES,
  // Het label telt mee, want wie de lijst al heeft gezien typt soms de woorden
  // die hij daar las.
  sleutels: (s) => [...varianten(s).vraagt, s.label, ...varianten(s).woorden],
  groep: (s) => s.groep,
  canoniek: (s) => (varianten(s).vraagt || [])[0] || s.label,
  id: (s) => s.id,
});

/**
 * Staan er woorden in die om een mens vragen?
 *
 * Bewust op de kale tekst en niet op losse woorden met gewichten: hier willen
 * we geen slimmigheid maar een duidelijke lijst die iedereen kan nalezen.
 */
export function wijstOpOnveiligheid(tekst) {
  const schoon = normaliseer(tekst);
  if (!schoon) return false;
  return ONVEILIG.some((signaal) => schoon.includes(normaliseer(signaal)));
}

/** De situaties die bij deze collega of groep gekozen kunnen worden. */
function toegestaan(voorGroep) {
  const toegestaneIds = new Set(
    situatiesPerGroep({ voorGroep }).flatMap((g) => g.situaties.map((s) => s.id))
  );
  return (s) => toegestaneIds.has(s.id);
}

/** Een keuze zoals het scherm hem toont: het label, en waar het over gaat. */
function alsKeuze(s, voorGroep) {
  const uit = situatiesPerGroep({ voorGroep })
    .flatMap((g) => g.situaties)
    .find((k) => k.id === s.id);
  return { id: s.id, label: (uit || s).label, uitleg: s.uitleg || "" };
}

/**
 * Wat betekent deze zin?
 *
 * @param tekst      wat de gebruiker typte, eventueel aangevuld met een
 *                   verduidelijking; die twee worden samen gelezen.
 * @param voorGroep  gaat het over meerdere mensen? Dan vallen de situaties af
 *                   die per definitie over één persoon gaan.
 */
export function herkenVraag(tekst, { voorGroep = false } = {}) {
  if (!normaliseer(tekst)) return { soort: "leeg", keuzes: [] };

  // Dit gaat voor. Ook als de rest van de zin keurig bij "irritatie" past.
  if (wijstOpOnveiligheid(tekst)) return { soort: "onveilig", keuzes: [] };

  const mag = toegestaan(voorGroep);
  const ranglijst = zoek(tekst).filter((r) => mag(r.item));
  const beste = ranglijst[0];

  if (!beste || beste.punten < DREMPEL) {
    return { soort: "onbekend", keuzes: [], ranglijst };
  }

  const tweede = ranglijst[1];
  if (!tweede || beste.punten - tweede.punten >= VOORSPRONG) {
    return {
      soort: "duidelijk",
      situatie: situatie(beste.item.id),
      keuze: alsKeuze(beste.item, voorGroep),
      punten: beste.punten,
      // Ook bij een duidelijke treffer staan de volgende twee klaar, want
      // "ik bedoel iets anders" hoort niet terug te vallen op de hele lijst.
      keuzes: ranglijst.slice(1, MAX_KEUZES + 1).map((r) => alsKeuze(r.item, voorGroep)),
    };
  }

  return {
    soort: "keuze",
    keuzes: ranglijst.slice(0, MAX_KEUZES).map((r) => alsKeuze(r.item, voorGroep)),
    punten: beste.punten,
  };
}

/**
 * De vraag die we stellen als we er niet uit komen.
 *
 * Eén vraag, en een die het antwoord echt verandert: een concreet moment is
 * bruikbaar waar een samenvatting dat niet is. Daarna vragen we niet nog eens.
 */
export const VERDUIDELIJKING = {
  vraag: "Beschrijf één moment waarop dit speelde. Wat gebeurde er, en wat deed jij?",
  uitleg: "Eén voorbeeld zegt meer dan een samenvatting, en het maakt het advies concreter.",
  placeholder: "Vorige week in ons overleg zei ik dat ik de planning niet haalde, en daarna bleef het stil.",
};

/**
 * Wat je altijd kunt doen, ook als we de vraag niet thuis kunnen brengen.
 *
 * Geen diagnose en geen gok: een manier om zelf verder te komen die bij elke
 * samenwerkingsvraag werkt. Hij volgt de werkwijze van het kompas -- eerst
 * kijken wat er feitelijk gebeurt, dan wat je wilt bereiken, dan één stap.
 */
export const ALGEMENE_EERSTE_STAP = {
  titel: "Waar je in elk geval mee kunt beginnen",
  stappen: [
    "Schrijf op wat er feitelijk gebeurde: wat zag of hoorde je, zonder uitleg erbij.",
    "Schrijf op wat je wilt bereiken, in één zin. Niet wat de ander anders moet doen, maar wat er voor jou verandert als het lukt.",
    "Vraag de ander om één concreet moment samen terug te kijken. Niet het patroon, één moment.",
  ],
  waarom:
    "Zolang een vraag over een patroon gaat, is er weinig om over te praten en veel om over van mening te verschillen. Eén moment is navraagbaar, en daar begint een gesprek dat ergens heen gaat.",
};
