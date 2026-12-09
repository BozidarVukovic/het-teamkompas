// De adviesmotor achter "Genereer advies" in de beheeromgeving.
//
// Tot december 2026 schreef een taalmodel van OpenAI dit conceptadvies. Dat
// paste niet bij wat we overal elders beloven: geen taalmodel, en niets van
// wat teamleden invullen gaat de deur uit. Deze motor vult dezelfde velden met
// vaste beslisregels en vooraf geschreven tekstblokken. Dezelfde data geeft
// altijd hetzelfde advies, en elke zin is terug te voeren op een score, een
// verschil tussen leidinggevende en team, of een gegeven uit het teamwiel.
//
// De indeling in zes domeinen volgt de totaalrapportage in de beheeromgeving
// (DOMEINEN in src/App.jsx). Houd die twee gelijk.
//
// Dit bestand kent geen Firebase. Het krijgt gewone objecten binnen en geeft
// gewone objecten terug, zodat het los te testen is (tests/adviesmotor.test.mjs).

const MOTOR_VERSIE = "1.0.0";

/* ------------------------------------------------------------ domeinen */

// Vaste schaalvragen per pijler, voor vragenlijsten waarin de stellingen niet
// zijn meegeschreven. Overgenomen uit src/data/scanData.js.
const STANDAARD_SCHAAL = {
  team: { 0: [1006, 1007, 1008, 1009, 1010], 1: [1012, 1013, 1014, 1015], 2: [1017, 1018, 1019, 1020], 3: [1022, 1023, 1024, 1025] },
  management: { 0: [2006, 2007, 2008, 2009, 2010], 1: [2012, 2013, 2014, 2015], 2: [2017, 2018, 2019, 2020], 3: [2022, 2023, 2024, 2025] },
};
const STANDAARD_OPEN = {
  team: [1005, 1011, 1016, 1021, 1026, 1029],
  management: [2005, 2011, 2016, 2021, 2026, 2029, 2030],
};

