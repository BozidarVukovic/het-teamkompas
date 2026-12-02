/* De meetlat voor de adviesmotor.
 *
 * Op één ochtend heb ik vier meetscriptjes geschreven en alle vier weer
 * weggegooid: één om de herhaling per situatie te meten, één om de
 * contrastdekking te tellen, één om die opnieuw te tellen na het schrijven van
 * nieuwe teksten, en één om te controleren of die er ook echt uit kwamen. Dat
 * is het signaal dat het geen wegwerpwerk is.
 *
 * Dit is wat die vier hadden moeten zijn: één commando dat vijftig verzonnen
 * profielparen door alle situaties haalt en zegt hoe de motor ervoor staat.
 * Het is geen validator -- er gaat niets stuk, en het draait niet mee in de
 * build. Het is een meetlat, en die is er om twee metingen naast elkaar te
 * kunnen leggen.
 *
 *   npm run meet:advies              de cijfers van nu
 *   npm run meet:advies -- --vastleggen    leg deze meting vast als ijkpunt
 *
 * Met een vastgelegd ijkpunt toont elke volgende meting het verschil. Zonder
 * meetlat is "het voelt beter" het enige wat er over een wijziging te zeggen
 * valt, en dat is precies niet genoeg om een taalmodel mee te beoordelen.
 *
 * De profielen hierin zijn verzonnen en worden ter plekke gegenereerd. Er komt
 * geen enkel echt profiel aan te pas -- net als in testpersonen.js, en om
 * dezelfde reden.
 */

import fs from "node:fs";
import { steltAdviesSamen, MAX_BLOKKEN } from "../src/lib/app/advies/regels.js";
import { SITUATIES } from "../src/data/app/situaties.js";
import { BEHOEFTEN } from "../src/data/app/adviesblokken.js";

const IJKPUNT = "scripts/meetlat-advies.json";
const AANTAL_PAREN = 50;

const situaties = (Array.isArray(SITUATIES) ? SITUATIES : Object.values(SITUATIES)).filter((s) => s && s.id);
const kenmerkIds = Object.keys(BEHOEFTEN);
const optiesVan = (id) => Object.keys(BEHOEFTEN[id]);

/* Een eigen generator in plaats van Math.random: twee metingen van dezelfde
   code horen hetzelfde uit te komen, anders meet je de dobbelsteen. */
function teller(zaad) {
  let n = zaad;
  return () => {
    n = (n * 1103515245 + 12345) % 2147483648;
    return n / 2147483648;
  };
}

/**
 * Vijftig paren die samen het veld afdekken dat de opdracht noemt: gelijke
 * profielen, sterk verschillende, en gevallen waarin informatie ontbreekt.
 */
function maakParen() {
  const volgende = teller(20261202);
  const waarde = (id) => optiesVan(id)[Math.floor(volgende() * optiesVan(id).length)];
  const profiel = (bron = "user_confirmation", hoeveel = kenmerkIds.length) =>
    kenmerkIds.slice(0, hoeveel).map((id) => ({ kenmerkId: id, waarde: waarde(id), bron }));

  const paren = [];

  // Twee uitersten, met de hand: identiek en zo ver mogelijk uit elkaar.
  const zelfde = profiel();
  paren.push({ naam: "identieke profielen", mijn: zelfde, hun: zelfde.map((k) => ({ ...k })) });
  paren.push({
    naam: "tegenovergestelde profielen",
    mijn: kenmerkIds.map((id) => ({ kenmerkId: id, waarde: optiesVan(id)[0], bron: "user_confirmation" })),
    hun: kenmerkIds.map((id) => ({ kenmerkId: id, waarde: optiesVan(id)[optiesVan(id).length - 1], bron: "user_confirmation" })),
  });

  // Ontbrekende informatie: de ander heeft niets, één ding, of een handvol.
  paren.push({ naam: "de ander deelde niets", mijn: profiel(), hun: [] });
  for (const hoeveel of [1, 2, 3]) {
    paren.push({ naam: `de ander deelde ${hoeveel}`, mijn: profiel(), hun: profiel("user_confirmation", hoeveel) });
  }
  paren.push({ naam: "ik deelde niets", mijn: [], hun: profiel() });

  // Alles afgeleid: een toegevoegd profiel dat niemand heeft bevestigd.
  paren.push({ naam: "alles afgeleid", mijn: profiel(), hun: profiel("insights_discovery") });

  while (paren.length < AANTAL_PAREN) {
    const krap = volgende() < 0.25;
    paren.push({
      naam: `paar ${paren.length + 1}`,
      mijn: profiel("user_confirmation"),
      hun: profiel(volgende() < 0.3 ? "insights_discovery" : "user_confirmation",
        krap ? 4 + Math.floor(volgende() * 5) : kenmerkIds.length),
    });
  }
  return paren;
}

