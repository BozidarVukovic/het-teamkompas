// De regels die van twee profielen en een situatie een advies maken.
//
// Volledig deterministisch: dezelfde invoer geeft altijd hetzelfde advies. Er
// komt geen taalmodel aan te pas. De uitkomst is opgebouwd uit de teksten in
// adviesblokken.js.
//
// Volgorde van gewicht:
//   1. wat de gebruiker expliciet heeft bevestigd
//   2. zelf ingevuld
//   3. het Insights Discovery-profiel
//   4. algemene samenwerkingslogica
//
// Spreken bronnen elkaar tegen, dan wint de meest expliciete en, bij gelijk
// gewicht, de meest recent bevestigde.
//
// De hand-in-handleiding stond hier lang als tweede in de rij. Dat klopte niet:
// er is geen weg waarlangs geschreven tekst een kenmerkwaarde wordt, en die
// bron werd in de hele app nergens weggeschreven. Iemand kon tien secties over
// zichzelf schrijven zonder dat er één letter aan het advies veranderde,
// terwijl er wel stond dat het het advies persoonlijker maakt.
//
// Wat de handleiding nu wél doet: waar een adviespunt over hetzelfde onderwerp
// gaat als een sectie die iemand deelde, komt die sectie er letterlijk bij te
// staan. Geen gewicht, geen afleiding, geen interpretatie — hun eigen woorden
// naast de regel die erover gaat. Dat is wat een handleiding kan zijn zonder
// dat een taalmodel hem hoeft te lezen.

import { BRON_GEWICHT, kenmerk, optieVan } from "../../../data/app/kenmerken.js";
import { situatie } from "../../../data/app/situaties.js";
import { sectie } from "../../../data/app/handleiding.js";
import { BEHOEFTEN, CONTRASTEN, ADVIESKADER } from "../../../data/app/adviesblokken.js";
import { actieVoor } from "../../../data/app/acties.js";
import { waaromBij } from "../../../data/app/waarom.js";

// Drie punten die helpen, hooguit twee dingen om op te letten. Meer dan dat
// onthoudt niemand vlak voor een gesprek.
export const MAX_BLOKKEN = 3;
export const MAX_LETOP = 2;

// Twee citaten is genoeg. Meer en het advies wordt een bloemlezing in plaats
// van iets waar je vlak voor een gesprek nog even naar kijkt.
export const MAX_EIGEN_WOORDEN = 2;

/**
 * Wat deze collega zelf schreef over de onderwerpen waar het advies over gaat.
 *
 * `handleiding` is wat diegene met dit team deelde: [{ sectieId, titel, tekst }].
 * Een sectie hoort bij een adviespunt wanneer het kenmerk van dat punt in die
 * sectie thuishoort — dat staat vast in handleiding.js en wordt hier niet
 * afgeleid of geraden.
 */
export function eigenWoordenBij(kenmerkIds = [], handleiding = []) {
  const gedeeld = (handleiding || []).filter((s) => s && s.sectieId && s.tekst);
  const uit = [];
  const gezien = new Set();

  kenmerkIds.forEach((kenmerkId) => {
    gedeeld.forEach((s) => {
      if (gezien.has(s.sectieId)) return;
      const hoort = (sectie(s.sectieId) || {}).kenmerken || [];
      if (!hoort.includes(kenmerkId)) return;
      gezien.add(s.sectieId);
      uit.push({
        sectieId: s.sectieId,
        titel: s.titel || (sectie(s.sectieId) || {}).titel || s.sectieId,
        tekst: s.tekst,
      });
    });
  });

  return uit.slice(0, MAX_EIGEN_WOORDEN);
}

/**
 * Zet de naam van de ander in de tekst. De blokken zijn geschreven met
 * "je collega"; is de naam bekend, dan leest het advies persoonlijker.
 */
export function metNaam(tekst, naam) {
  if (!tekst) return tekst;
  if (!naam || naam === "je collega") return tekst;
  return tekst.replace(/Je collega/g, naam).replace(/je collega/g, naam);
}

