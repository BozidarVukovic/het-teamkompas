// Waar de pulsmeting staat, in cijfers en in woorden.
//
// Twee schermen vragen hetzelfde: het scherm waar je invult moet weten welke
// ronde openstaat, en de kaart boven de teamomgeving moet dat ook weten. Dat
// hoort op één plek te staan -- twee kopieën van dezelfde regel lopen uit
// elkaar zodra er één wordt bijgesteld.

import { DREMPEL, RONDE_IDS } from "./teamcheck.js";

/**
 * De ronde die openstaat.
 *
 * Staan er twee open, dan telt de laatste: dat is het meetmoment waar het team
 * nu in zit, en de eerdere is blijven openstaan omdat niemand hem sloot.
 * Staat er niets open, dan valt er niets in te vullen.
 */
export function openRonde(rondes, ids = RONDE_IDS) {
  if (!rondes) return "";
  for (let i = ids.length - 1; i >= 0; i -= 1) {
    const stand = rondes[ids[i]];
    if (stand && stand.status === "open") return ids[i];
  }
  return "";
}

/**
 * Wat er over de stand te zeggen valt, in één zin.
 *
 * Niet "4/9" in een balkje: een breuk zonder woorden laat de lezer zelf
 * uitzoeken of dat goed nieuws is. De drempel is wat telt -- daaronder is er
 * geen teambeeld, en dus is "nog twee te gaan" bruikbaarder dan een
 * percentage.
 */
export function standInWoorden({ ingevuld, totaal, drempel = DREMPEL }) {
  if (!totaal) return `${ingevuld} ${ingevuld === 1 ? "antwoord" : "antwoorden"} binnen.`;
  const zin = `${ingevuld} van de ${totaal} hebben ingevuld.`;
  if (ingevuld >= drempel) return `${zin} Het teambeeld staat klaar.`;
  const nog = drempel - ingevuld;
  return `${zin} Nog ${nog} te gaan voor het teambeeld zichtbaar wordt.`;
}
