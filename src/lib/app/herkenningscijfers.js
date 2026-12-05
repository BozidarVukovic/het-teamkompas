// Hoe vaak de adviseur een vraag thuisbrengt.
//
// Bij de hulpchat weten we wat we missen, want daar leggen we de vraag vast.
// Hier kan dat niet: wat iemand bij Samenwerken typt gaat over een collega, en
// dat hoort nergens te belanden. Maar zonder enig cijfer weten we na de pilot
// alleen wat Dennis zich herinnert.
//
// Dus leggen we niet de vraag vast maar de uitkomst. Per gestelde vraag één
// regel: hoe de herkenning uitpakte, welke situatie eruit kwam, en of de
// gebruiker daar ook mee verder ging. Daarmee is te zien of de zestien
// onderwerpen dekken wat mensen brengen, zonder dat er één woord van iemand
// wordt bewaard.
//
// Wat er NIET in gaat: de getypte tekst, een uid, een naam, een team, en de
// veiligheidsroute. Dat laatste met opzet. Op dat scherm staat dat deze
// omgeving daar niets van vastlegt, en dan is zelfs een teller te veel.
//
// Mislukken mag. Een adviseur die blijft hangen omdat een telling niet lukte,
// is erger dan een gat in onze cijfers.

import { addDoc, collection, getDocs, limit, orderBy, query, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import { SITUATIE_IDS } from "../../data/app/situaties";
import { UITKOMSTEN } from "./herkenningstelling";

export { cijfers, UITKOMSTEN } from "./herkenningstelling";

const col = () => collection(db, "adviesherkenning");

/**
 * Eén gestelde vraag, zoals hij afliep.
 *
 * @param uitkomst  hoe de herkenning uitpakte toen de gebruiker verderging
 * @param situatieId welke situatie het werd, of leeg als hij ermee stopte
 * @param stappen   hoeveel keer er is doorgevraagd (0, 1 of 2)
 */
export async function meldHerkenning({ uitkomst, situatieId = "", stappen = 0 }) {
  if (!UITKOMSTEN.includes(uitkomst)) return;
  // Alleen een id uit de vaste lijst; nooit iets dat van een gebruiker komt.
  const situatie = SITUATIE_IDS.includes(situatieId) ? situatieId : "";
  try {
    await addDoc(col(), {
      uitkomst,
      situatieId: situatie,
      stappen: Math.max(0, Math.min(2, Number(stappen) || 0)),
      aangemaaktOp: serverTimestamp(),
    });
  } catch {
    // Stil. Zie de kop van dit bestand.
  }
}

/** De laatste regels. Alleen de makers mogen deze lijst ophalen. */
export async function haalHerkenningen(hoeveel = 500) {
  const snap = await getDocs(query(col(), orderBy("aangemaaktOp", "desc"), limit(hoeveel)));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}
