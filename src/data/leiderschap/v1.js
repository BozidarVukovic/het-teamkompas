// Leiderschapskompas — inhoud versie 1 (besloten pilot).
//
// Dit bestand is de hele methode in één versie: de zes typen, de twaalf
// situaties met hun stellingen, de interpretatieregels en de bibliotheek met
// ontwikkelkansen. Alles wat het rapport zegt, volgt uit wat hier staat.
//
// Twee afspraken die dit bestand bewaken.
//
// Een vastgestelde versie verandert niet meer. Wie een stelling, drempel of
// kans wil aanpassen, maakt een nieuwe versie (v2.js) en meldt die aan in
// index.js. Een afgerond rapport bewaart het versienummer én de volledige
// uitkomst, dus een nieuwe versie raakt eerdere rapporten niet. De test
// tests/leiderschapskompas.test.mjs controleert met een vingerafdruk dat v1
// niet stilletjes is aangepast.
//
// Elke conclusie moet herleidbaar zijn. Bij elke situatie staat aan welk
// artikel op mijnteamkompas.nl/inspiratie ze is ontleend, welk dilemma centraal
// staat, wat elke optie aan gedrag vertegenwoordigt en welke omstandigheid de
// afweging verandert. De interpretatieregels staan als getallen in REGELS, en
// in woorden in REGELS_UITLEG -- die uitleg komt letterlijk in het rapport.
//
// Geen normgroepen, geen percentielen, geen geschiktheidsoordeel. Dit is een
// ontwikkelinstrument op basis van keuzes in voorbeeldsituaties.

export const VERSIE_ID = "lk-2026.11-v1";

export const META = {
  id: VERSIE_ID,
  naam: "Leiderschapskompas",
  status: "besloten pilot",
  vastgesteldOp: "2026-11-21",
  centraleVraag:
    "Wat doe jij als leider wanneer het spannend wordt, en wat kan je team daarna zelf beter?",
  aantalSituaties: 12,
};

/* ------------------------------------------------------------------ typen */

// Volgorde is ook de vaste volgorde bij een gelijke stand. Die volgorde is
// willekeurig gekozen en betekent niets; hij staat vast zodat dezelfde
// antwoorden altijd dezelfde uitkomst geven.
export const TYPE_VOLGORDE = ["K", "G", "R", "W", "P", "V"];

export const TYPEN = {
  K: {
    id: "K",
    naam: "De koersgever",
    zelfstandig: "koersgever",
    bijvoeglijk: "richtinggevende",
    omschrijving:
      "De koersgever maakt bij onduidelijkheid het doel, de volgende stap en de beslisser concreet.",
    gedrag: "het doel, de volgende stap en de beslisser concreet maken",
    kortGedrag: "richting en beslisser concreet maken",
    bijdrage:
      "Waar het schuurt of vastloopt, weten collega's door jouw aanpak snel waar ze aan toe zijn: wat er moet gebeuren, door wie en wanneer. Dat geeft houvast, zeker wanneer er veel onzeker is. De keerzijde die het bekijken waard is: als jij de koers bepaalt, wacht het team bij de volgende onduidelijkheid misschien weer op jou.",
    coachvraag:
      "Bij welk besluit van de afgelopen maand had je team de koers ook zelf kunnen bepalen, en wat had het daarvoor van jou nodig gehad?",
    artikelen: ["onder-druk-wordt-leiderschap-smaller", "wanneer-helpen-omslaat-in-overnemen"],
    kleur: "#1f4e79",
  },
  G: {
    id: "G",
    naam: "De gespreksopener",
    zelfstandig: "gespreksopener",
    bijvoeglijk: "onderzoekende",
    omschrijving:
      "De gespreksopener toetst aannames, maakt verschillen bespreekbaar en geeft ook stillere collega's ruimte.",
    gedrag: "aannames toetsen en verschillen bespreekbaar maken",
    kortGedrag: "aannames toetsen en verschil bespreekbaar maken",
    bijdrage:
      "Door jouw aanpak komt informatie op tafel die anders in de wandelgang blijft: twijfels, verschillen en het perspectief van wie minder snel het woord neemt. Dat maakt besluiten sterker en voorkomt dat instemming alleen aan de oppervlakte bestaat. Het bekijken waard: een goed gesprek levert pas iets op als duidelijk is wat er daarna besloten is en door wie.",
    coachvraag:
      "Welk gesprek dat je de afgelopen tijd opende, had een duidelijker einde nodig gehad, en wie had je daarbij als eigenaar kunnen vragen?",
    artikelen: ["de-vergadering-was-het-eens-het-team-niet", "een-lastig-gesprek-begint-vaak-met-een-te-snelle-conclusie"],
    kleur: "#00796b",
  },
  R: {
    id: "R",
    naam: "De ruimtegever",
    zelfstandig: "ruimtegever",
    bijvoeglijk: "ruimtegevende",
    omschrijving:
      "De ruimtegever geeft collega's beslisruimte, maakt kaders duidelijk en ondersteunt waar het team vastloopt.",
    gedrag: "beslisruimte bij het team leggen binnen duidelijke kaders",
    kortGedrag: "beslisruimte bij het team leggen",
    bijdrage:
      "Door jouw aanpak blijft het probleem van wie het werk doet, en groeit het vermogen van het team om het de volgende keer zelf op te lossen. Collega's merken dat hun oordeel ertoe doet. Het bekijken waard: ruimte helpt pas als duidelijk is waarover het team zelf beslist en wanneer het jou nodig heeft.",
    coachvraag:
      "Waar gaf je de afgelopen tijd ruimte terwijl het team eigenlijk iets anders van je nodig had, zoals een kader, informatie of jouw mandaat?",
    artikelen: ["ondersteunen-is-iets-anders-dan-redden", "goed-leiderschap-laat-ruimte"],
    kleur: "#2e7d32",
  },
  W: {
    id: "W",
    naam: "De werkontwerper",
    zelfstandig: "werkontwerper",
    bijvoeglijk: "ontwerpende",
    omschrijving:
      "De werkontwerper onderzoekt terugkerende problemen in de overdracht, rolverdeling of inrichting van het werk.",
    gedrag: "onderzoeken hoe het werk is ingericht",
    kortGedrag: "de inrichting van het werk onderzoeken",
    bijdrage:
      "Door jouw aanpak wordt een terugkerend probleem minder snel iemands schuld en vaker een vraag over hoe het werk loopt. Dat haalt spanning uit de samenwerking en lost oorzaken op in plaats van symptomen. Het bekijken waard: soms vraagt een situatie óók een persoonlijk gesprek over een concrete afspraak.",
    coachvraag:
      "Bij welk probleem dat je in de werkwijze zocht, speelde misschien ook iets tussen mensen dat een gesprek nodig had?",
    artikelen: ["drie-dagen-vertraging-of-drie-dagen-minder", "gedrag-is-nooit-alleen-van-de-persoon"],
    kleur: "#6a4c93",
  },
  P: {
    id: "P",
    naam: "De prioriteitensteller",
    zelfstandig: "prioriteitensteller",
    bijvoeglijk: "prioriterende",
    omschrijving:
      "De prioriteitensteller maakt bij stapelende verwachtingen zichtbaar wat voorrang krijgt, wat wacht en wie de gevolgen merkt.",
    gedrag: "zichtbaar maken wat voorrang krijgt en wat wacht",
    kortGedrag: "voorrang en gevolgen zichtbaar maken",
    bijdrage:
      "Door jouw aanpak komt de keuze over wat wacht niet stilzwijgend bij individuele collega's te liggen. Werkdruk wordt een gezamenlijke afweging in plaats van een persoonlijke last. Het bekijken waard: wie prioriteiten stelt voor anderen, mist soms wat die keuze voor hun werk en planning betekent.",
    coachvraag:
      "Welke prioriteit heb je de afgelopen tijd gesteld zonder te vragen wat die betekende voor de mensen die het werk deden?",
    artikelen: ["elk-nieuw-initiatief-is-ook-een-besluit-over-capaciteit", "als-een-collega-uitvalt-wordt-het-hele-team-geraakt"],
    kleur: "#c0621a",
  },
  V: {
    id: "V",
    naam: "De praktijkvernieuwer",
    zelfstandig: "praktijkvernieuwer",
    bijvoeglijk: "experimenterende",
    omschrijving:
      "De praktijkvernieuwer vertaalt een terugkerend probleem naar een kleine proef en stelt de aanpak bij op basis van wat het team leert.",
    gedrag: "een kleine proef doen en bijstellen op wat het team leert",
    kortGedrag: "klein proberen en bijstellen",
    bijdrage:
      "Door jouw aanpak hoeft een team niet eerst het perfecte plan te hebben om iets te veranderen. Kleine proeven maken verbetering bespreekbaar en omkeerbaar. Het bekijken waard: een proef levert pas iets op als vooraf duidelijk is waaraan je merkt dat hij helpt, en als er na afloop een besluit volgt.",
    coachvraag:
      "Welke proef van de afgelopen tijd is stilletjes verdwenen zonder dat iemand besloot wat ermee gebeurde?",
    artikelen: ["waarom-experimenteren-essentieel-is-voor-betere-samenwerking", "stoppen-is-ook-leiderschap"],
    kleur: "#8a6d00",
  },
};