/**
 * Kiest per kenmerk de waarde die het zwaarst weegt.
 *
 * `kenmerken` is een lijst van { kenmerkId, waarde, bron, bevestigd, laatstBevestigdOp }.
 * Geeft terug: { kenmerkId: { waarde, bron, gewicht, laatstBevestigdOp } }
 */
export function bepaalWaarden(kenmerken = []) {
  const uit = {};
  kenmerken.forEach((k) => {
    if (!k || !k.kenmerkId || !k.waarde) return;
    if (!optieVan(k.kenmerkId, k.waarde)) return;

    // Een kenmerk dat de gebruiker met "nee" heeft weggestreept, telt niet mee.
    if (k.bevestigd === "nee") return;

    let gewicht = BRON_GEWICHT[k.bron] || 1;
    // Een bevestiging weegt zwaarder dan de bron waar de waarde vandaan kwam.
    if (k.bevestigd === "sterk") gewicht = Math.max(gewicht, BRON_GEWICHT.user_confirmation);
    if (k.bevestigd === "soms") gewicht = Math.max(gewicht, BRON_GEWICHT.manual);

    const huidig = uit[k.kenmerkId];
    const nieuwerDan = (a, b) => String(a || "") > String(b || "");

    if (
      !huidig ||
      gewicht > huidig.gewicht ||
      (gewicht === huidig.gewicht && nieuwerDan(k.laatstBevestigdOp, huidig.laatstBevestigdOp))
    ) {
      uit[k.kenmerkId] = {
        waarde: k.waarde,
        bron: k.bron,
        gewicht,
        bevestigd: k.bevestigd || null,
        laatstBevestigdOp: k.laatstBevestigdOp || null,
      };
    }
  });
  return uit;
}

/**
 * Heeft de collega dit kenmerk zelf gedeeld of bevestigd?
 *
 * Een waarde uit een Insights-profiel dat een beheerder heeft toegevoegd, is
 * een aanwijzing. Heeft de collega hem daarna zelf bevestigd, dan is het een
 * uitspraak. Dat verschil bepaalt of het advies "gaf aan" mag zeggen.
 */
export function isZelfGedeeld(waarde) {
  if (!waarde) return false;
  if (waarde.bevestigd === "sterk") return true;
  return waarde.bron === "user_confirmation";
}

/**
 * Stelt de kandidaat-adviesblokken samen.
 *
 * Een contrast weegt zwaarder dan een behoefte: waar twee mensen van elkaar
 * verschillen, valt meer te winnen dan bij een losse voorkeur.
 */
export function verzamelBlokken(mijn, hun, situatieId) {
  const s = situatie(situatieId);
  const volgorde = s ? s.kenmerken : [];
  const blokken = [];

  const positie = (kenmerkId) => {
    const i = volgorde.indexOf(kenmerkId);
    return i === -1 ? volgorde.length + 5 : i;
  };

  Object.keys(hun).forEach((kenmerkId) => {
    const hunWaarde = hun[kenmerkId].waarde;
    const mijnWaarde = mijn[kenmerkId] ? mijn[kenmerkId].waarde : null;

    const contrast =
      mijnWaarde &&
      CONTRASTEN[kenmerkId] &&
      CONTRASTEN[kenmerkId][mijnWaarde] &&
      CONTRASTEN[kenmerkId][mijnWaarde][hunWaarde];

    if (contrast) {
      blokken.push({
        soort: "contrast",
        kenmerkId,
        mijnWaarde,
        hunWaarde,
        positie: positie(kenmerkId),
        gewicht: hun[kenmerkId].gewicht + (mijn[kenmerkId] ? mijn[kenmerkId].gewicht : 0),
        zelfGedeeld: isZelfGedeeld(hun[kenmerkId]),
        ...contrast,
      });
      return;
    }

    const behoefte = BEHOEFTEN[kenmerkId] && BEHOEFTEN[kenmerkId][hunWaarde];
    if (behoefte) {
      blokken.push({
        soort: "behoefte",
        kenmerkId,
        hunWaarde,
        positie: positie(kenmerkId),
        gewicht: hun[kenmerkId].gewicht,
        zelfGedeeld: isZelfGedeeld(hun[kenmerkId]),
        ...behoefte,
      });
    }
  });

  // Eerst wat bij de situatie hoort, dan contrasten boven behoeften, dan de
  // zwaarst onderbouwde informatie. Het kenmerk-id breekt gelijke gevallen,
  // zodat de uitkomst voorspelbaar blijft.
  blokken.sort((a, b) =>
    a.positie - b.positie ||
    (a.soort === b.soort ? 0 : a.soort === "contrast" ? -1 : 1) ||
    b.gewicht - a.gewicht ||
    a.kenmerkId.localeCompare(b.kenmerkId));

  return blokken;
}

