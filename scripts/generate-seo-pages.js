// scripts/generate-seo-pages.js
// Draait automatisch na `npm run build` (via postbuild in package.json)
// Genereert per route een statische HTML met unieke meta-tags,
// gebaseerd op de door Vite gebouwde dist/index.html (inclusief juiste asset-hashes).

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, "../dist");
const blogDir = path.join(__dirname, "../src/content/blog");
const baseHtml = fs.readFileSync(path.join(distDir, "index.html"), "utf-8");

import { INTERNE_ITEMS } from "../src/data/kennisbank/items.js";
import { SEO_PAGINAS } from "../src/content/seoPaginas.js";
import { artikelPaginaTitel } from "../src/lib/seoTitel.js";

const SITE = "https://www.mijnteamkompas.nl";

// Valt een pagina terug op deze afbeelding, dan is er tenminste altijd iets te
// zien wanneer iemand de link deelt op LinkedIn of in een chat.
const DEFAULT_IMAGE = `${SITE}/teamkompas-workshop-hero.jpg`;

const pages = [
  {
    route: "sprekers",
    title: "Sprekers over storytelling en teamontwikkeling | Mijn Teamkompas",
    description:
      "Ontdek de sprekers van Mijn Teamkompas over storytelling, samenwerking, leiderschap en organisatieontwikkeling.",
    url: "https://www.mijnteamkompas.nl/sprekers",
    image: DEFAULT_IMAGE,
    content: `<main><h1>Sprekers die teams in beweging brengen</h1><p>Onze sprekers combineren praktijkervaring, psychologische inzichten en inspirerende verhalen. Niet om mensen alleen te motiveren, maar om een gesprek en beweging op gang te brengen die langer meegaan dan de bijeenkomst zelf.</p><h2>Een verhaal dat past bij jullie vraagstuk</h2><p>Een lezing, workshop of bijdrage aan een teamdag wordt afgestemd op de context, de doelgroep en de beweging die jullie willen realiseren.</p><h2>Edmond Lam</h2><p>Storytelling, communicatie en verbinding. Edmond helpt leiders, teams en professionals om complexe idee&euml;n te vertalen naar verhalen die raken, richting geven en mensen in beweging brengen. <a href="/sprekers/edmond-lam">Bekijk het profiel</a>.</p><p>Lees ook over <a href="/teamdag">een teamdag organiseren</a> of <a href="/verkennen">plan een vrijblijvende kennismaking</a>.</p></main>`,
  },
  {
    route: "sprekers/edmond-lam",
    title: "Edmond Lam als spreker over storytelling | Mijn Teamkompas",
    description:
      "Edmond Lam helpt leiders, teams en professionals om complexe ideeën te vertalen naar verhalen die raken, richting geven en mensen in beweging brengen.",
    url: "https://www.mijnteamkompas.nl/sprekers/edmond-lam",
    image: DEFAULT_IMAGE,
    content: `<main><h1>Edmond Lam brengt verhalen tot leven</h1><p>Een goed verhaal maakt ingewikkelde idee&euml;n begrijpelijk, geeft betekenis aan verandering en helpt mensen om te onthouden wat er werkelijk toe doet.</p><h2>Waarom storytelling werkt</h2><p>In organisaties is veel informatie correct, maar nog niet betekenisvol. Strategie&euml;n, plannen en veranderingen blijven abstract zolang mensen niet voelen waar het werkelijk over gaat. Edmond helpt leiders en professionals om de kern te vinden en die te vertalen naar een verhaal dat helder, geloofwaardig en menselijk is.</p><h2>Wat deelnemers meenemen</h2><ul><li>De kern vinden: wat wil je dat mensen begrijpen, voelen en anders gaan doen?</li><li>Spanning opbouwen zonder de boodschap groter te maken dan zij is</li><li>Menselijk vertellen, met ruimte voor voorbeelden en ervaringen</li></ul><h2>Mogelijke vormen</h2><ul><li>Inspirerende lezing</li><li>Interactieve workshop</li><li>Onderdeel van een teamdag</li><li>Bijdrage aan een training</li></ul><p><a href="/sprekers">Bekijk alle sprekers</a> of <a href="/verkennen">plan een vrijblijvende kennismaking</a>.</p></main>`,
  },
  {
    route: "teamdag-generator",
    title: "Teamdag-generator: stel een programma samen | Mijn Teamkompas",
    description:
      "Stel in drie minuten een eerste programmaopzet voor je teamdag samen: passende werkvormen, tijden, voorbereiding en borging. Zonder AI, op basis van vaste beslisregels.",
    url: "https://www.mijnteamkompas.nl/teamdag-generator",
    image: "https://www.mijnteamkompas.nl/teamkompas-workshop-hero.jpg",
    content: `<main><h1>Bouw een teamdag die meer oplevert dan een leuke dag</h1><p>De meeste teamdagen stranden niet op de werkvormen, maar op de vraag ervoor: wat moet er aan het einde van de dag anders zijn? Beantwoord acht korte vragen over je team, de aanleiding, de veiligheid, de beschikbare tijd en de opvolging. Je krijgt een programma met tijden, passende werkvormen, wat je vooraf regelt en hoe je de afspraken borgt.</p><h2>Wat de generator meeweegt</h2><ul><li>De rol van waaruit je de dag organiseert</li><li>Teamgrootte, teamtype en hoe afhankelijk mensen van elkaar zijn</li><li>De aanleiding en het gewenste resultaat</li><li>Veiligheid en spanning in het team</li><li>De beschikbare tijd, van negentig minuten tot een volledige dag</li><li>Fysiek, online of hybride, en hoeveel ruimte er is voor opvolging</li></ul><h2>Een programma dat exact past</h2><p>Het programma past precies binnen de gekozen tijd, met opening, pauze, reflectie, afspraken en afsluiting. Er blijft altijd buffer over en die wordt niet volgezet met een extra werkvorm. Je kunt onderdelen vervangen, korter of langer maken en het geheel afdrukken.</p><h2>Wanneer een teamdag niet de eerste stap is</h2><p>Bij signalen van sociale onveiligheid of een openlijk conflict stelt de generator geen regulier programma samen. Je krijgt dan uitleg over een zorgvuldige intake, afzonderlijke gesprekken en het betrekken van HR of een vertrouwenspersoon. Er wordt niet vastgesteld wat er in jouw team aan de hand is.</p><h2>Zonder AI en zonder server</h2><p>Er komt geen chatbot of taalmodel aan te pas: het programma ontstaat uit vaste beslisregels en vooraf geschreven onderdelen. Wat je invult blijft op je eigen apparaat.</p><p><a href="/teamdag-generator">Stel je teamdag samen</a>, lees over <a href="/teamdag">begeleiding bij een teamdag</a> of doe de <a href="/gratis-teamscan">gratis teamscan</a>.</p></main>`,
  },
  {
    route: "gespreksvoorbereider",
    title: "Gespreksvoorbereider: een lastig gesprek voorbereiden | Mijn Teamkompas",
    description:
      "Bereid een lastig of belangrijk gesprek stap voor stap voor. Je schrijft zelf, de website zet je antwoorden in een vast gespreksformat. Zonder AI, alles blijft op je eigen apparaat.",
    url: "https://www.mijnteamkompas.nl/gespreksvoorbereider",
    image: "https://www.mijnteamkompas.nl/teamkompas-samen-richting.jpg",
    content: `<main><h1>Een lastig gesprek begint bij een goede voorbereiding</h1><p>Een lastig gesprek verloopt zelden zoals je het bedacht. Wat wel helpt, is vooraf scherp krijgen wat je precies hebt gezien, welk effect dat heeft en wat je wilt bereiken. Je beantwoordt een paar vragen en de website zet jouw antwoorden in een vast gespreksformat dat je kunt afdrukken of aanpassen.</p><h2>Zes gesprekssituaties</h2><ul><li>Een collega aanspreken op concreet gedrag</li><li>Onveilig gedrag bespreken, met een aparte veiligheidsroute</li><li>Een teamafspraak evalueren die niet werkt</li><li>Rolonduidelijkheid bespreken: wie beslist, wie voert uit, wie wordt geraadpleegd</li><li>Feedback vragen op je eigen gedrag, communicatie of leiderschap</li><li>Een verschil van inzicht bespreekbaar maken</li></ul><h2>Hoe het werkt</h2><p>De route helpt je onderscheid te maken tussen wat je hebt waargenomen en wat je daarvan hebt gemaakt, het effect zorgvuldig te beschrijven, een open vraag voor te bereiden en het gedeelde belang te benoemen. Het resultaat is een voorbereiding en geen tekst om voor te lezen.</p><h2>Zonder AI en zonder server</h2><p>Er komt geen chatbot of taalmodel aan te pas: jij schrijft de inhoud, de website combineert die met vaste tekstblokken. Wat je invult blijft op je eigen apparaat en gaat nooit naar een server. Deze tool geeft geen juridisch, psychologisch of arbeidsrechtelijk advies.</p><p><a href="/gespreksvoorbereider">Start de gespreksvoorbereider</a>, bekijk de <a href="/kennisbank">kennisbank</a> of doe de <a href="/gratis-teamscan">gratis teamscan</a>.</p></main>`,
  },
  {
    route: "kennisbank",
    title: "Kennisbank en kenniswijzer voor teams | Mijn Teamkompas",
    description:
      "Beantwoord vijf korte vragen en vind passende artikelen, werkvormen, reflectievragen, experimenten en downloads voor jouw teamsituatie.",
    url: "https://www.mijnteamkompas.nl/kennisbank",
    image: "https://www.mijnteamkompas.nl/teamkompas-samen-richting.jpg",
    content: `<main><h1>Vind wat jouw team nu nodig heeft</h1><p>Beantwoord vijf korte vragen en ontdek passende artikelen, werkvormen, reflectievragen en kleine interventies voor jouw teamsituatie. Geen algemeen advies, maar een praktische route naar een volgende stap.</p><h2>Hoe de kenniswijzer werkt</h2><p>Je geeft aan wat er speelt in je team, vanuit welke rol je zoekt, wat je wilt bereiken, hoeveel tijd je hebt en hoe je aan de slag wilt. Op basis van vaste kenmerken van onze content volgen maximaal zes suggesties, met bij elke suggestie de reden waarom die past. Er komt geen chatbot of taalmodel aan te pas.</p><h2>Wat je hier vindt</h2><ul><li>Artikelen over samenwerking, leiderschap, motivatie en verandering</li><li>Werkvormen die je zelf kunt begeleiden</li><li>Reflectievragen voor jezelf of voor het team</li><li>Teaminterventies en kleine experimenten</li><li>Canvassen, checklists en de reflectiekaart</li><li>De gratis persoonlijke teamscan en de volledige Teamscan</li></ul><p><a href="/kennisbank">Start de kenniswijzer</a>, bekijk <a href="/inspiratie">alle artikelen</a> of doe de <a href="/gratis-teamscan">gratis teamscan</a>.</p></main>`,
  },
  {
    route: "gratis-teamscan",
    title: "Gratis persoonlijke teamscan | Mijn Teamkompas",
    description: "Ontdek in 8 tot 10 minuten hoe jij de samenwerking binnen jouw team ervaart en ontvang direct jouw persoonlijke Teamkompas.",
    url: "https://www.mijnteamkompas.nl/gratis-teamscan",
    image: "https://www.mijnteamkompas.nl/teamkompas-samen-richting.jpg",
    content: `<main><h1>Ontdek hoe jij de samenwerking binnen jouw team ervaart</h1><p>Deze gratis individuele teamscan geeft in 8 tot 10 minuten inzicht in jouw persoonlijke beleving van veiligheid, communicatie, eigenaarschap, verbinding, energie en leiderschap.</p><h2>Direct inzicht en een persoonlijk rapport</h2><p>Na 24 vragen ontvang je een ontwikkelgerichte samenvatting, reflectievragen, kleine experimenten en een beveiligd persoonlijk rapport per e-mail. De uitkomst is geen oordeel of diagnose van het hele team.</p><p><a href="/gratis-teamscan">Start de gratis teamscan</a> of ontdek het verschil met de <a href="/teamscan">volledige Teamscan</a>.</p></main>`,
  },
  {
    route: "teamscan",
    title: "Online Teamscan: inzicht in jullie team | Mijn Teamkompas",
    description:
      "De online Teamscan maakt zichtbaar hoe teamleden de samenwerking ervaren. Bekijk wat de scan meet, hoe hij werkt en het voorbeeldrapport.",
    url: "https://www.mijnteamkompas.nl/teamscan",
    image: "https://www.mijnteamkompas.nl/teamkompas-voorbeeldrapport-overzicht.jpg",
    content: `
      <main>
        <h1>Teamscan: online inzicht in hoe jullie team samenwerkt</h1>
        <p>Een teamscan is een korte online vragenlijst die iedereen in het team apart invult over hoe de samenwerking verloopt. De antwoorden komen samen in één teambeeld: wat gaat goed, waar ontstaan patronen en welke volgende stap maakt het meeste verschil.</p>
        <p>De scan meet vier domeinen, wordt ingevuld door alle teamleden en de leidinggevende, kost per persoon tien tot vijftien minuten en levert één teambeeld op, met het verschil tussen de beleving van team en leidinggevende.</p>
        <h2>Wat meet de Teamscan?</h2>
        <ul>
          <li><strong>Veiligheid en leiderschap.</strong> Kunnen mensen zich uitspreken, fouten bespreken en elkaar aanspreken?</li>
          <li><strong>Beleving van verandering.</strong> Begrijpen mensen wat er verandert en wat er van hen wordt gevraagd?</li>
          <li><strong>Energie en motivatie.</strong> Waar geven werk en samenwerking energie, en waar ontstaan belasting of frustratie?</li>
          <li><strong>Verbeteren en leren.</strong> Hoe leert een team van ervaringen en worden verbeteringen vastgehouden?</li>
        </ul>
        <h2>Hoe werkt de online teamscan?</h2>
        <p>Teamleden vullen de scan online in via een eigen link. De vragenlijst bestaat uit stellingen op een schaal van 1 tot 5 en een aantal open vragen; invullen kost ongeveer tien tot vijftien minuten. Er is een aparte variant voor teamleden en voor de leidinggevende, zodat verschillen in beeld tussen team en leiding zichtbaar worden. Daarna volgt een rapportage op teamniveau en een gesprek over wat de uitkomsten betekenen.</p>
        <h2>Wat er met de antwoorden gebeurt</h2>
        <p>Bij het invullen wordt geen naam en geen e-mailadres vastgelegd. Wat wordt opgeslagen is de rol, de gegeven antwoorden en het moment van inzending. De terugkoppeling gebeurt op teamniveau. In een heel klein team kan een bijdrage soms alsnog te herkennen zijn; benoem dat vooraf met elkaar.</p>
        <h2>Onderbouwing</h2>
        <p>De vier domeinen sluiten aan op inzichten uit onderzoek naar teamfunctioneren, waaronder psychologische veiligheid en het Job Demands-Resources-model. De Teamscan is gebaseerd op wetenschappelijke inzichten en is geen formeel gevalideerd meetinstrument met genormeerde scores of benchmarkcijfers.</p>
        <h2>Voor wie is de Teamscan?</h2>
        <p>Geschikt voor teams en managementteams in zakelijke dienstverlening, gemeenten, onderwijs, zorg en industrie. Vanaf ongeveer vijf deelnemers is een teambeeld zinvol te maken.</p>
        <p>Plan een vrijblijvend kennismakingsgesprek via <a href="mailto:info@mijnteamkompas.nl">info@mijnteamkompas.nl</a>.</p>
        <nav><a href="/">Home</a> <a href="/psychologische-veiligheid">Psychologische veiligheid</a> <a href="/teamcoaching">Teamcoaching</a> <a href="/teamdag">Teamdag</a> <a href="/verkennen">Verkennend gesprek</a></nav>
      </main>`,
  },
  {
    route: "teamcoaching",
    title: "Teamcoaching | begeleiding bij samenwerking en leiderschap",
    description:
      "Teamcoaching van Mijn Teamkompas: praktische begeleiding bij samenwerking, communicatie, psychologische veiligheid en eigenaarschap binnen het team.",
    url: "https://www.mijnteamkompas.nl/teamcoaching",
    image: "https://www.mijnteamkompas.nl/teamkompas-samen-richting.jpg",
    content: `
      <main>
        <h1>Teamcoaching — begeleiding bij samenwerking en leiderschap</h1>
        <p>Mijn Teamkompas biedt teamcoaching die aansluit op wat er écht speelt in een team. Geen standaard programma, maar begeleiding op maat — gebaseerd op inzichten uit de teamscan of een intakegesprek.</p>
        <h2>Wanneer is teamcoaching zinvol?</h2>
        <ul>
          <li>Samenwerking loopt stroef of er is sprake van onderlinge spanning.</li>
          <li>Mensen spreken zich niet uit of vermijden moeilijke gesprekken.</li>
          <li>Er is een nieuwe leidinggevende of het team staat voor een verandering.</li>
          <li>Eigenaarschap en initiatief blijven achter bij de verwachtingen.</li>
        </ul>
        <p>Wij begeleiden teams in zakelijke dienstverlening, gemeenten, onderwijs en industrie.</p>
        <p>Plan een vrijblijvend kennismakingsgesprek via <a href="mailto:info@mijnteamkompas.nl">info@mijnteamkompas.nl</a>.</p>
        <nav><a href="/">Home</a> <a href="/teamscan">Teamscan</a> <a href="/teamdag">Teamdag</a> <a href="/verkennen">Verkennend gesprek</a></nav>
      </main>`,
  },
  {
    route: "individuele-coaching",
    title: "Individuele coaching voor leidinggevenden | Mijn Teamkompas",
    description:
      "Individuele management- en leiderschapscoaching voor leidinggevenden die zelf willen groeien, zonder meteen het hele team in een traject te trekken.",
    url: "https://www.mijnteamkompas.nl/individuele-coaching",
    image: "https://www.mijnteamkompas.nl/teamkompas-intakegesprek.jpg",
    content: `
      <main>
        <h1>Individuele coaching voor leidinggevenden</h1>
        <p>Je team draait op zich goed. Wat je zoekt is iets anders: grip op je eigen manier van leidinggeven. Hoe je stuurt zonder over te nemen, hoe je delegeert zonder erover te blijven hangen, hoe je een gesprek voert dat je liever uitstelt. Daarvoor hoeft je hele team niet mee.</p>

        <h2>Wanneer individuele coaching past</h2>
        <ul>
          <li>Je team functioneert op zich goed, en jij loopt tegen je eigen manier van sturen aan.</li>
          <li>Je weet wat je zou moeten doen en in het moment doe je toch iets anders.</li>
          <li>Delegeren lukt, en daarna kijk je er alsnog overheen.</li>
          <li>Je bent doorgegroeid vanuit het team en zoekt een nieuwe verhouding tot oud-collega's.</li>
          <li>Je voert hetzelfde gesprek met iemand al maanden in je hoofd en nog niet in het echt.</li>
          <li>Je geeft leiding aan een grote groep en merkt dat wat vroeger werkte nu te weinig is.</li>
        </ul>

        <h2>Waar we meestal aan werken</h2>
        <ul>
          <li><strong>Situationeel leidinggeven.</strong> Je stijl laten meebewegen met wat iemand op dit moment nodig heeft.</li>
          <li><strong>Delegeren en loslaten.</strong> Werk overdragen inclusief het oordeel dat erbij hoort.</li>
          <li><strong>Coachend leidinggeven.</strong> Vragen stellen waar je gewend bent antwoorden te geven.</li>
          <li><strong>Het gesprek dat je uitstelt.</strong> Voorbereiden, voeren en achteraf onderzoeken wat er gebeurde.</li>
          <li><strong>Je gedrag onder druk.</strong> Wat er met je leiderschap gebeurt zodra de werkdruk oploopt.</li>
          <li><strong>Je positie in de organisatie.</strong> De ruimte die je hebt, de ruimte die je denkt te hebben en het verschil daartussen.</li>
        </ul>

        <h2>Hoe het werkt</h2>
        <p>Na een vrijblijvende kennismaking werken we aan concrete situaties uit je eigen praktijk: wat gebeurde er, wat deed jij, wat gebeurde er daarna. Tussen de gesprekken kies je iets kleins om anders te doen. Daar komt het leren vandaan.</p>
        <p>Meestal vijf tot acht gesprekken van ongeveer anderhalf uur, verspreid over een aantal maanden. Op jullie locatie, bij ons, wandelend of online. Je werkt met een van onze coaches, gekozen op wat jouw vraag nodig heeft. De prijs is op aanvraag, omdat vorm en aantal per persoon verschillen.</p>

        <h2>Wanneer iets anders beter past</h2>
        <p>Zit het vraagstuk eerder tussen mensen dan bij jou, dan is een traject met het team logischer. De <a href="/teamscan">online teamscan</a> laat zien hoe je team de samenwerking ervaart, een <a href="/teamdag">teamdag</a> of <a href="/teamcoaching">teamcoaching</a> brengt het gesprek met de hele groep op gang.</p>

        <h2>Veelgestelde vragen over individuele coaching</h2>
        <p><strong>Wat is het verschil met teamcoaching?</strong><br />Bij teamcoaching werken we met de groep en gaat het over wat er tussen mensen gebeurt. Bij individuele coaching werken we alleen met jou en gaat het over jouw eigen handelen.</p>
        <p><strong>Hoeveel gesprekken zijn er nodig?</strong><br />Meestal vijf tot acht gesprekken van ongeveer anderhalf uur, verspreid over een aantal maanden.</p>
        <p><strong>Wat kost het?</strong><br />De prijs is op aanvraag, omdat het aantal gesprekken en de vorm per persoon verschillen.</p>
        <p><strong>Met wie heb ik de gesprekken?</strong><br />Met een van onze coaches. In de kennismaking bespreken we je vraag en koppelen we je aan de coach die daar het beste bij past.</p>
        <p><strong>Hoort mijn leidinggevende erbij betrokken te zijn?</strong><br />Dat hoeft niet. Betaalt je werkgever mee, dan is een kort driegesprek over de richting gebruikelijk. Wat er in de gesprekken zelf wordt besproken, blijft tussen ons.</p>
        <p><strong>Blijft het vertrouwelijk?</strong><br />Ja. We koppelen niets inhoudelijks terug zonder dat jij weet wat er wordt gedeeld en ermee instemt.</p>

        <p>Plan een vrijblijvend kennismakingsgesprek via <a href="mailto:info@mijnteamkompas.nl">info@mijnteamkompas.nl</a> of start met een <a href="/verkennen">verkennend gesprek</a>.</p>
        <nav><a href="/">Home</a> <a href="/teamcoaching">Teamcoaching</a> <a href="/teamscan">Teamscan</a> <a href="/teamdag">Teamdag</a> <a href="/sprekers">Sprekers</a></nav>
      </main>`,
  },
  {
    route: "teamdag",
    title: "Teamdag organiseren die echt iets verandert | Mijn Teamkompas",
    description:
      "Een teamdag organiseren die verder gaat dan een leuke dag? Ontdek een aanpak voor betere samenwerking, echte gesprekken en blijvende beweging.",
    url: "https://www.mijnteamkompas.nl/teamdag",
    image: "https://www.mijnteamkompas.nl/teamkompas-samen-richting.jpg",
    content: `
      <main>
        <h1>Teamdag organiseren die echt iets in beweging brengt</h1>
        <p>Veel teamdagen zijn prettig en geven tijdelijk energie. Toch verandert er weinig als de bedoeling niet scherp is, het echte gesprek uitblijft en opvolging ontbreekt. Mijn Teamkompas helpt teams een teamdag organiseren die patronen zichtbaar maakt en beweging creëert in het dagelijks werk.</p>

        <h2>Wanneer is het tijd voor een teamdag?</h2>
        <ul>
          <li>Collega's werken langs elkaar heen of maken andere keuzes dan verwacht.</li>
          <li>Rollen, verantwoordelijkheden en verwachtingen zijn niet scherp genoeg.</li>
          <li>Feedback blijft voorzichtig, terwijl irritaties of zorgen wel voelbaar zijn.</li>
          <li>Verandering zorgt voor spanning, onduidelijkheid of verlies van teamenergie.</li>
          <li>Sterke professionals vormen nog geen geheel of een nieuw team wil goed starten.</li>
          <li>Gesprekken blijven aan de oppervlakte en de onderstroom krijgt weinig taal.</li>
        </ul>

        <h2>Wat levert een goede teamdag op?</h2>
        <p>Een goede teamdag kan zorgen voor meer inzicht in terugkerende patronen, duidelijkere verwachtingen, een veiliger gesprek, sterkere verbinding, concrete afspraken, kleine experimenten en een aanpak voor opvolging.</p>

        <h2>Zo kun je een goede teamdag organiseren</h2>
        <ol>
          <li><strong>Bepaal wat er na de teamdag anders moet zijn.</strong> Maak de bedoeling concreet: vertrouwen, rolhelderheid, communicatie, eigenaarschap of omgaan met verandering.</li>
          <li><strong>Luister vooraf naar verschillende perspectieven.</strong> Vraag teamleden wat zij merken in de praktijk, waar energie zit en wat steeds terugkomt.</li>
          <li><strong>Combineer analyse met ontmoeting.</strong> Gebruik bijvoorbeeld een teamscan en geef ruimte aan verhalen en betekenisgeving.</li>
          <li><strong>Maak ook de onderstroom bespreekbaar.</strong> Onderzoek welke spanning, zorgen of gewoontes invloed hebben op gedrag.</li>
          <li><strong>Vertaal inzichten naar klein en concreet gedrag.</strong> Kies haalbare experimenten in plaats van grote voornemens.</li>
          <li><strong>Organiseer opvolging na de teamdag.</strong> Plan een kort vervolg om te leren, bij te sturen en afspraken levend te houden.</li>
        </ol>

        <h2>Voorbeeld van een inhoudelijke teamdag</h2>
        <p>Het definitieve programma wordt afgestemd op het team. Een passende opbouw bestaat vaak uit opening en gezamenlijke bedoeling, check-in, inzichten uit intake of teamscan, onderzoek naar samenwerking en patronen, een passende werkvorm, gesprek over boven- en onderstroom, keuzes maken, kleine experimenten formuleren en afspraken over opvolging.</p>

        <h2>Mogelijke thema's voor jullie teamdag</h2>
        <nav><a href="/psychologische-veiligheid">Psychologische veiligheid</a> <a href="/sociale-veiligheid">Sociale veiligheid</a> <a href="/teamontwikkeling">Samenwerken en communicatie</a> <a href="/teamscan">Teamenergie</a> <a href="/brein-en-samenwerking">Omgaan met verandering</a> <a href="/insights-discovery-profiel">Insights Discovery</a> <a href="/boven-en-onderstroom">Boven- en onderstroom</a> <a href="/kleine-experimenten">Kleine experimenten</a></nav>

        <h2>Onze aanpak: Luisteren – Meten – Bewegen</h2>
        <p><strong>Luisteren:</strong> begrijpen wat er binnen het team speelt via intake, observatie en verschillende perspectieven. <strong>Meten:</strong> patronen zichtbaar maken met de teamscan of passende werkvormen. <strong>Bewegen:</strong> inzichten vertalen naar haalbare experimenten, concrete afspraken en opvolging.</p>

        <h2>Waarom begeleiding door Mijn Teamkompas?</h2>
        <p>Geen standaardprogramma, maar aandacht voor inhoud én onderlinge dynamiek. We combineren analyse, gesprek en toepasbare werkvormen en geven ruimte aan wat zichtbaar en minder zichtbaar speelt. De nadruk ligt op beweging na de teamdag.</p>

        <h2>Praktische informatie</h2>
        <p>Geschikt voor teams die samenwerking, veiligheid, eigenaarschap of communicatie willen versterken. Een teamdag kan meestal op jullie eigen locatie of op een externe locatie plaatsvinden, als halve of hele dag. De voorbereiding bestaat uit een intake en waar passend aanvullende gesprekken of een teamscan. Het programma is maatwerk; prijs is op aanvraag.</p>

        <h2>FAQ over een teamdag organiseren</h2>
        <p><strong>Wat kost het organiseren van een teamdag?</strong><br />De prijs is op aanvraag, omdat voorbereiding, begeleiding en eventuele teamscan of Insights Discovery-profielen per team verschillen.</p>
        <p><strong>Hoe lang duurt een teamdag?</strong><br />Dat kan een halve of hele dag zijn, afhankelijk van de vraag, teamgrootte en gewenste verdieping.</p>
        <p><strong>Wat is een goed programma voor een teamdag?</strong><br />Een goed programma begint met een duidelijke bedoeling, combineert analyse met ontmoeting, maakt patronen bespreekbaar en eindigt met concrete afspraken.</p>
        <p><strong>Kunnen jullie de teamdag op onze eigen locatie begeleiden?</strong><br />Ja, dat kan meestal op jullie eigen locatie of op een externe locatie.</p>
        <p><strong>Hoe zorgen we dat de teamdag blijvend effect heeft?</strong><br />Door vooraf scherp te luisteren, tijdens de dag concrete experimenten te kiezen en na afloop opvolging te organiseren.</p>
        <p><strong>Is een teamscan noodzakelijk?</strong><br />Niet altijd. Een teamscan helpt als je patronen en verschillende perspectieven zichtbaar wilt maken.</p>
        <p><strong>Is de aanpak ook geschikt voor een managementteam?</strong><br />Ja. Managementteams hebben vaak baat bij heldere verwachtingen, besluitvorming, veiligheid en gesprek over boven- en onderstroom.</p>
        <p><strong>Hoeveel voorbereiding vraagt een teamdag?</strong><br />Reken op een intake en vaak enkele aanvullende gesprekken of een teamscan.</p>

        <h2>Welke beweging heeft jullie team nodig?</h2>
        <p>Bespreek jullie situatie vrijblijvend. Je hoeft nog geen vast programma te kiezen; we kijken eerst wat er speelt en welke vorm logisch is. Mail naar <a href="mailto:info@mijnteamkompas.nl">info@mijnteamkompas.nl</a> of start met een <a href="/verkennen">verkennend gesprek</a>.</p>
      </main>`,
  },
  {
    route: "teamontwikkeling",
    title: "Teamontwikkeling en teamcoaching | samenwerking verbeteren",
    description:
      "Versterk teamontwikkeling met teamscan, teamcoaching en begeleiding op samenwerking, psychologische veiligheid, eigenaarschap, motivatie en teamdag.",
    url: "https://www.mijnteamkompas.nl/teamontwikkeling",
    image: "https://www.mijnteamkompas.nl/teamkompas-workshop-hero.jpg",
    content: `
      <main>
        <h1>Teamontwikkeling die begint bij wat er echt speelt</h1>
        <p>Wij helpen teams beter samenwerken én het vermogen ontwikkelen om samen te blijven leren en verbeteren. We beginnen bij wat er nu schuurt en werken toe naar gewoontes waarmee het team de volgende vraag zelf beter aanpakt.</p>
        <h2>Wanneer teamontwikkeling nodig is</h2>
        <ul>
          <li>Dezelfde discussie komt in elk overleg terug, zonder besluit.</li>
          <li>Feedback wordt uitgesteld tot een irritatie groot is geworden.</li>
          <li>Verbeterafspraken worden gemaakt, maar niemand komt erop terug.</li>
          <li>Rollen en verwachtingen zijn onduidelijk.</li>
          <li>Eigenaarschap blijft hangen bij een kleine groep, of bij de leidinggevende.</li>
        </ul>
        <h2>Wat we verstaan onder een team dat blijft leren</h2>
        <p>Een team dat blijft leren, herkent steeds beter zelf wat er speelt, kan daarover het gesprek voeren en stuurt de samenwerking bij. Daaronder ligt een gedeelde overtuiging dat mensen en teams hun vaardigheden en samenwerking kunnen ontwikkelen door feedback, oefening, passende ondersteuning en leren van ervaringen: een growth mindset binnen een team. Dat vraagt iets van teamleden, van de leidinggevende en van de werkomstandigheden.</p>
        <h2>Wat elk onderdeel bijdraagt</h2>
        <ul>
          <li><a href="/teamscan">Teamscan</a>: hoe ervaren teamleden de voorwaarden voor samenwerking en leren?</li>
          <li><a href="/insights-discovery-profiel">Insights Discovery</a>: welk gedrag vraagt een situatie en wat wil je oefenen?</li>
          <li><a href="/teamdag">Teamdag</a>: een gezamenlijk ontwikkeldoel, concrete afspraken en kleine experimenten.</li>
          <li><a href="/teamcoaching">Teamcoaching</a>: reflecteren op echte gebeurtenissen tijdens het oefenen.</li>
          <li><a href="/individuele-coaching">Coaching voor leidinggevenden</a>: richting geven, feedback vragen, ruimte bieden binnen kaders.</li>
        </ul>
        <h2>Samen leren en verbeteren: een traject van zes maanden</h2>
        <ol>
          <li>Maand 1, luisteren en onderzoeken: een startbeeld en één gezamenlijk ontwikkeldoel.</li>
          <li>Maand 2, begrijpen en kiezen: concrete gedragsafspraken en experimenten.</li>
          <li>Maand 3 en 4, oefenen in het dagelijks werk: korte reflecties en gerichte coaching.</li>
          <li>Maand 5, verdiepen en bijsturen: terugkerende patronen en de rol van leiderschap.</li>
          <li>Maand 6, evalueren en voortzetten: een leerwerkwijze die het team zelf voortzet.</li>
        </ol>
        <p>Inhoud en intensiteit stemmen we af op de situatie van het team.</p>
        <p>Plan een vrijblijvend kennismakingsgesprek via <a href="mailto:info@mijnteamkompas.nl">info@mijnteamkompas.nl</a>.</p>
        <nav><a href="/">Home</a> <a href="/kennis/growth-mindset-in-teams">Growth mindset in teams</a> <a href="/teamscan">Teamscan</a> <a href="/teamcoaching">Teamcoaching</a> <a href="/teamdag">Teamdag</a></nav>
      </main>`,
  },
  {
    route: "onze-aanpak",
    title: "Onze aanpak | van teamscan naar teamontwikkeling",
    description:
      "Ontdek hoe Mijn Teamkompas teams begeleidt van eerste vraag naar teamscan, analyse, dialoog, teamdag en borging in het dagelijks werk.",
    url: "https://www.mijnteamkompas.nl/onze-aanpak",
    image: "https://www.mijnteamkompas.nl/teamkompas-samen-richting.jpg",
    content: `
      <main>
        <h1>Onze aanpak: van teamscan naar duurzame teamontwikkeling</h1>
        <p>Mijn Teamkompas werkt in drie stappen: luisteren, meten en bewegen. Daarna borgen we wat werkt in het dagelijks werk.</p>
        <h2>Stap 1: luisteren</h2>
        <p>We halen zorgvuldig op wat er speelt, in gesprekken met de leidinggevende en het team, ook wat niet hardop wordt gezegd.</p>
        <h2>Stap 2: meten</h2>
        <p>Met de teamscan maken we patronen zichtbaar en geven we er samen betekenis aan.</p>
        <h2>Stap 3: bewegen</h2>
        <p>We vertalen het beeld naar een workshop, teamdag of gerichte interventie die direct uitvoerbaar is.</p>
        <p>Plan een vrijblijvend kennismakingsgesprek via <a href="mailto:info@mijnteamkompas.nl">info@mijnteamkompas.nl</a>.</p>
        <nav><a href="/">Home</a> <a href="/teamscan">Teamscan</a> <a href="/teamcoaching">Teamcoaching</a> <a href="/verkennen">Verkennend gesprek</a></nav>
      </main>`,
  },
  {
    route: "insights-discovery-profiel",
    title: "Insights Discovery-profiel voor teams | Mijn Teamkompas",
    description:
      "Insights Discovery-profiel voor teams, teamdagen en teamontwikkeling. Lees over kleurenergieën, communicatieprofiel team en het verschil tussen DISC en Insights Discovery.",
    url: "https://www.mijnteamkompas.nl/insights-discovery-profiel",
    image: "https://www.mijnteamkompas.nl/teamkompas-workshop-hero.jpg",
    content: `
      <main>
        <h1>Insights Discovery-profiel voor betere samenwerking</h1>
        <p>Een Insights Discovery-profiel helpt professionals en teams om communicatievoorkeuren, kwaliteiten, valkuilen en gedrag onder druk bespreekbaar te maken. Mijn Teamkompas gebruikt het profiel niet als los product, maar als hulpmiddel binnen teamontwikkeling, teamcoaching en teamdagen.</p>
        <h2>Wat is Insights Discovery?</h2>
        <p>Insights Discovery is een model voor persoonlijke en professionele ontwikkeling, gebaseerd op het gedachtegoed van Carl Jung. Het vertaalt psychologische voorkeuren naar vier kleurenergieën: vurig rood, stralend geel, zacht groen en helder blauw. Iedereen heeft alle vier de energieën in zich; de verhouding en context bepalen wat zichtbaar wordt.</p>
        <h2>Insights Discovery voor teams</h2>
        <p>Een Insights Discovery-profiel voor teams helpt bij zelfinzicht, communicatie, besluitvorming, feedback en samenwerking onder druk. Het profiel is geen oordeel, maar een communicatieprofiel team dat taal geeft aan verschillen en behoeften.</p>
        <h2>Wat is het verschil tussen DISC en Insights Discovery?</h2>
        <p>DISC beschrijft vooral zichtbaar gedrag. Insights Discovery kijkt breder naar psychologische voorkeuren in communicatie, besluitvorming, informatieverwerking en samenwerking. Beide modellen kunnen nuttig zijn, maar geen van beide vertelt de volledige waarheid over een persoon. De waarde ontstaat door het gesprek en de toepassing in de praktijk.</p>
        <h2>Insights Discovery teamdag</h2>
        <p>Tijdens een Insights Discovery teamdag koppelen we persoonlijke profielen aan echte situaties: vergaderingen, rolverdeling, feedback, spanning en teamafspraken. Zo wordt een persoonlijkheidsprofiel voor teams onderdeel van duurzame teamontwikkeling.</p>
        <h2>Veelgestelde vragen</h2>
        <p><strong>Worden mensen in hokjes geplaatst?</strong><br />Nee. We spreken over voorkeuren en kleurenergieën, niet over vaste identiteiten.</p>
        <p><strong>Is het geschikt voor selectie?</strong><br />Nee. In onze werkwijze is Insights Discovery bedoeld voor ontwikkeling en samenwerking, niet als zelfstandig beoordelingsinstrument.</p>
        <p><strong>Wordt een profiel vertrouwelijk behandeld?</strong><br />Ja. Vooraf spreken we af wie het profiel ontvangt, wat individueel blijft en wat iemand zelf met het team deelt.</p>
        <p>Vraag een profiel of verkennend gesprek aan via <a href="mailto:info@mijnteamkompas.nl">info@mijnteamkompas.nl</a>.</p>
        <nav><a href="/teamontwikkeling">Teamontwikkeling</a> <a href="/teamdag">Teamdag</a> <a href="/teamcoaching">Teamcoaching</a> <a href="/psychologische-veiligheid">Psychologische veiligheid</a> <a href="/boven-en-onderstroom">Boven- en onderstroom</a> <a href="/brein-en-samenwerking">Neuromanagement</a> <a href="/kleine-experimenten">Kleine experimenten</a> <a href="/verkennen">Verkennend gesprek</a></nav>
      </main>`,
  },
  {
    route: "verkennen",
    title: "Verkennend gesprek | bespreek je teamvraag met Mijn Teamkompas",
    description:
      "Plan een vrijblijvend verkennend gesprek over teamontwikkeling, teamscan, samenwerking, psychologische veiligheid of leiderschapsbegeleiding.",
    url: "https://www.mijnteamkompas.nl/verkennen",
    image: "https://www.mijnteamkompas.nl/teamkompas-intakegesprek.jpg",
    content: `
      <main>
        <h1>Verkennend gesprek — bespreek je teamvraag vrijblijvend</h1>
        <p>Niet zeker wat je nodig hebt? Begin met een verkennend gesprek. In een uur bespreken we wat er speelt en kijken we welke aanpak het beste past.</p>
        <h2>Wat bespreken we?</h2>
        <ul>
          <li>Wat speelt er in het team of de organisatie?</li>
          <li>Welke aanpak past — teamscan, teamcoaching of teamdag?</li>
          <li>Wat zijn realistische verwachtingen en een passende tijdlijn?</li>
        </ul>
        <p>Het gesprek is gratis en verplicht je tot niets.</p>
        <p>Plan direct via <a href="mailto:info@mijnteamkompas.nl">info@mijnteamkompas.nl</a>.</p>
        <nav><a href="/">Home</a> <a href="/teamscan">Teamscan</a> <a href="/teamcoaching">Teamcoaching</a> <a href="/teamdag">Teamdag</a></nav>
      </main>`,
  },
  {
    // Titel en omschrijving worden hieronder uit SEO_PAGINAS.growthMindset gezet.
    route: "kennis/growth-mindset-in-teams",
    title: "",
    description: "",
    url: "https://www.mijnteamkompas.nl/kennis/growth-mindset-in-teams",
    image: "https://www.mijnteamkompas.nl/blog/images/experimenteren.jpg",
    type: "article",
    content: `
      <main>
        <h1>Growth mindset in teams: van idee naar gewoonte</h1>
        <p>Een growth mindset binnen een team is de gedeelde overtuiging dat mensen en teams hun vaardigheden en samenwerking kunnen ontwikkelen door feedback, oefening, passende ondersteuning en leren van ervaringen.</p>
        <h2>Drie onderdelen die samen bepalen of een team leert</h2>
        <ul>
          <li><strong>Overtuigingen.</strong> Gelooft het team dat mensen en samenwerking zich kunnen ontwikkelen?</li>
          <li><strong>Gedrag.</strong> Vragen stellen, om feedback vragen, iets nieuws proberen en samen terugkijken.</li>
          <li><strong>Werkomstandigheden.</strong> Tijd om terug te kijken, ruimte om iets uit te proberen en duidelijke verwachtingen.</li>
        </ul>
        <h2>Hoe je het terugziet in het dagelijks werk</h2>
        <p>Collega's vragen om hulp en feedback, mensen zeggen dat ze iets nog niet weten of kunnen, na een tegenslag past het team zijn aanpak aan, verbeteringen worden klein uitgeprobeerd en geëvalueerd, en de leidinggevende vraagt zelf om feedback.</p>
        <h2>Leren is niet alleen een kwestie van houding</h2>
        <p>Werkdruk, onderbezetting, onduidelijke rollen of trage besluitvorming los je niet op met een andere houding. Daar zijn de organisatie en de leidinggevende aan zet.</p>
        <h2>Wat een growth mindset niet is</h2>
        <p>Geen etiket voor mensen, geen positief denken, geen vrijbrief voor fouten waar veiligheid kritisch is, en niet iets wat één training regelt.</p>
        <h2>Hoe een team morgen kan starten</h2>
        <ol>
          <li>Kies één terugkerend moment, zoals het wekelijkse overleg.</li>
          <li>Spreek één gedraging af.</li>
          <li>Leg vast wanneer je samen terugkijkt.</li>
          <li>Laat de leidinggevende beginnen.</li>
        </ol>
        <p>Bron voor de onderzoeksparagraaf: <a href="https://pubmed.ncbi.nlm.nih.gov/31502926/">Canning e.a., Cultures of Genius at Work (2020)</a>.</p>
        <nav><a href="/teamontwikkeling">Teamontwikkeling</a> <a href="/kleine-experimenten">Kleine experimenten</a> <a href="/psychologische-veiligheid">Psychologische veiligheid</a> <a href="/teamdag">Teamdag</a> <a href="/gratis-teamscan">Gratis teamscan</a></nav>
      </main>`,
  },
  {
    route: "inspiratie",
    title: "Inspiratie over teams, leiderschap en samenwerking | Mijn Teamkompas",
    description: "Lees artikelen over teamcultuur, leiderschap, eigenaarschap, psychologische veiligheid, verandering en samenwerken in teams.",
    url: "https://www.mijnteamkompas.nl/inspiratie",
    image: "https://www.mijnteamkompas.nl/teamkompas-samen-richting.jpg",
    content: `<main><h1>Inspiratie voor teams die willen blijven groeien</h1><p>Artikelen met herkenbare situaties uit teams en organisaties, verbonden aan gedragswetenschap, teamdynamiek en praktische manieren om beweging te creëren.</p><h2>Artikelen over teams en samenwerking</h2><p>Ontdek inzichten over teamcultuur, leiderschap, verandering, bevlogenheid en samenwerking.</p></main>`,
  },
];