/* --------------------------------------------------------------- dilemma's */

export const DILEMMAS = [
  { id: "D1", naam: "Doorpakken of eerst onderzoeken" },
  { id: "D2", naam: "De relatie beschermen of spanning benoemen" },
  { id: "D3", naam: "Zelf ingrijpen of verantwoordelijkheid bij het team laten" },
  { id: "D4", naam: "Iemand aanspreken of onderzoeken hoe het werk is ingericht" },
  { id: "D5", naam: "De prestatie van vandaag halen of de werkdruk begrenzen" },
  { id: "D6", naam: "Een aanpak vasthouden, bijstellen of stoppen" },
];

// Welke omstandigheid er in de tweede keuze verandert. Elke soort komt in vier
// situaties voor, zodat een uitspraak over bijvoorbeeld tijdsdruk altijd op
// meerdere vergelijkbare situaties kan steunen.
export const VERANDERINGEN = {
  tijd: { id: "tijd", label: "Minder tijd", bij: "bij tijdsdruk" },
  informatie: { id: "informatie", label: "Nieuwe informatie", bij: "bij nieuwe informatie" },
  mandaat: { id: "mandaat", label: "Ander mandaat", bij: "bij een veranderd mandaat" },
};

/* -------------------------------------------------------------- artikelen */

// De titels zoals ze in het CMS (src/content/blog) staan. De link wordt
// /blog/<slug>; de test controleert dat elk artikel ook echt bestaat.
export const ARTIKELEN = {
  "het-echte-probleem-of-het-zichtbare": "Los je het echte probleem op, of alleen wat je aan de oppervlakte ziet?",
  "onder-druk-wordt-leiderschap-smaller": "Onder druk wordt leiderschap zichtbaar, en tegelijk een stuk smaller",
  "de-vergadering-was-het-eens-het-team-niet": "De vergadering was het eens, het team niet",
  "waarom-aardige-teams-gevaarlijk-kunnen-zijn": "Waarom aardige teams gevaarlijk kunnen zijn",
  "echte-inspraak-vraagt-invloed": "Inspraak zonder invloed kost vertrouwen",
  "hoe-een-meningsverschil-een-teamconflict-wordt": "Een teamconflict begint vaak met een gesprek dat niet wordt gevoerd",
  "waarom-een-goed-team-niet-zonder-conflicten-kan": "Waarom een goed team niet zonder conflicten kan",
  "drie-dagen-vertraging-of-drie-dagen-minder": "Drie dagen vertraging, of drie dagen minder om het werk te doen",
  "wanneer-helpen-omslaat-in-overnemen": "Wanneer helpen omslaat in overnemen",
  "ondersteunen-is-iets-anders-dan-redden": "Ondersteunen is iets anders dan redden",
  "te-lang-wachten-met-een-moeilijk-gesprek": "Waarom leidinggevenden te lang wachten met een moeilijk gesprek",
  "een-lastig-gesprek-begint-vaak-met-een-te-snelle-conclusie": "Een lastig gesprek begint vaak met een te snelle conclusie",
  "gedrag-is-nooit-alleen-van-de-persoon": "Waarom gedrag nooit alleen van de persoon is",
  "ervaring-wordt-niet-vanzelf-een-les": "Waarom je team steeds dezelfde fouten herhaalt",
  "voorkom-de-tweede-pijl": "Na een fout: voorkom een oordeel over het hele team",
  "elk-nieuw-initiatief-is-ook-een-besluit-over-capaciteit": "Elk nieuw initiatief is ook een besluit over capaciteit",
  "als-ieder-goed-idee-meteen-een-deadline-krijgt": "Als ieder goed idee meteen een deadline krijgt",
  "als-een-collega-uitvalt-wordt-het-hele-team-geraakt": "Als één collega uitvalt, wordt het hele team geraakt",
  "werkdruk-of-onduidelijkheid": "Werkdruk is niet altijd het probleem: vaak is onduidelijkheid de echte energielek",
  "stoppen-is-ook-leiderschap": "Stoppen is ook leiderschap",
  "waarom-experimenteren-essentieel-is-voor-betere-samenwerking": "Waarom experimenteren essentieel is voor betere samenwerking",
  "evalueren-is-nog-geen-leren": "Evalueren zonder te verbeteren: wanneer leert een team echt?",
  "goed-leiderschap-laat-ruimte": "De beste leider is degene van wie het team zegt: dit hebben we zelf gedaan",
  "een-medewerker-is-meer-dan-een-functie": "Als een profiel of functie het beeld van een collega bepaalt",
  "waarom-collegas-verwachten-dat-de-manager-het-oplost": "Waarom collega's verwachten dat de manager het gedoe oplost",
};

/* -------------------------------------------------------------- situaties */

// Opbouw per situatie:
//   tekst          wat de deelnemer leest
//   dilemma        welk van de zes dilemma's centraal staat
//   centraal       het dilemma in deze situatie, voor beoordelaars
//   bronnen        de artikelen waaraan de situatie is ontleend
//   opties         vier handelingsstellingen in de ik-vorm; type = het gedrag
//                  dat de optie vertegenwoordigt, met voordeel en afweging
//   verandering    de omstandigheid die bij de tweede keuze verandert
//   opbrengstvraag vraagt kort wat de aanpak voor het team moet opleveren
//   vervolgvraag   alleen gesteld als de deelnemer een bepaald type kiest
//
// De tweede keuze gebruikt altijd dezelfde vier opties, zodat de twee keuzes
// vergelijkbaar zijn. De volgorde van de letters wisselt per situatie, zodat
// er geen vaste plek is voor een bepaald type.

