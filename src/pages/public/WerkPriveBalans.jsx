// Kennispagina werk-privébalans, december 2026.
//
// Waarom deze pagina. Search Console (sep-dec 2026) liet een paar honderd
// vertoningen zien voor zoekvragen als "balans werk en privé", "werk privé
// balans verbeteren" en "balans tussen werk en privé", allemaal rond positie
// 80 tot 95. Het enige wat de site erover had, was één blogartikel. Deze
// pagina is het antwoord op de algemene vraag; de artikelen gaan elk over één
// kant ervan (bereikbaarheid, mantelzorg, werktijden, thuiswerken) en linken
// hierheen.
//
// De lijn van de pagina is die van het artikel "Hoe zorg je voor een goede
// balans tussen werk en privé?": het gaat minder over uren dan over herstel,
// invloed en verwachtingen, en de balans is van de medewerker én van de
// omgeving. Wat een team en leidinggevende kunnen doen, krijgt daarom
// evenveel ruimte als wat iemand zelf kan doen.

import { Helmet } from "react-helmet-async";
import { ButtonLink, Card, Eyebrow, PageShell, Section } from "../../components/design-system";
import KompasDot from "../../components/shared/KompasDot";
import { SEO_PAGINAS } from "../../content/seoPaginas";

const SEO = SEO_PAGINAS.werkPriveBalans;
const ROUTE = "/kennis/werk-prive-balans";
const IMAGE = "https://www.mijnteamkompas.nl/blog/images/werk-en-prive.jpg";

const toc = [
  ["Wat is een goede balans?", "wat-is-werk-prive-balans"],
  ["Signalen", "signalen"],
  ["Waarom het niet om uren gaat", "niet-om-uren"],
  ["Wat je zelf kunt doen", "zelf"],
  ["Wat een team en leidinggevende kunnen doen", "team"],
  ["Een afspraak over bereikbaarheid", "bereikbaarheid"],
  ["Thuiswerken en hybride werken", "thuiswerken"],
  ["Als het meer is dan balans", "meer-dan-balans"],
  ["Veelgestelde vragen", "faq"],
];

const isWel = [
  "genoeg ruimte voor werk én voor wat daarbuiten belangrijk is",
  "na een drukke periode weer kunnen bijkomen",
  "in je hoofd afstand kunnen nemen van het werk",
  "invloed op hoe je je tijd en energie inzet",
  "kunnen zeggen dat het te veel wordt, zonder dat dat tegen je werkt",
];
const isNiet = [
  "elke week precies evenveel werk als privé",
  "nooit eens overwerken",
  "alleen een kwestie van beter plannen",
  "iets wat je helemaal zelf moet regelen",
  "hetzelfde voor iedereen in het team",
];

const signalen = [
  ["Bij jezelf", ["je hoofd blijft 's avonds bij het werk", "je controleert berichten op momenten dat het niet hoeft", "vrije dagen zijn nodig om bij te komen in plaats van om te leven", "dingen die je energie geven schuiven steeds naar later"]],
  ["In het team", ["berichten en mails tot laat in de avond", "pauzes die worden overgeslagen of aan de laptop", "steeds dezelfde mensen die gaten opvullen", "vakantie waarin toch wordt gereageerd"]],
  ["Wat je pas later merkt", ["kortere lontjes en minder geduld", "minder initiatief en nieuwe ideeën", "verzuim dat begint als 'even een paar dagen'", "goede mensen die minder gaan werken of vertrekken"]],
];

