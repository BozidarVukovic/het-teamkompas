// Wanneer het aanbod voor Face ID langskomt.
//
// Staat los van het scherm zodat de telling te lezen en te testen is zonder
// React erbij. De regel is kort: één keer, en pas vanaf het tweede bezoek.
//
// Niet bij het eerste bezoek. Wie hier voor het eerst is, is bezig met zijn
// profiel en krijgt al genoeg te zien; en we weten dan nog niet of iemand
// terugkomt. Vanaf het tweede bezoek weten we dat wel. Daarna nooit meer:
// wegklikken is een antwoord.

const SLEUTEL_BEZOEKEN = "teamkompas.faceid.bezoeken";
const SLEUTEL_GEVRAAGD = "teamkompas.faceid.gevraagd";

/** Vanaf het tweede bezoek. */
export const BEZOEKEN_VOOR_AANBOD = 2;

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
      /* privémodus: dan vragen we het deze keer niet */
    }
  },
};

/**
 * Telt dit bezoek mee en geeft terug of het aanbod nu mag.
 *
 * Eén aanroep per bezoek: hij houdt de telling zelf bij.
 */
export function magVragen(opslag = browseropslag) {
  if (opslag.lees(SLEUTEL_GEVRAAGD) === "ja") return false;
  const bezoeken = Number(opslag.lees(SLEUTEL_BEZOEKEN) || 0) + 1;
  opslag.schrijf(SLEUTEL_BEZOEKEN, String(bezoeken));
  if (bezoeken < BEZOEKEN_VOOR_AANBOD) return false;
  opslag.schrijf(SLEUTEL_GEVRAAGD, "ja");
  return true;
}
