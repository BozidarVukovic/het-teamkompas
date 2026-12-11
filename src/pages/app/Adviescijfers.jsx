// Wat de adviezen doen -- alleen voor de makers.
//
// De adviessessies werden al bewaard en nergens bekeken: haalAdviessessies
// stond in de code zonder dat iets het aanriep. Dit scherm is dat ontbrekende
// stuk, en het beantwoordt één vraag: krijgen mensen steeds hetzelfde te lezen?
//
// Alleen bozidar@ en edmond@ komen hier. Dat staat ook in de databaseregels
// (isAdmin), dus dit scherm verbergen is niet de beveiliging maar de etalage
// ervan -- wie het adres intypt zonder die regels te passeren krijgt niets.
//
// Hier staat niets over wie een advies ging. Dat wordt nergens bewaard.

import { useEffect, useMemo, useState } from "react";
import { Navigate } from "react-router-dom";
import { useApp } from "../../lib/app/AppContext";
import { haalAdviessessies } from "../../lib/app/opslag";
import { geteld, haalHulpvragen } from "../../lib/app/hulpvragen";
import { cijfers as herkenningscijfers, haalHerkenningen } from "../../lib/app/herkenningscijfers";
import { situatie as situatieMet } from "../../data/app/situaties";
import { cijfers } from "../../lib/app/advies/gebruikscijfers";
import { situatie } from "../../data/app/situaties";
import "../../styles/adviescijfers.css";

const MAKERS = ["bozidar@mijnteamkompas.nl", "edmond@mijnteamkompas.nl"];

const procent = (deel) => `${Math.round(deel * 100)}%`;

// De labels van situaties zijn geschreven met de naam van een collega erin
// ("Feedback geven aan {naam}"). Hier is er geen collega, en die hoort hier
// ook nooit te komen.
const zonderNaam = (label) => String(label || "").replace(/\{naam\}/g, "een collega");

/** Een staaf die zich verhoudt tot de hoogste waarde in zijn eigen lijst. */
function Balk({ label, aantal, hoogste }) {
  const breedte = hoogste > 0 ? Math.max(2, Math.round((aantal / hoogste) * 100)) : 0;
  return (
    <li className="ac-rij">
      <span className="ac-label">{label}</span>
      <span className="ac-baan"><span className="ac-staaf" style={{ width: `${breedte}%` }} /></span>
      <span className="ac-aantal">{aantal}</span>
    </li>
  );
}

