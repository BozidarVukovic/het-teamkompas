// Het eerste scherm na inloggen: je naam, en daarna een team.
//
// Een gebruiker hoort altijd bij minstens één team. Je kunt met een teamcode
// meedoen aan een bestaand team, of zelf een organisatie met een eerste team
// aanmaken. De structuur is vanaf het begin meervoudig: meerdere organisaties,
// meerdere teams, en iemand kan bij meer dan één team horen.

import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useApp } from "../../lib/app/AppContext";
import useActie from "../../components/app/useActie";
import Melding from "../../components/app/Melding";
import LeiderschapIngang from "../../components/app/leiderschap/Ingang";

export default function Welkom() {
  const { naam, zetNaam, maakTeam, doeMee, gebruiker, logUit, uitnodigingscode, vergeetUitnodiging, lidmaatschappen, magTeams } =
    useApp();

  // Ditzelfde scherm doet twee dingen: het is de laatste stap van het aanmelden
  // én de plek om later bij een extra team aan te sluiten. Wie al ergens bij
  // hoort, hoort geen "stap 2 van 2" te zien — die is allang klaar.
  const heeftAlEenTeam = (lidmaatschappen || []).length > 0;
  const navigeer = useNavigate();

  // Wie hier komt om een team aan te maken, hoeft dat niet nog eens te kiezen.
  // Dat is vooral de facilitator: die zet regelmatig een nieuw team op, en
  // kwam daar tot nu toe alleen via een link die "aansluiten" heette.
  const [zoek] = useSearchParams();
  // Alleen zinvol voor wie ook werkelijk een team mag beginnen. Anders zou het
  // adres /app/welkom?nieuw=1 een scherm opleveren dat iets belooft wat de
  // regels daarna weigeren.
  const wilNieuw = zoek.get("nieuw") === "1" && magTeams;

  const [mijnNaam, setMijnNaam] = useState(naam || "");
  const [keuze, setKeuze] = useState(uitnodigingscode ? "code" : wilNieuw ? "nieuw" : null);
  const [code, setCode] = useState(uitnodigingscode || "");
  const [organisatieNaam, setOrganisatieNaam] = useState("");
  const [teamNaam, setTeamNaam] = useState("");
  const [begeleid, setBegeleid] = useState(false);
  const { bezig, melding, setMelding, voerUit, wisMelding } = useActie();

  const naamKlaar = mijnNaam.trim().length >= 2;

  const bewaarNaam = async (e) => {
    e.preventDefault();
    await voerUit("je naam bewaren", () => zetNaam(mijnNaam.trim()));
  };

  const meedoen = async (e) => {
    e.preventDefault();
    await voerUit("meedoen met dit team", async () => {
      const uitkomst = await doeMee({ code: code.trim().toUpperCase(), mijnNaam: mijnNaam.trim() });
      if (!uitkomst) {
        // Een onbekende code is geen storing maar een tikfout, en verdient een
        // eigen zin in plaats van "probeer het zo nog eens".
        setMelding({
          soort: "fout",
          tekst: "Deze teamcode kennen we niet. Controleer of hij precies zo is overgenomen.",
        });
        return;
      }
      vergeetUitnodiging();
      navigeer("/app", { replace: true });
    });
  };

  const aanmaken = async (e) => {
    e.preventDefault();
    await voerUit("het team aanmaken", async () => {
      await maakTeam({
        organisatieNaam: organisatieNaam.trim(),
        teamNaam: teamNaam.trim(),
        mijnNaam: mijnNaam.trim(),
        begeleid,
      });
      navigeer("/app", { replace: true });
    });
  };

  if (!naam) {
    return (
      <div className="tk-inhoud tk-smal" style={{ paddingTop: 56 }}>
        <div className="tk-stap">Stap 1 van 2</div>
        <h1 className="tk-kop">Welkom</h1>
        <Melding melding={melding} onSluiten={wisMelding} />
        <p className="tk-onderkop">
          Je bent ingelogd als {gebruiker && gebruiker.email}. Hoe mogen je teamgenoten je noemen?
        </p>
        <form className="tk-kaart" onSubmit={bewaarNaam}>
          <label className="tk-label" htmlFor="tk-naam">Je naam</label>
          <input
            id="tk-naam"
            className="tk-invoer"
            value={mijnNaam}
            onChange={(e) => setMijnNaam(e.target.value)}
            placeholder="Voornaam"
            required
          />
          <p className="tk-fijn" style={{ marginTop: 10 }}>
            Alleen je naam is zichtbaar voor je teamgenoten. Alles wat je verder invult, blijft
            privé tot jij zelf besluit het te delen.
          </p>
          <div className="tk-knoppen" style={{ marginTop: 14 }}>
            <button className="tk-knop" type="submit" disabled={!naamKlaar || bezig}>
              Verder
            </button>
            <button type="button" className="tk-knop tk-knop-rand tk-knop-klein" onClick={logUit}>
              Uitloggen
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="tk-inhoud tk-smal" style={{ paddingTop: 56 }}>
      <div className="tk-stap">{heeftAlEenTeam ? "Nog een team" : "Stap 2 van 2"}</div>
      <h1 className="tk-kop">
        {!heeftAlEenTeam
          ? "Bij welk team hoor je?"
          : wilNieuw
            ? "Een nieuw team aanmaken"
            : "Bij een ander team aansluiten"}
      </h1>
      <p className="tk-onderkop">
        {!heeftAlEenTeam
          ? "Teams staan technisch los van elkaar. Wat je met het ene team deelt, is voor een ander team niet zichtbaar."
          : wilNieuw
            ? "Je wordt beheerder van dit team en krijgt een code om anderen uit te nodigen. Begeleid je het team? Je kunt de profielen alvast klaarzetten en de beheerdersrol later overdragen aan de teamleider."
            : "Je hoort al bij een team. Hier sluit je aan bij nóg een team, bijvoorbeeld bij een andere klant of afdeling. Wil je juist iemand uitnodigen voor je huidige team? Dat doe je bij Mijn team."}
      </p>

      {!heeftAlEenTeam && <LeiderschapIngang />}

      {heeftAlEenTeam && (
        <div className="tk-knoppen" style={{ marginBottom: 20 }}>
          <Link className="tk-knop tk-knop-rand tk-knop-klein" to="/app/team">
            Terug naar mijn team
          </Link>
          <Link className="tk-knop tk-knop-rand tk-knop-klein" to="/app">
            Naar start
          </Link>
        </div>
      )}

      <Melding melding={melding} onSluiten={wisMelding} />

      {uitnodigingscode && (
        <div className="tk-melding tk-melding-goed">
          Je bent uitgenodigd voor een team. De code staat al ingevuld; je hoeft alleen op Meedoen te
          klikken.
        </div>
      )}

      {/* Een nieuw team beginnen is voor wie teams begeleidt. Voor de rest is
          er één weg naar binnen: de code uit de uitnodiging. Die keuze staat er
          dan ook niet, want een knop die daarna wordt geweigerd is erger dan
          geen knop. */}
      <div className="tk-keuzes" style={{ marginBottom: 18 }}>
        <button
          type="button"
          className={`tk-keuze${keuze === "code" ? " gekozen" : ""}`}
          onClick={() => setKeuze("code")}
        >
          <span>
            Ik heb een teamcode
            <small>Iemand uit je team heeft je een code van acht tekens gestuurd.</small>
          </span>
        </button>
        {magTeams && (
          <button
            type="button"
            className={`tk-keuze${keuze === "nieuw" ? " gekozen" : ""}`}
            onClick={() => setKeuze("nieuw")}
          >
            <span>
              Ik maak een nieuw team aan
              <small>Je wordt beheerder en krijgt een code om anderen uit te nodigen.</small>
            </span>
          </button>
        )}
      </div>

      {!magTeams && !heeftAlEenTeam && (
        <p className="tk-fijn" style={{ marginTop: -6, marginBottom: 18 }}>
          Mijn Teamkompas werkt op uitnodiging. Heb je geen code? Vraag hem bij degene die het
          team beheert.
        </p>
      )}

      {keuze === "code" && (
        <form className="tk-kaart" onSubmit={meedoen}>
          <label className="tk-label" htmlFor="tk-code">Teamcode</label>
          <input
            id="tk-code"
            className="tk-invoer"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="ABCD-1234"
            autoCapitalize="characters"
            required
          />
          <div className="tk-knoppen" style={{ marginTop: 14 }}>
            <button className="tk-knop" type="submit" disabled={bezig || code.trim().length < 4}>
              {bezig ? "Bezig..." : "Meedoen"}
            </button>
          </div>
        </form>
      )}

      {keuze === "nieuw" && magTeams && (
        <form className="tk-kaart" onSubmit={aanmaken}>
          <label className="tk-label" htmlFor="tk-org">Organisatie</label>
          <input
            id="tk-org"
            className="tk-invoer"
            value={organisatieNaam}
            onChange={(e) => setOrganisatieNaam(e.target.value)}
            placeholder="Naam van je organisatie"
            required
          />
          <label className="tk-label" htmlFor="tk-team" style={{ marginTop: 14 }}>Team</label>
          <input
            id="tk-team"
            className="tk-invoer"
            value={teamNaam}
            onChange={(e) => setTeamNaam(e.target.value)}
            placeholder="Naam van je team"
            required
          />

          {/* Voor wie een team van een klant opzet. Zonder deze keuze komt de
              begeleider zelf tussen de mensen van die klant te staan, en vraagt
              de app hem zijn profiel met ze te delen. */}
          <label className="tk-keuzevakje" style={{ marginTop: 16 }}>
            <input
              type="checkbox"
              checked={begeleid}
              onChange={(e) => setBegeleid(e.target.checked)}
            />
            <span>
              Ik begeleid dit team en doe er zelf niet aan mee
              <small>
                Je beheert het team — uitnodigen, profielen toevoegen — maar je staat niet tussen
                de teamgenoten en deelt hier zelf niets. Je kunt dit later omzetten.
              </small>
            </span>
          </label>
          <div className="tk-knoppen" style={{ marginTop: 14 }}>
            <button
              className="tk-knop"
              type="submit"
              disabled={bezig || !organisatieNaam.trim() || !teamNaam.trim()}
            >
              {bezig ? "Bezig..." : "Team aanmaken"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
