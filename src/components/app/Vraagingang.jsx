// In je eigen woorden zeggen waar je tegenaan loopt.
//
// De lijst met zestien situaties werkt voor wie weet wat hij zoekt. Wie
// midden in iets zit, zoekt niet. Die typt "ik moet steeds achter afspraken
// aan" en wil verder. Dit scherm neemt die zin aan en brengt hem ergens heen.
//
// Drie regels die de vorm bepalen.
//
// Er wordt nooit zonder bevestiging een advies gemaakt. Ook bij een duidelijke
// treffer staat er "klopt dat?" met de andere lezingen ernaast, want het
// advies hangt af van die aanname en een gesprek over het verkeerde onderwerp
// kost meer dan een extra tik.
//
// Je kunt altijd verder. Weet de app het niet, dan volgt één vraag terug, en
// daarna een eerste stap die ook zonder diagnose werkt. Doodlopen is geen
// uitkomst.
//
// En de veiligheidsroute gaat voor. Staan er woorden in die om een mens
// vragen, dan komt er geen advieskaart. Hij is ook zonder te typen te openen,
// want wie dit nodig heeft hoort er niet eerst over te moeten schrijven.

import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ALGEMENE_EERSTE_STAP, MAX_VERDUIDELIJKINGEN, VERDUIDELIJKING, herkenVraag,
} from "../../lib/app/advies/vraagherkenning";
import { meldHerkenning } from "../../lib/app/herkenningscijfers";
import Inspreektip from "./Inspreektip";

/* ------------------------------------------------------------ veiligheid */

