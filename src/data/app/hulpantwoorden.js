// Waar de hulpchat zijn antwoorden vandaan haalt.
//
// Eén lijst voor de hele app, niet per scherm. Iemand die bij zijn profiel
// staat en zich afvraagt hoe advies vragen werkt, hoort daar antwoord op te
// krijgen; waar hij staat bepaalt hooguit welk antwoord bovenaan komt bij
// twijfel. Zie hulpchat.js voor hoe er gekozen wordt.
//
// Per antwoord:
//   id       uniek, en de sleutel waarmee andere antwoorden ernaar verwijzen
//   domein   waar het over gaat; alleen gebruikt om te wegen bij twijfel
//   vraagt   hoe mensen het vragen. De eerste zin is ook het knopje dat we
//            als vervolgvraag tonen, dus die hoort te lezen als een vraag.
//   woorden  losse trefwoorden en synoniemen, voor wie het anders formuleert
//   tekst    het antwoord. Maximaal drie zinnen: dit is een chat, geen pagina.
//            Een functie als het van de stand van zaken afhangt.
//   knop     waar je het zelf kunt doen of zien. Elk antwoord eindigt bij een
//            volgende stap, nooit bij een punt.
//   verder   een of twee ids die logisch op dit antwoord volgen
//
// Wat hier NIET in hoort: een antwoord dat we niet zeker weten. Liever drie
// onderwerpen voorstellen dan iets beweren over hoe de app werkt.

/* ------------------------------------------------------------------ knoppen */

export const NAAR = {
  start: { label: "Naar Start", naar: "/app" },
  ik: { label: "Terug naar Ik", naar: "/app/ik" },
  profiel: { label: "Naar mijn profiel", naar: "/app/profiel" },
  punten: { label: "Naar de punten", naar: "/app/profiel" },
  delen: { label: "Bekijk wat je deelt", naar: "/app/profiel?doen=gedeeld" },
  handleiding: { label: "Naar mijn handleiding", naar: "/app/handleiding" },
  samenwerken: { label: "Kies een collega", naar: "/app/samenwerken" },
  hulp: { label: "Beschrijf je taak", naar: "/app/hulp" },
  team: { label: "Naar Mijn team", naar: "/app/team" },
  teambeeld: { label: "Naar ons teambeeld", naar: "/app/teambeeld" },
  omgeving: { label: "Naar de teamomgeving", naar: "/app/teamomgeving" },
  doelen: { label: "Naar mijn kwartaaldoelen", naar: "/app/doelen" },
  gegevens: { label: "Naar mijn gegevens", naar: "/app/gegevens" },
  kenniswijzer: { label: "Open de kenniswijzer", naar: "/kennisbank", extern: true },
};

const naarPunt = (ctx) => ({
  label: "Ga naar het volgende punt",
  naar: (ctx.volgende && ctx.volgende.naar) || "/app/profiel?doen=nagelopen",
});

const aantal = (n, enkel, meer) => `${n} ${n === 1 ? enkel : meer}`;

// Een teamnaam kan aan het begin van een zin staan. "je team" moet dan met een
// hoofdletter, "Thuis" heeft er al een.
const alsZinbegin = (woord) => String(woord || "").charAt(0).toUpperCase() + String(woord || "").slice(1);

/* --------------------------------------------------------------- antwoorden */

