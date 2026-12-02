/* ═══════════════════════════════════════ wat je al eerder las

   Over één collega kan de regelmotor een begrensd aantal dingen zeggen: één
   tekst per kenmerk. Elk advies toont er drie. Na een paar vragen over
   dezelfde collega is alles wat volgt een herschikking van zinnen die je al
   kent, en dat is het moment waarop iemand denkt dat de app niets nieuws meer
   weet.

   Dat is eerlijker om te benoemen dan te verbergen. Wie leest "deze twee
   punten kreeg je eerder ook" weet waar hij aan toe is; wie het zelf moet
   ontdekken, concludeert dat het ding niet werkt.

   Waarom dit op het apparaat staat en niet in de database: om herhaling per
   collega te herkennen moet je onthouden over wie een advies ging, en juist
   dat wordt met opzet nergens bewaard -- een adviessessie legt vast dát er
   advies is gevraagd en bij welke situatie, nooit over wie. Die regel staat in
   firestore.rules met reden: zou een leidinggevende kunnen zien wie waarover
   advies vroeg, dan vraagt niemand nog advies over wat er echt speelt.

   Hier blijft het binnen de browser van de gebruiker zelf. Het verhuist niet
   mee naar een ander apparaat, en dat is een prijs die deze functie waard is:
   een geheugensteun hoort niet zwaarder te wegen dan de belofte eronder. */

const SLEUTEL = "tk-eerder-gezien";
const MAX_BLOKKEN = 40;
const MAX_COLLEGAS = 25;

/** De blok-id's uit een advies, in de vorm die de verschillende soorten geven. */
export function blokIdsVan(uitkomst) {
  const blokken = (uitkomst && (uitkomst.blokken || uitkomst.uiteen)) || [];
  return blokken
    .map((b) => (b && (b.id || b.kenmerkId)) || null)
    .filter((id) => typeof id === "string" && id);
}

function lees(opslag) {
  try {
    const rauw = opslag.getItem(SLEUTEL);
    const uit = rauw ? JSON.parse(rauw) : {};
    return uit && typeof uit === "object" && !Array.isArray(uit) ? uit : {};
  } catch {
    // Privémodus, geblokkeerde opslag of iets onleesbaars: dan is er geen
    // geschiedenis. Dat mag het advies zelf nooit in de weg zitten.
    return {};
  }
}

function schrijf(opslag, alles) {
  try {
    // Niet eindeloos laten groeien: de laatste collega's zijn de enige die er
    // nog toe doen, en dit is een geheugensteun en geen archief.
    const sleutels = Object.keys(alles);
    const bewaar = sleutels.length > MAX_COLLEGAS
      ? Object.fromEntries(sleutels.slice(-MAX_COLLEGAS).map((k) => [k, alles[k]]))
      : alles;
    opslag.setItem(SLEUTEL, JSON.stringify(bewaar));
  } catch {
    /* vol of geweigerd: dan onthoudt hij het niet, en verder gaat alles door */
  }
}

/**
 * Vergelijkt dit advies met wat deze collega eerder opleverde, en onthoudt het.
 *
 * Geeft terug welke blokken nieuw zijn en welke niet, of null wanneer er niets
 * zinnigs te zeggen valt -- bij het eerste advies over iemand is "je zag dit
 * nog niet eerder" geen mededeling.
 *
 * @param {string} sleutel  iets dat deze collega aanwijst binnen dit apparaat
 * @param {string[]} blokken  de blok-id's van het advies van nu
 * @param {Storage} opslag  injecteerbaar voor de test
 */
export function vergelijkMetEerder(sleutel, blokken, opslag = globalThis.localStorage) {
  const ids = (Array.isArray(blokken) ? blokken : []).filter((id) => typeof id === "string" && id);
  if (!sleutel || !ids.length || !opslag) return null;

  const alles = lees(opslag);
  const eerder = Array.isArray(alles[sleutel]) ? alles[sleutel] : [];
  const gezien = new Set(eerder);

  const bekend = ids.filter((id) => gezien.has(id));
  const nieuw = ids.filter((id) => !gezien.has(id));

  alles[sleutel] = [...eerder, ...nieuw].slice(-MAX_BLOKKEN);
  schrijf(opslag, alles);

  if (!eerder.length || !bekend.length) return null;
  return { bekend, nieuw, allesBekend: nieuw.length === 0, aantalEerder: eerder.length };
}

/** Alles vergeten. Hoort bij het wissen van je eigen gegevens. */
export function vergeetEerderGezien(opslag = globalThis.localStorage) {
  try {
    if (opslag) opslag.removeItem(SLEUTEL);
  } catch {
    /* niets te wissen is ook goed */
  }
}
