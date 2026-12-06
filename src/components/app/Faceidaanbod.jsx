// Het aanbod om Face ID aan te zetten, één keer, op het goede moment.
//
// Bij Ik staat de schakelaar, en wie ernaar zoekt vindt hem daar. Maar het
// probleem dat Face ID oplost -- je bent uitgelogd omdat je er een paar weken
// niet was -- merk je pas als het al gebeurd is, en dan is de app dicht. Dus
// moet het aanbod één keer uit zichzelf langskomen.
//
// Wanneer hij langskomt staat in lib/app/faceidaanbod.js: vanaf het tweede
// bezoek, en daarna nooit meer.

import { useEffect, useState } from "react";
import { faceidMogelijk, heeftFaceidOpDitToestel, zetFaceidAan } from "../../lib/app/faceid";
import { magVragen } from "../../lib/app/faceidaanbod";

export default function Faceidaanbod({ nadruk = true }) {
  const [toon, setToon] = useState(false);
  const [bezig, setBezig] = useState(false);
  const [klaar, setKlaar] = useState(false);
  const [fout, setFout] = useState("");

  useEffect(() => {
    let nogHier = true;
    if (heeftFaceidOpDitToestel()) return undefined;
    faceidMogelijk().then((kan) => {
      // De telling pas ná de controle: op een laptop zonder slot hoort dit
      // bezoek niet mee te tellen, anders is het aanbod verbruikt voordat
      // iemand op zijn telefoon komt.
      if (nogHier && kan && magVragen()) setToon(true);
    });
    return () => {
      nogHier = false;
    };
  }, []);

  if (!toon) return null;

  return (
    <div className="tk-kaart tk-kaart-klaar">
      <h2>{klaar ? "Face ID staat aan" : "Volgende keer met Face ID binnen?"}</h2>
      {fout && <div className="tk-melding tk-melding-fout">{fout}</div>}
      {klaar ? (
        <p style={{ marginBottom: 0 }}>
          De volgende keer kom je binnen met Face ID of je vingerafdruk. Je kunt het altijd
          uitzetten bij Ik.
        </p>
      ) : (
        <>
          <p>
            Dan hoef je geen code uit je mail meer op te zoeken. Dat scheelt vooral als je er een
            paar weken niet bent geweest: dan ben je nu uitgelogd en straks niet meer. Je gezicht
            of vingerafdruk blijft op je toestel; wij zien hem niet.
          </p>
          <div className="tk-knoppen">
            <button
              type="button"
              className={`tk-knop tk-knop-klein${nadruk ? "" : " tk-knop-rand"}`}
              disabled={bezig}
              onClick={async () => {
                setFout("");
                setBezig(true);
                try {
                  const uitkomst = await zetFaceidAan();
                  // "Stond al aan" is hetzelfde goede nieuws als "gelukt":
                  // er ligt een sleutel op dit toestel en de volgende keer
                  // kom je ermee binnen.
                  if (uitkomst.gelukt || uitkomst.alAan) setKlaar(true);
                  else setToon(false);
                } catch (err) {
                  setFout((err && err.message) || "Dit lukte niet. Je kunt het later bij Ik aanzetten.");
                }
                setBezig(false);
              }}
            >
              {bezig ? "Bezig..." : "Face ID aanzetten"}
            </button>
            <button
              type="button"
              className="tk-knop tk-knop-rand tk-knop-klein"
              onClick={() => setToon(false)}
            >
              Nu niet
            </button>
          </div>
        </>
      )}
    </div>
  );
}
