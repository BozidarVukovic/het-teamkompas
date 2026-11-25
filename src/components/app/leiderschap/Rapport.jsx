// Het persoonlijke rapport van het Leiderschapskompas.
//
// Toont alleen wat in het opgeslagen rapport staat. Er wordt hier niets
// berekend: een afgerond rapport ziet er over een jaar precies zo uit als
// vandaag, ook als de vragen of regels inmiddels een nieuwe versie hebben.
//
// Hetzelfde scherm dient voor de deelnemer, voor een coach met wie het
// rapport gedeeld is, en voor de fictieve voorbeeldrapporten. Wat verschilt
// (delen, de proef starten) komt van buiten binnen via `proefActie` en
// `bovenaan`.

import { useEffect } from "react";
import Kompas from "./Kompas";

// Een dichtgeklapte verantwoording verdwijnt uit de print. Bij printen klapt
// hij daarom open; wat iemand op papier deelt, hoort de onderbouwing te tonen.
function useOpenBijPrinten() {
  useEffect(() => {
    const open = () => document.querySelectorAll(".lk-verantwoording").forEach((d) => d.setAttribute("open", ""));
    window.addEventListener("beforeprint", open);
    return () => window.removeEventListener("beforeprint", open);
  }, []);
}

function Sectie({ nummer, titel, children, id }) {
  return (
    <section className="lk-sectie" aria-labelledby={id}>
      <h2 id={id} className="lk-sectie-kop">
        {nummer && <span className="lk-sectie-nummer">{nummer}</span>}
        {titel}
      </h2>
      {children}
    </section>
  );
}