const zelf = [
  ["Markeer het einde van de werkdag", "Een vast moment waarop je afsluit: de taken van morgen opschrijven, de laptop dicht, een wandeling of de fiets naar huis. Zo krijgt je hoofd een signaal dat het werk klaar is."],
  ["Zet meldingen uit buiten werktijd", "Wat je niet ziet, hoef je niet te wegen. Spreek met je team af hoe ze je bereiken als er echt iets dringends is, dan hoef je niet alles te volgen."],
  ["Gebruik je pauze als pauze", "Een pauze aan je bureau, met je mail open, is geen herstel. Even weg van het scherm, naar buiten of met een collega praten over iets anders werkt beter."],
  ["Plan wat je energie geeft", "Sport, vrienden, familie of een hobby verdwijnen als eerste wanneer het druk is. Zet ze net zo serieus in je agenda als een werkafspraak."],
  ["Benoem het als het structureel te veel is", "Eén drukke week is normaal. Wordt het een patroon, zeg het dan tegen je leidinggevende, met een voorbeeld: wat er speelt en wat het je kost. Dat is informatie, geen klacht."],
  ["Wees eerlijk over wat thuis vraagt", "Zorg voor een kind of een ouder, een verhuizing, een moeilijke periode: het telt mee in hoeveel ruimte je hebt. Wie het deelt, maakt het mogelijk om er samen rekening mee te houden."],
];

const team = [
  ["Spreek af wanneer bereikbaarheid wordt verwacht", "Leg vast wat echt dringend is, via welk kanaal dat gaat en wie wanneer bereikbaar is. Dan hoeft niet iedereen altijd alles te volgen."],
  ["Laat als leidinggevende zien wat de norm is", "Wie om half elf 's avonds mailt, zet een norm, ook als hij erbij zegt dat niemand hoeft te reageren. Gebruik de functie om berichten later te versturen, en neem zelf je vakantie echt op."],
  ["Bespreek capaciteit, niet alleen werkdruk", "Elk nieuw initiatief is ook een besluit over tijd. Vraag bij iets nieuws wat er voor wijkt, en maak zichtbaar wat het team niet meer doet."],
  ["Maak prioriteiten duidelijk", "Onduidelijke verwachtingen kosten veel energie: mensen doen alles een beetje, voor de zekerheid. Een korte lijst van wat deze maand voorgaat, scheelt meer dan een tijdmanagementtraining."],
  ["Kijk na een piek samen terug", "Na een drukke periode hoort een moment om bij te komen, en een vraag aan het team: wat heeft dit gekost, en wat doen we de volgende keer anders?"],
  ["Ga open om met maatwerk", "Een andere werktijd of een dag thuis kan veel verschil maken. Weeg een verzoek op wat het werk nodig heeft, en leg uit hoe je beslist, zodat het voor het hele team uitlegbaar blijft."],
];

const stappen = [
  ["Breng in kaart wat er nu gebeurt", "Laat iedereen een week bijhouden wanneer werkberichten binnenkomen en wanneer er echt snel een antwoord nodig was. Meestal blijkt dat veel minder vaak te zijn dan iedereen dacht."],
  ["Spreek af wat dringend is", "Benoem samen welke situaties direct antwoord vragen, en via welk kanaal die lopen, bijvoorbeeld bellen in plaats van een chatbericht. De rest kan tot de volgende werkdag wachten."],
  ["Leg vast wie wanneer bereikbaar is", "Werk met een rooster of een vaste achterwacht als het werk dat vraagt. Dan weet iedereen dat er iemand is, en hoeven anderen niet mee te kijken."],
  ["Kijk na vier weken terug", "Werkt de afspraak? Wat ging er mis, en wat is er bijgekomen? Stel bij wat niet werkt in plaats van de afspraak te laten verwateren."],
];

