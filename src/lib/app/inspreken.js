// Mag de tip over inspreken nu op het scherm?
//
// De telefoon kan al dicteren -- in elk tekstvak staat een microfoontje op het
// toetsenbord -- maar niemand weet dat. Voor wie niet opgroeide met typen op
// glas is dat het verschil tussen drie regels en een leeg veld.
//
// Drie grenzen. Een laptop heeft dat microfoontje niet, dus daar hoort de tip
// niet te staan: een tip over een knop die je niet hebt, maakt mensen onzeker
// over wat ze missen. Hij hoort alleen boven een leeg vak te staan, want wie al
// iets heeft geschreven heeft hem niet meer nodig. En zodra iemand ergens
// begint te typen is hij overal klaar: dan weet die persoon hoe zijn
// toetsenbord werkt, en bij elk volgend vak zou de tip ruis zijn.
//
// Daarmee is er ook geen wegklikknop meer nodig. Die stond er eerst wel, en
// dat was er een te veel: een tip die zichzelf op het goede moment terugtrekt
// hoeft niet ook nog om een handeling te vragen.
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

/** Heeft deze persoon hier al eens getypt? */
export function alGetypt(opslag = browseropslag) {
  return opslag.lees(SLEUTEL) === "ja";
}

/** Onthoud dat iemand is begonnen. Geldt voor alle tekstvakken, niet alleen dit. */
export function onthoudGetypt(opslag = browseropslag) {
  opslag.schrijf(SLEUTEL, "ja");
}

/**
 * De hele regel in één vraag.
 *
 * `leeg` zegt of het vak eronder nog leeg is. Staat er al tekst, dan is de tip
 * te laat: dan heeft iemand hem niet nodig gehad.
 */
export function magTonen({ opslag = browseropslag, venster, leeg = true } = {}) {
  if (!leeg) return false;
  if (alGetypt(opslag)) return false;
  return heeftAanraakscherm(venster);
}
