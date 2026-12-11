// Wat dit toestel kan, en wat niet.
//
// Eén vraag voorlopig: zit iemand op een telefoon? Dat is geen nieuwsgierigheid
// maar noodzaak. Een bestand kiezen is op een werktelefoon lang niet altijd
// mogelijk: een telefoon die de werkgever beheert, scheidt de beheerde apps van
// de rest, en dan kan de browser niet bij de map waar je pdf staat. Bij Evides
// loopt het daar stuk. Het scherm wees ondertussen opgewekt de weg naar een
// upload die niet gaat lukken, en dat kost iemand een kwartier voordat hij
// doorheeft dat het niet aan hem ligt.
//
// We vragen niet naar het soort apparaat maar naar twee dingen tegelijk: een
// aanraakscherm én weinig breedte. Een iPad met toetsenbord en een laptop met
// aanraakscherm vallen daarmee af, en die kunnen een pdf ook gewoon kiezen.
// Een tablet in portret valt er soms wel onder; dat is de goede kant om fout
// te zitten, want de regel die we tonen is een waarschuwing en geen slot.

/** Breder dan dit is geen telefoon meer. */
export const TELEFOONBREEDTE = 820;

export function isTelefoon(venster = typeof window === "undefined" ? null : window) {
  if (!venster) return false;

  const breed = typeof venster.innerWidth === "number" ? venster.innerWidth : 0;
  if (!breed || breed > TELEFOONBREEDTE) return false;

  if (venster.matchMedia) {
    try {
      return venster.matchMedia("(pointer: coarse)").matches;
    } catch {
      /* oude browser: dan de ruwere vraag hieronder */
    }
  }
  return "ontouchstart" in venster || Boolean(venster.navigator && venster.navigator.maxTouchPoints > 0);
}
