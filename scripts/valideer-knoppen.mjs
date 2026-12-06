// Staat er per knoppenrij hoogstens één volle knop?
//
// Uit de analyse van 6 december: de sterkste schermen in de app hebben één
// duidelijke volgende stap, de zwakste bieden er drie naast elkaar aan, even
// groot. Voor wie twijfelt is twee gelijkwaardige knoppen al een keuze te
// veel, en dan wordt er niet gekozen maar weggeklikt.
//
// Wat deze bewaker kan zien is één rij: een blok met className "tk-knoppen".
// Staan daar twee volle knoppen in, dan is er geen hoofdzaak meer. Wat hij
// niet kan zien is of twee kaarten op hetzelfde scherm allebei een volle knop
// hebben -- dat hangt van de toestand af en moet je bekijken. Dat deze
// controle maar de helft dekt, is geen reden om de helft ook niet te hebben:
// de rij is waar de fout het makkelijkst insluipt, want daar staan de knoppen
// naast elkaar in dezelfde regel code.

import fs from "node:fs";
import path from "node:path";

const MAPPEN = ["src/pages/app", "src/components/app"];

/** De klassen van een knop, ook als ze in een sjabloonregel staan. */
const KLASSE = /className=(?:"([^"]*tk-knop[^"]*)"|\{`([^`]*tk-knop[^`]*)`\})/g;

/** Een rand- of tekstknop is secundair. Een sjabloon dat de rand voorwaardelijk
    zet, rekenen we als secundair: dat is precies het patroon waarmee een scherm
    zelf bepaalt wat nu de hoofdzaak is. */
function isVol(klassen) {
  if (klassen.includes("tk-tekstknop")) return false;
  return !klassen.includes("tk-knop-rand");
}

function bestanden(map) {
  if (!fs.existsSync(map)) return [];
  return fs
    .readdirSync(map)
    .filter((n) => n.endsWith(".jsx"))
    .map((n) => path.join(map, n));
}

const fouten = [];

for (const map of MAPPEN) {
  for (const pad of bestanden(map)) {
    const regels = fs.readFileSync(pad, "utf8").split("\n");
    for (let i = 0; i < regels.length; i += 1) {
      if (!regels[i].includes("tk-knoppen")) continue;
      const diepte = regels[i].length - regels[i].trimStart().length;

      // Het blok loopt tot de eerste regel die niet dieper ingesprongen staat.
      const blok = [];
      for (let j = i + 1; j < regels.length; j += 1) {
        const r = regels[j];
        if (r.trim() && r.length - r.trimStart().length <= diepte) break;
        blok.push(r);
      }

      const vol = [...blok.join("\n").matchAll(KLASSE)]
        .map((m) => m[1] || m[2])
        .filter(isVol);

      if (vol.length > 1) {
        fouten.push({ pad, regel: i + 1, aantal: vol.length, klassen: vol });
      }
    }
  }
}

if (fouten.length > 0) {
  console.error("Deze knoppenrijen hebben meer dan één volle knop:");
  for (const f of fouten) {
    console.error(`  ${f.pad}:${f.regel} -- ${f.aantal} volle knoppen`);
    f.klassen.forEach((k) => console.error(`      ${k.replace(/\s+/g, " ").trim()}`));
  }
  console.error("\nGeef er één de nadruk en zet op de andere tk-knop-rand,");
  console.error("of laat het scherm zelf kiezen met een voorwaardelijke rand.");
  process.exit(1);
}

console.log("Knoppen gecontroleerd: elke rij heeft hoogstens één volle knop.");
