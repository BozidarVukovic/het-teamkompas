// De kompasfiguur bovenaan het rapport.
//
// Opgebouwd uit de rapportgegevens: de profielnaam en het patroon in het
// midden, de drie ontwikkelkansen eromheen, de naald naar kans 1. De ring
// eromheen is Luisteren – Meten – Bewegen, met de klok mee, zodat de beweging
// eindigt waar de naald naar wijst.
//
// Kans 1 staat altijd boven het kompas, ook op een telefoon: daar wijst de
// naald heen. De volgorde staat daarnaast in tekst, voor wie de figuur niet
// ziet of hem zwart-wit print.

const C = 200; // middelpunt
const R_BUITEN = 194;
const R_BINNEN = 168;
const R_TEKST = 181;

const rad = (graden) => ((graden - 90) * Math.PI) / 180;
const punt = (r, graden) => [C + r * Math.cos(rad(graden)), C + r * Math.sin(rad(graden))];

/** Een ringsegment van `van` tot `tot` graden (met de klok mee, 0 = noord). */
function segment(van, tot) {
  const [x1, y1] = punt(R_BUITEN, van);
  const [x2, y2] = punt(R_BUITEN, tot);
  const [x3, y3] = punt(R_BINNEN, tot);
  const [x4, y4] = punt(R_BINNEN, van);
  const groot = tot - van > 180 ? 1 : 0;
  return `M${x1} ${y1} A${R_BUITEN} ${R_BUITEN} 0 ${groot} 1 ${x2} ${y2} L${x3} ${y3} A${R_BINNEN} ${R_BINNEN} 0 ${groot} 0 ${x4} ${y4} Z`;
}

/** Het pad waar de ringtekst op loopt. Onderaan andersom, anders staat de tekst op zijn kop. */
function tekstpad(van, tot) {
  const midden = (van + tot) / 2;
  const onder = ((midden % 360) + 360) % 360 > 90 && ((midden % 360) + 360) % 360 < 270;
  const [a, b] = onder ? [tot, van] : [van, tot];
  const [x1, y1] = punt(R_TEKST, a);
  const [x2, y2] = punt(R_TEKST, b);
  return `M${x1} ${y1} A${R_TEKST} ${R_TEKST} 0 0 ${onder ? 0 : 1} ${x2} ${y2}`;
}

const RING = [
  { id: "luisteren", van: 62, tot: 178, kleur: "var(--lk-luisteren)" },
  { id: "meten", van: 182, tot: 298, kleur: "var(--lk-meten)" },
  { id: "bewegen", van: 302, tot: 418, kleur: "var(--lk-bewegen)" },
];

function Roos({ lmb }) {
  const streepjes = [];
  for (let g = 0; g < 360; g += 10) {
    const lang = g % 90 === 0 ? 14 : g % 30 === 0 ? 9 : 5;
    const [x1, y1] = punt(R_BINNEN - 4, g);
    const [x2, y2] = punt(R_BINNEN - 4 - lang, g);
    streepjes.push(<line key={g} x1={x1} y1={y1} x2={x2} y2={y2} className="lk-streep" />);
  }
  const titel = (id) => (lmb.find((l) => l.id === id) || {}).titel || id;

  return (
    <svg viewBox="0 0 400 400" className="lk-roos-svg" aria-hidden="true" focusable="false">
      <defs>
        {RING.map((r) => (
          <path key={r.id} id={`lk-pad-${r.id}`} d={tekstpad(r.van, r.tot)} fill="none" />
        ))}
      </defs>
      <circle cx={C} cy={C} r={R_BINNEN} className="lk-plaat" />
      {RING.map((r) => (
        <path key={r.id} d={segment(r.van, r.tot)} style={{ fill: r.kleur }} />
      ))}
      {RING.map((r) => (
        <text key={r.id} className="lk-ringtekst">
          <textPath href={`#lk-pad-${r.id}`} startOffset="50%" textAnchor="middle">
            {titel(r.id).toUpperCase()}
          </textPath>
        </text>
      ))}
      {streepjes}
      {/* De windroos: vier punten, zacht, zodat hij niet met de naald concurreert. */}
      <polygon points={`${C},${C - 150} ${C + 16},${C - 16} ${C + 150},${C} ${C + 16},${C + 16} ${C},${C + 150} ${C - 16},${C + 16} ${C - 150},${C} ${C - 16},${C - 16}`} className="lk-windroos" />
      <circle cx={C} cy={C} r={96} className="lk-schijf" />
      {/* De naald: van de schijf naar kans 1, boven. */}
      <polygon points={`${C},${C - 158} ${C + 11},${C - 92} ${C},${C - 100} ${C - 11},${C - 92}`} className="lk-naald" />
      <circle cx={C} cy={C - 158} r={13} className="lk-naald-kop" />
      <text x={C} y={C - 153.5} textAnchor="middle" className="lk-naald-cijfer">1</text>
    </svg>
  );
}

