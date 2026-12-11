import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { useApp } from "../../lib/app/AppContext";
import { magBeheren } from "../../lib/app/teamrollen";
import { haalOmgeving, haalOmgevingPdf, richtOmgevingIn, bewaarOmgevingNotities, werkOmgevingBij, werkTekstenBij, werkZichtbaarheidBij, voegDocumentToe, verwijderDocument, haalRevisies, zetRevisieTerug } from "../../lib/app/teamomgevingOpslag";
import { valideerOmgeving, deelTekst, maakBronPakket, leesTijdlijn, magInklappen, heeftTijdlijnplek, leesBijgewerkt, schrijfDatum, leesPdf, isVerborgen, zichtbareOnderdelen, leesAfspraken, leesVolgendeStap, heeftAfsprakenplek, leesVragen, leesOpenVraag, splitsInSecties, eersteSectieOpen } from "../../lib/app/teamomgeving";
import { maakSlak, leesHash, maakAdres, sectieAdressen } from "../../lib/app/teamomgevingAdres";
import { controleerOmgeving } from "../../lib/app/teamomgevingControle";
import { vindPlekken, maakWijziging, legeInvoer, legeAfspraak, SOORTEN } from "../../lib/app/teamdagInvoer";
import { maakZoekindex, zoek as zoekInOmgeving } from "../../lib/app/teamomgevingZoek";
import Teamcheck from "../../components/app/Teamcheck";
import Pulsstand from "../../components/app/Pulsstand";
import "../../styles/teamomgeving.css";
import Icoon from "../../components/shared/Icoon";

// Geen HTML, afbeeldingen of externe links uit geïmporteerde inhoud uitvoeren.
// Ook binnen een tabelcel gaat de tekst door dezelfde poort; er wordt alleen
// bepaald waar een cel begint en eindigt, nooit wat erin mag.
// Elke kop krijgt een adres.
//
// Zonder id kun je alleen naar een heel onderdeel wijzen. Met id kan een link
// -- of een zoektreffer -- de alinea aanwijzen waar het werkelijk over gaat.
// Het is dezelfde slak die het zoeken gebruikt, zodat beide op dezelfde plek
// uitkomen.
function tekstVan(kind) {
  if (kind === null || kind === undefined || typeof kind === "boolean") return "";
  if (typeof kind === "string" || typeof kind === "number") return String(kind);
  if (Array.isArray(kind)) return kind.map(tekstVan).join("");
  if (kind.props) return tekstVan(kind.props.children);
  return "";
}

const GEMERKT = {
  h2: ({ children }) => <h2 id={maakSlak(tekstVan(children)) || undefined}>{children}</h2>,
  h3: ({ children }) => <h3 id={maakSlak(tekstVan(children)) || undefined}>{children}</h3>,
  h4: ({ children }) => <h4 id={maakSlak(tekstVan(children)) || undefined}>{children}</h4>,
};

function Markdown({ children }) {
  return <ReactMarkdown skipHtml disallowedElements={["img", "a"]} unwrapDisallowed components={GEMERKT}>{children || ""}</ReactMarkdown>;
}

// Een schakel, want dat is wat de knop kopieert. Een hekje is het teken uit het
// adres zelf en zegt op een scherm niets; wie het niet herkent, ziet een typefout.
function Loep() {
  return <svg className="to-loep" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
    <circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
    <line x1="13.6" y1="13.6" x2="18" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>;
}

function Tabel({ kop, rijen }) {
  return <div className="to-tabelwikkel"><table className="to-tabel">
    <thead><tr>{kop.map((cel, i) => <th key={i} scope="col"><Markdown>{cel}</Markdown></th>)}</tr></thead>
    <tbody>{rijen.map((rij, r) => <tr key={r}>{rij.map((cel, i) => <td key={i} data-kop={kop[i]}><Markdown>{cel}</Markdown></td>)}</tr>)}</tbody>
  </table></div>;
}

// De haltes staan op een lijn, niet in een lijst: zo zie je in één oogopslag
// wat achter je ligt en wat er nog komt. Op een smal scherm kantelt dezelfde
// lijn naar verticaal — vijf haltes naast elkaar past daar niet.
function Tijdlijn({ haltes }) {
  return <ol className="to-lijn">
    {haltes.map((halte, i) => <li className="to-halte" key={i} data-gedaan={halte.gedaan ? "ja" : undefined}>
      <span className="to-halte-punt" aria-hidden="true" />
      <span className="to-halte-wanneer">{halte.wanneer}</span>
      {halte.wat && <span className="to-halte-wat">{halte.wat}</span>}
      {halte.stand && <span className="to-halte-stand">{halte.stand}</span>}
    </li>)}
  </ol>;
}

// plaatsBoven is er voor het geval de brontekst geen [tijdlijn] bevat: dan zet
// het scherm de lijn bovenaan. Binnen een inklapbaar onderdeel mag dat niet
// zomaar, want dan zou hij in elke sectie opnieuw verschijnen.
function Tekst({ children, tijdlijn, plaatsBoven }) {
  const delen = deelTekst(children);
  const haltes = tijdlijn || [];
  const heeftPlek = delen.some((deel) => deel.soort === "tijdlijn");
  return <>
    {plaatsBoven && !heeftPlek && haltes.length > 0 && <Tijdlijn haltes={haltes} />}
    {delen.map((deel, i) => {
      if (deel.soort === "tijdlijn") return haltes.length ? <Tijdlijn haltes={haltes} key={i} /> : null;
      if (deel.soort === "tabel") return <Tabel key={i} kop={deel.kop} rijen={deel.rijen} />;
      if (deel.soort === "bovenkopje") return <p className="to-eyebrow to-bovenkopje" key={i}>{deel.tekst}</p>;
      return <Markdown key={i}>{deel.tekst}</Markdown>;
    })}
  </>;
}

// Een leeg onderdeel is geen leeg scherm. Wie hier komt heeft ergens op geklikt
// en verdient te horen waarom er niets staat en wat er dan wél kan.
function Leeg({ titel, uitleg }) {
  return <div className="to-leeg"><p className="to-leeg-titel">{titel}</p><p>{uitleg}</p></div>;
}

// De brontekst terugzetten nadat hij buiten de app is verbeterd.
//
// Twee dingen bewust anders dan bij het inrichten: er is geen keuze meer over
// wie de begeleiders zijn -- dat ligt vast en blijft vastliggen -- en het
// vinkje benoemt wat er níét verandert. Wie hier iets terugzet moet weten dat
// de documenten en de toegang blijven zoals ze zijn.
function Bijwerken({ team, uid, herladen }) {
  const [pakket, setPakket] = useState(null);
  const [akkoord, setAkkoord] = useState(false);
  const [bezig, setBezig] = useState(false);
  const [fout, setFout] = useState("");
  const [klaar, setKlaar] = useState("");
  async function lees(e) {
    setFout(""); setPakket(null); setAkkoord(false); setKlaar("");
    try {
      const file = e.target.files?.[0];
      if (!file) return;
      if (file.size > 8000000) throw new Error("Het pakket is te groot.");
      setPakket(valideerOmgeving(JSON.parse(await file.text())));
    } catch (err) { setFout(err.message || "Het pakket kon niet worden gelezen."); }
  }
  async function bijwerken() {
    setBezig(true); setFout("");
    try {
      await werkOmgevingBij(team, uid, pakket);
      setPakket(null); setAkkoord(false);
      setKlaar("De teksten zijn bijgewerkt. De documenten en de toegang zijn niet veranderd.");
      herladen();
    } catch (err) { setFout(err.message || "Bijwerken is niet gelukt. Er is niets veranderd."); }
    finally { setBezig(false); }
  }
  return <div className="to-bijwerken">
    <p className="tk-label">Brontekst terugzetten</p>
    <p>Voor een grote wijziging in één keer, of om een onderdeel toe te voegen. Losse teksten corrigeer je sneller met <strong>Tekst bewerken</strong> op het onderdeel zelf. De documenten, de pdf&apos;s en de twee begeleiders blijven zoals ze zijn.</p>
    <label><span className="tk-label">Verbeterd pakket</span><input type="file" accept=".json,application/json" onChange={lees} disabled={bezig} /></label>
    {pakket && <div className="to-pakket"><strong>{pakket.inhoud.titel}</strong><span>{pakket.inhoud.onderdelen.length} onderdelen</span></div>}
    {pakket && <label className="tk-keuzevakje to-akkoord"><input type="checkbox" checked={akkoord} onChange={(e) => setAkkoord(e.target.checked)} disabled={bezig} />Ik vervang de teksten van {team.teamNaam || "dit team"} door de teksten uit dit bestand.</label>}
    {fout && <p role="alert">{fout}</p>}
    {klaar && <p role="status">{klaar}</p>}
    <button className="tk-knop tk-knop-rand" disabled={!pakket || !akkoord || bezig} onClick={bijwerken}>{bezig ? "Bijwerken…" : "Teksten bijwerken"}</button>
  </div>;
}

// Een dichte sectie blijft vindbaar met Cmd-F.
//
// Inklappen maakte de onderdelen overzichtelijk en de inhoud onvindbaar. Wat
// dicht stond, stond ook niet meer in het zoeken van de browser: visibility:
// hidden slaat die tekst over. Dat was de stille prijs van de vorige stap.
//
// hidden="until-found" draait dat om. De browser vindt de tekst, meldt dat met
// beforematch, en dan klapt het scherm de sectie zelf open en springt de
// browser erheen. Kan een browser dat nog niet, dan blijft content-visibility
// het verbergen doen -- er gaat niets stuk, er valt alleen niets te vinden.
//
// Het kenmerk gaat er pas op als de overgang klaar is, anders klapt de sectie
// dicht zonder animatie. Bij de eerste weergave mag dat wel meteen: daar is
// nog geen overgang om te bewaren.
const MACTOETS = typeof navigator !== "undefined" && /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent || "");