function meet() {
  const paren = maakParen();
  const uit = {
    paren: paren.length,
    situaties: situaties.length,
    adviezen: 0,
    zonderBlokken: 0,
    blokken: 0,
    contrastblokken: 0,
    zonderUitleg: 0,
    perKenmerk: Object.fromEntries(kenmerkIds.map((id) => [id, { contrast: 0, behoefte: 0 }])),
    uniekPerPaar: [],
    uitgeputNa: [],
  };

  for (const paar of paren) {
    const gezien = new Set();
    let uitgeput = null;

    situaties.forEach((s, i) => {
      const advies = steltAdviesSamen({
        mijnKenmerken: paar.mijn,
        hunKenmerken: paar.hun,
        hunHandleiding: [],
        situatieId: s.id,
        naamAnder: "Testpersoon",
      });
      uit.adviezen += 1;
      const blokken = advies.blokken || [];
      if (blokken.length === 0) {
        uit.zonderBlokken += 1;
        return;
      }

      const nieuw = blokken.filter((b) => !gezien.has(b.kenmerkId));
      if (uitgeput === null && nieuw.length === 0 && i > 0) uitgeput = i + 1;

      for (const b of blokken) {
        uit.blokken += 1;
        gezien.add(b.kenmerkId);
        if (b.soort === "contrast") uit.contrastblokken += 1;
        if (uit.perKenmerk[b.kenmerkId]) uit.perKenmerk[b.kenmerkId][b.soort === "contrast" ? "contrast" : "behoefte"] += 1;
        if (!b.waarom) uit.zonderUitleg += 1;
      }
    });

    if (gezien.size) uit.uniekPerPaar.push(gezien.size);
    uit.uitgeputNa.push(uitgeput);
  }

  const gemiddeld = (lijst) => (lijst.length ? lijst.reduce((a, b) => a + b, 0) / lijst.length : 0);
  const uitgeput = uit.uitgeputNa.filter((n) => n !== null);

  return {
    paren: uit.paren,
    situaties: uit.situaties,
    adviezen: uit.adviezen,
    adviezenZonderBlokken: uit.zonderBlokken,
    blokken: uit.blokken,
    contrastblokken: uit.contrastblokken,
    aandeelContrast: uit.blokken ? uit.contrastblokken / uit.blokken : 0,
    blokkenZonderUitleg: uit.zonderUitleg,
    uniekeBlokkenPerPaar: Number(gemiddeld(uit.uniekPerPaar).toFixed(2)),
    parenDieUitgeputRaken: uitgeput.length,
    gemiddeldUitgeputNa: uitgeput.length ? Number(gemiddeld(uitgeput).toFixed(1)) : null,
    perKenmerk: uit.perKenmerk,
  };
}

/* ------------------------------------------------------------ rapport */

const procent = (deel) => `${(deel * 100).toFixed(1)}%`;
const nu = meet();

console.log(`\nDe meetlat van de adviesmotor`);
console.log(`${nu.paren} verzonnen paren × ${nu.situaties} situaties = ${nu.adviezen} adviezen\n`);

console.log(`Blokken in totaal            ${nu.blokken}`);
console.log(`Daarvan over jullie samen    ${nu.contrastblokken} — ${procent(nu.aandeelContrast)}  (de rest beschrijft alleen de ander)`);
console.log(`Adviezen zonder enig blok    ${nu.adviezenZonderBlokken}  (niets gedeeld om op te rusten)`);
console.log(`Blokken zonder uitleg        ${nu.blokkenZonderUitleg}  (de uitklap blijft daar leeg)`);
console.log(`\nHet plafond`);
console.log(`Verschillende punten per paar   ${nu.uniekeBlokkenPerPaar} gemiddeld, bij ${MAX_BLOKKEN} per advies`);
console.log(`Paren die uitgeput raken        ${nu.parenDieUitgeputRaken} van ${nu.paren}`);
if (nu.gemiddeldUitgeputNa) {
  console.log(`Gemiddeld niets nieuws meer na  ${nu.gemiddeldUitgeputNa} vragen over dezelfde collega`);
}

console.log(`\nPer kenmerk: hoe vaak zegt het iets over jullie samen?`);
const rijen = Object.entries(nu.perKenmerk)
  .map(([id, t]) => ({ id, ...t, totaal: t.contrast + t.behoefte }))
  .filter((r) => r.totaal > 0)
  .sort((a, b) => (a.contrast / a.totaal) - (b.contrast / b.totaal));
for (const r of rijen) {
  const deel = r.contrast / r.totaal;
  const balk = "█".repeat(Math.round(deel * 20)).padEnd(20, "·");
  console.log(`  ${r.id.padEnd(16)} ${balk} ${procent(deel).padStart(6)}  (${r.contrast}/${r.totaal})`);
}
const nooit = kenmerkIds.filter((id) => nu.perKenmerk[id].contrast + nu.perKenmerk[id].behoefte === 0);
if (nooit.length) console.log(`\n  Nooit in een advies verschenen: ${nooit.join(", ")}`);

/* ------------------------------------------------- vergelijken of vastleggen */

if (process.argv.includes("--vastleggen")) {
  fs.writeFileSync(IJKPUNT, `${JSON.stringify(nu, null, 2)}\n`);
  console.log(`\nVastgelegd als ijkpunt in ${IJKPUNT}.`);
} else if (fs.existsSync(IJKPUNT)) {
  const toen = JSON.parse(fs.readFileSync(IJKPUNT, "utf8"));
  const velden = [
    ["aandeelContrast", "aandeel over jullie samen", (v) => procent(v)],
    ["uniekeBlokkenPerPaar", "verschillende punten per paar", String],
    ["blokkenZonderUitleg", "blokken zonder uitleg", String],
    ["adviezenZonderBlokken", "adviezen zonder blok", String],
    ["parenDieUitgeputRaken", "paren die uitgeput raken", String],
  ];
  const verschillen = velden.filter(([veld]) => toen[veld] !== nu[veld]);
  console.log(`\nTen opzichte van het ijkpunt`);
  if (verschillen.length === 0) {
    console.log(`  Niets veranderd.`);
  } else {
    for (const [veld, naam, toon] of verschillen) {
      const op = typeof nu[veld] === "number" && nu[veld] > toen[veld] ? "omhoog" : "omlaag";
      console.log(`  ${naam}: ${toon(toen[veld])} → ${toon(nu[veld])}  (${op})`);
    }
    console.log(`\n  Leg de nieuwe stand vast met: npm run meet:advies -- --vastleggen`);
  }
} else {
  console.log(`\nEr is nog geen ijkpunt. Leg deze meting vast met: npm run meet:advies -- --vastleggen`);
}
console.log();