export const SITUATIES = [
  {
    id: "S01",
    titel: "Klachten na een nieuwe werkwijze",
    dilemma: "D1",
    tekst:
      "Drie weken geleden is je team overgestapt op een nieuwe manier van plannen. Er komen klachten binnen: afspraken met klanten schuiven en twee collega's zeggen dat de nieuwe werkwijze niet werkt. Anderen vinden het vooral wennen.",
    centraal:
      "Snel een besluit nemen om de klachten te stoppen, of eerst uitzoeken wat er werkelijk misgaat.",
    bronnen: ["het-echte-probleem-of-het-zichtbare", "onder-druk-wordt-leiderschap-smaller"],
    opties: [
      {
        id: "A", type: "K",
        tekst: "Ik besluit welke onderdelen van de nieuwe planning blijven en wie vanaf morgen de klantafspraken bewaakt.",
        voordeel: "Klanten en collega's weten snel waar ze aan toe zijn.",
        afweging: "De oorzaak van de klachten blijft mogelijk onbekend en het team heeft weinig invloed op het besluit.",
      },
      {
        id: "B", type: "W",
        tekst: "Ik zoek met twee collega's uit op welk moment in het planproces de klantafspraken gaan schuiven.",
        voordeel: "Je pakt de plek aan waar het werkelijk misgaat.",
        afweging: "Het kost tijd, en ondertussen lopen de klachten door.",
      },
      {
        id: "C", type: "G",
        tekst: "Ik vraag het team welke aannames achter de nieuwe werkwijze zaten en welke volgens hen niet kloppen.",
        voordeel: "Twijfels en verschillen in het team komen op tafel, ook van wie minder snel iets zegt.",
        afweging: "Het gesprek kan blijven hangen zonder dat er iets verandert voor de klant.",
      },
      {
        id: "D", type: "V",
        tekst: "Ik spreek af dat we één onderdeel twee weken anders doen en daarna samen bekijken wat het oplevert.",
        voordeel: "Het team leert in de praktijk wat werkt, met een beperkt risico.",
        afweging: "Twee weken lang blijft het voor klanten deels onduidelijk.",
      },
    ],
    verandering: {
      soort: "tijd",
      tekst: "Je directeur wil morgenochtend van je horen hoe je de klachten aanpakt.",
    },
  },
  {
    id: "S02",
    titel: "Een voorstel waar niemand iets van zegt",
    dilemma: "D1",
    tekst:
      "Je team moet deze week kiezen hoe het een extra opdracht inpast. Jij hebt een voorstel klaar. In het overleg stellen een paar mensen een vraag, de meesten zijn stil. Niemand maakt bezwaar.",
    centraal:
      "Doorpakken op een voorstel waar niemand bezwaar tegen maakt, of eerst onderzoeken wat de stilte betekent.",
    bronnen: ["onder-druk-wordt-leiderschap-smaller", "de-vergadering-was-het-eens-het-team-niet"],
    opties: [
      {
        id: "A", type: "G",
        tekst: "Ik vraag eerst de mensen die nog niets zeiden wat zij in het voorstel zien missen.",
        voordeel: "Je hoort ook de stillere collega's voordat het besluit valt.",
        afweging: "Het besluit schuift op en de luidere collega's kunnen het als vertraging ervaren.",
      },
      {
        id: "B", type: "K",
        tekst: "Ik stel het voorstel vast, benoem wie het uitvoert en wanneer we de voortgang bekijken.",
        voordeel: "Er is meteen duidelijkheid over wie wat doet.",
        afweging: "Stilte wordt gelezen als instemming; twijfels komen later in de uitvoering terug.",
      },
      {
        id: "C", type: "P",
        tekst: "Ik laat zien welk bestaand werk voor de extra opdracht moet wijken en vraag of dat klopt.",
        voordeel: "De extra opdracht komt niet ongemerkt bovenop het bestaande werk.",
        afweging: "Het gesprek gaat over capaciteit, terwijl de twijfel over het voorstel zelf kan blijven liggen.",
      },
      {
        id: "D", type: "R",
        tekst: "Ik geef het team een kader en vraag hun binnen twee dagen zelf de verdeling te maken.",
        voordeel: "Wie het werk doet, bepaalt hoe het wordt ingepast.",
        afweging: "Je eigen voorstel en kennis worden minder benut, en het team heeft er tijd voor nodig.",
      },
    ],
    verandering: {
      soort: "informatie",
      tekst: "Na het overleg zegt een ervaren collega onder vier ogen dat het voorstel volgens haar een risico heeft dat niemand hardop noemde.",
    },
    opbrengstvraag: true,
  },
  {
    id: "S03",
    titel: "Iedereen knikt",
    dilemma: "D2",
    tekst:
      "In het werkoverleg bespreek je een nieuwe werkverdeling. Iedereen knikt. Na afloop hoor je bij de koffieautomaat dat meerdere collega's er niets in zien. Het team staat bekend als prettig en collegiaal.",
    centraal:
      "De goede sfeer bewaren, of benoemen dat de instemming in het overleg niet overeenkomt met wat er daarna gezegd wordt.",
    bronnen: ["waarom-aardige-teams-gevaarlijk-kunnen-zijn", "echte-inspraak-vraagt-invloed"],
    opties: [
      {
        id: "A", type: "G",
        tekst: "Ik benoem in het volgende overleg wat ik hoorde en vraag wat er in het overleg niet gezegd is.",
        voordeel: "De twijfels komen in het overleg terecht in plaats van bij de koffieautomaat.",
        afweging: "Het kan ongemakkelijk voelen en collega's kunnen zich betrapt voelen.",
      },
      {
        id: "B", type: "K",
        tekst: "Ik houd de werkverdeling aan en spreek af dat bezwaren voortaan in het overleg worden gemaakt.",
        voordeel: "De afspraak is helder en de verdeling gaat door.",
        afweging: "Wat collega's werkelijk tegenhoudt, wordt niet onderzocht.",
      },
      {
        id: "C", type: "R",
        tekst: "Ik vraag twee collega's om met het team binnen het kader een aangepaste verdeling voor te stellen.",
        voordeel: "Het team krijgt invloed op een verdeling die het zelf moet waarmaken.",
        afweging: "De onderliggende reden dat niemand iets zei, blijft mogelijk onbesproken.",
      },
      {
        id: "D", type: "V",
        tekst: "Ik stel voor de verdeling een maand te proberen en vooraf te bepalen waaraan we zien of ze werkt.",
        voordeel: "Twijfel wordt toetsbaar in plaats van een welles-nietesdiscussie.",
        afweging: "Een maand lang werkt het team met een verdeling waar het niet achter staat.",
      },
    ],
    verandering: {
      soort: "mandaat",
      tekst: "Je leidinggevende laat weten dat de werkverdeling vastligt. Het team kan alleen nog meebepalen hoe en wanneer jullie ermee starten.",
    },
  },
  {
    id: "S04",
    titel: "Twee collega's die elkaar ontwijken",
    dilemma: "D2",
    tekst:
      "Twee ervaren collega's hadden een half jaar geleden een meningsverschil over een klantdossier. Sindsdien werken ze langs elkaar heen. Ze blijven beleefd, maar overleggen alleen nog via jou. Het team merkt het en zegt er niets over.",
    centraal:
      "De rust bewaren door zelf tussenpersoon te blijven, of de spanning tussen twee collega's bespreekbaar maken.",
    bronnen: ["hoe-een-meningsverschil-een-teamconflict-wordt", "waarom-collegas-verwachten-dat-de-manager-het-oplost"],
    opties: [
      {
        id: "A", type: "G",
        tekst: "Ik nodig beiden uit voor een gesprek waarin ik benoem wat ik zie en naar hun beider kant vraag.",
        voordeel: "Het onuitgesproken meningsverschil wordt eindelijk besproken.",
        afweging: "Het gesprek kan oude spanning oprakelen zonder dat er meteen een oplossing is.",
      },
      {
        id: "B", type: "W",
        tekst: "Ik bekijk hoe hun taken op elkaar aansluiten en maak de overdracht tussen hen duidelijker.",
        voordeel: "De samenwerking hangt minder af van hoe ze zich tot elkaar verhouden.",
        afweging: "De spanning tussen hen blijft bestaan en kan op een ander moment opspelen.",
      },
      {
        id: "C", type: "R",
        tekst: "Ik zeg beiden dat ik niet langer de tussenpersoon ben en vraag hun het samen op te pakken.",
        voordeel: "Je legt de verantwoordelijkheid terug waar ze hoort.",
        afweging: "Zonder steun kunnen ze vastlopen, en dan wordt het later groter.",
      },
      {
        id: "D", type: "V",
        tekst: "Ik stel voor dat ze een maand lang één vast kort afstemmoment hebben en dat we dan terugkijken.",
        voordeel: "Een kleine, omkeerbare stap die contact herstelt zonder groot gesprek.",
        afweging: "Wat er een half jaar geleden gebeurde, blijft misschien onbesproken.",
      },
    ],
    verandering: {
      soort: "tijd",
      tekst: "Volgende week start een project waarin zij elke dag moeten samenwerken.",
    },
  },
  {
    id: "S05",
    titel: "Een overdracht tussen twee teams",
    dilemma: "D3",
    tekst:
      "Twee teams wijzen naar elkaar omdat werk bij de overdracht blijft liggen. Over vier dagen moet er een oplossing zijn. Beide teams vragen jou om een beslissing.",
    centraal:
      "Zelf beslissen wie de overdracht bewaakt, of de verantwoordelijkheid bij de twee teams laten.",
    bronnen: ["drie-dagen-vertraging-of-drie-dagen-minder", "wanneer-helpen-omslaat-in-overnemen"],
    opties: [
      {
        id: "A", type: "K",
        tekst: "Ik spreek voor de komende vier dagen af wie elke overdracht bewaakt.",
        voordeel: "Het werk komt direct weer in beweging.",
        afweging: "De teams leren niet hoe ze dit zelf voorkomen, en kijken de volgende keer weer naar jou.",
      },
      {
        id: "B", type: "W",
        tekst: "Ik vraag beide teams samen één vastgelopen overdracht te reconstrueren.",
        voordeel: "Beide teams zien wat de vertraging aan de andere kant betekent.",
        afweging: "Het kost tijd die de teams onder deze druk liever anders besteden.",
      },
      {
        id: "C", type: "R",
        tekst: "Ik geef de teams een gezamenlijk resultaat en vraag hun zelf een werkafspraak te maken.",
        voordeel: "Wie het werk doet, maakt de afspraak en voelt zich er eigenaar van.",
        afweging: "Als het vertrouwen tussen de teams laag is, komen ze er misschien niet uit.",
      },
      {
        id: "D", type: "G",
        tekst: "Ik vraag beide teams eerst hardop te maken wat zij van elkaar verwachten.",
        voordeel: "Onuitgesproken verwachtingen worden zichtbaar voordat er iets wordt afgesproken.",
        afweging: "Er ligt na het gesprek nog geen afspraak over wie wat bewaakt.",
      },
    ],
    verandering: {
      soort: "tijd",
      tekst: "De opdrachtgever wil binnen een uur weten wie de lopende overdrachten bewaakt.",
    },
    opbrengstvraag: true,
    vervolgvraag: {
      alsType: "K",
      vraag: "Je grijpt tijdelijk zelf in. Wanneer en op welke manier krijgen de teams weer zelf beslisruimte?",
    },
  },
  {
    id: "S06",
    titel: "Een voorstel dat morgen weg moet",
    dilemma: "D3",
    tekst:
      "Een medewerker werkt aan een voorstel voor een belangrijke klant. Morgen moet het weg. Hij loopt vast en vraagt jou om hulp. Jij ziet direct wat er moet gebeuren.",
    centraal:
      "Het werk (deels) overnemen zodat het op tijd goed is, of ondersteunen zodat de medewerker eigenaar blijft.",
    bronnen: ["wanneer-helpen-omslaat-in-overnemen", "ondersteunen-is-iets-anders-dan-redden"],
    opties: [
      {
        id: "A", type: "K",
        tekst: "Ik bepaal de opbouw van het voorstel, schrijf het lastigste deel zelf en hij maakt de rest af.",
        voordeel: "Het voorstel is morgen op tijd en op niveau.",
        afweging: "Hij leert niet hoe hij dit de volgende keer zelf doet.",
      },
      {
        id: "B", type: "R",
        tekst: "Ik vraag welke mogelijkheden hij ziet en wat hij van mij nodig heeft om het zelf af te ronden.",
        voordeel: "Hij blijft eigenaar en jij blijft dichtbij.",
        afweging: "Het voorstel wordt misschien minder goed dan wanneer jij het zou schrijven.",
      },
      {
        id: "C", type: "P",
        tekst: "Ik haal ander werk bij hem weg zodat hij vandaag de tijd heeft om het voorstel af te maken.",
        voordeel: "Hij krijgt ruimte om het zelf te doen.",
        afweging: "Als het om meer dan tijd gaat, lost extra tijd het vastlopen niet op.",
      },
      {
        id: "D", type: "W",
        tekst: "Ik loop met hem door waar het vastloopt en welke informatie of bevoegdheid hem ontbreekt.",
        voordeel: "Je vindt wat hem blokkeert, ook voor een volgende keer.",
        afweging: "Het kost tijd vlak voor een harde termijn.",
      },
    ],
    verandering: {
      soort: "informatie",
      tekst: "In het gesprek blijkt dat hij niet wist dat hij zelf mocht afwijken van het standaardvoorstel. Daar zat voor hem de blokkade.",
    },
    vervolgvraag: {
      alsType: "K",
      vraag: "Je neemt een deel over. Wanneer en hoe geef je de verantwoordelijkheid voor dit soort voorstellen weer aan hem terug?",
    },
  },
  {
    id: "S07",
    titel: "Steeds te laat aangeleverd",
    dilemma: "D4",
    tekst:
      "Een collega levert zijn deel van de maandrapportage voor de derde keer te laat aan. Twee anderen moeten daardoor in het weekend doorwerken. Ze beginnen er onderling over te mopperen.",
    centraal:
      "De collega aanspreken op een afspraak, of onderzoeken wat er in de keten of in zijn werkpakket meespeelt.",
    bronnen: [
      "te-lang-wachten-met-een-moeilijk-gesprek",
      "een-lastig-gesprek-begint-vaak-met-een-te-snelle-conclusie",
      "gedrag-is-nooit-alleen-van-de-persoon",
    ],
    opties: [
      {
        id: "A", type: "G",
        tekst: "Ik bespreek met hem de drie concrete keren, het effect op collega's en vraag naar zijn kant.",
        voordeel: "Je benoemt het op tijd en houdt ruimte voor wat jij nog niet weet.",
        afweging: "Als de oorzaak buiten hem ligt, verandert een gesprek alleen weinig.",
      },
      {
        id: "B", type: "K",
        tekst: "Ik spreek een vaste aanleverdatum af en dat hij een werkdag vooraf meldt als het niet lukt.",
        voordeel: "Er ligt een duidelijke en toetsbare afspraak.",
        afweging: "Wat de vertraging veroorzaakt, blijft buiten beeld.",
      },
      {
        id: "C", type: "W",
        tekst: "Ik breng met de betrokkenen in kaart wat hij van anderen nodig heeft om op tijd te leveren.",
        voordeel: "Je ziet of het probleem in de keten zit in plaats van bij één persoon.",
        afweging: "Het persoonlijke gesprek schuift op, terwijl collega's al mopperen.",
      },
      {
        id: "D", type: "P",
        tekst: "Ik bekijk met hem zijn totale werkpakket en spreek af wat in die week voorgaat of wacht.",
        voordeel: "Als het werk niet past, wordt dat een gezamenlijke keuze.",
        afweging: "De afspraak zelf en het effect op collega's blijven onbesproken.",
      },
    ],
    verandering: {
      soort: "informatie",
      tekst: "Je hoort dat hij de cijfers van een andere afdeling zelf ook steeds pas op het laatste moment krijgt.",
    },
    opbrengstvraag: true,
  },
  {
    id: "S08",
    titel: "Informatie die verloren gaat bij de overdracht",
    dilemma: "D4",
    tekst:
      "Bij de overdracht tussen twee diensten gaat voor de derde keer in een maand belangrijke informatie verloren. Het gebeurt steeds als dezelfde collega de overdracht doet. Hij is ervaren en zegt dat het druk was.",
    centraal:
      "De collega aanspreken op de herhaalde fout, of onderzoeken wat er rond het overdrachtsmoment misgaat.",
    bronnen: ["ervaring-wordt-niet-vanzelf-een-les", "voorkom-de-tweede-pijl", "gedrag-is-nooit-alleen-van-de-persoon"],
    opties: [
      {
        id: "A", type: "G",
        tekst: "Ik ga met hem in gesprek over wat er bij die drie overdrachten precies is gebeurd.",
        voordeel: "Hij krijgt de kans zijn kant te vertellen en het patroon zelf te zien.",
        afweging: "Als de overdracht zelf slecht is ingericht, gaat het gesprek over de verkeerde vraag.",
      },
      {
        id: "B", type: "W",
        tekst: "Ik volg met de betrokkenen één overdracht van begin tot eind om te zien waar informatie wegvalt.",
        voordeel: "Je ziet wat er werkelijk gebeurt, los van wie het doet.",
        afweging: "Het kost tijd en de collega kan het ervaren als controle.",
      },
      {
        id: "C", type: "V",
        tekst: "Ik spreek af dat we twee weken een kort controlemoment bij de overdracht proberen en dan evalueren.",
        voordeel: "Een kleine aanpassing die direct effect kan hebben.",
        afweging: "Je weet nog niet of het controlemoment het echte probleem raakt.",
      },
      {
        id: "D", type: "P",
        tekst: "Ik bekijk met het team welk werk rond het overdrachtsmoment kan wachten, zodat er ruimte is.",
        voordeel: "Als drukte de oorzaak is, neem je die serieus.",
        afweging: "Als het niet aan de drukte ligt, verandert er weinig.",
      },
    ],
    verandering: {
      soort: "tijd",
      tekst: "Over vijf dagen komt er een externe audit. De overdracht moet dan aantoonbaar op orde zijn.",
    },
  },
  {
    id: "S09",
    titel: "Nog een initiatief erbij",
    dilemma: "D5",
    tekst:
      "De directie vraagt jouw team mee te doen aan een nieuw verbeterprogramma. Het idee is goed. Het team zit al vol, twee lopende verbeteringen liggen stil en mensen werken regelmatig over.",
    centraal:
      "Ja zeggen en het werk vandaag laten doorgaan, of de werkdruk begrenzen door zichtbaar te maken wat er moet wijken.",
    bronnen: ["elk-nieuw-initiatief-is-ook-een-besluit-over-capaciteit", "als-ieder-goed-idee-meteen-een-deadline-krijgt"],
    opties: [
      {
        id: "A", type: "P",
        tekst: "Ik leg de directie voor welk lopend werk later komt of stopt als we meedoen.",
        voordeel: "De keuze over wat wacht ligt niet stilzwijgend bij de medewerkers.",
        afweging: "Het kan bij de directie overkomen als terughoudendheid.",
      },
      {
        id: "B", type: "K",
        tekst: "Ik zeg ja, verdeel het werk over twee collega's en zet een duidelijke startdatum.",
        voordeel: "Het programma krijgt meteen een eigenaar en een datum.",
        afweging: "Het komt bovenop het bestaande werk, dat niet minder wordt.",
      },
      {
        id: "C", type: "R",
        tekst: "Ik leg het verzoek met de grenzen bij het team neer en vraag hoe zij het willen inpassen.",
        voordeel: "Het team weegt zelf af wat haalbaar is.",
        afweging: "Een team dat al vol zit, kiest misschien voor alles een beetje.",
      },
      {
        id: "D", type: "V",
        tekst: "Ik stel voor met één klein onderdeel te starten en na zes weken te kijken of meer haalbaar is.",
        voordeel: "Je doet mee zonder je in één keer vast te leggen.",
        afweging: "Ook een klein onderdeel kost tijd die er nu eigenlijk niet is.",
      },
    ],
    verandering: {
      soort: "mandaat",
      tekst: "De directie laat weten dat er niets van het lopende werk mag vervallen. Het programma moet er volledig bij.",
    },
    vervolgvraag: {
      alsType: "K",
      vraag: "Je verdeelt het werk zelf. Wanneer bespreek je met het team of het naast het bestaande werk vol te houden is?",
    },
  },
  {
    id: "S10",
    titel: "Een collega valt langdurig uit",
    dilemma: "D5",
    tekst:
      "Een collega valt voor langere tijd uit. Het team vangt het werk al zes weken op. Niemand klaagt, het rooster is rond en de resultaten zijn op peil. Je ziet wel dat drie mensen structureel overwerken.",
    centraal:
      "Blij zijn dat de resultaten op peil blijven, of de prijs die het team betaalt zichtbaar maken en begrenzen.",
    bronnen: ["als-een-collega-uitvalt-wordt-het-hele-team-geraakt", "werkdruk-of-onduidelijkheid"],
    opties: [
      {
        id: "A", type: "P",
        tekst: "Ik maak met het team zichtbaar welk werk blijft, welk werk wacht en wie de gevolgen merkt.",
        voordeel: "De stille herverdeling wordt een bewuste keuze.",
        afweging: "Sommige klanten of collega's merken dat er werk blijft liggen.",
      },
      {
        id: "B", type: "G",
        tekst: "Ik vraag het team wat deze situatie hen inmiddels kost, en niet alleen of het nog lukt.",
        voordeel: "Een loyaal team krijgt ruimte om eerlijk te zeggen wat het opvangen kost.",
        afweging: "Er verandert pas iets als er na het gesprek ook keuzes volgen.",
      },
      {
        id: "C", type: "W",
        tekst: "Ik bekijk met het team hoe we taken en rollen anders inrichten voor de komende maanden.",
        voordeel: "Je maakt van een noodoplossing een werkbare inrichting.",
        afweging: "Herinrichten kost energie van een team dat al veel draagt.",
      },
      {
        id: "D", type: "V",
        tekst: "Ik stel voor drie weken een andere verdeling te proberen en dan samen te kijken wat het oplevert.",
        voordeel: "Een omkeerbare stap die het team mee kan beoordelen.",
        afweging: "Drie weken kan lang zijn voor wie nu al overwerkt.",
      },
    ],
    verandering: {
      soort: "mandaat",
      tekst: "Je hoort dat er tot het nieuwe jaar geen budget is voor vervanging of inhuur.",
    },
    opbrengstvraag: true,
  },
  {
    id: "S11",
    titel: "Een nieuw overleg halverwege",
    dilemma: "D6",
    tekst:
      "Je team probeert sinds vier weken een nieuwe vorm van werkoverleg, afgesproken voor acht weken. De meningen zijn verdeeld. Een paar mondige collega's vinden het tijdverspilling en willen terug naar de oude vorm.",
    centraal:
      "De afgesproken proef vasthouden, tussentijds bijstellen of stoppen.",
    bronnen: ["stoppen-is-ook-leiderschap", "waarom-experimenteren-essentieel-is-voor-betere-samenwerking"],
    opties: [
      {
        id: "A", type: "V",
        tekst: "Ik bespreek met het team wat we tot nu toe zien en welk onderdeel we nu aanpassen.",
        voordeel: "De proef wordt beter op basis van wat het team leert.",
        afweging: "Door tussentijds aan te passen, is na acht weken minder duidelijk wat werkte.",
      },
      {
        id: "B", type: "K",
        tekst: "Ik houd vast aan de afgesproken acht weken en neem pas daarna een besluit.",
        voordeel: "De afspraak blijft staan en de proef krijgt een eerlijke kans.",
        afweging: "Wie nu afhaakt, doet de komende weken misschien niet meer echt mee.",
      },
      {
        id: "C", type: "R",
        tekst: "Ik laat het team zelf beslissen of en hoe het met de nieuwe vorm verdergaat.",
        voordeel: "Het team is eigenaar van zijn eigen overleg.",
        afweging: "De mondigste collega's bepalen mogelijk de uitkomst.",
      },
      {
        id: "D", type: "P",
        tekst: "Ik stop met de nieuwe vorm, omdat de tijd nu beter naar het lopende werk kan.",
        voordeel: "Je geeft tijd terug aan het werk dat nu voorgaat.",
        afweging: "Wat de proef had kunnen opleveren, blijft onbekend.",
      },
    ],
    verandering: {
      soort: "informatie",
      tekst: "Twee stillere collega's laten je weten dat ze in de nieuwe vorm voor het eerst echt aan het woord komen.",
    },
    opbrengstvraag: true,
  },
  {
    id: "S12",
    titel: "Dezelfde lessen als vorig jaar",
    dilemma: "D6",
    tekst:
      "Bij de evaluatie van een project komen dezelfde verbeterpunten op tafel als vorig jaar: te laat signaleren, onduidelijke rollen, krappe planning. Iedereen is het erover eens. Er ligt een lijst met tien punten.",
    centraal:
      "Vasthouden aan de bekende evaluatieroutine, of de aanpak bijstellen zodat een les ook gedrag wordt.",
    bronnen: ["evalueren-is-nog-geen-leren", "ervaring-wordt-niet-vanzelf-een-les"],
    opties: [
      {
        id: "A", type: "V",
        tekst: "Ik kies met het team één punt, spreek concreet gedrag af en wanneer we kijken of het werkt.",
        voordeel: "Eén les wordt zichtbaar en toetsbaar in het volgende project.",
        afweging: "Negen andere punten blijven voorlopig liggen.",
      },
      {
        id: "B", type: "W",
        tekst: "Ik onderzoek met het team wat in onze werkwijze ervoor zorgt dat deze punten steeds terugkomen.",
        voordeel: "Je raakt aan wat het patroon in stand houdt.",
        afweging: "Een onderzoek levert nog geen ander gedrag op in het volgende project.",
      },
      {
        id: "C", type: "R",
        tekst: "Ik vraag het team zelf te kiezen welke les ze oppakken en wie daar eigenaar van is.",
        voordeel: "Het team bepaalt zelf waar het energie in steekt.",
        afweging: "Het team kiest mogelijk de makkelijkste les in plaats van de belangrijkste.",
      },
      {
        id: "D", type: "P",
        tekst: "Ik bespreek met het team welke punten we bewust laten liggen, zodat er tijd is voor wat we oppakken.",
        voordeel: "Er komt ruimte voor verbetering in plaats van een lijst die blijft liggen.",
        afweging: "Het voelt alsof je problemen accepteert die iedereen herkent.",
      },
    ],
    verandering: {
      soort: "mandaat",
      tekst: "De directie schrijft voor alle teams hetzelfde verbeterplan voor. Jullie kiezen alleen hoe je het in je eigen team toepast.",
    },
  },
];