const faqs = [
  ["Wat is een goede balans tussen werk en privé?", "Een goede balans tussen werk en privé betekent dat er over een langere periode genoeg ruimte en energie is voor je werk én voor wat daarbuiten belangrijk is, en dat je na drukke periodes kunt herstellen. Het gaat minder om het aantal uren dan om herstel, invloed op je werk en wat er van je wordt verwacht."],
  ["Hoe verbeter je je werk-privébalans?", "Markeer het einde van de werkdag, zet meldingen uit buiten werktijd, gebruik je pauzes als pauze en plan wat je energie geeft even serieus als je werk. Wordt het structureel te veel, bespreek dat dan met je leidinggevende. Zulke gewoonten houden alleen stand als de omgeving ze niet elke dag onderuit haalt."],
  ["Wat kan een leidinggevende doen voor een betere werk-privébalans in het team?", "Afspreken wanneer bereikbaarheid wordt verwacht, zelf het goede voorbeeld geven, capaciteit bespreken bij elk nieuw initiatief, prioriteiten duidelijk maken, na een drukke periode samen terugkijken en zorgvuldig omgaan met verzoeken om maatwerk."],
  ["Hoe spreek je in een team af wanneer je bereikbaar moet zijn?", "Breng eerst in kaart wanneer berichten binnenkomen en hoe vaak er echt snel antwoord nodig was. Spreek daarna af wat dringend is en via welk kanaal, leg vast wie wanneer bereikbaar is, en kijk na vier weken samen of de afspraak werkt."],
  ["Is een goede balans hetzelfde als minder uren werken?", "Niet per se. Twee mensen kunnen evenveel uren werken en die week heel anders beleven. Wat telt is hoeveel het werk vraagt, hoeveel het teruggeeft, of je kunt herstellen en hoeveel invloed je hebt. Minder uren helpt weinig als hetzelfde werk in minder dagen moet."],
  ["Hoe houd je balans als je thuiswerkt?", "Bij thuiswerken vervagen de grenzen sneller: er is geen reistijd om te schakelen en de laptop staat altijd binnen handbereik. Een vaste werkplek, een duidelijk eindmoment en afspraken in het team over bereikbaarheid helpen om het werk ook thuis af te sluiten."],
  ["Wanneer is het meer dan een kwestie van balans?", "Als je langere tijd slecht slaapt, uitgeput blijft na rust of vrije dagen, of merkt dat je dingen niet meer volhoudt, is het meer dan balans. Bespreek het dan met je leidinggevende en neem contact op met de bedrijfsarts of je huisarts."],
];

const related = [
  ["Hoe zorg je voor een goede balans tussen werk en privé?", "Waarom de balans een gedeelde verantwoordelijkheid is van medewerker en organisatie.", "/blog/werk-en-prive-in-balans"],
  ["Altijd bereikbaar is nog geen verbinding", "Wanneer kies je als team bewust om niet te communiceren?", "/blog/altijd-bereikbaar-is-nog-geen-verbinding"],
  ["De tweede baan die niemand ziet", "Waarom belastbaarheid niet bij de voordeur van het kantoor begint.", "/blog/de-tweede-baan-die-niemand-ziet"],
  ["Goed werk moet passen in een goed leven", "Over invloed op het werk en ruimte voor het leven eromheen.", "/blog/goed-werk-moet-passen-in-een-goed-leven"],
  ["Teamenergie", "Waar een team energie verliest, en wat het weer laat bewegen.", "/kennis/teamenergie"],
  ["Bevlogenheid en het JD-R-model", "Hoe taakeisen en hulpbronnen samen bepalen of werk energie geeft of kost.", "/kennis/bevlogenheid-in-het-werk"],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "Werk-privébalans: wat het is en hoe je het verbetert",
      "name": "Werk-privébalans",
      "url": `https://www.mijnteamkompas.nl${ROUTE}`,
      "image": IMAGE,
      "description": SEO.description,
      "datePublished": "2026-12-09",
      "dateModified": "2026-12-09",
      "author": { "@type": "Organization", "name": "Mijn Teamkompas" },
      "publisher": { "@type": "Organization", "name": "Mijn Teamkompas", "url": "https://www.mijnteamkompas.nl" },
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mijnteamkompas.nl/" },
        { "@type": "ListItem", "position": 2, "name": "Kennis", "item": "https://www.mijnteamkompas.nl/kennis/kenniskaart-teamontwikkeling" },
        { "@type": "ListItem", "position": 3, "name": "Werk-privébalans", "item": `https://www.mijnteamkompas.nl${ROUTE}` },
      ],
    },
    {
      "@type": "FAQPage",
      "mainEntity": faqs.map(([q, a]) => ({ "@type": "Question", "name": q, "acceptedAnswer": { "@type": "Answer", "text": a } })),
    },
  ],
};

