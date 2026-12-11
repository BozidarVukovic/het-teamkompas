// Mijn gegevens: zien wat er van je bewaard wordt, het meenemen, en het weghalen.
//
// Geen uitzonderingen en geen kleine lettertjes: wat hier staat, is alles.

import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../../lib/app/AppContext";
import { exporteerEigenGegevens, haalProfielleden, haalTeamleden } from "../../lib/app/opslag";
import { magAllesVerwijderen } from "../../lib/app/teamrollen";
import { gedeeldeKenmerken as gedeeldeKenmerkenVoor } from "../../lib/app/telling";
import { alsLeesbarePagina } from "../../lib/app/gegevensExport";
import useActie from "../../components/app/useActie";
import Melding from "../../components/app/Melding";
import Waarom from "../../components/app/Waarom";
import Feedback from "../../components/app/Feedback";
import { SECTIES } from "../../data/app/handleiding";

export default function MijnGegevens() {
  const { gebruiker, naam, functie, zetProfielgegevens, lidmaatschappen, kenmerken, handleiding, verwijderAlles } =
    useApp();

  // Wie er in je teams zitten staat niet in de context: die kent alleen het
  // team waar je nu in werkt. Voor deze ene knop moeten we ze alle vier kennen,
  // dus halen we ze hier op. Lukt dat niet, dan blijft de knop dicht -- niet
  // kunnen controleren is geen reden om het dan maar te doen.
  const [teams, setTeams] = useState(null);
  const [ophalenMislukt, setOphalenMislukt] = useState(false);

  useEffect(() => {
    let afgebroken = false;
    if (!gebruiker) return undefined;
    (async () => {
      try {
        const uitgezocht = await Promise.all(
          (lidmaatschappen || []).map(async (l) => ({
            teamNaam: l.teamNaam || "een team",
            uid: gebruiker.uid,
            leden: await haalTeamleden(l.orgId, l.teamId),
            profielleden: await haalProfielleden(l.orgId, l.teamId),
          }))
        );
        if (!afgebroken) setTeams(uitgezocht);
      } catch {
        if (!afgebroken) setOphalenMislukt(true);
      }
    })();
    return () => {
      afgebroken = true;
    };
  }, [gebruiker, lidmaatschappen]);

  const verwijderen = useMemo(() => magAllesVerwijderen(teams || []), [teams]);

  const [nieuweNaam, setNieuweNaam] = useState(naam || "");
  const [nieuweFunctie, setNieuweFunctie] = useState(functie || "");
  const { bezig, melding, voerUit, wisMelding } = useActie();
  const [bevestig, setBevestig] = useState("");

  // Bewaren mag pas als er echt iets veranderd is, en een naam is verplicht.
  const naamKlaar = nieuweNaam.trim().length >= 2;
  const ietsGewijzigd =
    naamKlaar && (nieuweNaam.trim() !== naam || nieuweFunctie.trim() !== functie);

  // Dit telde alles met een vinkje. De kopie die je teamgenoten écht zien
  // filtert strenger, dus kon hier "12 gedeeld" staan terwijl je collega er
  // tien zag. Nu dezelfde telling als overal; zie telling.js.
  // Optellen per team zou een punt dat je met twee teams deelt dubbel tellen.
  // Het gaat hier om hoeveel van je punten ergens zichtbaar zijn.
  const gedeeldeKenmerken = new Set(
    lidmaatschappen.flatMap((l) => gedeeldeKenmerkenVoor(kenmerken, l).map((k) => k.kenmerkId))
  ).size;
  const geschrevenSecties = Object.values(handleiding).filter((s) => s && s.tekst).length;

  const bewaarBestand = (inhoud, type, bestandsnaam) => {
    const blob = new Blob([inhoud], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = bestandsnaam;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Twee bestanden uit dezelfde gegevens. De pagina is om te lezen: hij opent
  // in elke browser en gaat met Cmd+P naar PDF. Het JSON-bestand is om mee te
  // nemen naar een ander systeem, en dat is wat de AVG met overdraagbaarheid
  // bedoelt. Dat laatste stond hier als enige knop, waardoor "meenemen wat van
  // jou is" een bestand opleverde dat niemand kon openen.
  const exporteer = (vorm) =>
    voerUit(
      "je gegevens downloaden",
      async () => {
        const gegevens = await exporteerEigenGegevens(gebruiker.uid);
        if (vorm === "json") {
          bewaarBestand(
            JSON.stringify(gegevens, null, 2),
            "application/json",
            "mijn-teamkompas-gegevens.json"
          );
          return;
        }
        bewaarBestand(
          alsLeesbarePagina(gegevens, { naam, email: gebruiker && gebruiker.email }),
          "text/html;charset=utf-8",
          "mijn-teamkompas-gegevens.html"
        );
      },
      vorm === "json"
        ? "Je gegevens zijn gedownload als JSON-bestand."
        : "Je gegevens zijn gedownload. Open het bestand in je browser; printen naar pdf kan met Cmd+P."
    );

  return (
    <div className="tk-inhoud">
      <h1 className="tk-kop">Mijn gegevens</h1>
      <p className="tk-onderkop">
        Je bent ingelogd als {gebruiker && gebruiker.email}. Hieronder staat precies wat er van je
        is vastgelegd, en wat je ermee kunt.
      </p>

      <Melding melding={melding} onSluiten={wisMelding} />

      <div className="tk-kaart">
        <h2>Naam en functie</h2>
        <p>Dit is wat je teamgenoten van je zien.</p>

        <label className="tk-label" htmlFor="tk-naam">Je naam</label>
        <input
          id="tk-naam"
          className="tk-invoer"
          value={nieuweNaam}
          onChange={(e) => setNieuweNaam(e.target.value)}
          placeholder="Voornaam"
        />

        <label className="tk-label" htmlFor="tk-functie" style={{ marginTop: 14 }}>
          Je functie <span className="tk-optioneel">(optioneel)</span>
        </label>
        <input
          id="tk-functie"
          className="tk-invoer"
          value={nieuweFunctie}
          onChange={(e) => setNieuweFunctie(e.target.value)}
          placeholder="Bijvoorbeeld: teamleider, adviseur, projectleider"
          maxLength={60}
        />
        <p className="tk-fijn" style={{ marginTop: 8 }}>
          Helpt teamgenoten plaatsen vanuit welke rol je meedoet. Speelt geen rol in het advies:
          dat gaat over hoe jullie samenwerken, niet over wie boven wie staat.
        </p>

        {/* De knop stond er altijd, uitgegrijsd tot je iets veranderde: het
            zwaarste element op het scherm en het deed niets. Hij komt nu pas
            als er echt iets te bewaren valt. */}
        {ietsGewijzigd && <div className="tk-knoppen" style={{ marginTop: 14 }}>
          <button
            type="button"
            className="tk-knop tk-knop-klein"
            disabled={bezig}
            onClick={() =>
              voerUit(
                "je gegevens bewaren",
                () =>
                  zetProfielgegevens({
                    naam: nieuweNaam.trim(),
                    functie: nieuweFunctie.trim(),
                  }),
                "Je gegevens zijn bijgewerkt. Je teamgenoten zien dit meteen."
              )
            }
          >
            Bewaren
          </button>
        </div>}
      </div>

      <div className="tk-kaart">
        <h2>Hoe we je gegevens gebruiken om je te helpen</h2>
        <p style={{ marginTop: 0 }}>
          Hieronder staat per onderdeel wat er van je is vastgelegd, waar het voor dient en wie het
          kan zien. Meer dan dit is er niet.
        </p>
        <div className="tk-rij">
          <span>Je naam{functie ? ", functie" : ""} en e-mailadres</span>
          <span className="tk-fijn">Voor inloggen en herkenning in je team</span>
        </div>
        <div className="tk-rij">
          <span>{kenmerken.length} ingevulde kenmerken</span>
          <span className="tk-fijn">Privé, tenzij je ze deelt</span>
        </div>
        <div className="tk-rij">
          <span>{geschrevenSecties} van de {SECTIES.length} stukjes handleiding</span>
          <span className="tk-fijn">Privé, tenzij je ze deelt</span>
        </div>
        <div className="tk-rij">
          <span>{gedeeldeKenmerken} kenmerken gedeeld</span>
          <span className="tk-fijn">Zichtbaar voor de teams die je hebt aangevinkt</span>
        </div>
        <div className="tk-rij">
          <span>{lidmaatschappen.length} {lidmaatschappen.length === 1 ? "team" : "teams"}</span>
          <span className="tk-fijn">Teams zien niets van elkaar</span>
        </div>
        <div className="tk-rij">
          <span>Je adviessessies</span>
          <span className="tk-fijn">Welke situatie, en of het hielp</span>
        </div>
        <Waarom
          kort="Van een adviessessie bewaren we dát je advies opvroeg, bij welke situatie, en of je het bruikbaar vond. Nooit over wie het ging of wat er stond."
          label="Wat er verder niet gebeurt"
        >
          <p className="tk-fijn">
            Vond je een advies niet bruikbaar, dan kun je er één zin bij schrijven; die lezen de
            makers van de app om het advies te verbeteren. Je teamgenoten en je beheerder zien
            daar niets van. Er is geen scoring, geen ranglijst en geen profilering.
          </p>
        </Waarom>
      </div>

      <div className="tk-kaart">
        <h2>Meenemen</h2>
        <p>
          Download alles wat er van je bewaard wordt als één pagina: je punten, je handleiding, met
          wie je wat deelt, en wanneer je advies hebt opgevraagd. Je kunt hem openen in je browser
          en printen of opslaan als pdf.
        </p>
        <button
          type="button"
          className="tk-knop tk-knop-rand tk-knop-klein"
          onClick={() => exporteer("pagina")}
          disabled={bezig}
        >
          Mijn gegevens downloaden
        </button>
        <Waarom label="Naar een ander systeem meenemen">
          <p className="tk-fijn">
            <button type="button" className="tk-tekstknop" onClick={() => exporteer("json")} disabled={bezig}>
              Download ze als JSON-bestand
            </button>
            . Daarin staat precies hetzelfde, in een vorm die software kan lezen.
          </p>
        </Waarom>
      </div>

      <Feedback />

      <div className="tk-kaart">
        <h2>Alles verwijderen</h2>

        {/* Eerst of het kan, dan pas wat het betekent.
            De uitleg over wat er verdwijnt stond boven de reden waarom het nu
            niet kan. Wie hier komt om te verwijderen las twee alinea's en zocht
            daarna naar een knop die er niet was. */}
        {teams === null && !ophalenMislukt && <p className="tk-fijn">Je teams nakijken...</p>}

        {ophalenMislukt && (
          <p className="tk-fijn">
            Je teams konden niet worden nagekeken, dus deze knop blijft dicht. Probeer het straks
            opnieuw. Verwijderen zonder die controle kan een team achterlaten dat niemand meer kan
            beheren.
          </p>
        )}

        {teams !== null && !verwijderen.mag && (
          <p className="tk-fijn">
            <strong>Dit kan nu niet.</strong> {verwijderen.reden}{" "}
            <Link to="/app/team" style={{ color: "var(--tk-teal)" }}>Naar mijn team</Link>.
          </p>
        )}

        {teams !== null && verwijderen.mag && (
          <>
            <p>
              Hiermee verdwijnt je profiel, je handleiding, alles wat je hebt gedeeld en je
              lidmaatschap van elk team. Dit kan niet ongedaan gemaakt worden.
            </p>
            <label className="tk-label" htmlFor="tk-bevestig">Typ VERWIJDEREN om te bevestigen</label>
            <input
              id="tk-bevestig"
              className="tk-invoer"
              value={bevestig}
              onChange={(e) => setBevestig(e.target.value.toUpperCase())}
              placeholder="VERWIJDEREN"
            />
            <div className="tk-knoppen" style={{ marginTop: 12 }}>
              <button
                type="button"
                className="tk-knop tk-knop-klein tk-knop-gevaar"
                disabled={bevestig !== "VERWIJDEREN" || bezig}
                onClick={() => voerUit("alles verwijderen", () => verwijderAlles())}
              >
                Definitief verwijderen
              </button>
            </div>
          </>
        )}
      </div>

      <p className="tk-fijn tk-voetnoot">
        Vragen over je gegevens? Mail naar info@mijnteamkompas.nl.
      </p>
    </div>
  );
}
