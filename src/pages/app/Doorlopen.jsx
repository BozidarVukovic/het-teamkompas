// Je profiel of je handleiding in één keer doorlopen.
//
// Beide staan als lijst op hun eigen scherm: twaalf punten, elf stukjes,
// allemaal tegelijk zichtbaar en in te klappen. Dat is goed om in te bladeren
// en slecht om af te maken. Je ziet hoeveel er nog is, je moet zelf kiezen
// waar je begint, en bij elke rij valt er iets te beslissen voordat je iets
// hebt ingevuld.
//
// Hier is er één ding per scherm, een balk die zegt hoeveel er nog komt, en
// aan het eind de mededeling dat je klaar bent. Dezelfde vorm als de
// pulsmeting, die het team al kent. De lijst blijft bestaan voor wie wil
// bladeren of iets wil wijzigen; dit is de weg om het áf te maken.
//
// Wat hier níet staat, met opzet: deelvinkjes, uitklappers met toelichting,
// een keuze tussen routes. Alles wat je hier invult wordt gedeeld met je team
// -- dat staat één keer boven de eerste stap en één keer aan het eind, waar
// je het ook kunt uitzetten. Een vinkje bij elke stap maakt van elf stukjes
// tweeëntwintig beslissingen.

import { useMemo, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { useApp } from "../../lib/app/AppContext";
import { conceptVoorSectie } from "../../data/app/handleiding";
import { bepaalWaarden } from "../../lib/app/advies/regels";
import { isSoort, kopVan, stappenVoor, standVan } from "../../lib/app/doorlopen";
import useActie from "../../components/app/useActie";
import Melding from "../../components/app/Melding";

/** Eén punt uit je profiel: de vraag en de drie regels eronder. */
function Punt({ kenmerk, kiezen, overslaan, bezig }) {
  return (
    <div className="tc-blad">
      <p className="to-eyebrow">{kenmerk.label}</p>
      <h2 className="tc-stelling">{kenmerk.vraag}</h2>

      <div className="dl-keuzes">
        {kenmerk.opties.map((optie) => (
          <button
            key={optie.id}
            type="button"
            className="tk-keuze"
            disabled={bezig}
            onClick={() => kiezen(optie.id)}
          >
            <span>{optie.label}</span>
          </button>
        ))}
      </div>

      {/* Stil en onderaan: hij is er voor de uitzondering. Als even grote knop
          zou hij van één keuze er vier maken. */}
      <button type="button" className="tk-tekstknop dl-stil" disabled={bezig} onClick={overslaan}>
        Geen van deze drie past bij mij
      </button>
    </div>
  );
}

/** Eén stukje van je handleiding: de uitleg, een concept, en een tekstvak. */
function Stukje({ sectie, concept, bewaren, overslaan, bezig }) {
  const [tekst, setTekst] = useState(concept || "");
  const leeg = !tekst.trim();

  return (
    <div className="tc-blad">
      <p className="to-eyebrow">In je eigen woorden</p>
      <h2 className="tc-stelling">{sectie.titel}</h2>
      <p className="tk-fijn dl-uitleg">{sectie.uitleg}</p>

      <label className="tk-verborgen" htmlFor="dl-tekst">{sectie.titel}</label>
      <textarea
        id="dl-tekst"
        className="tk-tekstvak"
        rows={5}
        value={tekst}
        onChange={(e) => setTekst(e.target.value)}
        placeholder={sectie.voorbeeld || ""}
      />
      {concept && tekst === concept && (
        <p className="tk-fijn dl-uitleg">
          Dit is een concept uit je profiel. Laat het staan als het klopt, of schrijf het in je
          eigen woorden.
        </p>
      )}

      <div className="tk-knoppen dl-knoppen">
        <button type="button" className="tk-knop" disabled={bezig || leeg} onClick={() => bewaren(tekst)}>
          {bezig ? "Bezig…" : "Bewaren en verder"}
        </button>
        <button type="button" className="tk-tekstknop dl-stil" disabled={bezig} onClick={overslaan}>
          Overslaan
        </button>
      </div>
    </div>
  );
}

/** Het einde: wat er nu staat, en waar je heen kunt. */
function Klaar({ soort, gedaan, overgeslagen, naarLijst }) {
  const woord = soort === "handleiding" ? "stukjes" : "punten";
  return (
    <div className="tc-blad tc-klaar">
      <span className="tc-vink" aria-hidden="true">✓</span>
      <p className="to-eyebrow">Klaar</p>
      <h2 className="tc-stelling">
        {gedaan === 0
          ? "Je hebt niets aangevuld."
          : `Je hebt ${gedaan} ${gedaan === 1 ? woord.replace(/s$/, "") : woord} aangevuld.`}
      </h2>
      <p>
        {gedaan > 0 && "Het staat bij je team, zodat zij er rekening mee kunnen houden. "}
        {overgeslagen > 0
          ? `Je sloeg er ${overgeslagen} over; die kun je later alsnog invullen.`
          : "Je kunt alles altijd nog aanpassen."}
      </p>
      <div className="tk-knoppen">
        <Link className="tk-knop" to="/app/ik">Terug naar Ik</Link>
        <Link className="tk-knop tk-knop-rand tk-knop-klein" to={naarLijst}>
          Alles bekijken en bijstellen
        </Link>
      </div>
    </div>
  );
}

export default function Doorlopen() {
  const { soort } = useParams();
  const navigeer = useNavigate();
  const {
    kenmerken, handleiding, actiefTeam, ikBegeleid, bewaarKenmerk, bewaarSectie, lidmaatschappen,
    begeleideTeams,
  } = useApp();
  const { bezig, melding, voerUit, wisMelding } = useActie();

  const [stap, setStap] = useState(0);
  const [gedaan, setGedaan] = useState(0);
  const [overgeslagen, setOvergeslagen] = useState(0);

  // De stappen worden één keer bepaald, bij binnenkomst. Zouden ze meelopen
  // met wat er nog open staat, dan verdwijnt de stap onder je handen vandaan
  // zodra je hem invult en klopt de teller niet meer.
  const stappen = useMemo(
    () => stappenVoor({ soort, kenmerken, handleiding }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [soort]
  );
  const waarden = useMemo(() => bepaalWaarden(kenmerken), [kenmerken]);

  // Een onbekend adres hoort nergens heen te leiden.
  if (!isSoort(soort)) return <Navigate to="/app/ik" replace />;

  const naarLijst = soort === "handleiding" ? "/app/handleiding" : "/app/profiel";
  const stand = standVan({ nu: stap, van: stappen.length });
  const kop = kopVan(soort, stappen.length);

  // Delen staat aan tenzij je het uitzet; de teams waar dat voor geldt zijn
  // dezelfde als op het lijstscherm. Een team dat je alleen begeleidt hoort er
  // niet bij: je doet er niet aan mee.
  const deelbaar = (lidmaatschappen || [])
    .filter((l) => !(begeleideTeams || []).includes(`${l.orgId}/${l.teamId}`))
    .map((l) => `${l.orgId}/${l.teamId}`);

  const verder = () => setStap((s) => s + 1);

  const kiesPunt = async (kenmerkId, waarde) => {
    const gelukt = await voerUit("je antwoord bewaren", () =>
      bewaarKenmerk({ kenmerkId, waarde, bron: "manual", bevestigd: "sterk", gedeeldMet: deelbaar })
    );
    if (!gelukt) return;
    setGedaan((g) => g + 1);
    verder();
  };

  const slaPuntOver = async (kenmerkId) => {
    // "Geen van deze drie" is een antwoord en geen overslaan: het punt telt
    // niet mee en vraagt ook geen aandacht meer. Het wordt niet gedeeld.
    const gelukt = await voerUit("je antwoord bewaren", () =>
      bewaarKenmerk({ kenmerkId, waarde: "", bevestigd: "nee", gedeeldMet: [] })
    );
    if (!gelukt) return;
    setOvergeslagen((o) => o + 1);
    verder();
  };

  const bewaarStukje = async (sectieId, tekst) => {
    const gelukt = await voerUit("je tekst bewaren", () =>
      bewaarSectie({ sectieId, tekst, gedeeldMet: deelbaar })
    );
    if (!gelukt) return;
    setGedaan((g) => g + 1);
    verder();
  };

  if (stappen.length === 0 || stand.klaar) {
    return (
      <div className="tk-inhoud tk-smal dl">
        <h1 className="tk-kop">{kop.titel}</h1>
        {stappen.length === 0 ? (
          <>
            <p className="tk-onderkop">
              Er staat niets meer open. Alles is al ingevuld.
            </p>
            <div className="tk-knoppen">
              <Link className="tk-knop" to="/app/ik">Terug naar Ik</Link>
              <Link className="tk-knop tk-knop-rand tk-knop-klein" to={naarLijst}>
                Alles bekijken en bijstellen
              </Link>
            </div>
          </>
        ) : (
          <Klaar soort={soort} gedaan={gedaan} overgeslagen={overgeslagen} naarLijst={naarLijst} />
        )}
      </div>
    );
  }

  const nu = stappen[stap];

  return (
    <div className="tk-inhoud tk-smal dl">
      <h1 className="tk-kop">{kop.titel}</h1>
      <p className="tk-onderkop">{kop.onder}</p>

      {/* Eén regel over delen, boven de eerste stap en nergens anders. Een
          vinkje bij elke stap maakt van elf stukjes tweeëntwintig
          beslissingen. */}
      {stap === 0 && actiefTeam && !ikBegeleid && (
        <p className="tk-fijn dl-delen">
          Wat je invult komt bij {actiefTeam.teamNaam || "je team"} te staan. Uitzetten kan
          achteraf, per punt.
        </p>
      )}

      {/* Dezelfde teller en balk als de pulsmeting: één vorm voor "ik ben
          ergens middenin en dit is hoever". */}
      <div className="tc-vorderingkop">
        <span>{soort === "handleiding" ? "Stukje" : "Punt"} {stand.nummer} van {stand.van}</span>
      </div>
      <div className="tc-vordering" aria-hidden="true">
        <span style={{ width: `${(stand.nummer / Math.max(1, stand.van)) * 100}%` }} />
      </div>

      <Melding melding={melding} onSluiten={wisMelding} />

      {nu.soort === "profiel" ? (
        <Punt
          key={nu.id}
          kenmerk={nu.kenmerk}
          bezig={bezig}
          kiezen={(waarde) => kiesPunt(nu.kenmerk.id, waarde)}
          overslaan={() => slaPuntOver(nu.kenmerk.id)}
        />
      ) : (
        <Stukje
          key={nu.id}
          sectie={nu.sectie}
          concept={conceptVoorSectie(nu.sectie.id, waarden)}
          bezig={bezig}
          bewaren={(tekst) => bewaarStukje(nu.sectie.id, tekst)}
          overslaan={() => { setOvergeslagen((o) => o + 1); verder(); }}
        />
      )}

      <button type="button" className="tk-tekstknop dl-weg" onClick={() => navigeer("/app/ik")}>
        Stoppen — wat je hebt ingevuld blijft staan
      </button>
    </div>
  );
}
