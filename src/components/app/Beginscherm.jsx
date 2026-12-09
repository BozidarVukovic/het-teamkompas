// De omgeving als icoontje op je telefoon.
//
// Mijn Teamkompas is een website, geen app uit een winkel. Dat is een keuze:
// geen installatie, geen goedkeuring, en een nieuwe versie is er voor iedereen
// tegelijk. De prijs ervan is dat je hem elke keer moet opzoeken, en wie zijn
// profiel in drie keer invult doet dat drie keer. Een icoontje op het
// beginscherm haalt die drempel weg.
//
// Drie situaties, en ze verschillen per telefoon:
//
//   Chrome en Edge bieden het zelf aan. Die melding vangen we op en bewaren
//   we, zodat er een knop kan staan op een moment dat het uitkomt in plaats
//   van midden in iets anders.
//
//   Safari op een iPhone biedt het niet aan en laat zich er niet toe zetten.
//   Daar is het drie tikken in het deelmenu, en dan hoort er uitleg te staan
//   in plaats van een knop die niets doet.
//
//   Staat hij er al, dan zeggen we dat en verder niets.

import { useEffect, useState } from "react";

/** Draait dit scherm al als losse app? */
function alsApp() {
  if (typeof window === "undefined") return false;
  const losstaand = window.matchMedia && window.matchMedia("(display-mode: standalone)").matches;
  // Safari op iOS kent display-mode niet en zet dit in plaats daarvan.
  return Boolean(losstaand || window.navigator.standalone);
}

/** Een iPhone of iPad: daar gaat het via het deelmenu. */
function isApple() {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent || "";
  const ipad = /Macintosh/.test(ua) && typeof document !== "undefined" && "ontouchend" in document;
  return /iPhone|iPad|iPod/.test(ua) || ipad;
}

export default function Beginscherm() {
  const [aanbod, setAanbod] = useState(null);
  const [gedaan, setGedaan] = useState(false);
  const [geinstalleerd, setGeinstalleerd] = useState(alsApp());

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    // Chrome vraagt of hij zijn eigen melding mag tonen. Nee: we bewaren hem
    // en zetten er zelf een knop bij, op een plek waar iemand erom vraagt.
    const vangAanbod = (e) => {
      e.preventDefault();
      setAanbod(e);
    };
    const nuGeinstalleerd = () => {
      setGeinstalleerd(true);
      setAanbod(null);
    };

    window.addEventListener("beforeinstallprompt", vangAanbod);
    window.addEventListener("appinstalled", nuGeinstalleerd);
    return () => {
      window.removeEventListener("beforeinstallprompt", vangAanbod);
      window.removeEventListener("appinstalled", nuGeinstalleerd);
    };
  }, []);

  const zetErop = async () => {
    if (!aanbod) return;
    aanbod.prompt();
    try {
      await aanbod.userChoice;
    } catch {
      /* geweigerd of weggeklikt; dat hoeft niemand te weten */
    }
    setAanbod(null);
    setGedaan(true);
  };

  /* Staat hij er al, dan is er niets in te stellen en niets uit te leggen:
     één regel met een vinkje, net als bij Face ID eronder. Een hele kaart met
     een kop erboven gaf aan iets wat af was evenveel ruimte als aan iets wat
     nog aandacht vroeg. */
  if (geinstalleerd) {
    return (
      <p className="tk-klaarregel">
        <span className="tk-klaar-vink" aria-hidden="true">✓</span>
        <span className="tk-klaar-tekst">Mijn Teamkompas staat op je beginscherm</span>
      </p>
    );
  }

  return (
    <div className="tk-apparaatdeel">
      <p className="tk-label">Op je beginscherm</p>
      <>
            <p style={{ marginTop: 0 }}>
              Zet Mijn Teamkompas als icoontje op je telefoon, dan open je hem met één tik in
              plaats van hem elke keer op te zoeken. Je installeert niets: het blijft dezelfde
              omgeving, alleen sneller bereikbaar.
            </p>

            {aanbod && !gedaan && (
              <div className="tk-knoppen">
                {/* Een randknop en geen volle: dit is een instelling onderaan
                    Ik, en daar staan er twee van onder elkaar. Twee volle
                    knoppen naast elkaar zeggen allebei "doe mij eerst", en dan
                    zegt geen van beide nog iets. */}
                <button type="button" className="tk-knop tk-knop-rand" onClick={zetErop}>
                  Op mijn beginscherm zetten
                </button>
              </div>
            )}

            {gedaan && (
              <p className="tk-fijn" style={{ margin: 0 }}>
                Kijk op je beginscherm; staat hij er niet, dan is het alsnog afgebroken en kun je
                het hieronder met de hand doen.
              </p>
            )}

            {(!aanbod || gedaan) && (
              <div style={{ margin: "4px 0 12px" }}>
                {isApple() ? (
                  <ol className="tk-stappenlijst">
                    <li>Tik onderin op het deelteken: een vierkantje met een pijl omhoog.</li>
                    <li>Veeg omlaag en tik op <strong>Zet op beginscherm</strong>.</li>
                    <li>Tik rechtsboven op <strong>Voeg toe</strong>.</li>
                  </ol>
                ) : (
                  <ol className="tk-stappenlijst">
                    <li>Tik op de drie puntjes of het menu van je browser.</li>
                    <li>Kies <strong>Toevoegen aan beginscherm</strong> of <strong>App installeren</strong>.</li>
                    <li>Bevestig de naam en tik op <strong>Toevoegen</strong>.</li>
                  </ol>
                )}
              </div>
            )}

            <p className="tk-fijn" style={{ marginBottom: 0 }}>
              Dit staat alleen op jouw toestel. Je blijft ingelogd zoals je nu bent, en er komen
              geen meldingen uit.
            </p>
      </>
    </div>
  );
}
