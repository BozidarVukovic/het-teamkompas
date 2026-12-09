// "Samenwerken met..." — de kern van de omgeving.
//
// Kies een teamgenoot, kies wat er speelt, krijg een kort advies. Van de ander
// gebruiken we uitsluitend wat die persoon zelf met dit team heeft gedeeld;
// aan de brondata komen we niet, en dat kan technisch ook niet.

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useApp } from "../../lib/app/AppContext";
import { KAN_VASTHOUDEN, LOOPTIJD_DAGEN } from "../../lib/app/experimenten";
import { beoordeelAdviessessie, logAdviessessie } from "../../lib/app/opslag";
import { vraagAdvies, vraagDuoadvies, vraagGroepsadvies } from "../../lib/app/advies/adviesService";
import { blokIdsVan, vergelijkMetEerder } from "../../lib/app/advies/eerderGezien";
import { VOORBEHOUD } from "../../data/app/waarom";
import "../../styles/samenwerken.css";
import { labelVoor, situatie, situatiesPerGroep, titelVan } from "../../data/app/situaties";
import { collegasVan, kortGedeeld, onderscheidendeZinnen } from "../../lib/app/collegas";
import { MINIMUM_GROEP } from "../../lib/app/advies/groepsregels";
import { MEERDERE_COLLEGAS } from "../../lib/app/functies";
import { isAan } from "../../lib/app/onderdelen";
import Vraagingang from "../../components/app/Vraagingang";
import { voornaam } from "../../lib/app/naam";
import Bol from "../../components/app/Bol";
import IngangKeuze from "../../components/app/IngangKeuze";
import VolgendeStap from "../../components/app/VolgendeStap";

/**
 * Bij welk domein van het kompas dit punt hoort.
 *
 * Een etiket met een link naar de kenniswijzer, die erop filtert. Nieuw
 * tabblad: wie hier klikt is midden in een advies en hoort dat niet kwijt te
 * raken. Er staat geen score bij en geen oordeel -- alleen waar dit thuishoort
 * en waar je erover verder kunt lezen.
 */
function Domein({ domein }) {
  if (!domein) return null;
  return (
    <a
      className="tk-domein"
      href={domein.kennisbank}
      target="_blank"
      rel="noreferrer"
      style={{ "--tk-domeinkleur": domein.kleur }}
    >
      <span aria-hidden="true" className="tk-domein-stip" />
      {domein.label}
      <span className="tk-visueel-verborgen">, lees meer in de kenniswijzer, opent in een nieuw tabblad</span>
    </a>
  );
}

/** "Nikki, Eva en Aad" — leesbaar, ook bij één of bij zeven. */
/**
 * Waar dit advies vandaan komt, in één regel.
 *
 * Niet "deze collega heeft niets bevestigd" als vaste tekst onderaan, maar wat
 * er voor dit advies daadwerkelijk is gebruikt. Iemand kan een toegevoegd
 * profiel hebben en daarna een paar punten zelf hebben bevestigd; dan is beide
 * waar en hoort dat er te staan.
 */
function Bronstatus({ bronnen }) {
  if (!bronnen || bronnen.zelfGedeeld + bronnen.afgeleid === 0) return null;
  const alleenAfgeleid = bronnen.zelfGedeeld === 0;
  const alleenZelf = bronnen.afgeleid === 0;
  const tekst = alleenZelf
    ? "Zelf gedeeld met dit team"
    : alleenAfgeleid
      ? "Profiel door beheerder toegevoegd · niet bevestigd"
      : "Deels zelf gedeeld · deels uit een toegevoegd profiel";

  return (
    <span className={`tk-bronstatus${alleenZelf ? " bevestigd" : ""}`}>
      <span aria-hidden="true">{alleenZelf ? "\u2713" : "\u25cb"}</span>
      {tekst}
    </span>
  );
}

function namenLijst(collegas) {
  const namen = collegas.map((c) => voornaam(c.naam, "een collega"));
  if (namen.length === 0) return "";
  if (namen.length === 1) return namen[0];
  if (namen.length > 4) return `${namen.slice(0, 3).join(", ")} en ${namen.length - 3} anderen`;
  return `${namen.slice(0, -1).join(", ")} en ${namen[namen.length - 1]}`;
}

/**
 * Hoe je merkt of het heeft geholpen.
 *
 * Zonder dit blok eindigt een advies bij "probeer dit", en dan is de enige
 * manier om te weten of het werkte het gevoel achteraf. Eén afspraak om samen
 * terug te kijken is genoeg, en het maakt van een tip een experiment.
 *
 * Bewust niet per situatie geschreven: een terugkijkvraag die doet alsof hij
 * precies bij dit geval hoort, terwijl hij voor alles hetzelfde zou zijn, is
 * schijnprecisie. Wat er staat geldt echt overal.
 */
function Terugkijken({ naam, voorGroep = false }) {
  return (
    <div className="tk-advies-blok">
      <h3>Zo merk je of het helpt</h3>
      <p style={{ margin: 0, lineHeight: 1.7 }}>
        {voorGroep
          ? "Zet aan het eind van jullie volgende overleg twee minuten apart voor één vraag: ging dit anders dan de vorige keer, en waaraan merkten jullie dat? Door het vooraf af te spreken hoeft niemand het achteraf aan te zwengelen."
          : `Spreek met ${naam} af dat je hier over een week of twee één keer op terugkomt. Eén vraag is genoeg: ging dit beter dan de vorige keer? Vooraf afspreken werkt beter dan hopen dat het vanzelf opvalt.`}
      </p>
    </div>
  );
}

/**
 * Advies over twee anderen: waar zij iets anders nodig hebben.
 *
 * Andere vorm dan het gewone advies, omdat het een andere vraag is. Er staat
 * geen "wat jij moet doen" in en geen oordeel over wie zich moet aanpassen —
 * alleen wat ze allebei zelf hebben gedeeld, naast elkaar, en wat elk daarvan
 * vraagt. Zie tweeanderen.js.
 */
