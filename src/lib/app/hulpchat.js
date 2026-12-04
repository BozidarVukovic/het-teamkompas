// De hulpchat: antwoorden uit de app zelf, niet uit een taalmodel.
//
// Dat is een keuze, geen beperking. Wat deze chat moet kunnen is iemand
// vertellen waar hij staat en wat zijn team ziet, en daar heeft de app de
// precieze getallen al van. Een model zou die getallen moeten krijgen en ze
// vervolgens kunnen afronden, verzinnen of verkeerd uitleggen -- bij een vraag
// als "wat ziet mijn team" is een antwoord dat er net naast zit erger dan geen
// antwoord. Bovendien gaat er zo niets de deur uit.
//
// De prijs ervan: deze chat begrijpt alleen waar hij op is voorbereid. Daarom
// eindigt elk onbekend antwoord bij het scherm waar je het zelf kunt zien, en
// nooit bij een gok.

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

/* ------------------------------------------------------------------ knoppen */

const NAAR_PUNT = (ctx) => ({
  label: "Ga naar het volgende punt",
  naar: (ctx.volgende && ctx.volgende.naar) || "/app/profiel?doen=nagelopen",
});

const NAAR_DELEN = { label: "Bekijk wat je deelt", naar: "/app/profiel?doen=gedeeld" };
const NAAR_HANDLEIDING = { label: "Naar mijn handleiding", naar: "/app/handleiding" };
const NAAR_GEGEVENS = { label: "Naar mijn gegevens", naar: "/app/gegevens" };
const NAAR_IK = { label: "Terug naar Ik", naar: "/app/ik" };

/* ------------------------------------------------------------- de antwoorden */

const telwoord = (n, enkel, meer) => `${n} ${n === 1 ? enkel : meer}`;

// Een teamnaam kan aan het begin van een zin staan. "je team" moet dan met een
// hoofdletter, "Thuis" heeft er al een.
const alsZinbegin = (woord) => String(woord || "").charAt(0).toUpperCase() + String(woord || "").slice(1);

/** Waar sta je, en wat is er nu te doen. */
function voortgangsantwoord(ctx) {
  if (ctx.van === 0) {
    return {
      tekst: "Je profiel is nog leeg. Je kunt je Insights-profiel uploaden of de twaalf punten zelf invullen.",
      knop: { label: "Naar mijn profiel", naar: "/app/profiel" },
    };
  }
  if (ctx.nagelopen < ctx.van) {
    return {
      tekst: `Je hebt ${ctx.nagelopen} van de ${ctx.van} punten nagelopen. Wil je verder met het volgende punt?`,
      knop: NAAR_PUNT(ctx),
    };
  }
  if (ctx.ikBegeleid) {
    return {
      tekst: `Je hebt alle ${ctx.van} punten nagelopen. Je begeleidt dit team, dus je deelt er zelf niets mee.`,
      knop: NAAR_IK,
    };
  }
  return {
    tekst: `Je hebt alle ${ctx.van} profielpunten nagelopen. Je team kan ${telwoord(ctx.gedeeld, "punt", "punten")} zien.`,
    knop: NAAR_DELEN,
  };
}

/** Wat ziet mijn team. */
function zichtbaarheidsantwoord(ctx) {
  if (ctx.ikBegeleid) {
    return {
      tekst: "Je begeleidt dit team en doet er zelf niet aan mee, dus je teamgenoten zien geen punten van jou.",
      knop: NAAR_IK,
    };
  }
  if (ctx.gedeeld === 0) {
    return {
      tekst: `Je deelt op dit moment niets, dus ${ctx.teamNaam} ziet nog geen punten van jou. Wat je deelt is altijd een leesbare zin, nooit een score of een etiket.`,
      knop: NAAR_DELEN,
    };
  }
  return {
    tekst: `${alsZinbegin(ctx.teamNaam)} kan ${telwoord(ctx.gedeeld, "punt", "punten")} van je zien, van de ${ctx.van}. Altijd als leesbare zin, nooit als score of etiket. Intrekken kan op elk moment.`,
    knop: NAAR_DELEN,
  };
}