export default function Adviescijfers() {
  const { gebruiker } = useApp();
  const email = String((gebruiker && gebruiker.email) || "").toLowerCase();
  const magHier = MAKERS.includes(email);

  const [sessies, setSessies] = useState(null);
  const [fout, setFout] = useState("");
  const [hulpvragen, setHulpvragen] = useState(null);
  const [herkenningen, setHerkenningen] = useState(null);

  useEffect(() => {
    if (!magHier) return;
    let geldig = true;
    haalAdviessessies()
      .then((lijst) => { if (geldig) setSessies(lijst); })
      .catch((err) => { if (geldig) setFout(err.message || "De cijfers konden niet worden geladen."); });
    return () => { geldig = false; };
  }, [magHier]);

  // De vragen die de hulpchat niet kon beantwoorden. Mislukt dit, dan zeggen we
  // dat op die plek; het mag de rest van dit scherm niet tegenhouden.
  useEffect(() => {
    if (!magHier) return undefined;
    let geldig = true;
    haalHulpvragen()
      .then((lijst) => { if (geldig) setHulpvragen(lijst); })
      .catch(() => { if (geldig) setHulpvragen([]); });
    return () => { geldig = false; };
  }, [magHier]);

  const gemist = useMemo(() => (hulpvragen ? geteld(hulpvragen) : null), [hulpvragen]);

  // Hoe vaak de adviseur bij Samenwerken een getypte vraag thuisbracht. Geen
  // tekst, geen personen; zie herkenningscijfers.js.
  useEffect(() => {
    if (!magHier) return undefined;
    let geldig = true;
    haalHerkenningen()
      .then((lijst) => { if (geldig) setHerkenningen(lijst); })
      .catch(() => { if (geldig) setHerkenningen([]); });
    return () => { geldig = false; };
  }, [magHier]);

  const herkend = useMemo(
    () => (herkenningen ? herkenningscijfers(herkenningen) : null),
    [herkenningen]
  );

  const uit = useMemo(() => (sessies ? cijfers(sessies) : null), [sessies]);

  if (!magHier) return <Navigate to="/app" replace />;

  return (
    <div className="tk-inhoud">
      <h1 className="tk-kop">Wat de adviezen doen</h1>
      <p className="tk-onderkop">
        Alleen zichtbaar voor de makers. Hier staat nooit over wie een advies ging.
      </p>

      {fout && <p role="alert">{fout}</p>}
      {!uit && !fout && <p className="tk-onderkop">Even laden...</p>}

      {uit && uit.aantal === 0 && (
        <div className="tk-kaart"><p>Er is nog geen enkel advies opgevraagd.</p></div>
      )}

      {/* De vraagingang bij Samenwerken. De maat die telt is niet of hij iets
          voorstelde, maar of de gebruiker daar ook mee verderging. */}
      <div className="tk-kaart">
        <h2>Brengt de adviseur een vraag thuis?</h2>
        {!herkend && <p className="tk-fijn" style={{ marginBottom: 0 }}>Even laden...</p>}
        {herkend && herkend.totaal === 0 && (
          <p style={{ marginBottom: 0 }}>
            Er is nog geen vraag in eigen woorden gesteld. Dit vult zich zodra de vraagingang bij
            een team aanstaat en iemand hem gebruikt.
          </p>
        )}
        {herkend && herkend.totaal > 0 && <>
          <ul className="ac-kerncijfers">
            <li><strong>{herkend.totaal}</strong> vragen</li>
            <li><strong>{procent(herkend.raak)}</strong> leidde tot een situatie</li>
            <li><strong>{herkend.perUitkomst.duidelijk}</strong> meteen raak</li>
            <li><strong>{herkend.perUitkomst.keuze}</strong> via een keuze</li>
            <li><strong>{herkend.perUitkomst.lijst}</strong> naar de lijst</li>
            <li><strong>{herkend.doorgevraagd}</strong> keer doorgevraagd</li>
          </ul>
          <p className="tk-fijn">
            Naar de lijst betekent dat de adviseur het niet thuisbracht. Loopt dat getal op, dan
            missen er vraagvarianten in <code>vraagherkenning.js</code>, niet in de situaties zelf.
          </p>
          {herkend.situaties.length > 0 && (
            <ul className="ac-lijst">
              {herkend.situaties.map((s) => (
                <Balk
                  key={s.id}
                  label={(situatieMet(s.id) || {}).label || s.id}
                  aantal={s.aantal}
                  hoogste={herkend.situaties[0].aantal}
                />
              ))}
            </ul>
          )}
        </>}
      </div>

      {/* De hulpchat is weg, dus deze lijst groeit niet meer. Hij blijft staan
          omdat het de enige vastlegging is van wat mensen werkelijk wilden
          weten -- en dat is bij het schrijven van schermteksten nog altijd het
          nuttigste wat we hebben. */}
      <div className="tk-kaart">
        <h2>Wat mensen aan de hulpchat vroegen</h2>
        {!gemist && <p className="tk-fijn" style={{ marginBottom: 0 }}>Even laden...</p>}
        {gemist && gemist.length === 0 && (
          <p style={{ marginBottom: 0 }}>
            Geen vragen vastgelegd. De hulpchat is weg, dus er komen er ook geen meer bij.
          </p>
        )}
        {gemist && gemist.length > 0 && <>
          <p className="tk-fijn">
            {gemist.length} {gemist.length === 1 ? "vraag" : "verschillende vragen"} zonder antwoord.
            Hier staat geen naam bij en er is geen weg terug naar wie het vroeg.
          </p>
          <ul className="ac-lijst">
            {gemist.slice(0, 40).map((v) => (
              <li key={v.vraag} className="ac-rij">
                <span className="ac-label">
                  {v.vraag}
                  {v.schermen.length > 0 && (
                    <span className="tk-fijn"> &middot; {v.schermen.join(", ")}</span>
                  )}
                </span>
                <span className="ac-aantal">{v.aantal}</span>
              </li>
            ))}
          </ul>
        </>}
      </div>

      {uit && uit.aantal > 0 && <>
        {!uit.genoegOmIetsTeZeggen && (
          <div className="tk-kaart">
            <p style={{ margin: 0 }}>
              <strong>{uit.aantal} {uit.aantal === 1 ? "advies" : "adviezen"} tot nu toe.</strong> Te weinig om
              een percentage serieus te nemen. De getallen staan er wel, maar lees ze als
              losse gevallen en niet als een patroon.
            </p>
          </div>
        )}

        <div className="tk-kaart">
          <h2>Gebruik</h2>
          <ul className="ac-kerncijfers">
            <li><strong>{uit.aantal}</strong> adviezen</li>
            <li><strong>{uit.gebruikers.gebruikers}</strong> mensen</li>
            <li><strong>{uit.gebruikers.gemiddeld.toFixed(1)}</strong> gemiddeld per persoon</li>
            <li><strong>{uit.gebruikers.voorbijVier}</strong> {uit.gebruikers.voorbijVier === 1 ? "persoon" : "mensen"} boven de vier</li>
          </ul>
          <p className="tk-fijn" style={{ marginBottom: 0 }}>
            Boven de vier adviezen over dezelfde collega is alles wat volgt een herschikking
            van wat iemand al las. Wie daar niet komt, merkt van herhaling niets.
          </p>
        </div>

        <div className="tk-kaart">
          <h2>Herhaling</h2>
          {uit.herhaling.gemeten === 0 ? (
            <p style={{ marginBottom: 0 }}>
              Nog geen advies met blokken erbij opgeslagen. Dit vult zich vanaf nu.
            </p>
          ) : <>
            <p>
              <strong>{procent(uit.herhaling.aandeel)}</strong> van de adviezen
              ({uit.herhaling.herhaald} van {uit.herhaling.gemeten}) bevatte geen enkel punt dat
              die persoon niet eerder al had gezien.
            </p>
            <p className="tk-fijn" style={{ marginBottom: 0 }}>
              Dit is een bovengrens. Twee collega&apos;s die op elkaar lijken leveren terecht
              dezelfde blokken op, en dat telt hier mee als herhaling. Wat eronder staat --
              hoe vaak iemand zelf zei dat hij het al kende -- is niet voor tweeërlei uitleg vatbaar.
            </p>
          </>}
        </div>

        <div className="tk-kaart">
          <h2>Wat mensen ervan vonden</h2>
          <ul className="ac-kerncijfers">
            <li><strong>{uit.oordelen.bruikbaar}</strong> hier kan ik mee verder</li>
            <li><strong>{uit.oordelen.bekend}</strong> dit kende ik al</li>
            <li><strong>{uit.oordelen.niet}</strong> niet bruikbaar</li>
            <li><strong>{uit.oordelen.geen}</strong> geen oordeel</li>
          </ul>
          {uit.toelichtingen.length > 0 && <>
            <h3 className="tk-label" style={{ marginTop: 18 }}>Wat er miste</h3>
            <ul className="ac-toelichtingen">
              {uit.toelichtingen.map((t, i) => (
                <li key={i}>&ldquo;{t.tekst}&rdquo;{t.situatieId && <span className="tk-fijn"> — {t.situatieId}</span>}</li>
              ))}
            </ul>
          </>}
        </div>

        {uit.blokken.length > 0 && (
          <div className="tk-kaart">
            <h2>Welke teksten blijven rondgaan</h2>
            <p className="tk-fijn">
              Twaalf teksten vullen alle adviezen. Staat er één ver bovenaan, dan is dat de
              zin die iedereen uit zijn hoofd kent.
            </p>
            <ul className="ac-lijst">
              {uit.blokken.map((b) => (
                <Balk key={b.id} label={b.id} aantal={b.aantal} hoogste={uit.blokken[0].aantal} />
              ))}
            </ul>
          </div>
        )}

        {uit.situaties.length > 0 && (
          <div className="tk-kaart">
            <h2>Welke vragen mensen stellen</h2>
            <ul className="ac-lijst">
              {uit.situaties.map((s) => (
                <Balk
                  key={s.id}
                  label={zonderNaam((situatie(s.id) || {}).label) || s.id}
                  aantal={s.aantal}
                  hoogste={uit.situaties[0].aantal}
                />
              ))}
            </ul>
          </div>
        )}
      </>}
    </div>
  );
}