// Het schema bij "Waarom het zelden alleen over uren gaat". Links het beeld
// dat de meeste mensen hebben (een weegschaal van uren), rechts waar de pagina
// over gaat: wat het werk vraagt en geeft, en herstel daartussen. Gewone
// HTML in plaats van een plaatje, zodat het meeschaalt op de telefoon en de
// tekst leesbaar en vindbaar blijft.
function Schema() {
  return (
    <figure className="tk-wpb-schema" aria-label="Schema: een weegschaal van uren tegenover wat werk vraagt, wat het geeft en herstel">
      <div className="tk-wpb-paneel tk-wpb-paneel--oud">
        <h3>Hoe we het vaak zien</h3>
        <p>Een weegschaal: uren werk tegenover uren privé. Klopt het niet, dan moet je beter plannen.</p>
        <svg viewBox="0 0 260 150" role="img" aria-label="Een weegschaal met werk en privé">
          <polygon points="130,96 112,138 148,138" fill="var(--tk-color-navy)" />
          <g transform="rotate(-8 130 92)">
            <rect x="22" y="88" width="216" height="8" rx="4" fill="var(--tk-color-navy)" />
            <rect x="26" y="46" width="78" height="42" rx="10" fill="var(--tk-color-orange)" />
            <text x="65" y="73" textAnchor="middle" fontSize="16" fontWeight="800" fill="white">Werk</text>
            <rect x="156" y="46" width="78" height="42" rx="10" fill="var(--tk-color-teal)" />
            <text x="195" y="73" textAnchor="middle" fontSize="16" fontWeight="800" fill="white">Privé</text>
          </g>
          <rect x="96" y="138" width="68" height="6" rx="3" fill="var(--tk-color-navy)" />
        </svg>
      </div>
      <div className="tk-wpb-paneel">
        <h3>Wat er meer toe doet</h3>
        <p>Hoeveel het werk vraagt, hoeveel het teruggeeft, en of er ruimte is om te herstellen.</p>
        <div className="tk-wpb-flow">
          <div className="tk-wpb-rij">
            <div className="tk-wpb-blok tk-wpb-blok--vraagt"><strong>Wat het werk vraagt</strong><span>werkdruk, onderbrekingen, onduidelijke verwachtingen, altijd bereikbaar zijn</span></div>
            <div className="tk-wpb-blok tk-wpb-blok--geeft"><strong>Wat het werk geeft</strong><span>invloed, steun van collega's, waardering, werk dat ergens over gaat</span></div>
          </div>
          <div className="tk-wpb-pijl" aria-hidden="true">↓</div>
          <div className="tk-wpb-blok tk-wpb-blok--herstel"><strong>Herstel</strong><span>mentaal loskomen van het werk, rust, en tijd voor wat je energie geeft</span></div>
          <div className="tk-wpb-pijl" aria-hidden="true">↓</div>
          <div className="tk-wpb-blok tk-wpb-blok--uitkomst"><strong>Energie om op je werk én daarbuiten aanwezig te zijn</strong><span>ook na een drukke periode</span></div>
        </div>
      </div>
    </figure>
  );
}

