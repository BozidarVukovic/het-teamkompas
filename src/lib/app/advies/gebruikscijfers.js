/* ════════════════════════════════════════════ wat de adviezen doen

   De adviessessies werden al bewaard, maar nergens bekeken: haalAdviessessies
   stond in de code zonder dat iets het aanriep. Verzamelen zonder kijken is
   het slechtste van twee werelden -- je houdt gegevens bij en leert er niets
   van.

   Dit bestand rekent die sessies om naar een paar cijfers die één vraag
   beantwoorden: krijgen mensen steeds hetzelfde te lezen?

   Dat is te meten omdat de motor deterministisch is. Welke tekstblokken een
   advies toonde ligt vast in de blok-id's, en die zeggen niets over wie het
   advies ging -- dat wordt met opzet nergens bewaard.

   Eén eerlijkheid vooraf, die in de uitkomst hoort mee te wegen: herhaling
   wordt hier per gebruiker geteld, niet per collega. Twee collega's die op
   elkaar lijken leveren terecht dezelfde blokken op. De herhalingsgraad is dus
   een bovengrens, geen bewijs. Wat ernaast staat -- hoe vaak iemand zelf zei
   dat hij het al kende -- is dat wel. */

/** Oordelen die iemand over een advies kan geven. */
export const OORDEEL = {
  bruikbaar: "Hier kan ik mee verder",
  bekend: "Dit kende ik al",
  niet: "Niet bruikbaar",
};

const lijstVan = (sessies) => (Array.isArray(sessies) ? sessies : []).filter((s) => s && s.uid);

/** Het oordeel van één sessie, ook als die nog uit de tijd van ja/nee komt. */
export function oordeelVan(sessie) {
  if (!sessie) return null;
  if (sessie.reden === "bekend") return "bekend";
  if (sessie.bruikbaar === true) return "bruikbaar";
  if (sessie.bruikbaar === false) return "niet";
  return null;
}

/** Hoe vaak elk tekstblok is getoond, van vaak naar zelden. */
export function blokfrequentie(sessies) {
  const telling = new Map();
  lijstVan(sessies).forEach((s) => {
    (Array.isArray(s.blokken) ? s.blokken : []).forEach((id) => {
      if (typeof id === "string" && id) telling.set(id, (telling.get(id) || 0) + 1);
    });
  });
  return [...telling.entries()]
    .map(([id, aantal]) => ({ id, aantal }))
    .sort((a, b) => b.aantal - a.aantal || a.id.localeCompare(b.id));
}

/**
 * Hoeveel adviezen bestonden volledig uit blokken die deze gebruiker eerder al
 * had gezien.
 *
 * Een advies telt pas als herhaling wanneer er niets nieuws in stond. Twee van
 * de drie bekend is nog een advies met een nieuw punt erin.
 */
export function herhaling(sessies) {
  const perGebruiker = new Map();
  const geordend = lijstVan(sessies)
    .filter((s) => Array.isArray(s.blokken) && s.blokken.length)
    .sort((a, b) => String(a.opgevraagdOp || "").localeCompare(String(b.opgevraagdOp || "")));

  let herhaald = 0;
  geordend.forEach((s) => {
    const gezien = perGebruiker.get(s.uid) || new Set();
    if (s.blokken.every((id) => gezien.has(id))) herhaald += 1;
    s.blokken.forEach((id) => gezien.add(id));
    perGebruiker.set(s.uid, gezien);
  });

  return {
    gemeten: geordend.length,
    herhaald,
    aandeel: geordend.length ? herhaald / geordend.length : 0,
  };
}

/** Hoeveel adviezen iemand gemiddeld opvroeg, en hoeveel de fanatiekste. */
export function perGebruiker(sessies) {
  const telling = new Map();
  lijstVan(sessies).forEach((s) => telling.set(s.uid, (telling.get(s.uid) || 0) + 1));
  const aantallen = [...telling.values()].sort((a, b) => b - a);
  return {
    gebruikers: aantallen.length,
    gemiddeld: aantallen.length ? aantallen.reduce((a, b) => a + b, 0) / aantallen.length : 0,
    meeste: aantallen[0] || 0,
    // Na ongeveer vier vragen over dezelfde collega is alles een herschikking.
    // Wie daaroverheen gaat, loopt tegen het plafond aan.
    voorbijVier: aantallen.filter((n) => n > 4).length,
  };
}

/** Hoe vaak elke situatie werd gekozen. */
export function perSituatie(sessies) {
  const telling = new Map();
  lijstVan(sessies).forEach((s) => {
    const id = s.situatieId || "onbekend";
    telling.set(id, (telling.get(id) || 0) + 1);
  });
  return [...telling.entries()]
    .map(([id, aantal]) => ({ id, aantal }))
    .sort((a, b) => b.aantal - a.aantal || a.id.localeCompare(b.id));
}

/** De oordelen opgeteld, plus hoeveel adviezen er geen kregen. */
export function oordelen(sessies) {
  const uit = { bruikbaar: 0, bekend: 0, niet: 0, geen: 0 };
  lijstVan(sessies).forEach((s) => {
    const o = oordeelVan(s);
    uit[o || "geen"] += 1;
  });
  return uit;
}

/**
 * Alles bij elkaar, met de toelichtingen die mensen schreven.
 *
 * `genoegOmIetsTeZeggen` staat er bewust bij. Bij een handvol sessies is elk
 * percentage ruis, en een cijfer op een scherm nodigt uit om er een conclusie
 * aan te hangen die het niet kan dragen.
 */
export function cijfers(sessies) {
  const lijst = lijstVan(sessies);
  const metBlokken = lijst.filter((s) => Array.isArray(s.blokken) && s.blokken.length).length;
  return {
    aantal: lijst.length,
    metBlokken,
    gebruikers: perGebruiker(lijst),
    situaties: perSituatie(lijst),
    blokken: blokfrequentie(lijst),
    herhaling: herhaling(lijst),
    oordelen: oordelen(lijst),
    toelichtingen: lijst
      .filter((s) => typeof s.toelichting === "string" && s.toelichting.trim())
      .map((s) => ({ tekst: s.toelichting.trim(), situatieId: s.situatieId || null })),
    genoegOmIetsTeZeggen: lijst.length >= 25,
  };
}
