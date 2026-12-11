// Mijn profiel.
//
// Twee routes naar hetzelfde resultaat:
//   1. Snel — upload je Insights Discovery-profiel; alles wordt ingevuld en jij
//      controleert. Bedoeld voor wie er een minuut aan wil besteden.
//   2. Zelf — twaalf korte vragen, elk antwoord van jou. Voor wie het precies
//      wil hebben, of geen profiel heeft.
//
// Beide leiden tot dezelfde twaalf kenmerken, en in beide gevallen geldt: bij
// elk punt staat waar het vandaan komt, en jij bepaalt per punt of je het deelt.

import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useApp } from "../../lib/app/AppContext";
import Vingerafdruk from "../../components/app/Vingerafdruk";
import { kleurenOmTeDelen } from "../../lib/app/vingerafdruk";
import Waarom from "../../components/app/Waarom";
import { BRONNEN, CATEGORIEEN, KENMERKEN } from "../../data/app/kenmerken";
import { KLEUREN, insightsSamenvatting, kleur } from "../../lib/app/insights";
import InsightsUpload from "../../components/app/InsightsUpload";
import Voortgang from "../../components/app/Voortgang";
import { TE_DOEN, bepaalVoortgang, vraagtAandacht } from "../../lib/app/voortgang";
import { gedeeldeNoemer, zichtbaarheidVan } from "../../lib/app/zichtbaarheid";
import { telKenmerken, sleutelVan } from "../../lib/app/telling";
import { isTelefoon } from "../../lib/app/toestel";
import useActie from "../../components/app/useActie";
import Melding from "../../components/app/Melding";

function bronLabel(bron) {
  const b = BRONNEN.find((x) => x.id === bron);
  return b ? b.label : "Zelf ingevuld";
}

/* ------------------------------------------------------------- keuzescherm */

function Keuze({ onKies }) {
  // Op een werktelefoon die de werkgever beheert, kan de browser vaak niet bij
  // de map waar je pdf staat. Dat weten we hier niet zeker, maar we weten wel
  // dat iemand op een telefoon zit -- en dan is het eerlijker om het te zeggen
  // dan hem erin te laten lopen. Zie toestel.js.
  const telefoon = isTelefoon();
  return (
    <>
      <h1 className="tk-kop">Hoe wil je je profiel invullen?</h1>
      <p className="tk-onderkop">
        Je profiel bepaalt hoe gericht het advies is dat je teamgenoten over de samenwerking met jou
        krijgen. Beide routes leiden tot hetzelfde; kies wat bij je past.
      </p>

      <button type="button" className="tk-keuze" style={{ padding: 20, marginBottom: 12 }} onClick={() => onKies("insights")}>
        <span>
          <strong style={{ fontSize: "var(--tk-t-kop)" }}>Ik heb een Insights Discovery-profiel</strong>
          <small style={{ fontSize: "var(--tk-t-basis)", marginTop: 6 }}>
            Upload het PDF-bestand. Wat daarin over jouw manier van werken staat, gebruiken we om de
            twaalf punten alvast in te vullen. Daarna loop je ze na en pas je aan wat niet klopt.
            Ongeveer een minuut.
            {telefoon && <> <strong>Doe dit op je laptop:</strong> op een telefoon van de zaak kan
              de browser vaak niet bij je bestanden.</>}
          </small>
        </span>
      </button>

      <button type="button" className="tk-keuze" style={{ padding: 20 }} onClick={() => onKies("zelf")}>
        <span>
          <strong style={{ fontSize: "var(--tk-t-kop)" }}>Zelf invullen</strong>
          <small style={{ fontSize: "var(--tk-t-basis)", marginTop: 6 }}>
            Twaalf korte vragen over hoe jij werkt en samenwerkt. Jij bepaalt elk antwoord. Ongeveer
            vijf minuten.
            {telefoon && <> Dit werkt ook op je telefoon.</>}
          </small>
        </span>
      </button>
    </>
  );
}

/* ------------------------------------------------------------- één kenmerk */

/**
 * Eén kenmerk als één regel, die je opendraait.
 *
 * Dit stond als twaalf blokken in vier volle kaarten onder elkaar: bij elk punt
 * de vraag, vier antwoordknoppen, drie bevestigingsknoppen en een deel-vinkje,
 * allemaal tegelijk in beeld. Je zag geen profiel, je zag een formulier.
 *
 * Dicht staat er wat je erover deelt — de zin zelf, in jouw woorden. Open staat
 * het formulier. Er staat er één tegelijk open.
 */
