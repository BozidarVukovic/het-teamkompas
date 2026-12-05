// De hand-in-handleiding: tien secties waarin iemand in eigen woorden opschrijft
// hoe er met hem of haar samengewerkt kan worden.
//
// De handleiding is optioneel. De app werkt volledig zonder. Wie hem wel
// invult, krijgt per sectie een concept op basis van de kenmerken die al
// bekend zijn — als startpunt, nooit als eindtekst. De gebruiker herschrijft
// alles wat hij wil en bepaalt zelf wat gedeeld wordt.

import { KENMERKEN, optieVan } from "./kenmerken.js";

export const SECTIES = [
  {
    id: "hoe-ik-werk",
    titel: "Hoe ik het liefst werk",
    uitleg: "Je werkritme: hoe snel je naar een besluit wilt, hoeveel structuur je zoekt en hoeveel context je nodig hebt.",
    kenmerken: ["tempo", "structuur", "context"],
    voorbeeld: "Ik werk het prettigst als ik weet waar we naartoe gaan en zelf mag bepalen hoe ik er kom.",
  },
  {
    id: "bereiken",
    // De kop heette "Hoe je mij het beste bereikt" en werd gelezen als: mail of
    // telefoon. Daar gaat dit stukje niet over. De twee punten eronder gaan over
    // waar een gesprek mee begint en of iemand ter plekke meedenkt, en de regels
    // uit het Insights-profiel die hier landen zijn tips voor de ander over hoe
    // hij jou aanspreekt. De inhoud klopte dus; de belofte erboven niet.
    titel: "Hoe een gesprek met mij het beste loopt",
    uitleg: "Waar je mee begint, en of ik meteen meedenk of eerst even tijd wil.",
    kenmerken: ["contact", "denken"],
    voorbeeld: "Begin gerust meteen bij de inhoud; als ik even stil ben, ben ik aan het nadenken en niet afgehaakt.",
  },
  {
    id: "besluiten",
    titel: "Wat ik nodig heb bij besluiten",
    uitleg: "Waardoor je achter een besluit kunt staan, ook als het niet jouw keuze was.",
    kenmerken: ["besluitvorming", "tempo"],
    voorbeeld: "Als ik begrijp waarom iets besloten is, ga ik er zonder mopperen in mee.",
  },
  {
    id: "feedback",
    titel: "Hoe ik feedback het liefst krijg",
    uitleg: "Vorm, moment en toon waardoor feedback bij jou aankomt.",
    kenmerken: ["feedback"],
    voorbeeld: "Zeg het gerust meteen, liefst met een voorbeeld erbij.",
  },
  {
    id: "spanning",
    titel: "Wat er bij mij gebeurt onder spanning",
    uitleg: "Wat anderen aan je merken als het druk of ongemakkelijk wordt.",
    kenmerken: ["spanning"],
    voorbeeld: "Ik word stiller. Dat betekent niet dat ik afhaak; vraag mij gerust wat ik denk.",
  },
  {
    id: "energie",
    titel: "Waar ik energie van krijg",
    uitleg: "Het soort werk en samenwerken waar je vrolijk van wordt.",
    kenmerken: ["energie"],
    voorbeeld: "Ik krijg energie van iets echt afmaken en er samen naar kijken.",
  },
  {
    id: "energieverlies",
    titel: "Wat mij energie kost",
    uitleg: "Wat je uitput, ook als je er niets van laat merken.",
    kenmerken: ["energieverlies"],
    voorbeeld: "Lange overleggen zonder besluit kosten mij veel energie.",
  },
  {
    id: "meebreng",
    // Het enige stukje zonder punten uit de twaalf, en dat is geen omissie maar
    // de stand van zaken: de app vraagt nergens wat je bijdraagt. Een
    // Insights-rapport zegt er wel iets over, onder "sterke punten" en "waarde
    // voor het team". Die regels landden eerst bij "waar ik energie van krijg",
    // en dat is iets anders: je kunt uitstekend rust brengen in een overleg en
    // daar doodmoe van worden. Hier hebben ze een eigen plek, en kun je er zelf
    // iets van maken.
    titel: "Wat ik meebreng",
    uitleg: "Waar het team op kan bouwen als jij erbij zit.",
    kenmerken: [],
    profielUitleg:
      "Dit staat in je profiel onder je sterke punten en je waarde voor het team, geschreven in de derde persoon. Neem eruit over wat je herkent en maak er je eigen zin van.",
    voorbeeld: "Ik ben meestal degene die aan het eind vraagt wie wat gaat doen.",
  },
  {
    id: "misverstand",
    titel: "Wat er soms verkeerd begrepen wordt",
    uitleg: "Het misverstand dat je het vaakst moet rechtzetten.",
    kenmerken: ["misverstand"],
    voorbeeld: "Ik kan kortaf overkomen terwijl ik gewoon met de inhoud bezig ben.",
  },
  {
    id: "aanspreken",
    titel: "Waar je mij op mag aanspreken",
    uitleg: "Waar een collega je op mag wijzen zonder dat het ongemakkelijk wordt.",
    profielUitleg:
      "Dit zijn de ontwikkelpunten uit je profiel, geschreven als advies aan jou. Hier draai je ze om: waar mag een ander je op aanspreken?",
    kenmerken: ["aanspreken"],
    voorbeeld: "Spreek mij gerust aan als ik te snel ga voor de rest.",
  },
  {
    id: "van-jou",
    // Dit stukje deelt zijn drie punten met drie andere stukjes, en dat is geen
    // fout maar de bedoeling: het vraagt dezelfde dingen van de andere kant. Zo
    // kwam er wel drie keer dezelfde zin te staan die je elders al had gelezen.
    // Vandaar `vorm: "verzoek"`: dezelfde keuze, maar als vraag aan de ander.
    titel: "Wat ik van jou nodig heb",
    uitleg: "Dezelfde dingen als hierboven, maar dan als verzoek: wat helpt mij als jij het doet.",
    kenmerken: ["context", "feedback", "besluitvorming"],
    vorm: "verzoek",
    voorbeeld: "Zeg het als iets niet lukt, dan kan ik meedenken in plaats van wachten.",
  },
];

