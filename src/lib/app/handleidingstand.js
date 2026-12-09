// Wat er in de dichtgeklapte regel van een handleidingstukje staat.
//
// Drie dingen die op elkaar lijken maar niet hetzelfde zijn: wat je hebt
// bewaard, wat er nu in het vak staat, en het concept dat de app uit je
// Insights-profiel heeft voorgesteld. Het verschil bepaalt of de regel een
// vinkje toont, je eigen zin, of de waarschuwing dat er iets niet bewaard is.
//
// Losse module en geen React, zodat er een test op kan. Een regel die
// "Niet bewaard" zegt bij een stukje waar je nooit iets hebt gedaan, jaagt
// iemand op een probleem dat er niet is -- en een regel die het verzwijgt
// terwijl je net een alinea typte, kost diegene zijn werk.

/**
 * @param tekst          wat er nu in het tekstvak staat
 * @param bewaardeTekst  wat er is opgeslagen
 * @param concept        de suggestie uit het Insights-profiel, of niets
 * @returns {{ingevuld: boolean, isConcept: boolean, nietBewaard: boolean, samenvatting: string}}
 */
export function sectiestand({ tekst = "", bewaardeTekst = "", concept = "" } = {}) {
  const ingevuld = Boolean(bewaardeTekst.trim());

  // Het vak begint met het concept als er nog niets bewaard is. Zolang je er
  // niets aan verandert, is dat een suggestie en niet jouw tekst: er valt dus
  // niets te bewaren en er staat nog niets.
  const isConcept = Boolean(concept) && !ingevuld && tekst === concept;

  const nietBewaard = !isConcept && tekst.trim() !== bewaardeTekst.trim();

  const samenvatting = isConcept ? "" : (tekst || bewaardeTekst).replace(/\s+/g, " ").trim();

  return { ingevuld, isConcept, nietBewaard, samenvatting };
}