/* ---------------------------------------------------- interpretatieregels */

// De getallen achter het rapport. Een wijziging hier is een nieuwe versie.
export const REGELS = {
  // Eén type krijgt de profielnaam als het minstens zo vaak als eerste keuze
  // terugkomt, in minstens zoveel verschillende dilemma's.
  enkelMinEerste: 4,
  enkelMinDilemmas: 3,
  // Een tweede type mag in de naam als het minstens zo vaak terugkomt, in
  // minstens zoveel dilemma's, en beide samen minstens combinatieMinSamen.
  steunMinEerste: 3,
  steunMinDilemmas: 2,
  combinatieMinSamen: 7,
  // Een uitspraak over een veranderde omstandigheid vraagt minstens zoveel
  // afzonderlijke situaties met dezelfde soort verandering en dezelfde
  // richting.
  veranderingMinSituaties: 2,
  // Een ontwikkelkans geldt als onderbouwd bij minstens zoveel afzonderlijke
  // situaties; anders wordt hij als verkenningsvraag geformuleerd.
  kansMinSituaties: 2,
  // Gewicht bij het rangschikken: zo zwaar telt een type van het profiel mee
  // bovenop het aantal situaties dat een kans onderbouwt.
  kansBonusHoofdtype: 2,
  kansBonusTweedeType: 1,
  kansBonusVeranderType: 1,
  // Wisselde iemand aantoonbaar naar een andere aanpak bij een veranderde
  // omstandigheid, dan krijgt de best onderbouwde kans van die aanpak een plek
  // bij de drie -- mits die kans zelf onderbouwd is.
  kansPlekVoorVerandering: true,
};

