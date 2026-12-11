// Mijn hand-in-handleiding: tien korte stukjes in je eigen woorden.
//
// Volledig optioneel. Wie hem invult, vindt per stukje al een concept op basis
// van de kenmerken die al bekend zijn: een startpunt, nooit een eindtekst.

import { useMemo, useState } from "react";
import { useApp } from "../../lib/app/AppContext";
import VolgendeStap from "../../components/app/VolgendeStap";
import useActie from "../../components/app/useActie";
import Melding from "../../components/app/Melding";
import { SECTIES, conceptVoorSectie } from "../../data/app/handleiding";
import { SECTIES_UIT_PROFIEL } from "../../lib/app/insightsParser";
import { bepaalWaarden } from "../../lib/app/advies/regels";
import Inspreektip from "../../components/app/Inspreektip";
import { gedeeldeNoemer, zichtbaarheidVan } from "../../lib/app/zichtbaarheid";
import { sectiestand } from "../../lib/app/handleidingstand";

/**
 * Eén stukje van de handleiding: dicht een regel, open een tekstvak.
 *
 * Elf stukjes stonden alle elf open op één pagina: elf tekstvakken, elf
 * oranje Bewaren-knoppen en twaalf schermen scrollen. Je begon te typen en
 * wist pas na het elfde dat het klaar was.
 *
 * Dicht staat er wat je zelf hebt geschreven, afgekapt op één regel, met een
 * vinkje. Zo zie je de hele handleiding in één blik en weet je wat er nog
 * open staat -- dat doet meer voor de verwachting dan een percentage.
 *
 * @param nummer   zijn plek in de elf
 * @param open     of dit stukje nu openstaat
 * @param onOpen   openen of sluiten
 * @param onVerder na bewaren: naar het volgende lege stukje
 */
