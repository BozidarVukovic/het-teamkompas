// Leiderschapskompas — beoordelen en beheren (alleen de makers).
//
// Eén plek waar Bozidar en Edmond de hele methode kunnen nalopen: de
// casussen met hun stellingen en bronnen, wat elke optie aan gedrag
// vertegenwoordigt, de interpretatieregels, de dekking (heeft elke aanpak
// evenveel kansen?), de kansenbibliotheek en de pilotlijst.
//
// Wat hier staat komt rechtstreeks uit src/data/leiderschap/v1.js. Er is
// geen aparte kopie die kan gaan afwijken.

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { versie } from "../../data/leiderschap";
import { dekking } from "../../lib/app/leiderschap/interpretatie";
import { ROLLEN, haalPilotlijst, verwijderPilotlid, zetPilotlid } from "../../lib/app/leiderschap/opslag";

const MOMENT = {
  eerste: "als eerste keuze",
  beide: "als eerste of tweede keuze (een situatie telt één keer)",
  bleef: "als eerste én tweede keuze (bleef erbij na de verandering)",
  wisselNaar: "als tweede keuze, na een wissel",
  wisselWeg: "als eerste keuze, waarna gewisseld werd",
};

function aanleidingInWoorden(v, a) {
  const typen = a.typen.map((t) => v.TYPEN[t].naam).join(" of ");
  const delen = [`${typen} gekozen ${MOMENT[a.moment]}`];
  if (a.waarOptie) delen.push(`in situaties waar ook ${v.TYPEN[a.waarOptie].naam.toLowerCase()} een optie was`);
  if (a.waarOptieEen) delen.push(`in situaties waar ook ${a.waarOptieEen.map((t) => v.TYPEN[t].naam.toLowerCase()).join(" of ")} een optie was`);
  if (a.situaties) delen.push(`alleen in ${a.situaties.join(", ")}`);
  if (a.verandering) delen.push(`bij verandering: ${a.verandering.join(", ")}`);
  if (a.ookWisselNaar) delen.push("plus elke situatie waarin naar dit type werd gewisseld");
  if (a.ookWisselWeg) delen.push("plus elke situatie waarin van dit type werd weggewisseld");
  return delen.join("; ");
}

