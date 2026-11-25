// Leiderschapskompas — besloten pilot.
//
// Wat doe jij als leider wanneer het spannend wordt, en wat kan je team daarna
// zelf beter? Een deelnemer doorloopt twaalf situaties, kiest steeds een eerste
// aanpak, ziet dan één veranderde omstandigheid en kiest opnieuw. Daarna volgt
// een persoonlijk rapport met kompasfiguur en een praktijkproef van 30 dagen.
//
// Alles onder /app/leiderschap:
//   /                       overzicht: starten, hervatten, rapporten
//   /ronde/:id              de situaties doorlopen
//   /rapport/:id            het rapport (eigen, of gedeeld met jou als coach)
//   /voorbeelden            de drie fictieve voorbeeldrapporten
//   /beoordelen             casussen, regels en dekking (alleen de makers)
//
// Toegang: alleen wie op de pilotlijst staat, plus de makers. De regels in
// firestore.rules dwingen dat af; dit scherm laat het alleen netjes zien.

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, Navigate, Route, Routes, useNavigate, useParams } from "react-router-dom";
import { useApp } from "../../lib/app/AppContext";
import useToegang from "../../lib/app/leiderschap/useToegang";
import {
  bewaarAntwoorden,
  deelMetCoach,
  haalEigenRondes,
  haalGedeeldMetMij,
  haalRonde,
  rondAf,
  startRonde,
} from "../../lib/app/leiderschap/opslag";
import { HUIDIGE_VERSIE, versie } from "../../data/leiderschap";
import { VOORBEELDEN } from "../../data/leiderschap/voorbeelden";
import {
  aantalBeantwoord,
  isVolledig,
  optieVan,
  stelRapportSamen,
  volgendeStap,
  vraagtVervolg,
} from "../../lib/app/leiderschap/interpretatie";
import {
  LOOPTIJD_DAGEN,
  UITKOMSTEN,
  isTerugblikKlaar,
  standInEenZin,
} from "../../lib/app/experimenten";
import Rapport from "../../components/app/leiderschap/Rapport";
import KompasDot from "../../components/shared/KompasDot";
import LeiderschapBeoordelen from "./LeiderschapBeoordelen";
import "../../styles/leiderschap.css";

const datum = (w) => {
  if (!w) return "";
  const d = typeof w.toDate === "function" ? w.toDate() : new Date(w);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" });
};

function Laden({ tekst = "Even laden..." }) {
  return (
    <div className="tk-inhoud lk-laden">
      <KompasDot size={28} />
      <p className="tk-onderkop">{tekst}</p>
    </div>
  );
}

function Fout({ tekst }) {
  if (!tekst) return null;
  return <div className="tk-melding tk-melding-fout" role="alert">{tekst}</div>;
}

/* -------------------------------------------------------------- overzicht */

