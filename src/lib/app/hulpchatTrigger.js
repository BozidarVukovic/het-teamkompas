// Wanneer de app uit zichzelf hulp aanbiedt.
//
// Hulp die klaarstaat is niet hetzelfde als hulp die zich meldt. Een knop
// rechtsonder helpt wie weet dat hij hulp nodig heeft; wie vastloopt weet dat
// vaak zelf niet, of denkt dat het aan hem ligt. Daarom zijn er een paar
// momenten waarop de app zelf iets aanbiedt.
//
// Vier patronen, allemaal herkenbaar zonder iets over iemand vast te leggen:
//
//   1. je komt voor de tweede keer bij je profielpunten zonder er een te openen
//   2. je klikt een paar schermen langs zonder dat er iets verandert
//   3. je profiel ligt al meer dan een week stil en is nog niet af
//   4. er staat een foutmelding op je scherm
//
// En één keer, de allereerste keer, zegt de app dat de hulp er is. Anders is
// de beste hulp van de omgeving onvindbaar voor wie er nooit op klikt.
//
// Drie regels die dit bewaken.
//
// Hooguit één melding per bezoek. Hij opent niets; hij vraagt iets, en pas als
// je klikt gebeurt er iets.
//
// Alles staat in sessionStorage, op de kennismaking na. Dat is met opzet: het
// hoort bij dit bezoek en verdwijnt als je het tabblad sluit. Een melding die
// morgen terugkomt omdat je er gisteren overheen hebt geklikt, is geen hulp
// maar een herinnering aan een systeem dat je in de gaten houdt. De
// kennismaking is juist "één keer, ooit" en staat daarom in localStorage.
//
// En er wordt niets geteld dat ergens heen gaat. Deze tellers staan in de
// browser van de gebruiker en worden nergens weggeschreven.

const SLEUTEL_POGINGEN = "teamkompas.hulp.pogingen";
const SLEUTEL_GEOPEND = "teamkompas.hulp.puntGeopend";
const SLEUTEL_GETOOND = "teamkompas.hulp.meldingGetoond";
const SLEUTEL_SCHERMEN = "teamkompas.hulp.schermen";
const SLEUTEL_KENNISMAKING = "teamkompas.hulp.kennismaking";

/** Twee keer bij de punten zonder er een te openen: dan pas. */
export const POGINGEN_VOOR_MELDING = 2;

/** Zoveel schermen langs zonder dat er iets verandert: dan pas. */
export const SCHERMEN_VOOR_MELDING = 5;

/** Zo lang mag een onaf profiel stilliggen voordat de app er iets van zegt. */
export const STILSTAND_DAGEN = 7;

function lees(opslag, sleutel) {
  try {
    return opslag && opslag.getItem ? opslag.getItem(sleutel) : null;
  } catch {
    // Privémodus, of opslag uitgezet. Dan geen melding; dat is niet erg.
    return null;
  }
}

function schrijf(opslag, sleutel, waarde) {
  try {
    if (opslag && opslag.setItem) opslag.setItem(sleutel, waarde);
  } catch {
    /* zie lees() */
  }
}

/**
 * Je bent bij de punten aangekomen zonder er een te openen.
 *
 * Geeft terug of de melding nu getoond mag worden. Dat gebeurt precies één
 * keer: zodra hij is getoond, of zodra er een punt is geopend, blijft hij weg.
 */
export function meldPoging(opslag) {
  if (lees(opslag, SLEUTEL_GEOPEND) === "ja") return false;
  if (lees(opslag, SLEUTEL_GETOOND) === "ja") return false;

  const pogingen = Number(lees(opslag, SLEUTEL_POGINGEN) || 0) + 1;
  schrijf(opslag, SLEUTEL_POGINGEN, String(pogingen));
  if (pogingen < POGINGEN_VOOR_MELDING) return false;

  schrijf(opslag, SLEUTEL_GETOOND, "ja");
  return true;
}

