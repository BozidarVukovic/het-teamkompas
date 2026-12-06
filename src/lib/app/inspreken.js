// Mag de tip over inspreken nu op het scherm?
//
// De telefoon kan al dicteren -- in elk tekstvak staat een microfoontje op het
// toetsenbord -- maar niemand weet dat. Voor wie niet opgroeide met typen op
// glas is dat het verschil tussen drie regels en een leeg veld.
//
// Twee grenzen. Een laptop heeft dat microfoontje niet, dus daar hoort de tip
// niet te staan: een tip over een knop die je niet hebt, maakt mensen onzeker
// over wat ze missen. En hij hoort één keer te komen, niet bij elk tekstvak:
// wie het weet, weet het. Daarna is het ruis, en ruis in een omgeving als deze
// kost vertrouwen.
//
// Dit staat los van het scherm zodat de regel te lezen en te testen is zonder
// React erbij.

const SLEUTEL = "teamkompas.inspreken.gezien";

export const browseropslag = {
  lees(sleutel) {
    try {
      return window.localStorage.getItem(sleutel);
    } catch {
      return null;
    }
  },
  schrijf(sleutel, waarde) {
    try {
      window.localStorage.setItem(sleutel, waarde);
    } catch {
      /* privémodus: dan komt de tip gewoon nog een keer */
    }
  },
};

/**
 * Heeft dit toestel een aanraaktoetsenbord?
 *
 * Niet op het soort apparaat gezocht maar op wat het kan: een iPad met een
 * los toetsenbord is een aanraakscherm, en een laptop met een aanraakscherm
 * heeft ook een microfoontje in zijn schermtoetsenbord. Wat we willen
 * uitsluiten is de gewone laptop.
 */
export function heeftAanraakscherm(venster = typeof window === "undefined" ? null : window) {
  if (!venster) return false;
  if (venster.matchMedia) {
    try {
      return venster.matchMedia("(pointer: coarse)").matches;
    } catch {
      /* oude browser: dan de ruwere vraag hieronder */
    }
  }
  return "ontouchstart" in venster || (venster.navigator && venster.navigator.maxTouchPoints > 0);
}

/** Is de tip al eens weggeklikt? */
export function alGezien(opslag = browseropslag) {
  return opslag.lees(SLEUTEL) === "ja";
}

/** Onthoud dat iemand het weet. Geldt voor alle tekstvakken, niet alleen dit. */
export function onthoudGezien(opslag = browseropslag) {
  opslag.schrijf(SLEUTEL, "ja");
}

/**
 * De hele regel in één vraag.
 *
 * Telt niets mee en onthoudt niets: alleen wegklikken is een antwoord. Zo
 * blijft de tip staan tot iemand hem gelezen heeft, ook als hij drie keer
 * langs hetzelfde scherm komt.
 */
export function magTonen({ opslag = browseropslag, venster } = {}) {
  if (alGezien(opslag)) return false;
  return heeftAanraakscherm(venster);
}