function Kans({ kans, plek }) {
  const titel = kans.onderbouwd ? kans.titel : kans.vraag;
  return (
    <li className={`lk-kompas-kans lk-plek-${plek}`} data-nummer={kans.nummer}>
      <span className="lk-kans-nummer" aria-hidden="true">{kans.nummer}</span>
      <div>
        {kans.nummer === 1 && <span className="lk-kans-start">Aanbevolen start voor je praktijkproef</span>}
        <strong className="lk-kans-titel">{titel}</strong>
        {!kans.onderbouwd && <span className="lk-kans-verkenning">Verkenningsvraag</span>}
        <span className="lk-kans-actie">{kans.handeling}</span>
      </div>
    </li>
  );
}

export default function Kompas({ rapport }) {
  const { profiel, kansen, lmb, proef } = rapport;
  const [k1, k2, k3] = kansen;

  return (
    <figure className="lk-kompas" aria-labelledby="lk-kompas-titel">
      <h2 id="lk-kompas-titel" className="lk-kompas-titel">Jouw leiderschapskompas</h2>

      <ol className="lk-kompas-veld">
        {k1 && <Kans kans={k1} plek="boven" />}
        <li className="lk-roos" aria-hidden="true">
          <Roos lmb={lmb} />
          <div className="lk-midden">
            <strong className="lk-midden-naam" lang="nl">{profiel.naam}</strong>
            <span className="lk-midden-zin">{profiel.kort}</span>
          </div>
        </li>
        {k2 && <Kans kans={k2} plek="links" />}
        {k3 && <Kans kans={k3} plek="rechts" />}
      </ol>

      <figcaption className="lk-kompas-onderschrift">
        <span className="tk-visueel-verborgen">
          Profiel: {profiel.naam}. {profiel.kort}.{" "}
        </span>
        De naald wijst naar kans 1: dat is de aanbevolen start voor je praktijkproef van {proef.dagen} dagen.
        Volgorde van relevantie: {kansen.map((k) => `${k.nummer}. ${k.onderbouwd ? k.titel : k.vraag}`).join(" — ")}.
      </figcaption>

      <ol className="lk-lmb">
        <li className="lk-lmb-stap" data-stap="luisteren">
          <strong>Luisteren</strong>
          <span>{lmb[0].tekst}</span>
          <em>{profiel.kernzin}</em>
        </li>
        <li className="lk-lmb-stap" data-stap="meten">
          <strong>Meten</strong>
          <span>{lmb[1].tekst}</span>
          <em>{proef.collegavraag}</em>
        </li>
        <li className="lk-lmb-stap" data-stap="bewegen">
          <strong>Bewegen</strong>
          <span>{lmb[2].tekst}</span>
          <em>{proef.gedrag}</em>
        </li>
      </ol>
    </figure>
  );
}