export const SECTIE_IDS = SECTIES.map((s) => s.id);

export function sectie(id) {
  return SECTIES.find((s) => s.id === id) || null;
}

/**
 * Stelt een conceptzin samen uit de kenmerken die al bekend zijn.
 *
 * `waarden` is { kenmerkId: { waarde } } zoals bepaalWaarden() dat teruggeeft.
 * Zijn er voor deze sectie geen kenmerken bekend, dan komt er niets terug en
 * blijft het veld gewoon leeg.
 */
export function conceptVoorSectie(sectieId, waarden = {}) {
  const s = sectie(sectieId);
  if (!s) return "";

  const zinnen = s.kenmerken
    .map((kenmerkId) => {
      const gekozen = waarden[kenmerkId];
      if (!gekozen || !gekozen.waarde) return null;
      const optie = optieVan(kenmerkId, gekozen.waarde);
      if (!optie) return null;
      // Een sectie die om een verzoek vraagt, krijgt de zin van de andere kant.
      // Staat die er niet, dan valt hij terug op de gewone: liever een zin in de
      // ik-vorm dan een leeg stukje.
      return s.vorm === "verzoek" ? optie.alsVerzoek || optie.deelbaarAls : optie.deelbaarAls;
    })
    .filter(Boolean);

  return zinnen.join(" ");
}

/** Welke kenmerken de handleiding kan raken; gebruikt in de uitleg. */
export const KENMERKEN_IN_HANDLEIDING = [
  ...new Set(SECTIES.flatMap((s) => s.kenmerken)),
].filter((id) => KENMERKEN.some((k) => k.id === id));