export const ANTWOORDEN = [
  /* ═══════════════════════════════════════════════════════ je profiel */
  {
    id: "profiel-wat",
    domein: "profiel",
    vraagt: ["Waar gaan de twaalf punten over?", "wat is mijn profiel", "wat moet ik invullen"],
    woorden: ["profielpunt", "punten", "twaalf", "12", "kenmerken", "vragenlijst"],
    tekst: "De twaalf punten gaan over hoe jij werkt en samenwerkt: je tempo bij besluiten, hoe je feedback het liefst krijgt, waar je energie van krijgt. Per punt kies je de regel die het beste bij je past. Het is geen test en er komt geen type of score uit.",
    knop: NAAR.punten,
    verder: ["profiel-invullen", "delen-wat-ziet-team"],
  },
  {
    id: "profiel-invullen",
    domein: "profiel",
    vraagt: ["Hoe vul ik mijn profiel in?", "hoe begin ik", "waar moet ik beginnen"],
    woorden: ["invullen", "beginnen", "starten", "aanmaken", "opzetten"],
    tekst: "Twee manieren. Je uploadt je Insights-rapport, dan staan de twaalf punten alvast ingevuld en loop je ze na. Of je kiest ze zelf, punt voor punt; dat werkt net zo goed.",
    knop: NAAR.profiel,
    verder: ["insights-upload", "profiel-verder"],
  },
  {
    id: "profiel-verder",
    domein: "profiel",
    vraagt: ["Waar ga ik verder?", "waar was ik gebleven", "wat is de volgende stap"],
    woorden: ["verder", "gebleven", "volgende", "stap", "hoever", "klaar", "af", "nog"],
    tekst: (ctx) => {
      if (ctx.van === 0) return "Je profiel is nog leeg. Je kunt je Insights-rapport uploaden of de twaalf punten zelf invullen.";
      if (ctx.nagelopen < ctx.van) return `Je hebt ${ctx.nagelopen} van de ${ctx.van} punten nagelopen. Wil je verder met het volgende punt?`;
      if (ctx.ikBegeleid) return `Je hebt alle ${ctx.van} punten nagelopen. Je begeleidt dit team, dus je deelt er zelf niets mee.`;
      return `Je hebt alle ${ctx.van} profielpunten nagelopen. Je team kan ${aantal(ctx.gedeeld, "punt", "punten")} van je zien.`;
    },
    knop: (ctx) => {
      if (ctx.van === 0) return NAAR.profiel;
      if (ctx.nagelopen < ctx.van) return naarPunt(ctx);
      return ctx.ikBegeleid ? NAAR.ik : NAAR.delen;
    },
    verder: ["profiel-compleet", "advies-vragen"],
  },
  {
    id: "profiel-wijzigen",
    domein: "profiel",
    vraagt: ["Kan ik mijn antwoord later nog veranderen?", "kan ik iets aanpassen"],
    woorden: ["veranderen", "aanpassen", "wijzigen", "bijstellen", "corrigeren", "fout", "vergissing", "terugdraaien"],
    tekst: "Altijd. Open het punt en kies een andere regel; wat je deelt verandert dan meteen mee. Er zit geen moment in waarna het vastligt.",
    knop: NAAR.punten,
    verder: ["profiel-leegmaken", "delen-intrekken"],
  },
  {
    id: "profiel-geen-herkenning",
    domein: "profiel",
    vraagt: ["Ik herken me in geen van de drie regels, wat nu?"],
    woorden: ["herken", "geen van", "klopt niet", "past niet", "geen van drieen", "niks van toepassing"],
    tekst: "Onder de drie regels staat \"Toch geen van deze drie\". Daarmee laat je het punt leeg, en dat is een geldig antwoord. Een leeg punt telt niet mee in het advies in plaats van dat er iets staat wat niet klopt.",
    knop: NAAR.punten,
    verder: ["profiel-compleet", "handleiding-wat"],
  },
  {
    id: "profiel-compleet",
    domein: "profiel",
    vraagt: ["Wanneer is mijn profiel compleet?", "wat betekent het percentage"],
    woorden: ["compleet", "percentage", "procent", "voortgang", "balk", "100", "voltooid", "nagelopen"],
    tekst: "Je profiel is compleet als alle twaalf punten zijn ingevuld en nagelopen. Delen telt daar niet in mee; dat staat er apart onder, want het is een eigen keuze en geen tekortkoming.",
    knop: (ctx) => (ctx.nagelopen < ctx.van ? naarPunt(ctx) : NAAR.delen),
    verder: ["delen-waarom", "handleiding-wat"],
  },
  {
    id: "profiel-leegmaken",
    domein: "profiel",
    vraagt: ["Kan ik een punt weer leegmaken?"],
    woorden: ["leegmaken", "wissen", "weghalen", "leeg", "ongedaan"],
    tekst: "Open het punt en kies \"Toch geen van deze drie\". Het punt is dan leeg, en wat je erover deelde verdwijnt bij je teamgenoten.",
    knop: NAAR.punten,
    verder: ["delen-intrekken", "gegevens-verwijderen"],
  },

  /* ═══════════════════════════════════════════════════════════ delen */
  {
    id: "delen-wat-ziet-team",
    domein: "delen",
    vraagt: ["Wat ziet mijn team van mij?", "wie kan dit zien"],
    woorden: ["zien", "ziet", "zichtbaar", "wie", "anderen", "collega", "teamgenoten", "gedeeld", "prive", "geheim"],
    tekst: (ctx) => {
      if (ctx.ikBegeleid) return "Je begeleidt dit team en doet er zelf niet aan mee, dus je teamgenoten zien geen punten van jou.";
      if (ctx.gedeeld === 0) return `Je deelt op dit moment niets, dus ${ctx.teamNaam} ziet nog geen punten van jou. Wat je deelt is altijd een leesbare zin, nooit een score of een etiket.`;
      return `${alsZinbegin(ctx.teamNaam)} kan ${aantal(ctx.gedeeld, "punt", "punten")} van je zien, van de ${ctx.van}. Altijd als leesbare zin, nooit als score of etiket, en intrekken kan op elk moment.`;
    },
    knop: (ctx) => (ctx.ikBegeleid ? NAAR.ik : NAAR.delen),
    verder: ["delen-intrekken", "delen-beheerder"],
  },
  {
    id: "delen-intrekken",
    domein: "delen",
    vraagt: ["Kan ik het delen weer intrekken?"],
    woorden: ["intrekken", "uitvinken", "stoppen", "terugnemen", "niet meer delen", "uitzetten", "vinkje"],
    tekst: "Ja, op elk moment. Haal bij het punt het vinkje weg; de zin verdwijnt dan meteen bij je teamgenoten en uit het advies dat zij over jou krijgen.",
    knop: NAAR.delen,
    verder: ["delen-waarom", "gegevens-verwijderen"],
  },
  {
    id: "delen-waarom",
    domein: "delen",
    vraagt: ["Waarom zou ik iets delen?", "wat levert delen op"],
    woorden: ["waarom", "nut", "zin", "voordeel", "opleveren", "moet ik delen"],
    tekst: (ctx) => `Je teamgenoten krijgen alleen advies over de samenwerking met jou op basis van wat je deelt. Hoe meer punten open staan, hoe gerichter dat advies. Je deelt er nu ${ctx.gedeeld} van de ${ctx.van}.`,
    knop: NAAR.delen,
    verder: ["delen-verplicht", "advies-waarop"],
  },
  {
    id: "delen-verplicht",
    domein: "delen",
    vraagt: ["Is delen verplicht?", "moet ik dit delen van mijn werkgever"],
    woorden: ["verplicht", "moeten", "verplichting", "werkgever", "baas", "opgelegd"],
    tekst: "Nee. Delen staat standaard aan omdat het advies er beter van wordt, maar je kunt het per punt uitzetten en dat heeft verder geen gevolgen. Wat je niet deelt, bestaat voor je teamgenoten niet.",
    knop: NAAR.delen,
    verder: ["delen-beheerder", "gegevens-wat"],
  },
  {
    id: "delen-beheerder",
    domein: "delen",
    vraagt: ["Kan mijn leidinggevende meer zien dan de rest?"],
    woorden: ["beheerder", "leidinggevende", "manager", "baas", "hr", "werkgever", "begeleider", "meekijken"],
    tekst: "Nee. Ook een beheerder ziet alleen wat jij deelt. Je profiel zelf is van jou; daar kan niemand anders in kijken, ook degene niet die het team beheert.",
    knop: NAAR.delen,
    verder: ["gegevens-wie-kan-erbij", "delen-verplicht"],
  },
  {
    id: "delen-meerdere-teams",
    domein: "delen",
    vraagt: ["Ik zit in meer dan één team, deel ik overal hetzelfde?"],
    woorden: ["meerdere teams", "twee teams", "ander team", "overal", "per team"],
    tekst: "Je kiest per team wat je deelt. Je profiel is één keer ingevuld, maar wat ervan zichtbaar is, stel je per team apart in. Bovenin wissel je van team.",
    knop: NAAR.delen,
    verder: ["team-wisselen", "delen-wat-ziet-team"],
  },

  /* ══════════════════════════════════════════════ Insights Discovery */
  {
    id: "insights-wat",
    domein: "insights",
    vraagt: ["Wat is Insights Discovery?"],
    woorden: ["insights", "discovery", "wat is insights", "model", "theorie"],
    tekst: "Insights Discovery is een profiel dat laat zien welke manier van werken en communiceren jou het makkelijkst afgaat, uitgedrukt in vier kleurvoorkeuren. Deze omgeving gebruikt alleen je kleurvoorkeuren, en dan nog als suggestie: jij bepaalt per punt of het klopt.",
    knop: NAAR.kenniswijzer,
    verder: ["insights-kleuren", "insights-upload"],
  },
  {
    id: "insights-kleuren",
    domein: "insights",
    vraagt: ["Wat betekenen de kleuren?"],
    woorden: ["kleuren", "kleur", "rood", "geel", "groen", "blauw", "bolletjes", "vingerafdruk", "voorkeurskleur"],
    tekst: "De vier kleuren staan voor vier manieren van werken: rood is doelgericht en direct, geel is enthousiast en betrekkend, groen is bedachtzaam en verbindend, blauw is precies en onderbouwend. Iedereen heeft ze alle vier; de volgorde verschilt. De bolletjes bij een naam laten die verhouding zien, zonder er een oordeel aan te hangen.",
    knop: NAAR.kenniswijzer,
    verder: ["insights-wat", "teambeeld-wat"],
  },
  {
    id: "insights-upload",
    domein: "insights",
    vraagt: ["Hoe upload ik mijn Insights-rapport?"],
    woorden: ["upload", "uploaden", "pdf", "rapport", "bestand", "inlezen", "toevoegen"],
    tekst: "Bij Mijn profiel staat een vak waar je de pdf van je Insights-rapport in sleept of kiest. De app leest er je kleurvoorkeuren uit en vult daarmee de twaalf punten alvast in. Daarna loop je ze zelf na.",
    knop: NAAR.profiel,
    verder: ["insights-bestand", "insights-klopt-niet"],
  },
  {
    id: "insights-geen-rapport",
    domein: "insights",
    vraagt: ["Ik heb geen Insights-rapport, kan ik toch meedoen?"],
    woorden: ["geen rapport", "geen insights", "zonder rapport", "niet gedaan", "nooit gedaan", "kwijt"],
    tekst: "Ja. Je kunt de twaalf punten net zo goed zelf invullen; het advies werkt daar precies hetzelfde mee. Het rapport is een versnelling, geen voorwaarde.",
    knop: NAAR.punten,
    verder: ["profiel-invullen", "insights-waar-vind-ik"],
  },
  {
    id: "insights-waar-vind-ik",
    domein: "insights",
    vraagt: ["Waar vind ik mijn Insights-rapport?"],
    woorden: ["waar vind ik", "waar staat mijn rapport", "kwijt", "opvragen", "aanvragen"],
    tekst: "Dat staat niet in deze omgeving. Je kreeg het destijds per mail of in een sessie; degene die je dit team instuurde weet meestal waar het ligt. Zonder rapport vul je de punten gewoon zelf in.",
    knop: NAAR.punten,
    verder: ["insights-geen-rapport", "team-wie"],
  },
  {
    id: "insights-bestand",
    domein: "insights",
    vraagt: ["Wat gebeurt er met het pdf-bestand dat ik upload?", "wat gebeurt er met mijn pdf"],
    woorden: ["bestand", "pdf", "gebeurt", "opgeslagen", "weggegooid", "bewaren", "verdwijnt"],
    tekst: "Het bestand wordt in je eigen browser gelezen en daarna weggegooid. Wat bewaard blijft zijn je kleurvoorkeuren en de twaalf suggesties; de pdf zelf gaat nergens heen.",
    knop: NAAR.gegevens,
    verder: ["gegevens-wat", "insights-upload"],
  },
  {
    id: "insights-klopt-niet",
    domein: "insights",
    vraagt: ["De suggestie uit mijn rapport klopt niet, wat nu?"],
    woorden: ["klopt niet", "verkeerd", "fout ingevuld", "niet mee eens", "onjuist"],
    tekst: "Kies gewoon een andere regel; jouw keuze vervangt de suggestie en vanaf dat moment staat erbij dat jij het hebt gezegd. Een suggestie uit het rapport is een startpunt, niet een uitkomst waar je het mee eens moet zijn.",
    knop: NAAR.punten,
    verder: ["profiel-wijzigen", "profiel-geen-herkenning"],
  },

  /* ════════════════════════════════════════════════ mijn handleiding */
  {
    id: "handleiding-wat",
    domein: "handleiding",
    vraagt: ["Wat is mijn handleiding?"],
    woorden: ["handleiding", "eigen woorden", "gebruiksaanwijzing", "hand-in-handleiding", "stukjes", "nut", "waarvoor"],
    tekst: "Je handleiding is een korte beschrijving in je eigen woorden van hoe het werken met jou het prettigst gaat: hoe een gesprek met jou het beste loopt, waar je energie van krijgt, waar anderen je op mogen aanspreken. Elf korte stukjes, allemaal optioneel.",
    knop: NAAR.handleiding,
    verder: ["handleiding-concept", "handleiding-verplicht"],
  },
  {
    id: "handleiding-concept",
    domein: "handleiding",
    vraagt: ["Er staat al tekst in mijn handleiding, van wie is die?"],
    woorden: ["concept", "al ingevuld", "voorgeschreven", "van wie", "wie heeft dit geschreven", "voorbeeldtekst"],
    tekst: "Die heeft de app voor je opgeschreven op basis van je Insights-profiel en de punten die je hebt nagelopen. Het is een concept: zolang je het niet bewaart, staat het nergens. Herschrijven, aanvullen of leegmaken mag allemaal.",
    knop: NAAR.handleiding,
    verder: ["handleiding-leeg-stukje", "handleiding-delen"],
  },
  {
    id: "handleiding-verplicht",
    domein: "handleiding",
    vraagt: ["Moet ik mijn handleiding invullen?"],
    woorden: ["verplicht", "moet ik", "optioneel", "overslaan"],
    tekst: "Nee, hij is optioneel. Het advies werkt ook zonder, alleen wordt het persoonlijker als er iets in je eigen woorden bij staat: dat wordt letterlijk geciteerd in plaats van afgeleid.",
    knop: NAAR.handleiding,
    verder: ["handleiding-wat", "advies-waarop"],
  },
  {
    id: "handleiding-delen",
    domein: "handleiding",
    vraagt: ["Wie leest mijn handleiding?"],
    woorden: ["wie leest", "zichtbaar", "delen handleiding", "prive"],
    tekst: "Per stukje bepaal je zelf of je het deelt, net als bij de twaalf punten. Wat je deelt, komt letterlijk in het advies van je teamgenoten; wat je niet deelt, ziet niemand.",
    knop: NAAR.handleiding,
    verder: ["delen-wat-ziet-team", "handleiding-wat"],
  },
  {
    id: "handleiding-leeg-stukje",
    domein: "handleiding",
    vraagt: ["Waarom staat er bij sommige stukjes geen suggestie?"],
    woorden: ["leeg stukje", "geen suggestie", "niets ingevuld", "blijft leeg"],
    tekst: "Omdat je Insights-rapport daar niets over zegt. Bij feedback, spanning, energie en energieverlies komt de tekst dus helemaal van jou. Dat staat er ook bij, zodat je niet denkt dat de app iets vergeet.",
    knop: NAAR.handleiding,
    verder: ["handleiding-concept", "insights-wat"],
  },

  /* ══════════════════════════════════════════════════ advies vragen */
  {
    id: "advies-vragen",
    domein: "advies",
    vraagt: ["Hoe vraag ik advies over een samenwerking?"],
    woorden: ["advies", "adviseren", "advies vragen", "samenwerken", "samenwerking", "gesprek voorbereiden", "hoe vraag ik", "tips"],
    tekst: "Ga naar Samenwerken, kies de collega om wie het gaat, en kies daarna de situatie die het dichtst bij je vraag ligt: iets bespreekbaar maken, feedback geven, een verschil van mening. Je krijgt dan een advies dat is opgebouwd uit wat jullie allebei hebben gedeeld.",
    knop: NAAR.samenwerken,
    verder: ["advies-situaties", "advies-waarop"],
  },
  {
    id: "advies-situaties",
    domein: "advies",
    vraagt: ["Welke situaties kan ik kiezen?"],
    woorden: ["situatie", "situaties", "onderwerpen", "waarover", "keuzes", "soorten advies"],
    tekst: "Ze staan in drie groepen: iets bespreken (bespreekbaar maken, lastig gesprek, feedback geven of ontvangen, iets vragen), verschil of spanning (irritatie, elkaar niet begrijpen, meningsverschil, weerstand, grens aangeven, conflict voorkomen), en samen verder (een besluit nemen, de ander meekrijgen, uit een herhaling komen, iemand leren benaderen).",
    knop: NAAR.samenwerken,
    verder: ["advies-vragen", "advies-groep"],
  },
  {
    id: "advies-waarop",
    domein: "advies",
    vraagt: ["Waar is het advies op gebaseerd?"],
    woorden: ["gebaseerd", "waarop", "waar komt het vandaan", "hoe werkt het advies", "bron", "betrouwbaar"],
    tekst: "Op wat jij deelt en wat je collega deelt, naast elkaar gelegd, plus de situatie die je koos. Eigen woorden uit een handleiding worden letterlijk geciteerd; de rest zijn de zinnen die jullie bij de twaalf punten hebben gekozen. Er zit geen oordeel in en geen score.",
    knop: NAAR.samenwerken,
    verder: ["advies-collega-deelt-niets", "advies-bewaard"],
  },
  {
    id: "advies-collega-deelt-niets",
    domein: "advies",
    vraagt: ["Mijn collega deelt niets, kan ik dan toch advies krijgen?"],
    woorden: ["deelt niets", "geen profiel", "nog niet ingevuld", "leeg profiel", "collega niet"],
    tekst: "Dan is het advies korter, want het kan alleen over jouw kant gaan. Het blijft bruikbaar als voorbereiding op een gesprek, maar het wordt pas echt raak zodra de ander ook iets deelt.",
    knop: NAAR.samenwerken,
    verder: ["advies-ziet-de-ander", "team-wie"],
  },
  {
    id: "advies-groep",
    domein: "advies",
    vraagt: ["Kan ik advies krijgen over een groep in plaats van één collega?"],
    woorden: ["groep", "meerdere", "iedereen", "hele team", "overleg", "vergadering"],
    tekst: "Ja. Kies meerdere collega's tegelijk, dan gaat het advies over jullie als groep: waar de verschillen zitten en wat dat betekent voor een overleg. Er staat nooit bij wie wat heeft gekozen.",
    knop: NAAR.samenwerken,
    verder: ["advies-twee-anderen", "teambeeld-wat"],
  },
  {
    id: "advies-twee-anderen",
    domein: "advies",
    vraagt: ["Kan ik zien hoe twee collega's onderling samenwerken?", "advies over twee collega's"],
    woorden: ["twee", "onderling", "tussen hen", "zij samen", "bemiddelen", "elkaar", "anderen"],
    tekst: "Ja, kies die twee collega's zonder jezelf. Je krijgt dan naast elkaar wat zij allebei met dit team hebben gedeeld, en waar ze iets anders nodig hebben. Het zegt niet wie er gelijk heeft.",
    knop: NAAR.samenwerken,
    verder: ["advies-groep", "advies-ziet-de-ander"],
  },
  {
    id: "advies-ziet-de-ander",
    domein: "advies",
    vraagt: ["Weet mijn collega dat ik advies over hem heb gevraagd?"],
    woorden: ["weet de ander", "ziet hij", "merkt", "melding", "anoniem", "stiekem"],
    tekst: "Nee. Er gaat geen melding naar je collega en er staat nergens dat jij iets hebt opgevraagd. Wat je ziet is alleen wat die collega zelf met dit team heeft gedeeld.",
    knop: NAAR.samenwerken,
    verder: ["advies-bewaard", "delen-wat-ziet-team"],
  },
  {
    id: "advies-experiment",
    domein: "advies",
    vraagt: ["Wat is die kleine actie onderaan een advies?"],
    woorden: ["experiment", "actie", "kleine actie", "proberen", "dertig dagen", "30 dagen", "vasthouden"],
    tekst: "Elk advies eindigt met één ding dat je vandaag anders kunt doen. Kies je hem, dan houd je hem dertig dagen vast en staat hij op je Ik-scherm bij \"Wat ik probeer\". Alleen jij ziet dat.",
    knop: NAAR.ik,
    verder: ["advies-terugkijken", "advies-vragen"],
  },
  {
    id: "advies-terugkijken",
    domein: "advies",
    vraagt: ["Wat is terugkijken na een gesprek?"],
    woorden: ["terugkijken", "terugblik", "hoe ging het", "reflectie", "evalueren"],
    tekst: "Na een gesprek waar je advies bij vroeg, vraagt de app één keer hoe het ging. Dat is voor jezelf: het staat op je Ik-scherm en gaat nergens anders heen.",
    knop: NAAR.ik,
    verder: ["advies-experiment", "advies-bewaard"],
  },
  {
    id: "advies-bewaard",
    domein: "advies",
    vraagt: ["Wordt bewaard waar ik advies over vroeg?"],
    woorden: ["bewaard advies", "geschiedenis", "logboek", "opgeslagen advies"],
    tekst: "Waar het advies over ging wordt niet opgeslagen: geen naam, geen collega, geen situatie. Alleen dat er een advies is gevraagd, zodat we weten of de omgeving wordt gebruikt.",
    knop: NAAR.gegevens,
    verder: ["gegevens-wat", "advies-ziet-de-ander"],
  },

  /* ═══════════════════════════════════════════════════ hulp bij taak */
  {
    id: "hulp-zoeken",
    domein: "advies",
    vraagt: ["Hoe vind ik wie mij met een taak kan helpen?"],
    woorden: ["hulp zoeken", "wie helpt", "taak", "klus", "meedenken", "sparren", "wie kan mij helpen"],
    tekst: "Ga naar \"Ik zoek hulp bij een taak\" en beschrijf in een paar zinnen waar je mee zit. Je krijgt hoogstens drie collega's te zien bij wie dat past, op basis van wat zij hebben gedeeld.",
    knop: NAAR.hulp,
    verder: ["advies-vragen", "team-wie"],
  },

  /* ═══════════════════════════════════════════════════════ teambeeld */
  {
    id: "teambeeld-wat",
    domein: "team",
    vraagt: ["Wat staat er in ons teambeeld?"],
    woorden: ["teambeeld", "team beeld", "overzicht team", "verschillen", "uiteenlopen", "op een lijn"],
    tekst: "Waar dit team uiteenloopt en waar niet, per punt. Er staat nergens wie wat koos, alleen dát het verschilt; zodra je telt is er een meerderheid en dus een afwijkende, en daar gaat het hier niet over.",
    knop: NAAR.teambeeld,
    verder: ["teambeeld-leeg", "advies-groep"],
  },
  {
    id: "teambeeld-leeg",
    domein: "team",
    vraagt: ["Waarom staat er nog niets in ons teambeeld?"],
    woorden: ["te weinig", "leeg teambeeld", "niets te zien", "nog geen beeld"],
    tekst: "Er zijn te weinig gedeelde punten om iets te laten zien zonder dat het over één persoon gaat. Zodra meer teamgenoten hun profiel delen, vult het zich vanzelf.",
    knop: NAAR.team,
    verder: ["delen-waarom", "team-uitnodigen"],
  },

  /* ════════════════════════════════════════════════════════ je team */
  {
    id: "team-wie",
    domein: "team",
    vraagt: ["Wie zitten er in mijn team?"],
    woorden: ["wie zit", "teamleden", "leden", "collega's", "deelnemers", "wie doet mee"],
    tekst: "Bij Mijn team staat iedereen die meedoet, met hoeveel punten diegene deelt. Toegevoegde profielen staan er ook bij, met de naam van wie ze heeft ingelezen.",
    knop: NAAR.team,
    verder: ["team-uitnodigen", "team-toegevoegd-profiel"],
  },
  {
    id: "team-uitnodigen",
    domein: "team",
    vraagt: ["Hoe nodig ik een collega uit?", "hoe nodig ik iemand uit", "hoe voeg ik iemand toe"],
    woorden: ["uitnodigen", "uitnodiging", "nodig uit", "toevoegen", "nieuwe collega", "erbij", "code", "link"],
    tekst: "Bij Mijn team staat \"Iemand uitnodigen\" met een code en een kant-en-klare tekst om te kopiëren. Je collega vult zijn e-mailadres in, klikt op de inloglink in de mail, vult zijn naam in en doet mee met de code. Uitnodigen kan alleen als beheerder.",
    knop: NAAR.team,
    verder: ["team-beheerder", "inloggen-geen-mail"],
  },
  {
    id: "team-beheerder",
    domein: "team",
    vraagt: ["Wat mag een beheerder?"],
    woorden: ["beheerder", "rechten", "rol", "wat mag", "beheren", "admin"],
    tekst: "Een beheerder kan mensen uitnodigen, profielen toevoegen en de teamgegevens beheren. Een beheerder kan niet in andermans profiel kijken; daar gelden dezelfde grenzen als voor iedereen.",
    knop: NAAR.team,
    verder: ["delen-beheerder", "team-toegevoegd-profiel"],
  },
  {
    id: "team-toegevoegd-profiel",
    domein: "team",
    vraagt: ["Wat is een toegevoegd profiel?"],
    woorden: ["toegevoegd profiel", "zonder account", "ingelezen", "voor iemand anders", "namens"],
    tekst: "Een profiel dat een beheerder heeft ingelezen voor iemand die zelf nog geen account heeft, zodat het team er meteen advies over kan vragen. Er staat altijd bij dat het is toegevoegd en door wie. Logt die collega later zelf in, dan kan de beheerder het als voorstel klaarzetten.",
    knop: NAAR.team,
    verder: ["team-voorstel", "team-beheerder"],
  },
  {
    id: "team-voorstel",
    domein: "team",
    vraagt: ["Er staat een profielvoorstel voor me klaar, wat is dat?"],
    woorden: ["voorstel", "klaargezet", "overnemen", "staat klaar"],
    tekst: "Iemand uit je team heeft jouw Insights-profiel al ingelezen en als voorstel klaargezet. Er staat nog niets in je profiel: dat gebeurt pas als jij het overneemt, en daarna loop je elk punt zelf na. Weigeren mag ook; dan blijft er niets van over.",
    knop: NAAR.profiel,
    verder: ["profiel-verder", "team-toegevoegd-profiel"],
  },
  {
    id: "team-wisselen",
    domein: "team",
    vraagt: ["Hoe wissel ik van team?"],
    woorden: ["wisselen", "ander team", "meerdere teams", "schakelen", "kiezen team"],
    tekst: "Bovenin staat bij welk team je nu werkt; daar wissel je. Je profiel gaat met je mee, maar wat je deelt stel je per team apart in.",
    knop: NAAR.team,
    verder: ["delen-meerdere-teams", "team-verlaten"],
  },
  {
    id: "team-verlaten",
    domein: "team",
    vraagt: ["Hoe verlaat ik een team?"],
    woorden: ["verlaten", "eruit", "weg uit team", "opzeggen", "stoppen met team"],
    tekst: "Bij Mijn team kun je een team verlaten. Wat je met dat team deelde, verdwijnt daarmee; je eigen profiel blijft van jou en gaat mee naar je andere teams.",
    knop: NAAR.team,
    verder: ["gegevens-verwijderen", "team-wisselen"],
  },
  {
    id: "team-begeleider",
    domein: "team",
    vraagt: ["Wat betekent het als ik een team begeleid?"],
    woorden: ["begeleider", "begeleiden", "facilitator", "doe zelf niet mee", "extern"],
    tekst: "Je beheert het team wel, maar je doet er zelf niet aan mee: je staat niet tussen de teamgenoten en deelt er niets. Niemand kan dus advies vragen over de samenwerking met jou. Omzetten kan later.",
    knop: NAAR.team,
    verder: ["team-beheerder", "team-wie"],
  },
  {
    id: "team-afspraak",
    domein: "team",
    vraagt: ["Wat is \"onze afspraak\" op het startscherm?"],
    woorden: ["afspraak", "teamafspraak", "afspraken", "onze afspraak"],
    tekst: "Een korte afspraak die het team samen heeft gemaakt, bijvoorbeeld naar aanleiding van een teamdag. Hij staat op Start zodat je hem tegenkomt zonder ernaar te zoeken. Iedereen mag hem bijstellen; weghalen kan alleen de beheerder.",
    knop: NAAR.team,
    verder: ["teamcheck-wat", "omgeving-wat"],
  },

  /* ══════════════════════════════════════════════════ teamomgeving */
  {
    id: "omgeving-wat",
    domein: "omgeving",
    vraagt: ["Wat staat er in de teamomgeving?"],
    woorden: ["teamomgeving", "omgeving", "materiaal", "terugkoppeling", "teamdag"],
    tekst: "Wat bij dit team hoort en door de begeleiders is klaargezet: de terugkoppeling van een teamdag, documenten, en onderdelen zoals de teamcheck. Wat er precies staat verschilt per team.",
    knop: NAAR.omgeving,
    verder: ["omgeving-documenten", "teamcheck-wat"],
  },
  {
    id: "omgeving-documenten",
    domein: "omgeving",
    vraagt: ["Waar vind ik de documenten van onze teamdag?"],
    woorden: ["document", "documenten", "pdf", "verslag", "presentatie", "terugkoppeling", "downloaden document"],
    tekst: "In de teamomgeving, als de begeleider ze daar heeft neergezet. Staat er niets, vraag het dan degene die het team begeleidt; toevoegen kan alleen daar.",
    knop: NAAR.omgeving,
    verder: ["omgeving-wat", "team-begeleider"],
  },
  {
    id: "kenniswijzer",
    domein: "omgeving",
    vraagt: ["Waar kan ik meer lezen over de theorie hierachter?"],
    woorden: ["kenniswijzer", "kennisbank", "theorie", "achtergrond", "artikelen", "lezen", "verdieping", "onderbouwing", "wetenschap"],
    tekst: "In de kenniswijzer staan artikelen over de domeinen waar deze omgeving op rust: psychologische veiligheid, een veilige basis, het SCARF-model, het JD-R model en Lean en Agile. Bij een advies staat er een etiket dat meteen naar het bijbehorende onderwerp filtert.",
    knop: NAAR.kenniswijzer,
    verder: ["insights-wat", "product-wat"],
  },
  {
    id: "teamcheck-wat",
    domein: "omgeving",
    vraagt: ["Wat is de teamcheck?", "hoe werkt de teamcheck"],
    woorden: ["teamcheck", "check", "stellingen", "meting", "vragenlijst team", "scan"],
    tekst: "Een korte ronde stellingen over hoe het gaat met de afspraken die jullie hebben gemaakt, plus één open vraag. Het resultaat is een teambeeld, geen oordeel over personen.",
    knop: NAAR.omgeving,
    verder: ["teamcheck-anoniem", "teamcheck-rondes"],
  },
  {
    id: "teamcheck-anoniem",
    domein: "omgeving",
    vraagt: ["Zien mijn collega's mijn antwoorden op de teamcheck?"],
    woorden: ["anoniem", "teamcheck zien", "wie leest", "met naam"],
    tekst: "Je collega's zien ze niet, alleen de twee begeleiders van deze omgeving. Er staat geen naam bij, tenzij je daar zelf voor kiest. Je eigen antwoorden kun je altijd downloaden.",
    knop: NAAR.omgeving,
    verder: ["teamcheck-wat", "gegevens-wie-kan-erbij"],
  },
  {
    id: "teamcheck-rondes",
    domein: "omgeving",
    vraagt: ["Waarom komt de teamcheck meer dan één keer?"],
    woorden: ["rondes", "ronde", "30 dagen", "60 dagen", "90 dagen", "herhaling", "nog een keer"],
    tekst: "Er zijn drie meetmomenten: na dertig dagen (eerste stappen), na zestig (samen bijsturen) en na negentig (vasthouden). Zo zie je beweging in plaats van een momentopname. Een gesloten ronde kun je niet meer wijzigen, wel downloaden.",
    knop: NAAR.omgeving,
    verder: ["teamcheck-wat", "team-afspraak"],
  },

  /* ════════════════════════════════════════════════ kwartaaldoelen */
  {
    id: "doelen-wat",
    domein: "doelen",
    vraagt: ["Wat zijn kwartaaldoelen?"],
    woorden: ["doelen", "kwartaaldoel", "kwartaal", "doelstelling", "wat wil ik bereiken"],
    tekst: "Wat je dit kwartaal wilt bereiken, wat het aan tijd vraagt, en wat je daarvan deelt met je team. Zo wordt zichtbaar of alle plannen samen nog in de beschikbare uren passen.",
    knop: NAAR.doelen,
    verder: ["doelen-concept", "doelen-ruimte"],
  },
  {
    id: "doelen-concept",
    domein: "doelen",
    vraagt: ["Wie ziet mijn kwartaaldoelen?"],
    woorden: ["concept doel", "gedeeld doel", "wie ziet doelen", "prive doel"],
    tekst: "Een concept is van jou alleen; ook je begeleiders kunnen het niet opvragen. Pas wat je deelt, kan iedereen in dit team lezen.",
    knop: NAAR.doelen,
    verder: ["doelen-wat", "gegevens-wie-kan-erbij"],
  },
  {
    id: "doelen-ruimte",
    domein: "doelen",
    vraagt: ["Wat is \"mijn ruimte\" bij de doelen?"],
    woorden: ["ruimte", "uren", "tijd", "capaciteit", "beschikbaar"],
    tekst: "Het aantal uren dat je per week aan dit soort werk kunt besteden. Zonder die uren kan het teamoverzicht niet zeggen of de plannen samen passen; het zegt dan alleen dat het dat niet weet.",
    knop: NAAR.doelen,
    verder: ["doelen-wat", "doelen-concept"],
  },

  /* ═══════════════════════════════════════════════ gegevens en privacy */
  {
    id: "gegevens-wat",
    domein: "gegevens",
    vraagt: ["Wat wordt er van mij bewaard?"],
    woorden: ["bewaard", "opgeslagen", "gegevens", "data", "avg", "gdpr", "privacy", "wat weet de app"],
    tekst: "Onder Mijn gegevens staat het volledige overzicht: je naam en functie, je teams, je twaalf punten, je handleiding en wat je deelt. Daar staat ook bij waarvoor het gebruikt wordt.",
    knop: NAAR.gegevens,
    verder: ["gegevens-downloaden", "gegevens-verwijderen"],
  },
  {
    id: "gegevens-downloaden",
    domein: "gegevens",
    vraagt: ["Kan ik mijn gegevens meenemen?"],
    woorden: ["downloaden", "meenemen", "export", "exporteren", "kopie", "opslaan"],
    tekst: "Ja, onder Mijn gegevens. Je krijgt een leesbare pagina met alles wat er van je is opgeslagen, die je in je browser kunt openen en als pdf kunt bewaren.",
    knop: NAAR.gegevens,
    verder: ["gegevens-wat", "gegevens-verwijderen"],
  },
  {
    id: "gegevens-verwijderen",
    domein: "gegevens",
    vraagt: ["Hoe verwijder ik al mijn gegevens?"],
    woorden: ["verwijderen", "wissen", "weghalen", "account opheffen", "alles weg", "vergeten"],
    tekst: "Onder Mijn gegevens kun je alles in één keer laten verwijderen. Je typt ter bevestiging het woord VERWIJDEREN; daarna is het weg, ook bij je teamgenoten, en is het niet terug te halen.",
    knop: NAAR.gegevens,
    verder: ["gegevens-downloaden", "team-verlaten"],
  },
  {
    id: "gegevens-wie-kan-erbij",
    domein: "gegevens",
    vraagt: ["Wie kan er technisch bij mijn gegevens?"],
    woorden: ["wie kan erbij", "technisch", "beveiliging", "veilig", "server", "opslag", "hack"],
    tekst: "Je profiel is alleen leesbaar en schrijfbaar voor jou; dat is in de database zelf afgedwongen, niet alleen op het scherm. Wat je deelt staat als aparte kopie bij het team waarmee je het deelt. De twee begeleiders van deze omgeving kunnen als beheerders technisch bij de teamgegevens.",
    knop: NAAR.gegevens,
    verder: ["delen-beheerder", "gegevens-wat"],
  },

  /* ═══════════════════════════════════════════════ account en inloggen */
  {
    id: "inloggen-hoe",
    domein: "account",
    vraagt: ["Hoe log ik in?", "wat is mijn wachtwoord"],
    woorden: ["inloggen", "wachtwoord", "login", "aanmelden", "account"],
    tekst: "Er is geen wachtwoord. Je vult je e-mailadres in en krijgt een inloglink per mail; die open je op hetzelfde apparaat. Gebruik hetzelfde adres als waar de uitnodiging naartoe ging.",
    knop: NAAR.start,
    verder: ["inloggen-geen-mail", "account-naam"],
  },
  {
    id: "inloggen-geen-mail",
    domein: "account",
    vraagt: ["Ik krijg geen inlogmail, wat nu?"],
    woorden: ["geen mail", "niets ontvangen", "spam", "ongewenst", "mail komt niet"],
    tekst: "Kijk eerst bij ongewenste berichten of spam; de eerste mail komt daar vaak terecht. Komt er niets, dan is je adres waarschijnlijk nog niet uitgenodigd of gebruik je een ander adres dan in de uitnodiging. Vraag de uitnodiging dan opnieuw op bij degene die je het team instuurde.",
    knop: NAAR.start,
    verder: ["inloggen-hoe", "team-uitnodigen"],
  },
  {
    id: "account-naam",
    domein: "account",
    vraagt: ["Hoe verander ik mijn naam of functie?"],
    woorden: ["naam veranderen", "functie", "naam wijzigen", "mijn naam", "titel", "rol invullen"],
    tekst: "Onder Mijn gegevens, bij Naam en functie. Je functie is optioneel en helpt teamgenoten plaatsen vanuit welke rol je meedoet; in het advies speelt hij geen rol.",
    knop: NAAR.gegevens,
    verder: ["account-foto", "gegevens-wat"],
  },
  {
    id: "account-foto",
    domein: "account",
    vraagt: ["Kan ik een foto toevoegen?"],
    woorden: ["foto", "profielfoto", "afbeelding", "avatar", "plaatje"],
    tekst: "Ja, bij Ik staat een vak waar je er een kunt kiezen. Hij is zichtbaar voor je teamgenoten, net als je functie, en wordt in je eigen browser vierkant gesneden.",
    knop: NAAR.ik,
    verder: ["account-naam", "account-thema"],
  },
  {
    id: "account-thema",
    domein: "account",
    vraagt: ["Kan het scherm lichter of donkerder?"],
    woorden: ["thema", "donker", "licht", "weergave", "kleurstelling", "contrast", "leesbaar"],
    tekst: "Bij Ik staat onder Weergave de keuze tussen licht, donker en wat je apparaat zelf doet. Die keuze geldt alleen voor jou.",
    knop: NAAR.ik,
    verder: ["account-foto", "product-werkt-niet"],
  },
  {
    id: "account-uitloggen",
    domein: "account",
    vraagt: ["Hoe log ik uit?"],
    woorden: ["uitloggen", "afmelden", "logout", "sessie"],
    tekst: "Rechtsboven bij je naam staat uitloggen. Op een gedeelde computer is dat verstandig; de volgende keer vraag je gewoon een nieuwe inloglink aan.",
    knop: NAAR.ik,
    verder: ["inloggen-hoe", "gegevens-wie-kan-erbij"],
  },

  /* ════════════════════════════════════════════════ over het product */
  {
    id: "product-overzicht",
    domein: "product",
    vraagt: ["Waar kun je me mee helpen?"],
    woorden: ["help", "helpen", "hulp", "snap", "begrijp", "vastgelopen", "verdwaald", "kwijt", "overzicht", "uitleg", "wat kun je"],
    tekst: "Ik ken deze omgeving van binnen: je profiel en de twaalf punten, wat je deelt en wie dat ziet, je handleiding, advies vragen over een samenwerking, je team, de teamomgeving en je gegevens. Stel je vraag in je eigen woorden; ik zoek het bijpassende onderwerp erbij.",
    knop: NAAR.ik,
    verder: ["advies-vragen", "profiel-verder"],
  },
  {
    id: "product-wat",
    domein: "product",
    vraagt: ["Wat is Mijn Teamkompas eigenlijk?"],
    woorden: ["teamkompas", "wat is dit", "waarvoor", "doel", "bedoeling", "waarom bestaat"],
    tekst: "Een omgeving die teams helpt beter samen te werken door zichtbaar te maken hoe ieder het liefst werkt, en daar per situatie advies bij te geven. Het gaat over de samenwerking tussen jullie, niet over wie iemand is: geen typering, geen score, geen beoordeling.",
    knop: NAAR.kenniswijzer,
    verder: ["product-waarom-punten", "kenniswijzer"],
  },
  {
    id: "product-waarom-punten",
    domein: "product",
    vraagt: ["Waarom juist deze twaalf punten?"],
    woorden: ["waarom twaalf", "waarom deze punten", "onderbouwing", "wetenschappelijk", "basis", "bewijs"],
    tekst: "Het zijn de punten waar in de praktijk de meeste wrijving op ontstaat en waar een gesprek ook echt iets aan kan veranderen: tempo, context, feedback, spanning, energie. De onderbouwing komt uit Insights Discovery, Secure Base Leadership, neuromanagement, het JD-R model en Lean en Agile.",
    knop: NAAR.kenniswijzer,
    verder: ["kenniswijzer", "product-wat"],
  },
  {
    id: "product-beoordeling",
    domein: "product",
    vraagt: ["Wordt dit gebruikt om mij te beoordelen?"],
    woorden: ["beoordeling", "beoordelen", "functioneringsgesprek", "dossier", "score", "cijfer", "test", "geschikt"],
    tekst: "Nee. Er komt geen score, geen type en geen rangorde uit, en er is niets dat als beoordeling te lezen is. Wat je deelt is een zin in je eigen woorden over hoe je het liefst werkt, en je bepaalt zelf of die er staat.",
    knop: NAAR.delen,
    verder: ["delen-verplicht", "gegevens-wie-kan-erbij"],
  },
  {
    id: "product-kosten",
    domein: "product",
    vraagt: ["Wat kost dit?"],
    woorden: ["kosten", "prijs", "betalen", "abonnement", "licentie", "factuur", "gratis"],
    tekst: "Dat loopt niet via deze omgeving maar via de afspraak met je organisatie. Degene die het team heeft opgezet weet hoe dat bij jullie geregeld is.",
    knop: NAAR.team,
    verder: ["product-wat", "product-contact"],
  },
  {
    id: "product-contact",
    domein: "product",
    vraagt: ["Ik wil iemand spreken over deze omgeving"],
    woorden: ["contact", "spreken", "vraag stellen", "helpdesk", "support", "iemand bellen", "mailen"],
    tekst: "Onderaan dit venster staat \"Kom je er niet uit? Stel je vraag aan ons\". Daarmee komt je vraag rechtstreeks bij de makers van Mijn Teamkompas, en antwoorden we op het adres waarmee je inlogt. Gaat het over je eigen team, dan is degene die het team beheert vaak sneller; die zie je bij Mijn team.",
    knop: NAAR.team,
    verder: ["product-werkt-niet", "product-wat"],
  },
  {
    id: "product-werkt-niet",
    domein: "product",
    vraagt: ["Er gaat iets mis op mijn scherm, wat moet ik doen?"],
    woorden: ["foutmelding", "werkt niet", "kapot", "bug", "probleem", "laadt niet", "vastgelopen", "error", "rood"],
    tekst: "Maak een schermafbeelding van wat je ziet, nog vóór je iets anders probeert, en stuur die naar degene die het team beheert. Wat je deed vlak voordat de melding kwam, is voor het oplossen net zo belangrijk als de melding zelf.",
    knop: NAAR.team,
    verder: ["product-contact", "account-thema"],
  },
];

/** Snel een antwoord bij zijn id. */
export const ANTWOORD_IDS = ANTWOORDEN.map((a) => a.id);

export function antwoordMet(id) {
  return ANTWOORDEN.find((a) => a.id === id) || null;
}