function Veiligheidskaart({ onSluit }) {
  return (
    <div className="tk-kaart sw-veilig" role="region" aria-label="Hulp bij een onveilige situatie">
      <h2 style={{ marginTop: 0 }}>Hier hoort een mens bij, geen advies uit een app</h2>
      <p>
        Wat je beschrijft klinkt als meer dan een verschil in samenwerken. Daar past geen
        gespreksadvies bij. Niet omdat het niet ernstig genoeg is, maar omdat een tip over hoe je
        het gesprek aangaat de last bij jou legt terwijl die daar niet hoort.
      </p>
      <h3>Wat je nu kunt doen</h3>
      <ul className="sw-stappen">
        <li>
          <strong>Praat met een vertrouwenspersoon.</strong> Die is er precies hiervoor, en een
          gesprek verplicht je tot niets. Je organisatie heeft er een; vaak staat hij op intranet
          of weet HR wie het is.
        </li>
        <li>
          <strong>Schrijf op wat er is gebeurd, met datum en tijd.</strong> Voor jezelf. Wie later
          iets wil, heeft daar meer aan dan aan een herinnering.
        </li>
        <li>
          <strong>Zoek één iemand die je vertrouwt.</strong> Een collega, je leidinggevende als dat
          kan, iemand buiten het werk. Dit alleen dragen maakt het zwaarder dan het is.
        </li>
      </ul>
      <p className="tk-fijn">
        Deze omgeving stelt niets vast en legt hier niets van vast. Wat je typte is niet bewaard en
        je teamgenoten zien er niets van.
      </p>
      <div className="tk-knoppen">
        <button type="button" className="tk-knop tk-knop-rand tk-knop-klein" onClick={onSluit}>
          Terug naar mijn vraag
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------- de ingang */

export default function Vraagingang({ voorGroep = false, onSituatie, onToonLijst }) {
  const [tekst, setTekst] = useState("");
  const [extra, setExtra] = useState("");
  const [uitkomst, setUitkomst] = useState(null);
  const [pogingen, setPogingen] = useState(0);
  const [veiligheid, setVeiligheid] = useState(false);
  const [andersGekozen, setAndersGekozen] = useState(false);

  const alles = [tekst, extra].filter(Boolean).join(". ");

  // Hoe de vraag afliep, zonder de vraag zelf. Zie herkenningscijfers.js: dit
  // is de enige manier om na de pilot te weten of de zestien onderwerpen
  // dekken wat mensen brengen, en er gaat geen woord van iemand in mee.
  const kies = (situatieId) => {
    meldHerkenning({ uitkomst: (uitkomst && uitkomst.soort) || "duidelijk", situatieId, stappen: pogingen });
    onSituatie(situatieId);
  };

  // Naar de lijst is ook een uitkomst: de adviseur bracht het niet thuis.
  // Alleen tellen als er werkelijk een vraag is gesteld.
  const naarLijst = () => {
    if (uitkomst) meldHerkenning({ uitkomst: "lijst", stappen: pogingen });
    onToonLijst();
  };

  const verwerk = (vraag, nieuwePoging) => {
    const uit = herkenVraag(vraag, { voorGroep });
    if (uit.soort === "onveilig") {
      setVeiligheid(true);
      setUitkomst(null);
      return;
    }
    setAndersGekozen(false);
    setUitkomst(uit);
    if (uit.soort === "onbekend") setPogingen(nieuwePoging);
  };

  const begin = (e) => {
    e.preventDefault();
    if (!tekst.trim()) return;
    setExtra("");
    setPogingen(0);
    verwerk(tekst, 1);
  };

  const metVerduidelijking = (e) => {
    e.preventDefault();
    if (!extra.trim()) return;
    verwerk([tekst, extra].join(". "), pogingen + 1);
  };

  /** "Ik weet het nog niet" en "Geen van deze" komen hier allebei uit. */
  const weetNietZeker = () => {
    const volgende = pogingen + 1;
    setPogingen(volgende);
    setUitkomst({ soort: "onbekend", keuzes: [] });
  };

  const opnieuwBeginnen = () => {
    setTekst("");
    setExtra("");
    setUitkomst(null);
    setPogingen(0);
    setAndersGekozen(false);
  };

  if (veiligheid) return <Veiligheidskaart onSluit={() => setVeiligheid(false)} />;

  const uitgepraat = uitkomst && uitkomst.soort === "onbekend" && pogingen >= MAX_VERDUIDELIJKINGEN;
  const vraagtDoor = uitkomst && uitkomst.soort === "onbekend" && !uitgepraat;

  /** De knoppen waarmee je een situatie kiest. Overal dezelfde vorm. */
  const Keuzes = ({ keuzes }) => (
    <div className="sw-keuzes">
      {keuzes.map((k) => (
        <button key={k.id} type="button" className="tk-optie sw-keuze" onClick={() => kies(k.id)}>
          <span className="tk-optie-tekst">
            <strong>{k.label}</strong>
            {k.uitleg && <small>{k.uitleg}</small>}
          </span>
          <span className="tk-optie-pijl" aria-hidden="true">›</span>
        </button>
      ))}
    </div>
  );

  return (
    <div className="tk-kaart sw-vraagingang">
      {!uitkomst && (
        <form onSubmit={begin}>
          <label className="tk-label" htmlFor="sw-vraag">Waar loop je tegenaan?</label>
          <p className="tk-fijn" style={{ margin: "0 0 10px" }}>
            Schrijf het op zoals je het tegen een collega zou zeggen. Eén of twee zinnen is genoeg.
          </p>
          <Inspreektip leeg={!tekst} />
          <textarea
            id="sw-vraag"
            className="tk-tekstvak"
            rows={3}
            maxLength={500}
            value={tekst}
            onChange={(e) => setTekst(e.target.value)}
            placeholder="Ik moet steeds achter afspraken aan."
          />
          <div className="tk-knoppen" style={{ marginTop: 12 }}>
            <button type="submit" className="tk-knop" disabled={!tekst.trim()}>
              Help me op weg
            </button>
            <button type="button" className="tk-knop tk-knop-rand tk-knop-klein" onClick={onToonLijst}>
              Of kies uit de lijst
            </button>
          </div>
        </form>
      )}

      {/* Eén voorstel, met de vraag of het klopt. Het advies hangt van die
          aanname af, dus die wordt niet stilzwijgend genomen. */}
      {uitkomst && uitkomst.soort === "duidelijk" && !andersGekozen && (
        <>
          <p className="tk-fijn" style={{ margin: 0 }}>Je schreef: &ldquo;{alles}&rdquo;</p>
          <h2 style={{ margin: "10px 0 4px" }}>Klopt het dat dit speelt?</h2>
          <p style={{ marginTop: 0 }}>
            <strong>{uitkomst.keuze.label}.</strong> {uitkomst.keuze.uitleg}
          </p>
          <div className="tk-knoppen">
            <button type="button" className="tk-knop" onClick={() => kies(uitkomst.situatie.id)}>
              Ja, ga verder
            </button>
            <button
              type="button"
              className="tk-knop tk-knop-rand tk-knop-klein"
              onClick={() => setAndersGekozen(true)}
            >
              Ik bedoel iets anders
            </button>
          </div>
          {uitkomst.keuzes.length > 0 && (
            <>
              <p className="tk-label" style={{ marginTop: 20 }}>Of bedoel je dit?</p>
              <Keuzes keuzes={uitkomst.keuzes} />
            </>
          )}
        </>
      )}

      {/* Meerdere verklaringen. Dan kiest de gebruiker, want de aanpak
          verschilt: wachten op iets vraagt iets anders dan hetzelfde dat
          telkens terugkomt. */}
      {uitkomst && (uitkomst.soort === "keuze" || andersGekozen) && (
        <>
          <p className="tk-fijn" style={{ margin: 0 }}>Je schreef: &ldquo;{alles}&rdquo;</p>
          <h2 style={{ margin: "10px 0 4px" }}>Wat speelt hier volgens jou?</h2>
          <p style={{ marginTop: 0 }}>
            Dit kan een paar dingen zijn, en de aanpak verschilt per geval.
          </p>
          <Keuzes keuzes={uitkomst.keuzes} />
          <div className="tk-knoppen" style={{ marginTop: 14 }}>
            <button type="button" className="tk-knop tk-knop-rand tk-knop-klein" onClick={weetNietZeker}>
              Ik weet het nog niet
            </button>
            <button type="button" className="tk-knop tk-knop-rand tk-knop-klein" onClick={naarLijst}>
              Geen van deze
            </button>
          </div>
        </>
      )}

      {/* Eén vraag terug, en niet meer dan dat. */}
      {vraagtDoor && (
        <form onSubmit={metVerduidelijking}>
          <p className="tk-fijn" style={{ margin: 0 }}>Je schreef: &ldquo;{alles}&rdquo;</p>
          <h2 style={{ margin: "10px 0 4px" }}>Help me even verder</h2>
          <p style={{ marginTop: 0 }}>{VERDUIDELIJKING.vraag}</p>
          <p className="tk-fijn" style={{ margin: "0 0 10px" }}>{VERDUIDELIJKING.uitleg}</p>
          <textarea
            className="tk-tekstvak"
            rows={3}
            maxLength={500}
            value={extra}
            onChange={(e) => setExtra(e.target.value)}
            placeholder={VERDUIDELIJKING.placeholder}
            aria-label="Eén moment waarop dit speelde"
          />
          <div className="tk-knoppen" style={{ marginTop: 12 }}>
            <button type="submit" className="tk-knop" disabled={!extra.trim()}>
              Verder
            </button>
            <button type="button" className="tk-knop tk-knop-rand tk-knop-klein" onClick={naarLijst}>
              Kies liever uit de lijst
            </button>
          </div>
        </form>
      )}

      {/* Uitgevraagd. Dan geen gok, maar iets dat altijd werkt. */}
      {uitgepraat && (
        <>
          <p className="tk-fijn" style={{ margin: 0 }}>Je schreef: &ldquo;{alles}&rdquo;</p>
          <h2 style={{ margin: "10px 0 4px" }}>{ALGEMENE_EERSTE_STAP.titel}</h2>
          <p style={{ marginTop: 0 }}>
            Ik krijg je vraag niet goed thuisgebracht bij een van de onderwerpen die ik ken. Dit
            werkt bij vrijwel elke samenwerkingsvraag, ook zonder dat we precies weten wat er speelt.
          </p>
          <ol className="sw-stappen">
            {ALGEMENE_EERSTE_STAP.stappen.map((s) => <li key={s}>{s}</li>)}
          </ol>
          <p className="tk-fijn">{ALGEMENE_EERSTE_STAP.waarom}</p>
          <div className="tk-knoppen">
            <button type="button" className="tk-knop tk-knop-rand tk-knop-klein" onClick={naarLijst}>
              Kies uit de lijst
            </button>
            <a
              className="tk-knop tk-knop-rand tk-knop-klein"
              href="/kennisbank"
              target="_blank"
              rel="noreferrer"
            >
              Zoek in de kenniswijzer
            </a>
          </div>
        </>
      )}

      {uitkomst && (
        <button type="button" className="tk-tekstknop" style={{ marginTop: 16 }} onClick={opnieuwBeginnen}>
          Een andere vraag stellen
        </button>
      )}

      {/* Zichtbaar zonder erover te hoeven typen. */}
      <p className="tk-fijn sw-veiliglink">
        Gaat het over pesten, intimidatie of een onveilige situatie?{" "}
        <button type="button" className="tk-tekstknop" onClick={() => setVeiligheid(true)}>
          Dan hoort hier iets anders te staan
        </button>
      </p>

      <p className="tk-fijn" style={{ marginBottom: 0 }}>
        Wat je hier typt blijft op dit scherm. Het wordt niet bewaard en niemand in je team ziet
        het. <Link to="/app/gegevens">Wat we wel bewaren</Link>
      </p>
    </div>
  );
}
