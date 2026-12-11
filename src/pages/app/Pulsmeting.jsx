// De pulsmeting op zichzelf: alleen de vragen.
//
// De teamcheck woonde in de teamomgeving, als onderdeel tussen de andere
// onderdelen. Dat klopt voor wie erover leest -- het hoort bij de werkaanpak,
// en de afspraken staan ernaast. Het klopt niet voor wie hem komt invullen.
// Die kreeg de hele omgeving te zien, moest langs een kop, een rondekiezer met
// drie meetmomenten, en voor een begeleider ook nog een beheerblok, voordat
// vraag 1 in beeld kwam.
//
// Hier staat niets anders. De ronde die openstaat is gekozen, de drie
// meetmomenten zijn weg, het beheer is weg, en het enige wat er te doen valt
// is antwoorden. Beheer, uitkomsten en de tekst eromheen blijven in de
// teamomgeving staan, waar ze horen.
//
// Eén route voor iedereen: of je nu invult of begeleidt, dit scherm is om in
// te vullen.

import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../../lib/app/AppContext";
import { RONDE_IDS, leesRonde, vragensetOf } from "../../lib/app/teamcheck";
import { haalRondes } from "../../lib/app/teamcheckOpslag";
import { leesVragen, leesOpenVraag, zichtbareOnderdelen } from "../../lib/app/teamomgeving";
import { haalOmgeving } from "../../lib/app/teamomgevingOpslag";
import Teamcheck from "../../components/app/Teamcheck";

/**
 * De ronde die nu openstaat.
 *
 * Staan er twee open, dan telt de laatste: die is het meetmoment waar het team
 * nu in zit. Staat er niets open, dan valt er hier niets in te vullen en zegt
 * het scherm dat.
 */
export function openRonde(rondes, ids = RONDE_IDS) {
  if (!rondes) return "";
  for (let i = ids.length - 1; i >= 0; i -= 1) {
    const stand = rondes[ids[i]];
    if (stand && stand.status === "open") return ids[i];
  }
  return "";
}

export default function Pulsmeting() {
  const { gebruiker, naam, actiefTeam, teamOverzicht } = useApp();
  const navigeer = useNavigate();

  const [ronde, setRonde] = useState("");
  const [vragenset, setVragenset] = useState(null);
  const [laden, setLaden] = useState(true);
  const [fout, setFout] = useState("");

  const team = useMemo(
    () => (actiefTeam ? { orgId: actiefTeam.orgId, teamId: actiefTeam.teamId } : null),
    [actiefTeam]
  );

  // Twee dingen tegelijk: welke ronde openstaat, en welke vragen dit team
  // heeft. Die vragen staan in de brontekst van het onderdeel in de
  // teamomgeving; zonder dat bestand krijgt iedereen de vijf uit de code.
  const laad = useCallback(async () => {
    if (!team) return;
    setLaden(true);
    setFout("");
    try {
      const standen = await haalRondes(team, RONDE_IDS);
      setRonde(openRonde(standen));

      const omgeving = await haalOmgeving(team, gebruiker && gebruiker.uid);
      const deel = omgeving
        ? zichtbareOnderdelen(omgeving.inhoud, false).find((d) => d.id === "teamcheck")
        : null;
      setVragenset(deel
        ? { stellingen: leesVragen(deel.tekst), openVraag: leesOpenVraag(deel.tekst) }
        : null);
    } catch {
      setFout("De pulsmeting kon niet worden geladen. Controleer je verbinding en probeer het opnieuw.");
    } finally {
      setLaden(false);
    }
  }, [team, gebruiker]);

  useEffect(() => { laad(); }, [laad]);

  if (!actiefTeam) {
    return (
      <div className="tk-inhoud tk-smal">
        <h1 className="tk-kop">Pulsmeting</h1>
        <p className="tk-onderkop">Je werkt nog niet in een team, dus er staat geen pulsmeting klaar.</p>
        <Link className="tk-knop tk-knop-rand tk-knop-klein" to="/app">Terug naar start</Link>
      </div>
    );
  }

  if (laden) return <div className="tk-inhoud tk-smal"><p role="status">Pulsmeting laden…</p></div>;

  if (fout) {
    return (
      <div className="tk-inhoud tk-smal" role="alert">
        <h1 className="tk-kop">Pulsmeting</h1>
        <p className="tk-onderkop">{fout}</p>
        <button className="tk-knop" type="button" onClick={laad}>Opnieuw proberen</button>
      </div>
    );
  }

  if (!ronde) {
    return (
      <div className="tk-inhoud tk-smal">
        <h1 className="tk-kop">Pulsmeting</h1>
        <p className="tk-onderkop">
          Er staat nu geen pulsmeting open. De begeleiders zetten er een open rond de dertig, zestig
          en negentig dagen; je krijgt het te zien op je startscherm.
        </p>
        <div className="tk-knoppen">
          <Link className="tk-knop" to="/app">Terug naar start</Link>
          <Link className="tk-knop tk-knop-rand tk-knop-klein" to="/app/teamomgeving/teamcheck">
            Waar deze vragen vandaan komen
          </Link>
        </div>
      </div>
    );
  }

  const info = leesRonde(ronde);
  const set = vragensetOf(vragenset);
  const aantal = set.stellingen.length + (set.openVraag ? 1 : 0);

  return (
    <div className="tk-inhoud tk-smal">
      {/* Welk meetmoment, hoeveel vragen, hoe lang -- in één regel die je in
          één oogopslag leest. Dat is alles wat je hoeft te weten voordat je
          begint; dat je later nog kunt bijstellen staat op het scherm waar je
          klaar bent, want daar komt die vraag pas op. */}
      <h1 className="tk-kop">Pulsmeting</h1>
      <p className="tk-onderkop">
        {info ? `Na ${info.dagen} dagen · ` : ""}
        {aantal} {aantal === 1 ? "vraag" : "vragen"} · 3 minuten
      </p>

      <Teamcheck
        team={team}
        uid={gebruiker && gebruiker.uid}
        naam={naam}
        magBeheer={false}
        aantalLeden={(teamOverzicht && teamOverzicht.leden ? teamOverzicht.leden.length : 0)}
        vragenset={vragenset}
        vasteRonde={ronde}
        naAfloop={() => navigeer("/app")}
      />
    </div>
  );
}