const DOMEINEN = [
  {
    key: "veiligheidLeiderschap",
    label: "Veiligheid en leiderschap",
    pijler: 0,
    leiding:
      "Laat zien dat een tegengeluid welkom is, juist als het slecht uitkomt. Vraag in elk overleg expliciet of iemand het anders ziet, bedank wie dat zegt en laat binnen een week zien wat je ermee hebt gedaan.",
    team:
      "Spreek samen af wat er gebeurt als iemand een zorg of een fout meldt. Begin klein, met een vaste vraag aan het eind van het overleg: welk punt is nog niet gezegd?",
    risico:
      "Zorgen en fouten komen laat of niet op tafel. Problemen worden pas zichtbaar als ze groot zijn, en wie het scherpste beeld van het werk heeft, zegt het minst.",
    stap: "Voeg aan het eind van het eerstvolgende teamoverleg één vaste vraag toe: welk punt is nog niet gezegd?",
    werkvorm: { naam: "Stem van de minderheid", doel: "ook de minder gehoorde perspectieven ophalen" },
    woorden: ["veilig", "durf", "durven", "angst", "bang", "fout", "oordeel", "vertrouw", "eerlijk", "uitspreken", "afreken", "tegengeluid"],
  },
  {
    key: "belevingVerandering",
    label: "Beleving van verandering",
    pijler: 1,
    leiding:
      "Leg opnieuw uit waarom de verandering nodig is, en vooral wat er voor de mensen in het team concreet anders wordt. Vraag daarna wat ze nodig hebben om mee te bewegen, en laat zien wat je met die antwoorden doet.",
    team:
      "Maak samen onderscheid tussen wat vastligt en waar het team zelf invloed op heeft. Kies in dat tweede deel één onderwerp waarvoor het team zelf een voorstel uitwerkt.",
    risico:
      "De verandering blijft iets wat het team overkomt. Mensen passen zich op papier aan, maar het oude werk blijft naast het nieuwe bestaan, en de weerstand wordt gevoeld in plaats van besproken.",
    stap: "Bespreek in één overleg wat vastligt, wat nog open is en waar het team zelf over beslist.",
    werkvorm: { naam: "ORID", doel: "van feiten via reacties naar betekenis en een besluit" },
    woorden: ["verander", "reorganis", "nieuwe werkwijze", "waarom", "informatie", "onzeker", "haalbaar", "meegenomen", "mee genomen", "besluit", "invloed"],
  },
  {
    key: "energieMotivatie",
    label: "Energie en motivatie",
    pijler: 2,
    leiding:
      "Vraag niet alleen naar de werkdruk, maar naar de terugkerende dingen die energie kosten en die jij kunt wegnemen. Kies er één en haal die binnen een maand weg, of leg uit waarom dat niet kan.",
    team:
      "Breng samen in kaart wat energie geeft en wat energie lekt. Kies één lek dat het team zelf kan dichten en spreek af wie dat oppakt.",
    risico:
      "De belasting blijft hoog terwijl de voldoening afneemt. Op termijn zie je dat terug in verzuim, minder initiatief en mensen die stil afhaken.",
    stap: "Laat ieder teamlid één energiegever en één beïnvloedbaar energielek noemen, en kies er samen één om aan te pakken.",
    werkvorm: { naam: "Stoppen-Houden-Starten", doel: "bepalen wat energie kost en wat het team wil behouden" },
    woorden: ["energie", "druk", "moe", "stress", "plezier", "voldoening", "herstel", "pauze", "bezetting", "overuren", "uitval", "ziek", "zwaar"],
  },
  {
    key: "verbeterenLeren",
    label: "Verbeteren en leren",
    pijler: 3,
    leiding:
      "Zorg dat elk verbeteridee binnen twee weken een antwoord krijgt: ja, nee, of nog niet en waarom. Laat ook zien dat je zelf leert, door te vertellen wat jij anders bent gaan doen.",
    team:
      "Kies één verbetering, probeer die een paar weken uit en kijk dan samen terug. Liever één afgeronde verbetering dan vijf goede ideeën op een lijst.",
    risico:
      "Ideeën en signalen blijven liggen. Het team stopt met aandragen omdat er toch niets mee gebeurt, en dezelfde problemen komen steeds terug.",
    stap: "Plan na het eerstvolgende project of de eerstvolgende drukke periode een korte terugblik van een half uur.",
    werkvorm: { naam: "After Action Review", doel: "terugkijken zonder schuldvraag en leren voor de volgende keer" },
    woorden: ["verbeter", "leren", "evalu", "idee", "experiment", "terugkijk", "terugblik", "uitprober", "signal"],
  },
  {
    key: "samenwerkingCommunicatie",
    label: "Samenwerking en communicatie",
    ids: { team: [1001, 1002, 1003, 1004], management: [2001, 2002, 2003, 2004] },
    leiding:
      "Geef het voorbeeld door zelf om feedback te vragen. Benoem bij anderen concreet gedrag en het effect daarvan, niet de persoon.",
    team:
      "Spreek af hoe jullie elkaar feedback geven en oefen dat op iets kleins, met een vaste vorm: de situatie, het gedrag en het effect.",
    risico:
      "Misverstanden en ergernissen worden niet uitgesproken maar gaan rond. Samenwerken kost dan steeds meer energie, en het team valt uiteen in kleinere groepjes.",
    stap: "Laat teamleden elkaar in tweetallen vragen: wat heb jij van mij nodig om onze samenwerking makkelijker te maken?",
    werkvorm: { naam: "SBI-feedback", doel: "feedback geven op gedrag en effect in plaats van op de persoon" },
    woorden: ["samenwerk", "collega", "elkaar", "communic", "overleg", "aanspreken", "feedback", "overdracht", "afstem", "informeren"],
  },
  {
    key: "richtingBetrokkenheid",
    label: "Richting en betrokkenheid",
    ids: { team: [1027, 1028], management: [2027, 2028] },
    leiding:
      "Vertel waar het team over een jaar wil staan en wat dat van ieder vraagt. Vraag daarna wat het team mist om bij te dragen, en pak de grootste knelpunten samen met het team op.",
    team:
      "Vertaal de koers naar het eigen werk: wat betekent die voor ieders bijdrage deze maand? Maak zichtbaar waar het team zelf aan de knoppen zit.",
    risico:
      "Mensen doen hun eigen werk goed, maar weten niet goed waar het geheel naartoe gaat. Prioriteiten botsen, en betrokkenheid maakt plaats voor afwachten.",
    stap: "Laat de leidinggevende in drie zinnen vertellen waar het team over een jaar wil staan, en vraag daarna wat ieders bijdrage deze maand is.",
    werkvorm: { naam: "1-2-4-iedereen", doel: "iedereen laten bijdragen aan een gedeeld beeld" },
    woorden: ["richting", "koers", "doel", "visie", "prioriteit", "betrokken", "rol", "verwacht", "toekomst"],
  },
];

const DOMEIN = Object.fromEntries(DOMEINEN.map((d) => [d.key, d]));