function Zoeken({ inhoud, magBeheer, ga }) {
  const [open, setOpen] = useState(false);
  const [vraag, setVraag] = useState("");
  const [wijzer, setWijzer] = useState(0);
  const venster = useRef(null);
  const veld = useRef(null);
  const index = useMemo(() => maakZoekindex(inhoud, magBeheer), [inhoud, magBeheer]);
  const raak = useMemo(() => zoekInOmgeving(index, vraag), [index, vraag]);

  useEffect(() => {
    function toets(e) {
      if ((e.metaKey || e.ctrlKey) && !e.altKey && (e.key === "k" || e.key === "K")) {
        e.preventDefault();
        setOpen(true);
      }
    }
    window.addEventListener("keydown", toets);
    return () => window.removeEventListener("keydown", toets);
  }, []);

  // Een echte dialog: de browser regelt dan zelf de focus, Escape en het feit
  // dat de rest van de pagina even niet meedoet.
  useEffect(() => {
    const el = venster.current;
    if (!el) return;
    if (open && !el.open) { el.showModal(); if (veld.current) veld.current.focus(); }
    if (!open && el.open) el.close();
  }, [open]);

  useEffect(() => { setWijzer(0); }, [vraag]);
  useEffect(() => {
    const el = venster.current && venster.current.querySelector('[data-wijzer="ja"]');
    if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest" });
  }, [wijzer]);

  function kies(treffer) {
    setOpen(false);
    setVraag("");
    ga(treffer.onderdeelId, treffer.slak);
  }
  function veldToets(e) {
    if (e.key === "ArrowDown") { e.preventDefault(); setWijzer((w) => Math.min(w + 1, raak.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setWijzer((w) => Math.max(w - 1, 0)); }
    else if (e.key === "Enter" && raak[wijzer]) { e.preventDefault(); kies(raak[wijzer]); }
  }
  // Naast het venster klikken sluit het. Een klik op de dialog zelf telt als
  // buiten, want de inhoud vult hem helemaal.
  function buiten(e) {
    const el = venster.current;
    if (!el) return;
    const rand = el.getBoundingClientRect();
    if (e.clientX < rand.left || e.clientX > rand.right || e.clientY < rand.top || e.clientY > rand.bottom) setOpen(false);
  }

  return <>
    <button className="to-zoekknop" type="button" onClick={() => setOpen(true)}>
      <Loep />
      <span>Zoeken</span>
      <kbd aria-hidden="true">{MACTOETS ? "⌘K" : "Ctrl K"}</kbd>
    </button>
    <dialog className="to-zoek" ref={venster} onClose={() => setOpen(false)} onClick={buiten}>
      <div className="to-zoekbalk">
        <Loep />
        <input
          ref={veld}
          className="to-zoekveld"
          type="search"
          value={vraag}
          placeholder="Zoek in jullie teamomgeving"
          aria-label="Zoek in jullie teamomgeving"
          onChange={(e) => setVraag(e.target.value)}
          onKeyDown={veldToets}
        />
        <button className="to-zoeksluit" type="button" onClick={() => setOpen(false)}>Sluiten</button>
      </div>
      {vraag.trim().length >= 2 && <p className="to-zoekstand" role="status">
        {raak.length === 0 ? "Niets gevonden. Probeer een ander woord." : `${raak.length} ${raak.length === 1 ? "plek" : "plekken"} gevonden`}
      </p>}
      <ul className="to-zoeklijst">
        {raak.map((treffer, i) => <li key={`${treffer.onderdeelId}-${treffer.slak}-${i}`}>
          <button
            className="to-zoekraak"
            type="button"
            data-wijzer={i === wijzer ? "ja" : undefined}
            onMouseEnter={() => setWijzer(i)}
            onClick={() => kies(treffer)}
          >
            <span className="to-zoekplek">
              {treffer.onderdeelTitel}
              {treffer.kop && <span className="to-zoekkop"><span aria-hidden="true"> › </span>{treffer.kop}</span>}
            </span>
            <span className="to-zoekfragment">
              {treffer.fragment.voor}
              {treffer.fragment.raak && <mark>{treffer.fragment.raak}</mark>}
              {treffer.fragment.na}
            </span>
          </button>
        </li>)}
      </ul>
    </dialog>
  </>;
}

// Tekst bewerken waar je hem leest.
//
// Naast het invoerveld staat het scherm zelf. Wat je typt gaat door precies
// dezelfde molen als de gepubliceerde tekst -- dezelfde tabellen, dezelfde
// tijdlijn, dezelfde koppen. Dat is het hele punt: de vorige route liep via een
// JSON-bestand waarin je pas na het terugzetten zag of een kop een kop was
// geworden.
//
// Eén ding staat er met opzet anders bij dan op het scherm: bij een inklapbaar
// onderdeel staat in het voorbeeld alles open. Je bent hier aan het nalezen, en
// een proefdruk waarin driekwart van de tekst achter een dichte kop zit, is
// geen proefdruk. Dat staat erbij, zodat je het niet voor de echte weergave
// aanziet.
function Bewerker({ label, uitleg, waarde, tijdlijn, inklapbaar, opslaan, klaar }) {
  const [tekst, setTekst] = useState(waarde);
  const [bezig, setBezig] = useState(false);
  const [fout, setFout] = useState("");
  const gewijzigd = tekst !== waarde;

  // Een halfafgemaakte correctie is zo weg met een tik op de terugknop of het
  // kruisje. De browser vraagt het dan tenminste na.
  useEffect(() => {
    if (!gewijzigd) return undefined;
    const vraag = (e) => { e.preventDefault(); e.returnValue = ""; };
    window.addEventListener("beforeunload", vraag);
    return () => window.removeEventListener("beforeunload", vraag);
  }, [gewijzigd]);

  async function bewaar() {
    setBezig(true);
    setFout("");
    try {
      await opslaan(tekst);
      klaar(true);
    } catch (err) {
      // De tekst blijft staan. Een foutmelding die je werk meeneemt is geen
      // foutmelding maar een tweede fout.
      setFout(err.message || "Opslaan is niet gelukt. Je tekst staat nog in het veld.");
    } finally {
      setBezig(false);
    }
  }

  function afbreken() {
    if (gewijzigd && !window.confirm("Je wijzigingen zijn nog niet opgeslagen. Weggooien?")) return;
    klaar(false);
  }

  return <div className="to-bewerk">
    <p className="tk-label">{label}</p>
    {uitleg && <p className="to-bewerk-uitleg">{uitleg}</p>}
    <div className="to-bewerk-blad">
      <textarea
        className="tk-tekstvak to-bewerk-veld"
        rows={20}
        maxLength={60000}
        spellCheck
        value={tekst}
        onChange={(e) => setTekst(e.target.value)}
        aria-label={label}
      />
      <div className="to-bewerk-voorbeeld">
        <p className="to-bewerk-merk">
        Zo komt het op het scherm
        {inklapbaar && <span className="to-bewerk-kanttekening">Hier staat alles open; op het scherm klappen de ### -koppen in.</span>}
      </p>
        <div className="to-bewerk-blik">
          {tekst.trim()
            ? <Tekst tijdlijn={tijdlijn} plaatsBoven>{tekst}</Tekst>
            : <p className="to-bewerk-uitleg">Nog niets ingevuld.</p>}
        </div>
      </div>
    </div>
    {fout && <p role="alert">{fout}</p>}
    <div className="tk-knoppen to-bewerk-knoppen">
      <button className="tk-knop" type="button" disabled={!gewijzigd || bezig} onClick={bewaar}>
        {bezig ? "Opslaan…" : "Opslaan"}
      </button>
      <button className="tk-knop tk-knop-rand tk-knop-klein" type="button" disabled={bezig} onClick={afbreken}>
        Annuleren
      </button>
      <span className="to-bewerk-stand">{tekst.length.toLocaleString("nl-NL")} van 60.000 tekens</span>
    </div>
  </div>;
}

// De titel en de intro staan boven elk onderdeel en horen daarom niet bij één
// onderdeel thuis. Ze zijn kort, dus hier hoeft geen voorbeeld naast: je ziet
// het resultaat zodra je opslaat.
function KopBewerker({ inhoud, opslaan, herladen }) {
  const [titel, setTitel] = useState(inhoud.titel || "");
  const [intro, setIntro] = useState(inhoud.intro || "");
  const [bezig, setBezig] = useState(false);
  const [melding, setMelding] = useState("");
  const gewijzigd = titel !== (inhoud.titel || "") || intro !== (inhoud.intro || "");
  async function bewaar() {
    setBezig(true);
    setMelding("");
    try {
      await opslaan({ titel, intro });
      setMelding("De kop is bijgewerkt.");
      herladen();
    } catch (err) {
      setMelding(err.message || "Opslaan is niet gelukt.");
    } finally {
      setBezig(false);
    }
  }
  return <div className="to-beheer-invoer">
    <label className="tk-label" htmlFor="to-titel">Titel van de omgeving</label>
    <input className="tk-invoer" id="to-titel" maxLength={160} value={titel} onChange={(e) => setTitel(e.target.value)} />
    <label className="tk-label" htmlFor="to-intro">Intro onder de titel</label>
    <textarea className="tk-tekstvak" id="to-intro" rows={3} maxLength={600} value={intro} onChange={(e) => setIntro(e.target.value)} />
    {melding && <p role="status">{melding}</p>}
    <button className="tk-knop" type="button" disabled={!gewijzigd || bezig || !titel.trim()} onClick={bewaar}>
      {bezig ? "Opslaan…" : "Kop bijwerken"}
    </button>
  </div>;
}

// De documenten die er staan, met de mogelijkheid er een weg te halen.
//
// Weghalen is onomkeerbaar en het gaat om iets van het team, niet van de
// begeleider. Daarom in twee stappen, met de titel van het document uitgeschreven
// in de bevestiging: zo staat er tussen jou en de daad een zin die je moet lezen.
//
// En er staat bij wat verwijderen níét doet. Wie het al heeft gedownload houdt
// zijn kopie; dat is geen terugtrekking maar het weghalen van een ingang.
function DocumentenLijst({ team, uid, documenten, herladen }) {
  const [vraag, setVraag] = useState("");
  const [akkoord, setAkkoord] = useState(false);
  const [bezig, setBezig] = useState("");
  const [melding, setMelding] = useState("");
  const lijst = documenten || [];

  function begin(id) {
    setVraag(id === vraag ? "" : id);
    setAkkoord(false);
    setMelding("");
  }
  async function haalWeg(document) {
    setBezig(document.id);
    setMelding("");
    try {
      const uitkomst = await verwijderDocument(team, uid, document.id);
      setVraag(""); setAkkoord(false);
      setMelding(uitkomst.opgeruimd
        ? `"${uitkomst.weg.titel}" staat niet meer in de omgeving.`
        : `"${uitkomst.weg.titel}" staat niet meer in de omgeving, maar het bestand zelf kon niet worden opgeruimd. Niemand kan er nog bij; laat het weten als het weg moet uit de opslag.`);
      herladen();
    } catch (err) {
      setMelding(err.message || "Weghalen is niet gelukt. Er is niets veranderd.");
    } finally {
      setBezig("");
    }
  }

  if (!lijst.length) return null;
  return <div className="to-bijwerken">
    <p className="tk-label">Documenten in deze omgeving</p>
    <ul className="to-weglijst">
      {lijst.map((document) => <li className="to-wegdeel" key={document.id}>
        <div className="to-wegrij">
          <span className="to-wegtekst">
            <strong>{document.titel}</strong>
            <span>{document.naam}</span>
          </span>
          <button className="to-wegknop" type="button" aria-expanded={vraag === document.id} disabled={!!bezig} onClick={() => begin(document.id)}>
            {vraag === document.id ? "Toch niet" : "Weghalen"}
          </button>
        </div>
        {vraag === document.id && <div className="to-wegvraag">
          <label className="tk-keuzevakje">
            <input type="checkbox" checked={akkoord} onChange={(e) => setAkkoord(e.target.checked)} disabled={!!bezig} />
            Ik haal &ldquo;{document.titel}&rdquo; weg uit de omgeving van {team.teamNaam || "dit team"}. Dat kan niet ongedaan worden gemaakt, en wie hem al heeft gedownload houdt zijn kopie.
          </label>
          <button className="tk-knop to-knop-weg" type="button" disabled={!akkoord || !!bezig} onClick={() => haalWeg(document)}>
            {bezig === document.id ? "Weghalen…" : "Definitief weghalen"}
          </button>
        </div>}
      </li>)}
    </ul>
    {melding && <p role="status">{melding}</p>}
  </div>;
}

// Een document toevoegen aan een omgeving die al staat.
//
// Toevoegen kan, vervangen en verwijderen niet -- dat laatste staat ook zo in
// de regels. Daarom staat er bij de knop wat er gaat gebeuren en voor wie het
// zichtbaar wordt: dit is het enige onderdeel van Beheer waarmee je in één klik
// iets aan negen mensen laat zien.
function DocumentToevoegen({ team, uid, documenten, herladen }) {
  const [bestand, setBestand] = useState(null);
  const [titel, setTitel] = useState("");
  const [beschrijving, setBeschrijving] = useState("");
  const [akkoord, setAkkoord] = useState(false);
  const [bezig, setBezig] = useState(false);
  const [fout, setFout] = useState("");
  const [klaar, setKlaar] = useState("");

  async function kies(e) {
    setFout(""); setKlaar(""); setBestand(null); setAkkoord(false);
    const gekozen = e.target.files?.[0];
    if (!gekozen) return;
    setBezig(true);
    try {
      const gelezen = await leesPdf(await gekozen.arrayBuffer(), gekozen.name);
      setBestand(gelezen);
      // De bestandsnaam is een bruikbaar voorstel, geen titel. "Hand-in-
      // Handleiding team HR BB 07-juli-2026" is wat er staat; wat het team
      // ervan maakt, bepaalt de begeleider.
      if (!titel.trim()) setTitel(gelezen.naam.replace(/\.pdf$/i, "").replace(/[_-]+/g, " ").trim());
    } catch (err) {
      setFout(err.message || "Dit bestand kon niet worden gelezen.");
    } finally {
      setBezig(false);
    }
  }

  async function voegToe() {
    setBezig(true); setFout(""); setKlaar("");
    try {
      const regel = await voegDocumentToe(team, uid, { ...bestand, titel, beschrijving });
      setBestand(null); setTitel(""); setBeschrijving(""); setAkkoord(false);
      setKlaar(`"${regel.titel}" staat nu bij Documenten. Iedereen in het team kan hem downloaden.`);
      herladen();
    } catch (err) {
      setFout(err.message || "Toevoegen is niet gelukt. Er is niets gepubliceerd.");
    } finally {
      setBezig(false);
    }
  }

  const vol = (documenten || []).length >= 10;
  return <div className="to-bijwerken">
    <p className="tk-label">Document toevoegen</p>
    <p>Een pdf die bij dit team hoort: een terugkoppeling, een handleiding, de uitkomst van een teamdag. Vervangen kan niet: haal de oude weg en voeg de nieuwe toe. {(documenten || []).length} van 10 gebruikt.</p>
    {vol
      ? <p role="alert">Er passen maximaal tien documenten in een teamomgeving.</p>
      : <>
        <label><span className="tk-label">Pdf</span><input type="file" accept=".pdf,application/pdf" onChange={kies} disabled={bezig} /></label>
        {bestand && <div className="to-pakket">
          <strong>{bestand.naam}</strong>
          <span>{Math.round(bestand.base64.length * 0.75 / 1024).toLocaleString("nl-NL")} kB · vingerafdruk {bestand.sha256.slice(0, 12)}…</span>
        </div>}
        {bestand && <label><span className="tk-label">Titel in de lijst</span><input className="tk-invoer" maxLength={160} value={titel} onChange={(e) => setTitel(e.target.value)} disabled={bezig} /></label>}
        {bestand && <label><span className="tk-label">Korte toelichting (mag leeg)</span><input className="tk-invoer" maxLength={300} value={beschrijving} onChange={(e) => setBeschrijving(e.target.value)} disabled={bezig} /></label>}
        {bestand && <label className="tk-keuzevakje to-akkoord">
          <input type="checkbox" checked={akkoord} onChange={(e) => setAkkoord(e.target.checked)} disabled={bezig} />
          Ik voeg dit document toe aan de omgeving van {team.teamNaam || "dit team"}. Iedereen in het team kan het vanaf dat moment downloaden.
        </label>}
        {fout && <p role="alert">{fout}</p>}
        {klaar && <p role="status">{klaar}</p>}
        <button className="tk-knop" type="button" disabled={!bestand || !titel.trim() || !akkoord || bezig} onClick={voegToe}>
          {bezig ? "Bezig…" : "Document toevoegen"}
        </button>
      </>}
  </div>;
}

// De groep waar een onderdeel in zit. Komt uit dezelfde lijst als de navigatie,
// zodat er nooit een label boven de kop staat dat de zijbalk niet kent.
function Inrichten({ team, uid, leden, herladen }) {
  const [pakket, setPakket] = useState(null);
  const [tweede, setTweede] = useState("");
  const [akkoord, setAkkoord] = useState(false);
  const [bezig, setBezig] = useState(false);
  const [fout, setFout] = useState("");
  async function lees(e) {
    setFout(""); setPakket(null); setAkkoord(false);
    try {
      const file = e.target.files?.[0];
      if (!file) return;
      if (file.size > 8000000) throw new Error("Het pakket is te groot.");
      setPakket(valideerOmgeving(JSON.parse(await file.text())));
    } catch (err) { setFout(err.message || "Het pakket kon niet worden gelezen."); }
  }
  async function importeer() {
    setBezig(true); setFout("");
    try { await richtOmgevingIn(team, uid, tweede, pakket); herladen(); }
    catch (err) { setFout(err.message || "Inrichten is niet gelukt. Er is niets gepubliceerd."); }
    finally { setBezig(false); }
  }
  return <section className="tk-kaart to-inrichten">
    <h2>Teamomgeving inrichten</h2>
    <p>Dit team heeft nog geen ingerichte omgeving. Kies het voorbereide pakket en controleer de bestemming en de twee begeleiders.</p>
    <label><span className="tk-label">Omgevingspakket</span><input type="file" accept=".json,application/json" onChange={lees} disabled={bezig} /></label>
    {pakket && <div className="to-pakket"><strong>{pakket.inhoud.titel}</strong><span>{pakket.inhoud.onderdelen.length} onderdelen en {pakket.bestanden.length} documenten</span></div>}
    <label><span className="tk-label">Tweede begeleider (naast jou)</span><select className="tk-invoer" value={tweede} onChange={(e) => { setTweede(e.target.value); setAkkoord(false); }} disabled={bezig}><option value="">Kies een bestaand teamlid</option>{leden.filter((l) => l.uid !== uid).map((l) => <option key={l.uid} value={l.uid}>{l.naam || "Teamlid"}</option>)}</select></label>
    <label className="tk-keuzevakje to-akkoord"><input type="checkbox" checked={akkoord} onChange={(e) => setAkkoord(e.target.checked)} disabled={bezig} />Ik publiceer de teamonderdelen en documenten voor {team.teamNaam || "dit team"}. Alleen ik en de gekozen begeleider krijgen toegang tot Beheer.</label>
    {fout && <p role="alert">{fout}</p>}
    <button className="tk-knop" disabled={!pakket || !tweede || !akkoord || bezig} onClick={importeer}>{bezig ? "Omgeving inrichten…" : "Inrichten voor dit team"}</button>
  </section>;
}

/* ══════════════════════════════════════════════════ de nieuwe indeling

   Deze pagina was een werkblad met tabbladen: links een lijst van acht
   onderdelen, rechts één onderdeel tegelijk. Wie binnenkwam las eerst een
   titel, een bijwerkdatum, een zoekveld en een keuzemenu -- en pas daarna,
   als hij het goede tabblad raakte, waar het team eigenlijk iets over had
   afgesproken.

   Nu is het één pagina met vier blokken, in de volgorde waarin je ze nodig
   hebt: wat geldt, wat eraan komt, waar het vandaan komt, en waar de stukken
   staan. De oude adressen blijven werken -- een onderdeel is nu een anker in
   plaats van een tabblad -- zodat gedeelde links en zoektreffers blijven
   uitkomen waar ze altijd uitkwamen. */

/** De eerste leesbare regel van een onderdeel, als samenvatting in de lijst. */
function eersteRegelVan(tekst) {
  const regels = String(tekst || "").replace(/\r\n?/g, "\n").split("\n");
  for (const regel of regels) {
    const schoon = regel.trim();
    if (!schoon || schoon.startsWith("#") || /^\[[a-z]+\]$/.test(schoon)) continue;
    const plat = schoon.replace(/[*_`]/g, "");
    return plat.length > 96 ? `${plat.slice(0, 95).trimEnd()}…` : plat;
  }
  return "";
}

/**
 * Eén afspraak: de titel, en wie hem trekt.
 *
 * De zin en de toelichting stonden eerst allebei open op het scherm. Zes
 * afspraken werden daarmee twee schermen scrollen, en de volgende stap van het
 * team stond daar weer onder. Nu staat op de rij wat je nodig hebt om te weten
 * of deze afspraak jou raakt; de rest zit achter dezelfde pijl die er al was.
 *
 * @param toonGaten  in de bewerkstand: ook tonen wat er nog niet is ingevuld.
 *   "Trekker · niet vastgelegd" is voor een beheerder een gat om te vullen,
 *   maar voor het team is het geen informatie -- en het stond er vier van de
 *   zes keer.
 */
function Afspraakkaart({ kaart, toonGaten = false }) {
  const kop = <>
    <span className="to-afspraak-nr" aria-hidden="true">{kaart.nummer}</span>
    <span className="to-afspraak-tekst">
      <strong className="to-afspraak-titel">{kaart.titel}</strong>
      {(kaart.trekker || toonGaten) && <span className="to-afspraak-trekker">
        Trekker · {kaart.trekker || "niet vastgelegd"}
      </span>}
    </span>
  </>;

  const meer = kaart.samenvatting || kaart.toelichting;
  if (!meer) {
    return <article className="to-afspraak" id={kaart.id}>
      <div className="to-afspraak-rij">{kop}</div>
    </article>;
  }

  return <details className="to-afspraak" id={kaart.id}>
    <summary className="to-afspraak-rij">
      {kop}
      <span className="to-pijl" aria-hidden="true" />
    </summary>
    <div className="to-afspraak-meer">
      {kaart.samenvatting && <p className="to-afspraak-zin">{kaart.samenvatting}</p>}
      {kaart.toelichting && <Tekst>{kaart.toelichting}</Tekst>}
    </div>
  </details>;
}

/* De terugblik voorbereiden.
 *
 * Twee zinnen opschrijven vóór het overleg, zodat je niet met een leeg hoofd
 * aan tafel zit. Dit gaat nergens heen: het staat in deze browser en nergens
 * anders -- niet bij ons, niet bij je team. Dat moet er ook staan, want een
 * invoerveld in een teamomgeving ziet eruit alsof je iets inlevert.
 *
 * localStorage kan ontbreken of weigeren (privévenster, geblokkeerde opslag).
 * Dan werkt het veld nog steeds, alleen is het weg na een herlaadbeurt. */
function Terugblik({ team }) {
  const sleutel = `tk-terugblik:${team.orgId}/${team.teamId}`;
  const [open, setOpen] = useState(false);
  const [tekst, setTekst] = useState("");
  const [gekopieerd, setGekopieerd] = useState(false);

  useEffect(() => {
    try { setTekst(window.localStorage.getItem(sleutel) || ""); } catch { setTekst(""); }
  }, [sleutel]);

  function schrijfTekst(waarde) {
    setTekst(waarde);
    setGekopieerd(false);
    try { window.localStorage.setItem(sleutel, waarde); } catch { /* zonder opslag blijft het bij deze sessie */ }
  }

  async function kopieer() {
    try { await navigator.clipboard.writeText(tekst); setGekopieerd(true); }
    catch { setGekopieerd(false); }
  }

  if (!open) {
    return <button type="button" className="tk-knop" onClick={() => setOpen(true)}>
      Bereid de terugblik voor
    </button>;
  }

  return <div className="to-terugblik">
    <label className="tk-label" htmlFor="to-terugblik-veld">Wat werkt al? Wat vraagt nog aandacht?</label>
    <p className="tk-fijn" style={{ margin: "0 0 10px" }}>
      Alleen voor jezelf, en alleen in deze browser. Er wordt niets opgeslagen bij ons en niets
      gedeeld met je team. Neem het mee naar het overleg of kopieer het hieronder.
    </p>
    <textarea
      id="to-terugblik-veld"
      className="tk-tekstvak"
      rows={6}
      maxLength={2000}
      value={tekst}
      onChange={(e) => schrijfTekst(e.target.value)}
      placeholder="Wat gaat er beter sinds de afspraken? Waar loop je nog tegenaan?"
    />
    <div className="tk-knoppen" style={{ marginTop: 10 }}>
      <button type="button" className="tk-knop tk-knop-rand tk-knop-klein" disabled={!tekst.trim()} onClick={kopieer}>
        {gekopieerd ? "Gekopieerd" : "Kopieer de tekst"}
      </button>
      <button type="button" className="tk-tekstknop" onClick={() => setOpen(false)}>Sluiten</button>
    </div>
  </div>;
}

/** Wat er hierna komt. Afgeleid uit de tijdlijn, of eerlijk leeg. */
function VolgendeStap({ stap, team }) {
  return <section className="to-stap" id="volgende-stap" aria-labelledby="to-stap-kop">
    <p className="to-eyebrow"><span aria-hidden="true">→</span> Onze volgende stap</p>
    <h2 id="to-stap-kop" className="to-stap-titel">
      {stap ? (stap.wat || stap.wanneer) : "Samen bepalen waarop we terugkomen"}
    </h2>
    <p className="to-stap-wanneer">
      {stap
        ? `${stap.wanneer}${stap.stand ? ` · ${stap.stand}` : ""}`
        : "Er is nog geen volgend evaluatiemoment vastgelegd."}
    </p>
    <Terugblik team={team} />
  </section>
}

/* ════════════════════════════════════════════════ secties uitklappen

   Een onderdeel met drie teamdagen erin was één lap tekst: je kreeg alles of
   niets, en wie 8 oktober zocht scrolde langs juni. De zoekindex ging er al van
   uit dat een inklapbaar onderdeel per sectie een adres heeft; alleen het
   scherm deed er niets mee.

   Nu krijgt elke ### een eigen regel die je openklapt. De inleiding -- alles
   vóór de eerste kop -- blijft staan, want dat is waar het onderdeel over gaat
   en dat hoort niet achter een klik.

   Welke sectie open begint, bepaalt het pakket met eersteOpen. En een link met
   een hash opent zijn eigen sectie, ook als die dichtstond: anders kom je uit
   op een dichte regel en denk je dat de link stuk is. */

function Sectieblok({ sectie, adres, open, wissel, haltes }) {
  return <div className="to-sectie" id={adres || undefined} data-open={open ? "ja" : undefined}>
    <h4 className="to-sectie-kop">
      <button type="button" className="to-sectie-knop" aria-expanded={open} onClick={wissel}>
        <span className="to-sectie-tekst">
          {sectie.bovenkopje && <span className="to-sectie-boven">{sectie.bovenkopje}</span>}
          <span className="to-sectie-titel">{sectie.kop}</span>
        </span>
        <span className="to-kruis" aria-hidden="true" />
      </button>
    </h4>
    {open && <div className="to-sectie-meer"><Tekst tijdlijn={haltes}>{sectie.tekst}</Tekst></div>}
  </div>;
}

function Secties({ deel, allesDicht = false }) {
  const { hash } = useLocation();
  const { inleiding, secties } = useMemo(() => splitsInSecties(deel.tekst || ""), [deel.tekst]);
  const adressen = useMemo(() => sectieAdressen(secties), [secties]);
  const haltes = useMemo(() => leesTijdlijn(deel), [deel]);
  const [open, setOpen] = useState(() => (!allesDicht && eersteSectieOpen(deel) && adressen.length ? [adressen[0]] : []));

  const slak = leesHash(hash);
  useEffect(() => {
    if (slak && adressen.includes(slak)) setOpen((o) => (o.includes(slak) ? o : [...o, slak]));
  }, [slak, adressen]);

  // Een onderdeel zonder koppen valt terug op de doorlopende weergave: er is
  // dan niets om in te klappen, en drie regels tekst achter een knop verbergen
  // helpt niemand.
  if (!secties.length) {
    return <Tekst tijdlijn={haltes} plaatsBoven={!heeftTijdlijnplek(deel.tekst)}>{deel.tekst}</Tekst>;
  }

  return <>
    {inleiding && <Tekst tijdlijn={haltes} plaatsBoven={!heeftTijdlijnplek(deel.tekst)}>{inleiding}</Tekst>}
    <div className="to-secties">
      {secties.map((sectie, i) => <Sectieblok
        key={adressen[i] || i}
        sectie={sectie}
        adres={adressen[i]}
        haltes={haltes}
        open={open.includes(adressen[i])}
        wissel={() => setOpen((o) => (o.includes(adressen[i]) ? o.filter((a) => a !== adressen[i]) : [...o, adressen[i]]))}
      />)}
    </div>
  </>;
}

/** Eén onderdeel uit de terugblik: kop, eerste regel, en de tekst erachter.
 *
 * De eerste regel staat er als samenvatting zodat je dicht al ziet waar het
 * onderdeel over gaat. Open staat diezelfde regel bovenaan de tekst zelf, dus
 * dan laten we hem hier weg -- anders leest de lezer hem twee keer. */
/* De vier kompaskleuren, in de volgorde waarin de onderdelen staan.
   De kleur is een geheugensteun om een onderdeel terug te vinden, geen
   domein uit het kompas: welk onderdeel over welk domein gaat, staat in de
   tekst en niet in een streepje van drie pixels. */
const DEELKLEUREN = [
  "var(--tk-insights-blauw)",
  "var(--tk-insights-groen)",
  "var(--tk-insights-geel)",
  "var(--tk-teal)",
];

function Achtergrond({ deel, index = 0, open, wissel, magBewerken, bewerk, boven = null, children }) {
  const samenvatting = eersteRegelVan(deel.tekst);
  return <div
    className="to-achtergrond"
    id={deel.id}
    data-open={open ? "ja" : undefined}
    style={{ "--to-deelkleur": DEELKLEUREN[index % DEELKLEUREN.length] }}
  >
    <h3 className="to-achtergrond-kop">
      <button type="button" className="to-achtergrond-knop" aria-expanded={open} onClick={wissel}>
        <span className="to-achtergrond-tekst">
          <span className="to-achtergrond-titel">{deel.titel}</span>
          {!open && samenvatting && <span className="to-achtergrond-zin">{samenvatting}</span>}
        </span>
        <span className="to-kruis" aria-hidden="true" />
      </button>
    </h3>
    {open && <div className="to-achtergrond-meer">
      {isVerborgen(deel) && <p className="to-verborgenregel">
        <strong>Niet zichtbaar voor het team.</strong> Alleen jullie zien dit onderdeel.
      </p>}
      {boven}
      {deel.tekst && deel.tekst.trim()
        ? (magInklappen(deel)
          ? <Secties deel={deel} allesDicht={Boolean(boven)} />
          : <Tekst tijdlijn={leesTijdlijn(deel)} plaatsBoven={!heeftTijdlijnplek(deel.tekst)}>{deel.tekst}</Tekst>)
        : <Leeg titel="Hier staat nog niets" uitleg="Dit onderdeel is ingericht maar heeft nog geen inhoud." />}
      {children}
      {magBewerken && <div className="to-kopknoppen">
        <button className="to-bewerkknop" type="button" onClick={bewerk}>
          <span aria-hidden="true">✎</span> Tekst bewerken
        </button>
      </div>}
    </div>}
  </div>;
}

/* ════════════════════════════════════════════════ een onderdeel instellen

   Alles aan een onderdeel behalve de tekst kon alleen via de brontekst: de
   json exporteren, met de hand bijwerken, het pakket terugzetten. Voor het
   aanzetten van één vlaggetje. En een export verjaart zodra er een document
   bij komt, dus dan begint de ronde opnieuw.

   Hier staat hetzelfde achter een formulier. Wat er niet in staat is
   verwijderen: een onderdeel weggooien neemt zijn tekst mee en er is geen
   historie om op terug te vallen. Verbergen doet wat je wilt en is omkeerbaar. */

const STANDWOORDEN = "afgerond, afgesloten, gedaan, klaar of geweest";

function Rijknoppen({ index, aantal, verplaats, verwijder, wat }) {
  return <div className="to-rijknoppen">
    <button type="button" className="to-rijknop" disabled={index === 0}
      onClick={() => verplaats(index, index - 1)} aria-label={`${wat} omhoog`}>↑</button>
    <button type="button" className="to-rijknop" disabled={index === aantal - 1}
      onClick={() => verplaats(index, index + 1)} aria-label={`${wat} omlaag`}>↓</button>
    {verwijder && <button type="button" className="to-rijknop to-rijknop-weg"
      onClick={() => verwijder(index)} aria-label={`${wat} verwijderen`}>×</button>}
  </div>;
}

function verzet(lijst, van, naar) {
  if (naar < 0 || naar >= lijst.length) return lijst;
  const kopie = [...lijst];
  const [eruit] = kopie.splice(van, 1);
  kopie.splice(naar, 0, eruit);
  return kopie;
}

function Instellingen({ deel, opslaan, klaar }) {
  const [titel, setTitel] = useState(deel.titel || "");
  const [groep, setGroep] = useState(deel.groep || "");
  const [inklapbaar, setInklapbaar] = useState(deel.inklapbaar === true);
  const [eersteOpen, setEersteOpen] = useState(deel.eersteOpen === true);
  const [haltes, setHaltes] = useState(() => (Array.isArray(deel.tijdlijn) ? deel.tijdlijn : []).map((h) => ({
    wanneer: h.wanneer || "", wat: h.wat || "", stand: h.stand || "",
  })));
  const [bezig, setBezig] = useState(false);
  const [fout, setFout] = useState("");

  const secties = useMemo(() => splitsInSecties(deel.tekst || "").secties.length, [deel.tekst]);

  function wijzigHalte(i, veld, waarde) {
    setHaltes((h) => h.map((halte, j) => (j === i ? { ...halte, [veld]: waarde } : halte)));
  }

  async function bewaar() {
    setBezig(true);
    setFout("");
    try {
      await opslaan({
        instellingen: { id: deel.id, titel, groep, inklapbaar, eersteOpen },
        tijdlijn: { id: deel.id, haltes },
      });
      klaar(true);
    } catch (err) {
      setFout(err.message || "Opslaan is niet gelukt. Je wijzigingen staan nog in het formulier.");
    } finally {
      setBezig(false);
    }
  }

  return <div className="to-bewerk">
    <p className="tk-label">Instellingen van {deel.titel}</p>
    <p className="to-bewerk-uitleg">
      De tekst wijzig je met <strong>Tekst bewerken</strong>. Hier staat de rest: hoe het onderdeel heet,
      waar het staat en hoe het opent.
    </p>

    <label className="to-veld"><span className="tk-label">Titel</span>
      <input className="tk-invoer" maxLength={160} value={titel} disabled={bezig}
        onChange={(e) => setTitel(e.target.value)} /></label>

    <label className="to-veld"><span className="tk-label">Groep (mag leeg)</span>
      <input className="tk-invoer" maxLength={60} value={groep} disabled={bezig}
        onChange={(e) => setGroep(e.target.value)} /></label>
    <p className="to-bewerk-uitleg">
      Alleen de groep <strong>Werkvormen</strong> verplaatst een onderdeel naar het blok onderaan.
      Elke andere groep, of geen groep, houdt het bij Terugblik en achtergrond.
    </p>

    <label className="to-aanvink">
      <input type="checkbox" checked={inklapbaar} disabled={bezig}
        onChange={(e) => setInklapbaar(e.target.checked)} />
      <span>Secties apart uitklapbaar{secties >= 2
        ? ` (dit onderdeel heeft ${secties} koppen)`
        : " (werkt pas vanaf twee ###-koppen)"}</span>
    </label>

    <label className="to-aanvink">
      <input type="checkbox" checked={eersteOpen} disabled={bezig || !inklapbaar}
        onChange={(e) => setEersteOpen(e.target.checked)} />
      <span>Eerste sectie staat meteen open</span>
    </label>

    <p className="tk-label to-veldkop">Tijdlijn</p>
    <p className="to-bewerk-uitleg">
      De haltes onder <code>[tijdlijn]</code> in de tekst. De eerste halte zonder een stand uit
      {" "}{STANDWOORDEN} wordt &ldquo;Onze volgende stap&rdquo; bovenaan de pagina.
    </p>
    {haltes.length === 0 && <p className="to-bewerk-uitleg">Dit onderdeel heeft geen tijdlijn.</p>}
    {haltes.map((halte, i) => <div className="to-halterij" key={i}>
      <input className="tk-invoer" placeholder="Wanneer" maxLength={60} value={halte.wanneer}
        disabled={bezig} aria-label={`Halte ${i + 1}: wanneer`}
        onChange={(e) => wijzigHalte(i, "wanneer", e.target.value)} />
      <input className="tk-invoer" placeholder="Wat" maxLength={120} value={halte.wat}
        disabled={bezig} aria-label={`Halte ${i + 1}: wat`}
        onChange={(e) => wijzigHalte(i, "wat", e.target.value)} />
      <input className="tk-invoer" placeholder="Stand" maxLength={60} value={halte.stand}
        disabled={bezig} aria-label={`Halte ${i + 1}: stand`}
        onChange={(e) => wijzigHalte(i, "stand", e.target.value)} />
      <Rijknoppen index={i} aantal={haltes.length} wat={`Halte ${i + 1}`}
        verplaats={(van, naar) => setHaltes((h) => verzet(h, van, naar))}
        verwijder={(j) => setHaltes((h) => h.filter((_, k) => k !== j))} />
    </div>)}
    <button type="button" className="tk-knop tk-knop-rand tk-knop-klein" disabled={bezig || haltes.length >= 12}
      onClick={() => setHaltes((h) => [...h, { wanneer: "", wat: "", stand: "" }])}>Halte toevoegen</button>

    {fout && <p role="alert">{fout}</p>}
    <div className="to-bewerk-knoppen">
      <button className="tk-knop" type="button" onClick={bewaar} disabled={bezig}>
        {bezig ? "Opslaan…" : "Instellingen opslaan"}
      </button>
      <button className="tk-knop tk-knop-rand" type="button" onClick={() => klaar(false)} disabled={bezig}>Annuleren</button>
    </div>
  </div>;
}

/* De vorige versies van een tekst.

   Bewerken is hier alles selecteren en plakken. Eén misser en de vorige tekst
   bestond niet meer, want die stond nergens anders. Nu wordt hij bewaard vóór
   hij wordt overschreven, en is hij met één knop terug te zetten.

   Terugzetten loopt langs dezelfde poort als elke andere tekstwijziging, dus
   de tekst die je vervangt wordt op zijn beurt bewaard. Je kunt dus ook een
   terugzetactie weer terugdraaien. */

function Historie({ team, uid, deel, klaar }) {
  const [lijst, setLijst] = useState(null);
  const [fout, setFout] = useState("");
  const [bezig, setBezig] = useState("");

  useEffect(() => {
    let weg = false;
    haalRevisies(team, deel.id)
      .then((uit) => { if (!weg) setLijst(uit); })
      .catch((err) => { if (!weg) setFout(err.message || "De historie kon niet worden geladen."); });
    return () => { weg = true; };
  }, [team, deel.id]);

  async function terug(revisie) {
    if (!window.confirm(`De tekst van ${deel.titel} terugzetten naar de versie van ${schrijfDatum(revisie.bewaardOp?.toDate?.() || new Date())}? De tekst die er nu staat wordt bewaard.`)) return;
    setBezig(revisie.id); setFout("");
    try {
      await zetRevisieTerug(team, uid, deel.id, revisie.tekst);
      klaar(true);
    } catch (err) {
      setFout(err.message || "Terugzetten is niet gelukt.");
      setBezig("");
    }
  }

  return <div className="to-bewerk">
    <p className="tk-label">Vorige versies van {deel.titel}</p>
    <p className="to-bewerk-uitleg">
      Bewaard telkens vlak voordat de tekst werd overschreven. Alleen jullie tweeën zien dit.
    </p>
    {fout && <p role="alert">{fout}</p>}
    {lijst === null && !fout && <p className="to-bewerk-uitleg">Laden…</p>}
    {lijst && !lijst.length && <p className="to-bewerk-uitleg">
      Nog geen eerdere versies. De eerstvolgende keer dat je deze tekst opslaat, komt de huidige hier te staan.
    </p>}
    {lijst && lijst.length > 0 && <ul className="to-ordelijst">
      {lijst.map((revisie) => <li key={revisie.id} className="to-orderij">
        <span className="to-ordetitel">
          {revisie.bewaardOp?.toDate ? schrijfDatum(revisie.bewaardOp.toDate()) : "onbekende datum"}
          <em> · {revisie.tekst.length} tekens</em>
        </span>
        <button type="button" className="tk-knop tk-knop-rand tk-knop-klein"
          disabled={!!bezig} onClick={() => terug(revisie)}>
          {bezig === revisie.id ? "Terugzetten…" : "Terugzetten"}
        </button>
      </li>)}
    </ul>}
    <div className="to-bewerk-knoppen">
      <button className="tk-knop tk-knop-rand" type="button" onClick={() => klaar(false)}>Sluiten</button>
    </div>
  </div>;
}

/* Wat klopt er niet meer?

   Een omgeving veroudert zonder dat er iets afgaat. Vanmiddag stonden er zes
   zinnen in die weken niet meer klopten -- een blok dat een terugkoppeling
   beloofde die er allang was, een getal dat niet strookte met het aantal
   kaarten, een onderdeel met vier koppen dat als lap tekst rendeerde. Ze kwamen
   pas boven water doordat iemand alles regel voor regel naliep.

   Dit paneel rekent het uit bij het openen van Beheer. Niet om te zeuren: een
   melding die te vaak onterecht afgaat lees je na twee keer niet meer, dus waar
   het kan vergelijkt de controle wat de tekst zégt met wat er werkelijk staat. */

function Controle({ inhoud, ga }) {
  const { fouten, letop } = useMemo(() => controleerOmgeving(inhoud), [inhoud]);

  const regel = (melding, i) => <li key={i} className="to-controleregel">
    {melding.titel
      ? <button type="button" className="to-controlenaar" onClick={() => ga(melding.onderdeelId)}>{melding.titel}</button>
      : <span className="to-controlenaar to-controlenaar-leeg">De omgeving</span>}
    <span>{melding.tekst}</span>
  </li>;

  return <div className="to-controle">
    <p className="tk-label">Wat klopt niet meer</p>
    {!fouten.length && !letop.length && <p className="to-bewerk-uitleg">
      Niets gevonden. De teksten, de kaarten en de tijdlijn spreken elkaar niet tegen.
    </p>}
    {fouten.length > 0 && <>
      <p className="to-controlekop to-controlekop-fout">Klopt niet · {fouten.length}</p>
      <ul className="to-controlelijst">{fouten.map(regel)}</ul>
    </>}
    {letop.length > 0 && <>
      <p className="to-controlekop">Even naar kijken · {letop.length}</p>
      <ul className="to-controlelijst">{letop.map(regel)}</ul>
    </>}
  </div>;
}

/** Een onderdeel erbij, en de volgorde van de onderdelen. */
function Onderdeelbeheer({ inhoud, opslaan, herladen }) {
  const onderdelen = Array.isArray(inhoud.onderdelen) ? inhoud.onderdelen : [];
  const [titel, setTitel] = useState("");
  const [groep, setGroep] = useState("");
  const [na, setNa] = useState("");
  const [bezig, setBezig] = useState(false);
  const [fout, setFout] = useState("");
  const [klaar, setKlaar] = useState("");

  async function doe(wens, melding) {
    setBezig(true); setFout(""); setKlaar("");
    try {
      await opslaan(wens);
      setKlaar(melding);
      herladen();
    } catch (err) {
      setFout(err.message || "Opslaan is niet gelukt.");
    } finally { setBezig(false); }
  }

  return <div className="to-onderdeelbeheer">
    <p className="tk-label">Onderdelen</p>
    <p className="to-bewerk-uitleg">
      De volgorde waarin ze op de pagina staan. Een nieuw onderdeel komt verborgen binnen,
      zodat je het eerst kunt vullen.
    </p>
    <ol className="to-ordelijst">
      {onderdelen.map((deel, i) => <li key={deel.id} className="to-orderij">
        <span className="to-ordetitel">{deel.titel}{deel.verborgen === true && <em> · verborgen</em>}</span>
        <Rijknoppen index={i} aantal={onderdelen.length} wat={deel.titel}
          verplaats={(van, naar) => doe(
            { volgorde: { ids: verzet(onderdelen, van, naar).map((d) => d.id) } },
            `"${deel.titel}" is verplaatst.`,
          )} />
      </li>)}
    </ol>

    <label className="to-veld"><span className="tk-label">Titel van het nieuwe onderdeel</span>
      <input className="tk-invoer" maxLength={160} value={titel} disabled={bezig}
        onChange={(e) => setTitel(e.target.value)} /></label>
    <label className="to-veld"><span className="tk-label">Groep (mag leeg)</span>
      <input className="tk-invoer" maxLength={60} value={groep} disabled={bezig}
        onChange={(e) => setGroep(e.target.value)} /></label>
    <label className="to-veld"><span className="tk-label">Komt na</span>
      <select className="tk-invoer" value={na} disabled={bezig} onChange={(e) => setNa(e.target.value)}>
        <option value="">(onderaan)</option>
        {onderdelen.map((deel) => <option key={deel.id} value={deel.id}>{deel.titel}</option>)}
      </select></label>

    {fout && <p role="alert">{fout}</p>}
    {klaar && <p role="status">{klaar}</p>}
    <button type="button" className="tk-knop tk-knop-rand" disabled={bezig || !titel.trim() || onderdelen.length >= 12}
      onClick={() => doe({ nieuwOnderdeel: { titel, groep, na } }, `"${titel.trim()}" staat er nu bij, nog verborgen voor het team.`)
        .then(() => { setTitel(""); setGroep(""); setNa(""); })}>
      Onderdeel toevoegen
    </button>
    {onderdelen.length >= 12 && <p className="to-bewerk-uitleg">Twaalf onderdelen is het maximum.</p>}
  </div>;
}

/* ───────────────────────────────────────────────── na de teamdag

   Eén teamdag levert een terugblik op, een stel afspraken en een halte op de
   tijdlijn. Dat zijn drie onderdelen en drie bewerkroutes, en wie er één
   vergeet laat een omgeving achter die zichzelf tegenspreekt -- zoals de tekst
   die weken "drie afspraken" zei terwijl er zes stonden.

   Hier is het één invulling. Het scherm toont eerst wat er gaat veranderen en
   slaat daarna alles in één schrijfactie op: tussen de eerste en de laatste
   wijziging kan er dus geen stand bestaan waarin de helft er al staat.

   Welke onderdelen het raakt, staat niet in dit bestand. vindPlekken leidt dat
   af uit de markeringen in de teksten zelf, zodat dit formulier ook werkt in
   een omgeving die anders is ingedeeld dan die van de eerste klant. */

function Veld({ label, uitleg, waarde, zet, bezig, regels, lengte }) {
  return <label className="to-veld">
    <span className="tk-label">{label}</span>
    {regels
      ? <textarea className="tk-tekstvak" rows={regels} maxLength={lengte || 20000} value={waarde}
        disabled={bezig} onChange={(e) => zet(e.target.value)} />
      : <input className="tk-invoer" maxLength={lengte || 160} value={waarde}
        disabled={bezig} onChange={(e) => zet(e.target.value)} />}
    {uitleg && <span className="to-bewerk-uitleg">{uitleg}</span>}
  </label>;
}

function NaDeTeamdag({ inhoud, opslaan, herladen }) {
  const plekken = useMemo(() => vindPlekken(inhoud), [inhoud]);
  const beginHaltes = () => (plekken.tijdlijn ? leesTijdlijn(plekken.tijdlijn) : [])
    .map((h) => ({ wanneer: h.wanneer, wat: h.wat, stand: h.stand }));
  const [invoer, setInvoer] = useState(() => ({ ...legeInvoer(), haltes: beginHaltes() }));
  const [kijken, setKijken] = useState(false);
  const [bezig, setBezig] = useState(false);
  const [fout, setFout] = useState("");
  const [klaar, setKlaar] = useState("");

  const zet = (veld) => (waarde) => { setInvoer((i) => ({ ...i, [veld]: waarde })); setKijken(false); };
  const zetAfspraak = (i, veld, waarde) => {
    setInvoer((inv) => ({ ...inv, afspraken: inv.afspraken.map((a, j) => (j === i ? { ...a, [veld]: waarde } : a)) }));
    setKijken(false);
  };
  const zetHalte = (i, veld, waarde) => {
    setInvoer((inv) => ({ ...inv, haltes: inv.haltes.map((h, j) => (j === i ? { ...h, [veld]: waarde } : h)) }));
    setKijken(false);
  };

  const uitkomst = useMemo(() => maakWijziging(inhoud, invoer), [inhoud, invoer]);
  const ingevuld = Boolean(invoer.datum.trim() || invoer.titel.trim() || invoer.terugblik.trim()
    || invoer.afspraken.some((a) => a.titel.trim()));

  async function bewaar() {
    setBezig(true); setFout(""); setKlaar("");
    try {
      await opslaan(uitkomst.wijziging);
      const geraakt = uitkomst.voorbeeld.length;
      setKlaar(`Opgeslagen. ${geraakt === 1 ? "Één onderdeel is" : `${geraakt} onderdelen zijn`} bijgewerkt;`
        + " de vorige tekst staat bij Vorige versies.");
      setInvoer({ ...legeInvoer(), haltes: [] });
      setKijken(false);
      herladen();
    } catch (err) {
      setFout(err.message || "Opslaan is niet gelukt. Je invulling staat nog in het formulier.");
    } finally {
      setBezig(false);
    }
  }

  return <details className="to-nadag">
    <summary className="to-nadag-kop">
      <span className="tk-label">Na de teamdag</span>
      <span className="to-pijl" aria-hidden="true" />
    </summary>
    <div className="to-nadag-meer">
      <p className="to-bewerk-uitleg">
        Vul de dag één keer in. Je ziet eerst wat er verandert; opslaan werkt daarna alle
        onderdelen in één keer bij. Documenten voeg je los toe, hierboven bij Documenten.
      </p>

      {!plekken.terugblik && !plekken.afspraken && !plekken.tijdlijn && <p role="alert">
        In deze omgeving staat geen <code>[afspraken]</code>, geen <code>[tijdlijn]</code> en geen
        terugblik met een datum boven de kop. Zonder een van die drie weet dit formulier niet
        waar de inhoud heen moet.
      </p>}

      {plekken.terugblik && <>
        <p className="tk-label to-veldkop">De dag · komt bij {plekken.terugblik.titel}</p>
        <div className="to-nadag-rij">
          <Veld label="Datum" waarde={invoer.datum} zet={zet("datum")} bezig={bezig} lengte={40}
            uitleg="Zoals het op het scherm komt, bijvoorbeeld 27 november 2026." />
          <label className="to-veld"><span className="tk-label">Soort</span>
            <select className="tk-invoer" value={invoer.soort} disabled={bezig}
              onChange={(e) => zet("soort")(e.target.value)}>
              {SOORTEN.map((soort) => <option key={soort} value={soort}>{soort}</option>)}
            </select>
          </label>
        </div>
        <Veld label="Titel van de dag" waarde={invoer.titel} zet={zet("titel")} bezig={bezig}
          uitleg="Wordt de kop van de terugblik, bijvoorbeeld “Samen kiezen en afmaken”." />
        <Veld label="Terugblik" regels={8} waarde={invoer.terugblik} zet={zet("terugblik")} bezig={bezig}
          uitleg="Gewone alinea's, met een lege regel ertussen. Koppen hoef je niet te typen." />
      </>}

      {plekken.afspraken && <>
        <p className="tk-label to-veldkop">Afspraken · komen bij {plekken.afspraken.titel}</p>
        <p className="to-bewerk-uitleg">
          Ze worden genummerd achter de afspraken die er al staan. De nummering en de
          opmaak doet het formulier.
        </p>
        {invoer.afspraken.map((afspraak, i) => <div className="to-nadag-kaart" key={i}>
          <div className="to-nadag-kaartkop">
            <span className="tk-label">Afspraak {i + 1}</span>
            <button type="button" className="to-rijknop" disabled={bezig} aria-label={`Afspraak ${i + 1} verwijderen`}
              onClick={() => { setInvoer((inv) => ({ ...inv, afspraken: inv.afspraken.filter((_, j) => j !== i) })); setKijken(false); }}>×</button>
          </div>
          <Veld label="Titel" waarde={afspraak.titel} bezig={bezig} zet={(w) => zetAfspraak(i, "titel", w)} />
          <Veld label="In één zin" regels={2} lengte={600} waarde={afspraak.samenvatting} bezig={bezig}
            zet={(w) => zetAfspraak(i, "samenvatting", w)} />
          <Veld label="Trekker (mag leeg)" waarde={afspraak.trekker} bezig={bezig}
            zet={(w) => zetAfspraak(i, "trekker", w)}
            uitleg="Zonder trekker meldt de controle de afspraak als openstaand." />
          <Veld label="Toelichting (mag leeg)" regels={3} lengte={2000} waarde={afspraak.toelichting} bezig={bezig}
            zet={(w) => zetAfspraak(i, "toelichting", w)}
            uitleg="Komt achter het uitklappen van de kaart te staan." />
        </div>)}
        <button type="button" className="tk-knop tk-knop-rand tk-knop-klein" disabled={bezig || invoer.afspraken.length >= 12}
          onClick={() => { setInvoer((inv) => ({ ...inv, afspraken: [...inv.afspraken, legeAfspraak()] })); setKijken(false); }}>
          Afspraak toevoegen
        </button>
      </>}

      {plekken.tijdlijn && <>
        <p className="tk-label to-veldkop">Tijdlijn · bij {plekken.tijdlijn.titel}</p>
        <p className="to-bewerk-uitleg">
          De haltes zoals ze er nu staan. Zet af wat gebeurd is en vul aan wat erbij komt; de eerste
          halte zonder een stand uit {STANDWOORDEN} wordt &ldquo;Onze volgende stap&rdquo;.
        </p>
        {invoer.haltes.map((halte, i) => <div className="to-halterij" key={i}>
          <input className="tk-invoer" placeholder="Wanneer" maxLength={60} value={halte.wanneer}
            disabled={bezig} aria-label={`Halte ${i + 1}: wanneer`}
            onChange={(e) => zetHalte(i, "wanneer", e.target.value)} />
          <input className="tk-invoer" placeholder="Wat" maxLength={120} value={halte.wat}
            disabled={bezig} aria-label={`Halte ${i + 1}: wat`}
            onChange={(e) => zetHalte(i, "wat", e.target.value)} />
          <input className="tk-invoer" placeholder="Stand" maxLength={60} value={halte.stand}
            disabled={bezig} aria-label={`Halte ${i + 1}: stand`}
            onChange={(e) => zetHalte(i, "stand", e.target.value)} />
          <Rijknoppen index={i} aantal={invoer.haltes.length} wat={`Halte ${i + 1}`}
            verplaats={(van, naar) => { setInvoer((inv) => ({ ...inv, haltes: verzet(inv.haltes, van, naar) })); setKijken(false); }}
            verwijder={(j) => { setInvoer((inv) => ({ ...inv, haltes: inv.haltes.filter((_, k) => k !== j) })); setKijken(false); }} />
        </div>)}
        <button type="button" className="tk-knop tk-knop-rand tk-knop-klein" disabled={bezig || invoer.haltes.length >= 12}
          onClick={() => { setInvoer((inv) => ({ ...inv, haltes: [...inv.haltes, { wanneer: "", wat: "", stand: "" }] })); setKijken(false); }}>
          Halte toevoegen
        </button>
      </>}

      {/* Het voorbeeld. De nieuwe teksten bestaan al vóór het opslaan, dus ze
          kunnen net zo goed eerst worden getoond -- dat is de goedkope helft
          van concept-en-voorbeeld, zonder een tweede plek om op te slaan. */}
      {kijken && uitkomst.fouten.length > 0 && <div className="to-nadag-voorbeeld">
        <p className="to-controlekop to-controlekop-fout">Dit kan nog niet opgeslagen worden</p>
        <ul className="to-controlelijst">
          {uitkomst.fouten.map((f, i) => <li key={i} className="to-controleregel"><span>{f}</span></li>)}
        </ul>
      </div>}

      {kijken && !uitkomst.fouten.length && <div className="to-nadag-voorbeeld">
        <p className="to-controlekop">Dit gaat er veranderen</p>
        {uitkomst.voorbeeld.map((stuk, i) => <div className="to-nadag-stuk" key={i}>
          <p className="to-nadag-stukkop">{stuk.titel} · {stuk.wat}</p>
          <pre className="to-nadag-fragment">{stuk.fragment}</pre>
        </div>)}
      </div>}

      {fout && <p role="alert">{fout}</p>}
      {klaar && <p role="status">{klaar}</p>}

      <div className="to-bewerk-knoppen">
        {!kijken
          ? <button type="button" className="tk-knop" disabled={bezig || !ingevuld} onClick={() => setKijken(true)}>
            Bekijk wat er verandert
          </button>
          : <button type="button" className="tk-knop" disabled={bezig || uitkomst.fouten.length > 0} onClick={bewaar}>
            {bezig ? "Opslaan…" : "Opslaan"}
          </button>}
        {kijken && <button type="button" className="tk-knop tk-knop-rand" disabled={bezig}
          onClick={() => setKijken(false)}>Terug naar het formulier</button>}
      </div>
    </div>
  </details>;
}

function Omgeving({ team, uid, leden, magInrichten }) {
  const { onderdeelId } = useParams();
  const { hash } = useLocation();
  const navigeer = useNavigate();
  const [omgeving, setOmgeving] = useState(null);
  const [laden, setLaden] = useState(true);
  const [fout, setFout] = useState("");
  const [versie, setVersie] = useState(0);
  const [notities, setNotities] = useState("");
  const [bewerkt, setBewerkt] = useState("");
  const [instelt, setInstelt] = useState("");
  const [historie, setHistorie] = useState("");
  const [bezig, setBezig] = useState("");
  const [melding, setMelding] = useState("");
  useEffect(() => {
    let geldig = true;
    setLaden(true); setFout("");
    haalOmgeving(team, uid).then((data) => {
      if (!geldig) return;
      setOmgeving(data); setNotities(data?.beheer?.notities || "");
    }).catch(() => { if (geldig) setFout("De teamomgeving kon niet worden geladen. Controleer je verbinding en teamtoegang en probeer opnieuw."); })
      .finally(() => { if (geldig) setLaden(false); });
    return () => { geldig = false; };
  }, [team.orgId, team.teamId, uid, versie]); // eslint-disable-line react-hooks/exhaustive-deps

  // Het adres wijst nu een plek op deze pagina aan in plaats van een tabblad.
  // /app/teamomgeving/overzicht klapt dat onderdeel open en springt ernaartoe;
  // een gedeelde link en een zoektreffer komen dus nog steeds uit waar ze
  // altijd uitkwamen, alleen staat de rest van de pagina er nu omheen.
  //
  // Een onderdeel dat verborgen is voor deze lezer bestaat voor hem niet: het
  // adres doet dan niets. Dat is wat een rechtstreeks ingetikt adres tegenhoudt.
  const [geopend, setGeopend] = useState("");
  const [bewerkstand, setBewerkstand] = useState(false);
  const [beheerOpen, setBeheerOpen] = useState(false);
  // null zolang Pulsstand nog niet weet of er een ronde openstaat. Dan tonen we
  // geen van beide kaarten: eerst de verkeerde laten zien en hem daarna
  // vervangen is onrustiger dan een halve seconde niets.
  const [pulsStaat, setPulsStaat] = useState(null);

  useEffect(() => {
    if (!omgeving || !onderdeelId) return undefined;
    const bestaat = zichtbareOnderdelen(omgeving.inhoud, omgeving.magBeheer).some((d) => d.id === onderdeelId);
    if (!bestaat) return undefined;
    setGeopend(onderdeelId);
    const beeld = requestAnimationFrame(() => {
      const el = document.getElementById(onderdeelId);
      if (el && el.scrollIntoView) el.scrollIntoView({ block: "start", behavior: "auto" });
    });
    return () => cancelAnimationFrame(beeld);
  }, [omgeving, onderdeelId]);

  // Naar de aangewezen plek springen. Staat die al in beeld -- bijvoorbeeld
  // omdat je er net zelf op klikte -- dan hoort de pagina niet alsnog te
  // verspringen.
  useEffect(() => {
    const slak = leesHash(hash);
    if (!slak) return undefined;
    const beeld = requestAnimationFrame(() => {
      const el = document.getElementById(slak);
      if (!el || !el.scrollIntoView) return;
      const rand = el.getBoundingClientRect();
      if (rand.top >= 96 && rand.top <= window.innerHeight - 96) return;
      const rustig = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ block: "start", behavior: rustig ? "auto" : "smooth" });
    });
    return () => cancelAnimationFrame(beeld);
  }, [hash]);

  async function download(bestand) {
    setBezig(bestand.id); setMelding("");
    try {
      const bytes = await haalOmgevingPdf(team, bestand);
      const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
      const a = document.createElement("a"); a.href = url; a.download = bestand.naam; a.click();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      setMelding("De gecontroleerde pdf is klaar voor downloaden.");
    } catch (err) { setMelding(err.message || "Downloaden is niet gelukt. Probeer opnieuw."); }
    finally { setBezig(""); }
  }
  // Alleen de twee begeleiders komen op dit onderdeel, en het bestand wordt in
  // de browser zelf gemaakt: er gaat niets naar een server.
  function exporteerBron() {
    setMelding("");
    try {
      const tekst = JSON.stringify(maakBronPakket(omgeving), null, 2);
      const url = URL.createObjectURL(new Blob([tekst], { type: "application/json" }));
      const a = document.createElement("a"); a.href = url; a.download = "teamomgeving-brontekst.json"; a.click();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      setMelding("De brontekst is gedownload.");
    } catch (err) { setMelding(err.message || "De brontekst kon niet worden klaargezet."); }
  }

  async function zetZichtbaarheid(deel) {
    setBezig("zichtbaarheid"); setMelding("");
    try {
      await werkZichtbaarheidBij(team, uid, deel.id, !isVerborgen(deel));
      setMelding(isVerborgen(deel)
        ? `"${deel.titel}" staat weer in beeld voor het team.`
        : `"${deel.titel}" is verborgen. De tekst blijft bewaard; alleen jullie zien hem nog.`);
      setVersie((v) => v + 1);
    } catch (err) {
      setMelding(err.message || "Dat is niet gelukt. Ververs het scherm en probeer het opnieuw.");
    } finally { setBezig(""); }
  }

  async function bewaar() {
    setBezig("notities"); setMelding("");
    try { await bewaarOmgevingNotities(team, notities); setMelding("Bespreeknotities opgeslagen. Alleen de twee aangewezen begeleiders kunnen ze lezen."); }
    catch (err) { setMelding(err.message || "Opslaan is niet gelukt. Je tekst staat nog in het invoerveld."); }
    finally { setBezig(""); }
  }
  if (laden) return <p role="status">Teamomgeving laden…</p>;
  if (fout) return <div role="alert"><p>{fout}</p><button className="tk-knop" onClick={() => setVersie((v) => v + 1)}>Opnieuw proberen</button></div>;
  if (!omgeving) return magInrichten ? <Inrichten team={team} uid={uid} leden={leden} herladen={() => setVersie((v) => v + 1)} /> : <p>Voor dit team is nog geen teamomgeving ingericht.</p>;

  const documenten = omgeving.inhoud.documenten || [];
  const bijgewerkt = leesBijgewerkt(omgeving.inhoud);
  const zichtbaar = zichtbareOnderdelen(omgeving.inhoud, omgeving.magBeheer);
  const aanvullen = omgeving.magBeheer
    ? "Zet de bewerkstand aan om hem te vullen."
    : "De twee begeleiders van dit team vullen dit aan.";

  // De afspraken komen uit het onderdeel dat ze met [afspraken] aanwijst. Wat
  // er in dat onderdeel verder staat -- de geschiedenis, de toets voor nieuw
  // werk -- blijft gewoon staan, alleen een blok lager.
  const afsprakendeel = zichtbaar.find((d) => heeftAfsprakenplek(d.tekst)) || null;
  const { kaarten, rest } = afsprakendeel ? leesAfspraken(afsprakendeel.tekst) : { kaarten: [], rest: "" };
  const stap = leesVolgendeStap(omgeving.inhoud, omgeving.magBeheer);

  // Het onderdeel met de pulsvragen, zodat de stand hierboven kan tellen welke
  // antwoorden compleet zijn.
  const teamcheckdeel = zichtbaar.find((d) => d.id === "teamcheck") || null;
  const pulsVragenset = teamcheckdeel
    ? { stellingen: leesVragen(teamcheckdeel.tekst), openVraag: leesOpenVraag(teamcheckdeel.tekst) }
    : null;

  // Een onderdeel hoort onderaan bij de ingangen als het pakket dat zegt met de
  // groep "Werkvormen". Raden welke tekst een werkvorm is, kan het scherm niet.
  const isWerkvorm = (d) => typeof d.groep === "string" && /^werkvormen$/i.test(d.groep.trim());
  const werkvormen = zichtbaar.filter(isWerkvorm);
  // Het onderdeel met de afspraken houdt zijn oorspronkelijke tekst bij zich:
  // de bewerker hoort het hele onderdeel te openen, niet de helft die hier
  // overbleef.
  const achtergrond = zichtbaar
    .filter((d) => !isWerkvorm(d))
    .map((d) => (afsprakendeel && d.id === afsprakendeel.id ? { ...d, tekst: rest, origineel: d.tekst } : d))
    .filter((d) => d.tekst && d.tekst.trim());

  const UITLEG = "Markdown. ### is een kop, - een opsomming, ** ** vet. Een regel [tijdlijn] zet de lijn op die plek; een regel [afspraken] maakt van de genummerde lijst eronder de afspraakkaarten bovenaan.";

  function bewerkerVoor(deel) {
    return <Bewerker
      label={`Tekst van ${deel.titel}`}
      uitleg={UITLEG}
      waarde={deel.origineel || deel.tekst || ""}
      tijdlijn={leesTijdlijn(deel)}
      inklapbaar={magInklappen(deel)}
      opslaan={(tekst) => werkTekstenBij(team, uid, { onderdeel: { id: deel.id, tekst } })}
      klaar={(bewaard) => { setBewerkt(""); if (bewaard) setVersie((v) => v + 1); }}
    />;
  }

  return <>
    <header className="to-kop">
      <div className="to-koptekst">
        <h1 className="to-titel">Onze teamomgeving</h1>
        <p className="to-context">Wat we afspreken. Wat we uitproberen. Hoe we verdergaan.</p>
      </div>
      <div className="to-kopacties">
        <Zoeken inhoud={omgeving.inhoud} magBeheer={omgeving.magBeheer} ga={(id, slak) => { setMelding(""); navigeer(maakAdres(id, slak)); }} />
        {omgeving.magBeheer && <div className="to-beheerknoppen">
          <button
            type="button"
            className="to-bewerkknop"
            aria-pressed={bewerkstand}
            onClick={() => setBewerkstand((v) => !v)}
          >
            {bewerkstand ? "Bewerkstand uit" : "Bewerkstand"}
          </button>
          <button
            type="button"
            className="to-bewerkknop"
            aria-expanded={beheerOpen}
            onClick={() => setBeheerOpen((v) => !v)}
          >
            Beheer
          </button>
        </div>}
      </div>
    </header>

    {/* De beheerknoppen staan niet meer in de lopende tekst maar in de kop, en
        ze staan standaard uit. Wat een beheerder hier ziet is dus hetzelfde als
        wat zijn team ziet -- dat is de controle die anders een apart knopje
        "bekijk als teamlid" had moeten worden. */}
    {omgeving.magBeheer && bewerkstand && <p className="to-bewerkmelding" role="status">
      De bewerkknoppen staan aan. Zet de bewerkstand uit om de pagina te zien zoals je team hem ziet.
    </p>}

    {/* Wat er hierna gebeurt, staat boven waar we het over eens zijn. Dit is
        het enige op deze pagina waar iemand iets mee moet; het stond achter zes
        afspraakkaarten, twee schermen naar beneden.

        Loopt er een pulsmeting, dan wint die van de tijdlijn. De tijdlijn is
        een planning en zei "Eerste pulsmeting · Begin december · Gepland"
        terwijl de ronde allang openstond; wat in de database staat is wat er
        werkelijk aan de hand is. Zodra de ronde dicht is komt de planning
        vanzelf terug. */}
    <Pulsstand
      team={team}
      uid={uid}
      magBeheer={omgeving.magBeheer}
      aantalLeden={leden.length}
      vragenset={pulsVragenset}
      onStaat={setPulsStaat}
    />
    {pulsStaat === false && <VolgendeStap stap={stap} team={team} />}

    <section className="to-blok" id="afspraken" aria-labelledby="to-afspraken-kop">
      <div className="to-blokkop">
        <h2 id="to-afspraken-kop">Onze afspraken</h2>
        {bijgewerkt && <span className="to-versheid">Bijgewerkt {schrijfDatum(bijgewerkt)}</span>}
      </div>
      {kaarten.length > 0
        ? kaarten.map((k) => <Afspraakkaart key={k.id} kaart={k} toonGaten={omgeving.magBeheer && bewerkstand} />)
        : <Leeg
          titel="Nog geen afspraken aangewezen"
          uitleg={`De afspraken van dit team staan in de tekst hieronder. Zet een regel [afspraken] boven de genummerde lijst, dan komen ze hier als kaarten te staan. ${aanvullen}`}
        />}
      <Link className="tk-tekstknop to-blokverder" to="/app/team">Gedeelde teamafspraken bekijken en bijwerken</Link>
    </section>

    <section className="to-blok" id="terugblik" aria-labelledby="to-terugblik-kop">
      <h2 id="to-terugblik-kop">Terugblik en achtergrond</h2>
      <div className="to-achtergronden">
        {achtergrond.length === 0 && <Leeg titel="Nog geen achtergrond" uitleg={`Hier komt te staan waar de afspraken vandaan komen. ${aanvullen}`} />}
        {achtergrond.map((deel) => (bewerkt === deel.id || instelt === deel.id || historie === deel.id
          ? <div className="to-achtergrond" key={deel.id} id={deel.id}>
            {historie === deel.id ? <Historie
              team={team}
              uid={uid}
              deel={deel}
              klaar={(bewaard) => { setHistorie(""); if (bewaard) setVersie((v) => v + 1); }}
            /> : bewerkt === deel.id ? bewerkerVoor(deel) : <Instellingen
              deel={deel}
              opslaan={(wens) => werkTekstenBij(team, uid, wens)}
              klaar={(bewaard) => { setInstelt(""); if (bewaard) setVersie((v) => v + 1); }}
            />}
          </div>
          : <Achtergrond
            key={deel.id}
            deel={deel}
            index={achtergrond.indexOf(deel)}
            open={geopend === deel.id}
            wissel={() => { setMelding(""); setGeopend((o) => (o === deel.id ? "" : deel.id)); }}
            magBewerken={omgeving.magBeheer && bewerkstand}
            bewerk={() => setBewerkt(deel.id)}
            boven={deel.id === "teamcheck" ? <Teamcheck
              team={team}
              uid={uid}
              naam={(leden.find((l) => l.uid === uid) || {}).naam || ""}
              magBeheer={omgeving.magBeheer}
              aantalLeden={leden.length}
              vragenset={{ stellingen: leesVragen(deel.tekst), openVraag: leesOpenVraag(deel.tekst) }}
              invullenVia="/app/pulsmeting"
            /> : null}
          >
            {deel.id === "experimenten" && <Link className="tk-knop tk-knop-rand tk-knop-klein" to="/app/ik">Mijn experimenten in de app</Link>}
            {omgeving.magBeheer && bewerkstand && <button
              className="to-bewerkknop"
              type="button"
              onClick={() => { setMelding(""); setInstelt(deel.id); }}
            >
              <Icoon naam="instellingen" /> Instellingen
            </button>}
            {omgeving.magBeheer && bewerkstand && <button
              className="to-bewerkknop"
              type="button"
              onClick={() => { setMelding(""); setHistorie(deel.id); }}
            >
              <span aria-hidden="true">↺</span> Vorige versies
            </button>}
            {omgeving.magBeheer && bewerkstand && <button
              className="to-bewerkknop"
              type="button"
              disabled={bezig === "zichtbaarheid"}
              onClick={() => zetZichtbaarheid(deel)}
            >
              {bezig === "zichtbaarheid" ? "Bezig…" : isVerborgen(deel) ? "Tonen aan het team" : "Verbergen voor het team"}
            </button>}
          </Achtergrond>))}
      </div>
    </section>

    <section className="to-blok" id="documenten" aria-labelledby="to-documenten-kop">
      <h2 id="to-documenten-kop">Documenten en werkvormen</h2>
      <div className="to-ingangen">
        <details className="to-ingang">
          <summary className="to-ingang-rij">
            <span className="to-ingang-soort" aria-hidden="true">PDF</span>
            <span className="to-ingang-titel">Documenten en verslagen</span>
            <span className="to-pijl" aria-hidden="true" />
          </summary>
          <div className="to-ingang-meer">
            {documenten.length > 0
              ? <ul className="to-docs">{documenten.map((d) => <li className="to-doc" key={d.id}>
                <span className="to-doc-tekst">
                  <strong>{d.titel}</strong>
                  {d.beschrijving && <span>{d.beschrijving}</span>}
                </span>
                <button className="tk-knop tk-knop-rand tk-knop-klein" disabled={!!bezig} onClick={() => download(d)}>
                  {bezig === d.id ? "Controleren…" : "Downloaden"}
                </button>
              </li>)}</ul>
              : <Leeg titel="Nog geen documenten" uitleg={`Hier komen de pdf's van dit team te staan: presentaties, terugkoppelingen en wat er verder is gedeeld. ${aanvullen}`} />}
            {omgeving.inhoud.documentContext && <div className="to-docuitleg"><Tekst>{omgeving.inhoud.documentContext}</Tekst></div>}
          </div>
        </details>

        {werkvormen.map((deel) => <details className="to-ingang" id={deel.id} key={deel.id}>
          <summary className="to-ingang-rij">
            <span className="to-ingang-soort" aria-hidden="true">◇</span>
            <span className="to-ingang-titel">{deel.titel}</span>
            <span className="to-pijl" aria-hidden="true" />
          </summary>
          <div className="to-ingang-meer"><Tekst tijdlijn={leesTijdlijn(deel)}>{deel.tekst}</Tekst></div>
        </details>)}

        {/* De mensen zelf staan op een eigen pagina. Sinds de teamomgeving het
            vierde tabblad is, is dit de weg ernaartoe. */}
        <Link className="to-ingang to-ingang-link" to="/app/team">
          <span className="to-ingang-rij">
            <span className="to-ingang-soort" aria-hidden="true">◎</span>
            <span className="to-ingang-titel">Mijn team</span>
            <span className="to-pijl to-pijl-recht" aria-hidden="true" />
          </span>
        </Link>
      </div>
    </section>

    {omgeving.magBeheer && beheerOpen && <section className="tk-kaart to-tekst" id="beheer">
      <h2>Beheer</h2>
      <p className="to-privacy">Alleen zichtbaar voor de twee aangewezen begeleiders. Andere teamleden kunnen deze inhoud ook niet rechtstreeks opvragen.</p>
      <Tekst>{omgeving.beheer?.tekst}</Tekst>
      {/* Wat je het vaakst doet staat bovenaan. De export eronder is er voor
          het zeldzame geval dat je alles ineens wilt nalezen. */}
      <NaDeTeamdag
        inhoud={omgeving.inhoud}
        opslaan={(wens) => werkTekstenBij(team, uid, wens)}
        herladen={() => setVersie((v) => v + 1)}
      />
      <div className="to-bronexport">
        <button className="tk-knop tk-knop-rand" onClick={exporteerBron}>Brontekst downloaden</button>
        <p>De teksten van alle onderdelen zoals ze in het pakket staan, om na te lezen of te verbeteren. Zonder de bespreeknotities en zonder de pdf&apos;s. Dit bestand bevat teaminhoud: bewaar het net zo zorgvuldig als de rest.</p>
      </div>
      <DocumentenLijst team={team} uid={uid} documenten={omgeving.inhoud.documenten} herladen={() => setVersie((v) => v + 1)} />
      <DocumentToevoegen team={team} uid={uid} documenten={omgeving.inhoud.documenten} herladen={() => setVersie((v) => v + 1)} />
      <Controle inhoud={omgeving.inhoud} ga={(id) => { setMelding(""); setGeopend(id); navigeer(maakAdres(id, "")); }} />
      <Onderdeelbeheer
        inhoud={omgeving.inhoud}
        opslaan={(wens) => werkTekstenBij(team, uid, wens)}
        herladen={() => setVersie((v) => v + 1)}
      />
      <KopBewerker inhoud={omgeving.inhoud} opslaan={(wijziging) => werkTekstenBij(team, uid, wijziging)} herladen={() => setVersie((v) => v + 1)} />
      <Bijwerken team={team} uid={uid} herladen={() => setVersie((v) => v + 1)} />
      <div className="to-beheer-invoer">
        <label className="tk-label" htmlFor="bespreeknotities">Bespreeknotities</label>
        <textarea className="tk-tekstvak" id="bespreeknotities" maxLength={20000} rows={8} value={notities} onChange={(e) => setNotities(e.target.value)} />
        <button className="tk-knop" disabled={!!bezig} onClick={bewaar}>{bezig === "notities" ? "Opslaan…" : "Notities opslaan"}</button>
      </div>
    </section>}

    {melding && <p role="status">{melding}</p>}
  </>;
}

export default function Teamomgeving() {
  const { actiefTeam, gebruiker, teamOverzicht } = useApp();
  return <div className="tk-inhoud to-omgeving">
    <nav className="to-kruimel" aria-label="Kruimelpad">
      <Link to="/app"><span aria-hidden="true">←</span> Naar start</Link>
    </nav>
    {actiefTeam && gebruiker
      ? <Omgeving
        key={`${gebruiker.uid}/${actiefTeam.orgId}/${actiefTeam.teamId}`}
        team={actiefTeam}
        uid={gebruiker.uid}
        leden={teamOverzicht.leden}
        magInrichten={!teamOverzicht.laden && magBeheren(teamOverzicht.leden, gebruiker.uid)}
      />
      : <p>Selecteer eerst een team.</p>}
  </div>;
}