function Overzicht({ toegang }) {
  const { gebruiker, naam } = useApp();
  const navigeer = useNavigate();
  const v = versie();
  const [rondes, setRondes] = useState(null);
  const [gedeeld, setGedeeld] = useState([]);
  const [fout, setFout] = useState("");
  const [bezig, setBezig] = useState(false);

  useEffect(() => {
    let geldig = true;
    haalEigenRondes(gebruiker.uid)
      .then((r) => {
        if (geldig) setRondes(r);
      })
      .catch(() => {
        if (!geldig) return;
        setRondes([]);
        setFout("Je eerdere rondes konden niet worden opgehaald.");
      });
    if (toegang.coach) {
      haalGedeeldMetMij(gebruiker.email)
        .then((r) => {
          if (geldig) setGedeeld(r);
        })
        .catch(() => {});
    }
    return () => {
      geldig = false;
    };
  }, [gebruiker, toegang.coach]);

  const lopend = (rondes || []).find((r) => r.status === "bezig");
  const afgerond = (rondes || [])
    .filter((r) => r.status === "afgerond" && r.rapport)
    .sort((a, b) => (b.afgerondOp?.toMillis?.() || 0) - (a.afgerondOp?.toMillis?.() || 0));

  const begin = async () => {
    setBezig(true);
    setFout("");
    try {
      const id = await startRonde({ uid: gebruiker.uid, naam, versie: HUIDIGE_VERSIE });
      navigeer(`/app/leiderschap/ronde/${id}`);
    } catch {
      setFout("Starten lukte niet. Probeer het zo nog eens.");
      setBezig(false);
    }
  };

  const lopendeVersie = lopend ? versie(lopend.versie) : null;

  return (
    <div className="tk-inhoud lk-overzicht">
      <p className="lk-bovenregel">Besloten pilot</p>
      <h1 className="tk-kop">Leiderschapskompas</h1>
      <p className="tk-onderkop">{v.META.centraleVraag}</p>

      <Fout tekst={fout} />

      <div className="tk-kaart lk-intro">
        <h2>Zo werkt het</h2>
        <ol className="lk-stappen">
          <li><strong>12 herkenbare situaties.</strong> Je leest een korte werksituatie en kiest wat je waarschijnlijk als eerste zou doen.</li>
          <li><strong>Eén omstandigheid verandert.</strong> Minder tijd, nieuwe informatie of een ander mandaat. Je kiest opnieuw.</li>
          <li><strong>Je persoonlijke rapport.</strong> Een onderbouwde profielnaam, je kompas met drie ontwikkelkansen en één praktijkproef voor 30 dagen.</li>
        </ol>
        <p className="lk-fijn">
          Reken op ongeveer 20 minuten. Je antwoorden worden tussentijds opgeslagen; je kunt stoppen en later verdergaan, en tot je
          afrondt alles aanpassen. Je rapport is alleen voor jou. Je kiest zelf of je het deelt met een coach.
        </p>
        {rondes === null ? null : lopend ? (
          <div className="lk-hervat">
            <p>
              Je bent bezig: {aantalBeantwoord(lopendeVersie || v, lopend.antwoorden || {})} van de {v.SITUATIES.length} situaties beantwoord.
            </p>
            <Link className="tk-knop" to={`/app/leiderschap/ronde/${lopend.id}`}>Verder waar je was</Link>
          </div>
        ) : (
          <button type="button" className="tk-knop" onClick={begin} disabled={bezig}>
            {afgerond.length ? "Opnieuw doorlopen" : "Begin met de eerste situatie"}
          </button>
        )}
      </div>

      {afgerond.length > 0 && (
        <section className="tk-groep">
          <h2 className="tk-groep-kop">Jouw rapporten</h2>
          <ul className="lk-lijst">
            {afgerond.map((r) => (
              <li key={r.id}>
                <Link to={`/app/leiderschap/rapport/${r.id}`} className="tk-kaart lk-lijstitem">
                  <strong>{r.rapport.profiel.naam}</strong>
                  <span className="lk-fijn">
                    Afgerond op {datum(r.afgerondOp)}
                    {r.gedeeldMet ? ` · gedeeld met ${r.gedeeldMet}` : " · alleen voor jou"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {toegang.coach && (
        <section className="tk-groep">
          <h2 className="tk-groep-kop">Met jou gedeeld als coach</h2>
          {gedeeld.length === 0 ? (
            <p className="lk-fijn">Nog geen deelnemer heeft een rapport met je gedeeld.</p>
          ) : (
            <ul className="lk-lijst">
              {gedeeld.map((r) => (
                <li key={r.id}>
                  <Link to={`/app/leiderschap/rapport/${r.id}`} className="tk-kaart lk-lijstitem">
                    <strong>{r.naam || "Deelnemer"} — {r.rapport.profiel.naam}</strong>
                    <span className="lk-fijn">Gedeeld op {datum(r.gedeeldOp)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {(toegang.maker || toegang.coach) && (
        <section className="tk-groep">
          <h2 className="tk-groep-kop">Voor de pilot</h2>
          <ul className="lk-lijst">
            <li>
              <Link to="/app/leiderschap/voorbeelden" className="tk-kaart lk-lijstitem">
                <strong>Drie voorbeeldrapporten</strong>
                <span className="lk-fijn">Fictieve deelnemers: een duidelijk type, een andere aanpak bij tijdsdruk, een gemengd profiel.</span>
              </Link>
            </li>
            {toegang.maker && (
              <li>
                <Link to="/app/leiderschap/beoordelen" className="tk-kaart lk-lijstitem">
                  <strong>Beoordelen en beheren</strong>
                  <span className="lk-fijn">Casussen, stellingen, bronnen, interpretatieregels, dekking en de pilotlijst.</span>
                </Link>
              </li>
            )}
          </ul>
        </section>
      )}
    </div>
  );
}

/* -------------------------------------------------------------- doorlopen */

function Voortgangsbalk({ v, antwoorden, index }) {
  const klaar = aantalBeantwoord(v, antwoorden);
  return (
    <div className="lk-voortgang">
      <div className="lk-voortgang-tekst">
        <span>Situatie {Math.min(index + 1, v.SITUATIES.length)} van {v.SITUATIES.length}</span>
        <span>{klaar} beantwoord</span>
      </div>
      <div className="lk-voortgang-balk" role="progressbar" aria-valuemin={0} aria-valuemax={v.SITUATIES.length} aria-valuenow={klaar} aria-label="Voortgang">
        <span style={{ width: `${(klaar / v.SITUATIES.length) * 100}%` }} />
      </div>
    </div>
  );
}

function Opties({ situatie, gekozen, eerdere, onKies, legenda }) {
  return (
    <fieldset className="lk-opties">
      <legend className="lk-vraag">{legenda}</legend>
      {situatie.opties.map((o) => (
        <label key={o.id} className="lk-optie" data-gekozen={gekozen === o.id ? "ja" : undefined}>
          <input
            type="radio"
            name={`${situatie.id}-${legenda}`}
            value={o.id}
            checked={gekozen === o.id}
            onChange={() => onKies(o.id)}
          />
          <span className="lk-optie-letter" aria-hidden="true">{o.id}</span>
          <span className="lk-optie-tekst">
            {o.tekst}
            {eerdere === o.id && <span className="lk-eerdere">Je eerste keuze</span>}
          </span>
        </label>
      ))}
    </fieldset>
  );
}

function Doorlopen() {
  const { rondeId } = useParams();
  const { gebruiker } = useApp();
  const navigeer = useNavigate();
  const [ronde, setRonde] = useState(null);
  const [antwoorden, setAntwoorden] = useState({});
  const [stap, setStap] = useState(null);
  const [opslag, setOpslag] = useState("");
  const [fout, setFout] = useState("");
  const [afronden, setAfronden] = useState(false);
  const timer = useRef(null);
  const laatste = useRef({});

  useEffect(() => {
    let geldig = true;
    haalRonde(rondeId)
      .then((r) => {
        if (!geldig) return;
        if (!r || r.uid !== gebruiker.uid) return setRonde(false);
        setRonde(r);
        const a = r.antwoorden || {};
        setAntwoorden(a);
        laatste.current = a;
        const v = versie(r.versie);
        const volgende = v ? volgendeStap(v, a) : null;
        setStap(volgende || { index: 0, deel: "controle" });
      })
      .catch(() => geldig && setRonde(false));
    return () => {
      geldig = false;
    };
  }, [rondeId, gebruiker]);

  const v = ronde ? versie(ronde.versie) : null;

  // Tussentijds opslaan: kort na de laatste wijziging, en altijd bij weggaan.
  const bewaar = useCallback(
    (nieuw) => {
      laatste.current = nieuw;
      setOpslag("Opslaan...");
      clearTimeout(timer.current);
      timer.current = setTimeout(async () => {
        try {
          await bewaarAntwoorden(rondeId, laatste.current);
          setOpslag("Opgeslagen");
        } catch {
          setOpslag("");
          setFout("Je laatste antwoord is niet opgeslagen. Controleer je verbinding; je kunt gewoon verder.");
        }
      }, 500);
    },
    [rondeId]
  );

  useEffect(() => () => clearTimeout(timer.current), []);

  if (ronde === null) return <Laden />;
  if (ronde === false || !v) return <Navigate to="/app/leiderschap" replace />;
  if (ronde.status === "afgerond") return <Navigate to={`/app/leiderschap/rapport/${ronde.id}`} replace />;
  if (!stap) return <Laden />;

  const zet = (sid, velden) => {
    const nieuw = { ...antwoorden, [sid]: { ...(antwoorden[sid] || {}), ...velden } };
    setAntwoorden(nieuw);
    bewaar(nieuw);
  };

  const naar = (s) => {
    setStap(s);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (stap.deel === "controle") {
    const volledig = isVolledig(v, antwoorden);
    const rondAfNu = async () => {
      setAfronden(true);
      setFout("");
      try {
        clearTimeout(timer.current);
        const rapport = stelRapportSamen(v, antwoorden);
        await rondAf(rondeId, antwoorden, rapport);
        navigeer(`/app/leiderschap/rapport/${rondeId}`, { replace: true });
      } catch {
        setFout("Afronden lukte niet. Je antwoorden staan nog klaar; probeer het opnieuw.");
        setAfronden(false);
      }
    };

    return (
      <div className="tk-inhoud lk-doorlopen">
        <p className="lk-bovenregel">Leiderschapskompas</p>
        <h1 className="tk-kop">Controleer je antwoorden</h1>
        <p className="tk-onderkop">
          Je kunt elke situatie nog openen en aanpassen. Na afronden ligt je rapport vast en veranderen je antwoorden niet meer.
        </p>
        <Fout tekst={fout} />
        <ol className="lk-controle">
          {v.SITUATIES.map((s, i) => {
            const a = antwoorden[s.id] || {};
            const e = optieVan(s, a.eerste);
            const t = optieVan(s, a.tweede);
            return (
              <li key={s.id} className="tk-kaart lk-controle-item" data-open={!e || !t ? "ja" : undefined}>
                <div>
                  <strong>{i + 1}. {s.titel}</strong>
                  <p><span className="lk-label-klein">Eerst</span> {e ? `${e.id}. ${e.tekst}` : "Nog niet gekozen"}</p>
                  <p><span className="lk-label-klein">Daarna</span> {t ? `${t.id}. ${t.tekst}` : "Nog niet gekozen"}</p>
                </div>
                <button type="button" className="tk-knop tk-knop-rand tk-knop-klein" onClick={() => naar({ index: i, deel: "eerste" })}>
                  {e && t ? "Aanpassen" : "Invullen"}
                </button>
              </li>
            );
          })}
        </ol>
        <div className="lk-knoppen">
          <button type="button" className="tk-knop" onClick={rondAfNu} disabled={!volledig || afronden}>
            {afronden ? "Rapport wordt gemaakt..." : "Rond af en bekijk mijn rapport"}
          </button>
          {!volledig && <span className="lk-fijn">Nog niet alle situaties zijn beantwoord.</span>}
        </div>
      </div>
    );
  }

  const situatie = v.SITUATIES[stap.index];
  const a = antwoorden[situatie.id] || {};
  const dilemma = v.DILEMMAS.find((d) => d.id === situatie.dilemma);
  const verandering = v.VERANDERINGEN[situatie.verandering.soort];
  const laatsteSituatie = stap.index === v.SITUATIES.length - 1;

  const volgende = () => {
    if (stap.deel === "eerste") return naar({ index: stap.index, deel: "tweede" });
    const rest = volgendeStap(v, antwoorden);
    if (laatsteSituatie || !rest) return naar({ index: 0, deel: "controle" });
    // Gewoon door naar de volgende situatie; wie terugging om iets aan te
    // passen, gaat daarna verder in de volgorde.
    return naar({ index: stap.index + 1, deel: "eerste" });
  };
  const vorige = () => {
    if (stap.deel === "tweede") return naar({ index: stap.index, deel: "eerste" });
    if (stap.index > 0) return naar({ index: stap.index - 1, deel: "tweede" });
    return null;
  };

  const kanVerder = stap.deel === "eerste" ? Boolean(a.eerste) : Boolean(a.tweede);

  return (
    <div className="tk-inhoud lk-doorlopen">
      <Voortgangsbalk v={v} antwoorden={antwoorden} index={stap.index} />
      <Fout tekst={fout} />

      <article className="tk-kaart lk-situatie">
        <p className="lk-bovenregel">{dilemma.naam}</p>
        <h1 className="lk-situatie-titel">{situatie.titel}</h1>
        <p className="lk-situatie-tekst">{situatie.tekst}</p>

        {stap.deel === "eerste" ? (
          <Opties
            situatie={situatie}
            gekozen={a.eerste}
            onKies={(id) => zet(situatie.id, { eerste: id })}
            legenda="Wat zou jij waarschijnlijk als eerste doen?"
          />
        ) : (
          <>
            <div className="lk-verandering" role="note">
              <span className="lk-verandering-label">Er verandert iets · {verandering.label}</span>
              <p>{situatie.verandering.tekst}</p>
            </div>
            <Opties
              situatie={situatie}
              gekozen={a.tweede}
              eerdere={a.eerste}
              onKies={(id) => zet(situatie.id, { tweede: id })}
              legenda="Wat zou je nu doen?"
            />
            {a.tweede && vraagtVervolg(situatie, a) && (
              <label className="lk-toelichting">
                <span className="tk-label">{situatie.vervolgvraag.vraag}</span>
                <textarea
                  className="tk-tekstvak"
                  maxLength={600}
                  value={a.vervolg || ""}
                  onChange={(e) => zet(situatie.id, { vervolg: e.target.value })}
                  placeholder="Een paar woorden is genoeg."
                />
              </label>
            )}
            {a.tweede && situatie.opbrengstvraag && (
              <label className="lk-toelichting">
                <span className="tk-label">Wat moet jouw aanpak voor het team opleveren? <span className="tk-optioneel">(mag leeg)</span></span>
                <textarea
                  className="tk-tekstvak"
                  maxLength={600}
                  value={a.opbrengst || ""}
                  onChange={(e) => zet(situatie.id, { opbrengst: e.target.value })}
                  placeholder="Bijvoorbeeld: dat het team dit de volgende keer zelf oplost."
                />
              </label>
            )}
          </>
        )}
      </article>

      <div className="lk-knoppen lk-navigatie">
        <button type="button" className="tk-knop tk-knop-rand" onClick={vorige} disabled={stap.index === 0 && stap.deel === "eerste"}>
          Vorige
        </button>
        <span className="lk-opslag" aria-live="polite">{opslag}</span>
        <button type="button" className="tk-knop" onClick={volgende} disabled={!kanVerder}>
          {stap.deel === "eerste" ? "Verder" : laatsteSituatie ? "Naar het overzicht" : "Volgende situatie"}
        </button>
      </div>
      <p className="lk-overzichtlink">
        <button type="button" className="tk-tekstknop" onClick={() => naar({ index: 0, deel: "controle" })}>
          Bekijk al je antwoorden
        </button>
        {" · "}
        <Link to="/app/leiderschap" className="tk-tekstknop">Later verder</Link>
      </p>
    </div>
  );
}

/* ------------------------------------------------------------ rapportblokken */

function Proef({ ronde, rapport }) {
  const { experimenten = [], startExperiment, blikTerug } = useApp();
  const sleutel = `lk:${ronde.id}`;
  const experiment = experimenten.find((e) => e.situatieId === sleutel);
  const [uitkomst, setUitkomst] = useState("weet-nog-niet");
  const [tekst, setTekst] = useState("");
  const [bezig, setBezig] = useState(false);
  const [fout, setFout] = useState("");

  const start = async () => {
    setBezig(true);
    setFout("");
    try {
      await startExperiment({
        actie: rapport.proef.gedrag,
        situatieId: sleutel,
        situatieLabel: `Leiderschapskompas: ${rapport.proef.titel}`,
      });
    } catch {
      setFout("Starten lukte niet. Probeer het zo nog eens.");
    }
    setBezig(false);
  };

  const terug = async () => {
    setBezig(true);
    try {
      await blikTerug({ id: experiment.id, uitkomst, tekst });
    } catch {
      setFout("Opslaan lukte niet. Probeer het zo nog eens.");
    }
    setBezig(false);
  };

  return (
    <div className="lk-proefstand lk-geen-print">
      <Fout tekst={fout} />
      {!experiment && (
        <>
          <p className="lk-fijn">
            Start de proef om de {LOOPTIJD_DAGEN} dagen bij te houden. Na afloop vraagt de app wat je merkte. Niemand anders ziet je proef.
          </p>
          <button type="button" className="tk-knop" onClick={start} disabled={bezig}>Start mijn proef van {LOOPTIJD_DAGEN} dagen</button>
        </>
      )}
      {experiment && !experiment.terugblikOp && !isTerugblikKlaar(experiment) && (
        <p className="lk-proef-loopt"><strong>{standInEenZin(experiment)}</strong> Je proef loopt. Vergeet niet bij te houden wat je doet.</p>
      )}
      {experiment && isTerugblikKlaar(experiment) && (
        <div className="lk-terugblik">
          <p><strong>De {LOOPTIJD_DAGEN} dagen zijn om.</strong> Stel eerst je vraag aan twee collega's: “{rapport.proef.collegavraag}”</p>
          <div className="tk-standen" role="group" aria-label="Wat doe je ermee?">
            {UITKOMSTEN.map((u) => (
              <button key={u.id} type="button" className="tk-stand" aria-pressed={uitkomst === u.id} data-gekozen={uitkomst === u.id ? "ja" : undefined} onClick={() => setUitkomst(u.id)}>
                <strong>{u.label}</strong>
              </button>
            ))}
          </div>
          <label className="lk-toelichting">
            <span className="tk-label">Wat merkte je, en wat zeiden je collega's?</span>
            <textarea className="tk-tekstvak" maxLength={600} value={tekst} onChange={(e) => setTekst(e.target.value)} />
          </label>
          <button type="button" className="tk-knop" onClick={terug} disabled={bezig}>Bewaar mijn terugblik</button>
        </div>
      )}
      {experiment && experiment.terugblikOp && (
        <p className="lk-proef-loopt">
          <strong>Afgerond.</strong> {(UITKOMSTEN.find((u) => u.id === experiment.uitkomst) || {}).label}
          {experiment.tekst ? ` — ${experiment.tekst}` : ""}
        </p>
      )}
    </div>
  );
}

function Delen({ ronde, onGewijzigd }) {
  const [adres, setAdres] = useState("");
  const [akkoord, setAkkoord] = useState(false);
  const [bezig, setBezig] = useState(false);
  const [fout, setFout] = useState("");

  const deel = async (e) => {
    e.preventDefault();
    setBezig(true);
    setFout("");
    try {
      await deelMetCoach(ronde.id, adres);
      onGewijzigd();
    } catch {
      setFout("Delen lukte niet. Controleer of dit het e-mailadres is van een bevoegde coach in de pilot.");
    }
    setBezig(false);
  };

  const stop = async () => {
    setBezig(true);
    try {
      await deelMetCoach(ronde.id, null);
      onGewijzigd();
    } catch {
      setFout("Het delen stoppen lukte niet. Probeer het zo nog eens.");
    }
    setBezig(false);
  };

  return (
    <div className="lk-delen lk-geen-print">
      <Fout tekst={fout} />
      {ronde.gedeeldMet ? (
        <div className="lk-gedeeld">
          <p>Gedeeld met <strong>{ronde.gedeeldMet}</strong> sinds {datum(ronde.gedeeldOp)}.</p>
          <button type="button" className="tk-knop tk-knop-rand tk-knop-klein" onClick={stop} disabled={bezig}>Delen stoppen</button>
        </div>
      ) : (
        <form onSubmit={deel} className="lk-deelformulier">
          <p className="lk-fijn">
            Je rapport is privé. Ook Mijn Teamkompas kan het niet inzien. Je kunt het delen met één bevoegde coach uit de pilot; die
            ziet dan het hele rapport, inclusief je toelichtingen. Delen kun je altijd weer stoppen.
          </p>
          <label>
            <span className="tk-label">E-mailadres van je coach</span>
            <input className="tk-invoer" type="email" required value={adres} onChange={(e) => setAdres(e.target.value)} placeholder="naam@organisatie.nl" />
          </label>
          <label className="lk-akkoord">
            <input type="checkbox" checked={akkoord} onChange={(e) => setAkkoord(e.target.checked)} />
            <span>Ik wil dat deze coach mijn rapport en toelichtingen kan lezen.</span>
          </label>
          <button type="submit" className="tk-knop tk-knop-rand" disabled={!akkoord || !adres || bezig}>Deel met deze coach</button>
        </form>
      )}
    </div>
  );
}

function RapportPagina() {
  const { rondeId } = useParams();
  const { gebruiker } = useApp();
  const [ronde, setRonde] = useState(null);

  const laad = useCallback(() => {
    haalRonde(rondeId).then((r) => setRonde(r || false)).catch(() => setRonde(false));
  }, [rondeId]);

  useEffect(() => {
    laad();
  }, [laad]);

  if (ronde === null) return <Laden tekst="Je rapport ophalen..." />;
  if (ronde === false || !ronde.rapport) {
    return (
      <div className="tk-inhoud">
        <h1 className="tk-kop">Dit rapport is niet beschikbaar</h1>
        <p className="tk-onderkop">Het bestaat niet, het is nog niet afgerond, of het is niet met jou gedeeld.</p>
        <Link to="/app/leiderschap" className="tk-knop tk-knop-rand">Terug naar het overzicht</Link>
      </div>
    );
  }

  const eigen = ronde.uid === gebruiker.uid;

  const bovenaan = (
    <div className="lk-rapportacties lk-geen-print">
      <Link to="/app/leiderschap" className="tk-knop tk-knop-rand tk-knop-klein">Overzicht</Link>
      <button type="button" className="tk-knop tk-knop-rand tk-knop-klein" onClick={() => window.print()}>Printen of bewaren als pdf</button>
      {!eigen && <span className="lk-gedeeld-label">Met jou gedeeld door {ronde.naam || "een deelnemer"}</span>}
    </div>
  );

  return (
    <div className="tk-inhoud lk-rapportpagina">
      <Rapport
        rapport={ronde.rapport}
        meta={{ naam: ronde.naam, datum: datum(ronde.afgerondOp) }}
        bovenaan={bovenaan}
        proefActie={eigen ? <Proef ronde={ronde} rapport={ronde.rapport} /> : null}
      />
      {eigen && (
        <section className="tk-kaart lk-deelkaart lk-geen-print">
          <h2>Delen met je coach</h2>
          <Delen ronde={ronde} onGewijzigd={laad} />
        </section>
      )}
    </div>
  );
}

/* ------------------------------------------------------------ voorbeelden */

export function Voorbeelden() {
  const [keuze, setKeuze] = useState(VOORBEELDEN[0].id);
  const v = versie();
  const vb = VOORBEELDEN.find((x) => x.id === keuze);
  const rapport = useMemo(() => stelRapportSamen(v, vb.antwoorden), [v, vb]);

  return (
    <div className="tk-inhoud lk-rapportpagina">
      <div className="lk-geen-print">
        <p className="lk-bovenregel">Voorbeeldrapporten · fictief</p>
        <h1 className="tk-kop">Drie voorbeeldrapporten</h1>
        <p className="tk-onderkop">
          Berekend met dezelfde regels als bij een echte deelnemer (versie {v.META.id}). Een nieuwe versie van de regels verandert
          deze voorbeelden wel, maar nooit de rapporten van echte deelnemers.
        </p>
        <div className="tk-standen lk-tabs" role="tablist" aria-label="Kies een voorbeeld">
          {VOORBEELDEN.map((x, i) => (
            <button key={x.id} type="button" role="tab" className="tk-stand" aria-selected={keuze === x.id} data-gekozen={keuze === x.id ? "ja" : undefined} onClick={() => setKeuze(x.id)}>
              <strong>{i + 1}. {x.naam}</strong>
              <small>{x.toelichting}</small>
            </button>
          ))}
        </div>
      </div>
      <Rapport
        rapport={rapport}
        meta={{ naam: `${vb.naam} — ${vb.rol}`, datum: "voorbeeld" }}
        bovenaan={
          <div className="lk-rapportacties lk-geen-print">
            <Link to="/app/leiderschap" className="tk-knop tk-knop-rand tk-knop-klein">Overzicht</Link>
            <button type="button" className="tk-knop tk-knop-rand tk-knop-klein" onClick={() => window.print()}>Printen</button>
          </div>
        }
      />
    </div>
  );
}

/* ----------------------------------------------------------------- poort */

export default function Leiderschap() {
  const toegang = useToegang();

  if (!toegang.klaar) return <Laden />;
  if (!toegang.deelnemer && !toegang.maker) {
    return (
      <div className="tk-inhoud tk-smal">
        <h1 className="tk-kop">Leiderschapskompas</h1>
        <p className="tk-onderkop">
          Dit is een besloten pilot. Je hebt (nog) geen uitnodiging. Denk je dat dat niet klopt, neem dan contact op met Bozidar of Edmond.
        </p>
        <Link to="/app" className="tk-knop tk-knop-rand">Terug</Link>
      </div>
    );
  }

  return (
    <div className="lk-app">
      <Routes>
        <Route index element={<Overzicht toegang={toegang} />} />
        <Route path="ronde/:rondeId" element={<Doorlopen />} />
        <Route path="rapport/:rondeId" element={<RapportPagina />} />
        <Route
          path="voorbeelden"
          element={toegang.maker || toegang.coach ? <Voorbeelden /> : <Navigate to="/app/leiderschap" replace />}
        />
        <Route
          path="beoordelen"
          element={toegang.maker ? <LeiderschapBeoordelen /> : <Navigate to="/app/leiderschap" replace />}
        />
        <Route path="*" element={<Navigate to="/app/leiderschap" replace />} />
      </Routes>
    </div>
  );
}
