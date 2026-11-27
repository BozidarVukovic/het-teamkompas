import { maakSlak } from "./teamomgevingAdres.js";

// Alleen de generieke vorm staat in de app. Klantinhoud komt uit beveiligde opslag.
export const OMGEVING_VERSIE = 1;
export const DEEL_GROOTTE = 600000;
const sleutel = /^[a-z0-9][a-z0-9-]{0,79}$/;

export function valideerOmgeving(pakket) {
  if (!pakket || pakket.versie !== OMGEVING_VERSIE) throw new Error("Dit is geen geldig teamomgevingspakket.");
  const { inhoud, beheer, bestanden } = pakket;
  if (!inhoud || typeof inhoud.titel !== "string" || !inhoud.titel.trim() || inhoud.titel.length > 160) throw new Error("De titel ontbreekt of is te lang.");
  if (!Array.isArray(inhoud.onderdelen) || inhoud.onderdelen.length < 1 || inhoud.onderdelen.length > 12) throw new Error("De onderdelen ontbreken.");
  const ids = new Set();
  for (const deel of inhoud.onderdelen) {
    if (!sleutel.test(deel.id) || ["beheer", "documenten"].includes(deel.id) || ids.has(deel.id) || typeof deel.titel !== "string" || typeof deel.tekst !== "string" || deel.tekst.length > 60000) throw new Error("Een onderdeel is ongeldig of dubbel.");
    if (deel.verborgen !== undefined && typeof deel.verborgen !== "boolean") throw new Error("Een onderdeel is ongeldig of dubbel.");
    ids.add(deel.id);
  }
  // Alles verbergen kan niet. Dan opent een teamlid een omgeving die er is,
  // en staat er niets -- geen foutmelding, geen uitleg, alleen een leeg
  // scherm. Dat is erger dan de omgeving helemaal niet inrichten.
  if (!inhoud.onderdelen.some((deel) => !isVerborgen(deel))) throw new Error("Er moet ten minste een onderdeel zichtbaar blijven voor het team.");
  if (!beheer || typeof beheer.tekst !== "string" || beheer.tekst.length > 60000) throw new Error("De afzonderlijke beheerinhoud ontbreekt.");
  if (!Array.isArray(bestanden) || bestanden.length > 10) throw new Error("Te veel documenten.");
  const files = new Set();
  let totaal = 0;
  for (const bestand of bestanden) {
    if (!sleutel.test(bestand.id) || files.has(bestand.id) || typeof bestand.titel !== "string" || !/^[^/\\]{1,160}\.pdf$/i.test(bestand.naam) || !/^[a-f0-9]{64}$/.test(bestand.sha256) || typeof bestand.base64 !== "string" || !/^JVBERi0[A-Za-z0-9+/=\r\n]*$/.test(bestand.base64)) throw new Error("Een pdf is ongeldig of dubbel.");
    totaal += bestand.base64.length;
    files.add(bestand.id);
  }
  if (totaal > 7000000 || JSON.stringify(inhoud).length > 200000) throw new Error("Dit pakket is te groot.");
  return pakket;
}

