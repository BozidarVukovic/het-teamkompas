// Een controle die bij elke build meedraait: geen enkele knop in de app mag
// stil falen. Dit gat kostte negen plekken; een script is goedkoper dan het
// nog een keer ontdekken.
//
// De regel: elk `finally {` in de app-schermen hoort een `catch` boven zich te
// hebben binnen hetzelfde try-blok. Zo niet, dan verdwijnt de fout in de
// console en ziet de gebruiker alleen een knop die weer aangaat.

import fs from "node:fs";
import path from "node:path";

const MAPPEN = ["src/pages/app", "src/components/app"];
const fouten = [];

for (const map of MAPPEN) {
  for (const naam of fs.readdirSync(map)) {
    if (!naam.endsWith(".jsx") && !naam.endsWith(".js")) continue;
    const pad = path.join(map, naam);
    const regels = fs.readFileSync(pad, "utf8").split("\n");

    regels.forEach((regel, i) => {
      if (!/^\s*\}\s*finally\s*\{/.test(regel)) return;
      // Kijk terug tot het bijbehorende try; staat er geen catch tussen, dan
      // wordt de fout genegeerd.
      let heeftCatch = false;
      for (let j = i; j >= 0 && j > i - 60; j--) {
        if (/^\s*\}\s*catch\b/.test(regels[j])) heeftCatch = true;
        if (/\btry\s*\{/.test(regels[j])) break;
      }
      if (!heeftCatch) fouten.push(`${pad}:${i + 1}`);
    });
  }
}

// Tweede regel: een bevestiging die meetelt wat er tijdens het werk gebeurde,
// moet een functie zijn.
//
// `voerUit("...", async () => { gelukt += 1; }, `${gelukt} staan klaar.`)` ziet
// er goed uit, maar die derde regel is gewoon een argument: JavaScript bouwt de
// tekst op vóór de functie ernaast heeft gedraaid. De melding zei daardoor
// altijd "0 adressen staan klaar", ook als er elf bewaard waren -- en de namen
// van wat misging kwamen nooit in beeld. Met `() =>` wordt de tekst pas
// achteraf opgebouwd.
//
// Alleen namen die in de body veranderen tellen mee. Een melding met een naam
// die al vaststaat voordat de actie begint, zoals `${pl.naam} is verwijderd`,
// is gewoon goed.
const teVroeg = [];

for (const map of MAPPEN) {
  for (const naam of fs.readdirSync(map)) {
    if (!naam.endsWith(".jsx") && !naam.endsWith(".js")) continue;
    const pad = path.join(map, naam);
    const regels = fs.readFileSync(pad, "utf8").split("\n");

    regels.forEach((regel, i) => {
      // Het einde van de functie die het werk doet, met een argument erachter.
      if (!/^\s*\},\s*$/.test(regel)) return;
      const melding = regels.slice(i + 1, i + 4).join("\n");
      if (!/`[^`]*\$\{/.test(melding)) return;
      if (/=>/.test(melding)) return;

      // Terug naar het begin van de aanroep, en kijken wat daar verandert.
      let begin = -1;
      for (let j = i; j >= 0 && j > i - 80; j--) {
        if (/voer[A-Za-z]*Uit\(/.test(regels[j])) { begin = j; break; }
      }
      if (begin < 0) return;
      const body = regels.slice(begin, i + 1).join("\n");
      const verandert = new Set();
      for (const m of body.matchAll(/(\w+)\s*(?:\+=|\+\+)|(\w+)\.push\(/g)) {
        verandert.add(m[1] || m[2]);
      }
      if ([...verandert].some((naam) => new RegExp(`\\$\\{[^}]*\\b${naam}\\b`).test(melding))) {
        teVroeg.push(`${pad}:${i + 2}`);
      }
    });
  }
}

if (teVroeg.length > 0) {
  console.error("Deze bevestigingen worden opgebouwd voordat het werk gedaan is:");
  teVroeg.forEach((f) => console.error("  " + f));
  console.error("\nZet er `() =>` voor, zodat de tekst achteraf wordt gemaakt.");
  process.exit(1);
}

if (fouten.length > 0) {
  console.error("Deze plekken vangen een fout op zonder er iets mee te doen:");
  fouten.forEach((f) => console.error("  " + f));
  console.error("\nGebruik useActie() of vang de fout op en toon een melding.");
  process.exit(1);
}

console.log(`Foutafhandeling gecontroleerd in ${MAPPEN.join(" en ")}: geen stille mislukkingen, geen te vroeg opgebouwde bevestigingen.`);