/* --------------------------------------------------------------- drempels */

const STERK = 4.2;
const VOLDOENDE = 3.5;
const KWETSBAAR = 2.8;
const GAP_MERKBAAR = 0.5;
const GAP_GROOT = 0.8;
const MIN_TEAM = 3;

function status(score) {
  if (score === null) return "onvoldoende data";
  if (score >= STERK) return "sterk ontwikkeld";
  if (score >= VOLDOENDE) return "stabiel met ontwikkelruimte";
  if (score >= KWETSBAAR) return "kwetsbaar";
  return "urgent aandachtspunt";
}

function domeinAdvies(label, score) {
  const naam = label.toLowerCase();
  if (score === null) return `Voor ${naam} is nog onvoldoende data om een betrouwbaar advies te geven.`;
  if (score >= STERK) return `Het domein ${naam} lijkt sterk ontwikkeld. Maak expliciet welk gedrag hieraan bijdraagt, zodat het team dit bewust kan vasthouden.`;
  if (score >= VOLDOENDE) return `Het domein ${naam} is redelijk stabiel. Bespreek welke kleine verbeteringen direct merkbaar zijn in het dagelijks werk.`;
  if (score >= KWETSBAAR) return `Het domein ${naam} is kwetsbaar. Onderzoek waar spanning, onduidelijkheid of energieverlies ontstaat en kies één concreet gedragsexperiment.`;
  return `Het domein ${naam} vraagt urgent aandacht. Begin met luisteren, zorg voor veiligheid en benoem samen wat nu niet wordt uitgesproken.`;
}

/* ---------------------------------------------------------------- rekenen */

const rond = (n) => (n === null ? null : Math.round(n * 10) / 10);
const gemiddelde = (waarden) => (waarden.length ? waarden.reduce((a, b) => a + b, 0) / waarden.length : null);
const klein = (s) => String(s || "").toLowerCase();

function groepVan(vragenlijst) {
  const tekst = klein([vragenlijst.trajectRol, vragenlijst.doelgroep, vragenlijst.type].join(" "));
  return /management|leidinggevende/.test(tekst) ? "management" : "team";
}

function antwoordenVan(doc) {
  return (doc && (doc.antwoorden || doc.answers)) || {};
}

function schaalIds(domein, vragenlijst, groep) {
  if (domein.ids) return domein.ids[groep];
  const stellingen = Array.isArray(vragenlijst.stellingen) ? vragenlijst.stellingen : [];
  if (stellingen.length) {
    return stellingen.filter((s) => s.pijler === domein.pijler && s.type === "schaal").map((s) => s.id);
  }
  return STANDAARD_SCHAAL[groep][domein.pijler] || [];
}

function openIds(vragenlijst, groep) {
  const stellingen = Array.isArray(vragenlijst.stellingen) ? vragenlijst.stellingen : [];
  if (stellingen.length) return stellingen.filter((s) => s.type === "open").map((s) => s.id);
  return STANDAARD_OPEN[groep];
}

function schaalwaarde(waarde) {
  const n = typeof waarde === "number" ? waarde : parseFloat(waarde);
  return Number.isFinite(n) && n >= 1 && n <= 5 ? n : null;
}

/**
 * Rekent de zes domeinen uit, voor team en management apart.
 *
 * @param {{vragenlijsten: object[], antwoorden: object[]}} invoer
 *   vragenlijsten: [{ id, trajectRol, doelgroep, type, stellingen }]
 *   antwoorden:    [{ vragenlijstId, antwoorden, verwijderd }]
 */
