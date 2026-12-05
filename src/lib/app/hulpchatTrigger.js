// Wanneer de app uit zichzelf hulp aanbiedt.
//
// Eén keer, bij één patroon: je komt voor de tweede keer op je profielpunten
// zonder er een te openen. Dat is het moment waarop iemand zoekt zonder te
// vinden, en het is te herkennen zonder iets over hem vast te leggen.
//
// Alles staat in sessionStorage. Dat is met opzet: het hoort bij dit bezoek en
// verdwijnt als je het tabblad sluit. Een melding die morgen terugkomt omdat je
// er gisteren overheen hebt geklikt, is geen hulp maar een herinnering aan een
// systeem dat je in de gaten houdt.

const SLEUTEL_POGINGEN = "teamkompas.hulp.pogingen";
const SLEUTEL_GEOPEND = "teamkompas.hulp.puntGeopend";
const SLEUTEL_GETOOND = "teamkompas.hulp.meldingGetoond";

/** Twee keer bij de punten zonder er een te openen: dan pas. */
export const POGINGEN_VOOR_MELDING = 2;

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
  [SLEUTEL_POGINGEN, SLEUTEL_GEOPEND, SLEUTEL_GETOOND].forEach((s) => {
    try {
      if (opslag && opslag.removeItem) opslag.removeItem(s);
    } catch {
      /* zie lees() */
    }
  });
}
