/* ════════════════════════════════════════════════════ na de teamdag

   De eenheid van bewerken was het onderdeel; de eenheid van het werk is de
   teamdag. Eén dag levert een terugblik op, een stel afspraken met trekkers en
   een halte op de tijdlijn -- en die moesten met de hand over drie onderdelen
   worden uitgesmeerd, waarna niemand meer bewaakte of ze onderling klopten.
   Dat kostte na de tweede teamdag bij Evides een ochtend, en de zes verouderde
   plekken die daarbij boven water kwamen stonden er al weken.

   Dit bestand zet die ene invulling om in de wijziging die de onderdelen
   bijwerkt. Wat het bewust níet doet: een nieuw contentmodel introduceren. De
   teksten blijven de waarheid, met de markeringen die er al staan. Het model
   komt pas als er meer dan één klant is om het aan te toetsen -- nu zou het op
   een steekproef van één worden ontworpen.

   Twee dingen volgen daaruit:

   1. De vorm wordt gegenereerd, niet getypt. Een kaart onder [afspraken] is
      een genummerd lijstitem met een ingesprongen samenvatting; een terugblik
      is een bovenkopje "datum · soort" met een ### eronder. Die vormen zijn
      niet vrij: leesAfspraken en deelTekst lezen ze op precies deze manier, en
      een alinea die één spatie mist wordt stilletjes iets anders. Daarom staan
      ze hier in code en niet in een werkinstructie.

   2. De plekken worden gevonden, niet vastgelegd. Welk onderdeel de afspraken
      draagt leidt de app af uit [afspraken], de tijdlijn uit [tijdlijn], en de
      terugblikken uit een bovenkopje dat met een datum begint. Vastgelegde
      id's als "workshops" en "overzicht" zouden bij de volgende klant al
      verkeerd zijn. */

import {
  heeftAfsprakenplek, heeftTijdlijnplek, leesAfspraken, leesTijdlijn,
  splitsInSecties, telwoordVan, TELWOORD,
} from "./teamomgeving.js";

const TELWOORDEN = Object.keys(TELWOORD).join("|");

// Een bovenkopje dat met een datum begint: "8 oktober 2026 · terugblik". Dit is
// wat een onderdeel tot het teamdagenonderdeel maakt.
const DATUMKOPJE = /^\d{1,2}\s+\p{L}+\s+\d{4}\s*·/u;

// Wat deelTekst van een bovenkopje eist: kort, zonder eindpunt, hoogstens zes
// woorden. Eén scheidingsteken, want bij twee leest alsRij het als tabelrij.
const MAX_KOPJE = 46;
const MAX_WOORDEN = 6;

