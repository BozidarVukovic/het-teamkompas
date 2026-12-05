// De hulpchat: antwoorden uit de app zelf, niet uit een taalmodel.
//
// Dat is een keuze, geen beperking. Wat deze chat moet kunnen is iemand
// vertellen hoe deze omgeving werkt en waar hij staat, en dat weet de app
// precies. Een model zou die getallen moeten krijgen en ze vervolgens kunnen
// afronden, verzinnen of verkeerd uitleggen; bij een vraag als "wat ziet mijn
// team" is een antwoord dat er net naast zit erger dan geen antwoord. Bovendien
// gaat er zo niets de deur uit en kost het niets.
//
// De prijs ervan is dekking, en daar zit het werk. De antwoorden staan in
// hulpantwoorden.js, voor de hele app en niet per scherm: wie bij zijn profiel
// staat en zich afvraagt hoe advies vragen werkt, hoort antwoord te krijgen.
//
// Herkennen gaat op punten en niet op de eerste treffer die langskomt. Een
// trefwoord dat maar bij één antwoord voorkomt weegt zwaarder dan een woord
// als "team", dat overal in staat; dat gewicht wordt hieronder één keer
// uitgerekend. Haalt niets de drempel, dan volgt "Bedoel je dit?" met de drie
// beste onderwerpen -- nooit een gok, en nooit een doodlopend eind.

import { ANTWOORDEN, NAAR, antwoordMet } from "../../data/app/hulpantwoorden.js";

/** Wat de chat van je weet. Meer dan dit krijgt hij niet. */
export function maakContext({ voortgang = null, scherm = "profiel", teamNaam = "" } = {}) {
  const v = voortgang || {};
  return {
    scherm,
    teamNaam: teamNaam || "je team",
    van: v.van || 0,
    ingevuld: v.ingevuld || 0,
    nagelopen: v.nagelopen || 0,
    gedeeld: v.gedeeld || 0,
    compleet: Boolean(v.compleet),
    ikBegeleid: Boolean(v.ikBegeleid),
    // Alleen waar de volgende stap heen gaat, niet wat erin staat.
    volgende: v.volgende ? { id: v.volgende.id, naar: v.volgende.naar, open: v.volgende.open } : null,
  };
}

/* ------------------------------------------------------- woorden en gewicht */

// Woorden die in elke vraag kunnen staan en dus niets onderscheiden.
const STOPWOORDEN = new Set([
  "de", "het", "een", "en", "of", "maar", "want", "dus", "als", "dan", "die", "dat", "deze", "dit",
  "ik", "je", "jij", "jou", "jouw", "mij", "mijn", "we", "wij", "ons", "onze", "ze", "zij", "hij",
  "hem", "haar", "hun", "er", "is", "ben", "bent", "zijn", "was", "wordt", "worden", "heb", "hebt",
  "heeft", "hebben", "had", "kan", "kun", "kunt", "kunnen", "kon", "mag", "moet", "moeten", "wil",
  "wilt", "willen", "zal", "zou", "gaan", "gaat", "ga", "doen", "doet", "doe", "met", "van", "voor",
  "naar", "bij", "aan", "op", "in", "uit", "om", "te", "ook", "nog", "iets",
  "wat", "hoe", "waar", "wie", "waarom", "wanneer", "welke", "hier", "daar", "nu", "al", "eens",
  "even", "graag", "weer", "zo", "heel", "erg", "veel", "meer", "maken", "maak", "zien", "weten",
]);