export default function Rapport({ rapport, meta = {}, bovenaan = null, proefActie = null }) {
  useOpenBijPrinten();
  const { profiel } = rapport;
  const gemengd = profiel.soort === "gemengd";

  return (
    <article className="lk-rapport">
      <header className="lk-rapportkop">
        <p className="lk-bovenregel">Leiderschapskompas · ontwikkelinstrument · besloten pilot</p>
        <h1 className="lk-rapporttitel">{profiel.naam}</h1>
        <p className="lk-meta">
          {meta.naam && <span>{meta.naam}</span>}
          {meta.datum && <span>{meta.datum}</span>}
          <span>Versie {rapport.versie}</span>
        </p>
        {bovenaan}
      </header>

      <Kompas rapport={rapport} />

      <Sectie nummer="1" titel={gemengd ? "Waar je welke aanpak koos" : "Waarom dit profiel"} id="lk-s1">
        <p className="lk-lead">{profiel.kernzin}</p>
        <p>{profiel.omschrijving}</p>

        {!gemengd && (
          <ul className="lk-voorbeelden">
            {rapport.onderbouwing.map((o) => (
              <li key={o.situatieId} className="lk-voorbeeld">
                <span className="lk-voorbeeld-kop">
                  {o.situatie} <small>· {o.dilemma}</small>
                </span>
                <q>{o.keuze}</q>
                <span className="lk-voorbeeld-type">{o.typeNaam}</span>
              </li>
            ))}
          </ul>
        )}

        {gemengd && (
          <div className="lk-perdilemma">
            {rapport.perDilemma.map((d) => (
              <div key={d.dilemma} className="lk-dilemma">
                <h3>{d.dilemma}</h3>
                <ul>
                  {d.keuzes.map((k) => (
                    <li key={k.situatieId}>
                      <span className="lk-voorbeeld-kop">{k.situatie}</span>
                      <q>{k.keuze}</q>
                      <span className="lk-voorbeeld-type">{k.typeNaam}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </Sectie>

      <Sectie nummer="2" titel="Wat jouw aanpak kan bijdragen, en wat er verandert" id="lk-s2">
        {rapport.bijdrage.map((p) => (
          <p key={p.slice(0, 30)}>{p}</p>
        ))}
        <h3 className="lk-tussenkop">Als de situatie verandert</h3>
        <ul className="lk-veranderingen">
          {rapport.veranderingen.map((w) => (
            <li key={w.soort} data-onderbouwd={w.onderbouwd ? "ja" : undefined}>
              <span className="lk-verandering-label">{w.label}</span>
              <span>{w.tekst}</span>
            </li>
          ))}
        </ul>
        <p className="lk-fijn">Van aanpak wisselen is op zichzelf niet goed of slecht. Het laat zien waar een omstandigheid voor jou het verschil maakt.</p>
      </Sectie>

      <Sectie nummer="3" titel="Drie persoonlijke ontwikkelkansen" id="lk-s3">
        <p className="lk-fijn">In volgorde van relevantie. Kans 1 is de aanbevolen start voor je praktijkproef.</p>
        <ol className="lk-kansen">
          {rapport.kansen.map((k) => (
            <li key={k.id} className="lk-kans">
              <div className="lk-kans-kop">
                <span className="lk-kans-nummer" aria-hidden="true">{k.nummer}</span>
                <div>
                  <h3>{k.onderbouwd ? k.titel : k.vraag}</h3>
                  <span className="lk-kans-bij">
                    {k.typeNaam}
                    {!k.onderbouwd && " · verkenningsvraag, nog beperkt onderbouwd"}
                  </span>
                </div>
              </div>
              <dl className="lk-kans-velden">
                <dt>Aanleiding in je keuzes</dt>
                <dd>{k.aanleiding}</dd>
                <dt>Eén concrete handeling</dt>
                <dd>{k.handeling}</dd>
                <dt>Wat je team kan merken</dt>
                <dd>{k.teamMerkt}</dd>
              </dl>
            </li>
          ))}
        </ol>
      </Sectie>

      <Sectie nummer="4" titel={`Je praktijkproef van ${rapport.proef.dagen} dagen`} id="lk-s4">
        <div className="lk-proef">
          <h3>{rapport.proef.titel}</h3>
          <dl className="lk-kans-velden">
            <dt>De werksituatie</dt>
            <dd>{rapport.proef.werksituatie}</dd>
            <dt>Het gedrag</dt>
            <dd>{rapport.proef.gedrag}</dd>
            <dt>Wat je bijhoudt</dt>
            <dd>{rapport.proef.bijhouden}</dd>
            <dt>De vraag aan twee collega's, na {rapport.proef.dagen} dagen</dt>
            <dd>{rapport.proef.collegavraag}</dd>
          </dl>
          {proefActie}
        </div>

        <div className="lk-coachvraag">
          <span className="lk-label">Coachvraag</span>
          <p>{rapport.coachvraag}</p>
        </div>

        <div className="lk-artikelen">
          <span className="lk-label">Om verder te lezen</span>
          <ul>
            {rapport.artikelen.map((a) => (
              <li key={a.slug}>
                <a href={a.url} target="_blank" rel="noreferrer">{a.titel}</a>
                <span className="lk-print-url"> — mijnteamkompas.nl{a.url}</span>
              </li>
            ))}
          </ul>
        </div>
      </Sectie>

      {rapport.toelichtingen.length > 0 && (
        <Sectie titel="Jouw toelichtingen" id="lk-s5">
          <p className="lk-fijn">Wat je zelf opschreef. Materiaal voor je eigen reflectie en voor een coachgesprek.</p>
          <ul className="lk-toelichtingen">
            {rapport.toelichtingen.map((t, i) => (
              <li key={i}>
                <span className="lk-voorbeeld-kop">{t.situatie}</span>
                <span className="lk-fijn">{t.vraag}</span>
                <p>{t.tekst}</p>
              </li>
            ))}
          </ul>
        </Sectie>
      )}

      <details className="lk-verantwoording">
        <summary>Zo kwam dit profiel tot stand</summary>
        <p className="lk-fijn">
          Per aanpak: in hoeveel situaties hij gekozen kon worden, hoe vaak je hem als eerste en als tweede koos, en in welke situaties
          als eerste. Toegepaste regel voor de profielnaam: {profiel.regel}.
        </p>
        <div className="lk-tabel-wrap">
          <table className="lk-tabel">
            <thead>
              <tr>
                <th scope="col">Aanpak</th>
                <th scope="col">Kon gekozen worden</th>
                <th scope="col">Eerste keuze</th>
                <th scope="col">Tweede keuze</th>
                <th scope="col">Dilemma's</th>
                <th scope="col">Situaties (eerste keuze)</th>
              </tr>
            </thead>
            <tbody>
              {rapport.telling.map((t) => (
                <tr key={t.type}>
                  <th scope="row">{t.naam}</th>
                  <td>{t.kansen}</td>
                  <td>{t.eerste}</td>
                  <td>{t.tweede}</td>
                  <td>{t.dilemmas}</td>
                  <td>{t.situaties.join(", ") || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="lk-regels">
          {rapport.regels.map((r) => (
            <li key={r.id}>
              <strong>{r.id} · {r.titel}.</strong> {r.tekst}
            </li>
          ))}
        </ul>
      </details>

      <footer className="lk-over">
        {rapport.over.map((p) => (
          <p key={p.slice(0, 30)}>{p}</p>
        ))}
      </footer>
    </article>
  );
}