/**
 * De slotzin die bij dit advies hoort.
 *
 * Alles zelf gedeeld, alles afgeleid, of allebei -- drie situaties, drie
 * zinnen. Zonder blokken valt er niets over bronnen te zeggen; dan blijft de
 * algemene zin staan.
 */
export function transparantieVoor(blokken = []) {
  if (blokken.length === 0) return ADVIESKADER.transparantie;
  const afgeleid = blokken.filter((b) => !b.zelfGedeeld).length;
  if (afgeleid === 0) return ADVIESKADER.transparantie;
  if (afgeleid === blokken.length) return ADVIESKADER.transparantieAfgeleid;
  return ADVIESKADER.transparantieGemengd;
}

/**
 * Stelt het volledige advies samen.
 *
 * `mijnKenmerken` en `hunKenmerken` zijn lijsten zoals ze uit de opslag komen.
 * Van de ander gebruiken we uitsluitend wat met dit team is gedeeld — dat
 * filteren gebeurt in de laag erboven, niet hier.
 */
export function steltAdviesSamen({
  mijnKenmerken = [],
  hunKenmerken = [],
  hunHandleiding = [],
  situatieId,
  naamAnder = "je collega",
}) {
  const s = situatie(situatieId);
  const mijn = bepaalWaarden(mijnKenmerken);
  const hun = bepaalWaarden(hunKenmerken);

  const alleBlokken = verzamelBlokken(mijn, hun, situatieId);
  const gekozen = alleBlokken.slice(0, MAX_BLOKKEN);

  // Wat deze collega zelf schreef over precies deze onderwerpen. Letterlijk,
  // want het zijn hun woorden en die vat je niet samen.
  //
  // Zijn er geen blokken, dan vallen we terug op de kenmerken die de situatie
  // zelf noemt. Anders levert een collega die wél een handleiding deelde maar
  // geen profielpunten een leeg advies op, terwijl precies het stukje dat
  // ertoe doet er gewoon staat.
  const woordKenmerken = gekozen.length > 0
    ? gekozen.map((b) => b.kenmerkId)
    : (s && s.kenmerken) || [];
  const eigenWoorden = eigenWoordenBij(woordKenmerken, hunHandleiding);

  const opmerkingen = [];
  if (Object.keys(hun).length === 0) {
    opmerkingen.push(eigenWoorden.length > 0 ? ADVIESKADER.alleenEigenWoorden : ADVIESKADER.nietsGedeeld);
  } else if (Object.keys(hun).length < 3) {
    opmerkingen.push(ADVIESKADER.weinigInformatie);
  }
  if (Object.keys(mijn).length === 0) opmerkingen.push(ADVIESKADER.geenEigenProfiel);

  // De afsluiter wisselt per situatie, maar blijft bij dezelfde situatie gelijk.
  const afsluiter = ADVIESKADER.afsluiters[
    (s ? s.id.length : 0) % ADVIESKADER.afsluiters.length
  ];

  // Komt de waarde uit een toegevoegd profiel, dan mag er niet "heeft
  // aangegeven" staan. Dertien duidingen hebben daarvoor een tweede
  // formulering; de rest beschrijft gedrag zonder zo'n claim.
  const blokken = gekozen.map((b) => ({
    soort: b.soort,
    kenmerk: kenmerk(b.kenmerkId) ? kenmerk(b.kenmerkId).label : b.kenmerkId,
    kenmerkId: b.kenmerkId,
    hunWaarde: b.hunWaarde,
    zelfGedeeld: b.zelfGedeeld !== false,
    // Waarom deze aanpak werkt, en welke theorie eronder ligt. Gaat mee met
    // het blok in plaats van dat het scherm het opzoekt: dan is het mee te
    // testen en hoeft de interface niets te weten van de inhoud.
    waarom: waaromBij(b.kenmerkId),
    duiding: metNaam(b.zelfGedeeld === false && b.duidingAfgeleid ? b.duidingAfgeleid : b.duiding, naamAnder),
    suggestie: metNaam(b.suggestie, naamAnder),
    voorbeeldzin: b.voorbeeldzin,
  }));

  /* --- Het gesprek in vijf stukken ------------------------------------- */

  // Een samenvatting van hooguit drie zinnen: waar deze situatie meestal op
  // vastloopt, waar het bij deze twee mensen over gaat, en of hun voorkeuren
  // daarin uit elkaar liggen. Bewust zonder de duidingen zelf — die staan
  // hieronder bij "waar je op kunt letten" en hoeven niet dubbel.
  const themas = blokken
    .map((b) => (b.kenmerk || "").toLowerCase())
    .filter(Boolean);
  const themaLijst =
    themas.length <= 1
      ? themas[0]
      : `${themas.slice(0, -1).join(", ")} en ${themas[themas.length - 1]}`;

  const samenvatting = [];
  if (s) samenvatting.push(s.opening);
  if (themaLijst) {
    samenvatting.push(`Tussen jou en ${naamAnder} gaat het hier vooral over ${themaLijst}.`);
  }
  if (blokken.some((b) => b.soort === "contrast")) {
    samenvatting.push("Op die punten liggen jullie voorkeuren uit elkaar.");
  }

  // Wat waarschijnlijk helpt: de suggesties, hooguit drie.
  const helpt = blokken.map((b) => b.suggestie).filter(Boolean);

  // Waar je op kunt letten: alleen de contrasten, want daar zit de wrijving.
  const letOp = blokken
    .filter((b) => b.soort === "contrast")
    .slice(0, MAX_LETOP)
    .map((b) => b.duiding);

  // De vraag komt van de situatie; die is bedoeld om te openen zonder oordeel.
  const vraag = s ? s.vraag : null;

  // De actie sluit aan bij wat de ander nodig heeft, als we daar iets over
  // weten. Zo niet, dan die van de situatie — altijd bruikbaar.
  const eerste = blokken[0];
  const actie =
    (eerste && actieVoor(eerste.kenmerkId, eerste.hunWaarde)) || (s ? s.actie : null);

  return {
    soort: "persoon",
    situatie: s ? { id: s.id, label: s.label, opening: s.opening } : null,
    naamAnder,
    eigenWoorden,
    samenvatting,
    helpt,
    letOp,
    vraag,
    actie,
    blokken,
    opmerkingen,
    afsluiter,
    // De slotzin hoort bij wat er daadwerkelijk is gebruikt. Stond er altijd
    // "zelf gedeeld of bevestigd", ook onder een advies dat volledig uit een
    // toegevoegd profiel kwam -- en dan sprak het scherm zichzelf tegen.
    // Drie stukken apart, want het scherm toont ze als eerste en de rest
    // eronder. Ze komen uit dezelfde blokken als voorheen; er is geen tekst
    // bij gekomen.
    kernboodschap: samenvatting[0] || null,
    openingszin: (blokken[0] && blokken[0].voorbeeldzin) || null,
    aandachtspunt: letOp[0] || null,
    transparantie: transparantieVoor(blokken),
    bronnen: {
      zelfGedeeld: blokken.filter((b) => b.zelfGedeeld).length,
      afgeleid: blokken.filter((b) => !b.zelfGedeeld).length,
    },
    aantalBeschikbaar: alleBlokken.length,
    gebruikteKenmerken: gekozen.map((b) => b.kenmerkId),
  };
}