// Elk onderwerp met de woorden waaraan je het herkent. Geen slimmigheid: wie
// iets vraagt wat hier niet bij staat, hoort dat te merken in plaats van een
// antwoord te krijgen dat toevallig ergens op lijkt.
// De volgorde telt: het eerste onderwerp waarvan een woord in de vraag staat,
// wint. Het specifieke staat daarom boven het algemene -- "kan ik het delen
// intrekken" gaat over intrekken, al komt het woord delen in beide voor.
const ONDERWERPEN = [
  {
    id: "voortgang",
    woorden: ["verder", "volgende", "wat nu", "waar ben ik", "hoever", "hoe ver", "nog te doen", "klaar", "af", "nagelopen", "nagekeken", "resterend"],
    antwoord: voortgangsantwoord,
  },
  {
    id: "delen-terugdraaien",
    woorden: ["intrekken", "terugdraaien", "ongedaan", "stoppen met delen", "niet meer delen", "uitvinken"],
    antwoord: () => ({
      tekst: "Dat kan op elk moment. Zet bij een punt het vinkje uit en je teamgenoten zien het direct niet meer. Alles tegelijk kan ook, met de knop Niets delen.",
      knop: NAAR_DELEN,
    }),
  },
  {
    id: "waarom-delen",
    woorden: ["waarom delen", "moet ik delen", "verplicht", "nut van delen", "waarom zou ik"],
    antwoord: (ctx) => ({
      tekst: `Delen is niet verplicht. Je teamgenoten krijgen alleen advies over de samenwerking met jou op basis van wat je deelt, dus hoe meer punten open staan, hoe gerichter dat advies. Je deelt er nu ${ctx.gedeeld} van de ${ctx.van}.`,
      knop: NAAR_DELEN,
    }),
  },
  {
    id: "zichtbaarheid",
    woorden: ["team zien", "ziet mijn team", "wat ziet", "zichtbaar", "wie ziet", "anderen zien", "gedeeld", "deel ik", "delen", "privé", "prive", "geheim"],
    antwoord: zichtbaarheidsantwoord,
  },
  {
    id: "punten",
    woorden: ["wat is een punt", "profielpunt", "twaalf punten", "12 punten", "waar gaan de punten over", "wat moet ik invullen"],
    antwoord: () => ({
      tekst: "De twaalf punten gaan over hoe jij werkt en samenwerkt: je tempo bij besluiten, hoe je feedback het liefst krijgt, waar je energie van krijgt. Per punt kies je de regel die het beste bij je past. Herken je je in geen van de drie, dan laat je het punt leeg.",
      knop: { label: "Naar de punten", naar: "/app/profiel" },
    }),
  },
  {
    id: "insights",
    woorden: ["insights", "rapport", "pdf", "discovery", "kleuren", "upload"],
    antwoord: () => ({
      tekst: "Je Insights-rapport wordt gebruikt om de twaalf punten alvast in te vullen; het bestand zelf wordt niet bewaard. Wat eruit komt is een suggestie tot jij er zelf een regel bij kiest.",
      knop: { label: "Naar mijn profiel", naar: "/app/profiel" },
    }),
  },
  {
    id: "handleiding",
    woorden: ["handleiding", "eigen woorden", "zelf schrijven", "hand-in-handleiding"],
    antwoord: () => ({
      tekst: "Je handleiding is optioneel: tien korte stukjes in je eigen woorden. Er staat al een concept op basis van je profiel; je past het aan en bewaart het. Ook daar bepaal je zelf wat je deelt.",
      knop: NAAR_HANDLEIDING,
    }),
  },
  {
    id: "gegevens",
    woorden: ["gegevens", "verwijderen", "downloaden", "meenemen", "bewaard", "avg", "privacy"],
    antwoord: () => ({
      tekst: "Onder Mijn gegevens staat precies wat er van je bewaard wordt. Je kunt het daar downloaden als pagina, en alles in één keer laten verwijderen.",
      knop: NAAR_GEGEVENS,
    }),
  },
  {
    id: "beheerder",
    woorden: ["beheerder", "baas", "leidinggevende", "werkgever", "hr"],
    antwoord: () => ({
      tekst: "Ook een beheerder ziet alleen wat jij deelt. Je profiel zelf is van jou; daar kan niemand anders in kijken, ook degene niet die het team beheert.",
      knop: NAAR_DELEN,
    }),
  },
];

const normaliseer = (tekst) =>
  String(tekst || "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

/**
 * Het antwoord op een getypte vraag.
 *
 * Geeft altijd iets terug. Weet de chat het niet, dan zegt hij dat en wijst hij
 * naar het scherm waar je het zelf kunt zien; dat is beter dan een antwoord dat
 * er net naast zit.
 */
export function beantwoord(vraag, context) {
  const ctx = context || maakContext({});
  const tekst = normaliseer(vraag);
  if (!tekst) {
    return { id: "leeg", tekst: "Stel je vraag maar, of kies een van de voorbeelden hierboven." };
  }

  const gevonden = ONDERWERPEN.find((o) => o.woorden.some((w) => tekst.includes(normaliseer(w))));
  if (gevonden) {
    return { id: gevonden.id, ...gevonden.antwoord(ctx) };
  }

  return {
    id: "onbekend",
    tekst: "Daar weet ik niet genoeg van om je een goed antwoord te geven. Op je profiel zie je per punt wat je hebt ingevuld en wie het kan zien.",
    knop: { label: "Naar mijn profiel", naar: "/app/profiel" },
  };
}

/** Twee voorbeelden per scherm, passend bij waar je staat. */
export function voorbeeldvragen(context) {
  const ctx = context || maakContext({});
  if (ctx.scherm === "delen") {
    return ["Wat ziet mijn team?", "Kan ik het delen weer intrekken?"];
  }
  return ["Waar ga ik verder?", "Wat ziet mijn team?"];
}

/** De eerste zin als je de chat opent. */
export function begroeting(context) {
  const ctx = context || maakContext({});
  if (ctx.scherm === "delen") {
    return "Ik kan je vertellen wat je team van je ziet en hoe je dat aanpast.";
  }
  return "Ik kan je helpen met je profiel: waar je gebleven bent, en wat je team van je ziet.";
}