// De regels in woorden. Deze tekst staat in het rapport onder "Zo kwam dit
// profiel tot stand" en in het beoordelingsscherm.
export const REGELS_UITLEG = [
  {
    id: "R1",
    titel: "Eerste keuzes tellen voor het profiel",
    tekst:
      "Het profiel is gebaseerd op je eerste keuze per situatie. Je tweede keuze in dezelfde situatie telt niet als extra bevestiging; die gebruiken we alleen om te beschrijven wat er verandert als de omstandigheden veranderen.",
  },
  {
    id: "R2",
    titel: "Elke aanpak had evenveel kansen",
    tekst:
      "Elk van de zes aanpakken kwam in 8 van de 12 situaties als optie voor, verspreid over minstens vier dilemma's. Bij elke aanpak zie je hoe vaak hij gekozen kon worden, hoe vaak je hem koos en in welke situaties.",
  },
  {
    id: "R3",
    titel: "Een profielnaam vraagt een herkenbaar patroon",
    tekst:
      "Een aanpak geeft je profiel zijn naam als je hem in minstens 4 situaties als eerste koos, in minstens 3 verschillende dilemma's.",
  },
  {
    id: "R4",
    titel: "Een combinatie vraagt steun voor beide delen",
    tekst:
      "Een tweede aanpak komt in de naam als je die in minstens 3 situaties koos, in minstens 2 dilemma's, en beide aanpakken samen minstens 7 van de 12 situaties beslaan. De aanpak die je het vaakst koos, staat voorop.",
  },
  {
    id: "R5",
    titel: "Geen patroon is ook een uitkomst",
    tekst:
      "Is er geen aanpak die aan deze grenzen voldoet, dan heet je profiel 'Jouw leiderschap verschilt per situatie' en laat het rapport zien waar je welke aanpak koos. Dat is geen lagere uitkomst; het is een andere.",
  },
  {
    id: "R6",
    titel: "Van aanpak wisselen is geen oordeel",
    tekst:
      "Of je bij een veranderde omstandigheid van aanpak wisselt, krijgt geen positieve of negatieve waardering. Een uitspraak over bijvoorbeeld tijdsdruk doen we alleen als je in minstens 2 van de 4 situaties met tijdsdruk dezelfde kant op wisselde.",
  },
  {
    id: "R7",
    titel: "Ontwikkelkansen volgen uit je keuzes",
    tekst:
      "Elke kans hoort bij een aanpak en heeft een vaste aanleiding in je keuzes. Kansen worden gerangschikt op het aantal afzonderlijke situaties dat ze onderbouwt, plus een vast gewicht voor de aanpakken in je profiel. Wissel je bij een veranderde omstandigheid aantoonbaar naar een andere aanpak, dan krijgt de best onderbouwde kans van die aanpak een plek bij de drie. Steunt een kans op minder dan 2 situaties, dan staat hij er als verkenningsvraag.",
  },
  {
    id: "R8",
    titel: "Geen normen, geen geschiktheid",
    tekst:
      "Er is geen vergelijking met andere leidinggevenden, geen score en geen oordeel over geschiktheid. Het rapport beschrijft keuzes in voorbeeldsituaties en is bedoeld als begin van een gesprek.",
  },
];

