// Hulp bij deze stap.
//
// Een paneel naast het scherm waarin je een vraag kunt typen over deze
// omgeving. De antwoorden komen uit de app zelf; zie hulpchat.js voor waarom
// daar geen taalmodel achter zit.
//
// Het paneel staat in de schil en dus op elk scherm. Dat is met opzet: iemand
// die bij zijn profiel staat en zich afvraagt hoe advies vragen werkt, hoort
// daar antwoord op te krijgen zonder eerst ergens anders heen te moeten. Het
// scherm waar je staat bepaalt alleen de openingszin, de voorbeelden, en welk
// antwoord bij twijfel voorgaat.
//
// Het paneel staat naast de inhoud en niet eroverheen: je stelt een vraag over
// het scherm waar je op kijkt, dus dat scherm moet zichtbaar blijven. Op een
// telefoon past dat niet, daar schuift hij van onderen omhoog met een sluitknop
// die je met je duim kunt raken.

import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useApp } from "../../lib/app/AppContext";
import { bepaalVoortgang } from "../../lib/app/voortgang";
import { beantwoord, begroeting, maakContext, voorbeeldvragen } from "../../lib/app/hulpchat";
import {
  abonneer, kennismaking, meldSchermwissel, meldStilstand, meldVoortgang, staatStil, toonMelding,
} from "../../lib/app/hulpchatTrigger";
import { meldOnbeantwoord } from "../../lib/app/hulpvragen";
import { MAX_VRAAG, stuurVraagAanMakers } from "../../lib/app/vraagAanMakers";

/** Van het adres naar het scherm waar de chat vanuit redeneert. */
export function schermVan(pad, doen = "") {
  const stuk = String(pad || "").replace(/^\/app\/?/, "").split("/")[0];
  if (stuk === "profiel") return doen === "gedeeld" ? "delen" : "profiel";
  if (!stuk) return "start";
  return stuk;
}