function Pilotlijst() {
  const [lijst, setLijst] = useState(null);
  const [email, setEmail] = useState("");
  const [naam, setNaam] = useState("");
  const [rol, setRol] = useState("deelnemer");
  const [melding, setMelding] = useState(null);

  const laad = () => haalPilotlijst().then(setLijst).catch(() => setLijst([]));
  useEffect(() => {
    laad();
  }, []);

  const voegToe = async (e) => {
    e.preventDefault();
    setMelding(null);
    try {
      await zetPilotlid({ email, naam, rol });
      setMelding({ goed: true, tekst: `${email} staat op de pilotlijst. Stuur de uitnodiging met de link hieronder.` });
      setEmail("");
      setNaam("");
      laad();
    } catch (fout) {
      setMelding({ goed: false, tekst: fout.message || "Toevoegen lukte niet." });
    }
  };

  const weg = async (adres) => {
    if (!window.confirm(`${adres} van de pilotlijst halen? Eerder gemaakte rapporten blijven van de deelnemer.`)) return;
    await verwijderPilotlid(adres);
    laad();
  };

  const link = `${window.location.origin}/app/leiderschap`;

  return (
    <section className="tk-kaart" id="pilot">
      <h2>Pilotlijst: wie mag meedoen</h2>
      <p>
        Uitnodigen gaat in twee stappen: zet het e-mailadres hier op de lijst, en stuur de deelnemer de link{" "}
        <code className="tk-code">{link}</code>. Wie nog geen account heeft, logt in met een e-maillink op hetzelfde adres. Een
        bevoegde coach kan rapporten lezen die een deelnemer bewust met hem deelt.
      </p>
      {melding && (
        <div className={`tk-melding ${melding.goed ? "tk-melding-goed" : "tk-melding-fout"}`} role="status">{melding.tekst}</div>
      )}
      <form onSubmit={voegToe} className="lk-pilotformulier">
        <input className="tk-invoer" type="email" required placeholder="e-mailadres" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="E-mailadres" />
        <input className="tk-invoer" placeholder="naam (optioneel)" value={naam} onChange={(e) => setNaam(e.target.value)} aria-label="Naam" />
        <select className="tk-invoer" value={rol} onChange={(e) => setRol(e.target.value)} aria-label="Rol">
          {ROLLEN.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
        </select>
        <button type="submit" className="tk-knop">Toevoegen</button>
      </form>
      {lijst === null ? (
        <p className="lk-fijn">Lijst ophalen...</p>
      ) : lijst.length === 0 ? (
        <p className="lk-fijn">Nog niemand op de lijst. Jullie twee hebben altijd toegang.</p>
      ) : (
        <div className="lk-tabel-wrap">
          <table className="lk-tabel">
            <thead><tr><th>E-mail</th><th>Naam</th><th>Rol</th><th /></tr></thead>
            <tbody>
              {lijst.map((p) => (
                <tr key={p.email}>
                  <td>{p.email}</td>
                  <td>{p.naam || "—"}</td>
                  <td>{p.rol === "coach" ? "Coach" : "Deelnemer"}</td>
                  <td><button type="button" className="tk-tekstknop" onClick={() => weg(p.email)}>Verwijderen</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default function LeiderschapBeoordelen() {
  const v = versie();
  const { rijen, perLetter } = dekking(v);

  return (
    <div className="tk-inhoud lk-beoordelen">
      <p className="lk-bovenregel">Voor Bozidar en Edmond</p>
      <h1 className="tk-kop">Leiderschapskompas beoordelen</h1>
      <p className="tk-onderkop">
        Versie <strong>{v.META.id}</strong>, vastgesteld op {v.META.vastgesteldOp}. Alles hieronder komt uit
        <code className="tk-code"> src/data/leiderschap/v1.js</code>. Een aanpassing is een nieuwe versie: eerder afgeronde rapporten
        veranderen daardoor niet.
      </p>

      <nav className="lk-inhoudsopgave" aria-label="Inhoud">
        <a href="#pilot">Pilotlijst</a>
        <a href="#regels">Interpretatieregels</a>
        <a href="#dekking">Dekking</a>
        <a href="#situaties">Twaalf situaties</a>
        <a href="#kansen">Kansenbibliotheek</a>
        <Link to="/app/leiderschap/voorbeelden">Voorbeeldrapporten</Link>
      </nav>

      <Pilotlijst />

      <section className="tk-kaart" id="regels">
        <h2>Interpretatieregels</h2>
        <ul className="lk-regels">
          {v.REGELS_UITLEG.map((r) => (
            <li key={r.id}><strong>{r.id} · {r.titel}.</strong> {r.tekst}</li>
          ))}
        </ul>
        <details>
          <summary>De getallen (REGELS)</summary>
          <div className="lk-tabel-wrap">
            <table className="lk-tabel">
              <tbody>
                {Object.entries(v.REGELS).map(([k, w]) => (
                  <tr key={k}><th scope="row"><code>{k}</code></th><td>{String(w)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </section>

      <section className="tk-kaart" id="dekking">
        <h2>Dekking: heeft elke aanpak vergelijkbare kansen?</h2>
        <p>Elke aanpak hoort in 8 van de 12 situaties als optie voor te komen, in minstens 4 dilemma's. De tests bewaken dit.</p>
        <div className="lk-tabel-wrap">
          <table className="lk-tabel lk-matrix">
            <thead>
              <tr>
                <th scope="col">Aanpak</th>
                {v.SITUATIES.map((s) => <th key={s.id} scope="col" title={s.titel}>{s.id.replace("S", "")}</th>)}
                <th scope="col">Kansen</th>
                <th scope="col">Dilemma's</th>
                <th scope="col">Tijd / info / mandaat</th>
              </tr>
            </thead>
            <tbody>
              {rijen.map((r) => (
                <tr key={r.type}>
                  <th scope="row">{r.naam}</th>
                  {v.SITUATIES.map((s) => {
                    const o = s.opties.find((x) => x.type === r.type);
                    return <td key={s.id} className={o ? "lk-aan" : ""}>{o ? o.id : ""}</td>;
                  })}
                  <td>{r.kansen}</td>
                  <td>{r.dilemmas}</td>
                  <td>{r.perVerandering.tijd} / {r.perVerandering.informatie} / {r.perVerandering.mandaat}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="lk-fijn">
          Spreiding over de letters (geen aanpak heeft een vaste plek):{" "}
          {Object.entries(perLetter).map(([letter, typen]) => `${letter}: ${Object.entries(typen).map(([t, n]) => `${t}${n}`).join(" ")}`).join(" · ")}
        </p>
      </section>

      <section id="situaties">
        <h2 className="tk-groep-kop">Twaalf situaties</h2>
        {v.SITUATIES.map((s, i) => {
          const dilemma = v.DILEMMAS.find((d) => d.id === s.dilemma);
          return (
            <article key={s.id} className="tk-kaart lk-casus">
              <p className="lk-bovenregel">{s.id} · {dilemma.naam} · verandering: {v.VERANDERINGEN[s.verandering.soort].label.toLowerCase()}</p>
              <h3>{i + 1}. {s.titel}</h3>
              <p>{s.tekst}</p>
              <p><strong>Centraal dilemma.</strong> {s.centraal}</p>
              <p>
                <strong>Ontleend aan:</strong>{" "}
                {s.bronnen.map((b, j) => (
                  <span key={b}>{j > 0 && " · "}<a href={`/blog/${b}`} target="_blank" rel="noreferrer">{v.ARTIKELEN[b]}</a></span>
                ))}
              </p>
              <div className="lk-tabel-wrap">
                <table className="lk-tabel lk-optietabel">
                  <thead><tr><th>Optie</th><th>Gedrag</th><th>Stelling</th><th>Voordeel</th><th>Afweging</th></tr></thead>
                  <tbody>
                    {s.opties.map((o) => (
                      <tr key={o.id}>
                        <th scope="row">{o.id}</th>
                        <td>{v.TYPEN[o.type].naam}</td>
                        <td>{o.tekst}</td>
                        <td>{o.voordeel}</td>
                        <td>{o.afweging}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p><strong>Gewijzigde omstandigheid.</strong> {s.verandering.tekst}</p>
              {s.opbrengstvraag && <p className="lk-fijn">Vraagt daarna: wat moet jouw aanpak voor het team opleveren?</p>}
              {s.vervolgvraag && (
                <p className="lk-fijn">Bij keuze voor {v.TYPEN[s.vervolgvraag.alsType].naam.toLowerCase()}: “{s.vervolgvraag.vraag}”</p>
              )}
            </article>
          );
        })}
      </section>

      <section id="kansen">
        <h2 className="tk-groep-kop">Kansenbibliotheek</h2>
        {v.TYPE_VOLGORDE.map((t) => (
          <article key={t} className="tk-kaart lk-casus">
            <h3>{v.TYPEN[t].naam}</h3>
            <p>{v.TYPEN[t].omschrijving}</p>
            <ol className="lk-kansbieb">
              {v.KANSEN.filter((k) => k.type === t).map((k) => (
                <li key={k.id}>
                  <strong>{k.id} · {k.titel}</strong>
                  <span>Handeling: {k.handeling}</span>
                  <span>Team merkt: {k.teamMerkt}</span>
                  <span>Als verkenningsvraag: {k.vraag}</span>
                  <span className="lk-fijn">Aanleiding: {aanleidingInWoorden(v, k.aanleiding)}.</span>
                  <span className="lk-fijn">Proef: {k.proef.gedrag} Bijhouden: {k.proef.bijhouden} Vraag aan collega's: {k.proef.collegavraag}</span>
                </li>
              ))}
            </ol>
          </article>
        ))}
      </section>
    </div>
  );
}
