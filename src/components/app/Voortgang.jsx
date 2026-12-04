// Hoe compleet is je profiel: als balk, met de stappen eronder.
//
// Dezelfde component op het startscherm en boven aan je profiel, zodat het
// getal overal gelijk is en je ziet dat je opschiet.

import { Link } from "react-router-dom";
import { useApp } from "../../lib/app/AppContext";
import { bepaalVoortgang, voortgangInEenZin } from "../../lib/app/voortgang";

function Balk({ percentage, hoog = 10 }) {
  return (
    <div
      style={{
        height: hoog,
        borderRadius: 999,
        background: "rgba(255,255,255,0.09)",
        overflow: "hidden",
      }}
      role="progressbar"
      aria-valuenow={percentage}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Hoe compleet je profiel is"
    >
      <div
        style={{
          height: "100%",
          width: `${Math.max(percentage === 0 ? 0 : 3, percentage)}%`,
          borderRadius: 999,
          background: "linear-gradient(90deg, var(--tk-teal), #00a896)",
          transition: "width .35s ease",
        }}
      />
    </div>
  );
}

function Onderdeel({ onderdeel }) {
  const klaar = onderdeel.aantal >= onderdeel.van;
  const deel = onderdeel.van === 0 ? 0 : Math.round((onderdeel.aantal / onderdeel.van) * 100);

  return (
    <div style={{ padding: "12px 0", borderTop: "1px solid var(--tk-lijn)" }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 6 }}>
        <span aria-hidden="true" style={{ color: klaar ? "var(--tk-teal)" : "var(--tk-zacht)", fontSize: "var(--tk-t-basis)" }}>
          {klaar ? "✓" : "○"}
        </span>
        <strong style={{ fontSize: "var(--tk-t-basis)" }}>{onderdeel.label}</strong>
        <span className="tk-fijn" style={{ marginLeft: "auto", whiteSpace: "nowrap" }}>
          {onderdeel.aantal} van {onderdeel.van}
        </span>
      </div>
      <Balk percentage={deel} hoog={6} />
      <p className="tk-fijn" style={{ margin: "8px 0 0" }}>{onderdeel.uitleg}</p>
    </div>
  );
}

export default function Voortgang({ variant = "groot", toonOnderdelen = true }) {
  const { kenmerken, actiefTeam, handleiding, ikBegeleid } = useApp();
  // Begeleid je dit team, dan staat het deelblok er niet: je doet er niet aan
  // mee en deelt er dus niets.
  const voortgang = bepaalVoortgang({ kenmerken, actiefTeam, handleiding, ikBegeleid });

  return (
    <div className="tk-kaart">
      <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 10 }}>
        <h2 style={{ margin: 0 }}>Je profiel</h2>
        <span
          style={{
            marginLeft: "auto",
            fontSize: "var(--tk-t-titel)",
            fontWeight: 800,
            color: voortgang.compleet ? "var(--tk-teal)" : "var(--tk-tekst)",
            lineHeight: 1,
          }}
        >
          {voortgang.percentage}%
        </span>
      </div>

      <Balk percentage={voortgang.percentage} />

      <p className="tk-fijn" style={{ margin: "10px 0 0" }}>{voortgangInEenZin(voortgang)}</p>

      {toonOnderdelen && (
        <div style={{ marginTop: 8 }}>
          {voortgang.onderdelen
            .filter((o) => o.telMee)
            .map((o) => (
              <Onderdeel key={o.id} onderdeel={o} />
            ))}
        </div>
      )}

      {/* Delen staat los van het percentage en hoort dus ook los op het scherm:
          een eigen kopje onder een eigen streep. Het zegt niet hoe af je profiel
          is, maar hoeveel je teamgenoten eraan hebben. */}
      {toonOnderdelen &&
        voortgang.onderdelen
          .filter((o) => !o.telMee)
          .map((o) => (
            <div key={o.id} style={{ marginTop: 18, paddingTop: 16, borderTop: "2px solid var(--tk-lijn)" }}>
              <h3 style={{ margin: "0 0 2px", fontSize: "var(--tk-t-basis)" }}>
                Wat je teamgenoten zien
              </h3>
              <Onderdeel onderdeel={{ ...o, label: "Gedeeld" }} />
            </div>
          ))}

      {voortgang.volgende && variant === "groot" && (
        <div className="tk-knoppen" style={{ marginTop: 16 }}>
          <Link
            className="tk-knop tk-knop-klein"
            to={voortgang.volgende.naar}
          >
            {voortgang.volgende.knop} ({voortgang.volgende.open})
          </Link>
        </div>
      )}

      {voortgang.compleet && variant === "groot" && (
        <p className="tk-fijn" style={{ marginTop: 14, marginBottom: 0 }}>
          Wil je verder? Een hand-in-handleiding is optioneel, maar maakt het advies persoonlijker.
          Je hebt er {voortgang.handleidingSecties} van de {voortgang.handleidingVan} geschreven.{" "}
          <Link to="/app/handleiding" style={{ color: "var(--tk-teal)" }}>
            Naar mijn handleiding
          </Link>
        </p>
      )}
    </div>
  );
}
