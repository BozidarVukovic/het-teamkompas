// Van een getypte zin naar het onderwerp dat erbij hoort.
//
// Twee plekken in de app doen hetzelfde kunstje. De hulpchat zoekt bij een
// vraag het antwoord dat erover gaat; de adviseur zoekt bij "ik moet steeds
// achter afspraken aan" de situatie die erbij past. Dat is één probleem, en
// het hoort op één plek te staan -- twee zoekers die uit elkaar lopen is de
// zekerste manier om de ene wel en de andere niet te laten werken.
//
// Hoe het werkt, in het kort:
//
//   Een onderwerp draagt een rijtje sleutels: hele zinnen zoals mensen ze
//   stellen, en losse trefwoorden met synoniemen. Een hele sleutelzin die
//   terugkomt telt het zwaarst. Losse woorden tellen mee tot een plafond,
//   zodat een lange trefwoordenlijst niet vanzelf wint van een kort en
//   precies onderwerp.
//
//   Ieder woord weegt naar zeldzaamheid, geteld over de groepen waarin het
//   voorkomt en niet over losse onderwerpen: "insights" wijst scherp, "team"
//   staat overal. Zo hoeft niemand met de hand gewichten bij te houden.
//
//   Eén tikfout mag. Bij een gelijke stand wint het onderwerp waarvan de
//   eigen openingszin het meest op de vraag lijkt; daar tellen de kleine
//   woorden wél mee, want dat is het verschil tussen "hoe log ik in" en "hoe
//   log ik uit".
//
// Wat deze module niet doet: beslissen. Ze geeft een ranglijst met punten
// terug. Waar de drempel ligt en wat er gebeurt als niets die haalt, is een
// keuze van de aanroeper, want die verschilt per plek.

/** Woorden die in elke zin kunnen staan en dus niets onderscheiden. */
export const STOPWOORDEN = new Set([
  "de", "het", "een", "en", "of", "maar", "want", "dus", "als", "dan", "die", "dat", "deze", "dit",
  "ik", "je", "jij", "jou", "jouw", "mij", "mijn", "we", "wij", "ons", "onze", "ze", "zij", "hij",
  "hem", "haar", "hun", "er", "is", "ben", "bent", "zijn", "was", "wordt", "worden", "heb", "hebt",
  "heeft", "hebben", "had", "kan", "kun", "kunt", "kunnen", "kon", "mag", "moet", "moeten", "wil",
  "wilt", "willen", "zal", "zou", "gaan", "gaat", "ga", "doen", "doet", "doe", "met", "van", "voor",
  "naar", "bij", "aan", "op", "in", "uit", "om", "te", "ook", "nog", "iets",
  "wat", "hoe", "waar", "wie", "waarom", "wanneer", "welke", "hier", "daar", "nu", "al", "eens",
  "even", "graag", "weer", "zo", "heel", "erg", "veel", "meer", "maken", "maak", "zien", "weten",
]);

export function normaliseer(tekst) {
  return String(tekst || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function woordenVan(tekst) {
  return normaliseer(tekst)
    .split(" ")
    .filter((w) => w.length > 1 && !STOPWOORDEN.has(w));
}

/** Verschilt hooguit één teken: vangt de gewone typefout en het meervoud. */
export function bijnaGelijk(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  // Allebei lang genoeg, anders wordt "pasta" een treffer op "past".
  if (a.length < 5 || b.length < 5) return false;
  let i = 0;
  let j = 0;
  let fouten = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i += 1;
      j += 1;
      continue;
    }
    fouten += 1;
    if (fouten > 1) return false;
    if (a.length > b.length) i += 1;
    else if (b.length > a.length) j += 1;
    else {
      i += 1;
      j += 1;
    }
  }
  return fouten + (a.length - i) + (b.length - j) <= 1;
}

const komtVoor = (woord, gevraagd) => {
  if (gevraagd.has(woord)) return 1;
  for (const g of gevraagd) if (bijnaGelijk(woord, g)) return 0.5;
  return 0;
};

/** Het plafond voor losse trefwoorden; een hele zin hoort zwaarder te wegen. */
const LOSSE_WOORDEN_MAX = 4;

/**
 * Maak een zoeker over een vaste lijst onderwerpen.
 *
 * @param items     de onderwerpen
 * @param sleutels  (item) => zinnen en trefwoorden waarop het te vinden is
 * @param groep     (item) => waartoe het hoort; alleen om woorden te wegen
 * @param canoniek  (item) => de eigen openingszin, om een gelijke stand te breken
 * @param id        (item) => een stabiele sleutel, als laatste volgorde
 */
export function maakZoeker({ items, sleutels, groep = () => "", canoniek = () => "", id }) {
  // Eén keer uitgerekend: de lijst verandert niet tijdens het gebruik.
  const gewicht = (() => {
    const groepen = new Map();
    for (const item of items) {
      const uniek = new Set(sleutels(item).flatMap(woordenVan));
      for (const w of uniek) {
        if (!groepen.has(w)) groepen.set(w, new Set());
        groepen.get(w).add(groep(item));
      }
    }
    const uit = new Map();
    for (const [woord, waar] of groepen) {
      const n = waar.size;
      uit.set(woord, n <= 1 ? 2 : n <= 2 ? 1.5 : n <= 4 ? 1 : 0.5);
    }
    return uit;
  })();

  const gewichtVan = (woord) => gewicht.get(woord) || 1;

  const punten = (item, gevraagd, bonus) => {
    let besteZin = 0;
    let losseWoorden = 0;
    const geteld = new Set();

    for (const sleutel of sleutels(item)) {
      const woorden = woordenVan(sleutel);
      if (woorden.length === 0) continue;

      const treffers = woorden.map((w) => komtVoor(w, gevraagd));
      if (treffers.every((t) => t > 0)) {
        const zin = woorden.reduce((som, w, i) => som + gewichtVan(w) * treffers[i], 0) * 1.5;
        besteZin = Math.max(besteZin, zin);
      }

      woorden.forEach((w, i) => {
        if (treffers[i] > 0 && !geteld.has(w)) {
          geteld.add(w);
          losseWoorden += gewichtVan(w) * treffers[i];
        }
      });
    }

    const gevonden = besteZin + Math.min(LOSSE_WOORDEN_MAX, losseWoorden);
    return gevonden > 0 ? gevonden + bonus(item) : 0;
  };

  const gelijkenis = (item, ruw) => {
    const eigen = normaliseer(canoniek(item)).split(" ").filter(Boolean);
    if (eigen.length === 0) return 0;
    return eigen.filter((w) => ruw.has(w)).length / eigen.length;
  };

  /**
   * De onderwerpen op volgorde van hoe goed ze passen, zonder de nullen.
   * `bonus` geeft een kleine voorkeur mee, bijvoorbeeld voor het scherm waar
   * iemand staat. Hij telt alleen mee als er ook echt iets is gevonden.
   */
  return function rangschik(vraag, { bonus = () => 0 } = {}) {
    const gevraagd = new Set(woordenVan(vraag));
    if (gevraagd.size === 0) return [];
    const ruw = new Set(normaliseer(vraag).split(" ").filter(Boolean));
    return items
      .map((item) => ({ item, punten: punten(item, gevraagd, bonus), gelijkenis: gelijkenis(item, ruw) }))
      .filter((r) => r.punten > 0)
      .sort(
        (a, b) =>
          b.punten - a.punten
          || b.gelijkenis - a.gelijkenis
          || String(id(a.item)).localeCompare(String(id(b.item)))
      );
  };
}