/* --------------------------------------------------------- ontwikkelkansen */

// Elke kans heeft een aanleiding: een vaste regel over de keuzes die hem
// relevant maken. De rangorde volgt uit die regels; er zit geen AI tussen.
//
//   moment     eerste     -> de eerste keuze telt
//              beide      -> eerste of tweede keuze (de situatie telt één keer)
//              wisselNaar -> de tweede keuze, alleen als die anders was dan de eerste
//              bleef      -> eerste en tweede keuze waren hetzelfde
//              wisselWeg  -> de eerste keuze, alleen als de tweede anders was
//   typen      welke gekozen aanpak(ken) meetellen
//   waarOptie  alleen situaties waarin deze aanpak óók een optie was
//   situaties  alleen deze situaties
//   verandering alleen situaties met deze soort verandering
//
// aanleidingTekst beschrijft in één zin wat er gekozen is; het rapport zet de
// titels van de situaties erachter.

export const KANSEN = [
  // Koersgever
  {
    id: "K1", type: "K",
    titel: "Organiseer tegenspraak vóór het besluit",
    tekst: "Nodig vóór een besluit gericht tegenspraak uit.",
    handeling: "Stel vóór je volgende besluit twee collega's de vraag: welke aanname in dit plan klopt volgens jou niet?",
    teamMerkt: "Collega's merken dat hun twijfel welkom is vóórdat het besluit valt, en niet pas in de wandelgang.",
    vraag: "Bij welk besluit van jou had een collega een bezwaar dat je pas achteraf hoorde?",
    aanleiding: { moment: "beide", typen: ["K"], waarOptie: "G" },
    aanleidingTekst: "Je koos ervoor zelf de koers te bepalen in situaties waarin je ook eerst aannames kon laten toetsen",
    proef: {
      werksituatie: "Elk overleg waarin jij een voorstel inbrengt of een besluit neemt.",
      gedrag: "Vraag vóór het besluit gericht twee mensen wat zij over het hoofd zien, en begin bij wie nog niets zei.",
      bijhouden: "Noteer na elk besluit of de tegenspraak iets veranderde aan het besluit, en zo ja wat.",
      collegavraag: "Had je de afgelopen maand de ruimte om bezwaar te maken vóórdat een besluit viel?",
    },
  },
  {
    id: "K2", type: "K",
    titel: "Maak zichtbaar waarover het team zelf beslist",
    tekst: "Maak zichtbaar waarover het team zelf beslist.",
    handeling: "Schrijf drie soorten beslissingen op die het team voortaan zonder jou neemt, en bespreek die lijst in het werkoverleg.",
    teamMerkt: "Collega's hoeven minder vaak toestemming te vragen en weten waar hun beslisruimte begint en eindigt.",
    vraag: "Over welke beslissingen weet je team eigenlijk niet of het die zelf mag nemen?",
    aanleiding: { moment: "beide", typen: ["K"], waarOptie: "R" },
    aanleidingTekst: "Je nam zelf het besluit in situaties waarin je de beslissing ook bij het team kon leggen",
    proef: {
      werksituatie: "Elke vraag van een collega die begint met 'mag ik…' of 'wat wil jij…'.",
      gedrag: "Benoem bij zo'n vraag of dit een beslissing is die de collega zelf neemt, en zeg dat hardop.",
      bijhouden: "Houd bij welke vragen je terugaf en welke je zelf beantwoordde, en waarom.",
      collegavraag: "Weet je beter dan een maand geleden welke beslissingen je zelf mag nemen?",
    },
  },
  {
    id: "K3", type: "K",
    titel: "Spreek bij ingrijpen af wanneer je de regie teruggeeft",
    tekst: "Spreek bij tijdelijk ingrijpen meteen af wanneer en aan wie je de regie teruggeeft.",
    handeling: "Zeg bij elk tijdelijk ingrijpen in één zin wie daarna beslist en vanaf wanneer.",
    teamMerkt: "Collega's weten wanneer ze weer zelf aan zet zijn, en tijdelijk ingrijpen blijft tijdelijk.",
    vraag: "Welke regie die je ooit tijdelijk overnam, ligt nog steeds bij jou?",
    aanleiding: { moment: "beide", typen: ["K"], situaties: ["S05", "S06", "S09"], ookWisselNaar: true },
    aanleidingTekst: "Je koos ervoor zelf in te grijpen of de regie te nemen, of wisselde daarnaar toen de omstandigheden veranderden",
    proef: {
      werksituatie: "Kies één terugkerende situatie waarin jij onder druk tijdelijk de regie neemt.",
      gedrag: "Benoem elke keer wie daarna beslist en wanneer.",
      bijhouden: "Houd bij of de overdracht echt plaatsvond.",
      collegavraag: "Wist je wanneer je weer zelf aan zet was, en wat had je toen nog van mij nodig?",
    },
  },
  // Gespreksopener
  {
    id: "G1", type: "G",
    titel: "Sluit een gesprek af met besluit, eigenaar en terugkommoment",
    tekst: "Sluit een gesprek af met een besluit, een eigenaar en een terugkommoment.",
    handeling: "Eindig je volgende lastige gesprek met drie vragen: wat besluiten we, wie pakt het op, en wanneer kijken we terug?",
    teamMerkt: "Gesprekken leveren zichtbaar iets op, en collega's weten wie wat oppakt.",
    vraag: "Welk goed gesprek van de afgelopen tijd heeft nog geen vervolg gekregen?",
    aanleiding: { moment: "eerste", typen: ["G"], waarOptieEen: ["K", "P"] },
    aanleidingTekst: "Je koos ervoor eerst het gesprek te openen in situaties waarin ook een direct besluit of een keuze over voorrang mogelijk was",
    proef: {
      werksituatie: "Elk gesprek waarin je een verschil of spanning bespreekbaar maakt.",
      gedrag: "Rond af met een besluit, een eigenaar en een datum waarop je terugkijkt.",
      bijhouden: "Noteer per gesprek of die drie er aan het einde lagen, en wat er op het terugkommoment bleek.",
      collegavraag: "Wist je na onze gesprekken de afgelopen maand wat er besloten was en wie het oppakte?",
    },
  },
  {
    id: "G2", type: "G",
    titel: "Benoem bij spanning ook je eigen standpunt",
    tekst: "Benoem bij spanning ook je eigen standpunt.",
    handeling: "Zeg in je volgende gesprek over een spanning, nadat je de ander hebt gehoord, in twee zinnen wat jij ervan vindt en waarom.",
    teamMerkt: "Collega's weten waar jij staat en hoeven dat niet te raden.",
    vraag: "In welk gesprek over spanning hield je je eigen standpunt achter, en wat deed dat met het gesprek?",
    aanleiding: { moment: "eerste", typen: ["G"], situaties: ["S03", "S04", "S07", "S08"] },
    aanleidingTekst: "Je opende het gesprek in situaties waarin spanning of een herhaald probleem speelde",
    proef: {
      werksituatie: "Gesprekken waarin spanning zit tussen collega's of tussen jou en een collega.",
      gedrag: "Benoem na het luisteren je eigen standpunt en wat je van de ander vraagt.",
      bijhouden: "Noteer of je je standpunt benoemde en hoe het gesprek daarna verliep.",
      collegavraag: "Was het de afgelopen maand duidelijk wat ik vond, ook als het schuurde?",
    },
  },
  {
    id: "G3", type: "G",
    titel: "Vraag stillere collega's eerst, en laat zien wat hun inbreng deed",
    tekst: "Vraag stillere collega's vóór het besluit om hun perspectief en laat zien wat hun inbreng heeft veranderd.",
    handeling: "Vraag in je volgende overleg eerst de twee mensen die nog niets zeiden, en vertel na het besluit wat hun inbreng veranderde.",
    teamMerkt: "Ook wie minder snel het woord neemt, merkt dat zijn perspectief meeweegt.",
    vraag: "Wiens perspectief ontbreekt meestal als jouw team een besluit neemt?",
    aanleiding: { moment: "beide", typen: ["G"], situaties: ["S01", "S02", "S03", "S05"] },
    aanleidingTekst: "Je koos ervoor verschillen en verwachtingen op tafel te krijgen in situaties waarin een groep moest besluiten",
    proef: {
      werksituatie: "Overleggen waarin het team een besluit neemt.",
      gedrag: "Vraag eerst de stillere collega's, en koppel na het besluit terug wat hun inbreng veranderde.",
      bijhouden: "Noteer wie je eerst vroeg en wat hun inbreng aan het besluit veranderde.",
      collegavraag: "Had je de afgelopen maand het gevoel dat jouw inbreng iets veranderde aan besluiten?",
    },
  },
  // Ruimtegever
  {
    id: "R1", type: "R",
    titel: "Maak duidelijk wat het team zelf beslist en wanneer het jou inschakelt",
    tekst: "Maak duidelijk welke beslissingen het team zelf neemt en wanneer het jou inschakelt.",
    handeling: "Spreek met het team één zin af: 'Hierover beslissen jullie zelf, en bij dit signaal schakelen jullie mij in.'",
    teamMerkt: "Ruimte voelt niet als 'zoek het maar uit', omdat duidelijk is wanneer je wél beschikbaar bent.",
    vraag: "Waar weet je team niet goed of het jou moet inschakelen of het zelf moet oplossen?",
    aanleiding: { moment: "beide", typen: ["R"], waarOptie: "K" },
    aanleidingTekst: "Je legde de beslissing bij het team in situaties waarin je ook zelf de koers kon bepalen",
    proef: {
      werksituatie: "Een terugkerend type beslissing dat je bij het team legt.",
      gedrag: "Maak vooraf duidelijk wat het team zelf beslist en bij welk signaal het jou inschakelt.",
      bijhouden: "Houd bij wanneer het team je inschakelde en of dat bij het afgesproken signaal was.",
      collegavraag: "Wist je de afgelopen maand wanneer je zelf kon beslissen en wanneer je mij moest inschakelen?",
    },
  },
  {
    id: "R2", type: "R",
    titel: "Grijp gericht in waar jouw mandaat nodig is",
    tekst: "Grijp gericht in bij knelpunten waarvoor jouw mandaat nodig is.",
    handeling: "Vraag bij het volgende knelpunt dat het team niet oplost: ligt dit buiten de ruimte van het team? Zo ja, pak dat ene stuk zelf op.",
    teamMerkt: "Het team loopt niet vast op iets wat alleen jij kunt regelen, zoals een besluit hogerop of een grens met een andere afdeling.",
    vraag: "Bij welk knelpunt van je team was eigenlijk jouw mandaat nodig, terwijl je de ruimte bij het team liet?",
    aanleiding: { moment: "bleef", typen: ["R"], verandering: ["tijd", "mandaat"] },
    aanleidingTekst: "Je liet de ruimte bij het team, ook toen er minder tijd was of het mandaat veranderde",
    proef: {
      werksituatie: "Knelpunten waarop het team vastloopt.",
      gedrag: "Onderscheid wat het team zelf kan oplossen van wat jouw mandaat vraagt, en pak alleen dat laatste op.",
      bijhouden: "Noteer per knelpunt wat je bij het team liet en wat je zelf oppakte.",
      collegavraag: "Pakte ik de afgelopen maand op wat alleen ik kon regelen, en liet ik de rest bij jullie?",
    },
  },
  {
    id: "R3", type: "R",
    titel: "Bespreek na een gedelegeerd besluit wat het team nodig had",
    tekst: "Bespreek na een gedelegeerd besluit wat het team nodig had om zelfstandig te handelen.",
    handeling: "Vraag na het volgende besluit dat het team zelf nam: wat hielp jullie, en wat hadden jullie van mij nodig?",
    teamMerkt: "Het team krijgt steun die past bij wat het nodig heeft, in plaats van ruimte zonder rugdekking.",
    vraag: "Wat had je team de laatste keer dat het zelf besliste, eigenlijk van jou nodig?",
    aanleiding: { moment: "eerste", typen: ["R"], situaties: ["S04", "S05", "S06", "S11", "S12"] },
    aanleidingTekst: "Je koos ervoor een beslissing of probleem bij collega's te laten",
    proef: {
      werksituatie: "Elk besluit dat je deze maand bij het team of een collega laat.",
      gedrag: "Kijk na afloop samen terug op wat hielp en wat ze van jou nodig hadden.",
      bijhouden: "Noteer per besluit wat het team zegt nodig te hebben gehad.",
      collegavraag: "Kreeg je de afgelopen maand de steun die je nodig had om zelf te beslissen?",
    },
  },
  // Werkontwerper
  {
    id: "W1", type: "W",
    titel: "Volg één vastgelopen overdracht met de betrokkenen",
    tekst: "Volg met betrokken collega's één vastgelopen overdracht van begin tot eind.",
    handeling: "Kies één overdracht die recent vastliep en loop die met de collega's aan beide kanten stap voor stap na.",
    teamMerkt: "Collega's aan beide kanten zien wat een vertraging verderop betekent, zonder dat er een schuldige wordt aangewezen.",
    vraag: "Bij welke overdracht weet iedereen wat zijn eigen stap is, maar niemand hoe het geheel loopt?",
    aanleiding: { moment: "beide", typen: ["W"], situaties: ["S05", "S07", "S08"] },
    aanleidingTekst: "Je zocht het probleem in de aansluiting tussen mensen of teams",
    proef: {
      werksituatie: "Eén overdracht tussen collega's of teams die regelmatig vastloopt.",
      gedrag: "Loop de overdracht samen met de betrokkenen van begin tot eind na en spreek één aanpassing af.",
      bijhouden: "Houd bij hoe vaak de overdracht deze maand nog vastliep, en waar.",
      collegavraag: "Is de overdracht waar je mee werkt de afgelopen maand soepeler gegaan?",
    },
  },
  {
    id: "W2", type: "W",
    titel: "Combineer een procesverbetering met een persoonlijk gesprek",
    tekst: "Combineer een procesverbetering waar nodig met een persoonlijk gesprek over een concrete werkafspraak.",
    handeling: "Voer naast je volgende procesaanpassing ook één persoonlijk gesprek met de betrokkene over wat jullie concreet afspreken.",
    teamMerkt: "Problemen worden niet alleen in het proces gezocht, en afspraken tussen mensen worden ook uitgesproken.",
    vraag: "Bij welk probleem dat je in de werkwijze zocht, speelde ook een afspraak tussen mensen?",
    aanleiding: { moment: "eerste", typen: ["W"], waarOptie: "G" },
    aanleidingTekst: "Je zocht het in de inrichting van het werk in situaties waarin ook een persoonlijk gesprek mogelijk was",
    proef: {
      werksituatie: "Een terugkerend probleem waarbij één of twee collega's betrokken zijn.",
      gedrag: "Pak de werkwijze aan én voer een persoonlijk gesprek over een concrete werkafspraak.",
      bijhouden: "Noteer welke afspraak je maakte en of die werd nagekomen.",
      collegavraag: "Was het de afgelopen maand duidelijk wat ik persoonlijk van je verwachtte?",
    },
  },
  {
    id: "W3", type: "W",
    titel: "Vraag het volgende team of de aanpassing ook daar helpt",
    tekst: "Vraag het team dat het werk overneemt of de aanpassing ook daar helpt.",
    handeling: "Vraag na je volgende procesaanpassing het team of de collega die het werk daarna oppakt: merk jij er iets van?",
    teamMerkt: "Verbeteringen worden beoordeeld door wie het effect merkt, niet alleen door wie ze bedacht.",
    vraag: "Welke verbetering in jouw team heeft nooit iemand verderop in de keten beoordeeld?",
    aanleiding: { moment: "eerste", typen: ["W"], situaties: ["S01", "S06", "S10", "S12"] },
    aanleidingTekst: "Je koos ervoor de werkwijze zelf te onderzoeken of anders in te richten",
    proef: {
      werksituatie: "Een aanpassing in de werkwijze die effect heeft op een ander team of een volgende schakel.",
      gedrag: "Vraag de volgende schakel of de aanpassing voor hen helpt.",
      bijhouden: "Noteer wat de volgende schakel zei en wat je daarmee deed.",
      collegavraag: "Heb je de afgelopen maand gemerkt dat de aanpassing in ons werk jou hielp?",
    },
  },
  // Prioriteitensteller
  {
    id: "P1", type: "P",
    titel: "Benoem bij elke nieuwe prioriteit wat vervalt of later komt",
    tekst: "Benoem bij elke nieuwe prioriteit welke taak vervalt of later komt.",
    handeling: "Zeg bij de volgende nieuwe vraag of opdracht hardop welke taak daardoor later komt of stopt.",
    teamMerkt: "Collega's hoeven niet zelf te raden wat mag blijven liggen.",
    vraag: "Welke prioriteit kwam er de afgelopen maand bij zonder dat iemand zei wat er wegviel?",
    aanleiding: { moment: "beide", typen: ["P", "K"], situaties: ["S02", "S06", "S09", "S10"] },
    aanleidingTekst: "Je koos in situaties met extra werk ervoor de verdeling zelf te bepalen of zichtbaar te maken wat wijkt",
    proef: {
      werksituatie: "Elke nieuwe vraag, opdracht of prioriteit die bij het team binnenkomt.",
      gedrag: "Benoem bij elke nieuwe prioriteit welke taak vervalt of later komt.",
      bijhouden: "Houd bij hoe vaak je dat deed en hoe vaak het erbij bleef zonder dat er iets wegviel.",
      collegavraag: "Wist je de afgelopen maand wat er mocht blijven liggen als er iets nieuws bij kwam?",
    },
  },
  {
    id: "P2", type: "P",
    titel: "Vraag collega's naar de gevolgen voor hun werk",
    tekst: "Vraag betrokken collega's naar de gevolgen voor hun werkdruk en planning.",
    handeling: "Vraag vóór je volgende keuze over voorrang twee betrokken collega's wat die keuze voor hun planning betekent.",
    teamMerkt: "Keuzes over voorrang houden rekening met wat collega's ervan merken.",
    vraag: "Welke keuze over voorrang raakte collega's meer dan je had gedacht?",
    aanleiding: { moment: "eerste", typen: ["P"], waarOptie: "G" },
    aanleidingTekst: "Je bepaalde wat voorgaat in situaties waarin je ook eerst het gesprek kon openen",
    proef: {
      werksituatie: "Elke keuze over voorrang die gevolgen heeft voor de planning van collega's.",
      gedrag: "Vraag vooraf aan wie het raakt wat het voor hun werk en planning betekent.",
      bijhouden: "Noteer per keuze of hun antwoord iets veranderde.",
      collegavraag: "Werd je de afgelopen maand gevraagd wat keuzes over voorrang voor jouw werk betekenden?",
    },
  },
  {
    id: "P3", type: "P",
    titel: "Spreek vooraf af bij welk signaal je opnieuw prioriteert",
    tekst: "Spreek vooraf af bij welk signaal je de prioriteiten opnieuw bekijkt.",
    handeling: "Spreek met het team één concreet signaal af, zoals 'twee weken achter elkaar overwerk', waarbij jullie de prioriteiten opnieuw bekijken.",
    teamMerkt: "Werkdruk wordt bespreekbaar op een afgesproken moment, niet pas als iemand uitvalt.",
    vraag: "Welk signaal van werkdruk in je team zag je pas achteraf?",
    aanleiding: { moment: "beide", typen: ["P"], situaties: ["S09", "S10", "S11", "S12"], ookWisselNaar: true },
    aanleidingTekst: "Je maakte voorrang en wat wacht zichtbaar in situaties over werkdruk en verbeterwerk",
    proef: {
      werksituatie: "Het werkoverleg, gedurende 30 dagen.",
      gedrag: "Spreek één signaal af waarbij jullie prioriteiten opnieuw bekijken, en doe dat ook als het zich voordoet.",
      bijhouden: "Houd bij of het signaal zich voordeed en wat jullie toen besloten.",
      collegavraag: "Hebben we de afgelopen maand op tijd bijgestuurd toen het te druk werd?",
    },
  },
  // Praktijkvernieuwer
  {
    id: "V1", type: "V",
    titel: "Bepaal vooraf waaraan het team merkt dat een proef helpt",
    tekst: "Bepaal vooraf waaraan het team merkt dat een experiment helpt.",
    handeling: "Schrijf bij je volgende proef vooraf in één zin op waaraan het team over drie weken merkt dat het helpt.",
    teamMerkt: "Na afloop is er een gedeelde maatstaf, in plaats van ieder zijn eigen indruk.",
    vraag: "Bij welke proef wist niemand achteraf of hij had geholpen?",
    aanleiding: { moment: "eerste", typen: ["V"] },
    aanleidingTekst: "Je koos ervoor een kleine proef te doen",
    proef: {
      werksituatie: "Eén kleine proef die je deze maand met het team doet.",
      gedrag: "Bepaal vooraf samen waaraan jullie merken dat de proef helpt.",
      bijhouden: "Houd wekelijks bij wat jullie zien op die maatstaf.",
      collegavraag: "Wist je bij onze proef waaraan we zouden zien of hij hielp?",
    },
  },
  {
    id: "V2", type: "V",
    titel: "Laat collega's de proef mee ontwerpen en beoordelen",
    tekst: "Laat de collega's die ermee werken de proef mede ontwerpen en beoordelen.",
    handeling: "Vraag bij je volgende proef de collega's die ermee werken: wat zouden jullie drie weken willen proberen?",
    teamMerkt: "Een proef is niet het plan van de leidinggevende, maar iets van het team zelf.",
    vraag: "Welke proef in jouw team bedacht jij, terwijl het team hem had kunnen bedenken?",
    aanleiding: { moment: "eerste", typen: ["V"], waarOptie: "R" },
    aanleidingTekst: "Je stelde zelf een proef voor in situaties waarin je de keuze ook bij het team kon leggen",
    proef: {
      werksituatie: "Eén terugkerend probleem dat het team raakt.",
      gedrag: "Laat de collega's die ermee werken de proef ontwerpen en na afloop beoordelen.",
      bijhouden: "Noteer wie de proef bedacht, wie meedeed en wat zij ervan vonden.",
      collegavraag: "Had je de afgelopen maand invloed op hoe we iets nieuws uitprobeerden?",
    },
  },
  {
    id: "V3", type: "V",
    titel: "Beslis na de proef wat je stopt, aanpast of vastlegt",
    tekst: "Beslis na de proef wat je stopt, aanpast of vastlegt als werkafspraak.",
    handeling: "Plan bij je volgende proef nu al het moment waarop je besluit: stoppen, aanpassen of vastleggen.",
    teamMerkt: "Proeven verdwijnen niet stilletjes, en wat werkt wordt een afspraak.",
    vraag: "Welke proef in je team is nooit afgesloten met een besluit?",
    aanleiding: { moment: "beide", typen: ["V"], situaties: ["S11", "S12", "S03", "S09"], ookWisselWeg: true },
    aanleidingTekst: "Je koos voor proberen en bijstellen in situaties waarin ook vasthouden of stoppen kon",
    proef: {
      werksituatie: "Een proef die nu loopt of deze maand afloopt.",
      gedrag: "Sluit af met een expliciet besluit: stoppen, aanpassen of vastleggen als werkafspraak.",
      bijhouden: "Noteer het besluit en wie het heeft vastgelegd.",
      collegavraag: "Weet je wat er met onze laatste proef is besloten?",
    },
  },
];

