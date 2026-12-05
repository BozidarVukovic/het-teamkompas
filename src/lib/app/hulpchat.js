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
import { maakZoeker, normaliseer } from "./zoeken.js";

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

/* ---------------------------------------------------------------- zoeken */

// Het wegen en rangschikken staat in zoeken.js, want de adviseur in
// Samenwerken doet precies hetzelfde kunstje met een getypte vraag. Hier staat
// alleen wat eigen is aan de hulpchat: waarop een antwoord te vinden is, en
// welk domein bij welk scherm hoort.

const sleutelsVan = (antwoord) => [...(antwoord.vraagt || []), ...(antwoord.woorden || [])];

const zoek = maakZoeker({
  items: ANTWOORDEN,
  sleutels: sleutelsVan,
  groep: (a) => a.domein,
  canoniek: (a) => (a.vraagt || [])[0] || "",
  id: (a) => a.id,
});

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

/** De antwoorden op volgorde van hoe goed ze passen. */
export function rangschik(vraag, context) {
  const ctx = context || maakContext({});
  const domein = DOMEIN_VAN_SCHERM[ctx.scherm] || null;
  return zoek(vraag, { bonus: (a) => (domein && domein === a.domein ? 1 : 0) }).map((r) => ({
    antwoord: r.item,
    punten: r.punten,
    gelijkenis: r.gelijkenis,
  }));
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