// Genummerde opsommingen die als losse alinea's zijn geschreven.
//
// In de brontekst van een teamomgeving staat het volgnummer soms in een eigen
// alinea, met de actie en de stand van zaken daaronder:
//
//     1
//
//     Verwachtingen van de leidinggevende
//
//     Stand van zaken nog te bespreken
//
// Markdown maakt daar drie losse alinea's van. Het scherm toont dan drie regels
// met precies dezelfde opmaak, waarin het nummer los boven zijn eigen actie
// zweeft en niet te zien is wat de actie is en wat de stand van zaken.
//
// Hieronder wordt dat patroon herkend en omgezet naar de lijst die het al was.
// Er verandert niets aan de woorden: alleen de blokindeling. Herkent de functie
// het patroon niet, dan gaat de tekst ongewijzigd door -- een brontekst die al
// een echte genummerde lijst gebruikt, raakt dit dus niet aan.
const REGELEINDE = /<br\s*\/?>/gi;
const HTML_LABEL = /<\/?(?:a|abbr|b|big|br|cite|code|dd|div|dl|dt|em|h[1-6]|hr|i|li|ol|p|pre|q|s|small|span|strong|sub|sup|table|tbody|td|tfoot|th|thead|tr|u|ul)\b[^>]*>/gi;
const CODEHEK = /^\s{0,3}(```|~~~)/;
const LOS_NUMMER = /^\s{0,3}(\d{1,2})[.)]?\s*$/;
const BLOKGRENS = /^\s{0,3}(#{1,6}\s|[-*+]\s|\d{1,9}[.)]\s|>\s|---|___|\*\*\*|\|)/;

// De spaties die overblijven waar een label stond, worden er weer één. Wat aan
// het begin van een regel staat blijft staan: in markdown is inspringing geen
// witruimte maar betekenis -- het zegt dat een regel bij het lijstitem erboven
// hoort. Die weghalen brak elke actie los van zijn eigen stand van zaken.
function zonderHtml(regel) {
  return regel.replace(REGELEINDE, "  \n").replace(HTML_LABEL, " ").replace(/(\S)[ \t]{2,}(?!\n)/g, "$1 ");
}

export function normaliseerTekst(tekst) {
  if (typeof tekst !== "string" || !tekst.trim()) return "";
  let inCode = false;
  const schoon = tekst.replace(/\r\n?/g, "\n").split("\n").map((regel) => {
    if (CODEHEK.test(regel)) { inCode = !inCode; return regel; }
    return inCode ? regel : zonderHtml(regel);
  }).join("\n");
  const blokken = schoon.split(/\n{2,}/);
  const uit = [];
  for (let i = 0; i < blokken.length; i += 1) {
    const nummer = LOS_NUMMER.exec(blokken[i]);
    const inhoud = [];
    if (nummer) {
      let j = i + 1;
      while (j < blokken.length && blokken[j].trim() && !LOS_NUMMER.test(blokken[j]) && !BLOKGRENS.test(blokken[j])) {
        inhoud.push(blokken[j].trim());
        j += 1;
      }
      if (inhoud.length) i = j - 1;
    }
    if (!inhoud.length) { uit.push(blokken[i]); continue; }
    const streep = "".padStart(nummer[1].length + 2, " ");
    const vervolg = inhoud.slice(1).map((b) => b.split("\n").map((r) => streep + r).join("\n"));
    uit.push([nummer[1] + ". " + inhoud[0], ...vervolg].join("\n\n"));
  }
  return uit.join("\n\n");
}

// Tabellen die als gewone regels zijn opgeschreven.
//
// In de brontekst staat een programma of een tijdlijn soms als losse alinea's
// met een punt ertussen, inclusief een punt aan het eind van de regel:
//
//     Tijd · Onderdeel · Inhoud ·
//     08.45-09.15 · Opening en terugblik · Wat hebben we geleerd? ·
//
// Op het scherm is dat geen tabel maar een rij zinnen: de kopregel ziet er
// precies zo uit als de gegevens eronder, en wie iets zoekt moet elke regel
// helemaal lezen. De woorden kloppen; alleen de vorm ontbreekt.
//
// deelTekst() haalt die blokken eruit en geeft ze terug als kop en rijen, zodat
// het scherm er een echte tabel van kan maken. De voorwaarden zijn streng: twee
// of meer opeenvolgende alinea's, elk met minstens twee scheidingstekens en
// allemaal met evenveel kolommen. Een gewone zin met één punt erin -- "Volgende
// teamdag · 8 oktober 2026" -- blijft dus gewoon een zin.
const SCHEIDING = /\s*[·|]\s*/;
const STREEPRIJ = /^[\s:|-]+$/;

// Met een liggend streepje als scheiding is twee kolommen al duidelijk genoeg;
// met een punt vraagt dat om verwarring met een gewone zin ("Volgende teamdag ·
// 8 oktober 2026"), dus daar zijn er minstens drie nodig.
function alsRij(blok) {
  if (blok.includes("\n") || /^\s{0,3}([#>*+-]|\d{1,9}[.)])\s/.test(blok)) return null;
  const pijp = blok.includes("|");
  const kaal = blok.trim().replace(/^[·|]\s*/, "").replace(/\s*[·|]$/, "");
  if (STREEPRIJ.test(kaal)) return "streep";
  const cellen = kaal.split(SCHEIDING).map((c) => c.trim());
  return cellen.length >= (pijp ? 2 : 3) && cellen.every(Boolean) ? cellen : null;
}

// Een korte regel zonder eindpunt, vlak boven een kop, is geen alinea maar het
// bovenkopje van die kop -- "Onze aandacht" boven "Vier acties uit juni". Als
// gewone alinea ziet dat eruit als een zin die halverwege is afgebroken.
const TIJDLIJNPLEK = /^\[tijdlijn\]$/i;
const KOPJE = /^[^\s#>*+|·-][^\n]{0,46}$/;
const EINDPUNT = /[.!?:;,]$/;

function alsBovenkopje(blok, volgende) {
  // Een ingesprongen regel hoort bij het lijstitem erboven. Zonder deze
  // controle werd de stand van zaken van de laatste actie het bovenkopje van
  // de kop erna -- en verloor die actie zijn eigen regel.
  if (/^\s/.test(blok)) return null;
  if (!volgende || !/^\s{0,3}#{2,4}\s/.test(volgende)) return null;
  const regel = blok.trim();
  return KOPJE.test(regel) && !EINDPUNT.test(regel) && regel.split(/\s+/).length <= 6 ? regel : null;
}

export function deelTekst(tekst) {
  const blokken = normaliseerTekst(tekst).split(/\n{2,}/);
  const delen = [];
  const tekstBlok = (blok) => {
    const vorige = delen[delen.length - 1];
    if (vorige && vorige.soort === "tekst") vorige.tekst += "\n\n" + blok;
    else delen.push({ soort: "tekst", tekst: blok });
  };
  for (let i = 0; i < blokken.length; i += 1) {
    // Een regel [tijdlijn] is geen tekst maar een plek: hier hoort de lijn.
    if (TIJDLIJNPLEK.test(blokken[i].trim())) { delen.push({ soort: "tijdlijn" }); continue; }
    // [vragen] is een aanwijzing voor de teamcheck en geen zin om te lezen. De
    // lijst eronder blijft wel staan: het team hoort de vragen te zien.
    if (VRAGENPLEK.test(blokken[i].trim()) && !blokken[i].trim().replace(VRAGENPLEK, "").trim()) continue;
    if (OPENVRAAGPLEK.test(blokken[i].trim()) && !blokken[i].trim().replace(OPENVRAAGPLEK, "").trim()) continue;
    const eerste = alsRij(blokken[i]);
    const rijen = Array.isArray(eerste) ? [eerste] : [];
    let j = i + 1;
    while (rijen.length && j < blokken.length) {
      const volgende = alsRij(blokken[j]);
      if (volgende === "streep") { j += 1; continue; }
      if (!volgende || volgende.length !== rijen[0].length) break;
      rijen.push(volgende);
      j += 1;
    }
    if (rijen.length >= 2) {
      delen.push({ soort: "tabel", kop: rijen[0], rijen: rijen.slice(1) });
      i = j - 1;
      continue;
    }
    const bovenkopje = alsBovenkopje(blokken[i], blokken[i + 1]);
    if (bovenkopje) delen.push({ soort: "bovenkopje", tekst: bovenkopje });
    else tekstBlok(blokken[i]);
  }
  return delen;
}

// De brontekst terug uit de opslag.
//
// Na de import leeft de tekst van een teamomgeving alleen nog in Firestore.
// Wie hem wil corrigeren -- een kop die als alinea is geschreven, een tabel die
// als losse regels is getypt -- kan er niet meer bij. Deze functie zet wat het
// scherm al heeft geladen terug in de vorm van een pakket, zodat de begeleider
// het kan nalezen, verbeteren en als nieuw pakket aanleveren.
//
// Wat er bewust niet in gaat: de bespreeknotities (die zijn van de begeleiders
// zelf en horen niet in een inhoudsbestand) en de pdf's (die staan al apart en
// zijn met hun sha256 te herkennen). Het resultaat is verder een geldig pakket.
export function maakBronPakket(omgeving) {
  const inhoud = omgeving && omgeving.inhoud;
  if (!inhoud || !Array.isArray(inhoud.onderdelen)) throw new Error("Er is geen teamomgeving om te exporteren.");
  return {
    versie: OMGEVING_VERSIE,
    inhoud: {
      titel: inhoud.titel || "",
      intro: inhoud.intro || "",
      onderdelen: inhoud.onderdelen.map((d) => {
        const deel = { id: d.id, titel: d.titel, tekst: d.tekst };
        if (d.groep) deel.groep = d.groep;
        if (d.inklapbaar === true) deel.inklapbaar = true;
        // Mee in de brontekst, anders staat een verborgen onderdeel na het
        // opnieuw inrichten ineens weer voor iedereen in beeld.
        if (d.verborgen === true) deel.verborgen = true;
        if (d.eersteOpen === true) deel.eersteOpen = true;
        if (Array.isArray(d.tijdlijn) && d.tijdlijn.length) deel.tijdlijn = d.tijdlijn;
        return deel;
      }),
      documentContext: inhoud.documentContext || "",
      documenten: (inhoud.documenten || []).map((d) => ({ id: d.id, titel: d.titel, naam: d.naam, beschrijving: d.beschrijving || "" })),
    },
    beheer: { tekst: (omgeving.beheer && omgeving.beheer.tekst) || "" },
    bestanden: [],
  };
}

// De onderdelen zoals ze in de navigatie staan.
//
// Acht onderdelen in twee rijen gelijkwaardige tabbladen laten zien dát er acht
// dingen zijn, niet hoe ze zich tot elkaar verhouden. Groeperen helpt daarbij,
// maar alleen als de groep uit het pakket komt: welke onderdelen er zijn
// verschilt per team, en een indeling die hier op namen of volgorde gokt, klopt
// bij de volgende klant niet meer.
//
// Een onderdeel mag daarom een veld `groep` hebben. Staat het er niet, dan komt
// het onderdeel gewoon in de lopende lijst -- geen verzonnen kopjes. Documenten
// sluit daarbij aan; Beheer staat apart, want dat is van de begeleiders.
/**
 * Staat dit onderdeel wel in de omgeving maar niet in beeld?
 *
 * Een onderdeel dat nog niet af is, hoort niet halfbakken bij een team op het
 * scherm te staan -- maar weggooien is ook geen antwoord, want de tekst die er
 * al staat is werk. Verborgen is de tussenstand: hij blijft bewaard, hij is
 * voor de begeleiders gewoon te lezen en te bewerken, en het team ziet hem
 * niet. Niet in de zijbalk, niet in het zoeken, en ook niet als iemand het
 * adres rechtstreeks intikt.
 *
 * Dat laatste is het punt waar dit soort dingen meestal stilletjes lekt.
 */
export function isVerborgen(deel) {
  return Boolean(deel && deel.verborgen === true);
}

/** De onderdelen die deze lezer mag zien. */
export function zichtbareOnderdelen(inhoud, magBeheer) {
  const alle = (inhoud && inhoud.onderdelen) || [];
  return magBeheer ? alle : alle.filter((deel) => !isVerborgen(deel));
}

export function maakOnderdelenlijst(inhoud, magBeheer) {
  const groepen = [];
  const opNaam = new Map();
  // Een groep staat op de plek van zijn eerste onderdeel en verzamelt de rest,
  // ook als die er in het pakket niet direct achter staan. Wie het pakket
  // schrijft hoeft dan niet ook nog op de volgorde te letten.
  const voegToe = (naam, item) => {
    if (naam) {
      let groep = opNaam.get(naam);
      if (!groep) { groep = { naam, items: [] }; opNaam.set(naam, groep); groepen.push(groep); }
      groep.items.push(item);
      return;
    }
    const laatste = groepen[groepen.length - 1];
    if (laatste && !laatste.apart && !laatste.naam) laatste.items.push(item);
    else groepen.push({ naam: "", items: [item] });
  };
  for (const deel of zichtbareOnderdelen(inhoud, magBeheer)) {
    voegToe(
      typeof deel.groep === "string" ? deel.groep.trim() : "",
      isVerborgen(deel)
        ? { id: deel.id, titel: deel.titel, verborgen: true }
        : { id: deel.id, titel: deel.titel },
    );
  }
  voegToe("", { id: "documenten", titel: "Documenten" });
  if (magBeheer) groepen.push({ naam: "", apart: true, items: [{ id: "beheer", titel: "Beheer" }] });
  return groepen;
}

// Het traject als tijdlijn.
//
// Een traject is geen alinea. "4 juni eerste teamdag afgerond, 8 oktober tweede
// teamdag voorstel" is een rij zinnen waarin je moet tellen hoe ver het is; een
// lijn met haltes laat dat in één oogopslag zien -- wat achter je ligt, waar je
// staat, wat er nog komt.
//
// De haltes komen uit het pakket, niet uit de lopende tekst. Data en standen uit
// een alinea vissen zou raden zijn, en bij de volgende klant anders raden.
//
// Of een halte achter je ligt mag het pakket zeggen met `gedaan`. Staat dat er
// niet, dan wordt het uit de stand afgeleid -- "Afgerond" betekent afgerond.
// Dat is een leeshulp voor de vorm van de lijn, geen oordeel over inhoud: wat
// er staat blijft precies wat de begeleiders hebben opgeschreven.
const GEDAAN = /\b(afgerond|afgesloten|gedaan|klaar|geweest)\b/i;

export function leesTijdlijn(deel) {
  const haltes = deel && Array.isArray(deel.tijdlijn) ? deel.tijdlijn : [];
  return haltes
    .filter((h) => h && typeof h.wanneer === "string" && h.wanneer.trim())
    .slice(0, 12)
    .map((h) => ({
      wanneer: h.wanneer.trim(),
      wat: typeof h.wat === "string" ? h.wat.trim() : "",
      stand: typeof h.stand === "string" ? h.stand.trim() : "",
      gedaan: typeof h.gedaan === "boolean" ? h.gedaan : GEDAAN.test(typeof h.stand === "string" ? h.stand : ""),
    }));
}

// Een onderdeel opdelen in secties.
//
// "Samen leren" is vier werkvormen achter elkaar, elk met vier stappen en een
// kanttekening. Als losse pagina is dat een lap tekst waarin je moet zoeken
// welke werkvorm je nodig hebt. Als vier regels die je één voor één openklapt,
// zie je het aanbod in één blik.
//
// De kop van een sectie is een ###. De korte regel die daar in de brontekst
// vlak bóven staat ("15 minuten · rollen en processen") is het bovenkopje van
// die sectie en hoort er dus bij -- niet bij de sectie ervoor. In gesloten
// toestand staat hij naast de titel, zodat je zonder openklappen ziet hoe lang
// een werkvorm duurt en waar hij over gaat.
//
// Wat vóór de eerste kop staat blijft gewoon staan: dat is de inleiding van het
// onderdeel en die hoort niet verstopt te worden.
const SECTIEKOP = /^\s{0,3}###\s+(.+?)\s*$/;

export function splitsInSecties(tekst) {
  const blokken = (typeof tekst === "string" ? tekst : "").replace(/\r\n?/g, "\n").split(/\n{2,}/);
  const inleiding = [];
  const secties = [];
  let huidig = null;
  for (const blok of blokken) {
    const kop = SECTIEKOP.exec(blok.trim());
    if (!kop) { (huidig ? huidig.blokken : inleiding).push(blok); continue; }
    const doel = huidig ? huidig.blokken : inleiding;
    const vorige = doel[doel.length - 1];
    const boven = vorige && alsBovenkopje(vorige, blok) ? doel.pop().trim() : "";
    huidig = { kop: kop[1], bovenkopje: boven, blokken: [] };
    secties.push(huidig);
  }
  return {
    inleiding: inleiding.join("\n\n").trim(),
    secties: secties.map((s) => ({ kop: s.kop, bovenkopje: s.bovenkopje, tekst: s.blokken.join("\n\n").trim() })),
  };
}

// Inklappen is een keuze van wie het pakket schrijft, geen gok van het scherm.
// Een overzicht met vier koppen moet juist openstaan; een naslagwerk met vier
// werkvormen niet. Dat verschil kan de app niet zien, en verkeerd gokken kost
// de lezer precies wat hij zocht.
export function magInklappen(deel) {
  return Boolean(deel && deel.inklapbaar === true);
}

// Alles dicht of het eerste blok open -- dat hangt af van wat het onderdeel is.
// Een naslagwerk met vier werkvormen laat je dicht: de lijst zelf is waar je op
// kiest. Een overzicht dat je elke keer opent, hoort meteen iets te zeggen; vier
// dichte kopjes zijn daar een klik tussen jou en waar het over gaat.
export function eersteSectieOpen(deel) {
  return Boolean(deel && deel.eersteOpen === true);
}

// Waar de tijdlijn hoort. Staat de plek in een van de secties, dan zet het
// scherm hem daar en nergens anders -- ook niet bovenaan "voor de zekerheid".
export function heeftTijdlijnplek(tekst) {
  return typeof tekst === "string" && /^\s*\[tijdlijn\]\s*$/m.test(tekst);
}

// Wanneer deze teksten voor het laatst zijn bijgewerkt.
//
// Een omgeving die er alleen maar "staat", roept de vraag op of hij nog klopt.
// Een datum is het goedkoopste antwoord daarop. Hij stond al in de opslag --
// werkOmgevingBij zet hem bij elke wijziging -- hij werd alleen nergens
// getoond.
//
// De waarde kan uit Firestore komen (een Timestamp met toDate), uit een pakket
// (een getal of een tekst) of uit een test (een Date). Alle vier mogen, en wat
// er niet uit te lezen valt levert niets op in plaats van "Invalid Date".
function alsDatum(waarde) {
  return waarde instanceof Date && !Number.isNaN(waarde.getTime()) ? waarde : null;
}

export function leesBijgewerkt(inhoud) {
  const bron = inhoud && (inhoud.bijgewerktOp || inhoud.aangemaaktOp);
  if (!bron) return null;
  if (bron instanceof Date) return alsDatum(bron);
  if (typeof bron === "number" || typeof bron === "string") return alsDatum(new Date(bron));
  if (typeof bron.toDate === "function") {
    try { return alsDatum(bron.toDate()); } catch { return null; }
  }
  if (typeof bron.seconds === "number") return alsDatum(new Date(bron.seconds * 1000));
  return null;
}

export function schrijfDatum(datum, taal = "nl-NL") {
  if (!alsDatum(datum)) return "";
  try {
    return new Intl.DateTimeFormat(taal, { day: "numeric", month: "long", year: "numeric" }).format(datum);
  } catch {
    return "";
  }
}

/* ── getallen in woorden ───────────────────────────────────────

   Een tekst zegt "zes afspraken" en de lijst eronder telt er vijf. Om dat te
   kunnen signaleren én voorstellen te doen, moet de app getal en woord beide
   kennen. Die vertaling stond op twee plekken en hoort op één: twee lijsten
   lopen uiteen zodra er iemand "elf" aan de ene toevoegt. */

export const TELWOORD = {
  een: 1, één: 1, twee: 2, drie: 3, vier: 4, vijf: 5, zes: 6,
  zeven: 7, acht: 8, negen: 9, tien: 10, elf: 11, twaalf: 12,
};

/** Het telwoord bij een getal, of een leeg woord boven de twaalf. */
export function telwoordVan(aantal) {
  if (aantal === 1) return "één";
  const woord = Object.keys(TELWOORD).find((w) => TELWOORD[w] === aantal && w !== "een");
  return woord || "";
}

// Eén wijziging op de inhoud, zonder de rest aan te raken.
//
// De teksten waren alleen te corrigeren door het hele pakket opnieuw aan te
// leveren: downloaden, JSON aanpassen, terugzetten. Dat werkt bij één klant en
// houdt op bij vijf -- je bent dan een bestandsformaat aan het bijwerken in
// plaats van een tekst.
//
// Deze functie krijgt de inhoud zoals hij nu in de opslag staat en geeft een
// nieuwe terug met precies één ding anders. Alles wat niet in de wijziging
// staat blijft letterlijk staan, ook velden die deze versie van de app niet
// kent. Dat is met opzet: wie hier een veld vergeet over te nemen, gooit het bij
// de eerstvolgende correctie weg -- en dat merk je pas als een klant vraagt waar
// zijn tijdlijn is gebleven.
//
// Het onderdeel wordt op id gezocht en niet op plek in de lijst. Een index uit
// een scherm dat intussen opnieuw is geladen, wijst naar het verkeerde stuk
// tekst.
export function pasWijzigingToe(inhoud, wijziging) {
  const bron = inhoud && typeof inhoud === "object" ? inhoud : {};
  const wens = wijziging && typeof wijziging === "object" ? wijziging : {};
  const uit = { ...bron };
  const schoon = (waarde) => String(waarde).replace(/\r\n?/g, "\n");

  if (typeof wens.titel === "string") uit.titel = schoon(wens.titel).trim();
  if (typeof wens.intro === "string") uit.intro = schoon(wens.intro).trim();
  if (typeof wens.documentContext === "string") uit.documentContext = schoon(wens.documentContext).trim();

  // Zichtbaarheid is een aparte wijziging en geen veld in de tekst: wie een
  // tekst bijwerkt, hoort daarmee niet per ongeluk een onderdeel voor het team
  // te laten verdwijnen of verschijnen.
  if (wens.zichtbaarheid && typeof wens.zichtbaarheid.id === "string") {
    const lijst = vindLijst(uit, wens.zichtbaarheid.id);
    const verberg = wens.zichtbaarheid.verborgen === true;
    uit.onderdelen = lijst.map((deel) => {
      if (!deel || deel.id !== wens.zichtbaarheid.id) return deel;
      if (verberg) return { ...deel, verborgen: true };
      // De vlag helemaal weghalen in plaats van op false zetten: "niet
      // verborgen" is de gewone stand, en die hoort niet als uitzondering in
      // de gegevens te staan.
      const { verborgen, ...rest } = deel;
      return rest;
    });
  }
  if (wens.onderdeel && typeof wens.onderdeel.id === "string") {
    const lijst = vindLijst(uit, wens.onderdeel.id);
    const tekst = schoon(wens.onderdeel.tekst === undefined ? "" : wens.onderdeel.tekst);
    uit.onderdelen = lijst.map((deel) => (deel && deel.id === wens.onderdeel.id ? { ...deel, tekst } : deel));
  }

  /* Meerdere teksten in één keer. Eén teamdag levert een terugblik, een paar
     afspraken en een halte op de tijdlijn op -- drie onderdelen die naar
     dezelfde dag verwijzen. Los opgeslagen staat de omgeving tussen de eerste
     en de laatste schrijfactie zichzelf tegen te spreken, en breekt er één
     dan blijft dat zo. Samen in deze ene wijziging is het één updateDoc. */
  if (Array.isArray(wens.onderdelen)) {
    for (const wijzig of wens.onderdelen) {
      if (!wijzig || typeof wijzig.id !== "string") continue;
      const lijst = vindLijst(uit, wijzig.id);
      const tekst = schoon(wijzig.tekst === undefined ? "" : wijzig.tekst);
      uit.onderdelen = lijst.map((deel) => (deel && deel.id === wijzig.id ? { ...deel, tekst } : deel));
    }
  }

  /* ── alles aan een onderdeel behalve zijn tekst ─────────────────

     Dit kon tot nu toe alleen via de volledige brontekst exporteren, de json
     met de hand bijwerken en het pakket terugzetten. Dat is drie handelingen
     en een hulpprogramma voor het aanzetten van één vlaggetje, en een export
     verjaart zodra er een document bij komt -- dan weigert het terugzetten en
     begin je opnieuw.

     De schrijfregel in Firestore staat `onderdelen` al toe, dus hier hoeft
     niets aan de regels te veranderen: het blijft hetzelfde veld, alleen een
     andere manier om het te vullen. */

  if (wens.instellingen && typeof wens.instellingen.id === "string") {
    const lijst = vindLijst(uit, wens.instellingen.id);
    uit.onderdelen = lijst.map((deel) => {
      if (!deel || deel.id !== wens.instellingen.id) return deel;
      const nieuwDeel = { ...deel };
      if (typeof wens.instellingen.titel === "string") {
        const titel = schoon(wens.instellingen.titel).trim();
        if (!titel) throw new Error("Een onderdeel moet een titel houden.");
        if (titel.length > 160) throw new Error("Deze titel is te lang.");
        nieuwDeel.titel = titel;
      }
      // Een lege groep is geen groep: dan valt het onderdeel in de lopende
      // lijst, en dat is wat anders dan een groep die "" heet.
      if (typeof wens.instellingen.groep === "string") {
        const groep = schoon(wens.instellingen.groep).trim();
        if (groep.length > 60) throw new Error("Deze groepsnaam is te lang.");
        if (groep) nieuwDeel.groep = groep;
        else delete nieuwDeel.groep;
      }
      for (const vlag of ["inklapbaar", "eersteOpen"]) {
        if (typeof wens.instellingen[vlag] === "boolean") {
          if (wens.instellingen[vlag]) nieuwDeel[vlag] = true;
          else delete nieuwDeel[vlag];
        }
      }
      return nieuwDeel;
    });
  }

  if (wens.tijdlijn && typeof wens.tijdlijn.id === "string") {
    const lijst = vindLijst(uit, wens.tijdlijn.id);
    const haltes = Array.isArray(wens.tijdlijn.haltes) ? wens.tijdlijn.haltes : [];
    if (haltes.length > 12) throw new Error("Een tijdlijn heeft hoogstens twaalf haltes.");
    const schoneHaltes = haltes
      .map((halte) => ({
        wanneer: schoon((halte && halte.wanneer) || "").trim().slice(0, 60),
        wat: schoon((halte && halte.wat) || "").trim().slice(0, 120),
        stand: schoon((halte && halte.stand) || "").trim().slice(0, 60),
      }))
      // Een halte zonder "wanneer" toont het scherm toch niet. Hem hier al
      // weglaten scheelt een rij die er wel is maar nergens opduikt.
      .filter((halte) => halte.wanneer);
    uit.onderdelen = lijst.map((deel) => {
      if (!deel || deel.id !== wens.tijdlijn.id) return deel;
      if (!schoneHaltes.length) {
        const { tijdlijn, ...rest } = deel;
        return rest;
      }
      return { ...deel, tijdlijn: schoneHaltes };
    });
  }

  if (wens.nieuwOnderdeel && typeof wens.nieuwOnderdeel.titel === "string") {
    const lijst = Array.isArray(uit.onderdelen) ? uit.onderdelen : [];
    const titel = schoon(wens.nieuwOnderdeel.titel).trim();
    if (!titel) throw new Error("Geef het nieuwe onderdeel een titel.");
    if (lijst.length >= 12) throw new Error("Een teamomgeving heeft hoogstens twaalf onderdelen.");
    const id = typeof wens.nieuwOnderdeel.id === "string" && wens.nieuwOnderdeel.id.trim()
      ? wens.nieuwOnderdeel.id.trim()
      : maakSlak(titel);
    if (!sleutel.test(id)) throw new Error("Deze naam levert geen bruikbaar adres op. Kies een titel met letters of cijfers.");
    if (["beheer", "documenten"].includes(id)) throw new Error("Dit adres is voor de app zelf gereserveerd.");
    if (lijst.some((deel) => deel && deel.id === id)) throw new Error("Er is al een onderdeel met dit adres.");
    const deel = { id, titel, tekst: "" };
    const groep = typeof wens.nieuwOnderdeel.groep === "string" ? wens.nieuwOnderdeel.groep.trim() : "";
    if (groep) deel.groep = groep;
    if (wens.nieuwOnderdeel.inklapbaar === true) deel.inklapbaar = true;
    // Standaard verborgen: een leeg onderdeel hoort niet bij het team op het
    // scherm te staan terwijl de begeleider nog aan het schrijven is.
    deel.verborgen = true;
    const na = typeof wens.nieuwOnderdeel.na === "string" ? lijst.findIndex((d) => d && d.id === wens.nieuwOnderdeel.na) : -1;
    const plek = na >= 0 ? na + 1 : lijst.length;
    uit.onderdelen = [...lijst.slice(0, plek), deel, ...lijst.slice(plek)];
  }

  if (wens.volgorde && Array.isArray(wens.volgorde.ids)) {
    const lijst = Array.isArray(uit.onderdelen) ? uit.onderdelen : [];
    const opId = new Map(lijst.filter((deel) => deel && typeof deel.id === "string").map((deel) => [deel.id, deel]));
    const gevraagd = wens.volgorde.ids.filter((id) => opId.has(id));
    if (gevraagd.length !== opId.size) {
      throw new Error("De volgorde komt niet overeen met de onderdelen die er zijn. Ververs het scherm en probeer het opnieuw.");
    }
    uit.onderdelen = gevraagd.map((id) => opId.get(id));
  }

  return uit;
}

/** De onderdelenlijst, met een leesbare fout als het onderdeel er niet meer is. */
function vindLijst(stand, id) {
  const lijst = Array.isArray(stand.onderdelen) ? stand.onderdelen : [];
  if (!lijst.some((deel) => deel && deel.id === id)) {
    throw new Error("Dit onderdeel staat niet meer in deze teamomgeving. Ververs het scherm en probeer het opnieuw.");
  }
  return lijst;
}

// Een pdf klaarmaken om toe te voegen.
//
// Bij het inrichten komt de sha256 uit het pakket en controleert de app of het
// bestand daarbij hoort. Hier is er geen pakket: de begeleider kiest een
// bestand en de browser rekent de hash er zelf bij uit. Dat is geen controle op
// een derde partij maar een vingerafdruk, en die belooft precies één ding --
// wat je straks downloadt is byte voor byte wat er is geüpload.
//
// De omzetting naar base64 gaat in blokken. String.fromCharCode met een paar
// miljoen bytes ineens loopt de aanroepstapel over, en dat gebeurt pas bij een
// groot bestand: precies het geval dat je niet test.
const PDF_KOP = [0x25, 0x50, 0x44, 0x46, 0x2d]; // %PDF-
const MAX_BASE64 = 6000000;

function naarBase64(bytes) {
  let uit = "";
  const blok = 0x8000;
  for (let i = 0; i < bytes.length; i += blok) {
    uit += String.fromCharCode.apply(null, bytes.subarray(i, i + blok));
  }
  return btoa(uit);
}

export function schoneBestandsnaam(naam) {
  const kaal = String(naam || "").split(/[\\/]/).pop().trim().slice(0, 160);
  if (!kaal) return "";
  return /\.pdf$/i.test(kaal) ? kaal.replace(/\.pdf$/i, ".pdf") : kaal + ".pdf";
}

export async function leesPdf(bytes, naam) {
  const inhoud = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  if (inhoud.length < 5 || PDF_KOP.some((b, i) => inhoud[i] !== b)) {
    throw new Error("Dit lijkt geen pdf-bestand. Kies een bestand dat met %PDF- begint.");
  }
  const base64 = naarBase64(inhoud);
  if (base64.length > MAX_BASE64) throw new Error("Deze pdf is te groot. Maximaal ongeveer 4 MB.");
  const hash = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", inhoud)), (b) => b.toString(16).padStart(2, "0")).join("");
  return { naam: schoneBestandsnaam(naam), sha256: hash, base64 };
}

// De regel die in de documentenlijst komt te staan.
//
// Het id komt uit de titel en niet uit de bestandsnaam: dat laatste is
// "Hand-in-Handleiding team HR BB 07-juli-2026.pdf" en dat wil je niet in een
// adres. Botst het met een bestaand id, dan krijgt het een volgnummer -- twee
// documenten met hetzelfde id zouden betekenen dat de een de delen van de ander
// ophaalt.
export function maakDocumentregel(documenten, wens) {
  const lijst = Array.isArray(documenten) ? documenten : [];
  if (lijst.length >= 10) throw new Error("Er passen maximaal tien documenten in een teamomgeving.");

  const titel = String((wens && wens.titel) || "").trim();
  if (!titel || titel.length > 160) throw new Error("Geef het document een titel van maximaal 160 tekens.");

  const naam = schoneBestandsnaam(wens && wens.naam);
  if (naam.length < 5 || naam.length > 160) throw new Error("De bestandsnaam is leeg of te lang.");

  const sha256 = String((wens && wens.sha256) || "");
  if (!/^[a-f0-9]{64}$/.test(sha256)) throw new Error("De vingerafdruk van het bestand ontbreekt.");

  const delen = Number(wens && wens.delen);
  if (!Number.isInteger(delen) || delen < 1 || delen > 10) throw new Error("Dit bestand is te groot of leeg.");

  const gebruikt = new Set(lijst.map((d) => d && d.id));
  const basis = maakSlak(titel) || "document";
  let id = basis;
  for (let n = 2; gebruikt.has(id); n += 1) id = `${basis}-${n}`;
  if (id.length > 80) id = id.slice(0, 80).replace(/-+$/, "");

  const regel = { id, titel, naam, sha256, delen };
  const beschrijving = String((wens && wens.beschrijving) || "").trim();
  if (beschrijving) regel.beschrijving = beschrijving.slice(0, 300);
  return regel;
}

// Eén document uit de lijst halen.
//
// Geeft terug wat er overblijft én wat eruit gaat, want dat laatste heeft de
// aanroeper nodig: in de regel staat hoeveel delen het bestand had, en zonder
// dat getal is niet te weten wat er opgeruimd moet worden.
export function verwijderUitLijst(documenten, id) {
  const lijst = Array.isArray(documenten) ? documenten : [];
  const weg = lijst.find((d) => d && d.id === id);
  if (!weg) throw new Error("Dit document staat niet meer in deze teamomgeving. Ververs het scherm.");
  return { over: lijst.filter((d) => d !== weg), weg };
}

export function splitsBestand(base64) {
  return Array.from({ length: Math.ceil(base64.length / DEEL_GROOTTE) }, (_, i) => base64.slice(i * DEEL_GROOTTE, (i + 1) * DEEL_GROOTTE));
}

export async function controleerPdf(bestand) {
  const bytes = Uint8Array.from(atob(bestand.base64), (c) => c.charCodeAt(0));
  const hash = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)), (b) => b.toString(16).padStart(2, "0")).join("");
  if (hash !== bestand.sha256) throw new Error("De pdf is niet volledig of is gewijzigd. Er is niets geopend.");
  return bytes;
}

/* ═════════════════════════════════════════ de afspraken als losse kaarten

   Bovenaan de teamomgeving hoort te staan welke afspraken gelden. Ze stonden
   midden in een onderdeel van bijna vierduizend tekens, tussen de afgeronde
   acties van de vorige teamdag en een toets voor nieuw werk. Wie de pagina
   opende las eerst een halve geschiedenis.

   Welke genummerde lijst de afspraken zijn, kan het scherm niet zien. In
   hetzelfde onderdeel staan er twee -- de afspraken en de vijf vragen van de
   toets -- en in markdown zien die er precies hetzelfde uit. Gokken zou
   betekenen dat er vijf afspraken op het scherm komen die niemand heeft
   gemaakt.

   Daarom wijst de brontekst het aan, net zoals [tijdlijn] de plek van de lijn
   aanwijst: de genummerde lijst die op [afspraken] volgt, wordt de kaarten.
   Staat de markering er niet, dan verandert er aan het onderdeel niets. */

const AFSPRAKENPLEK = /^[ \t]*\[afspraken\][ \t]*$/m;
const VRAGENPLEK = /^[ \t]*\[vragen\][ \t]*$/m;
const OPENVRAAGPLEK = /^[ \t]*\[openvraag\][ \t]*$/m;
const LIJSTITEM = /^\s{0,3}(\d{1,2})[.)]\s+(.+?)\s*$/;
const TREKKERREGEL = /^\s*\**\s*(trekker|actieteam|eigenaar|aanspreekpunt)\s*:\s*(.+?)\s*\**\s*$/i;
// Waar een genummerde lijst ophoudt: een kop, een nieuwe opsomming, een streep.
const NA_DE_LIJST = /^\s{0,3}(#{1,6}\s|[-*+]\s|>\s|---|___|\*\*\*|\|)/;

export function heeftAfsprakenplek(tekst) {
  return typeof tekst === "string" && AFSPRAKENPLEK.test(tekst);
}

export function heeftVragenplek(tekst) {
  return typeof tekst === "string" && VRAGENPLEK.test(tekst);
}

function schoonRegel(regel) {
  return String(regel || "").replace(/^\**\s*|\s*\**$/g, "").trim();
}

/**
 * De afspraken uit een onderdeel, plus wat er van de tekst overblijft.
 *
 * Elke kaart krijgt wat er werkelijk staat en niets meer. Is er geen trekker
 * opgeschreven, dan blijft dat veld leeg -- het scherm zegt dan dat er niets
 * is vastgelegd, en verzint er geen naam bij. Alles wat onder het lijstitem is
 * ingesprongen en geen trekkerregel is, wordt de toelichting achter de uitklap.
 *
 * @returns {{kaarten: Array, rest: string}}
 */
function leesGenummerd(tekst, PLEK) {
  const bron = typeof tekst === "string" ? tekst.replace(/\r\n?/g, "\n") : "";
  if (!PLEK.test(bron)) return { kaarten: [], rest: bron, plek: -1, eind: -1 };

  const blokken = bron.split(/\n{2,}/);
  const plek = blokken.findIndex((b) => PLEK.test(b.trim()) && !b.trim().replace(PLEK, "").trim());
  if (plek < 0) return { kaarten: [], rest: bron, plek: -1, eind: -1 };

  const kaarten = [];
  let i = plek + 1;
  let huidig = null;
  while (i < blokken.length) {
    const blok = blokken[i];
    const item = LIJSTITEM.exec(blok.split("\n")[0] || "");
    if (item) {
      // Een lijstitem waarvan de samenvatting op de volgende regel staat in
      // plaats van in een eigen alinea telt ook mee.
      const staart = blok.split("\n").slice(1).join("\n").trim();
      huidig = {
        id: `afspraak-${item[1]}`,
        nummer: Number(item[1]),
        titel: schoonRegel(item[2]),
        samenvatting: "",
        trekker: "",
        toelichting: [],
      };
      if (staart) huidig.samenvatting = schoonRegel(staart.replace(/\n\s+/g, " "));
      kaarten.push(huidig);
      i += 1;
      continue;
    }
    if (!huidig || !blok.trim() || NA_DE_LIJST.test(blok)) break;

    const plat = blok.trim().replace(/\n\s+/g, " ");
    const trekker = TREKKERREGEL.exec(plat);
    if (trekker) huidig.trekker = schoonRegel(trekker[2]);
    else if (!huidig.samenvatting) huidig.samenvatting = schoonRegel(plat);
    else huidig.toelichting.push(blok.trim());
    i += 1;
  }

  if (kaarten.length === 0) return { kaarten: [], rest: bron, plek, eind: -1 };

  const rest = [...blokken.slice(0, plek), ...blokken.slice(i)].join("\n\n").replace(/\n{3,}/g, "\n\n").trim();
  return {
    kaarten: kaarten.map((k) => ({ ...k, toelichting: k.toelichting.join("\n\n") })),
    rest,
    // Waar de lijst begint en ophoudt, geteld in alinea's. Wie er een kaart bij
    // wil zetten, moet hem vóór de kop erna invoegen en niet onderaan de tekst:
    // achter een ### leest de parser de lijst niet meer.
    plek,
    eind: i,
  };
}

export function leesAfspraken(tekst) {
  return leesGenummerd(tekst, AFSPRAKENPLEK);
}

/* ════════════════════════════════════════════════ de vragen van de pulse

   De vijf stellingen van de teamcheck zaten in de code. Dat werkt zolang elk
   team dezelfde vraag genoeg vindt, maar bij Evides staat in de werkaanpak dat
   er gemeten wordt op de OGSM, de HR-kalender en de hulplijnen -- vragen die
   bij het volgende team nergens op slaan.

   Dus wijst de brontekst ze aan, net als [tijdlijn] en [afspraken]: de
   genummerde lijst die op [vragen] volgt, wordt de stellingen. De regel achter
   het nummer is het thema, de alinea eronder de stelling zelf. Staat de
   markering er niet, dan blijven de vijf uit de code staan -- een team dat
   niets instelt, merkt hier niets van.

   Het id komt uit het thema en niet uit de volgorde. Antwoorden worden op id
   bewaard, en een vraag die van plek 3 naar plek 5 verhuist hoort niet de
   antwoorden van een andere vraag te erven. */

function alsSleutel(thema, bezet) {
  const kaal = String(thema || "")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 24);
  const basis = kaal || "vraag";
  let id = basis;
  let n = 2;
  while (bezet.has(id)) { id = `${basis}-${n}`; n += 1; }
  bezet.add(id);
  return id;
}

/**
 * De stellingen uit een onderdeel, in de vorm die de teamcheck verwacht.
 *
 * Geeft een lege lijst als de markering er niet staat of als er geen bruikbare
 * items onder staan. De teamcheck valt dan terug op zijn eigen vijf.
 *
 * @returns {Array<{id: string, thema: string, tekst: string}>}
 */
export function leesVragen(tekst) {
  const { kaarten } = leesGenummerd(tekst, VRAGENPLEK);
  const bezet = new Set();
  return kaarten
    .filter((k) => k.titel && k.samenvatting)
    .map((k) => ({ id: alsSleutel(k.titel, bezet), thema: k.titel, tekst: k.samenvatting }));
}

/**
 * De open vraag uit een onderdeel: de alinea onder [openvraag].
 *
 * Geeft een lege string als de markering er niet staat. De teamcheck valt dan
 * terug op zijn eigen open vraag.
 */
export function leesOpenVraag(tekst) {
  const bron = typeof tekst === "string" ? tekst.replace(/\r\n?/g, "\n") : "";
  if (!OPENVRAAGPLEK.test(bron)) return "";
  const blokken = bron.split(/\n{2,}/);
  const plek = blokken.findIndex((b) => OPENVRAAGPLEK.test(b.trim()) && !b.trim().replace(OPENVRAAGPLEK, "").trim());
  if (plek < 0) return "";
  const volgende = (blokken[plek + 1] || "").trim();
  if (!volgende || NA_DE_LIJST.test(volgende)) return "";
  return schoonRegel(volgende.replace(/\n\s+/g, " "));
}

/** Het onderdeel waar de afspraken in staan, of niets. */
export function onderdeelMetAfspraken(inhoud, magBeheer) {
  return zichtbareOnderdelen(inhoud, magBeheer).find((deel) => heeftAfsprakenplek(deel.tekst)) || null;
}

/* ════════════════════════════════════════════════ de eerstvolgende stap

   Wat er hierna gebeurt stond onderin een tijdlijn in een onderdeel dat je
   eerst moest openklappen. Het is het enige op deze pagina met een datum, dus
   het hoort bovenaan.

   Afgeleid, niet apart bijgehouden: de eerste halte die niet is afgerond is de
   volgende stap. Zo kan er geen tweede waarheid ontstaan die van de tijdlijn
   afwijkt. Staan alle haltes op afgerond, of is er geen tijdlijn, dan is er
   niets vastgelegd -- en dat zegt het scherm dan ook. */

export function volgendeStapUit(haltes = []) {
  return (Array.isArray(haltes) ? haltes : []).find((h) => h && !h.gedaan) || null;
}

export function leesVolgendeStap(inhoud, magBeheer) {
  for (const deel of zichtbareOnderdelen(inhoud, magBeheer)) {
    const stap = volgendeStapUit(leesTijdlijn(deel));
    if (stap) return { ...stap, onderdeelId: deel.id };
  }
  return null;
}