export default function Hulpchat() {
  const { kenmerken, actiefTeam, handleiding, ikBegeleid, naam } = useApp();
  const locatie = useLocation();
  const [zoek] = useSearchParams();
  const navigeer = useNavigate();

  const [open, setOpen] = useState(false);
  const [vraag, setVraag] = useState("");
  const [gesprek, setGesprek] = useState([]);
  const [melding, setMelding] = useState(null);

  // De weg naar een mens. Staat dicht tot iemand hem opent, want het eerste
  // antwoord hoort uit de omgeving zelf te komen; dit is wat daarna overblijft.
  const [naarOns, setNaarOns] = useState(false);
  const [onzeVraag, setOnzeVraag] = useState("");
  const [verstuurd, setVerstuurd] = useState(false);
  const [versturen, setVersturen] = useState(false);
  const [stuurFout, setStuurFout] = useState("");
  const invoer = useRef(null);
  const onderkant = useRef(null);

  const scherm = schermVan(locatie.pathname, zoek.get("doen") || "");
  const voortgang = useMemo(
    () => bepaalVoortgang({ kenmerken, actiefTeam, handleiding, ikBegeleid }),
    [kenmerken, actiefTeam, handleiding, ikBegeleid]
  );
  const context = maakContext({
    voortgang,
    scherm,
    teamNaam: (actiefTeam && actiefTeam.teamNaam) || "",
  });
  const vragen = voorbeeldvragen(context);

  // Een scherm kan het paneel vragen iets aan te bieden; zie hulpchatTrigger.js.
  useEffect(() => abonneer(setMelding), []);

  const opslag = typeof window === "undefined" ? null : window.sessionStorage;
  const blijvend = typeof window === "undefined" ? null : window.localStorage;

  // Bij binnenkomst: eerst de kennismaking, want die is er maar één keer.
  // Daarna de stilstand, want dat is het concreetste signaal dat er is.
  useEffect(() => {
    if (kennismaking(blijvend)) {
      toonMelding({
        tekst: "Loop je ergens op vast? Vraag het me hier.",
        vraag: "Waar kun je me mee helpen?",
      });
      return;
    }
    const laatste = (kenmerken || [])
      .map((k) => k.laatstBevestigdOp)
      .filter(Boolean)
      .sort()
      .pop();
    if (staatStil({ compleet: voortgang.compleet, laatsteWijziging: laatste }) && meldStilstand(opslag)) {
      toonMelding({
        tekst: "Je profiel staat al een tijdje stil. Zal ik je de volgende stap laten zien?",
        vraag: "Waar ga ik verder?",
      });
    }
    // Eén keer bij binnenkomst; daarna doen de andere patronen hun werk.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Een paar schermen langs zonder dat er iets verandert is zoeken zonder
  // vinden. Verandert er wel iets, dan gaat de teller terug naar nul.
  const nagelopen = voortgang.nagelopen;
  const vorigeVoortgang = useRef(nagelopen);
  useEffect(() => {
    if (nagelopen !== vorigeVoortgang.current) {
      vorigeVoortgang.current = nagelopen;
      meldVoortgang(opslag);
      return;
    }
    if (meldSchermwissel(opslag)) {
      toonMelding({
        tekst: "Zoek je iets? Ik kan je de weg wijzen.",
        vraag: "Waar kun je me mee helpen?",
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locatie.pathname, nagelopen]);

  const stel = (tekst) => {
    const schoon = String(tekst || "").trim();
    if (!schoon) return;
    const antwoord = beantwoord(schoon, context);
    setGesprek((eerder) => [
      ...eerder,
      { van: "jij", tekst: schoon },
      {
        van: "chat",
        tekst: antwoord.tekst,
        knop: antwoord.knop || null,
        verder: antwoord.verder || [],
      },
    ]);
    setVraag("");
    // Wat we niet konden beantwoorden, is wat de bibliotheek nog mist. En het
    // is precies wat iemand straks aan ons zou willen vragen, dus het staat
    // vast klaar in het veld daarvoor.
    if (antwoord.onzeker) {
      meldOnbeantwoord({ vraag: schoon, scherm, gevonden: antwoord.id });
      setOnzeVraag((eerder) => eerder || schoon);
    }
  };

  const openen = (eersteVraag = null) => {
    setOpen(true);
    setMelding(null);
    setGesprek((eerder) =>
      eerder.length ? eerder : [{ van: "chat", tekst: begroeting(context) }]
    );
    if (eersteVraag) stel(eersteVraag);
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

  const ga = (knop) => {
    if (knop.extern) {
      if (typeof window !== "undefined") window.open(knop.naar, "_blank", "noreferrer");
      return;
    }
    setOpen(false);
    navigeer(knop.naar);
  };

  return (
    <>
      {/* Eén ding tegelijk boven de pagina.
          De melding stond eerst bóven de knop, en dan zweefden er twee dingen
          over de inhoud -- met de navigatiebalk eronder waren dat drie lagen
          die tekst afdekten. De melding is zelf al een knop die hetzelfde
          paneel opent, dus hij vervangt de knop zolang hij er staat; het
          kruisje brengt hem terug. */}
      <div className="tk-hulpknop">
        {melding && !open ? (
          /* De enige keer dat de app uit zichzelf iets aanbiedt. Hij opent
             niets; hij vraagt het, en pas als je klikt gebeurt er iets. */
          <div className="tk-hulpmelding" role="status">
            <button type="button" className="tk-hulpmelding-tekst" onClick={() => openen(melding.vraag)}>
              {melding.tekst}
            </button>
            <button
              type="button"
              className="tk-hulpmelding-sluiten"
              aria-label="Melding sluiten"
              onClick={() => setMelding(null)}
            >
              ×
            </button>
          </div>
        ) : (
          <button type="button" className="tk-knop tk-knop-rand tk-knop-klein" onClick={() => openen()}>
            Hulp bij deze stap
          </button>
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
                    onClick={() => ga(bericht.knop)}
                  >
                    {bericht.knop.label}
                    {bericht.knop.extern && <span className="tk-visueel-verborgen">, opent in een nieuw tabblad</span>}
                  </button>
                )}
                {/* Elk antwoord eindigt bij een volgende vraag, niet bij een punt. */}
                {(bericht.verder || []).length > 0 && (
                  <p className="tk-hulpverder-kop">Verder vragen</p>
                )}
                {(bericht.verder || []).length > 0 && (
                  <div className="tk-hulpverder">
                    {bericht.verder.map((v) => (
                      <button key={v} type="button" className="tk-hulpvoorbeeld" onClick={() => stel(v)}>
                        {v}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div ref={onderkant} />
          </div>

          <div className="tk-hulppaneel-voet">
            {/* Alleen aan het begin. Zodra er een gesprek loopt nemen de
                vervolgvragen in het antwoord het over, en twee rijen vragen
                naast elkaar las als twee menu's die niets met elkaar te maken
                hadden. */}
            {!gesprek.some((b) => b.van === "jij") && (
              <div className="tk-hulpvoorbeelden">
                {vragen.map((v) => (
                  <button key={v} type="button" className="tk-hulpvoorbeeld" onClick={() => stel(v)}>
                    {v}
                  </button>
                ))}
              </div>
            )}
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
            <p className="tk-hulpvoetnoot">
              Weet ik het antwoord niet, dan bewaren we je vraag zonder je naam, om de hulp te
              verbeteren.
            </p>

            {/* Wat deze omgeving niet weet, weten wij misschien wel. */}
            {!naarOns && !verstuurd && (
              <button type="button" className="tk-tekstknop" onClick={() => setNaarOns(true)}>
                Kom je er niet uit? Stel je vraag aan ons
              </button>
            )}

            {naarOns && !verstuurd && (
              <form
                className="tk-hulpnaarons"
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (versturen) return;
                  setVersturen(true);
                  setStuurFout("");
                  try {
                    await stuurVraagAanMakers({
                      vraag: onzeVraag,
                      scherm,
                      teamNaam: (actiefTeam && actiefTeam.teamNaam) || "",
                      naam,
                    });
                    setVerstuurd(true);
                  } catch (err) {
                    setStuurFout(
                      (err && err.message) || "Het versturen is niet gelukt. Probeer het zo nog eens."
                    );
                  }
                  setVersturen(false);
                }}
              >
                <label className="tk-label" htmlFor="tk-naarons">Je vraag aan Bozidar en Ed</label>
                <textarea
                  id="tk-naarons"
                  className="tk-tekstvak"
                  rows={3}
                  maxLength={MAX_VRAAG}
                  value={onzeVraag}
                  onChange={(e) => setOnzeVraag(e.target.value)}
                  placeholder="Waar loop je tegenaan?"
                />
                <p className="tk-hulpvoetnoot">
                  Je naam en e-mailadres gaan mee, anders kunnen we niet antwoorden. Je teamgenoten
                  zien hier niets van.
                </p>
                {stuurFout && <p className="tk-hulpvoetnoot" role="alert">{stuurFout}</p>}
                <div className="tk-knoppen" style={{ marginTop: 8 }}>
                  <button type="submit" className="tk-knop tk-knop-klein" disabled={versturen || onzeVraag.trim().length < 5}>
                    {versturen ? "Bezig..." : "Versturen"}
                  </button>
                  <button
                    type="button"
                    className="tk-knop tk-knop-rand tk-knop-klein"
                    onClick={() => setNaarOns(false)}
                  >
                    Laat maar
                  </button>
                </div>
              </form>
            )}

            {verstuurd && (
              <p className="tk-hulpvoetnoot">
                <span aria-hidden="true">✓</span> Verstuurd. We antwoorden op het adres waarmee je
                inlogt.
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
