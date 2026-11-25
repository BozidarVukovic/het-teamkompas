// Alle versies van het Leiderschapskompas.
//
// Een nieuwe ronde gebruikt altijd HUIDIGE_VERSIE. Een ronde die al loopt of
// is afgerond, houdt de versie waarmee hij begon: het versienummer staat in de
// ronde en hier zoeken we de bijbehorende inhoud op. Een afgerond rapport
// heeft die inhoud niet eens meer nodig -- het bewaart zijn eigen uitkomst.

import V1, { VERSIE_ID as V1_ID } from "./v1.js";

export const VERSIES = {
  [V1_ID]: V1,
};

export const HUIDIGE_VERSIE = V1_ID;

/** De inhoud bij een versienummer, of null als die versie niet (meer) bestaat. */
export function versie(id = HUIDIGE_VERSIE) {
  return VERSIES[id] || null;
}
