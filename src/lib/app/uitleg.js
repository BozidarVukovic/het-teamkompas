// Staat de uitleg open of dicht als een scherm opent?
//
// De app legt consequent uit wat er bewaard wordt, wie het ziet en waarom
// delen helpt. Dat is precies waarom mensen deze omgeving vertrouwen, en op
// een laptop leest het prettig. Op een telefoon wordt het een muur, en een
// muur sla je over -- ook de regel die je had moeten lezen.
//
// Dus niet schrappen maar vouwen, en alleen waar het knelt: op een smal
// scherm staat de korte zin en gaat de rest achter een knopje. Boven die
// breedte verandert er niets, want daar was niets kapot.

/** Dezelfde grens als in app.css, waar de kleinste letters omhoog gaan. */
export const SMAL = 720;

/**
 * Of de uitleg bij het openen van het scherm uitgeklapt staat.
 *
 * Eén keer bepaald, bij de eerste render. Hij verandert niet mee als iemand
 * zijn venster versleept: een blok dat onder je handen dichtklapt terwijl je
 * leest, is erger dan een blok dat te breed staat.
 */
export function staatOpenBijStart(venster = typeof window === "undefined" ? null : window) {
  if (!venster) return true;
  if (venster.matchMedia) {
    try {
      return !venster.matchMedia(`(max-width: ${SMAL}px)`).matches;
    } catch {
      /* oude browser: dan de ruwere vraag hieronder */
    }
  }
  const breedte = venster.innerWidth;
  if (typeof breedte !== "number") return true;
  return breedte > SMAL;
}
