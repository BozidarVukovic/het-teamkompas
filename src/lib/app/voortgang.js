// Hoe compleet is een profiel?
//
// Eén plek waar dat wordt uitgerekend, zodat het startscherm en de profielpagina
// hetzelfde getal laten zien. Pure functie: geen React, geen database.
//
// Er zijn drie dingen die met een punt kunnen gebeuren:
//
//   1. ingevuld  — er staat een antwoord
//   2. nagelopen — jij hebt er zelf een regel bij gekozen
//   3. gedeeld   — je teamgenoten kunnen er rekening mee houden
//
// Alleen de eerste bepaalt het getal. Dat was anders: nalopen telde even zwaar
// mee, en dan stond wie zijn Insights-profiel overnam op vijftig procent
// terwijl alle twaalf punten er stonden. Twaalf keer klikken om een balk vol
// te maken, voordat de app ook maar iets had teruggegeven.
//
// Dat klopte toen een rapport nog een gok van een machine kon zijn. Bij de
// teams waar we mee werken is het dat niet: de profielen zijn op de teamdag
// met de mensen zelf besproken, en wat erin staat herkennen ze. Nalopen maakt
// het advies scherper -- het scheelt in hoe stellig een collega iets over je
// leest -- maar het is een verfijning en geen voorwaarde.
//
// Nalopen en delen staan daarom allebei naast het getal in plaats van erin.
// Een percentage dat pas vol is na vierentwintig handelingen leest als een
// opdracht; een percentage dat zegt of je punten er staan, zegt wat het moet
// zeggen.

import { KENMERK_IDS } from "../../data/app/kenmerken.js";
import { SECTIES } from "../../data/app/handleiding.js";
import { telKenmerken, sleutelVan } from "./telling.js";

// Alleen invullen. Nalopen en delen zijn stappen in de app, maar niet in dit
// getal; zie de kop van dit bestand.
export const STAPPEN_PER_KENMERK = 1;

export const TE_DOEN = ["ingevuld", "nagelopen", "gedeeld"];

/**
 * Vraagt dit kenmerk nog aandacht voor een bepaalde stap?
 *
 * Dezelfde vraag die het percentage beantwoordt, maar dan per punt — zodat de
 * knop "nalopen wat nog open staat" precies de punten toont die meetellen in
 * dat balkje. Anders zeggen het getal en de lijst iets anders.
 */
export function vraagtAandacht({ kenmerk, doen, sleutel = null }) {
  const ingevuld = Boolean(kenmerk && kenmerk.waarde && kenmerk.bevestigd !== "nee");
  if (doen === "ingevuld") return !ingevuld;
  if (doen === "nagelopen") return ingevuld && !kenmerk.bevestigd;
  if (doen === "gedeeld") {
    return ingevuld && Boolean(sleutel) && !(kenmerk.gedeeldMet || []).includes(sleutel);
  }
  return false;
}

