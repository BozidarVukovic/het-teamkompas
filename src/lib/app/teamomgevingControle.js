// Wat klopt er niet meer in deze teamomgeving?
//
// Een omgeving veroudert stilletjes. Een tekst zegt "drie afspraken" terwijl er
// zes kaarten staan; een blok belooft een terugkoppeling die er allang is; een
// onderdeel met vier koppen staat niet op uitklapbaar en blijft een lap tekst.
// Niets van dat alles is een fout die ergens afgaat -- je ziet het pas als
// iemand alles regel voor regel naleest, en dat gebeurt niet.
//
// Daarom rekent dit bestand het uit in plaats van het te onthouden. Geen lijst
// verboden woorden, want die is na één klant alweer verkeerd: waar het kan
// vergelijkt de controle wat de tekst zégt met wat er werkelijk staat.
//
// Twee soorten meldingen, en het verschil is wie er iets mee moet:
//   fout  -- dit klopt aantoonbaar niet. Het scherm toont iets anders dan de
//            tekst belooft, of het breekt bij opslaan.
//   letop -- dit vraagt een blik van een mens. Misschien is het goed zo.

import {
  splitsInSecties, leesAfspraken, heeftAfsprakenplek, heeftVragenplek,
  heeftTijdlijnplek, leesVragen, leesOpenVraag, leesTijdlijn, isVerborgen,
} from "./teamomgeving.js";

const TELWOORD = {
  een: 1, één: 1, twee: 2, drie: 3, vier: 4, vijf: 5, zes: 6,
  zeven: 7, acht: 8, negen: 9, tien: 10, elf: 11, twaalf: 12,
};
const TELWOORDEN = Object.keys(TELWOORD).join("|");

// Taal die een belofte doet. Staat die er weken later nog, dan is de belofte
// ingelost of vergeten -- in beide gevallen klopt de zin niet meer.
const BELOFTEN = [
  [/\bnog niet beschikbaar\b/i, "belooft iets dat er nog niet is"],
  [/\bmoet nog plaatsvinden\b/i, "spreekt over iets als toekomst"],
  [/\bkomt? hier te staan zodra\b/i, "is een plaatshouder"],
  [/\bvolgt nog\b/i, "belooft iets dat nog moet komen"],
  [/\bnader in te vullen\b/i, "is nog niet ingevuld"],
  [/\bnog te bepalen\b/i, "is nog niet bepaald"],
  [/\bwordt nog\b/i, "spreekt over iets als toekomst"],
];

const MAX_TEKST = 60000;

const titelVan = (deel) => (deel && (deel.titel || deel.id)) || "een onderdeel";

/**
 * De omgeving nalopen.
 *
 * @param {object} inhoud het inhoud-document, met onderdelen
 * @returns {{fouten: Array, letop: Array}} elk item: {onderdeelId, titel, tekst}
 */