function Sectie({
  sectie,
  nummer,
  opgeslagen,
  concept,
  uitProfiel,
  buitenHetProfiel = false,
  klaargezet,
  lidmaatschappen,
  bewaar,
  toonDelen = true,
  open,
  onOpen,
  onVerder,
}) {
  // Staat er nog niets, dan begint het vak met het concept uit je profiel. Niet
  // als grijze suggestie eronder maar als tekst waar je in kunt typen: wie hier
  // komt, hoeft alleen nog te bevestigen of bij te stellen.
  const bewaardeTekst = (opgeslagen && opgeslagen.tekst) || "";
  const [tekst, setTekst] = useState(bewaardeTekst || concept || "");
  const { bezig, melding, voerUit, wisMelding } = useActie();
  const [bewaardOp, setBewaardOp] = useState(false);
  const [toonProfiel, setToonProfiel] = useState(false);

  // Wat de dichtgeklapte regel toont: zie handleidingstand.js. Nog niet
  // bewaard en nog niet aangeraakt betekent dat je het concept ziet, en dan
  // valt er niets te bewaren.
  const { ingevuld, isConcept, nietBewaard, samenvatting } = sectiestand({
    tekst,
    bewaardeTekst,
    concept,
  });

  // Delen staat aan tenzij je het uitzet. Een handleiding die niemand kan
  // lezen helpt niemand -- dat is waar dit onderdeel voor bestaat. De keuze
  // blijft van jou: per stukje een vinkje, en intrekken kan altijd.
  //
  // Voor een stukje dat al bewaard is geldt wat erin staat. Alleen een stukje
  // dat nog nooit bewaard is, begint met alle teams aan: anders zou een
  // bewerking later stilletjes gaan delen wat iemand bewust had dichtgezet.
  const bewaardGedeeld = opgeslagen && Array.isArray(opgeslagen.gedeeldMet)
    ? opgeslagen.gedeeldMet
    : null;
  const alleTeams = (lidmaatschappen || []).map((l) => `${l.orgId}/${l.teamId}`);
  // Vóór het bewaren is dit een keuze op het scherm en nog niets in de opslag:
  // je ziet waar je antwoord heen gaat voordat het er heen gaat.
  const [gedeeldMet, setGedeeldMet] = useState(bewaardGedeeld || alleTeams);

  const opslaan = async (nieuweGedeeldMet) => {
    const gelukt = await voerUit(`"${sectie.titel}" bewaren`, () =>
      bewaar({
        sectieId: sectie.id,
        tekst,
        gedeeldMet: nieuweGedeeldMet || gedeeldMet,
      })
    );
    if (!gelukt) return;
    setBewaardOp(true);
    // Alleen doorspringen bij de knop zelf, niet als je een deelvinkje omzet:
    // dan zou het stukje onder je handen dichtklappen.
    if (!nieuweGedeeldMet && onVerder) onVerder();
  };

  const schrijf = (nieuweTekst) => {
    setTekst(nieuweTekst);
    setBewaardOp(false);
  };

  if (!open) {
    return (
      <div className={`tk-sectierij${ingevuld ? " klaar" : ""}`}>
        <button type="button" className="tk-sectieknop" onClick={onOpen} aria-expanded="false">
          <span className="tk-sectienr" aria-hidden="true">{nummer}</span>
          <span className="tk-sectietekst">
            <strong>{sectie.titel}</strong>
            {/* Staat er nog niets, dan waar dit stukje over gaat. Elf regels
                "Nog niet ingevuld" onder elkaar lezen als elf gaten, terwijl
                de uitleg zegt waar je aan toe bent; wat af is, is te zien aan
                het vinkje, en hoeveel er nog open staat aan de teller. */}
            <small>{samenvatting || sectie.uitleg}</small>
          </span>
          {nietBewaard
            ? <span className="tk-sectieopen">Niet bewaard</span>
            : ingevuld && <span className="tk-sectievink" aria-hidden="true">✓</span>}
          <span className="tk-optie-pijl" aria-hidden="true">›</span>
        </button>
      </div>
    );
  }

  return (
    <div className={`tk-sectierij open${ingevuld ? " klaar" : ""}`}>
      <button type="button" className="tk-sectieknop" onClick={onOpen} aria-expanded="true">
        <span className="tk-sectienr" aria-hidden="true">{nummer}</span>
        <span className="tk-sectietekst">
          <strong>{sectie.titel}</strong>
          <small>{sectie.uitleg}</small>
        </span>
        <span className="tk-optie-pijl" aria-hidden="true">›</span>
      </button>
      <div className="tk-sectieuit">

      <Melding melding={melding} onSluiten={wisMelding} />

      {/* Tekst die iemand uit een teamsessie voor je heeft klaargezet. Hij
          staat bewust bóven het tekstvak en gaat er niet vanzelf in: het zijn
          jouw woorden, maar je moet ze kunnen nalezen en bijstellen voordat ze
          ergens staan. */}
      {klaargezet && (
        <div className="tk-melding" style={{ marginBottom: 12 }}>
          <p className="tk-fijn" style={{ marginTop: 0 }}>
            {klaargezet.vanNaam ? `${klaargezet.vanNaam} heeft` : "Iemand uit je team heeft"} dit
            voor je klaargezet uit een teamsessie. Er staat nog niets: het komt pas in je
            handleiding als jij het bewaart.
          </p>
          <p style={{ margin: "0 0 10px" }}>{klaargezet.tekst}</p>
          <div className="tk-knoppen">
            <button
              type="button"
              className="tk-knop tk-knop-rand tk-knop-klein"
              onClick={() => schrijf(klaargezet.tekst)}
            >
              In het tekstvak zetten
            </button>
            {tekst && tekst !== klaargezet.tekst && (
              <button
                type="button"
                className="tk-knop tk-knop-rand tk-knop-klein"
                onClick={() => schrijf(`${tekst.trim()} ${klaargezet.tekst}`)}
              >
                Eronder plakken
              </button>
            )}
          </div>
        </div>
      )}

      <Inspreektip leeg={!tekst} />

      <textarea
        className="tk-tekstvak"
        value={tekst}
        onChange={(e) => schrijf(e.target.value)}
        placeholder={sectie.voorbeeld}
        aria-label={sectie.titel}
      />

      {isConcept && (
        <p className="tk-fijn" style={{ margin: "8px 0 0" }}>
          Dit is een concept op basis van je profiel. Het staat pas in je handleiding als je het
          bewaart. Pas het aan in je eigen woorden, of maak het leeg.
        </p>
      )}

      <div className="tk-knoppen" style={{ marginTop: 12 }}>
        <button type="button" className="tk-knop tk-knop-klein" onClick={() => opslaan()} disabled={bezig}>
          {bewaardOp ? "Bewaard" : isConcept ? "Zo bewaren en verder" : "Bewaren en verder"}
        </button>
        {/* Overslaan mag: dat staat in de introtekst en dan hoort het ook een
            knop te zijn. Hij sluit dit stukje en opent het volgende lege.

            Alleen bij een leeg vak. Staat er tekst, dan is overslaan geen
            overslaan maar weglopen zonder bewaren, en dat hoort geen knop te
            zijn. Dichtklappen kan dan nog steeds, via de kop. */}
        {!tekst.trim() && (
          <button type="button" className="tk-knop tk-knop-rand tk-knop-klein" onClick={onVerder}>
            Overslaan
          </button>
        )}
      </div>

      {/* Leegmaken en het concept terugzetten zijn uitwegen, geen stappen:
          tekstknoppen onder de rij, niet ernaast. Drie omrande knoppen naast
          elkaar lieten niet zien welke de gewone weg was. */}
      {(tekst || (concept && tekst !== concept)) && (
        <p className="tk-fijn" style={{ margin: "10px 0 0" }}>
          {tekst && (
            <button type="button" className="tk-tekstknop" onClick={() => schrijf("")}>
              Leegmaken
            </button>
          )}
          {tekst && concept && tekst !== concept && " · "}
          {concept && tekst !== concept && (
            <button type="button" className="tk-tekstknop" onClick={() => schrijf(concept)}>
              Concept terugzetten
            </button>
          )}
        </p>
      )}

      {buitenHetProfiel && (
        <p className="tk-fijn" style={{ marginTop: 12, marginBottom: 0 }}>
          Hier zegt je Insights-profiel niets over. Dit stukje is helemaal van jou.
        </p>
      )}

      {uitProfiel && uitProfiel.length > 0 && (
        <div style={{ marginTop: 12 }}>
          <button
            type="button"
            onClick={() => setToonProfiel(!toonProfiel)}
            className="tk-tekstknop"
          >
            {toonProfiel ? "Verberg" : "Bekijk"} wat je Insights-profiel hierover zegt ({uitProfiel.length})
          </button>
          {toonProfiel && (
            <div className="tk-melding" style={{ marginTop: 10 }}>
              <p className="tk-fijn" style={{ marginTop: 0 }}>
                {sectie.profielUitleg ||
                  "Letterlijk uit je profiel, in de derde persoon. Neem eruit over wat je herkent en maak er je eigen zin van."}
              </p>
              {uitProfiel.map((punt, i) => (
                <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 8 }}>
                  <button
                    type="button"
                    className="tk-knop tk-knop-rand tk-knop-klein"
                    style={{ flex: "0 0 auto", padding: "3px 10px", fontSize: "var(--tk-t-fijn)" }}
                    onClick={() => schrijf(tekst ? `${tekst.trim()} ${punt}` : punt)}
                  >
                    Neem over
                  </button>
                  <span style={{ lineHeight: 1.55 }}>{punt}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tekst && toonDelen && (
        <div style={{ marginTop: 12 }}>
          {lidmaatschappen.map((l) => {
            const s = `${l.orgId}/${l.teamId}`;
            const aan = gedeeldMet.includes(s);
            return (
              <label className="tk-schakelaar" key={s} style={{ marginRight: 16 }}>
                <input
                  type="checkbox"
                  checked={aan}
                  onChange={() => {
                    const nieuw = aan ? gedeeldMet.filter((x) => x !== s) : [...gedeeldMet, s];
                    setGedeeldMet(nieuw);
                    // Staat het stukje al in de opslag, dan geldt een vinkje
                    // meteen. Staat het er nog niet, dan gaat de keuze mee met
                    // "Bewaren en verder" -- en kun je hem dus nog omzetten
                    // voordat er iets gedeeld wordt.
                    if (bewaardGedeeld) opslaan(nieuw);
                  }}
                />
                Delen met {l.teamNaam || "team"}
              </label>
            );
          })}
          {!bewaardGedeeld && gedeeldMet.length > 0 && <p className="tk-fijn" style={{ margin: "6px 0 0" }}>
            Dit stukje komt bij je team te staan zodra je het bewaart. Zet het vinkje uit als je
            het voor jezelf wilt houden.
          </p>}
        </div>
      )}
      </div>
    </div>
  );
}

export default function MijnHandleiding() {
  const {
    handleiding, kenmerken, lidmaatschappen, begeleideTeams, bewaarSectie, profiel,
    tekstvoorstellen, wijsTekstvoorstelAf, actiefTeam,
  } = useApp();
  const { bezig: bezigVoorstel, melding: voorstelMelding, voerUit: voerVoorstelUit, wisMelding: wisVoorstelMelding } =
    useActie();

  // Er kan uit meer dan één team tekst voor je klaarstaan. We tonen die van het
  // team waar je nu in werkt; anders zou je bij twee klanten twee versies van
  // dezelfde sectie naast elkaar zien zonder te weten welke waarbij hoort.
  const klaargezet = (tekstvoorstellen || []).find(
    (v) => actiefTeam && v.orgId === actiefTeam.orgId && v.teamId === actiefTeam.teamId
  );
  const klaargezetteSecties = (klaargezet && klaargezet.secties) || {};

  // Een team dat je begeleidt hoort niet bij de teams waarmee je iets deelt:
  // je doet er zelf niet aan mee.
  const deelbareTeams = (lidmaatschappen || []).filter(
    (l) => !(begeleideTeams || []).includes(`${l.orgId}/${l.teamId}`)
  );
  // Hoogstens drie regels per stukje. Bij "hoe je mij het beste bereikt" stonden
  // er acht en bij het stukje ernaast geen enkele; dat leest als willekeur en
  // maakt het stukje dat er wél een rij heeft meteen te zwaar.
  const alleProfielteksten = (profiel && profiel.insightsTeksten) || {};
  const uitProfiel = Object.fromEntries(
    Object.entries(alleProfielteksten).map(([id, regels]) => [
      id,
      Array.isArray(regels) ? regels.slice(0, 3) : regels,
    ])
  );

  const waarden = useMemo(() => bepaalWaarden(kenmerken), [kenmerken]);
  const heeftProfiel = Boolean(profiel && profiel.insights);

  // Hoeveel stukjes er staan, en welk stukje open is. Er is er één tegelijk
  // open: elf tekstvakken tegelijk waren twaalf schermen scrollen zonder dat
  // je wist hoeveel er nog kwam.
  const gevuld = SECTIES.filter((x) => (handleiding[x.id] || {}).tekst).length;
  const percentage = Math.round((gevuld / SECTIES.length) * 100);
  const eersteLege = SECTIES.find((x) => !(handleiding[x.id] || {}).tekst);
  const [openId, setOpenId] = useState(() => (eersteLege ? eersteLege.id : ""));

  // Na bewaren naar het volgende stukje dat nog leeg is; is alles vol, dan
  // sluit het laatste gewoon. Zoeken begint ná het huidige stukje, zodat je
  // niet terugspringt naar iets dat je bewust hebt overgeslagen.
  const naarVolgende = (vanafId) => {
    const vanaf = SECTIES.findIndex((x) => x.id === vanafId);
    const verderop = SECTIES.slice(vanaf + 1).find((x) => !(handleiding[x.id] || {}).tekst);
    setOpenId(verderop ? verderop.id : "");
  };

  // Deelt alles met dezelfde teams, dan staat dat één keer boven de lijst.
  // Zie gedeeldeNoemer in zichtbaarheid.js; hier gaat het om de teamnamen uit
  // gedeeldMet en niet om de twaalf punten, maar het is dezelfde regel: wat
  // overal hetzelfde zegt, hoort één keer te staan.
  const noemer = useMemo(() => {
    const labels = SECTIES.map((x) => {
      const h = handleiding[x.id];
      if (!h || !h.tekst) return null;
      return zichtbaarheidVan(h, deelbareTeams);
    });
    return gedeeldeNoemer(labels);
  }, [handleiding, deelbareTeams]);
  const noemerVan = useMemo(() => {
    const uit = {};
    SECTIES.forEach((x, i) => {
      uit[x.id] = noemer.afwijkend[i] !== false;
    });
    return uit;
  }, [noemer]);

  return (
    <div className="tk-inhoud">
      <h1 className="tk-kop">Mijn handleiding</h1>
      <p className="tk-onderkop">
        Een korte gebruiksaanwijzing bij jezelf. Je bepaalt zelf wat je opschrijft, wat je weglaat
        en wat je deelt. Alles overslaan mag ook; de app werkt gewoon zonder.
      </p>

      {klaargezet && (
        <div className="tk-kaart tk-kaart-klaar">
          <h2 style={{ marginTop: 0 }}>Er staat tekst voor je klaar</h2>
          <p>
            {klaargezet.vanNaam || "Iemand uit je team"} heeft bij{" "}
            {Object.keys(klaargezetteSecties).length}{" "}
            {Object.keys(klaargezetteSecties).length === 1 ? "stukje" : "stukjes"} neergezet wat jij
            zelf in een teamsessie hebt opgeschreven. Het staat hieronder bij het stukje waar het
            hoort. Lees het na, pas aan wat niet meer klopt, en bewaar wat je wilt houden.
          </p>
          <p className="tk-fijn">
            Er staat nog niets in je handleiding. Dat gebeurt pas als jij op Bewaren klikt.
          </p>
          <Melding melding={voorstelMelding} onSluiten={wisVoorstelMelding} />
          <button
            type="button"
            className="tk-knop tk-knop-rand tk-knop-klein"
            disabled={bezigVoorstel}
            onClick={() =>
              voerVoorstelUit(
                "de klaargezette tekst weghalen",
                () => wijsTekstvoorstelAf(klaargezet),
                "Weggehaald. Wat je zelf hebt bewaard, blijft gewoon staan."
              )
            }
          >
            Ik ben ze langsgelopen, weghalen
          </button>
        </div>
      )}

      {/* Waar je bent, in beeld terwijl je scrolt. Elf stukjes achter elkaar
          zonder teller is werk zonder horizon; het lijstje eronder zegt er
          bovendien bij wélke nog open staan. */}
      <div className="tk-voortbalk">
        <div className="tk-voortbalk-rij">
          <span className="tk-voortbalk-kop">Je handleiding</span>
          <span className="tk-voortbalk-tel">
            {gevuld} van de {SECTIES.length} ingevuld
          </span>
        </div>
        <div
          className="tk-voortbalk-baan"
          role="progressbar"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Hoeveel stukjes van je handleiding ingevuld zijn"
        >
          <span style={{ width: `${percentage}%` }} />
        </div>
      </div>

      {noemer.meeste && noemer.meeste.gedeeld && (
        <p className="tk-deelnoemer">
          Je deelt{" "}
          <strong>
            {noemer.aantalMeeste === gevuld ? "alles wat hier staat" : `${noemer.aantalMeeste} stukjes`}{" "}
            {noemer.meeste.label.replace(/^Gedeeld met /, "met ")}
          </strong>
          . Wil je bij één stukje iets anders, tik het dan open.
        </p>
      )}

      {SECTIES.map((s, i) => (
        <Sectie
          key={s.id}
          sectie={s}
          nummer={i + 1}
          opgeslagen={handleiding[s.id]}
          concept={conceptVoorSectie(s.id, waarden)}
          uitProfiel={uitProfiel[s.id]}
          buitenHetProfiel={heeftProfiel && !SECTIES_UIT_PROFIEL.includes(s.id)}
          klaargezet={
            klaargezetteSecties[s.id]
              ? { tekst: klaargezetteSecties[s.id], vanNaam: klaargezet.vanNaam }
              : null
          }
          lidmaatschappen={deelbareTeams}
          bewaar={bewaarSectie}
          toonDelen={noemerVan[s.id] !== false}
          open={openId === s.id}
          onOpen={() => setOpenId(openId === s.id ? "" : s.id)}
          onVerder={() => naarVolgende(s.id)}
        />
      ))}

      <VolgendeStap klaarTerug />

      <p className="tk-fijn tk-voetnoot">
        Wat je hier deelt, komt woordelijk bij je teamgenoten terecht. Schrijf dus op wat je ook
        hardop zou zeggen.
      </p>
    </div>
  );
}
