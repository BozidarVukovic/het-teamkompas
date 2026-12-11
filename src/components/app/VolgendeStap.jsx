// De volgende stap, op elk scherm hetzelfde.
//
// Groot op het startscherm, klein onderaan de andere pagina's. Zo eindigt geen
// enkel scherm in het niets: ben je klaar met invullen, dan staat er onderaan
// wat er nu logisch is en hoe je daar komt.

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../../lib/app/AppContext";
import { AANTAL_STAPPEN, bepaalVolgendeStap } from "../../lib/app/volgendeStap";
import { bruikbareKenmerken, sleutelVan } from "../../lib/app/telling";
import useActie from "./useActie";
import Melding from "./Melding";

function Stippen({ nu }) {
  if (nu > AANTAL_STAPPEN) return null;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
      {Array.from({ length: AANTAL_STAPPEN }, (_, i) => (
        <span
          key={i}
          aria-hidden="true"
          style={{
            width: i + 1 === nu ? 22 : 8,
            height: 8,
            borderRadius: 999,
            background: i + 1 <= nu ? "var(--tk-teal)" : "rgba(255,255,255,0.16)",
            transition: "width .2s",
          }}
        />
      ))}
      <span className="tk-fijn" style={{ marginLeft: 6 }}>
        Stap {nu} van {AANTAL_STAPPEN}
      </span>
    </div>
  );
}

/**
 * De volgende stap onder een scherm.
 *
 * `klaarTerug` is voor de schermen van je eigen profiel. Daar eindigde dit blok
 * met "Samenwerken met...", en dat las als advies over het invullen van het
 * scherm waar je op stond. Wie klaar is met zijn profiel wil terug naar het
 * overzicht, niet door naar een adviesvraag.
 */