const normaliseer = (tekst) =>
  String(tekst || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

const woordenVan = (tekst) =>
  normaliseer(tekst)
    .split(" ")
    .filter((w) => w.length > 1 && !STOPWOORDEN.has(w));

/** Alles waarop een antwoord te vinden is: zijn voorbeeldvragen en trefwoorden. */
const sleutelsVan = (antwoord) => [...(antwoord.vraagt || []), ...(antwoord.woorden || [])];

// Hoe zeldzamer een woord, hoe meer het zegt. Geteld over domeinen en niet over
// losse antwoorden: "handleiding" staat in zes antwoorden maar gaat telkens
// over hetzelfde onderwerp en wijst dus scherp, terwijl "team" overal opduikt.
// Eén keer uitgerekend bij het laden; de bibliotheek verandert niet tijdens
// het gebruik.
const GEWICHT = (() => {
  const domeinen = new Map();
  for (const a of ANTWOORDEN) {
    const uniek = new Set(sleutelsVan(a).flatMap(woordenVan));
    for (const w of uniek) {
      if (!domeinen.has(w)) domeinen.set(w, new Set());
      domeinen.get(w).add(a.domein);
    }
  }
  const uit = new Map();
  for (const [woord, waar] of domeinen) {
    const n = waar.size;
    uit.set(woord, n <= 1 ? 2 : n <= 2 ? 1.5 : n <= 4 ? 1 : 0.5);
  }
  return uit;
})();

const gewichtVan = (woord) => GEWICHT.get(woord) || 1;

/** Verschilt hooguit één teken: vangt de gewone typefout en het meervoud. */
function bijnaGelijk(a, b) {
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

/** Welk domein hoort bij het scherm waar je staat. Alleen om bij twijfel te wegen. */
const DOMEIN_VAN_SCHERM = {
  profiel: "profiel",
  delen: "delen",
  handleiding: "handleiding",
  ik: "profiel",
  gegevens: "gegevens",
  samenwerken: "advies",
  hulp: "advies",
  team: "team",
  teambeeld: "team",
  teamomgeving: "omgeving",
  doelen: "doelen",
  start: "product",
};

/** De drempel waaronder we niet antwoorden maar voorstellen. */
export const DREMPEL = 3;

/**
 * Hoe goed past dit antwoord bij deze vraag?
 *
 * Een hele voorbeeldvraag die terugkomt telt het zwaarst; losse trefwoorden
 * tellen mee tot een plafond, zodat een lange trefwoordenlijst niet vanzelf
 * wint van een kort en precies antwoord.
 */
function score(antwoord, gevraagd, ctx) {
  let besteZin = 0;
  let losseWoorden = 0;
  const geteld = new Set();

  for (const sleutel of sleutelsVan(antwoord)) {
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

  const domein = DOMEIN_VAN_SCHERM[ctx.scherm] || null;
  const bonus = domein && domein === antwoord.domein ? 1 : 0;
  return besteZin + Math.min(4, losseWoorden) + (besteZin + losseWoorden > 0 ? bonus : 0);
}

/**
 * Hoeveel woorden deelt de vraag met de openingsvraag van dit antwoord?
 *
 * Hier tellen de kleine woorden wél mee, want juist daar zit het verschil
 * tussen "hoe log ik in" en "hoe log ik uit". Alleen gebruikt om een gelijke
 * stand te breken; als eerste maat is het te grof.
 */
function gelijkenis(antwoord, ruw) {
  const eigen = normaliseer((antwoord.vraagt || [])[0] || "").split(" ").filter(Boolean);
  if (eigen.length === 0) return 0;
  const gedeeld = eigen.filter((w) => ruw.has(w)).length;
  return gedeeld / eigen.length;
}

/** De antwoorden op volgorde van hoe goed ze passen. */
export function rangschik(vraag, context) {
  const ctx = context || maakContext({});
  const gevraagd = new Set(woordenVan(vraag));
  if (gevraagd.size === 0) return [];
  const ruw = new Set(normaliseer(vraag).split(" ").filter(Boolean));
  return ANTWOORDEN.map((a) => ({
    antwoord: a,
    punten: score(a, gevraagd, ctx),
    gelijkenis: gelijkenis(a, ruw),
  }))
    .filter((r) => r.punten > 0)
    .sort(
      (a, b) =>
        b.punten - a.punten
        || b.gelijkenis - a.gelijkenis
        || a.antwoord.id.localeCompare(b.antwoord.id)
    );
}

const alsTekst = (veld, ctx) => (typeof veld === "function" ? veld(ctx) : veld);

/** Een antwoord uit de bibliotheek, klaar om te tonen. */
function toon(antwoord, ctx) {
  return {
    id: antwoord.id,
    tekst: alsTekst(antwoord.tekst, ctx),
    knop: alsTekst(antwoord.knop, ctx) || null,
    verder: (antwoord.verder || [])
      .map((id) => antwoordMet(id))
      .filter(Boolean)
      .map((a) => (a.vraagt && a.vraagt[0]) || null)
      .filter(Boolean),
  };
}

/**
 * Het antwoord op een getypte vraag.
 *
 * Geeft altijd iets terug. Haalt niets de drempel, dan komen de drie onderwerpen
 * die er het dichtst bij zaten als vraag terug -- een gebruiker die het anders
 * formuleert dan wij, komt er zo alsnog. Pas als er werkelijk niets in de buurt
 * komt, zegt de chat dat eerlijk en wijst hij naar wie het wél weet.
 */
export function beantwoord(vraag, context) {
  const ctx = context || maakContext({});
  if (!normaliseer(vraag)) {
    return { id: "leeg", tekst: "Stel je vraag maar, of kies een van de voorbeelden hierboven.", verder: [] };
  }

  const ranglijst = rangschik(vraag, ctx);
  const beste = ranglijst[0];

  if (beste && beste.punten >= DREMPEL) {
    return toon(beste.antwoord, ctx);
  }

  const dichtbij = ranglijst.slice(0, 3).map((r) => r.antwoord.vraagt[0]);
  if (dichtbij.length > 0) {
    return {
      id: "bedoel-je",
      onzeker: true,
      tekst: dichtbij.length === 1
        ? "Ik weet niet zeker of ik je vraag goed begrijp. Bedoel je dit?"
        : "Ik weet niet zeker of ik je vraag goed begrijp. Bedoel je een van deze?",
      verder: dichtbij,
    };
  }

  return {
    id: "onbekend",
    onzeker: true,
    tekst: "Hier weet ik niets over. Ik ken deze omgeving: je profiel, wat je deelt, advies vragen, je team, de teamomgeving en je gegevens. Gaat je vraag over iets anders, dan weet degene die het team beheert vaak meer.",
    knop: NAAR.team,
    verder: voorbeeldvragen(ctx),
  };
}

/* ------------------------------------------------- openingszin en voorbeelden */

const VOORBEELDEN = {
  profiel: ["Waar ga ik verder?", "Wat ziet mijn team van mij?", "Hoe vraag ik advies over een samenwerking?"],
  delen: ["Wat ziet mijn team van mij?", "Kan ik het delen weer intrekken?", "Waarom zou ik iets delen?"],
  handleiding: ["Er staat al tekst in mijn handleiding, van wie is die?", "Wie leest mijn handleiding?"],
  ik: ["Waar ga ik verder?", "Hoe vraag ik advies over een samenwerking?", "Wat wordt er van mij bewaard?"],
  samenwerken: ["Waar is het advies op gebaseerd?", "Welke situaties kan ik kiezen?", "Weet mijn collega dat ik advies over hem heb gevraagd?"],
  hulp: ["Hoe vind ik wie mij met een taak kan helpen?", "Hoe vraag ik advies over een samenwerking?"],
  team: ["Hoe nodig ik een collega uit?", "Wat mag een beheerder?", "Wat is een toegevoegd profiel?"],
  teambeeld: ["Wat staat er in ons teambeeld?", "Waarom staat er nog niets in ons teambeeld?"],
  teamomgeving: ["Wat is de teamcheck?", "Waar vind ik de documenten van onze teamdag?"],
  doelen: ["Wat zijn kwartaaldoelen?", "Wie ziet mijn kwartaaldoelen?"],
  gegevens: ["Wat wordt er van mij bewaard?", "Kan ik mijn gegevens meenemen?"],
  start: ["Hoe vraag ik advies over een samenwerking?", "Waar ga ik verder?", "Wat is Mijn Teamkompas eigenlijk?"],
};

/** Drie voorbeelden, passend bij waar je staat. */
export function voorbeeldvragen(context) {
  const ctx = context || maakContext({});
  return VOORBEELDEN[ctx.scherm] || VOORBEELDEN.start;
}

const BEGROETINGEN = {
  profiel: "Ik kan je helpen met je profiel: waar je gebleven bent, en wat je team van je ziet.",
  delen: "Ik kan je vertellen wat je team van je ziet en hoe je dat aanpast.",
  handleiding: "Ik kan je helpen met je handleiding: waar de tekst vandaan komt en wie hem leest.",
  samenwerken: "Ik kan je vertellen hoe advies vragen werkt en waar het advies op rust.",
  hulp: "Ik kan je vertellen hoe je vindt wie met je mee kan denken.",
  team: "Ik kan je helpen met je team: uitnodigen, rollen, en toegevoegde profielen.",
  teamomgeving: "Ik kan je vertellen wat er in de teamomgeving staat en hoe de teamcheck werkt.",
  doelen: "Ik kan je helpen met je kwartaaldoelen: wat je deelt en hoeveel ruimte je hebt.",
  gegevens: "Ik kan je vertellen wat er van je bewaard wordt, en hoe je het meeneemt of weghaalt.",
};

/** De eerste zin als je de chat opent. */
export function begroeting(context) {
  const ctx = context || maakContext({});
  return (
    BEGROETINGEN[ctx.scherm]
    || "Vraag me gerust iets over deze omgeving: je profiel, wat je deelt, advies vragen, je team of je gegevens."
  );
}