function KenmerkRij({
  kenmerk,
  nummer,
  huidig,
  lidmaatschappen,
  deelbareTeams,
  open,
  onOpen,
  onKies,
  onGeenVan,
  onDelen,
  toonZichtbaarheid = true,
}) {
  // Eén zin uitleg bij het delen, op te vragen met het i'tje. Hoveren werkt op
  // een laptop; op een telefoon is er niets om overheen te gaan, dus een tik
  // moet hem ook openen.
  const [uitlegOpen, setUitlegOpen] = useState(false);
  const gekozenOptie = huidig && huidig.waarde ? kenmerk.opties.find((o) => o.id === huidig.waarde) : null;
  const ingevuld = gekozenOptie && huidig.bevestigd !== "nee";

  // Bij elk punt staat wie het kan zien. "Privé" is geen tussenstand die je nog
  // moet afmaken; het is een geldige keuze, en die hoort er net zo duidelijk te
  // staan als het delen zelf.
  const zichtbaarheid = zichtbaarheidVan(huidig, lidmaatschappen);

  // Dicht is er ruimte voor één woord rechts. Wat je moet weten in volgorde:
  // is het ingevuld, klopt het volgens jou, en wie ziet het.
  //
  // Zegt dit punt hetzelfde als bijna alle andere, dan staat het al in één
  // regel boven de lijst en hoort het hier niet nog een keer: twaalf keer
  // "Gedeeld met <team>" maakt van wat overal gelijk is het opvallendste op
  // het scherm, en laat juist het ene afwijkende punt verdwijnen.
  const stand = !ingevuld
    ? ""
    : !huidig.bevestigd
      ? "Nog nalopen"
      : toonZichtbaarheid
        ? zichtbaarheid.label
        : "";
  const standKlaar = Boolean(ingevuld && huidig.bevestigd && zichtbaarheid.gedeeld);

  return (
    <div className="tk-persoonrij">
      <button
        type="button"
        className={`tk-optie${open ? " open" : ""}`}
        onClick={onOpen}
        aria-expanded={open}
      >
        <span className="tk-nummer" aria-hidden="true">{nummer}</span>
        <span className="tk-optie-tekst">
          <strong>{kenmerk.label}</strong>
          <small>{ingevuld ? gekozenOptie.deelbaarAls : kenmerk.vraag}</small>
        </span>
        {stand && <span className={`tk-optie-stand${standKlaar ? " klaar" : ""}`}>{stand}</span>}
        <span className="tk-optie-pijl" aria-hidden="true">›</span>
      </button>

      {open && (
        <div className="tk-optie-uit">
          {ingevuld && (
            <p className="tk-fijn" style={{ margin: "0 0 10px" }}>
              <span className="tk-bron">{bronLabel(huidig.bron)}</span>{" "}
              <span className={`tk-privacy ${zichtbaarheid.gedeeld ? "tk-privacy-gedeeld" : "tk-privacy-prive"}`}>
                {zichtbaarheid.label}
              </span>
            </p>
          )}

          {/* De vraag staat al in de dichte regel zolang er niets gekozen is;
              daar nog een keer dezelfde zin onder zetten maakt de kop van een
              open punt drie regels lang. Is er wel gekozen, dan toont de regel
              het antwoord en hoort de vraag er hier bij te staan. */}
          {ingevuld && <p className="tk-fijn" style={{ margin: "0 0 10px" }}>{kenmerk.vraag}</p>}

          {/* Vóór de keuze en niet erna. Kiezen is hier bevestigen: het
              deelvinkje verschijnt pas als er iets gekozen is, en dan is het
              al gedeeld. Deze regel zegt dus vooraf waar je antwoord heen
              gaat, zodat de keuze om het níet te delen ook vooraf kan. */}
          {!ingevuld && deelbareTeams.length > 0 && (
            <p className="tk-fijn" style={{ margin: "0 0 10px" }}>
              Wat je kiest komt bij {deelbareTeams.length === 1
                ? (deelbareTeams[0].teamNaam || "je team")
                : "je teams"} te staan. Hieronder kun je dat per punt uitzetten.
            </p>
          )}

          <div className="tk-keuzes">
            {kenmerk.opties.map((o) => (
              <button
                key={o.id}
                type="button"
                className={`tk-keuze${huidig && huidig.waarde === o.id && huidig.bevestigd !== "nee" ? " gekozen" : ""}`}
                onClick={() => onKies(kenmerk.id, o.id)}
              >
                <span>{o.label}</span>
              </button>
            ))}
          </div>

          {/* De uitweg die eerst "Nee, dat klopt niet" heette. Stil, want hij is
              er voor de uitzondering. Als derde even grote knop maakte hij van
              één keuze er negen: drie regels maal drie bevestigingen, terwijl er
              maar één vraag ligt. */}
          <button
            type="button"
            className="tk-tekstknop"
            style={{ marginTop: 10 }}
            onClick={() => onGeenVan(kenmerk.id)}
          >
            {ingevuld ? "Toch geen van deze drie" : "Geen van deze drie past bij mij"}
          </button>

          {ingevuld && deelbareTeams.length > 0 && (
            <div style={{ marginTop: 12 }}>
              {deelbareTeams.map((l) => {
                const s = `${l.orgId}/${l.teamId}`;
                return (
                  <label className="tk-schakelaar" key={s} style={{ marginRight: 16 }}>
                    <input
                      type="checkbox"
                      checked={(huidig.gedeeldMet || []).includes(s)}
                      onChange={() => onDelen(kenmerk.id, s)}
                    />
                    Delen met {l.teamNaam || "team"}
                  </label>
                );
              })}
              <button
                type="button"
                className="tk-waarom"
                aria-expanded={uitlegOpen}
                title="Waarom delen ertoe doet"
                onClick={() => setUitlegOpen((aan) => !aan)}
              >
                <span aria-hidden="true">i</span>
                <span className="tk-verborgen">Waarom delen ertoe doet</span>
              </button>
              {uitlegOpen && (
                <p className="tk-fijn" style={{ margin: "8px 0 0" }}>
                  Je teamgenoten krijgen alleen advies over de samenwerking met jou op basis van wat
                  je deelt. Hoe meer punten open staan, hoe raker dat advies is. Uitvinken kan altijd.
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ pagina */

/**
 * Wat er bij je naam staat, en de knop om dat weg te halen.
 *
 * Dit blok staat er omdat de kleuren standaard aan staan in plaats van per stuk
 * aangevinkt. Alles wat je verder deelt, vink je zelf aan; dit niet. Dan hoort
 * op zijn minst zichtbaar te zijn wát er dan bij je naam komt, in plaats van
 * dat je het toevallig ontdekt als je de ledenlijst opent.
 */
function Kleurenkeuze() {
  const { gebruikerDoc, zetKleurenDelen } = useApp();
  const [bezig, setBezig] = useState(false);
  const insights = (gebruikerDoc && gebruikerDoc.insights) || null;
  const aan = !(gebruikerDoc && gebruikerDoc.kleurenDelen === false);
  const kleuren = kleurenOmTeDelen(insights);

  // Geen profiel, niets te tonen en niets te kiezen.
  if (!kleuren) return null;

  return <section className="tk-kaart">
    <h2>Je kleuren bij je naam</h2>
    <div className="tk-kleurenrij">
      <Vingerafdruk kleuren={aan ? kleuren : null} naam="" />
      {!aan && <span className="tk-fijn">Staat uit. Je teamgenoten zien geen kleuren bij je naam.</span>}
    </div>
    <p>
      {aan
        ? "Dit staat achter je naam in de ledenlijst van je team. Je teamgenoten zien de verhouding tussen de vier kleuren en de volgorde. Niet je type, niet de tekst van je profiel, en niet wat eruit is afgeleid."
        : "Je teamgenoten zien alleen je naam. De kleuren blijven op je eigen account staan en worden voor de vertaling naar samenwerkingspunten gewoon gebruikt."}
    </p>
    <div className="tk-knoppen">
      <button
        type="button"
        className="tk-knop tk-knop-rand tk-knop-klein"
        disabled={bezig}
        onClick={async () => { setBezig(true); try { await zetKleurenDelen(!aan); } finally { setBezig(false); } }}
      >
        {bezig ? "Bezig…" : aan ? "Kleuren niet meer tonen" : "Kleuren weer tonen"}
      </button>
    </div>
  </section>;
}

export default function MijnProfiel() {
  const {
    kenmerken,
    handleiding,
    functie,
    profiel,
    actiefTeam,
    ikBegeleid,
    begeleideTeams,
    lidmaatschappen,
    bewaarKenmerk,
    bewaarMeerKenmerken,
    bewaarInsights,
    wisInsights,
    voorstellen,
    neemInsightsOver,
    neemVoorstelOver,
    wijsVoorstelAf,
  } = useApp();

  const [modus, setModus] = useState(null);

  // Eén punt tegelijk open, en het Insights-blok apart. Alles tegelijk open is
  // precies het formulier waar dit scherm vanaf moest.
  const [openPunt, setOpenPunt] = useState(null);
  const [toonInsights, setToonInsights] = useState(false);

  // Kom je hier via een knop als "nalopen wat nog open staat", dan tonen we
  // alleen de punten die dat aangaat. Zonder dat beland je boven aan een lijst
  // van twaalf en mag je zelf zoeken wat er nog moet.
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [zoekParams, setZoekParams] = useSearchParams();
  const gevraagd = zoekParams.get("doen");
  const doen = TE_DOEN.includes(gevraagd) ? gevraagd : null;
  const { bezig, melding, setMelding, voerUit, wisMelding } = useActie();

  const perId = useMemo(() => {
    const uit = {};
    kenmerken.forEach((k) => {
      uit[k.kenmerkId] = k;
    });
    return uit;
  }, [kenmerken]);

  // Doorlopend nummer over alle categorieën heen, zodat "7 / 12" klopt met hoe
  // ver je bent en niet met waar je in een kopje zit.
  const nummerVan = useMemo(() => {
    const uit = {};
    let n = 0;
    CATEGORIEEN.forEach((c) => {
      KENMERKEN.filter((k) => k.categorie === c.id).forEach((k) => {
        n += 1;
        uit[k.id] = n;
      });
    });
    return uit;
  }, []);

  // Zelfde telling als de voortgangsbalk en de volgende stap; zie telling.js.
  const geteld = telKenmerken({ kenmerken, actiefTeam });
  const bruikbaar = geteld.bruikbaar;
  const sleutel = sleutelVan(actiefTeam);
  const gedeeld = geteld.aantalGedeeld;
  const insights = (profiel && profiel.insights) || null;

  // Met de echte handleiding, net als de <Voortgang> hieronder op ditzelfde
  // scherm. Stond hier een leeg object, dan berekenden twee dingen op één
  // pagina een andere voortgang — nu onzichtbaar, maar wachtend op de eerste
  // keer dat dit scherm iets over de handleiding toont.
  const voortgang = bepaalVoortgang({ kenmerken, actiefTeam, handleiding, ikBegeleid });

  // Een team dat je begeleidt hoort niet in de deel-vinkjes: je doet er niet
  // aan mee, dus er valt niets met dat team te delen.
  const deelbareTeams = (lidmaatschappen || []).filter(
    (l) => !(begeleideTeams || []).includes(`${l.orgId}/${l.teamId}`)
  );
  const onderdeel = doen ? voortgang.onderdelen.find((o) => o.id === doen) : null;

  const vraagtNogAandacht = (kenmerkId) =>
    vraagtAandacht({ kenmerk: perId[kenmerkId], doen, sleutel });

  const openPunten = doen ? KENMERKEN.filter((k) => vraagtNogAandacht(k.id)) : KENMERKEN;

  // Wat bij bijna elk punt hetzelfde zegt, hoort één keer boven de lijst te
  // staan en niet twaalf keer eronder. Zie gedeeldeNoemer in zichtbaarheid.js;
  // alleen ingevulde en nagelopen punten tellen mee, want bij de rest zegt de
  // regel nog "Nog nalopen".
  //
  // Over alle twaalf punten en niet over de getoonde lijst: kom je hier binnen
  // via "nog drie te gaan", dan staan er drie punten op het scherm en zou de
  // regel "alle 3 punten" zeggen terwijl het er twaalf zijn.
  const noemer = useMemo(() => {
    const labels = KENMERKEN.map((k) => {
      const h = perId[k.id];
      const ingevuld = h && h.waarde && h.bevestigd && h.bevestigd !== "nee";
      return ingevuld ? zichtbaarheidVan(h, lidmaatschappen) : null;
    });
    return gedeeldeNoemer(labels);
  }, [perId, lidmaatschappen]);
  const noemerVan = useMemo(() => {
    const uit = {};
    KENMERKEN.forEach((k, i) => {
      uit[k.id] = noemer.afwijkend[i] !== false;
    });
    return uit;
  }, [noemer]);

  // Er stonden tot zes gevulde knoppen tegelijk op dit scherm: bevestigen,
  // overnemen, delen, uploaden, de volgende stap, en per punt een "Klopt".
  // Alles even hard, dus je wist niet waar je moest klikken. Nu is er precies
  // één ding dat nu aan de beurt is; de rest blijft bereikbaar maar omlijnd.
  const nalopen = voortgang.onderdelen.find((o) => o.id === "nagelopen");
  const kanDelen = Boolean(
    !ikBegeleid && actiefTeam && bruikbaar.length > 0 && (!doen || doen === "gedeeld")
  );
  const watNu = doen && openPunten.length === 0
    ? null
    : voorstellen.length > 0
      ? "voorstel"
      : nalopen && nalopen.open > 0
        ? "nalopen"
        : kanDelen && gedeeld < bruikbaar.length
          ? "delen"
          : null;

  // Waar de punten beginnen. Zonder dit stond je na elke keuze weer bovenaan,
  // terwijl het werk eronder ligt: "alle twaalf punten tonen" liet de knop zien
  // die je net had ingedrukt, en niet de punten. Dat was de lus die Dennis vond.
  const puntenRef = useRef(null);

  const naarDePunten = () => {
    const el = puntenRef.current;
    if (el && typeof el.scrollIntoView === "function") el.scrollIntoView({ block: "start" });
  };

  const openPuntMet = (id) => {
    setOpenPunt((huidig) => (huidig === id ? null : id));
  };

  // Kom je binnen op een stap ("nalopen wat nog open staat"), dan begint het
  // scherm bij die stap en niet bij de samenvatting erboven.
  useEffect(() => {
    if (!doen) return;
    naarDePunten();
  }, [doen]);

  const toonAlles = () => {
    zoekParams.delete("doen");
    setZoekParams(zoekParams, { replace: true });
    naarDePunten();
  };

  /* --------------------------------------------------------------- acties */

  // De sleutels van de teams waar dit punt standaard mee wordt gedeeld. Delen
  // staat aan tenzij je het uitzet: een profiel dat niemand kan zien levert geen
  // advies op, en dat is waar het hele onderdeel voor bestaat. De keuze blijft
  // van jou -- per punt een vinkje, en intrekken kan altijd.
  const standaardGedeeld = () => deelbareTeams.map((l) => `${l.orgId}/${l.teamId}`);

  // Zodra je zelf een regel aanwijst, is het punt beantwoord. Er komt geen
  // tweede vraag achteraan: kiezen is bevestigen. Wat je al had gekozen bepaalt
  // of het delen aan blijft staan, zodat een later ander antwoord niet stilletjes
  // weer gaat delen wat je bewust had dichtgezet.
  const kiesWaarde = async (kenmerkId, waarde) => {
    setOpenPunt(null);
    const bestaand = perId[kenmerkId] || {};
    await bewaarKenmerk({
      kenmerkId,
      waarde,
      bron: "manual",
      bevestigd: "sterk",
      gedeeldMet: bestaand.bevestigd ? bestaand.gedeeldMet || [] : standaardGedeeld(),
    });
  };

  // Herkent iemand zich in geen van de drie, dan telt het punt niet mee en wordt
  // het ook niet gedeeld. Het blijft wel beantwoord: het vraagt nergens meer
  // aandacht, en je kunt er later alsnog een regel bij kiezen.
  const geenVanDeze = async (kenmerkId) => {
    const bestaand = perId[kenmerkId];
    if (!bestaand || !bestaand.waarde) {
      setOpenPunt(null);
      return;
    }
    setOpenPunt(null);
    await bewaarKenmerk({ ...bestaand, bevestigd: "nee", gedeeldMet: [] });
  };

  const wisselDelen = async (kenmerkId, teamSleutel) => {
    const bestaand = perId[kenmerkId];
    if (!bestaand || !bestaand.waarde) return;
    const huidig = bestaand.gedeeldMet || [];
    await bewaarKenmerk({
      ...bestaand,
      gedeeldMet: huidig.includes(teamSleutel)
        ? huidig.filter((s) => s !== teamSleutel)
        : [...huidig, teamSleutel],
    });
  };

  // Punten die wel beantwoord zijn maar met niemand gedeeld worden.
  //
  // Delen staat aan sinds 4 december; wie daarvoor zijn profiel invulde, heeft
  // punten die privé staan zonder dat hij daarvoor gekozen heeft. Dat verschil
  // is in de gegevens niet te zien -- een lege lijst is een lege lijst -- dus
  // zetten we ze niet vanzelf open. Dat zou delen wat iemand misschien juist
  // dicht wilde houden. In plaats daarvan staat het er, met één knop ernaast.
  const nietGedeeld = KENMERKEN.map((k) => perId[k.id]).filter(
    (k) => k && k.waarde && k.bevestigd !== "nee" && !(k.gedeeldMet || []).length
  );

  const deelAlsnogAlles = async () => {
    if (nietGedeeld.length === 0 || deelbareTeams.length === 0) return;
    await voerUit(
      "je punten delen",
      () => bewaarMeerKenmerken(nietGedeeld.map((k) => ({ ...k, gedeeldMet: standaardGedeeld() }))),
      `${nietGedeeld.length} ${nietGedeeld.length === 1 ? "punt staat" : "punten staan"} nu bij je team. Uitzetten kan per punt, altijd.`
    );
  };

  // Alles in één keer bevestigen. Wie zijn profiel heeft ingelezen en het
  // herkent, hoeft niet twaalf keer op "Klopt" te drukken.
  const bevestigAlles = async () => {
    const open = KENMERKEN.map((k) => perId[k.id]).filter(
      (k) => k && k.waarde && !k.bevestigd && k.bevestigd !== "nee"
    );
    if (open.length === 0) return;
    await voerUit(
      "je punten bevestigen",
      () =>
        bewaarMeerKenmerken(
          open.map((k) => ({
            ...k,
            // Bij elk punt staat waar het vandaan komt. Zolang bevestigen en
            // kiezen twee dingen waren, klopte "uit je Insights-profiel" ook na
            // een bevestiging: de waarde kwam daar vandaan en jij had er alleen
            // ja tegen gezegd. Nu is bevestigen hetzelfde als zelf kiezen, dus
            // hoort er te staan dat jij het hebt gezegd. Alleen voor wat uit het
            // rapport kwam; wat je zelf hebt ingevuld blijft "zelf ingevuld".
            bron: !k.bron || k.bron === "insights_discovery" ? "user_confirmation" : k.bron,
            bevestigd: "sterk",
            gedeeldMet: (k.gedeeldMet || []).length ? k.gedeeldMet : standaardGedeeld(),
          }))
        ),
      `${open.length} ${open.length === 1 ? "punt" : "punten"} bevestigd. Loop ze gerust nog een keer na; aanpassen kan altijd.`
    );
  };

  const deelAlles = async (aan) => {
    if (!sleutel || bruikbaar.length === 0) return;
    await voerUit(
      aan ? "alles delen met je team" : "het delen intrekken",
      () =>
        bewaarMeerKenmerken(
          bruikbaar.map((k) => ({
            ...k,
            gedeeldMet: aan
              ? [...new Set([...(k.gedeeldMet || []), sleutel])]
              : (k.gedeeldMet || []).filter((s) => s !== sleutel),
          }))
        ),
      aan
        ? `Alles gedeeld met ${actiefTeam.teamNaam || "je team"}. Je teamgenoten zien nu ${bruikbaar.length} punten over de samenwerking met jou.`
        : "Je deelt nu niets meer met dit team."
    );
  };

  const naUpload = async (gelezen) => {
    // InsightsUpload vangt een fout hier zelf op en laat het gelezen profiel
    // staan, zodat je het opnieuw kunt proberen zonder de PDF nog eens te
    // kiezen. Gooien mag dus, en hoort ook.
    const aantal = await neemInsightsOver(gelezen);
    setModus("zelf");
    setMelding({
      soort: "goed",
      tekst:
        aantal > 0
          ? `Klaar. ${aantal} punten ingevuld op basis van je profiel. Loop ze hieronder na en pas aan wat niet klopt.`
          : "Je profiel is bewaard. Je eigen antwoorden hebben we laten staan.",
    });
  };

  /* ------------------------------------------------------------- weergave */

  const toonKeuze = bruikbaar.length === 0 && modus === null && voorstellen.length === 0;

  if (toonKeuze) {
    return (
      <div className="tk-inhoud tk-smal">
        <Keuze onKies={setModus} />
      </div>
    );
  }

  if (modus === "insights") {
    return (
      <div className="tk-inhoud tk-smal">
        <h1 className="tk-kop">Je Insights-profiel</h1>
        <p className="tk-onderkop">
          Kies het PDF-bestand van je Insights Discovery-profiel. Wat daarin staat over jouw manier
          van werken, gebruiken we om de twaalf punten alvast in te vullen. Je bepaalt daarna zelf
          wat blijft staan.
        </p>
        <div className="tk-kaart">
          <InsightsUpload onBevestig={naUpload} knopLabel="Overnemen in mijn profiel" />
        </div>
        <button
          type="button"
          className="tk-knop tk-knop-rand tk-knop-klein"
          onClick={() => setModus(bruikbaar.length > 0 ? "zelf" : null)}
        >
          Terug
        </button>
      </div>
    );
  }

  return (
    <div className="tk-inhoud">
      <h1 className="tk-kop">Mijn profiel</h1>
      <p className="tk-onderkop">
        Niets hiervan is zichtbaar voor anderen, behalve wat je zelf deelt.
      </p>
      <Waarom
        kort="De kleuren van je profiel staan wel bij je naam in het team."
        label="Wat je team dan ziet"
      >
        <p className="tk-fijn">
          Alleen de kleuren, niet wat je per punt hebt ingevuld. Hieronder zie je welke dat zijn
          en kun je het uitzetten.
        </p>
      </Waarom>

      <Kleurenkeuze />

      <Melding melding={melding} onSluiten={wisMelding} />

      {doen && onderdeel ? (
        <div className="tk-kaart tk-kaart-klaar">
          <div className="tk-label" style={{ color: "var(--tk-teal)", marginBottom: 6 }}>
            {onderdeel.label}
          </div>
          <h2 style={{ margin: "0 0 6px" }}>
            {openPunten.length === 0
              ? "Niets meer te doen"
              : `Nog ${openPunten.length} ${openPunten.length === 1 ? "punt" : "punten"} te gaan`}
          </h2>
          <p>
            Je ziet alleen de punten die hier nog om vragen. {onderdeel.aantal} van de{" "}
            {onderdeel.van} zijn al {onderdeel.label.toLowerCase()}.
          </p>
          <button type="button" className="tk-knop tk-knop-rand tk-knop-klein" onClick={toonAlles}>
            Alle twaalf punten tonen
          </button>
        </div>
      ) : !voortgang.volgende ? (
        /* Is alles af -- ingevuld, nagelopen en gedeeld -- dan zijn drie volle
           balken met uitleg eronder een handleiding bij werk dat gedaan is.
           Eén regel, zoals op Ik, en de kaart zelf blijft achter "Details"
           voor wie hem wil zien. Het percentage is eerder vol dan dit, want
           dat telt alleen het invullen. */
        <>
          <p className="tk-klaarregel tk-klaarkaart">
            <span className="tk-klaar-vink" aria-hidden="true">✓</span>
            <span className="tk-klaar-tekst">
              Je profiel is compleet: alle {voortgang.van} punten ingevuld, nagelopen en gedeeld.
            </span>
            <button
              type="button"
              className="tk-klaar-knop"
              aria-expanded={detailsOpen}
              onClick={() => setDetailsOpen((v) => !v)}
            >
              {detailsOpen ? "Sluiten" : "Details"}
            </button>
          </p>
          {detailsOpen && <Voortgang variant="klein" />}
        </>
      ) : (
        <Voortgang variant="klein" />
      )}

      {/* Wat bij bijna elk punt hetzelfde zegt, staat hier één keer. Of je dit
          team begeleidt hoort er in dezelfde adem bij: dat bepaalt mede waar je
          wel en niet mee deelt, en het stond als losse kaart onder de twaalf
          punten -- na de plek waar je het nodig had. */}
      {/* Niet in de filterweergave: daar gaat het scherm over wat je nog moet
          doen, en het punt dat van de noemer afwijkt kan weggefilterd zijn --
          dan verwijst "waar dat anders is, staat het bij het punt" naar iets
          dat er niet staat. */}
      {!doen && (noemer.meeste || (ikBegeleid && actiefTeam)) && (
        <p className="tk-deelnoemer">
          {ikBegeleid && actiefTeam && (
            <>Je begeleidt {actiefTeam.teamNaam || "dit team"} en deelt daar zelf niets mee. </>
          )}
          {noemer.meeste && (
            <>
              <strong>
                {noemer.aantalMeeste === KENMERKEN.length
                  ? `Alle ${KENMERKEN.length} punten`
                  : `${noemer.aantalMeeste} van de ${KENMERKEN.length} punten`}
                {noemer.meeste.gedeeld
                  ? ` ${noemer.meeste.label.replace(/^Gedeeld met /, "zijn gedeeld met ")}`
                  : " zijn privé"}
              </strong>
              .{noemer.aantalMeeste < KENMERKEN.length && " Bij de rest staat het apart vermeld."}
            </>
          )}
          {nietGedeeld.length > 0 && deelbareTeams.length > 0 && <>
            {" "}
            <button type="button" className="tk-tekstknop" onClick={deelAlsnogAlles} disabled={bezig}>
              {nietGedeeld.length === KENMERKEN.length
                ? "Alles alsnog delen"
                : `Die ${nietGedeeld.length} alsnog delen`}
            </button>
          </>}
        </p>
      )}

      {watNu === "nalopen" && (
        <div className="tk-kaart tk-kaart-klaar">
          <h2>Klopt dit allemaal?</h2>
          <p>
            Er staan nog {nalopen.open} {nalopen.open === 1 ? "punt" : "punten"} open uit je
            Insights-profiel. Herken je jezelf erin, neem ze dan in één keer over. Aanpassen kan
            daarna nog steeds, punt voor punt.
          </p>
          <div className="tk-knoppen">
            <button type="button" className="tk-knop tk-knop-klein" disabled={bezig} onClick={bevestigAlles}>
              {bezig ? "Bezig..." : `Ja, alles klopt (${nalopen.open})`}
            </button>
            {!doen && (
              <Link className="tk-knop tk-knop-rand tk-knop-klein" to="/app/profiel?doen=nagelopen">
                Eerst stuk voor stuk bekijken
              </Link>
            )}
          </div>
        </div>
      )}

      {voorstellen.map((v) => (
        <div className="tk-kaart tk-kaart-klaar" key={`${v.orgId}/${v.teamId}`}>
          <h2>Er staat een profielvoorstel voor je klaar</h2>
          <p>
            {v.vanNaam || "Iemand uit je team"} heeft jouw Insights-profiel ingelezen en een voorstel
            klaargezet. Er staat nog niets in je profiel: dat gebeurt pas als jij het overneemt, en
            daarna loop je elk punt zelf na.
          </p>
          <p className="tk-fijn">
            Voorstel: {(kleur(v.voorkeurskleur) || {}).label || v.voorkeurskleur}
            {v.tweedeKleur ? ` met ${kleur(v.tweedeKleur).label.toLowerCase()} daarnaast` : ""}.
            {v.functie && !functie
              ? ` Je functie komt mee als "${v.functie}"; bijstellen kan bij Mijn gegevens.`
              : ""}
          </p>
          <div className="tk-knoppen">
            <button
              type="button"
              className="tk-knop tk-knop-klein"
              disabled={bezig}
              onClick={async () => {
                let aantal = 0;
                await voerUit("het voorstel overnemen", async () => {
                  aantal = await neemVoorstelOver(v);
                });
                if (aantal) {
                  setMelding({
                    soort: "goed",
                    tekst: `Overgenomen. ${aantal} punten ingevuld. Loop ze hieronder na.`,
                  });
                }
              }}
            >
              Overnemen
            </button>
            <button
              type="button"
              className="tk-knop tk-knop-rand tk-knop-klein"
              disabled={bezig}
              onClick={() =>
                voerUit(
                  "het voorstel weggooien",
                  () => wijsVoorstelAf(v),
                  "Het voorstel is weggegooid. Er is niets van bewaard."
                )
              }
            >
              Nee, dank je
            </button>
          </div>
        </div>
      ))}

      {doen && openPunten.length === 0 && (
        <div className="tk-kaart tk-kaart-klaar">
          <h2>Dit deel is klaar</h2>
          <p>
            Er staat niets meer open bij "{onderdeel ? onderdeel.label.toLowerCase() : doen}".
            {voortgang.volgende
              ? " Er is nog wel iets anders te doen."
              : " Je profiel is compleet."}
          </p>
          <div className="tk-knoppen">
            {voortgang.volgende && (
              <Link className="tk-knop tk-knop-klein" to={voortgang.volgende.naar}>
                {voortgang.volgende.knop} ({voortgang.volgende.open})
              </Link>
            )}
            <button type="button" className="tk-knop tk-knop-rand tk-knop-klein" onClick={toonAlles}>
              Alle twaalf punten tonen
            </button>
          </div>
        </div>
      )}

      {/* Vier lijsten van regels in plaats van vier volle kaarten met twaalf
          formulieren erin. Wat je ziet is je profiel; het invullen zit erachter. */}
      <div ref={puntenRef}>
      {CATEGORIEEN.map((categorie) => {
        const groep = openPunten.filter((k) => k.categorie === categorie.id);
        if (groep.length === 0) return null;
        return (
          <section className="tk-groep" key={categorie.id}>
            <h2 className="tk-groep-kop">{categorie.label}</h2>
            <div className="tk-groep-lijst">
              {groep.map((k) => (
                <KenmerkRij
                  key={k.id}
                  kenmerk={k}
                  huidig={perId[k.id]}
                  lidmaatschappen={lidmaatschappen}
                  deelbareTeams={deelbareTeams}
                  nummer={nummerVan[k.id]}
                  open={openPunt === k.id}
                  onOpen={() => openPuntMet(k.id)}
                  onKies={kiesWaarde}
                  onGeenVan={geenVanDeze}
                  onDelen={wisselDelen}
                  toonZichtbaarheid={noemerVan[k.id] !== false}
                />
              ))}
            </div>
          </section>
        );
      })}

      </div>

      {kanDelen && (
        <div className="tk-kaart">
          <h2>Klaar? Deel het met {actiefTeam.teamNaam || "je team"}</h2>
          <p style={{ marginBottom: 0 }}>
            Je teamgenoten zien alleen wat je deelt, en altijd als leesbare zin. Nooit als score of
            etiket.
          </p>
          <Waarom label="Waarom delen helpt">
            <p className="tk-fijn">
              Hoe meer je deelt, hoe gerichter het advies dat zij over de samenwerking met jou
              krijgen. Intrekken kan op elk moment.
            </p>
          </Waarom>
          <p style={{ marginBottom: 12 }}>
            <strong>
              {gedeeld === 0
                ? "Je deelt op dit moment niets."
                : `Je deelt ${gedeeld} van ${bruikbaar.length} punten.`}
            </strong>
          </p>
          <div className="tk-knoppen">
            {gedeeld < bruikbaar.length && (
              <button
                type="button"
                className={`tk-knop tk-knop-klein${watNu === "delen" ? "" : " tk-knop-rand"}`}
                disabled={bezig}
                onClick={() => deelAlles(true)}
              >
                Alles delen
              </button>
            )}
            {gedeeld > 0 && (
              <button type="button" className="tk-knop tk-knop-rand tk-knop-klein" disabled={bezig} onClick={() => deelAlles(false)}>
                Niets delen
              </button>
            )}
            <Link className="tk-knop tk-knop-rand tk-knop-klein" to="/app/ik">
              Terug naar Ik
            </Link>
          </div>
        </div>
      )}

      {/* Insights is een route naar je profiel, niet je profiel zelf. Als volle
          kaart met vier kleurknoppen stond hij even hard te roepen als de punten
          zelf; als regel die je opendraait staat hij er voor wie hem zoekt. */}
      {!doen && (
        <section className="tk-groep">
          <h2 className="tk-groep-kop">Insights Discovery</h2>
          <div className="tk-groep-lijst">
            <div className="tk-persoonrij">
              <button
                type="button"
                className={`tk-optie${toonInsights ? " open" : ""}`}
                onClick={() => setToonInsights((v) => !v)}
                aria-expanded={toonInsights}
              >
                <span className="tk-optie-tekst">
                  <strong>{insights ? "Je Insights-profiel" : "Een Insights-profiel gebruiken"}</strong>
                  <small>
                    {insights
                      ? insightsSamenvatting(insights)
                      : "Upload je PDF, of kies de kleur die je het meest in jezelf herkent."}
                  </small>
                </span>
                <span className="tk-optie-pijl" aria-hidden="true">›</span>
              </button>

              {toonInsights && (
                <div className="tk-optie-uit">
                  {insights ? (
                    <div className="tk-knoppen">
                      <button
                        type="button"
                        className="tk-knop tk-knop-rand tk-knop-klein"
                        onClick={() => setModus("insights")}
                      >
                        Ander profiel inlezen
                      </button>
                      <button
                        type="button"
                        className="tk-knop tk-knop-rand tk-knop-klein"
                        onClick={() =>
                          voerUit(
                            "je Insights-gegevens wissen",
                            () => wisInsights(),
                            "Je Insights-profiel is gewist. De punten die je hebt ingevuld, blijven staan."
                          )
                        }
                      >
                        Insights-gegevens wissen
                      </button>
                    </div>
                  ) : (
                    <>
                      <p style={{ marginTop: 0 }}>
                        Heb je ooit een Insights Discovery-profiel gemaakt? Upload het PDF-bestand, dan
                        vullen we de punten hierboven alvast in. Geen profiel, of niet bij de hand? Kies
                        dan zelf welke omschrijving het beste bij je past.
                      </p>
                      <div className="tk-knoppen" style={{ marginBottom: 16 }}>
                        <button
                          type="button"
                          className="tk-knop tk-knop-rand tk-knop-klein"
                          onClick={() => setModus("insights")}
                        >
                          Profiel-PDF uploaden
                        </button>
                      </div>

                      <div className="tk-label">Wat past het beste bij jou?</div>
                      <p className="tk-fijn" style={{ margin: "0 0 10px" }}>
                        Insights Discovery onderscheidt vier manieren van werken. Kies degene die je het
                        meest in jezelf herkent; we vullen daarmee de punten hierboven in en jij
                        corrigeert wat niet klopt.
                      </p>
                      <div className="tk-keuzes">
                        {KLEUREN.map((k) => (
                          <button
                            key={k.id}
                            type="button"
                            className="tk-keuze"
                            disabled={bezig}
                            onClick={async () => {
                              let aantal = 0;
                              await voerUit(`${k.label.toLowerCase()} kiezen`, async () => {
                                await bewaarInsights({ voorkeurskleur: k.id, tweedeKleur: null });
                                aantal = await neemInsightsOver({
                                  voorkeurskleur: k.id,
                                  tweedeKleur: null,
                                  teksten: {},
                                });
                              });
                              if (aantal) {
                                setMelding({
                                  soort: "goed",
                                  tekst: `${aantal} punten ingevuld op basis van ${k.label.toLowerCase()}. Loop ze hierboven na.`,
                                });
                              }
                            }}
                          >
                            <span aria-hidden="true" className="tk-kleurstip" style={{ background: k.kleur }} />
                            <span>
                              {k.label}
                              <small>{k.omschrijving}</small>
                            </span>
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      <p className="tk-fijn tk-voetnoot">
        Wat je hier invult zijn voorkeuren in samenwerking, geen oordeel over wie je bent.
      </p>
    </div>
  );
}
