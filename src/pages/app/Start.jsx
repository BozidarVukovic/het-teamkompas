// Het startscherm.
//
// Hier stond een rij bollen met de voornamen van je collega's: één tik en je
// was bij het advies. Dat werkte, maar het was de enige route die zichtbaar
// was. De app heeft er twee -- beginnen bij een collega, of beginnen bij een
// taak -- en de tweede stond nergens op dit scherm. Wie met een vraag in zijn
// hoofd binnenkwam, zag alleen gezichten.
//
// Nu staan de twee vragen vooraan, in hun eigen woorden, elk met de knop die
// erbij hoort. De bollenlijst is weg: die bracht je naar hetzelfde scherm als
// de eerste knop, en twee ingangen naar dezelfde plek maken een scherm niet
// sneller maar voller. Wie een specifieke collega zoekt, vindt die een scherm
// verder -- en daar staan ze met een regel erbij in plaats van alleen een naam.
//
// Zolang je profiel niet af is, staat de ene stap die dan logisch is direct
// onder de twee routes. Welke dat is bepaalt volgendeStap.js, dezelfde logica
// die onderaan de andere pagina's meeloopt.

import { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../../lib/app/AppContext";
import VolgendeStap from "../../components/app/VolgendeStap";
import Pulsmelding from "../../components/app/Pulsmelding";
import Voortgang from "../../components/app/Voortgang";
import { bepaalVolgendeStap } from "../../lib/app/volgendeStap";
import { bepaalVoortgang } from "../../lib/app/voortgang";
import { collegasVan } from "../../lib/app/collegas";
import { uitgelichteAfspraak } from "../../lib/app/afspraken";
import { voornaam } from "../../lib/app/naam";
import TeamomgevingLink from "../../components/app/TeamomgevingLink";
import Faceidaanbod from "../../components/app/Faceidaanbod";
import { isAan } from "../../lib/app/onderdelen";

const DAGEN = ["zondag", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag"];
const MAANDEN = [
  "januari", "februari", "maart", "april", "mei", "juni",
  "juli", "augustus", "september", "oktober", "november", "december",
];

/**
 * De dag van vandaag, uitgeschreven.
 *
 * Niet om de datum te melden -- die staat in de balk van je telefoon -- maar
 * omdat een scherm dat met de dag meebeweegt laat zien dat het leeft. Het is
 * de kleinste vorm daarvan en de enige die vandaag al kan: wat er sinds je
 * laatste bezoek veranderde, houden we nog niet bij.
 */
function vandaagInWoorden(nu = new Date()) {
  return `${DAGEN[nu.getDay()]} ${nu.getDate()} ${MAANDEN[nu.getMonth()]}`;
}

/* De iconen staan hier en niet in een eigen bestand: het zijn er drie, ze
   worden nergens anders gebruikt, en ze horen bij de route waar ze voor
   staan. */
function IkoonCollega() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M16 19.5v-1.6a3.6 3.6 0 0 0-3.6-3.6H6.6A3.6 3.6 0 0 0 3 17.9v1.6" />
      <circle cx="9.5" cy="7.4" r="3.3" />
      <path d="M21 19.5v-1.6a3.6 3.6 0 0 0-2.7-3.5" />
      <path d="M15.7 4.3a3.3 3.3 0 0 1 0 6.2" />
    </svg>
  );
}

function IkoonVraag() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9.2" />
      <path d="M9.1 9a3 3 0 1 1 3.9 2.9c-.8.3-1.3 1-1.3 1.9v.7" />
      <circle cx="11.7" cy="17.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * Eén van de dagelijkse vragen.
 *
 * De vraag staat er in de eerste persoon ("ik wil...") omdat je hem zo ook in
 * je hoofd stelt.
 *
 * De hele kaart is de knop. Eerst stond er een knop ín de kaart, en die was
 * als enige aanklikbaar: kop, uitleg, knop, samen een kwart scherm per route.
 * Daardoor pasten er twee op een telefoon en viel de rest onder de vouw. Nu
 * passen dezelfde routes drie keer in die ruimte, met de teamomgeving erbij.
 *
 * De kleur komt uit het kompas en verschilt per route, zodat je ze op kleur
 * herkent voordat je de kop hebt gelezen.
 */
function Route({ titel, uitleg, naar, uit, kleur, ikoon }) {
  if (uit) return null;
  return (
    <Link className="tk-kaart tk-route" to={naar} style={{ "--tk-route-kleur": kleur }}>
      <span className="tk-route-ikoon">{ikoon}</span>
      <span className="tk-route-tekst">
        <strong className="tk-route-kop">{titel}</strong>
        <small className="tk-route-uitleg">{uitleg}</small>
      </span>
      <span className="tk-optie-pijl" aria-hidden="true">›</span>
    </Link>
  );
}

/**
 * Waar het team staat, in drie getallen.
 *
 * Niet om te sturen op cijfers, maar omdat een scherm dat alleen keuzes toont
 * elke dag hetzelfde is. Deze drie veranderen mee met wat het team doet, en
 * dat is precies wat er te halen valt bij een volgend bezoek.
 */