/** Er is een punt opengeklapt: de hulp is niet meer nodig. */
export function meldPuntGeopend(opslag) {
  schrijf(opslag, SLEUTEL_GEOPEND, "ja");
}

/* ---------------------------------------------------------- rondlopen */

/**
 * Je bent weer op een ander scherm, zonder dat er iets is veranderd.
 *
 * Geeft terug of de melding nu getoond mag worden: één keer per bezoek, en
 * alleen als er na een stuk of wat schermen nog niets is opgeslagen. Dat is
 * het verschil tussen rondkijken, wat prima is, en zoeken zonder vinden.
 */
export function meldSchermwissel(opslag) {
  if (lees(opslag, SLEUTEL_GETOOND) === "ja") return false;

  const schermen = Number(lees(opslag, SLEUTEL_SCHERMEN) || 0) + 1;
  schrijf(opslag, SLEUTEL_SCHERMEN, String(schermen));
  if (schermen < SCHERMEN_VOOR_MELDING) return false;

  schrijf(opslag, SLEUTEL_GETOOND, "ja");
  return true;
}

/** Er is iets opgeslagen: dan was het geen rondlopen. De teller gaat terug. */
export function meldVoortgang(opslag) {
  schrijf(opslag, SLEUTEL_SCHERMEN, "0");
}

/* ----------------------------------------------------------- stilstand */

/**
 * Ligt een onaf profiel te lang stil?
 *
 * Pure functie, zodat hier geen datum uit het niets komt. `laatsteWijziging`
 * is de meest recente keer dat de gebruiker zelf een punt bevestigde; die
 * staat al bij de kenmerken en hoeft nergens voor te worden bijgehouden.
 */
export function staatStil({ compleet = false, laatsteWijziging = null, nu = new Date() } = {}) {
  if (compleet || !laatsteWijziging) return false;
  const toen = new Date(laatsteWijziging);
  if (Number.isNaN(toen.getTime())) return false;
  const dagen = (nu.getTime() - toen.getTime()) / 86400000;
  return dagen >= STILSTAND_DAGEN;
}

/** Deze melding ook hooguit één keer per bezoek. */
export function meldStilstand(opslag) {
  if (lees(opslag, SLEUTEL_GETOOND) === "ja") return false;
  schrijf(opslag, SLEUTEL_GETOOND, "ja");
  return true;
}

/* -------------------------------------------------------- kennismaking */

/**
 * Eén keer zeggen dat de hulp bestaat.
 *
 * Niet per bezoek maar één keer ooit, dus localStorage. Een introductie die
 * elke week terugkomt is geen introductie meer.
 */
export function kennismaking(opslag) {
  if (lees(opslag, SLEUTEL_KENNISMAKING) === "ja") return false;
  schrijf(opslag, SLEUTEL_KENNISMAKING, "ja");
  return true;
}

/* ------------------------------------------------------------- doorgeven */

// Het hulppaneel staat in de schil van de app en de aanleiding voor een melding
// ontstaat op een scherm. Die twee staan niet in elkaars boom, dus gaat het
// bericht hierlangs. Bewust piepklein: één luisteraar, geen geschiedenis, en
// niets dat blijft staan als het paneel verdwijnt.

let luisteraar = null;

/** Het paneel meldt zich hier aan zolang het bestaat. */
export function abonneer(fn) {
  luisteraar = typeof fn === "function" ? fn : null;
  return () => {
    if (luisteraar === fn) luisteraar = null;
  };
}

/** Een scherm vraagt het paneel om deze melding te tonen. */
export function toonMelding(melding) {
  if (luisteraar) luisteraar(melding || null);
}

/** Alleen voor de tests en voor een nieuw bezoek. */
export function vergeetBezoek(opslag) {
  [SLEUTEL_POGINGEN, SLEUTEL_GEOPEND, SLEUTEL_GETOOND, SLEUTEL_SCHERMEN, SLEUTEL_KENNISMAKING].forEach((s) => {
    try {
      if (opslag && opslag.removeItem) opslag.removeItem(s);
    } catch {
      /* zie lees() */
    }
  });
}
