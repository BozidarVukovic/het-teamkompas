// Hulp bij deze stap.
//
// Een paneel naast het scherm waarin je een vraag kunt typen over waar je staat
// en wat je team van je ziet. De antwoorden komen uit de app zelf; zie
// hulpchat.js voor waarom daar geen taalmodel achter zit.
//
// Het paneel staat naast de inhoud en niet eroverheen: je stelt een vraag over
// het scherm waar je op kijkt, dus dat scherm moet zichtbaar blijven. Op een
// telefoon past dat niet, daar schuift hij van onderen omhoog met een sluitknop
// die je met je duim kunt raken.

import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { beantwoord, begroeting, maakContext, voorbeeldvragen } from "../../lib/app/hulpchat";

export default function Hulpchat({
  scherm = "profiel",
  voortgang = null,
  teamNaam = "",
  melding = null,
  onMeldingWeg = null,
}) {
  const [open, setOpen] = useState(false);
  const [vraag, setVraag] = useState("");
  const [gesprek, setGesprek] = useState([]);
  const navigeer = useNavigate();
  const invoer = useRef(null);
  const onderkant = useRef(null);

  const context = maakContext({ voortgang, scherm, teamNaam });
  const vragen = voorbeeldvragen(context);

  const openen = (eersteVraag = null) => {
    setOpen(true);
    if (onMeldingWeg) onMeldingWeg();
    setGesprek((eerder) =>
      eerder.length ? eerder : [{ van: "chat", tekst: begroeting(context) }]
    );
    if (eersteVraag) stel(eersteVraag);
  };

  const stel = (tekst) => {
    const schoon = String(tekst || "").trim();
    if (!schoon) return;
    const antwoord = beantwoord(schoon, context);
    setGesprek((eerder) => [
      ...eerder,
      { van: "jij", tekst: schoon },
      { van: "chat", tekst: antwoord.tekst, knop: antwoord.knop || null },
    ]);
    setVraag("");
  };

  // Na het openen staat de cursor in het invoerveld, en na elk antwoord staat
  // het laatste bericht in beeld.
  useEffect(() => {
    if (open && invoer.current) invoer.current.focus();
  }, [open]);

  useEffect(() => {
    if (onderkant.current && onderkant.current.scrollIntoView) {
      onderkant.current.scrollIntoView({ block: "end" });
    }
  }, [gesprek]);

  // Op een breed scherm schuift de inhoud op in plaats van eronder te
  // verdwijnen: je stelt een vraag over wat je ziet, dus je moet het kunnen
  // blijven zien. Op een telefoon is daar geen ruimte voor en ligt het paneel
  // er wel overheen.
  useEffect(() => {
    if (typeof document === "undefined") return undefined;
    document.body.classList.toggle("tk-hulp-open", open);
    return () => document.body.classList.remove("tk-hulp-open");
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const bijToets = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", bijToets);
    return () => window.removeEventListener("keydown", bijToets);
  }, [open]);

  const ga = (naar) => {
    setOpen(false);
    navigeer(naar);
  };

  return (
    <>
      <div className="tk-hulpknop">
        <button type="button" className="tk-knop tk-knop-rand tk-knop-klein" onClick={() => openen()}>
          Hulp bij deze stap
        </button>

        {/* De enige keer dat de app uit zichzelf iets aanbiedt. Hij opent niets;
            hij vraagt het, en pas als je klikt gebeurt er iets. */}
        {melding && !open && (
          <div className="tk-hulpmelding" role="status">
            <button type="button" className="tk-hulpmelding-tekst" onClick={() => openen(melding.vraag)}>
              {melding.tekst}
            </button>
            <button
              type="button"
              className="tk-hulpmelding-sluiten"
              aria-label="Melding sluiten"
              onClick={() => onMeldingWeg && onMeldingWeg()}
            >
              ×
            </button>
          </div>
        )}
      </div>

      {open && (
        <div className="tk-hulppaneel" role="dialog" aria-label="Hulp bij deze stap">
          <div className="tk-hulppaneel-kop">
            <strong>Hulp bij deze stap</strong>
            <button type="button" className="tk-hulppaneel-sluiten" onClick={() => setOpen(false)}>
              Sluiten
            </button>
          </div>

          <div className="tk-hulppaneel-gesprek">
            {gesprek.map((bericht, i) => (
              <div key={i} className={`tk-bericht tk-bericht-${bericht.van}`}>
                <p>{bericht.tekst}</p>
                {bericht.knop && (
                  <button
                    type="button"
                    className="tk-knop tk-knop-klein"
                    style={{ marginTop: 10 }}
                    onClick={() => ga(bericht.knop.naar)}
                  >
                    {bericht.knop.label}
                  </button>
                )}
              </div>
            ))}
            <div ref={onderkant} />
          </div>

          <div className="tk-hulppaneel-voet">
            <div className="tk-hulpvoorbeelden">
              {vragen.map((v) => (
                <button key={v} type="button" className="tk-hulpvoorbeeld" onClick={() => stel(v)}>
                  {v}
                </button>
              ))}
            </div>
            <form
              className="tk-hulpinvoer"
              onSubmit={(e) => {
                e.preventDefault();
                stel(vraag);
              }}
            >
              <input
                ref={invoer}
                className="tk-invoer"
                value={vraag}
                onChange={(e) => setVraag(e.target.value)}
                placeholder="Stel je vraag"
                aria-label="Je vraag"
              />
              <button type="submit" className="tk-knop tk-knop-klein" disabled={!vraag.trim()}>
                Vraag
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