function berekenDomeinen({ vragenlijsten = [], antwoorden = [] }) {
  const lijstMetId = new Map(vragenlijsten.map((v) => [v.id, v]));
  const geldig = antwoorden.filter((a) => !a.verwijderd && lijstMetId.has(a.vragenlijstId));

  const respondenten = { team: 0, management: 0 };
  for (const a of geldig) respondenten[groepVan(lijstMetId.get(a.vragenlijstId))] += 1;

  const domeinen = DOMEINEN.map((domein) => {
    const waarden = { team: [], management: [] };
    for (const a of geldig) {
      const lijst = lijstMetId.get(a.vragenlijstId);
      const groep = groepVan(lijst);
      const gegeven = antwoordenVan(a);
      for (const id of schaalIds(domein, lijst, groep)) {
        const w = schaalwaarde(gegeven[id] ?? gegeven[String(id)]);
        if (w !== null) waarden[groep].push(w);
      }
    }
    const team = gemiddelde(waarden.team);
    const management = gemiddelde(waarden.management);
    // De ervaring van het team is leidend. Alleen als er geen teamantwoorden
    // zijn, valt de score terug op die van het management.
    const score = rond(team ?? management);
    return {
      key: domein.key,
      label: domein.label,
      score,
      team: rond(team),
      management: rond(management),
      gap: team !== null && management !== null ? rond(management - team) : null,
      aantalScores: waarden.team.length + waarden.management.length,
      status: status(score),
      advice: domeinAdvies(domein.label, score),
    };
  });

  const open = [];
  for (const a of geldig) {
    const lijst = lijstMetId.get(a.vragenlijstId);
    const groep = groepVan(lijst);
    const gegeven = antwoordenVan(a);
    for (const id of openIds(lijst, groep)) {
      const tekst = gegeven[id] ?? gegeven[String(id)];
      if (typeof tekst === "string" && tekst.trim().length > 3) {
        open.push({ groep, vraagId: String(id), antwoord: tekst.trim() });
      }
    }
  }

  return { domeinen, respondenten, openAntwoorden: open };
}

/* ---------------------------------------------------------------- teamwiel */

const KLEUREN = {
  rood: "tempo, richting en resultaat",
  geel: "interactie, enthousiasme en nieuwe ideeën",
  groen: "aandacht voor mensen, harmonie en luisteren",
  blauw: "analyse, onderbouwing en zorgvuldigheid",
};

// Wat een team moet organiseren als een voorkeur minder vanzelf aanwezig is,
// en bij welke domeinen dat het meest uitmaakt.
const ORGANISEREN = {
  groen: {
    domeinen: ["veiligheidLeiderschap", "samenwerkingCommunicatie", "energieMotivatie"],
    tekst: "Organiseer bewust momenten om te luisteren en te vragen hoe het met mensen gaat; dat gebeurt in dit team niet vanzelf.",
  },
  blauw: {
    domeinen: ["verbeterenLeren", "belevingVerandering"],
    tekst: "Bouw bewust een moment in om te evalueren en te onderbouwen, zoals een vaste terugblik; die stap wordt anders snel overgeslagen.",
  },
  rood: {
    domeinen: ["richtingBetrokkenheid", "verbeterenLeren"],
    tekst: "Maak bij elk besluit expliciet wie eigenaar is en wanneer het af is; anders blijft het bij een goed gesprek.",
  },
  geel: {
    domeinen: ["energieMotivatie", "belevingVerandering", "samenwerkingCommunicatie"],
    tekst: "Maak bewust ruimte voor ideeën, plezier en het vieren van wat lukt; dat geeft energie die nu minder vanzelf ontstaat.",
  },
};

function kleurIn(waarde) {
  const t = klein(waarde);
  return Object.keys(KLEUREN).find((k) => t.includes(k)) || null;
}

function voorkeurTekst(lijst) {
  const delen = (lijst || []).map((v) => KLEUREN[kleurIn(v)] || String(v)).filter(Boolean);
  return [...new Set(delen)].join(", en voor ");
}

function teamwielAdvies(teamwiel, laagste) {
  if (!teamwiel || !teamwiel.beschikbaar) return null;
  const onder = (teamwiel.ondervertegenwoordigdeVoorkeuren || []).map(kleurIn).filter(Boolean);
  if (!onder.length) return null;
  const passend = laagste ? onder.find((k) => ORGANISEREN[k].domeinen.includes(laagste.key)) : null;
  return { kleur: passend || onder[0], sluitAan: Boolean(passend), tekst: ORGANISEREN[passend || onder[0]].tekst };
}

function teamwielDuiding(teamwiel, laagste) {
  if (!teamwiel || !teamwiel.beschikbaar) {
    return "Er is geen teamwiel gekoppeld. Het advies is daarom alleen gebaseerd op de teamscan.";
  }
  const dominant = voorkeurTekst(teamwiel.dominanteVoorkeuren);
  const onder = voorkeurTekst(teamwiel.ondervertegenwoordigdeVoorkeuren);
  if (!dominant) return "Er is een teamwiel gekoppeld, maar de dominante voorkeuren zijn nog niet vastgelegd.";

  let tekst = `Het team lijkt relatief veel voorkeur te hebben voor ${dominant}.`;
  if (onder) tekst += ` Minder vanzelfsprekend aanwezig is de voorkeur voor ${onder}.`;
  tekst += " Dat zegt niets over wat mensen kunnen, wel over waar het team vanzelf naartoe beweegt.";
  const advies = teamwielAdvies(teamwiel, laagste);
  if (advies) {
    tekst += advies.sluitAan
      ? ` Dat raakt aan het aandachtspunt ${laagste.label.toLowerCase()}: ${advies.tekst.charAt(0).toLowerCase()}${advies.tekst.slice(1)}`
      : ` ${advies.tekst}`;
  }
  return tekst;
}