// ---------------------------------------------------------------------------
// Blogartikelen
//
// Zonder deze stap krijgt elk artikel de titel en omschrijving van de homepage
// mee in de ruwe HTML. Google voert JavaScript uit en ziet uiteindelijk wel het
// juiste, maar LinkedIn, WhatsApp en Slack doen dat niet: die tonen dan de
// homepagetekst zonder foto. Daarom bouwen we per gepubliceerd artikel een
// eigen statische versie.
// ---------------------------------------------------------------------------

const escapeHtml = (waarde = "") =>
  String(waarde).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Linktekst per dienstpagina, gelijk aan DIENST_ANKERS in
// src/pages/public/BlogPost.jsx. Komt daar een route bij, vul hem hier ook aan.
const DIENST_ANKERS = {
  "/teamcoaching": "Zo werkt onze teamcoaching",
  "/individuele-coaching": "Zo werkt individuele coaching",
  "/teamdag": "Zo begeleiden wij een teamdag",
  "/teamscan": "Bekijk de online teamscan",
  "/teamontwikkeling": "Meer over teamontwikkeling",
  "/insights-discovery-profiel": "Meer over het Insights Discovery-profiel",
  "/verkennen": "Plan een verkennend gesprek",
};

// Dezelfde knop als onderaan het React-artikel, zodat een crawler die geen
// JavaScript uitvoert dezelfde beschrijvende linktekst ziet.
function dienstLink(relatedServices = "") {
  const route = String(relatedServices).split(",")[0].trim() || "/verkennen";
  const anker = DIENST_ANKERS[route];
  if (!anker) return "";
  return `<p><a href="${route}">${escapeHtml(anker)}</a></p>`;
}

function leesFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return { data: {}, body: raw };
  const data = {};
  let laatsteSleutel = "";
  match[1].split(/\r?\n/).forEach((regel) => {
    const veld = regel.match(/^([A-Za-z][\w-]*):\s*(.*)$/);
    if (veld) {
      laatsteSleutel = veld[1];
      data[laatsteSleutel] = veld[2].replace(/^(["'])(.*)\1$/, "$2").trim();
    } else if (/^\s+/.test(regel) && laatsteSleutel) {
      data[laatsteSleutel] = `${data[laatsteSleutel]} ${regel.trim()}`.trim();
    }
  });
  return { data, body: raw.slice(match[0].length).trim() };
}

// Kleine markdown-omzetter. Genoeg voor wat crawlers nodig hebben: koppen,
// alinea's, opsommingen, vetgedrukte tekst en links. Geen volledige parser.
function markdownNaarHtml(markdown) {
  const inline = (tekst) =>
    escapeHtml(tekst)
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");

  const blokken = markdown.split(/\n{2,}/);
  const uit = [];

  for (const blok of blokken) {
    const tekst = blok.trim();
    if (!tekst) continue;

    const kop = tekst.match(/^(#{2,4})\s+(.*)$/);
    if (kop) {
      const niveau = kop[1].length;
      uit.push(`<h${niveau}>${inline(kop[2])}</h${niveau}>`);
      continue;
    }

    if (/^[-*]\s+/.test(tekst)) {
      const items = tekst
        .split(/\n/)
        .filter((regel) => /^[-*]\s+/.test(regel))
        .map((regel) => `<li>${inline(regel.replace(/^[-*]\s+/, ""))}</li>`)
        .join("");
      uit.push(`<ul>${items}</ul>`);
      continue;
    }

    uit.push(`<p>${inline(tekst.replace(/\n/g, " "))}</p>`);
  }

  return uit.join("");
}

// Een artikel met een datum in de toekomst staat ingepland en hoort nog niet
// online. Dezelfde grens als in blogData.js en sync-sitemap-blogs.mjs.
const vandaag = new Date();
vandaag.setHours(23, 59, 59, 999);


// Titel en omschrijving van de kernpagina's komen uit src/content/seoPaginas.js,
// dezelfde bron als SeoHead en de Helmet op de pagina zelf. Zo kan de statische
// HTML niet meer iets anders zeggen dan wat de bezoeker na het laden ziet.
const SEO_SLEUTEL_PER_ROUTE = {
  teamscan: "teamscan",
  teamcoaching: "teamcoaching",
  teamdag: "teamdag",
  teamontwikkeling: "teamontwikkeling",
  "onze-aanpak": "onzeAanpak",
  "kennis/growth-mindset-in-teams": "growthMindset",
};
for (const pagina of pages) {
  const bron = SEO_PAGINAS[SEO_SLEUTEL_PER_ROUTE[pagina.route]];
  if (bron) {
    pagina.title = bron.title;
    pagina.description = bron.description;
  }
}


// Kennispagina's: inhoud uit een momentopname van de echte pagina
// (scripts/maak-seo-snapshot.mjs). Zonder dit kregen ze de HTML van de
// homepage mee, inclusief de titel en omschrijving van de homepage.
const kennisMomentopname = JSON.parse(
  fs.readFileSync(path.join(__dirname, "seo-kennispaginas.json"), "utf-8")
);
for (const [route, pagina] of Object.entries(kennisMomentopname)) {
  pages.push({
    route,
    title: pagina.title,
    description: pagina.description,
    url: `${SITE}/${route}`,
    image: pagina.image || DEFAULT_IMAGE,
    type: "article",
    content: pagina.content,
  });
}

const blogPaginas = fs
  .readdirSync(blogDir)
  .filter((naam) => naam.endsWith(".md"))
  .map((naam) => {
    const slug = naam.replace(/\.md$/, "");
    const { data, body } = leesFrontmatter(fs.readFileSync(path.join(blogDir, naam), "utf-8"));
    return { slug, data, body, tijd: Date.parse(data.date || "") };
  })
  .filter(({ tijd }) => !Number.isNaN(tijd) && tijd <= vandaag.getTime())
  .map(({ slug, data, body }) => {
    const titel = data.title || "Artikel";
    const beschrijving = data.description || data.lead || "";
    const afbeelding = data.image ? `${SITE}${data.image}` : DEFAULT_IMAGE;
    return {
      route: `blog/${slug}`,
      title: artikelPaginaTitel({ title: titel, seoTitle: data.seoTitle }),
      description: beschrijving,
      url: `${SITE}/blog/${slug}`,
      image: afbeelding,
      type: "article",
      published: data.date || "",
      content:
        `<main><article>` +
        `<h1>${escapeHtml(titel)}</h1>` +
        (data.lead ? `<p>${escapeHtml(data.lead)}</p>` : "") +
        markdownNaarHtml(body) +
        dienstLink(data.relatedServices) +
        `<nav><a href="/inspiratie">Alle artikelen</a> <a href="/teamscan">Teamscan</a> ` +
        `<a href="/gratis-teamscan">Gratis teamscan</a></nav>` +
        `</article></main>`,
    };
  });

// Statische versie van elke kennisbankpagina met een eigen detailpagina.
// Zoekmachines en linkvoorbeelden krijgen zo echte inhoud te zien, ook zonder
// JavaScript. De React-pagina blijft de versie die bezoekers gebruiken.
const kennisbankPaginas = INTERNE_ITEMS.map((item) => {
  const inhoud = item.inhoud || {};
  const lijst = (waarden = []) => waarden.map((waarde) => `<li>${escapeHtml(waarde)}</li>`).join("");
  const stappen = (inhoud.stappen || [])
    .map((stap) => `<li><strong>${escapeHtml(stap.titel)}</strong> ${escapeHtml(stap.tekst)}</li>`)
    .join("");
  const velden = (inhoud.velden || [])
    .map((veld) => `<li><strong>${escapeHtml(veld.label)}</strong> ${escapeHtml(veld.uitleg || "")}</li>`)
    .join("");

  return {
    route: `kennisbank/${item.type}/${item.slug}`,
    title: `${item.titel} | Mijn Teamkompas`,
    description: item.samenvatting,
    url: `${SITE}${item.href}`,
    image: DEFAULT_IMAGE,
    type: "article",
    published: item.datum || "",
    content:
      `<main><article>`
      + `<h1>${escapeHtml(item.titel)}</h1>`
      + `<p>${escapeHtml(item.samenvatting)}</p>`
      + (inhoud.waarvoor ? `<h2>Waarvoor je dit gebruikt</h2><p>${escapeHtml(inhoud.waarvoor)}</p>` : "")
      + (inhoud.hypothese ? `<h2>Wat je onderzoekt</h2><p>${escapeHtml(inhoud.hypothese)}</p>` : "")
      + (inhoud.hoe ? `<h2>Hoe je het gebruikt</h2><p>${escapeHtml(inhoud.hoe)}</p>` : "")
      + (inhoud.benodigdheden ? `<h2>Wat je nodig hebt</h2><ul>${lijst(inhoud.benodigdheden)}</ul>` : "")
      + (stappen ? `<h2>Stap voor stap</h2><ol>${stappen}</ol>` : "")
      + (inhoud.vragen ? `<h2>De vragen</h2><ol>${lijst(inhoud.vragen)}</ol>` : "")
      + (inhoud.zinnen ? `<h2>Zinnen die je kunt gebruiken</h2><ul>${lijst(inhoud.zinnen)}</ul>` : "")
      + (velden ? `<h2>Het canvas</h2><ul>${velden}</ul>` : "")
      + (inhoud.waaraanMerkJeHet ? `<h2>Waaraan je merkt dat het werkt</h2><p>${escapeHtml(inhoud.waaraanMerkJeHet)}</p>` : "")
      + (inhoud.letOp ? `<h2>Let op</h2><p>${escapeHtml(inhoud.letOp)}</p>` : "")
      + `<nav><a href="/kennisbank">Naar de kennisbank</a> <a href="/inspiratie">Alle artikelen</a> `
      + `<a href="/gratis-teamscan">Gratis teamscan</a></nav>`
      + `</article></main>`,
  };
});

for (const page of [...pages, ...blogPaginas, ...kennisbankPaginas]) {
  const beeld = escapeHtml(page.image || DEFAULT_IMAGE);
  const titel = escapeHtml(page.title);
  const beschrijving = escapeHtml(page.description);
  const soort = page.type || "website";

  const metaTags = `
    <link rel="canonical" href="${page.url}" />
    <meta property="og:type" content="${soort}" />
    <meta property="og:locale" content="nl_NL" />
    <meta property="og:site_name" content="Mijn Teamkompas" />
    <meta property="og:title" content="${titel}" />
    <meta property="og:description" content="${beschrijving}" />
    <meta property="og:url" content="${page.url}" />
    <meta property="og:image" content="${beeld}" />${
      page.published ? `\n    <meta property="article:published_time" content="${page.published}" />` : ""
    }
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${titel}" />
    <meta name="twitter:description" content="${beschrijving}" />
    <meta name="twitter:image" content="${beeld}" />`;

  // Vervang de homepage title en description door pagina-specifieke versie.
  // De vervangingen gebeuren met een functie, zodat een dollarteken in de tekst
  // niet als verwijzing naar een regex-groep wordt gelezen.
  let html = baseHtml
    .replace(/<title>.*?<\/title>/, () => `<title>${titel}</title>`)
    .replace(
      /<meta name="description" content=".*?" \/>/,
      () => `<meta name="description" content="${beschrijving}" />`
    );

  // Vervang het terugvalblok met deel-tags door de pagina-specifieke versie.
  // Vervangen en niet toevoegen, want twee keer og:title in dezelfde pagina
  // levert onvoorspelbare voorbeelden op bij LinkedIn en WhatsApp.
  html = html.replace(
    /<!-- social-tags -->[\s\S]*?<!-- \/social-tags -->/,
    () => `<!-- social-tags -->${metaTags}\n    <!-- /social-tags -->`
  );

  // Vervang de homepage seo-fallback content door pagina-specifieke content
  html = html.replace(
    /<div id="seo-fallback">[\s\S]*?<\/div>\s*<\/div>\s*<\/body>/,
    () => `<div id="seo-fallback">${page.content}\n    </div>\n  </div>\n  </body>`
  );

  const outDir = path.join(distDir, page.route);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), html, "utf-8");
  console.log(`✓ dist/${page.route}/index.html`);
}

console.log(
  `\nKlaar — ${pages.length} vaste pagina's, ${blogPaginas.length} gepubliceerde artikelen en ${kennisbankPaginas.length} kennisbankpagina's gegenereerd.`
);