// Een alinea die hiermee begint, beëindigt de genummerde lijst (NA_DE_LIJST).
// In een kaart is dat geen opmaakkeuze maar een breuk: alles eronder valt weg.
const BREEKT_LIJST = /^\s{0,3}(#{1,6}\s|[-*+]\s|>\s|---|___|\*{3}|\|)/;

export const SOORTEN = ["terugblik", "afstemming", "werksessie"];

export const legeAfspraak = () => ({ titel: "", samenvatting: "", trekker: "", toelichting: "" });
export const legeHalte = () => ({ wanneer: "", wat: "", stand: "" });

export const legeInvoer = () => ({
  datum: "",
  soort: "terugblik",
  titel: "",
  terugblik: "",
  afspraken: [],
  haltes: [],
});

/**
 * Waar de opbrengst van een teamdag terechtkomt.
 *
 * Elk van de drie mag ontbreken. Een omgeving zonder [afspraken] krijgt geen
 * afspraakvelden te zien, in plaats van een formulier dat bij opslaan weigert.
 *
 * @returns {{terugblik: object|null, afspraken: object|null, tijdlijn: object|null}}
 */
export function vindPlekken(inhoud) {
  const onderdelen = (inhoud && Array.isArray(inhoud.onderdelen) ? inhoud.onderdelen : [])
    .filter((deel) => deel && typeof deel.id === "string");
  const tekstVan = (deel) => String(deel.tekst || "");
  return {
    terugblik: onderdelen.find((deel) => splitsInSecties(tekstVan(deel))
      .secties.some((sectie) => DATUMKOPJE.test(sectie.bovenkopje || ""))) || null,
    afspraken: onderdelen.find((deel) => heeftAfsprakenplek(tekstVan(deel))) || null,
    tijdlijn: onderdelen.find((deel) => heeftTijdlijnplek(tekstVan(deel)) || leesTijdlijn(deel).length) || null,
  };
}

/** Het bovenkopje van een terugblik: "21 oktober 2026 · afstemming". */
export function maakBovenkopje(datum, soort) {
  const schoon = (waarde) => String(waarde || "").replace(/\s+/g, " ").trim();
  const d = schoon(datum);
  const s = schoon(soort).toLowerCase();
  return d && s ? `${d} · ${s}` : d || s;
}

const alinea = (tekst) => String(tekst || "")
  .replace(/\r\n?/g, "\n")
  .split(/\n{2,}/)
  .map((blok) => blok.trim())
  .filter(Boolean);

/**
 * Nalopen of deze invulling een geldige tekst oplevert.
 *
 * Alles wat hier wordt tegengehouden, zou anders stil misgaan: een kaart zonder
 * samenvatting komt leeg op het scherm, een bovenkopje van acht woorden wordt
 * een gewone alinea, en een regel die met ### begint kapt de lijst eronder af.
 *
 * @returns {string[]} leeg als de invulling klopt
 */
export function valideerInvoer(invoer, plekken = {}) {
  const wens = invoer && typeof invoer === "object" ? invoer : {};
  const fouten = [];
  const alinea1 = alinea(wens.terugblik);

  if (plekken.terugblik || wens.datum || wens.titel || alinea1.length) {
    if (!String(wens.datum || "").trim()) fouten.push("Vul de datum van de teamdag in.");
    if (!String(wens.titel || "").trim()) fouten.push("Geef de dag een titel; die wordt de kop van de terugblik.");
    if (!alinea1.length) fouten.push("Schrijf minstens één alinea terugblik.");

    const kopje = maakBovenkopje(wens.datum, wens.soort);
    if (kopje.length > MAX_KOPJE) {
      fouten.push(`“${kopje}” is ${kopje.length} tekens; boven ${MAX_KOPJE} leest het scherm het als gewone tekst.`);
    }
    if (kopje.split(/\s+/).filter(Boolean).length > MAX_WOORDEN) {
      fouten.push(`“${kopje}” is te lang voor een bovenkopje; houd het op hoogstens ${MAX_WOORDEN} woorden.`);
    }
    if ((kopje.match(/·/g) || []).length > 1) {
      fouten.push("Gebruik één · in de datumregel; bij twee wordt het een tabelrij.");
    }
    if (/[.!?:;,]$/.test(kopje)) fouten.push("De datumregel hoort niet op een punt of komma te eindigen.");
    if (BREEKT_LIJST.test(String(wens.titel || ""))) fouten.push("Begin de titel niet met #, - of >.");
    for (const blok of alinea1) {
      if (/^\s{0,3}#{1,6}\s/.test(blok)) fouten.push("Gebruik geen ### in de terugblik; de kop komt uit het titelveld.");
    }
  }

  const afspraken = Array.isArray(wens.afspraken) ? wens.afspraken : [];
  afspraken.forEach((afspraak, i) => {
    const nummer = i + 1;
    const titel = String((afspraak && afspraak.titel) || "").trim();
    const zin = String((afspraak && afspraak.samenvatting) || "").trim();
    if (!titel && !zin) return;
    if (!titel) fouten.push(`Afspraak ${nummer} heeft geen titel.`);
    if (!zin) fouten.push(`Afspraak ${nummer} heeft geen samenvatting en komt leeg op het scherm.`);
    if (titel.includes("\n")) fouten.push(`De titel van afspraak ${nummer} moet op één regel passen.`);
    for (const [waarde, wat] of [[titel, "titel"], [zin, "samenvatting"], [String((afspraak && afspraak.trekker) || ""), "trekker"]]) {
      if (BREEKT_LIJST.test(waarde)) fouten.push(`De ${wat} van afspraak ${nummer} mag niet met #, - of > beginnen.`);
    }
    for (const blok of alinea((afspraak && afspraak.toelichting) || "")) {
      if (BREEKT_LIJST.test(blok)) fouten.push(`De toelichting van afspraak ${nummer} mag niet met #, - of > beginnen; dat kapt de lijst af.`);
    }
    if (/^\s*(trekker|actieteam|eigenaar|aanspreekpunt)\s*:/i.test(zin)) {
      fouten.push(`De samenvatting van afspraak ${nummer} ziet eruit als een trekkerregel; zet de naam in het trekkerveld.`);
    }
  });

  if (afspraken.some((a) => String((a && a.titel) || "").trim()) && !plekken.afspraken) {
    fouten.push("Er is nergens een regel [afspraken], dus de kaarten kunnen niet worden geplaatst.");
  }

  const haltes = (Array.isArray(wens.haltes) ? wens.haltes : []).filter((h) => h && String(h.wanneer || "").trim());
  if (haltes.length > 12) fouten.push("Een tijdlijn heeft hoogstens twaalf haltes.");

  return fouten;
}

/** De alinea's van één afspraakkaart, in de vorm die leesAfspraken verwacht. */
function kaartBlokken(nummer, afspraak) {
  const blokken = [`${nummer}. ${String(afspraak.titel).trim()}`];
  blokken.push(`   ${String(afspraak.samenvatting).trim().replace(/\s+/g, " ")}`);
  const trekker = String(afspraak.trekker || "").trim();
  if (trekker) blokken.push(`   Trekker: ${trekker}`);
  for (const blok of alinea(afspraak.toelichting)) blokken.push(`   ${blok.replace(/\n\s*/g, " ")}`);
  return blokken;
}

/* De kaarten komen ná de laatste bestaande kaart en niet onderaan de tekst.
   Bij Evides staat onder de zes afspraken een ### met de toets bij nieuw werk;
   een zevende kaart daarachter wordt door de parser niet meer als lijst
   gelezen en verdwijnt van het scherm zonder dat er iets misgaat. */
function voegKaartenToe(tekst, afspraken) {
  const bron = String(tekst || "").replace(/\r\n?/g, "\n");
  const bruikbaar = afspraken.filter((a) => a && String(a.titel || "").trim() && String(a.samenvatting || "").trim());
  if (!bruikbaar.length) return { tekst: bron, aantal: leesAfspraken(bron).kaarten.length };

  const { kaarten, plek, eind } = leesAfspraken(bron);
  const blokken = bron.split(/\n{2,}/);
  const invoegen = eind >= 0 ? eind : plek + 1;
  const hoogste = kaarten.reduce((max, kaart) => Math.max(max, kaart.nummer || 0), 0);
  const nieuw = bruikbaar.flatMap((afspraak, i) => kaartBlokken(hoogste + i + 1, afspraak));

  return {
    tekst: [...blokken.slice(0, invoegen), ...nieuw, ...blokken.slice(invoegen)]
      .join("\n\n").replace(/\n{3,}/g, "\n\n").trimEnd(),
    aantal: kaarten.length + bruikbaar.length,
  };
}

/**
 * Het telwoord in een tekst gelijktrekken met het werkelijke aantal.
 *
 * Niet de hele zin herschrijven: "Zes afspraken uit de tweede teamdag van 8
 * oktober" is proza waar een generator niets te zoeken heeft. Alleen het woord,
 * en alleen als voorstel -- het voorbeeld laat het zien en een mens keurt het goed.
 *
 * @returns {{was: string, wordt: string, tekst: string}|null}
 */
export function telwoordVoorstel(tekst, aantal) {
  const bron = String(tekst || "");
  const woord = telwoordVan(aantal);
  if (!woord) return null;
  const treffer = new RegExp(`\\b(${TELWOORDEN})(\\s+afspraken\\b)`, "i").exec(bron);
  if (!treffer) return null;
  if (TELWOORD[treffer[1].toLowerCase()] === aantal) return null;
  const hoofdletter = /^[A-ZÀ-Þ]/.test(treffer[1]);
  const nieuw = hoofdletter ? woord.charAt(0).toUpperCase() + woord.slice(1) : woord;
  return {
    was: treffer[0],
    wordt: `${nieuw}${treffer[2]}`,
    tekst: bron.slice(0, treffer.index) + nieuw + treffer[2] + bron.slice(treffer.index + treffer[0].length),
  };
}

const gelijkeHaltes = (a, b) => a.length === b.length
  && a.every((halte, i) => halte.wanneer === b[i].wanneer && halte.wat === b[i].wat && halte.stand === b[i].stand);

/**
 * Eén invulling omzetten in één wijziging, met het voorbeeld erbij.
 *
 * Het voorbeeld is geen extra functie maar een bijproduct: de nieuwe teksten
 * bestaan al vóór het opslaan, dus ze kunnen net zo goed eerst worden getoond.
 * Dat is de goedkoopste helft van concept-en-voorbeeld uit fase 3.
 *
 * @returns {{wijziging: object, voorbeeld: Array, fouten: string[]}}
 */
export function maakWijziging(inhoud, invoer) {
  const plekken = vindPlekken(inhoud);
  const fouten = valideerInvoer(invoer, plekken);
  if (fouten.length) return { wijziging: null, voorbeeld: [], fouten };

  const wens = invoer && typeof invoer === "object" ? invoer : {};
  const onderdelen = [];
  const voorbeeld = [];
  const noem = (deel, wat, was, wordt) => voorbeeld.push({
    onderdeelId: deel.id, titel: deel.titel || deel.id, wat, was, wordt,
  });

  /* ── de terugblik ──────────────────────────────────────────── */
  const deelTerugblik = plekken.terugblik;
  if (deelTerugblik && String(wens.datum || "").trim()) {
    const was = String(deelTerugblik.tekst || "");
    const sectie = [maakBovenkopje(wens.datum, wens.soort), `### ${String(wens.titel).trim()}`, ...alinea(wens.terugblik)]
      .filter(Boolean).join("\n\n");
    const wordt = was.trim() ? `${was.trimEnd()}\n\n${sectie}` : sectie;
    onderdelen.push({ id: deelTerugblik.id, tekst: wordt });
    noem(deelTerugblik, "een terugblik erbij", was, wordt);
  }

  /* ── de afspraken, en het telwoord dat erbij hoort ─────────── */
  const deelAfspraken = plekken.afspraken;
  const nieuweAfspraken = (Array.isArray(wens.afspraken) ? wens.afspraken : [])
    .filter((a) => a && String(a.titel || "").trim());
  if (deelAfspraken && nieuweAfspraken.length) {
    const was = String(deelAfspraken.tekst || "");
    const { tekst, aantal } = voegKaartenToe(was, nieuweAfspraken);
    const voorstel = telwoordVoorstel(tekst, aantal);
    const wordt = voorstel ? voorstel.tekst : tekst;
    // Dezelfde tekst kan al in de lijst staan als ook de terugblik hier landt.
    const bestaand = onderdelen.find((o) => o.id === deelAfspraken.id);
    if (bestaand) bestaand.tekst = wordt;
    else onderdelen.push({ id: deelAfspraken.id, tekst: wordt });
    noem(deelAfspraken,
      `${nieuweAfspraken.length === 1 ? "één afspraak" : `${nieuweAfspraken.length} afspraken`} erbij`
        + (voorstel ? ` · “${voorstel.was}” wordt “${voorstel.wordt}”` : ""),
      was, wordt);
  }

  /* ── de tijdlijn ───────────────────────────────────────────── */
  const wijziging = {};
  const deelTijdlijn = plekken.tijdlijn;
  if (deelTijdlijn && Array.isArray(wens.haltes)) {
    const haltes = wens.haltes
      .map((halte) => ({
        wanneer: String((halte && halte.wanneer) || "").trim(),
        wat: String((halte && halte.wat) || "").trim(),
        stand: String((halte && halte.stand) || "").trim(),
      }))
      .filter((halte) => halte.wanneer);
    const huidig = leesTijdlijn(deelTijdlijn).map((h) => ({ wanneer: h.wanneer, wat: h.wat, stand: h.stand }));
    if (haltes.length && !gelijkeHaltes(haltes, huidig)) {
      wijziging.tijdlijn = { id: deelTijdlijn.id, haltes };
      noem(deelTijdlijn, "de tijdlijn bijgewerkt",
        huidig.map((h) => `${h.wanneer} · ${h.wat} · ${h.stand}`).join("\n"),
        haltes.map((h) => `${h.wanneer} · ${h.wat} · ${h.stand}`).join("\n"));
    }
  }

  if (onderdelen.length) wijziging.onderdelen = onderdelen;
  if (!onderdelen.length && !wijziging.tijdlijn) {
    return { wijziging: null, voorbeeld: [], fouten: ["Er is niets ingevuld om bij te werken."] };
  }
  return { wijziging, voorbeeld, fouten: [] };
}