/* ---------------------------------------------------------------- patronen */

const PATRONEN = [
  {
    laag: ["veiligheidLeiderschap"], hoog: ["samenwerkingCommunicatie"],
    titel: "Prettig samenwerken, maar niet alles wordt gezegd",
    tekst: "De samenwerking wordt positief ervaren, terwijl de ruimte om zorgen, fouten en tegengeluid uit te spreken achterblijft. Mogelijk beschermt het team de goede verhoudingen door lastige onderwerpen te vermijden.",
  },
  {
    laag: ["veiligheidLeiderschap", "verbeterenLeren"], hoog: [],
    titel: "Leren blijft onder de oppervlakte",
    tekst: "De ruimte om fouten en zorgen te bespreken en het vermogen om te verbeteren scoren allebei laag. Wat verborgen blijft, kan een team niet verbeteren.",
  },
  {
    laag: ["verbeterenLeren"], hoog: ["veiligheidLeiderschap"],
    titel: "Ruimte om te spreken, minder beweging",
    tekst: "Mensen ervaren ruimte om zich uit te spreken, maar dat leidt nog niet tot verbeteringen die worden opgepakt en vastgehouden. Het gesprek is er; de opvolging nog niet.",
  },
  {
    laag: ["belevingVerandering", "energieMotivatie"], hoog: [],
    titel: "Verandering die op de energie drukt",
    tekst: "Zowel de beleving van verandering als de energie scoren laag. Waarschijnlijk komt de verandering bovenop het gewone werk, zonder dat er iets af gaat.",
  },
  {
    laag: ["belevingVerandering"], hoog: ["richtingBetrokkenheid"],
    titel: "De koers is helder, de verandering nog niet van het team",
    tekst: "Het team kent de richting, maar ervaart de verandering nog niet als haalbaar of als iets waar het zelf invloed op heeft. Het waarom is begrepen; het hoe is nog niet van het team.",
  },
  {
    laag: ["energieMotivatie"], hoog: ["samenwerkingCommunicatie"],
    titel: "Betrokkenheid die energie kost",
    tekst: "Het team werkt goed samen, terwijl de energie onder druk staat. Betrokken teams vangen veel op, en het risico is dat ze dat volhouden tot het niet meer gaat.",
  },
  {
    laag: ["richtingBetrokkenheid"], hoog: ["energieMotivatie"],
    titel: "Energie zonder gedeelde richting",
    tekst: "Er is energie in het team, maar een gedeelde richting is minder duidelijk. Die energie gaat dan gemakkelijk alle kanten op.",
  },
];

// Passen er meerdere patronen, dan wint het eerste dat over het laagste
// domein gaat. Zo spreekt het patroon de kernobservatie niet tegen.
function zoekPatroon(perKey, laagste) {
  const s = (k) => perKey[k]?.score ?? null;
  const passend = PATRONEN.filter(
    (p) =>
      p.laag.every((k) => s(k) !== null && s(k) < VOLDOENDE) &&
      p.hoog.every((k) => s(k) !== null && s(k) >= VOLDOENDE)
  );
  return passend.find((p) => laagste && p.laag.includes(laagste.key)) || passend[0] || null;
}

/* ------------------------------------------------------------ open antwoorden */

function openThemas(openAntwoorden) {
  const tellingen = DOMEINEN.map((d) => ({
    key: d.key,
    label: d.label,
    aantal: openAntwoorden.filter((o) => d.woorden.some((w) => klein(o.antwoord).includes(w))).length,
  }))
    .filter((t) => t.aantal > 0)
    .sort((a, b) => b.aantal - a.aantal);
  return tellingen.slice(0, 2);
}

/* ----------------------------------------------------------------- advies */

const lijstTekst = (delen) =>
  delen.length <= 1 ? delen.join("") : `${delen.slice(0, -1).join(", ")} en ${delen[delen.length - 1]}`;