function DuoInhoud({ advies }) {
  return (
    <>
      <div className="tk-stap">{advies.situatie ? advies.situatie.label : "Advies"}</div>
      <h2 style={{ margin: "0 0 10px", fontSize: "var(--tk-t-sectie)" }}>
        {advies.namen[0]} en {advies.namen[1]}
      </h2>
      {advies.situatie && (
        <p style={{ color: "var(--tk-zacht)", margin: "0 0 8px", lineHeight: 1.7 }}>
          {advies.situatie.opening}
        </p>
      )}

      {advies.opmerkingen.map((o) => (
        <div className="tk-melding" key={o} style={{ marginTop: 12 }}>
          {o}
        </div>
      ))}

      {advies.verschillen.length > 0 && (
        <div className="tk-advies-blok">
          <h3>Waar ze iets anders nodig hebben</h3>
          {advies.verschillen.map((rij) => (
            <div key={rij.kenmerkId} style={{ marginBottom: 20 }}>
              <div className="tk-label">{rij.label}</div>
              {rij.kanten.map((k) => (
                <div key={k.naam} style={{ marginTop: 10 }}>
                  <strong style={{ fontSize: "var(--tk-t-basis)" }}>{k.naam}</strong>
                  <p style={{ margin: "2px 0 0", lineHeight: 1.7, fontStyle: "italic" }}>
                    &ldquo;{k.deelt}&rdquo;
                  </p>
                  {k.vraagt && (
                    <p className="tk-fijn" style={{ margin: "4px 0 0" }}>{k.vraagt}</p>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      )}

      {advies.gelijk.length > 0 && (
        <div className="tk-advies-blok">
          <h3>Waar ze het eens zijn</h3>
          <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.75 }}>
            {advies.gelijk.map((rij) => (
              <li key={rij.kenmerkId} style={{ marginBottom: 6 }}>
                <strong>{rij.label}</strong>, allebei: &ldquo;{rij.kanten[0].deelt}&rdquo;
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="tk-advies-blok">
        <h3>Wat je hiermee doet</h3>
        <p style={{ margin: 0, lineHeight: 1.7 }}>{advies.afsluiter}</p>
      </div>
    </>
  );
}

export default function Samenwerken() {
  const {
    gebruiker, actiefTeam, kenmerken, teamOverzicht, ikBegeleid,
    startExperiment, bewaarAfspraak, onderdeelInstellingen,
  } = useApp();
  const [zoek] = useSearchParams();

  // De teamgegevens staan al in de context; die nog een keer ophalen leverde
  // een tweede kopie op die na een wijziging uit de pas ging lopen.
  const { leden, gedeeld, laden } = teamOverzicht;

  // Meerdere mensen tegelijk mag; kies je er één, dan verandert er niets aan
  // hoe het altijd al werkte.
  const [gekozenUids, setGekozenUids] = useState([]);
  const [situatieId, setSituatieId] = useState(null);
  // Wat er in het korte scherm is gekozen, vóór je op de knop drukt. Los van
  // situatieId: dat is de vraag waar het advies bij hoort en die hoort pas te
  // veranderen als er een nieuw advies is.
  // De openingszin die je zelf aanpast. null betekent: je hebt hem nog niet
  // overgenomen. Er gaat niets de deur uit; je kopieert hem zelf.
  const [eigenZin, setEigenZin] = useState(null);
  const [zinGekopieerd, setZinGekopieerd] = useState(false);
  // De oude lijst met iedereen, voor wie een overleg of sessie voorbereidt.
  const [meerdere, setMeerdere] = useState(false);
  const [advies, setAdvies] = useState(null);
  const [sessieId, setSessieId] = useState(null);
  const [beoordeeld, setBeoordeeld] = useState(null);
  const [eerderGezien, setEerderGezien] = useState(null);
  const [toelichting, setToelichting] = useState("");
  const [toelichtingVerstuurd, setToelichtingVerstuurd] = useState(false);

  // Een advies lezen duurt een minuut; er iets mee doen duurt langer. Wie de
  // kleine actie wil vasthouden, zegt dat hier — en krijgt er over dertig
  // dagen één keer een vraag over terug.
  const [experimentGestart, setExperimentGestart] = useState(false);
  const [bezigMetExperiment, setBezigMetExperiment] = useState(false);

  // Welke voorgestelde afspraken al bij de teamafspraken staan. Per kenmerk,
  // want per punt staat er één voorstel.
  const [aangenomen, setAangenomen] = useState([]);
  const [bezigMetAfspraak, setBezigMetAfspraak] = useState(null);
  const [afspraakFout, setAfspraakFout] = useState("");


  // Echte teamgenoten en de profielen die een beheerder heeft toegevoegd staan
  // in één lijst: over allebei valt evengoed advies te vragen. Diezelfde lijst
  // staat op het startscherm; zie collegas.js.
  const anderen = useMemo(
    () =>
      collegasVan({
        leden,
        gedeeld,
        profielleden: teamOverzicht.profielleden,
        eigenUid: gebruiker && gebruiker.uid,
      }),
    [leden, gedeeld, gebruiker, teamOverzicht.profielleden]
  );

  // Wat er onder een naam komt, hangt af van de hele lijst: staat er onder
  // iedereen hetzelfde, dan staat er onder niemand iets.
  const regels = useMemo(() => onderscheidendeZinnen(anderen), [anderen]);

  // Vanaf het startscherm en de teampagina kom je hier binnen met een collega
  // al gekozen (/app/samenwerken?met=...). Dat gebeurt één keer: daarna bepaalt
  // je eigen keuze wat er staat, ook als het adres nog steeds die naam draagt.
  //
  // Kwam je zo binnen, dan sla je de vraag "met wie?" over -- je hebt hem net
  // beantwoord door op iemand te tikken. De lijst met alle collega's stond
  // daarna toch weer bovenaan, en de vraag waar het om ging stond eronder,
  // buiten beeld. Dan moet je scrollen om te zien wat je moet doen, en dat is
  // precies één stap te veel op het scherm waar het om draait.
  const gevolgd = useRef(false);
  const gevraagd = zoek.get("met");
  const [kortePad, setKortePad] = useState(false);

  // De vraagingang is de voordeur: je zegt in eigen woorden wat er speelt. De
  // lijst met zestien situaties blijft eronder bereikbaar voor wie liever
  // kiest. `wachtOpSituatie` is het geval waarin de vraag al duidelijk is maar
  // de collega nog niet -- dan vragen we die pas nu, en niet vooraf.
  const [toonLijst, setToonLijst] = useState(false);
  const [wachtOpSituatie, setWachtOpSituatie] = useState(null);

  // De vraagingang staat per team aan of uit, zodat hij eerst met één
  // klantteam beproefd kan worden. Staat hij uit, dan werkt dit scherm zoals
  // het werkte: twee keuzelijsten en een knop.
  const adviseurAan = isAan(onderdeelInstellingen, "samenwerkingsadviseur");
  const kiesZelf = !adviseurAan || toonLijst;
  useEffect(() => {
    if (gevolgd.current || !gevraagd || anderen.length === 0) return;
    gevolgd.current = true;
    if (anderen.some((l) => l.sleutel === gevraagd)) {
      // Het korte scherm toont de keuze in het veld zelf; de losse regel met
      // "Iemand anders" hoort bij de lijstroute.
      setGekozenUids([gevraagd]);
    }
  }, [gevraagd, anderen]);

  const geselecteerd = anderen.filter((l) => gekozenUids.includes(l.sleutel));
  const gekozen = geselecteerd.length === 1 ? geselecteerd[0] : null;
  // De korte weg geldt alleen zolang er precies één iemand staat en er nog
  // geen advies is. Zodra het advies er is neemt dat het scherm over.
  const directNaarVraag = kortePad && Boolean(gekozen) && !advies;
  // Bij precies twee anderen is er nog een derde vraag mogelijk: niet hoe jij
  // met hen werkt, maar hoe zij op elkaar landen. Dat is de vraag van wie een
  // team begeleidt of leidt.
  const [overHen, setOverHen] = useState(false);
  const kanOverHen = MEERDERE_COLLEGAS && geselecteerd.length === 2;
  const isDuo = kanOverHen && overHen;
  const isGroep = MEERDERE_COLLEGAS && !isDuo && geselecteerd.length + 1 >= MINIMUM_GROEP;

  // Met de schakelaar uit gedraagt de lijst zich als een keuzerondje: iemand
  // anders aanklikken vervangt je vorige keuze. Nog eens op dezelfde persoon
  // klikken maakt de keuze ongedaan, zodat je zonder omweg terug kunt.
  const wisselPersoon = (sleutel) => {
    const wasGekozen = gekozenUids.includes(sleutel);
    setGekozenUids((huidig) => {
      if (huidig.includes(sleutel)) return huidig.filter((s) => s !== sleutel);
      return MEERDERE_COLLEGAS ? [...huidig, sleutel] : [sleutel];
    });

    // Kies je hier iemand, dan is "met wie?" beantwoord en valt de lijst weg --
    // net als wanneer je vanaf het startscherm binnenkomt. Zonder dit stond je
    // na "Iemand anders" weer voor dezelfde lijst met de vraag eronder, buiten
    // beeld, en moest je alsnog scrollen.
    //
    // De pagina wordt korter zodra de lijst wegvalt, en je stond misschien
    // halverwege om de juiste naam te vinden. Daarom terug naar boven: daar
    // staat de kop met de naam die je koos, en daaronder meteen de vraag.
    //
    // Kun je meerdere collega's kiezen, dan gaat dit niet op -- dan ben je na
    // één tik misschien nog niet klaar en zou de lijst onder je handen
    // verdwijnen.
    if (!MEERDERE_COLLEGAS) {
      setKortePad(!wasGekozen);
      if (!wasGekozen) window.scrollTo({ top: 0, behavior: "smooth" });
    }
    opnieuw();
  };

  // Wat een teamgenoot deelt heeft die persoon zelf bevestigd; dat weegt het
  // zwaarst. Een profiel dat een beheerder toevoegde komt uit een PDF en is
  // door niemand bevestigd — dat stond ook zo op het scherm, maar in de
  // advieslogica woog het even zwaar. Nu staat er wat het is.
  const alsKenmerken = (lijst, doorBeheerder = false) =>
    (lijst || []).map((k) => ({
      kenmerkId: k.kenmerkId,
      waarde: k.waarde,
      bron: doorBeheerder ? "insights_discovery" : "user_confirmation",
    }));

  // Loopt het samenstellen stuk, dan hoort de vraag niet weg te zijn. Zonder
  // dit verdween het scherm en begon je opnieuw met typen; nu blijft staan wat
  // je had en is er een knop om het nog eens te proberen.
  const [adviesFout, setAdviesFout] = useState(null);

  const maakAdvies = useCallback(
    async (situatie) => {
      if (geselecteerd.length === 0) return;
      setAdviesFout(null);

      // Eén collega: contrast tussen jullie twee. Meerdere: spreiding over de
      // groep. Dat zijn twee verschillende vragen, dus twee routes.
      const uitkomst = isDuo
        ? await vraagDuoadvies({
            eerste: {
              naam: geselecteerd[0].naam || "de een",
              kenmerken: alsKenmerken(geselecteerd[0].kenmerken, geselecteerd[0].doorBeheerder),
            },
            tweede: {
              naam: geselecteerd[1].naam || "de ander",
              kenmerken: alsKenmerken(geselecteerd[1].kenmerken, geselecteerd[1].doorBeheerder),
            },
            situatieId: situatie,
          })
        : isGroep
        ? await vraagGroepsadvies({
            mijnKenmerken: kenmerken,
            deelnemers: geselecteerd.map((c) => ({
              naam: c.naam || "een collega",
              kenmerken: alsKenmerken(c.kenmerken, c.doorBeheerder),
            })),
            situatieId: situatie,
            // Begeleid je dit team, dan hoor je niet bij de groep en telt jouw
            // voorkeur niet mee in de spreiding.
            ikDoeMee: !ikBegeleid,
          })
        : await vraagAdvies({
            mijnKenmerken: kenmerken,
            hunKenmerken: alsKenmerken(geselecteerd[0].kenmerken, geselecteerd[0].doorBeheerder),
            // Wat deze collega zelf schreef en met dit team deelde. Bij een
            // groep laten we dit weg: één iemand citeren wijst iemand aan.
            hunHandleiding: geselecteerd[0].handleiding,
            situatieId: situatie,
            naamAnder: geselecteerd[0].naam || "je collega",
          });

      setAdvies(uitkomst);
      setBeoordeeld(null);
      setExperimentGestart(false);

      // Wat hiervan al eerder over deze collega langskwam, weten we van het
      // apparaat zelf. Over wie een advies ging wordt nergens bewaard, en dat
      // blijft zo -- dit komt niet verder dan deze browser.
      const getoond = blokIdsVan(uitkomst);
      setEerderGezien(
        !isDuo && !isGroep && geselecteerd[0] ? vergelijkMetEerder(geselecteerd[0].sleutel, getoond) : null
      );

      try {
        const id = await logAdviessessie({
          uid: gebruiker.uid,
          situatieId: situatie,
          aantalBlokken: (uitkomst.blokken || uitkomst.uiteen || []).length,
          blokken: getoond,
        });
        setSessieId(id);
      } catch {
        setSessieId(null);
      }
    },
    [geselecteerd, isDuo, isGroep, kenmerken, gebruiker, ikBegeleid]
  );

  /** Hetzelfde, maar dan met een vangnet eromheen. */
  const maakAdviesVeilig = useCallback(
    async (situatie) => {
      try {
        await maakAdvies(situatie);
      } catch {
        setAdviesFout(situatie);
      }
    },
    [maakAdvies]
  );

  // Wat er wordt opgeslagen is de zin zelf, plus welke situatie het was. Niet
  // over wie het ging: dat is precies zo geregeld als bij een adviessessie.
  const houdVast = async () => {
    if (!advies || !advies.actie || bezigMetExperiment) return;
    setBezigMetExperiment(true);
    try {
      await startExperiment({
        actie: advies.actie,
        situatieId,
        situatieLabel: advies.situatie ? advies.situatie.label : "",
      });
      setExperimentGestart(true);
    } catch {
      /* niet kunnen opslaan mag het advies niet in de weg zitten */
    }
    setBezigMetExperiment(false);
  };

  /**
   * Een voorgestelde afspraak bij de teamafspraken zetten.
   *
   * De duiding gaat mee als toelichting: over een maand is de zin zelf nog wel
   * te lezen, maar niet meer waaróm hij er staat. Er gaat niets mee over wie
   * wat koos -- dat staat niet in het advies en hoort ook niet in een afspraak.
   */
  const neemAfspraakAan = async (punt) => {
    if (!punt || !punt.afspraak || bezigMetAfspraak) return;
    setBezigMetAfspraak(punt.kenmerkId);
    setAfspraakFout("");
    try {
      await bewaarAfspraak({ tekst: punt.afspraak, toelichting: punt.duiding });
      setAangenomen((lijst) => (lijst.includes(punt.kenmerkId) ? lijst : [...lijst, punt.kenmerkId]));
    } catch {
      setAfspraakFout("De afspraak kon niet worden opgeslagen. Probeer het zo nog eens.");
    }
    setBezigMetAfspraak(null);
  };

  // Je kiest een situatie onderaan een lange lijst. Het advies komt daarna in
  // de plaats van die lijst, terwijl de pagina blijft staan waar hij stond, en
  // dan begin je halverwege de tekst te lezen. Daarom springen we naar de kop
  // van het advies zodra het er is. De balk en het menu plakken bovenaan, dus
  // die hoogte trekken we eraf.
  const adviesTop = useRef(null);
  const BALKHOOGTE = 110;

  // Een nieuw advies begint met een schone lei. Zonder dit blijft er een vinkje
  // staan bij een punt dat over een heel andere situatie ging.
  useEffect(() => {
    setAangenomen([]);
    setAfspraakFout("");
  }, [advies]);
  useEffect(() => {
    if (!advies || !adviesTop.current) return;
    const y = adviesTop.current.getBoundingClientRect().top + window.scrollY - BALKHOOGTE;
    window.scrollTo({ top: Math.max(y, 0), behavior: "smooth" });
  }, [advies]);

  const kiesSituatie = (id) => {
    setSituatieId(id);
    maakAdviesVeilig(id);
  };

  /**
   * Een situatie uit de vraagingang.
   *
   * Is er al een collega gekozen, dan kan het advies meteen. Zo niet, dan is
   * dit het moment om te vragen over wie het gaat -- en niet eerder, want een
   * vraag over "met wie" voordat iemand zijn verhaal kwijt kan, is precies de
   * drempel die we weghalen.
   */
  const uitVraagingang = (id) => {
    if (geselecteerd.length > 0) {
      kiesSituatie(id);
      return;
    }
    setWachtOpSituatie(id);
  };

  // De keuze van een collega komt een tel later binnen dan de klik. Daarom
  // wacht het advies op de staat en niet op de gebeurtenis.
  useEffect(() => {
    if (!wachtOpSituatie || geselecteerd.length === 0) return;
    const id = wachtOpSituatie;
    setWachtOpSituatie(null);
    kiesSituatie(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wachtOpSituatie, geselecteerd.length]);

  const kopieerZin = async () => {
    try {
      await navigator.clipboard.writeText(eigenZin || "");
      setZinGekopieerd(true);
    } catch {
      // Zonder klembordrechten blijft de tekst staan om te selecteren.
      setZinGekopieerd(false);
    }
  };

  const opnieuw = () => {
    setWachtOpSituatie(null);
    setEigenZin(null);
    setZinGekopieerd(false);
    setSituatieId(null);
    setAdvies(null);
    setSessieId(null);
    setBeoordeeld(null);
    setEerderGezien(null);
    setToelichting("");
    setToelichtingVerstuurd(false);
  };

  const beoordeel = async (bruikbaar, reden) => {
    setBeoordeeld(reden === "bekend" ? "bekend" : bruikbaar);
    try {
      await beoordeelAdviessessie(sessieId, bruikbaar, "", reden);
    } catch {
      /* een oordeel is prettig om te weten, maar nooit blokkerend */
    }
  };

  const stuurToelichting = async () => {
    const tekst = toelichting.trim();
    if (!tekst) return;
    setToelichtingVerstuurd(true);
    try {
      await beoordeelAdviessessie(sessieId, false, tekst);
    } catch {
      /* ook dit mag nooit in de weg zitten */
    }
  };

  if (!actiefTeam) return <div className="tk-inhoud"><p className="tk-onderkop">Kies eerst een team.</p></div>;
  if (laden) return <div className="tk-inhoud"><p className="tk-onderkop">Even laden...</p></div>;

  return (
    <div className="tk-inhoud">
      {/* Kwam je hier met iemand al gekozen, dan hoort dat in de kop te staan.
          "Samenwerken met..." met drie puntjes vraagt om een keuze die je net
          hebt gemaakt. */}
      <h1 className="tk-kop">
        {advies && gekozen && advies.soort !== "groep" && advies.soort !== "duo"
          ? titelVan(advies.situatie, voornaam(gekozen.naam, "je collega"))
          : advies
            ? "Samenwerken"
            : kiesZelf && gekozen && !meerdere
              ? `Wat speelt er met ${voornaam(gekozen.naam, "je collega")}?`
              : kiesZelf || meerdere
                ? "Met wie wil je samenwerken?"
                : "Waar kan ik je mee helpen?"}
      </h1>
      {/* De uitleg gaat over de keuze die je nog moet maken. Heb je iemand
          gekozen, dan legt hij iets uit wat je al gedaan hebt. */}
      {!advies && (
        <p className="tk-onderkop">
          {kiesZelf && gekozen && !meerdere
            ? "Kies wat het dichtst in de buurt komt. Het advies komt uit wat jullie allebei hebben gedeeld."
            : kiesZelf || meerdere
              ? "Je krijgt een advies op basis van wat jullie allebei hebben gedeeld."
              : "Beschrijf wat er speelt, dan zoek ik er het onderwerp bij. Het advies komt daarna uit wat jullie allebei hebben gedeeld."}
        </p>
      )}

      {/* De twee ingangen van deze tool. Staan ook op het hulpscherm, zodat
          je altijd ziet welke je gebruikt en met één tik kunt wisselen. */}
      <IngangKeuze />

      {anderen.length === 0 && (
        <div className="tk-kaart">
          <h2>Je bent voorlopig alleen in dit team</h2>
          <p>
            Nodig je collega's uit met de teamcode. Zodra iemand meedoet en iets deelt, kun je hier
            advies vragen.
          </p>
          <Link className="tk-knop tk-knop-rand tk-knop-klein" to="/app/team">
            Naar de teamcode
          </Link>
        </div>
      )}

      {/* Eén regel met wie je hebt gekozen, en een uitweg. Niet de hele lijst:
          die vraag is al beantwoord. */}
      {directNaarVraag && meerdere && (
        <div className="tk-gekozen">
          <Bol naam={gekozen.naam} foto={gekozen.foto} />
          <span className="tk-gekozen-tekst">
            <strong>{gekozen.naam}</strong>
            <small>{regels[anderen.indexOf(gekozen)] || "Je teamgenoot"}</small>
          </span>
          <button
            type="button"
            className="tk-knop tk-knop-rand tk-knop-klein"
            onClick={() => setKortePad(false)}
          >
            Iemand anders
          </button>
        </div>
      )}

      {adviesFout && !advies && (
        <div className="tk-kaart" role="alert">
          <h2 style={{ marginTop: 0 }}>Het advies kon niet worden samengesteld</h2>
          <p>
            Er ging iets mis bij het opbouwen van dit advies. Je vraag staat er nog; je hoeft niets
            opnieuw te typen.
          </p>
          <div className="tk-knoppen">
            <button type="button" className="tk-knop" onClick={() => maakAdviesVeilig(adviesFout)}>
              Nog een keer proberen
            </button>
            <button
              type="button"
              className="tk-knop tk-knop-rand tk-knop-klein"
              onClick={() => { setAdviesFout(null); setToonLijst(true); }}
            >
              Kies een ander onderwerp
            </button>
          </div>
          <p className="tk-fijn" style={{ marginBottom: 0 }}>
            Blijft het misgaan, maak dan een schermafbeelding en stuur die naar degene die het team
            beheert. Wat je deed vlak voor de melding is voor het oplossen net zo belangrijk.
          </p>
        </div>
      )}

      {/* De voordeur: zeg in je eigen woorden wat er speelt. Wie liever kiest,
          klikt door naar de lijst; die staat hieronder en verandert niet. */}
      {anderen.length > 0 && !advies && !meerdere && !kiesZelf && !wachtOpSituatie && (
        <Vraagingang
          voorGroep={false}
          onSituatie={uitVraagingang}
          onToonLijst={() => setToonLijst(true)}
        />
      )}

      {/* De vraag is duidelijk, de collega nog niet. Nu pas vragen we over wie
          het gaat; eerder zou het een drempel zijn voor het verhaal zelf. */}
      {anderen.length > 0 && !advies && wachtOpSituatie && (
        <div className="tk-kaart">
          <h2 style={{ marginTop: 0 }}>Over wie gaat dit?</h2>
          <p className="tk-fijn">
            {(situatie(wachtOpSituatie) || {}).label}. Het advies wordt concreter als ik weet met
            wie het speelt, want dan kan ik meenemen wat die collega zelf heeft gedeeld.
          </p>
          <div className="tk-lijst" style={{ marginBottom: 14 }}>
            {anderen.map((l, i) => (
              <button
                key={l.sleutel}
                type="button"
                className="tk-persoon"
                onClick={() => { setGekozenUids([l.sleutel]); setKortePad(true); }}
              >
                <Bol naam={l.naam} foto={l.foto} />
                <span>
                  {l.naam || "Teamgenoot"}
                  {regels[i] && (
                    <small style={{ display: "block", color: "var(--tk-zacht)", fontSize: "var(--tk-t-fijn)" }}>
                      {regels[i]}
                    </small>
                  )}
                </span>
                <span className="tk-optie-pijl" aria-hidden="true">›</span>
              </button>
            ))}
          </div>
          {MEERDERE_COLLEGAS && (situatie(wachtOpSituatie) || {}).voorGroep !== false && (
            <button
              type="button"
              className="tk-tekstknop"
              onClick={() => { setMeerdere(true); setGekozenUids([]); }}
            >
              Het gaat over meerdere mensen tegelijk
            </button>
          )}
          <p className="tk-fijn" style={{ margin: "14px 0 0" }}>
            Weet je het niet, of gaat het niet over één persoon?{" "}
            <button type="button" className="tk-tekstknop" onClick={() => { setWachtOpSituatie(null); setToonLijst(false); }}>
              Terug naar je vraag
            </button>
          </p>
        </div>
      )}

      {/* Met wie, en daarna wat.
          Twee uitklapmenu's en een knop stonden hier op één scherm. Dat waren
          vier beslissingen voordat er iets gebeurde, met als zwaarste element
          een knop die uitstond. Nu is het twee keer tikken: een gezicht en
          daarna een onderwerp. Het advies komt meteen. */}
      {anderen.length > 0 && !advies && !meerdere && kiesZelf && !wachtOpSituatie && !gekozen && (
        <>
          {/* Gezichten en niet een keuzemenu: dit gaat over mensen, en onder
              elke naam staat wat die persoon deelt. Zo zie je vooraf bij wie
              een advies iets oplevert en bij wie er nog weinig te halen valt --
              precies wat de onderkop belooft en wat een menu verbergt. */}
          <div className="tk-wie">
            {anderen.map((l) => (
              <button
                key={l.sleutel}
                type="button"
                className="tk-wie-knop"
                onClick={() => { setGekozenUids([l.sleutel]); setKortePad(false); opnieuw(); }}
              >
                <Bol naam={l.naam} foto={l.foto} klasse="tk-bol-wie" />
                <span className="tk-wie-naam">{voornaam(l.naam, "Teamgenoot")}</span>
                <span className="tk-wie-deelt">{kortGedeeld(l)}</span>
              </button>
            ))}
          </div>

          <div className="tk-nevenwegen">
            {MEERDERE_COLLEGAS && (
              <button
                type="button"
                className="tk-tekstknop"
                onClick={() => { setMeerdere(true); setGekozenUids([]); setKortePad(false); opnieuw(); }}
              >
                Een overleg met meerdere collega&apos;s voorbereiden
              </button>
            )}
            {adviseurAan && (
              <button type="button" className="tk-tekstknop" onClick={() => setToonLijst(false)}>
                Of beschrijf in je eigen woorden wat er speelt
              </button>
            )}
          </div>
        </>
      )}

      {/* De collega staat vast; nu het onderwerp. De uitleg onder elk onderwerp
          stond al in de data maar was in een uitklapmenu onzichtbaar, terwijl
          hij meer zegt dan de titel erboven. */}
      {anderen.length > 0 && !advies && !meerdere && kiesZelf && !wachtOpSituatie && gekozen && (
        <>
          <div className="tk-gekozenbalk">
            <Bol naam={gekozen.naam} foto={gekozen.foto} />
            <span className="tk-gekozen-tekst">
              <strong>{gekozen.naam || "Teamgenoot"}</strong>
              {regels[anderen.indexOf(gekozen)] && <small>{regels[anderen.indexOf(gekozen)]}</small>}
            </span>
            <button
              type="button"
              className="tk-tekstknop"
              onClick={() => { setGekozenUids([]); setKortePad(false); opnieuw(); }}
            >
              Iemand anders
            </button>
          </div>

          {situatiesPerGroep({ voorGroep: false }).map((groep) => (
            <div key={groep.id}>
              <p className="tk-groepkop">{groep.label}</p>
              <div className="tk-situaties">
                {groep.situaties.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className="tk-situatie"
                    onClick={() => kiesSituatie(s.id)}
                  >
                    <span className="tk-situatie-tekst">
                      <strong>{labelVoor(s, voornaam(gekozen.naam, ""))}</strong>
                      {s.uitleg && <small>{s.uitleg}</small>}
                    </span>
                    <span className="tk-optie-pijl" aria-hidden="true">&rsaquo;</span>
                  </button>
                ))}
              </div>
            </div>
          ))}

          <div className="tk-nevenwegen">
            {adviseurAan && (
              <button type="button" className="tk-tekstknop" onClick={() => setToonLijst(false)}>
                Of beschrijf in je eigen woorden wat er speelt
              </button>
            )}
          </div>
        </>
      )}

      {anderen.length > 0 && !advies && meerdere && (
        <>
          <p className="tk-label">Met wie speelt het?</p>
          <div className="tk-lijst" style={{ marginBottom: 14 }}>
            {anderen.map((l, i) => {
              const aan = gekozenUids.includes(l.sleutel);
              return (
                <button
                  key={l.sleutel}
                  type="button"
                  className={`tk-persoon${aan ? " gekozen" : ""}`}
                  aria-pressed={aan}
                  onClick={() => wisselPersoon(l.sleutel)}
                >
                  <Bol naam={l.naam} foto={l.foto} />
                  <span>
                    {l.naam || "Teamgenoot"}
                    {regels[i] && (
                      <small style={{ display: "block", color: "var(--tk-zacht)", fontSize: "var(--tk-t-fijn)" }}>
                        {regels[i]}
                      </small>
                    )}
                  </span>
                  <span className={`tk-vink${aan ? " aan" : ""}`} aria-hidden="true">
                    {aan ? "✓" : ""}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="tk-fijn" style={{ marginBottom: 22 }}>
            {!MEERDERE_COLLEGAS
              ? gekozenUids.length === 0
                ? "Kies de collega met wie het speelt."
                : "Kies hieronder wat er aan de hand is."
              : gekozenUids.length === 0
                ? "Kies één collega, of meerdere als je een overleg of sessie voorbereidt."
                : isDuo
                  ? `Advies over ${geselecteerd[0].naam} en ${geselecteerd[1].naam} onderling: waar zij iets anders nodig hebben, in hun eigen woorden. Jij komt er niet in voor.`
                  : isGroep
                    ? `Advies over jou en ${geselecteerd.length} collega's samen: waar jullie voorkeuren uiteenlopen en wat daarbij helpt. Er staat nergens wie wat koos.`
                    : "Vink er nog iemand aan als het over een groep gaat."}
          </p>

          <button
            type="button"
            className="tk-tekstknop"
            style={{ marginBottom: 22 }}
            onClick={() => { setMeerdere(false); setGekozenUids([]); opnieuw(); }}
          >
            Terug naar één collega
          </button>
        </>
      )}

      {anderen.length === 0 && <VolgendeStap />}

      {advies && geselecteerd.length > 0 && (
        <div className="tk-gekozen" ref={adviesTop}>
          <span className="tk-bollen">
            {geselecteerd.slice(0, 3).map((c) => (
              <Bol key={c.sleutel} naam={c.naam} foto={c.foto} />
            ))}
            {geselecteerd.length > 3 && <span className="tk-bol">+{geselecteerd.length - 3}</span>}
          </span>
          <span className="tk-gekozen-tekst">
            <strong>{namenLijst(geselecteerd)}</strong>
            <small>{advies.situatie ? advies.situatie.label : "Advies"}</small>
            {advies.soort !== "groep" && <Bronstatus bronnen={advies.bronnen} />}
          </span>
          <button
            type="button"
            className="tk-knop tk-knop-rand tk-knop-klein"
            onClick={() => {
              setGekozenUids([]);
              setKortePad(false);
              opnieuw();
            }}
          >
            Wijzigen
          </button>
        </div>
      )}

      {kanOverHen && !advies && (
        <div className="tk-keuzes" style={{ marginBottom: 18 }}>
          <button
            type="button"
            className={`tk-keuze${!overHen ? " gekozen" : ""}`}
            onClick={() => setOverHen(false)}
          >
            <span>
              Over mij en hen
              <small>Hoe jij met deze twee samenwerkt.</small>
            </span>
          </button>
          <button
            type="button"
            className={`tk-keuze${overHen ? " gekozen" : ""}`}
            onClick={() => setOverHen(true)}
          >
            <span>
              Over hen onderling
              <small>
                Waar {geselecteerd[0].naam} en {geselecteerd[1].naam} iets anders nodig hebben, in
                hun eigen woorden.
              </small>
            </span>
          </button>
        </div>
      )}

      {geselecteerd.length > 0 && !advies && meerdere && (
        <>
          <p className="tk-label">Wat speelt er?</p>
          {situatiesPerGroep({ voorGroep: isGroep }).map((groep) => (
            <section key={groep.id} className="tk-groep">
              <h2 className="tk-groep-kop">{groep.label}</h2>
              <div className="tk-groep-lijst">
                {groep.situaties.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className="tk-optie"
                    onClick={() => kiesSituatie(s.id)}
                  >
                    <span>{s.label}</span>
                    <span className="tk-optie-pijl" aria-hidden="true">›</span>
                  </button>
                ))}
              </div>
            </section>
          ))}
        </>
      )}

      {advies && (
        <>
          <div className="tk-advies">
            {advies.soort === "duo" ? <DuoInhoud advies={advies} /> : (<>
            {/* De kern in één zin. De andere samenvattende zinnen gaan naar
                de verdieping: ze zeggen waar het over gaat, niet wat je doet. */}
            {advies.kernboodschap && <p className="tk-kern">{advies.kernboodschap}</p>}

            {advies.opmerkingen.map((o) => (
              <div className="tk-melding" key={o} style={{ marginTop: 12 }}>
                {o}
              </div>
            ))}

            {/* Een zin om mee te beginnen. Je kunt hem overnemen en aanpassen;
                er wordt niets verstuurd, want de app kan niemand bereiken. */}
            {advies.openingszin && (
              <div className="tk-advies-blok">
                <h3>Zo kun je beginnen</h3>
                {eigenZin === null ? (
                  <>
                    <p className="tk-citaat" style={{ margin: "0 0 12px" }}>{advies.openingszin}</p>
                    <button
                      type="button"
                      className="tk-knop tk-knop-rand tk-knop-klein"
                      onClick={() => setEigenZin(advies.openingszin)}
                    >
                      Maak dit mijn openingszin
                    </button>
                  </>
                ) : (
                  <>
                    <label className="tk-label" htmlFor="tk-eigenzin">Jouw versie</label>
                    <textarea
                      id="tk-eigenzin"
                      className="tk-tekstvak"
                      rows={3}
                      maxLength={600}
                      value={eigenZin}
                      onChange={(e) => { setEigenZin(e.target.value); setZinGekopieerd(false); }}
                    />
                    <div className="tk-knoppen" style={{ marginTop: 10 }}>
                      <button type="button" className="tk-knop tk-knop-rand tk-knop-klein" onClick={kopieerZin}>
                        {zinGekopieerd ? "Gekopieerd" : "Kopieer de tekst"}
                      </button>
                    </div>
                    <p className="tk-fijn" style={{ margin: "10px 0 0" }}>
                      Er wordt niets verstuurd. Je gebruikt de tekst zelf.
                    </p>
                  </>
                )}
              </div>
            )}

            {/* Eén voorbereiding, niet een lijstje. */}
            {advies.actie && (
              <div className="tk-advies-blok">
                <h3>Bereid dit voor</h3>
                <p style={{ margin: 0, lineHeight: 1.7 }}>{advies.actie}</p>
              </div>
            )}

            {/* Eén aandachtspunt. De andere staan in de verdieping. */}
            {advies.aandachtspunt && (
              <div className="tk-advies-blok">
                <h3>Waar je op kunt letten</h3>
                <p style={{ margin: 0, lineHeight: 1.7 }}>{advies.aandachtspunt}</p>
              </div>
            )}

            {advies.soort !== "groep" && advies.soort !== "duo" && (
              <Terugkijken naam={voornaam(gekozen && gekozen.naam, "je collega")} />
            )}

            {/* Wat hierboven niet paste. Dicht, want het eerste scherm hoort
                te zeggen wat je doet -- niet alles wat er over te zeggen is. */}
            {advies.soort !== "groep" && advies.helpt.length > 0 && (
              <details className="tk-verdieping">
                <summary>Wat kan helpen bij jullie verschil in aanpak?</summary>
                <ul style={{ margin: "10px 0 0", paddingLeft: 20, lineHeight: 1.75 }}>
                  {advies.helpt.map((h) => (
                    <li key={h} style={{ marginBottom: 6 }}>{h}</li>
                  ))}
                </ul>
                {(advies.letOp || []).slice(1).map((l) => (
                  <p key={l} style={{ margin: "12px 0 0", lineHeight: 1.7 }}>{l}</p>
                ))}
                {(advies.samenvatting || []).slice(1).map((zin) => (
                  <p key={zin} className="tk-fijn" style={{ margin: "12px 0 0" }}>{zin}</p>
                ))}
              </details>
            )}

            {advies.soort !== "groep" && advies.vraag && (
              <details className="tk-verdieping">
                <summary>Een vraag om mee door te vragen</summary>
                <p className="tk-citaat" style={{ margin: "10px 0 0" }}>&ldquo;{advies.vraag}&rdquo;</p>
              </details>
            )}

            {/* Niet iedereen wil weten waarom. Wie vlak voor een gesprek even
                kijkt heeft genoeg aan wat hij kan doen; wie voor de vierde
                keer advies vraagt over dezelfde collega heeft die drie punten
                al gezien, en vindt de waarde juist hier. Vandaar een uitklap
                en niet nog een alinea in het advies zelf. */}
            {advies.soort !== "groep" && (
              <details className="tk-verdieping">
                <summary>Waarom dit advies bij jullie past</summary>
                {(advies.blokken || []).length === 0 ? (
                  <p style={{ margin: "10px 0 0", lineHeight: 1.7 }}>
                    Er is nog niets gedeeld waar dit advies op kan rusten.
                  </p>
                ) : (
                  <ol className="sw-waarom">
                    {advies.blokken.map((b) => (
                      <li key={b.kenmerkId} className="sw-waarom-punt">
                        <p className="sw-waarom-kop">
                          {b.kenmerk}
                          <span className="sw-waarom-bron">
                            {b.soort === "contrast" ? "jullie allebei · " : ""}
                            {b.zelfGedeeld ? "zelf gedeeld" : "afgeleid uit een profiel, niet bevestigd"}
                          </span>
                        </p>
                        {b.waarom && <p className="sw-waarom-werking">{b.waarom.werking}</p>}
                        {b.waarom && (
                          <p className="sw-waarom-theorie">
                            <strong>{b.waarom.theorie}.</strong> {b.waarom.grond}
                          </p>
                        )}
                      </li>
                    ))}
                  </ol>
                )}
                <p className="tk-fijn" style={{ margin: "14px 0 0" }}>{advies.transparantie}</p>
                <p className="tk-fijn" style={{ margin: "8px 0 0" }}>{VOORBEHOUD}</p>
              </details>
            )}

            {/* Bij een groep: per punt wat er gebeurt, en welke voorkeuren er
                in deze groep zitten met wat elk daarvan vraagt. Zonder wie en
                zonder aantallen. */}
            {advies.soort === "groep" && (advies.uiteen || []).length > 0 && (
              <div className="tk-advies-blok">
                <h3>Waar de groep uiteenloopt</h3>
                {advies.uiteen.map((punt) => (
                  <div key={punt.kenmerkId} className="tk-punt">
                    <strong className="tk-punt-kop">{punt.onderwerp}</strong>
                    <Domein domein={punt.domein} />
                    <p className="tk-punt-duiding">{punt.duiding}</p>
                    {punt.voorkeuren.length > 0 && (
                      <>
                        <div className="tk-punt-label">In deze groep zit</div>
                        <ul className="tk-voorkeuren">
                          {punt.voorkeuren.map((v) => (
                            <li key={v.label}>
                              <span className="tk-voorkeur">{v.label}</span>
                              <span className="tk-voorkeur-vraagt">{v.vraagt}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}

                    {/* Het enige stuk van het advies dat van het scherm af
                        komt. Een voorstel, geen conclusie: iedereen in het
                        team kan hem daarna bijstellen, zoals elke afspraak. */}
                    {punt.afspraak && (
                      <div className="tk-punt-afspraak">
                        <div className="tk-punt-label">Een afspraak die hierbij past</div>
                        <p className="tk-citaat" style={{ margin: "0 0 10px" }}>{punt.afspraak}</p>
                        {ikBegeleid ? (
                          <p className="tk-fijn" style={{ margin: 0 }}>
                            Je begeleidt dit team. Een afspraak hoort van het team zelf te komen,
                            dus die zet jij hier niet neer.
                          </p>
                        ) : aangenomen.includes(punt.kenmerkId) ? (
                          <p className="tk-fijn" style={{ margin: 0 }}>
                            <span aria-hidden="true">✓</span> Staat bij jullie afspraken. Iedereen in
                            het team ziet hem en kan hem bijstellen.
                          </p>
                        ) : (
                          <button
                            type="button"
                            className="tk-knop tk-knop-rand tk-knop-klein"
                            disabled={Boolean(bezigMetAfspraak)}
                            onClick={() => neemAfspraakAan(punt)}
                          >
                            {bezigMetAfspraak === punt.kenmerkId ? "Bezig..." : "Zet dit bij onze afspraken"}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                ))}
                {afspraakFout && <div className="tk-melding" style={{ marginTop: 12 }}>{afspraakFout}</div>}

                {/* De punten die niet in de samenvatting staan. Ingeklapt, want
                    het eerste scherm hoort rustig te zijn -- maar wel bereikbaar,
                    want er staat hierboven hoeveel er zijn. */}
                {(advies.verder || []).length > 0 && (
                  <details className="tk-meerpunten">
                    <summary>
                      Er {advies.verder.length === 1 ? "is nog één punt" : `zijn nog ${advies.verder.length} punten`} waarop jullie uiteenlopen
                    </summary>
                    {advies.verder.map((punt) => (
                      <div key={punt.kenmerkId} className="tk-punt">
                        <strong className="tk-punt-kop">{punt.onderwerp}</strong>
                        <Domein domein={punt.domein} />
                        <p className="tk-punt-duiding">{punt.duiding}</p>
                        {punt.voorkeuren.length > 0 && (
                          <>
                            <div className="tk-punt-label">In deze groep zit</div>
                            <ul className="tk-voorkeuren">
                              {punt.voorkeuren.map((v) => (
                                <li key={v.label}>
                                  <span className="tk-voorkeur">{v.label}</span>
                                  <span className="tk-voorkeur-vraagt">{v.vraagt}</span>
                                </li>
                              ))}
                            </ul>
                          </>
                        )}
                        {punt.afspraak && (
                          <div className="tk-punt-afspraak">
                            <div className="tk-punt-label">Een afspraak die hierbij past</div>
                            <p className="tk-citaat" style={{ margin: "0 0 10px" }}>{punt.afspraak}</p>
                            {ikBegeleid ? null : aangenomen.includes(punt.kenmerkId) ? (
                              <p className="tk-fijn" style={{ margin: 0 }}>
                                <span aria-hidden="true">✓</span> Staat bij jullie afspraken.
                              </p>
                            ) : (
                              <button
                                type="button"
                                className="tk-knop tk-knop-rand tk-knop-klein"
                                disabled={Boolean(bezigMetAfspraak)}
                                onClick={() => neemAfspraakAan(punt)}
                              >
                                {bezigMetAfspraak === punt.kenmerkId ? "Bezig..." : "Zet dit bij onze afspraken"}
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </details>
                )}
              </div>
            )}

            {/* Waar de voorkeuren samenvallen. Stond er tot nu toe niet: het
                scherm liet alleen verschillen zien, en dan lees je over je
                eigen team alleen wat er schuurt. De kanttekening staat er één
                keer bij en niet bij elk punt -- het is een observatie, geen
                waarschuwing. */}
            {advies.soort === "groep" && (advies.samen || []).length > 0 && (
              <div className="tk-advies-blok">
                <h3>Hier zit iedereen op één lijn</h3>
                <p className="tk-fijn" style={{ margin: "0 0 12px" }}>
                  Dat scheelt afstemmen. Het is ook waar jullie elkaar het minst zullen corrigeren,
                  omdat niemand hier vanzelf om iets anders vraagt.
                </p>
                <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.75 }}>
                  {advies.samen.map((punt) => (
                    <li key={punt.kenmerkId} style={{ marginBottom: 6 }}>
                      <strong>{punt.onderwerp}.</strong> {punt.betekenis}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Wat deze collega er zelf over schreef. Staat vlak voor de vraag,
                want dit is het laatste dat je wilt lezen voordat je begint. */}
            {(advies.eigenWoorden || []).length > 0 && (
              <div className="tk-advies-blok">
                <h3>Wat {voornaam(gekozen && gekozen.naam, "je collega")} er zelf over schreef</h3>
                {advies.eigenWoorden.map((w) => (
                  <div key={w.sectieId} className="tk-sectie">
                    <strong>{w.titel}</strong>
                    <p>{w.tekst}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Het advies staat op het scherm van één persoon; een overleg
                heeft het op tafel nodig. De printregels laten de balk, het
                menu en de knoppen weg en houden het advies over. */}
            {advies.soort === "groep" && (
              <div className="tk-advies-blok tk-geenprint">
                <h3>Meenemen naar het overleg</h3>
                <p style={{ margin: "0 0 10px", lineHeight: 1.7 }}>
                  Print dit advies of bewaar het als pdf, zodat jullie er samen naar kunnen kijken.
                  Er staat geen naam in en geen aantal; het gaat over de groep.
                </p>
                <button
                  type="button"
                  className="tk-knop tk-knop-rand tk-knop-klein"
                  onClick={() => window.print()}
                >
                  Afdrukken of opslaan als pdf
                </button>
              </div>
            )}

            {advies.soort === "groep" && advies.vraag && (
              <div className="tk-advies-blok">
                <h3>Probeer deze vraag</h3>
                <p className="tk-citaat" style={{ margin: 0 }}>“{advies.vraag}”</p>
              </div>
            )}

            {advies.soort === "groep" && advies.actie && (
              <div className="tk-advies-blok">
                <h3>Kleine actie</h3>
                <p style={{ margin: 0, lineHeight: 1.7 }}>{advies.actie}</p>

                {/* Geen doel en geen teller: je zegt alleen dat je het gaat
                    proberen. Over dertig dagen vraagt de app er één keer naar.

                    Staat uit in deze versie: zonder een manier om iemand te
                    bereiken komt de app er nooit op terug, en dan belooft deze
                    knop iets wat niet gebeurt. De actie hierboven blijft staan
                    -- dat is het advies. Zie KAN_VASTHOUDEN. */}
                {KAN_VASTHOUDEN && (experimentGestart ? (
                  <p className="tk-fijn" style={{ margin: "12px 0 0" }}>
                    <span aria-hidden="true">✓</span> Je houdt dit {LOOPTIJD_DAGEN} dagen vast. Het
                    staat bij Ik; alleen jij ziet het.
                  </p>
                ) : (
                  <button
                    type="button"
                    className="tk-knop tk-knop-rand tk-knop-klein"
                    style={{ marginTop: 12 }}
                    disabled={bezigMetExperiment}
                    onClick={houdVast}
                  >
                    {bezigMetExperiment ? "Bezig..." : `Dit ga ik ${LOOPTIJD_DAGEN} dagen proberen`}
                  </button>
                ))}
              </div>
            )}

            {advies.soort === "groep" && <Terugkijken voorGroep naam="" />}

            {/* Wie het profiel toevoegde hoort erbij, maar niet meer de
                conclusie dat de collega niets heeft bevestigd -- dat zegt de
                slotzin hieronder, en die kijkt naar wat er is gebruikt. */}
            {advies.soort !== "groep" && gekozen && gekozen.doorBeheerder && (advies.bronnen || {}).afgeleid > 0 && (
              <p className="tk-fijn" style={{ marginTop: 16 }}>
                Het Insights-profiel van {gekozen.naam} is toegevoegd door{" "}
                {gekozen.toegevoegdDoorNaam || "een beheerder"}.
              </p>
            )}

            </>)}

            {/* Bij een advies over één collega staat de slotzin in "waarop is
                dit gebaseerd?" -- daar hoort hij, naast de bronnen zelf. */}
            {advies.soort !== "persoon" && (
              <p className="tk-fijn" style={{ marginTop: 16 }}>{advies.transparantie}</p>
            )}
          </div>

          {/* Eerlijk zijn over het plafond. Over één collega weet de motor een
              begrensd aantal dingen; wie dat zelf moet ontdekken concludeert
              dat de app niets nieuws meer weet. Dit komt van dit apparaat --
              over wie een advies ging staat nergens opgeslagen. */}
          {eerderGezien && gekozen && (
            <p className="tk-fijn" style={{ marginTop: 16 }}>
              {eerderGezien.allesBekend
                ? `Deze punten kreeg je eerder ook over ${voornaam(gekozen.naam, "je collega")}. Een andere situatie kiezen helpt niet altijd: wat hier staat komt uit wat jullie allebei gedeeld hebben. Vul je profiel of je handleiding aan, dan heeft dit advies meer om mee te werken.`
                : `${eerderGezien.bekend.length === 1 ? "Eén punt hiervan zag" : `${eerderGezien.bekend.length} punten hiervan zag`} je eerder al over ${voornaam(gekozen.naam, "je collega")}; de rest is nieuw.`}
            </p>
          )}

          <div className="tk-kaart">
            <h2>Heb je hier iets aan?</h2>
            {beoordeeld === null ? (
              /* Drie knoppen en niet twee. Een advies dat klopt maar dat je al
                 kende is niet onbruikbaar, dus met alleen ja en nee drukt
                 iedereen op ja -- en dan is juist de klacht waar het om gaat
                 onzichtbaar in de cijfers. */
              <div className="tk-knoppen">
                <button type="button" className="tk-knop tk-knop-rand tk-knop-klein" onClick={() => beoordeel(true)}>
                  Ja, hier kan ik mee verder
                </button>
                <button type="button" className="tk-knop tk-knop-rand tk-knop-klein" onClick={() => beoordeel(true, "bekend")}>
                  Dit kende ik al
                </button>
                <button type="button" className="tk-knop tk-knop-rand tk-knop-klein" onClick={() => beoordeel(false)}>
                  Nee, niet echt
                </button>
              </div>
            ) : (
              <>
                <p style={{ marginBottom: 0 }}>
                  {beoordeeld === "bekend"
                    ? "Goed om te weten. Dat je dit al kende is precies wat we willen horen; we bewaren alleen dát, niet waar het over ging."
                    : beoordeeld
                      ? "Fijn. We bewaren alleen dát je het bruikbaar vond, niet waar het over ging."
                      : "Duidelijk. We bewaren alleen dát het niet paste, niet waar het over ging."}
                </p>

                {/* Dát iets niet paste zegt weinig; wat er miste zegt alles.
                    Optioneel, want niemand hoort een formulier in te vullen om
                    van een advies af te komen. */}
                {beoordeeld === false && !toelichtingVerstuurd && (
                  <div style={{ marginTop: 14 }}>
                    <label className="tk-label" htmlFor="tk-toelichting">
                      Wat miste er? <span className="tk-optioneel">(optioneel)</span>
                    </label>
                    <textarea
                      id="tk-toelichting"
                      className="tk-tekstvak"
                      rows={2}
                      maxLength={500}
                      value={toelichting}
                      onChange={(e) => setToelichting(e.target.value)}
                      placeholder="Bijvoorbeeld: te algemeen, of het ging over het verkeerde punt."
                    />
                    <p className="tk-fijn" style={{ margin: "8px 0 0" }}>
                      Dit lezen de makers van Mijn Teamkompas om het advies te verbeteren. Je
                      teamgenoten en je beheerder zien het niet. Schrijf er geen namen in.
                    </p>
                    <div className="tk-knoppen" style={{ marginTop: 12 }}>
                      <button
                        type="button"
                        className="tk-knop tk-knop-klein"
                        disabled={toelichting.trim().length === 0}
                        onClick={stuurToelichting}
                      >
                        Versturen
                      </button>
                    </div>
                  </div>
                )}

                {toelichtingVerstuurd && (
                  <p className="tk-fijn" style={{ marginTop: 10, marginBottom: 0 }}>
                    Dank je. Daar kunnen we wat mee.
                  </p>
                )}
              </>
            )}
            <div className="tk-knoppen" style={{ marginTop: 14 }}>
              <button type="button" className="tk-knop tk-knop-rand tk-knop-klein" onClick={opnieuw}>
                Andere situatie kiezen
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