export default function VolgendeStap({ variant = "klein", verbergAls = null, klaarTerug = false }) {
  const {
    gebruiker,
    kenmerken,
    actiefTeam,
    teamOverzicht,
    ikBegeleid,
    bewaarMeerKenmerken,
    voorstellen,
    neemVoorstelOver,
  } = useApp();

  const { bezig, melding, voerUit, wisMelding } = useActie();
  const [gekopieerd, setGekopieerd] = useState(false);
  const navigeer = useNavigate();

  const stap = bepaalVolgendeStap({
    kenmerken,
    actiefTeam,
    leden: teamOverzicht.leden,
    gedeeldPerUid: teamOverzicht.gedeeld,
    eigenUid: gebruiker && gebruiker.uid,
    teamcode: teamOverzicht.team && teamOverzicht.team.code,
    extraProfielen: (teamOverzicht.profielleden || []).length,
    ikBegeleid,
    heeftVoorstel: (voorstellen || []).length > 0,
  });

  // Op de pagina waar de stap toch al naartoe wijst, voegt hij niets toe.
  if (verbergAls && verbergAls === stap.id) return null;

  if (klaarTerug && stap.klaar) {
    return (
      <div
        className="tk-kaart"
        style={{ borderColor: "rgba(0,168,150,0.35)", background: "var(--tk-navy-3)", marginTop: 26 }}
      >
        <div className="tk-label" style={{ color: "var(--tk-teal)", marginBottom: 8 }}>
          Klaar met dit deel
        </div>
        <h2 style={{ margin: "0 0 6px" }}>Dit staat</h2>
        <p>Je kunt het altijd nog aanpassen. Terug naar het overzicht om te zien wat er nog open staat.</p>
        <div className="tk-knoppen">
          <Link className="tk-knop" to="/app/ik">
            Terug naar Ik
          </Link>
        </div>
      </div>
    );
  }
  if (teamOverzicht.laden && variant === "groot") {
    return (
      <div className="tk-kaart">
        <p style={{ marginBottom: 0 }}>Even kijken waar je gebleven was...</p>
      </div>
    );
  }

  const deelAlles = async () => {
    const sleutel = sleutelVan(actiefTeam);
    const bruikbaar = bruikbareKenmerken(kenmerken);
    if (!sleutel || bruikbaar.length === 0) return;
    await voerUit("alles delen met je team", () =>
      bewaarMeerKenmerken(
        bruikbaar.map((k) => ({
          ...k,
          gedeeldMet: [...new Set([...(k.gedeeldMet || []), sleutel])],
        }))
      )
    );
  };

  // Overnemen en meteen door. Wie hier op drukt wil geen lijst van twaalf
  // punten zien om na te lopen; hij wil waar de app voor bedoeld is. Het
  // nalopen blijft bestaan en wacht op Ik, maar het staat niet in de weg.
  const overnemen = async () => {
    const voorstel = (voorstellen || [])[0];
    if (!voorstel) return;
    const gelukt = await voerUit("je profiel overnemen", () => neemVoorstelOver(voorstel));
    if (gelukt) navigeer("/app/samenwerken");
  };

  const acties = { deelAlles, neemVoorstelOver: overnemen };

  const kopieer = async () => {
    if (!stap.code) return;
    try {
      await navigator.clipboard.writeText(stap.code);
      setGekopieerd(true);
      setTimeout(() => setGekopieerd(false), 2000);
    } catch {
      /* kopiëren mag niet altijd; de code staat er zichtbaar bij */
    }
  };

  const knop = stap.naar ? (
    <Link className="tk-knop" to={stap.naar}>
      {stap.knop}
    </Link>
  ) : (
    <button
      type="button"
      className="tk-knop"
      onClick={acties[stap.actie] || deelAlles}
      disabled={bezig}
    >
      {bezig ? "Bezig..." : stap.knop}
    </button>
  );

  if (variant === "groot") {
    return (
      <div className="tk-advies" style={{ marginBottom: 26 }}>
        <Stippen nu={stap.nummer} />
        <h2 style={{ margin: "0 0 10px", fontSize: "var(--tk-t-groot)", lineHeight: 1.25 }}>{stap.kop}</h2>
        <p style={{ color: "var(--tk-zacht)", lineHeight: 1.7, margin: "0 0 18px" }}>{stap.uitleg}</p>

        {stap.code && (
          <div style={{ marginBottom: 18 }}>
            <div className="tk-label" style={{ marginBottom: 6 }}>Teamcode</div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
              <span className="tk-code">{stap.code}</span>
              <button type="button" className="tk-knop tk-knop-rand tk-knop-klein" onClick={kopieer}>
                {gekopieerd ? "Gekopieerd" : "Kopieer"}
              </button>
            </div>
          </div>
        )}

        {knop}

        {stap.tweede && (
          <div style={{ marginTop: 12 }}>
            <Link to={stap.tweede.naar} className="tk-fijn" style={{ color: "var(--tk-teal)" }}>
              {stap.tweede.label}
            </Link>
          </div>
        )}
        <Melding melding={melding} onSluiten={wisMelding} />
      </div>
    );
  }

  return (
    <div
      className="tk-kaart"
      style={{ borderColor: "rgba(0,168,150,0.35)", background: "var(--tk-navy-3)", marginTop: 26 }}
    >
      <div className="tk-label" style={{ color: "var(--tk-teal)", marginBottom: 8 }}>
        {stap.klaar ? "Zo werkt het verder" : `Volgende stap · ${stap.nummer} van ${AANTAL_STAPPEN}`}
      </div>
      <h2 style={{ margin: "0 0 6px" }}>{stap.kop}</h2>
      <p>{stap.kort}</p>

      {stap.code && (
        <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap", marginBottom: 14 }}>
          <span className="tk-code">{stap.code}</span>
          <button type="button" className="tk-knop tk-knop-rand tk-knop-klein" onClick={kopieer}>
            {gekopieerd ? "Gekopieerd" : "Kopieer"}
          </button>
        </div>
      )}

      <div className="tk-knoppen">{knop}</div>
      <Melding melding={melding} onSluiten={wisMelding} />
    </div>
  );
}