export function controleerOmgeving(inhoud) {
  const onderdelen = (inhoud && Array.isArray(inhoud.onderdelen) ? inhoud.onderdelen : [])
    .filter((deel) => deel && typeof deel.id === "string");
  const fouten = [];
  const letop = [];
  const meld = (lijst, deel, tekst) => lijst.push({
    onderdeelId: deel ? deel.id : "", titel: deel ? titelVan(deel) : "", tekst,
  });

  const alleTekst = onderdelen.map((deel) => String(deel.tekst || "")).join("\n\n");

  for (const deel of onderdelen) {
    const tekst = String(deel.tekst || "");
    const secties = splitsInSecties(tekst).secties;

    if (tekst.length > MAX_TEKST) {
      meld(fouten, deel, `De tekst is ${tekst.length} tekens; boven ${MAX_TEKST} slaat de app niet meer op.`);
    }

    for (const [patroon, waarom] of BELOFTEN) {
      const treffer = patroon.exec(tekst);
      if (treffer) meld(letop, deel, `“${treffer[0]}” ${waarom}. Klopt dat nog?`);
    }

    // Precies wat er vandaag misging: vier koppen, maar alles achter elkaar.
    if (secties.length >= 2 && deel.inklapbaar !== true) {
      meld(letop, deel, `Heeft ${secties.length} koppen maar staat niet op uitklapbaar, dus het rendert als één lap tekst.`);
    }
    if (deel.eersteOpen === true && deel.inklapbaar !== true) {
      meld(fouten, deel, "Staat op “eerste sectie open” terwijl het niet uitklapbaar is. Die instelling doet niets.");
    }
    if (deel.inklapbaar === true && secties.length < 2) {
      meld(letop, deel, "Staat op uitklapbaar maar heeft minder dan twee koppen; er valt niets in te klappen.");
    }

    if (!tekst.trim() && !isVerborgen(deel)) {
      meld(fouten, deel, "Is leeg en toch zichtbaar voor het team.");
    }

    // De tijdlijn staat als gegevens bij het onderdeel, de plek in de tekst.
    const haltes = leesTijdlijn(deel);
    if (haltes.length && !heeftTijdlijnplek(tekst)) {
      meld(letop, deel, "Heeft haltes maar geen regel [tijdlijn]; de lijn komt dan boven de tekst te staan.");
    }
    if (!haltes.length && heeftTijdlijnplek(tekst)) {
      meld(fouten, deel, "Heeft een regel [tijdlijn] maar geen haltes; daar komt niets te staan.");
    }

    if (heeftVragenplek(tekst) && !leesVragen(tekst).length) {
      meld(fouten, deel, "Heeft een regel [vragen] maar er komen geen stellingen uit. De teamcheck valt terug op zijn eigen vijf.");
    }
    if (heeftVragenplek(tekst) && !leesOpenVraag(tekst)) {
      meld(letop, deel, "Heeft wel [vragen] maar geen [openvraag]; de open vraag komt dan uit de code.");
    }
  }

  /* ── de afspraken ──────────────────────────────────────────── */

  const metAfspraken = onderdelen.filter((deel) => heeftAfsprakenplek(String(deel.tekst || "")));
  if (!metAfspraken.length) {
    fouten.push({ onderdeelId: "", titel: "", tekst: "Nergens staat een regel [afspraken]; er komen geen afspraakkaarten bovenaan de pagina." });
  }
  if (metAfspraken.length > 1) {
    fouten.push({ onderdeelId: metAfspraken[1].id, titel: titelVan(metAfspraken[1]),
      tekst: "Meer dan één onderdeel heeft [afspraken]. Het scherm gebruikt alleen het eerste." });
  }

  let aantalKaarten = 0;
  if (metAfspraken.length) {
    const deel = metAfspraken[0];
    const { kaarten } = leesAfspraken(String(deel.tekst || ""));
    aantalKaarten = kaarten.length;
    if (!kaarten.length) {
      meld(fouten, deel, "Heeft [afspraken] maar er komen geen kaarten uit. Staat de genummerde lijst er direct onder?");
    }
    const zonderTrekker = kaarten.filter((kaart) => !kaart.trekker);
    if (zonderTrekker.length) {
      meld(letop, deel, `Zonder trekker: ${zonderTrekker.map((k) => `${k.nummer}. ${k.titel}`).join(" · ")}`);
    }
    const zonderZin = kaarten.filter((kaart) => !kaart.samenvatting);
    if (zonderZin.length) {
      meld(fouten, deel, `Kaart ${zonderZin.map((k) => k.nummer).join(", ")} heeft geen samenvatting en komt leeg op het scherm.`);
    }
  }

  /* ── zegt de tekst iets anders dan er staat? ────────────────── */

  telling(alleTekst, `(${TELWOORDEN})\\s+afspraken`, aantalKaarten, "afspraakkaarten", fouten);

  // Alleen binnen het onderdeel met de vragen zelf. Elders staat "vijf vragen"
  // net zo goed over iets anders -- de toets bij nieuw werk, bijvoorbeeld -- en
  // een controle die daarop afgaat, lees je na twee keer niet meer.
  const metVragen = onderdelen.find((deel) => heeftVragenplek(String(deel.tekst || "")));
  if (metVragen) {
    const aantal = leesVragen(String(metVragen.tekst || "")).length;
    telling(String(metVragen.tekst || ""), `(${TELWOORDEN})\\s+(?:gesloten\\s+)?(?:vragen|stellingen)`, aantal, "pulsvragen", fouten);
  }

  /* ── verwijzingen naar andere onderdelen ───────────────────── */

  for (const deel of onderdelen) {
    const tekst = String(deel.tekst || "");
    for (const ander of onderdelen) {
      if (ander.id === deel.id) continue;
      const naam = titelVan(ander).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      if (!new RegExp(`bij \\*{0,2}${naam}\\*{0,2}`, "i").test(tekst)) continue;
      if (isVerborgen(ander)) {
        meld(fouten, deel, `Verwijst naar “${titelVan(ander)}”, maar dat onderdeel is verborgen voor het team.`);
      }
    }
  }

  return { fouten, letop };
}

/** Een getal in woorden naast het werkelijke aantal leggen. */
function telling(tekst, patroon, werkelijk, wat, fouten) {
  if (!werkelijk) return;
  const treffer = new RegExp(`\\b${patroon}\\b`, "i").exec(tekst);
  if (!treffer) return;
  const genoemd = TELWOORD[treffer[1].toLowerCase()];
  if (genoemd && genoemd !== werkelijk) {
    fouten.push({
      onderdeelId: "", titel: "",
      tekst: `De tekst zegt “${treffer[0]}” maar er zijn ${werkelijk} ${wat}.`,
    });
  }
}