function perceptiegap(domeinen) {
  const metGap = domeinen.filter((d) => d.gap !== null);
  if (!metGap.length) {
    return {
      grootste: null,
      tekst: "De perceptiegap is niet te berekenen: er zijn geen antwoorden van zowel het team als het management gekoppeld.",
    };
  }
  const grootste = [...metGap].sort((a, b) => Math.abs(b.gap) - Math.abs(a.gap))[0];
  const verschil = Math.abs(grootste.gap).toFixed(1).replace(".", ",");
  const cijfers = `het management scoort ${String(grootste.management).replace(".", ",")}, het team ${String(grootste.team).replace(".", ",")}`;

  if (Math.abs(grootste.gap) < GAP_MERKBAAR) {
    return {
      grootste: null,
      tekst: `Leidinggevende en team kijken op alle domeinen ongeveer hetzelfde naar de samenwerking; het grootste verschil is ${verschil} punt, bij ${grootste.label.toLowerCase()}. Dat is een goed vertrekpunt: jullie hoeven het niet eerst eens te worden over wat er speelt.`,
    };
  }

  const zelfdeKant = metGap.filter(
    (d) => d.key !== grootste.key && Math.abs(d.gap) >= GAP_MERKBAAR && Math.sign(d.gap) === Math.sign(grootste.gap)
  );
  const ook = zelfdeKant.length
    ? ` Hetzelfde verschil, kleiner, zie je bij ${lijstTekst(zelfdeKant.map((d) => d.label.toLowerCase()))}.`
    : "";

  if (grootste.gap > 0) {
    return {
      grootste,
      tekst: `Het grootste verschil zit bij ${grootste.label.toLowerCase()}: ${cijfers} (${verschil} punt). De leidinggevende ervaart dit domein positiever dan het team. Dat is geen verwijt maar een signaal: het team ziet hier iets wat vanuit de rol van leidinggevende minder zichtbaar is.${ook} Vraag eerst door naar voorbeelden, voordat er oplossingen komen.`,
    };
  }
  return {
    grootste,
    tekst: `Het grootste verschil zit bij ${grootste.label.toLowerCase()}: ${cijfers} (${verschil} punt). Het team ervaart dit domein positiever dan de leidinggevende. Mogelijk ziet de leidinggevende risico's die het team nog niet ervaart, of is de leidinggevende kritisch op de eigen rol.${ook} Laat de leidinggevende vertellen wat die ziet, en toets of het team dat herkent.`,
  };
}

function minutenTekst(min) {
  if (min < 60) return `${min} minuten`;
  const uren = min / 60;
  return Number.isInteger(uren) ? `${uren} uur` : `ongeveer ${String(Math.round(uren * 2) / 2).replace(".", ",")} uur`;
}

function teamsessie({ laagste, gap, teamwiel, veiligheidUrgent }) {
  const opbouw = [
    {
      onderdeel: "Opening en bedoeling",
      minuten: 15,
      werkvorm: veiligheidUrgent
        ? "De leidinggevende vertelt waarom de scan is gedaan en wat er met de uitkomsten gebeurt; daarna een korte check-in op papier, zonder namen"
        : "De leidinggevende vertelt waarom de scan is gedaan en wat er met de uitkomsten gebeurt",
      doel: "veiligheid en richting geven",
    },
    {
      onderdeel: "Herkennen van de uitkomsten",
      minuten: 30,
      werkvorm: "ORID: eerst wat opvalt, dan wat het oproept, dan wat het betekent voor het team",
      doel: "scores verbinden aan voorbeelden uit het dagelijks werk",
    },
  ];
  if (gap) {
    opbouw.push({
      onderdeel: "Het verschil in beleving",
      minuten: 30,
      werkvorm: `Team en leidinggevende lichten met voorbeelden toe hoe zij ${gap.label.toLowerCase()} ervaren; de leidinggevende luistert eerst`,
      doel: "begrijpen waar het verschil vandaan komt, in plaats van gelijk krijgen",
    });
  }
  if (laagste) {
    const w = DOMEIN[laagste.key].werkvorm;
    opbouw.push({
      onderdeel: `Verdieping op ${laagste.label.toLowerCase()}`,
      minuten: 45,
      werkvorm: w.naam,
      doel: w.doel,
    });
  }
  if (teamwiel && teamwiel.beschikbaar) {
    opbouw.push({
      onderdeel: "Voorkeursgedrag en blinde vlekken",
      minuten: 30,
      werkvorm: "Bespreek welke voorkeuren in het team vanzelf ruimte krijgen en welke bewust georganiseerd moeten worden",
      doel: "vervolgstappen laten passen bij hoe dit team werkt",
    });
  }
  opbouw.push({
    onderdeel: "Afspraak en borging",
    minuten: 30,
    werkvorm: "Kies één gedragsexperiment, met een eigenaar, een startdatum en een terugblik na zes weken",
    doel: "van inzicht naar gedrag",
  });

  const totaal = opbouw.reduce((s, o) => s + o.minuten, 0);
  return {
    doel: laagste
      ? `De uitkomsten van de teamscan samen duiden, met de nadruk op ${laagste.label.toLowerCase()}, en één concrete afspraak maken die het team de komende zes weken uitprobeert.`
      : "De uitkomsten van de teamscan samen duiden en één concrete afspraak maken die het team de komende zes weken uitprobeert.",
    duur: minutenTekst(totaal),
    opbouw: opbouw.map(({ minuten, ...rest }) => ({ ...rest, tijd: minutenTekst(minuten) })),
  };
}