/* --------------------------------------------------- gemengd profiel, extra */

export const GEMENGD = {
  naam: "Jouw leiderschap verschilt per situatie",
  coachvraag:
    "In welke situatie wissel je het makkelijkst van aanpak, en waaraan merk je wanneer je dat doet?",
  bijdrage:
    "Je koos per situatie een andere aanpak. Dat kan betekenen dat je sterk afstemt op wat een situatie vraagt. Het kan ook betekenen dat je in verschillende situaties nog zoekt naar wat bij jou past. Welke van de twee het is, weet jij beter dan dit rapport; het gesprek erover is waardevoller dan het label.",
  artikelen: ["onder-druk-wordt-leiderschap-smaller", "een-medewerker-is-meer-dan-een-functie"],
};

// Over het rapport zelf. Gebaseerd op het artikel over Buber: een profiel mag
// een gesprek openen, niet afsluiten.
export const OVER_DIT_RAPPORT = [
  "Dit rapport beschrijft keuzes die je maakte in twaalf voorbeeldsituaties. Het zegt niets over hoe goed je bent als leidinggevende en vergelijkt je niet met anderen.",
  "Een profiel mag een gesprek openen, niet afsluiten. 'Dat past bij jouw profiel' sluit een gesprek af. 'Herken jij dit, en wanneer juist niet?' geeft ruimte om het beeld te verdiepen.",
];

export const LMB = [
  { id: "luisteren", titel: "Luisteren", tekst: "Kijk naar de keuzes die je maakte en de situaties waarin je ze maakte." },
  { id: "meten", titel: "Meten", tekst: "Kies waaraan je team verschil kan merken." },
  { id: "bewegen", titel: "Bewegen", tekst: "Oefen 30 dagen met één concrete gedragsverandering." },
];

const V1 = {
  META, TYPEN, TYPE_VOLGORDE, DILEMMAS, VERANDERINGEN, ARTIKELEN, SITUATIES,
  REGELS, REGELS_UITLEG, KANSEN, GEMENGD, OVER_DIT_RAPPORT, LMB,
};

export default V1;