function Tegels({ mensen, voortgang, delers, ikBegeleid }) {
  return (
    <div className="tk-tegels">
      <div className="tk-tegel">
        <b>{mensen}</b>
        <span>in je team</span>
      </div>
      {!ikBegeleid && (
        <div className={`tk-tegel${voortgang.compleet ? "" : " wacht"}`}>
          <b>{voortgang.gedeeld}/{voortgang.van}</b>
          <span>door jou gedeeld</span>
        </div>
      )}
      <div className="tk-tegel">
        <b>{delers}</b>
        <span>{delers === 1 ? "deelt met jou" : "delen met jou"}</span>
      </div>
    </div>
  );
}

export default function Start() {
  const {
    gebruiker, naam, actiefTeam, kenmerken, handleiding, teamOverzicht, ikBegeleid,
    uitnodigingscode, vergeetUitnodiging, onderdeelInstellingen,
  } = useApp();

  const eigenUid = gebruiker && gebruiker.uid;

  const stap = bepaalVolgendeStap({
    kenmerken,
    actiefTeam,
    leden: teamOverzicht.leden,
    gedeeldPerUid: teamOverzicht.gedeeld,
    eigenUid,
    teamcode: teamOverzicht.team && teamOverzicht.team.code,
    extraProfielen: (teamOverzicht.profielleden || []).length,
    ikBegeleid,
  });

  const voortgang = bepaalVoortgang({ kenmerken, actiefTeam, handleiding, ikBegeleid });

  const collegas = collegasVan({
    leden: teamOverzicht.leden,
    gedeeld: teamOverzicht.gedeeld,
    profielleden: teamOverzicht.profielleden,
    eigenUid,
  });

  // Jezelf meetellen klopt alleen als je meedoet. Begeleid je dit team, dan
  // ben je de tiende persoon niet — je staat er buiten.
  const mensen = collegas.length + (ikBegeleid ? 0 : 1);

  // Hoeveel teamgenoten iets met dit team delen. Dit is het getal dat beweegt
  // als het team zich vult, en daarmee de reden dat er bij een volgend bezoek
  // meer te halen valt dan bij dit bezoek.
  const delers = collegas.filter((c) => (c.kenmerken || []).length > 0).length;

  // Zonder collega's leiden de twee routes allebei naar een leeg scherm. Dan
  // is er precies één ding te doen, en dat zegt VolgendeStap al.
  const alleen = collegas.length === 0;

  // Stap één is "begin bij jezelf": er staat nog geen enkel punt. Pas dan gaat
  // de uitnodiging voor de routes staan; bij stap twee en drie ben je al
  // begonnen en is het scherm van jou.
  const eersteStap = !voortgang.compleet && !teamOverzicht.laden && stap.nummer === 1;
  const [pulsOpen, setPulsOpen] = useState(false);

  // Afspraken verdwijnen niet doordat mensen het oneens zijn, maar doordat
  // niemand ze meer ziet. Er staat er daarom elke dag één op de plek waar
  // iedereen binnenkomt — welke het is hangt aan de datum, zodat ze langs
  // iedereen rouleren in plaats van bij elke verversing te verspringen.
  const afspraken = teamOverzicht.afspraken || [];
  const afspraakVandaag = uitgelichteAfspraak(afspraken);

  return (
    <div className="tk-inhoud">
      <div className="tk-startkop">
        <p className="tk-startdag">{vandaagInWoorden()}</p>
        <h1 className="tk-kop" style={{ marginTop: 0 }}>Hallo {voornaam(naam, "daar")}</h1>
        {!alleen && (
          <Tegels
            mensen={mensen}
            voortgang={voortgang}
            delers={delers}
            ikBegeleid={ikBegeleid}
          />
        )}
      </div>

      {/* Face ID lukt niet op elke telefoon: zie het onderdeel "toestelhulp"
          in onderdelen.js. Staat dat uit, dan biedt het startscherm het ook
          niet aan. */}
      {isAan(onderdeelInstellingen, "toestelhulp") && <Faceidaanbod nadruk={voortgang.compleet} />}

      {uitnodigingscode && (
        <div className="tk-kaart tk-kaart-klaar">
          <h2>Je hebt een uitnodiging</h2>
          <p>
            Er staat een uitnodiging voor je klaar met de code{" "}
            <strong style={{ color: "var(--tk-teal)" }}>{uitnodigingscode}</strong>. Je kunt bij meer
            dan één team horen; teams zien niets van elkaar.
          </p>
          <div className="tk-knoppen">
            <Link className="tk-knop tk-knop-klein" to="/app/welkom?extra=1">
              Meedoen met dit team
            </Link>
            <button type="button" className="tk-knop tk-knop-rand tk-knop-klein" onClick={vergeetUitnodiging}>
              Negeren
            </button>
          </div>
        </div>
      )}

      {/* Heb je nog niets ingevuld, dan staat de uitnodiging om te beginnen
          bóven de routes. Anders zie je eerst drie keuzes ("kies wat je nu
          nodig hebt") en daaronder dat de app nog niets over je weet -- twee
          dingen die elkaar tegenspreken, en de routes leveren zonder profiel
          nog weinig op. Ben je al bezig, dan staan de routes voorop en zakt de
          volgende stap naar zijn gewone plek eronder. */}
      {/* Een open pulsmeting heeft een moment: hij gaat dicht. Je profiel kun
          je altijd nog afmaken, dus zolang er een ronde openstaat die jij nog
          niet hebt ingevuld, is dat de bovenste vraag -- en staat er maar één
          volle knop boven de routes. */}
      <Pulsmelding onStaat={setPulsOpen} />

      {eersteStap && !pulsOpen && <VolgendeStap variant="groot" />}

      {!alleen && (
        <section className="tk-groep">
          <h2 className="tk-groep-kop">Waarmee wil je verder?</h2>
          <p className="tk-fijn" style={{ margin: "0 0 14px" }}>Kies wat je nu nodig hebt.</p>
          <div className="tk-routes">
            <Route
              titel="Samenwerken met een collega"
              uitleg="Bereid een gesprek voor of ontdek wat jullie samenwerking helpt."
              naar="/app/samenwerken"
              kleur="var(--tk-teal)"
              ikoon={<IkoonCollega />}
            />
            <Route
              titel="Hulp bij een taak"
              uitleg="Beschrijf je vraag en verken wie kan meedenken."
              naar="/app/hulp"
              kleur="var(--tk-insights-blauw)"
              ikoon={<IkoonVraag />}
            />
            {/* De derde plek waar je heen kunt, in dezelfde vorm. Hij stond
                hieronder als losse kaart van een andere soort, terwijl het
                voor wie hier binnenkomt gewoon een derde keuze is. */}
            <TeamomgevingLink />
          </div>
        </section>
      )}

      {/* Is je profiel nog niet af, dan is er precies één ding dat logisch is om
          nu te doen. Dat staat direct onder de twee routes — en bij een leeg
          team bovenaan, want dan zijn die routes er nog niet. */}
      {!voortgang.compleet && (
        <>
          {(!eersteStap || pulsOpen) && <VolgendeStap variant="groot" />}
          {/* De voortgangsbalk gaat over jouw profiel in dit team. Begeleid je
              het, dan hoort je profiel er niet bij en zegt een percentage hier
              niets. */}
          {!ikBegeleid && !teamOverzicht.laden && stap.nummer > 1 && (
            <Voortgang variant="klein" toonOnderdelen={false} />
          )}
        </>
      )}


      {/* Zonder collega's is het routeblok er niet, en dan zou de omgeving
          mee verdwijnen terwijl die er wel is. */}
      {alleen && <TeamomgevingLink />}

      {afspraakVandaag && (
        <section className="tk-groep">
          <h2 className="tk-groep-kop">Onze afspraak</h2>
          <Link to="/app/team" className="tk-optie" style={{ alignItems: "flex-start" }}>
            <span className="tk-optie-tekst">
              <strong style={{ fontSize: "var(--tk-t-lead)", lineHeight: 1.55 }}>{afspraakVandaag.tekst}</strong>
              <small>
                {afspraken.length === 1
                  ? "Jullie enige afspraak."
                  : `Een van jullie ${afspraken.length} afspraken.`}
              </small>
            </span>
            <span className="tk-optie-pijl" aria-hidden="true">›</span>
          </Link>
        </section>
      )}

      <section className="tk-groep">
        <h2 className="tk-groep-kop">Meer</h2>
        <div className="tk-groep-lijst">
          <Link to="/app/team" className="tk-optie">
            <span className="tk-optie-tekst">
              <strong>Mijn team</strong>
              <small>{actiefTeam ? actiefTeam.teamNaam || "Je team" : "Je hebt nog geen team"}</small>
            </span>
            <span className="tk-optie-stand">
              {mensen} {mensen === 1 ? "persoon" : "mensen"}
            </span>
            <span className="tk-optie-pijl" aria-hidden="true">›</span>
          </Link>

          {/* Bij een team dat je begeleidt hoort deze regel niet. Hij gaat
              over wat je met dít team deelt, en dat doe je niet — dan is "0 van
              12" geen stand maar een vraag die niet gesteld hoort te worden.
              Je profiel blijft bereikbaar via Ik. */}
          {!ikBegeleid && (
            <Link to="/app/ik" className="tk-optie">
              <span className="tk-optie-tekst">
                <strong>Mijn profiel</strong>
                <small>Wat jij over jezelf deelt met je team.</small>
              </span>
              <span className={`tk-optie-stand${voortgang.compleet ? " klaar" : ""}`}>
                {voortgang.compleet && <span aria-hidden="true">✓ </span>}
                {voortgang.gedeeld} van {voortgang.van}
              </span>
              <span className="tk-optie-pijl" aria-hidden="true">›</span>
            </Link>
          )}
        </div>
      </section>

      <p className="tk-fijn tk-voetnoot">
        Adviezen komen uit vaste regels en vooraf geschreven teksten, niet uit een taalmodel. Ze zijn
        bedoeld als startpunt voor een gesprek, niet als oordeel over iemand.
      </p>
    </div>
  );
}