/**
 * Stelt het conceptadvies samen. Geeft dezelfde velden terug als het
 * taalmodel vroeger deed, zodat de beheeromgeving niets hoeft te veranderen.
 */
function stelAdviesSamen({ domeinen, respondenten, openAntwoorden = [], teamwiel = null, klantNaam = "", rapportageNaam = "" }) {
  const metScore = domeinen.filter((d) => d.score !== null);
  if (!metScore.length) {
    throw new Error("Er zijn nog geen bruikbare antwoorden gekoppeld aan deze vragenlijsten.");
  }
  const perKey = Object.fromEntries(domeinen.map((d) => [d.key, d]));
  const gesorteerd = [...metScore].sort((a, b) => a.score - b.score);
  const laagste = gesorteerd[0];
  const hoogste = gesorteerd[gesorteerd.length - 1];
  const onderVoldoende = gesorteerd.filter((d) => d.score < VOLDOENDE);
  const urgent = gesorteerd.filter((d) => d.score < KWETSBAAR);
  const veiligheid = perKey.veiligheidLeiderschap;
  const veiligheidUrgent = Boolean(veiligheid && veiligheid.score !== null && veiligheid.score < KWETSBAAR);
  const gap = perceptiegap(domeinen);
  const themas = openThemas(openAntwoorden);
  const fmt = (n) => String(n).replace(".", ",");

  // Kernobservatie
  const wie = [
    respondenten.team ? `${respondenten.team} ${respondenten.team === 1 ? "teamlid" : "teamleden"}` : null,
    respondenten.management ? `${respondenten.management} ${respondenten.management === 1 ? "leidinggevende" : "leidinggevenden"}` : null,
  ].filter(Boolean);
  let kern = `Voor ${klantNaam || "de klant"}, ${rapportageNaam || "deze rapportage"}, vulden ${lijstTekst(wie)} de teamscan in.`;
  if (laagste.key === hoogste.key) {
    kern += ` Alleen ${laagste.label.toLowerCase()} heeft genoeg antwoorden voor een score (${fmt(laagste.score)}).`;
  } else {
    kern += ` Het sterkste domein is ${hoogste.label.toLowerCase()} (${fmt(hoogste.score)}); het belangrijkste aandachtspunt is ${laagste.label.toLowerCase()} (${fmt(laagste.score)}, ${laagste.status}).`;
  }
  if (gap.grootste && Math.abs(gap.grootste.gap) >= GAP_GROOT) {
    kern += ` Opvallend is het verschil in beleving tussen leidinggevende en team bij ${gap.grootste.label.toLowerCase()}.`;
  }
  if (themas.length) {
    const top = themas.map((t) => `${t.label.toLowerCase()} (${t.aantal})`);
    kern += ` In de ${openAntwoorden.length} open antwoorden gaat het het vaakst over ${lijstTekst(top)}`;
    kern += themas[0].key === laagste.key
      ? ", wat aansluit bij de scores."
      : "; bespreek in de sessie welk beeld het team het meest herkent.";
  }
  if (respondenten.team > 0 && respondenten.team < MIN_TEAM) {
    kern += ` Met minder dan ${MIN_TEAM} teamleden zijn de uitkomsten indicatief en kunnen antwoorden herleidbaar zijn; bespreek ze op hoofdlijnen.`;
  }

  // Belangrijkste patroon
  const patroon = zoekPatroon(perKey, laagste);
  let belangrijkstePatroon;
  if (patroon) {
    belangrijkstePatroon = `${patroon.titel}. ${patroon.tekst}`;
  } else if (!onderVoldoende.length) {
    belangrijkstePatroon = `Een stevige basis om op voort te bouwen. Alle domeinen scoren ${fmt(VOLDOENDE)} of hoger. De kunst is nu om vast te houden wat werkt en ${laagste.label.toLowerCase()}, het relatief laagste domein, gericht verder te brengen.`;
  } else if (onderVoldoende.length >= 4) {
    belangrijkstePatroon = `Breed onder druk. ${onderVoldoende.length} van de ${metScore.length} domeinen scoren onder de ${fmt(VOLDOENDE)}. Dat vraagt om focus: begin bij ${laagste.label.toLowerCase()} en probeer niet alles tegelijk te verbeteren.`;
  } else {
    belangrijkstePatroon = `Het belangrijkste aandachtspunt ligt bij ${laagste.label.toLowerCase()}, terwijl ${hoogste.label.toLowerCase()} relatief sterk is. Gebruik die sterkte als vertrekpunt voor het gesprek over wat beter kan.`;
  }

  // Risico
  let risico;
  if (!onderVoldoende.length) {
    risico = "Het risico is vooral dat een goede basis vanzelfsprekend wordt gevonden. Zonder aandacht slijt wat nu goed gaat, zeker bij drukte of wisselingen in het team.";
  } else {
    risico = (urgent.length >= 2 ? "Op meerdere domeinen is de basis kwetsbaar. " : "") + DOMEIN[laagste.key].risico;
  }

  // Advies voor de leidinggevende en het team
  let leiding = DOMEIN[laagste.key].leiding;
  if (veiligheidUrgent && laagste.key !== "veiligheidLeiderschap") {
    leiding = `${DOMEIN.veiligheidLeiderschap.leiding} Doe dat vóór het werk aan ${laagste.label.toLowerCase()}: zonder veiligheid komt het echte gesprek niet op gang. ${leiding}`;
  }
  if (gap.grootste && gap.grootste.gap >= GAP_MERKBAAR) {
    leiding += ` Bij ${gap.grootste.label.toLowerCase()} ziet het team meer dan jij; vraag door naar voorbeelden voordat je iets oplost.`;
  }
  if (hoogste.key !== laagste.key) {
    leiding += ` Bouw voort op ${hoogste.label.toLowerCase()}: daar ligt al een basis.`;
  }

  let team = DOMEIN[laagste.key].team;
  if (hoogste.key !== laagste.key) {
    team += ` Gebruik wat al goed gaat bij ${hoogste.label.toLowerCase()} als voorbeeld van hoe het team iets voor elkaar krijgt.`;
  }

  // Vervolgstappen
  const twAdvies = teamwielAdvies(teamwiel, laagste);
  const stappen = [];
  if (veiligheidUrgent) {
    stappen.push("Bespreek de uitkomsten op veiligheid en leiderschap eerst één op één met de leidinggevende, voordat het team ze samen bespreekt.");
  }
  stappen.push(
    gap.grootste
      ? `Bespreek de uitkomsten eerst met de leidinggevende, met de nadruk op ${laagste.label.toLowerCase()} en het verschil in beleving bij ${gap.grootste.label.toLowerCase()}.`
      : `Bespreek de uitkomsten eerst met de leidinggevende, met de nadruk op ${laagste.label.toLowerCase()}.`
  );
  stappen.push(DOMEIN[laagste.key].stap);
  stappen.push(`Laat de leidinggevende één eigen gedrag kiezen dat bij ${laagste.label.toLowerCase()} hoort, en dat de komende vier weken zichtbaar maken.`);
  if (twAdvies) stappen.push(`Teamwiel: ${twAdvies.tekst}`);
  stappen.push("Kijk na zes weken samen terug op het gedragsexperiment, en herhaal de teamscan na drie tot zes maanden.");

  return {
    kernobservatie: kern,
    belangrijkstePatroon,
    perceptiegap: gap.tekst,
    teamwielDuiding: teamwielDuiding(teamwiel, laagste),
    risicoAlsNietsVerandert: risico,
    adviesVoorLeidinggevende: leiding,
    adviesVoorTeam: team,
    vervolgstappen: stappen,
    voorstelTeamsessie: teamsessie({ laagste, gap: gap.grootste, teamwiel, veiligheidUrgent }),
    toonEnGebruik: `Dit advies is bedoeld voor ontwikkeling, teamreflectie en samenwerking, niet voor beoordeling, selectie of psychologische diagnostiek. Opgesteld door de regelmotor van Mijn Teamkompas (versie ${MOTOR_VERSIE}): vaste beslisregels en vooraf geschreven teksten, zonder taalmodel. Lees het na en vul het aan voordat je het deelt.`,
  };
}

module.exports = { MOTOR_VERSIE, DOMEINEN, berekenDomeinen, stelAdviesSamen, groepVan };
