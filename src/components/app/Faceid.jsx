// Inloggen met Face ID aan- of uitzetten.
//
// Het icoontje op het beginscherm haalt de drempel weg om de omgeving te
// openen; dit haalt de drempel weg om binnen te komen. Zonder dit tweede stuk
// is het icoontje een snelkoppeling naar een inlogscherm, want Safari ruimt de
// sessie van een beginscherm-app op na een week zonder bezoek. Precies de
// mensen die we hiermee willen bereiken -- wie de handleiding niet meer opent
// -- vragen dan geen nieuwe mail aan.
//
// Wat we eerlijk zeggen op het scherm: Face ID is het slot, niet de sleutel.
// De telefoon maakt een sleutel, bewaart de geheime helft bij zich en laat die
// alleen los na jouw gezicht of vingerafdruk. Wij krijgen de publieke helft en
// verder niets.

import { useEffect, useState } from "react";
import {
  faceidMogelijk,
  heeftFaceidOpDitToestel,
  zetFaceidAan,
  zetFaceidUit,
} from "../../lib/app/faceid";

export default function Faceid() {
  const [kan, setKan] = useState(null);
  const [aan, setAan] = useState(() => heeftFaceidOpDitToestel());
  const [bezig, setBezig] = useState(false);
  const [fout, setFout] = useState("");

  useEffect(() => {
    let nogHier = true;
    faceidMogelijk().then((uitkomst) => {
      if (nogHier) setKan(uitkomst);
    });
    return () => {
      nogHier = false;
    };
  }, []);

  // Kan dit toestel het niet, dan staat er niets. Een uitleg over een slot dat
  // je niet hebt, is alleen maar een scherm vol.
  if (kan !== true) return null;

  const aanzetten = async () => {
    setFout("");
    setBezig(true);
    try {
      const uitkomst = await zetFaceidAan();
      if (uitkomst.gelukt || uitkomst.alAan) setAan(true);
    } catch (err) {
      setFout((err && err.message) || "Dit lukte niet. Probeer het straks opnieuw.");
    }
    setBezig(false);
  };

  const uitzetten = async () => {
    setFout("");
    setBezig(true);
    try {
      await zetFaceidUit();
      setAan(false);
    } catch (err) {
      setFout((err && err.message) || "Uitzetten lukte niet. Probeer het straks opnieuw.");
    }
    setBezig(false);
  };

  return (
    <section className="tk-groep">
      <h2 className="tk-groep-kop">Inloggen met Face ID</h2>
      <div className="tk-kaart">
        {fout && <div className="tk-melding tk-melding-fout">{fout}</div>}

        {aan ? (
          <>
            <p style={{ marginTop: 0 }}>
              <span aria-hidden="true">✓</span> Op dit toestel kom je binnen met Face ID of je
              vingerafdruk. Geen mail, geen code.
            </p>
            <div className="tk-knoppen">
              <button
                type="button"
                className="tk-knop tk-knop-rand tk-knop-klein"
                onClick={uitzetten}
                disabled={bezig}
              >
                {bezig ? "Bezig..." : "Face ID uitzetten"}
              </button>
            </div>
            <p className="tk-fijn" style={{ marginBottom: 0 }}>
              Zet je het uit, dan log je weer in met een code uit je mail.
            </p>
          </>
        ) : (
          <>
            <p style={{ marginTop: 0 }}>
              Kom de volgende keer binnen met Face ID of je vingerafdruk in plaats van met een
              code uit je mail. Dat scheelt het meest als je een paar weken niet langs bent
              geweest: dan ben je nu uitgelogd en straks niet meer.
            </p>
            <div className="tk-knoppen">
              {/* Zie Beginscherm.jsx: twee instellingen onder elkaar, dus
                  allebei een rand. Wat hier zwaar hoort te zijn, is het
                  aanbod op Start -- daar is het een vraag en niet een rij. */}
              <button type="button" className="tk-knop tk-knop-rand" onClick={aanzetten} disabled={bezig}>
                {bezig ? "Bezig..." : "Face ID aanzetten"}
              </button>
            </div>
            <p className="tk-fijn" style={{ marginBottom: 0 }}>
              Je gezicht of vingerafdruk blijft op je toestel. Dat is het slot waarmee je telefoon
              een sleutel vrijgeeft die alleen voor deze omgeving werkt; wij zien hem niet en
              kunnen er niets anders mee. Dit geldt per toestel: op een nieuwe telefoon log je één
              keer met een code in en zet je het daar opnieuw aan.
            </p>
          </>
        )}
      </div>
    </section>
  );
}