export function bepaalVoortgang({
  kenmerken = [],
  actiefTeam = null,
  handleiding = {},
  ikBegeleid = false,
} = {}) {
  // Wat meetelt en wat gedeeld is, wordt op één plek bepaald; zie telling.js.
  // Deed elk scherm dat zelf, dan gaven ze verschillende getallen zodra er een
  // kenmerk in de opslag stond dat niet meer bestaat.
  const geteld = telKenmerken({ kenmerken, actiefTeam });
  const { ingevuld, nagelopen, van } = geteld;
  const gedeeld = geteld.aantalGedeeld;

  // Voor de lijst met wat er nog te doen is, is ook het rúwe kenmerk nodig —
  // ook een weggestreepte, want die vraagt nergens meer aandacht.
  const sleutel = sleutelVan(actiefTeam);
  const perId = {};
  (kenmerken || []).forEach((k) => {
    if (k && k.kenmerkId) perId[k.kenmerkId] = k;
  });
  const behaald = ingevuld;
  const totaal = van * STAPPEN_PER_KENMERK;
  const percentage = totaal === 0 ? 0 : Math.round((behaald / totaal) * 100);

  const secties = SECTIES.filter((s) => handleiding[s.id] && handleiding[s.id].tekst).length;

  const onderdelen = [
    {
      id: "ingevuld",
      label: "Ingevuld",
      aantal: ingevuld,
      van,
      telMee: true,
      uitleg: "Bij hoeveel van de twaalf punten staat een antwoord.",
      knop: "Invullen wat nog leeg is",
      naar: "/app/profiel?doen=ingevuld",
    },
    {
      id: "nagelopen",
      label: "Nagelopen",
      aantal: nagelopen,
      van,
      telMee: false,
      uitleg:
        "Hoeveel punten je zelf hebt nagelopen. Wat uit je Insights-profiel komt, staat er als "
        + "suggestie tot jij er een regel bij kiest. Je collega's lezen dat verschil terug in hun "
        + "advies: \"het profiel suggereert dat\" tegenover \"hij heeft aangegeven dat\". Dit telt "
        + "niet mee in de 100%: je punten staan er, nalopen maakt ze scherper.",
      knop: "Nalopen wat nog open staat",
      naar: "/app/profiel?doen=nagelopen",
    },
    // Delen hoort niet in de lijst als je dit team alleen begeleidt.
    ...(ikBegeleid
      ? []
      : [
          {
            id: "gedeeld",
            label: "Gedeeld",
            aantal: gedeeld,
            van,
            telMee: false,
            uitleg:
              "Hoeveel punten je teamgenoten kunnen zien. Hoe meer je deelt, hoe gerichter het advies dat zij over de samenwerking met jou krijgen. Dit telt niet mee in de 100%: privé houden is een keuze, geen onvoltooide stap.",
            knop: "Delen wat nog niet gedeeld is",
            naar: "/app/profiel?doen=gedeeld",
          },
        ]),
  ];

  // "Open" is wat je nú kunt doen, niet wat er rekenkundig nog ontbreekt. Je
  // kunt geen punt bevestigen dat nog niet is ingevuld; zou dat wel meetellen,
  // dan zou de knop twaalf beloven en de lijst er vier tonen.
  onderdelen.forEach((o) => {
    o.open = KENMERK_IDS.filter((id) =>
      vraagtAandacht({ kenmerk: perId[id], doen: o.id, sleutel })
    ).length;
    o.klaar = o.aantal >= o.van;
  });

  const volgende = onderdelen.find((o) => o.open > 0) || null;

  return {
    percentage,
    behaald,
    totaal,
    van,
    ingevuld,
    nagelopen,
    gedeeld,
    ikBegeleid,
    compleet: behaald === totaal,
    onderdelen,
    volgende,
    handleidingSecties: secties,
    handleidingVan: SECTIES.length,
  };
}

/** Eén korte zin over waar je staat. */
export function voortgangInEenZin(voortgang) {
  if (!voortgang || voortgang.percentage === 0) return "Je profiel is nog leeg.";
  if (voortgang.compleet) {
    if (voortgang.ikBegeleid) {
      return "Je profiel is compleet. Je begeleidt dit team, dus je deelt er zelf niets mee.";
    }
    return voortgang.gedeeld >= voortgang.van
      ? "Je profiel is compleet en je deelt alles met je team."
      : `Je profiel is compleet. Je deelt er ${voortgang.gedeeld} van de ${voortgang.van} met je team.`;
  }
  if (voortgang.ingevuld < voortgang.van) {
    return `Er staat bij ${voortgang.ingevuld} van de ${voortgang.van} punten een antwoord.`;
  }
  if (voortgang.nagelopen < voortgang.van) {
    return `Alles is ingevuld. Je hebt ${voortgang.nagelopen} van de ${voortgang.van} punten zelf nagelopen.`;
  }
  return `Alles is ingevuld en nagelopen. Je deelt er ${voortgang.gedeeld} van de ${voortgang.van}.`;
}