export default function WerkPriveBalans() {
  return (
    <PageShell>
      <Helmet>
        <title>{SEO.title}</title>
        <meta name="description" content={SEO.description} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={`https://www.mijnteamkompas.nl${ROUTE}`} />
        <meta property="og:title" content={SEO.title} />
        <meta property="og:description" content={SEO.description} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://www.mijnteamkompas.nl${ROUTE}`} />
        <meta property="og:image" content={IMAGE} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={SEO.title} />
        <meta name="twitter:description" content={SEO.description} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      {/* Hero */}
      <Section className="tk-knowledge-hero tk-jdr-hero">
        <div className="tk-jdr-hero-inner">
          <div className="tk-jdr-hero-text">
            <Eyebrow withDot>Kennis · energie en motivatie</Eyebrow>
            <h1 className="tk-heading-xl">Werk-privébalans: wat het is en hoe je het verbetert</h1>
            <p className="tk-lead">Een goede balans tussen werk en privé betekent dat je op je werk en daarbuiten genoeg ruimte en energie hebt, en na drukke periodes kunt herstellen. Het gaat minder om het aantal uren dan om herstel, invloed op je werk en wat er van je wordt verwacht.</p>
            <p className="tk-note" style={{ margin: "4px 0 0" }}>Bijgewerkt in december 2026</p>
            <div className="tk-actions"><ButtonLink href="/teamscan">Ontdek de teamscan</ButtonLink><ButtonLink href="/verkennen" variant="secondary">Plan een kennismaking</ButtonLink></div>
          </div>
          <img className="tk-jdr-hero-media" src="/blog/images/werk-en-prive.jpg" alt="Een medewerker die de werkdag afsluit en naar huis gaat." />
        </div>
      </Section>

      {/* Intro */}
      <Section>
        <div className="tk-knowledge-two-column">
          <div><Eyebrow>Het centrale inzicht</Eyebrow><h2 className="tk-heading-lg">Balans is geen weegschaal die stilstaat.</h2></div>
          <div className="tk-rich-text">
            <p>"Ik moet een betere balans vinden tussen werk en privé." Alsof er een ideale verdeling bestaat waarbij het werk precies genoeg ruimte krijgt en er daarnaast tijd overblijft voor gezin, vrienden en sport. Zo overzichtelijk is het zelden.</p>
            <p>Er zijn periodes waarin het werk veel vraagt: een deadline, een reorganisatie, een nieuwe functie. En er zijn periodes waarin thuis alle aandacht opeist, omdat een kind extra zorg nodig heeft of een ouder ziek wordt. Een gezonde verhouding vraagt geen perfect verdeelde week. Het gaat erom of er over een langere periode genoeg ruimte overblijft om te herstellen.</p>
            <p>De balans is ook niet alleen van de medewerker. Iemand gaat over zijn eigen grenzen en keuzes; de organisatie gaat over de omstandigheden waarin die grenzen te houden zijn. Deze pagina gaat over allebei.</p>
          </div>
        </div>
      </Section>

      {/* Inhoudsopgave */}
      <Section aria-label="Inhoudsopgave">
        <div className="tk-section-heading"><Eyebrow>Op deze pagina</Eyebrow><h2 className="tk-heading-lg">Inhoudsopgave</h2></div>
        <nav aria-label="Inhoudsopgave">
          <ul className="tk-tag-list" style={{ gap: 10 }}>
            {toc.map(([label, id]) => (
              <li key={id}><a href={`#${id}`} className="tk-knowledge-topic tk-knowledge-topic-link">{label}</a></li>
            ))}
          </ul>
        </nav>
      </Section>

      {/* Wat is het */}
      <Section id="wat-is-werk-prive-balans">
        <div className="tk-section-heading"><Eyebrow>Definitie</Eyebrow><h2 className="tk-heading-lg">Wat is een goede balans tussen werk en privé?</h2></div>
        <div className="tk-rich-text" style={{ maxWidth: 820 }}>
          <p><strong>Een goede werk-privébalans betekent dat er over een langere periode genoeg ruimte en energie is voor je werk én voor wat daarbuiten belangrijk is, en dat je na drukke periodes kunt herstellen.</strong></p>
          <p>Misschien is balans daarom niet eens het beste woord. Herstelvermogen zegt meer: kun je na een drukke periode weer opladen, kun je afstand nemen van je werk, heb je invloed op hoe je je tijd inzet, en is er ruimte om te zeggen wanneer het structureel te veel wordt?</p>
        </div>
        <div className="tk-jdr-two" style={{ marginTop: 22 }}>
          <Card accent="var(--tk-color-green)">
            <h3>Een goede balans is</h3>
            <ul className="tk-tag-list">{isWel.map((i) => <li key={i}>{i}</li>)}</ul>
          </Card>
          <Card accent="var(--tk-color-orange)">
            <h3>Een goede balans is niet</h3>
            <ul className="tk-tag-list">{isNiet.map((i) => <li key={i}>{i}</li>)}</ul>
          </Card>
        </div>
      </Section>

      {/* Signalen */}
      <Section id="signalen" className="tk-jdr-band">
        <div className="tk-section-heading"><Eyebrow>Herkennen</Eyebrow><h2 className="tk-heading-lg">Signalen dat de balans scheef is</h2><p className="tk-lead">Een scheve balans begint zelden met een groot moment. Het zit in kleine dingen die gewoon worden.</p></div>
        <div className="tk-grid tk-grid-3">
          {signalen.map(([titel, punten]) => (
            <Card key={titel} accent="var(--tk-color-orange)">
              <h3>{titel}</h3>
              <ul className="tk-tag-list">{punten.map((p) => <li key={p}>{p}</li>)}</ul>
            </Card>
          ))}
        </div>
      </Section>

      {/* Niet om uren */}
      <Section id="niet-om-uren">
        <div className="tk-section-heading"><Eyebrow>Uren, herstel en invloed</Eyebrow><h2 className="tk-heading-lg">Waarom het zelden alleen over uren gaat</h2></div>
        <div className="tk-rich-text" style={{ maxWidth: 820 }}>
          <p>Twee mensen kunnen allebei veertig uur werken en die week totaal anders beleven. De een sluit vrijdagmiddag tevreden af, de ander heeft de zaterdag nodig om bij te komen. Het Job Demands-Resources-model verklaart dat verschil: werk kost energie door taakeisen als werkdruk, onderbrekingen, emotioneel zware situaties en onduidelijke verwachtingen, en geeft energie door hulpbronnen als invloed, steun van collega's, waardering en werk dat ergens over gaat. <a href="/kennis/bevlogenheid-in-het-werk">Lees meer over bevlogenheid en het JD-R-model.</a></p>
          <p>Daarnaast speelt mee of je in je hoofd afstand kunt nemen van het werk. Onderzoek naar herstel, onder meer van de Duitse psycholoog Sabine Sonnentag, laat zien dat mensen beter herstellen als ze na het werk ook mentaal loskomen. Wie 's avonds berichten blijft lezen of in gedachten problemen oplost, rust minder uit, ook als hij thuis is.</p>
          <p>En vaak is de echte energielek onduidelijkheid: steeds wisselende prioriteiten, onduidelijke rollen, of verwachtingen die niemand uitspreekt. Dan voelt het werk zwaarder dan de hoeveelheid doet vermoeden. <a href="/blog/werkdruk-of-onduidelijkheid">Lees waarom werkdruk niet altijd het probleem is.</a></p>
        </div>
        <Schema />
      </Section>

      {/* Zelf */}
      <Section id="zelf" className="tk-jdr-band">
        <div className="tk-section-heading"><Eyebrow>Voor jezelf</Eyebrow><h2 className="tk-heading-lg">Je werk-privébalans verbeteren: wat je zelf kunt doen</h2><p className="tk-lead">Kleine gewoonten doen vaak meer dan grote voornemens. Kies er één of twee en kijk na een paar weken wat het verandert.</p></div>
        <div className="tk-grid tk-grid-3">{zelf.map(([titel, tekst]) => <Card key={titel} accent="var(--tk-color-teal)"><h3>{titel}</h3><p>{tekst}</p></Card>)}</div>
        <p className="tk-note">Deze gewoonten houden alleen stand als de omgeving ze niet elke dag onderuit haalt. Wie zich voorneemt om zes uur te stoppen en elke avond om kwart over zes nog drie dringende verzoeken krijgt, heeft geen probleem met discipline.</p>
      </Section>

      {/* Team */}
      <Section id="team">
        <div className="tk-section-heading"><Eyebrow>Voor team en leidinggevende</Eyebrow><h2 className="tk-heading-lg">Wat een team en leidinggevende kunnen doen</h2><p className="tk-lead">Adviezen over balans richten zich vaak op de medewerker. Een groot deel ligt bij hoe het werk is georganiseerd en wat in het team normaal is.</p></div>
        <img className="tk-wpb-foto-breed" src="/blog/images/werkdruk-team-overleg.jpg" alt="Een team aan tafel in overleg over werkdruk en afspraken." loading="lazy" />
        <div className="tk-grid tk-grid-3">{team.map(([titel, tekst]) => <Card key={titel} accent="var(--tk-color-blue)"><h3>{titel}</h3><p>{tekst}</p></Card>)}</div>
        <p className="tk-note">Hoe een team met druk en grenzen omgaat, is onderdeel van de teamcultuur: het gedrag dat mensen dagelijks zien en waarvan ze aannemen dat het gewaardeerd wordt. <a href="/kennis/teamcultuur">Lees meer over teamcultuur.</a></p>
      </Section>

      {/* Bereikbaarheid */}
      <Section id="bereikbaarheid" className="tk-jdr-band">
        <div className="tk-section-heading"><Eyebrow>Werkvorm</Eyebrow><h2 className="tk-heading-lg">Een teamafspraak over bereikbaarheid in vier stappen</h2><p className="tk-lead">Veel teams hebben een stilzwijgende norm dat iedereen altijd bereikbaar is. Een expliciete afspraak haalt die druk weg, zonder dat er iets blijft liggen.</p></div>
        <ol className="tk-wpb-lijn">
          {stappen.map(([t, d], i) => <li key={t}><div className="tk-wpb-nummer" aria-hidden="true">{i + 1}</div><strong>{t}</strong><span>{d}</span></li>)}
        </ol>
        <p className="tk-wpb-terug">↻ En daarna weer naar stap 1, als het werk verandert</p>
        <p className="tk-note">Meer over bewust kiezen wanneer je niet communiceert, lees je in het artikel <a href="/blog/altijd-bereikbaar-is-nog-geen-verbinding">altijd bereikbaar is nog geen verbinding</a>.</p>
      </Section>

      {/* Thuiswerken */}
      <Section id="thuiswerken">
        <div className="tk-section-heading"><Eyebrow>Plaats en tijd</Eyebrow><h2 className="tk-heading-lg">Thuiswerken en hybride werken</h2></div>
        <div className="tk-wpb-tekst-foto">
        <div className="tk-rich-text">
          <p>Thuiswerken geeft ruimte: geen reistijd, makkelijker te combineren met zorg of school. Tegelijk vervagen de grenzen sneller. Er is geen rit naar huis om te schakelen, de laptop staat altijd binnen handbereik en een bericht na het eten is snel beantwoord.</p>
          <p>Een vaste werkplek, een duidelijk eindmoment en afspraken in het team over bereikbaarheid helpen om het werk ook thuis af te sluiten. Voor teams is de vraag minder hoeveel dagen iemand op kantoor is, en meer welk werk waar het beste gaat. <a href="/blog/thuiswerken-of-op-kantoor">Lees meer over thuiswerken of op kantoor.</a></p>
        </div>
        <img src="/blog/images/thuisofkantoor.jpg" alt="Een houten weegschaal met een huisje aan de ene kant en een kantoorgebouw aan de andere kant." loading="lazy" />
        </div>
      </Section>

      {/* Meer dan balans */}
      <Section id="meer-dan-balans" className="tk-jdr-band">
        <div className="tk-section-heading"><Eyebrow>Grenzen</Eyebrow><h2 className="tk-heading-lg">Als het meer is dan een kwestie van balans</h2></div>
        <div className="tk-rich-text" style={{ maxWidth: 820 }}>
          <p>Soms is het niet meer op te lossen met betere afspraken. Wie langere tijd slecht slaapt, na vrije dagen niet bijkomt of merkt dat hij dingen niet meer volhoudt, heeft meer nodig dan tips. Bespreek het met je leidinggevende en neem contact op met de bedrijfsarts of je huisarts.</p>
          <p>Voor leidinggevenden geldt: één collega die het niet volhoudt, raakt het hele team. Werk wordt herverdeeld, anderen vangen het op, en het patroon dat tot de uitval leidde, blijft vaak bestaan. Werkgevers moeten volgens de Arbowet beleid voeren om werkdruk te voorkomen of te beperken. <a href="/blog/als-een-collega-uitvalt-wordt-het-hele-team-geraakt">Lees wat er gebeurt als een collega uitvalt.</a></p>
        </div>
      </Section>

      {/* Teamscan */}
      <Section id="teamscan">
        <div className="tk-section-heading"><Eyebrow>Zichtbaar maken</Eyebrow><h2 className="tk-heading-lg">Werk-privébalans en de teamscan</h2></div>
        <div className="tk-rich-text" style={{ maxWidth: 820 }}>
          <p>In de <a href="/teamscan">online teamscan</a> van Mijn Teamkompas valt dit onder het domein energie en motivatie: is de werkdruk beheersbaar, zijn er genoeg herstelmomenten, en geeft het werk voldoening? Teamleden vullen de scan zonder naam in, en de uitkomst laat ook zien of de leidinggevende de belasting anders inschat dan het team.</p>
          <p>Dat verschil is vaak het beste begin van het gesprek: niet over wie het zwaar heeft, maar over wat het team anders kan organiseren. <a href="/kennis/teamenergie">Lees meer over teamenergie.</a></p>
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq" className="tk-jdr-band">
        <div className="tk-section-heading"><Eyebrow>Veelgestelde vragen</Eyebrow><h2 className="tk-heading-lg">Veelgestelde vragen over werk-privébalans</h2></div>
        <div className="tk-grid" style={{ maxWidth: 860 }}>
          {faqs.map(([q, a]) => (
            <details key={q} className="tk-card" style={{ padding: "18px 22px" }}>
              <summary style={{ cursor: "pointer", fontWeight: 700, color: "var(--tk-color-ink)", fontSize: 17, lineHeight: 1.4 }}>{q}</summary>
              <p style={{ margin: "12px 0 0", color: "var(--tk-color-muted)", lineHeight: 1.75 }}>{a}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* Verder lezen */}
      <Section>
        <div className="tk-section-heading"><Eyebrow>Verder lezen</Eyebrow><h2 className="tk-heading-lg">Verdieping rond werk en privé</h2></div>
        <div className="tk-grid tk-grid-3">
          {related.map(([title, text, href]) => (
            <a className="tk-related-card" href={href} key={title}><h3>{title}</h3><p>{text}</p><span>Lees verder →</span></a>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section className="tk-knowledge-final-cta">
        <div className="tk-knowledge-cta-card">
          <KompasDot size={34} />
          <div>
            <Eyebrow>Van individueel naar team</Eyebrow>
            <h2 className="tk-heading-lg">Hoe staat het met energie en herstel in jouw team?</h2>
            <p>Een betere balans begint vaak bij afspraken die het team samen maakt. Met de teamscan van Mijn Teamkompas wordt zichtbaar waar energie weglekt en waar het team en de leidinggevende het verschillend zien. Zo ontstaat een concreet vertrekpunt.</p>
            <div className="tk-actions"><ButtonLink href="/teamscan">Ontdek de teamscan</ButtonLink><ButtonLink href="/verkennen" variant="secondary">Plan een kennismaking</ButtonLink></div>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
