// Vragen die de hulpchat niet kon beantwoorden.
//
// Zonder deze lijst blijven we raden wat mensen typen. De bibliotheek in
// hulpantwoorden.js dekt wat wíj konden bedenken; wat er werkelijk gevraagd
// wordt, weet alleen een gebruiker. Elke misser is een antwoord dat er nog
// niet is.
//
// Wat er wordt vastgelegd: de vraag, het scherm waar hij werd gesteld, en wat
// de chat er het dichtst bij vond. Wat er NIET wordt vastgelegd: geen uid,
// geen naam, geen e-mailadres, geen team. Er is dus geen weg terug naar wie
// het vroeg, ook niet voor ons -- en dat staat met zoveel woorden onder het
// invoerveld, want iemand hoort te weten dat zijn vraag bewaard wordt.
//
// Mislukken mag. Een hulpchat die een foutmelding geeft omdat het loggen niet
// lukte, is erger dan een verloren regel in onze lijst.

import { addDoc, collection, getDocs, limit, orderBy, query, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

/** Langer dan dit is geen vraag meer maar een verhaal; we knippen het af. */
export const MAX_VRAAG = 300;

const hulpvragenCol = () => collection(db, "hulpvragen");

/**
 * Een onbeantwoorde vraag vastleggen.
 *
 * `gevonden` is wat de chat als dichtstbijzijnde zag ("bedoel-je" of
 * "onbekend"), zodat we achteraf verschil zien tussen een vraag die er net
 * naast zat en een onderwerp dat we helemaal missen.
 */
export async function meldOnbeantwoord({ vraag, scherm = "", gevonden = "" }) {
  const schoon = String(vraag || "").trim().slice(0, MAX_VRAAG);
  if (!schoon) return;
  try {
    await addDoc(hulpvragenCol(), {
      vraag: schoon,
      scherm: String(scherm || "").slice(0, 40),
      gevonden: String(gevonden || "").slice(0, 40),
      aangemaaktOp: serverTimestamp(),
    });
  } catch {
    // Stil. Zie de kop van dit bestand.
  }
}

/** De laatste onbeantwoorde vragen. Alleen de makers mogen deze lijst ophalen. */
export async function haalHulpvragen(hoeveel = 200) {
  const snap = await getDocs(query(hulpvragenCol(), orderBy("aangemaaktOp", "desc"), limit(hoeveel)));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

/**
 * Dezelfde vraag die vaker langskomt, is dringender dan een eenmalige.
 *
 * Groeperen op de kale tekst: kleine letters, zonder leestekens. Niet slimmer
 * dan dat, want wie de lijst leest ziet de varianten liever zelf.
 */
export function geteld(vragen = []) {
  const groepen = new Map();
  for (const v of vragen) {
    const sleutel = String(v.vraag || "").toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, "").replace(/\s+/g, " ").trim();
    if (!sleutel) continue;
    const bestaand = groepen.get(sleutel);
    if (bestaand) {
      bestaand.aantal += 1;
      if (!bestaand.schermen.includes(v.scherm)) bestaand.schermen.push(v.scherm);
    } else {
      groepen.set(sleutel, { vraag: v.vraag, aantal: 1, schermen: [v.scherm].filter(Boolean), gevonden: v.gevonden });
    }
  }
  return [...groepen.values()].sort((a, b) => b.aantal - a.aantal || a.vraag.localeCompare(b.vraag));
}
