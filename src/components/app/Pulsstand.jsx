// Waar het team staat met de pulsmeting die loopt.
//
// Boven de teamomgeving staat "onze volgende stap", afgeleid uit de tijdlijn
// die in het pakket is geschreven. Die tijdlijn is een planning: hij zei
// "Eerste pulsmeting · Begin december · Gepland" terwijl de ronde allang
// openstond, en bood aan een terugblik voor te bereiden voor een moment dat
// bezig was. Een planning die niet wordt bijgewerkt gaat liegen.
//
// Wat hier staat komt niet uit een tekst maar uit de database: staat er een
// ronde open, dan loopt de pulsmeting, punt. Dat verslaat de tijdlijn, en de
// tijdlijn komt vanzelf terug zodra de ronde dicht is.
//
// Wat je te zien krijgt hangt af van wie je bent, en dat is geen beperking
// maar een keuze. Jij ziet of jij hebt ingevuld -- dat is de enige voortgang
// waar je zelf iets aan kunt doen. De twee begeleiders zien hoeveel mensen
// het hebben gedaan, want zij moeten weten of er al een teambeeld in zit.
// Zouden alle negen dat zien, dan weet de laatste dat iedereen op hem wacht,
// en dat is precies de druk die eerlijke antwoorden in de weg zit.

import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { RONDES, RONDE_IDS, isCompleet, vragensetOf } from "../../lib/app/teamcheck";
import { openRonde, standInWoorden } from "../../lib/app/pulsstand";
import { haalAlleAntwoorden, haalEigenAntwoord, haalRondes } from "../../lib/app/teamcheckOpslag";

export default function Pulsstand({ team, uid, magBeheer, aantalLeden = 0, vragenset, onStaat = null }) {
  const [ronde, setRonde] = useState("");
  const [eigen, setEigen] = useState(null);
  const [aantal, setAantal] = useState(null);
  const [klaar, setKlaar] = useState(false);

  const laad = useCallback(async () => {
    if (!team || !uid) return;
    try {
      const standen = await haalRondes(team, RONDE_IDS);
      const open = openRonde(standen);
      setRonde(open);
      if (!open) { setKlaar(true); return; }

      setEigen(await haalEigenAntwoord(team, open, uid));

      // Alleen de begeleiders mogen de antwoorden opsommen; voor een gewoon
      // teamlid weigeren de databaseregels dit, en dat is goed.
      if (magBeheer) {
        const alles = await haalAlleAntwoorden(team, open);
        const set = vragensetOf(vragenset);
        setAantal(alles.filter((a) => isCompleet(a, set)).length);
      }
    } catch {
      // Stil. Dit is een stand en geen functie: een foutmelding bovenaan de
      // teamomgeving is erger dan een blok dat even wegblijft, en de
      // pulsmeting zelf zegt het alsnog.
      setRonde("");
    } finally {
      setKlaar(true);
    }
  }, [team, uid, magBeheer, vragenset]);

  useEffect(() => { laad(); }, [laad]);
  // De pagina eromheen moet weten of deze kaart er staat: zo niet, dan komt de
  // volgende stap uit de tijdlijn alsnog in beeld.
  useEffect(() => { if (onStaat && klaar) onStaat(Boolean(ronde)); }, [onStaat, klaar, ronde]);

  if (!klaar || !ronde) return null;

  const info = RONDES.find((r) => r.id === ronde);
  const ingevuld = Boolean(eigen);

  return (
    <section className="to-stap to-puls" id="volgende-stap" aria-labelledby="to-stap-kop">
      <p className="to-eyebrow">
        <span className="to-puls-stip" aria-hidden="true" /> De pulsmeting loopt
      </p>
      <h2 id="to-stap-kop" className="to-stap-titel">
        {info ? info.naam : "Pulsmeting"}
      </h2>
      <p className="to-stap-wanneer">
        {info ? `Het meetmoment na ${info.dagen} dagen` : "Open om in te vullen"}
      </p>

      {/* Jouw stand eerst: dat is het enige waar je zelf iets aan kunt doen. */}
      <p className="to-puls-jij">
        {ingevuld
          ? <><span className="to-puls-vink" aria-hidden="true">✓</span> Jij hebt ingevuld.</>
          : <>Jij hebt hem nog niet ingevuld. Negen vragen, ongeveer drie minuten.</>}
      </p>

      <div className="tk-knoppen">
        <Link className={ingevuld ? "tk-knop tk-knop-rand tk-knop-klein" : "tk-knop"} to="/app/pulsmeting">
          {ingevuld ? "Mijn antwoorden bekijken" : "Naar de pulsmeting"}
        </Link>
      </div>

      {magBeheer && aantal !== null && (
        <p className="to-puls-team">
          <strong>Het team:</strong> {standInWoorden({ ingevuld: aantal, totaal: aantalLeden })}
          {" "}
          <Link className="tk-tekstknop" to="/app/teamomgeving/teamcheck">Naar het teambeeld</Link>
        </p>
      )}
    </section>
  );
}
