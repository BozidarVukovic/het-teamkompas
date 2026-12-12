// De app en de functies moeten het eens zijn over de regio.
//
// Een callable-functie wordt opgezocht op naam én regio. Staan ze niet op
// dezelfde plek, dan komt er geen nette foutmelding maar een "not-found" uit
// een laag waar niemand kijkt. Bij het inloggen betekent dat: je drukt op de
// knop, het scherm zegt dat de mail onderweg is, en er gebeurt niets.
//
// Dat is geen denkbeeldig risico. stuurInloglink is verhuisd naar Europa
// omdat de database daar staat; de aanroep in de app moest handmatig mee.
// Deze controle zorgt dat de volgende verhuizing niet half blijft steken.

import fs from "node:fs";
import path from "node:path";

const STANDAARD = "us-central1";
const FUNCTIEMAP = "functions";
const APPMAPPEN = ["src/lib", "src/pages", "src/components"];

/** Alle .js en .jsx onder een map, zonder node_modules. */
function bestanden(map, uit = []) {
  for (const naam of fs.readdirSync(map, { withFileTypes: true })) {
    if (naam.name === "node_modules") continue;
    const pad = path.join(map, naam.name);
    if (naam.isDirectory()) bestanden(pad, uit);
    else if (/\.(js|jsx|mjs)$/.test(naam.name)) uit.push(pad);
  }
  return uit;
}

// ---------------------------------------------------- waar staan de functies

// Per bestand: welke regio hoort bij welke exportnaam.
const regioVan = new Map();

for (const pad of bestanden(FUNCTIEMAP)) {
  const tekst = fs.readFileSync(pad, "utf8");

  // Een regio die via een const met opties wordt meegegeven.
  const viaConst = new Map();
  for (const m of tekst.matchAll(/const\s+(\w+)\s*=\s*\{[^}]*region:\s*"([^"]+)"/g)) {
    viaConst.set(m[1], m[2]);
  }

  // exports.naam = onCall(...) -- met opties, met een const, of zonder.
  for (const m of tekst.matchAll(/exports\.(\w+)\s*=\s*onCall\(\s*([^,]*),/g)) {
    const [, naam, argument] = m;
    const letterlijk = argument.match(/region:\s*"([^"]+)"/);
    if (letterlijk) regioVan.set(naam, letterlijk[1]);
    else if (viaConst.has(argument.trim())) regioVan.set(naam, viaConst.get(argument.trim()));
    else regioVan.set(naam, STANDAARD);
  }
  // onCall zonder opties: het eerste argument is meteen de functie.
  for (const m of tekst.matchAll(/exports\.(\w+)\s*=\s*onCall\(\s*(?:async)?\s*\(/g)) {
    if (!regioVan.has(m[1])) regioVan.set(m[1], STANDAARD);
  }
}

// ------------------------------------------------- waar zoekt de app ze

const fouten = [];

for (const map of APPMAPPEN) {
  if (!fs.existsSync(map)) continue;
  for (const pad of bestanden(map)) {
    const regels = fs.readFileSync(pad, "utf8").split("\n");

    // De laatst gelezen regio geldt voor de aanroepen eronder; zo staat het
    // in de app ook, telkens een getFunctions vlak boven zijn httpsCallable.
    let regio = null;
    let regioOpRegel = 0;

    regels.forEach((regel, i) => {
      const gf = regel.match(/getFunctions\([^,)]*,\s*"([^"]+)"\s*\)/);
      if (gf) { regio = gf[1]; regioOpRegel = i + 1; return; }
      if (/getFunctions\(\s*\)/.test(regel)) { regio = STANDAARD; regioOpRegel = i + 1; return; }

      const hc = regel.match(/httpsCallable\([^,]+,\s*"(\w+)"\s*\)/);
      if (!hc || regio === null) return;

      const naam = hc[1];
      const hoort = regioVan.get(naam);
      if (!hoort) return; // niet hier gedefinieerd; niets over te zeggen
      if (hoort !== regio) {
        fouten.push(
          `${pad}:${i + 1} roept ${naam} aan in ${regio} (regel ${regioOpRegel}), `
          + `maar die functie draait in ${hoort}.`
        );
      }
    });
  }
}

if (fouten.length > 0) {
  console.error("De app zoekt functies in de verkeerde regio:");
  fouten.forEach((f) => console.error("  " + f));
  console.error("\nPas de regio in de app aan, of die in functions/, zodat ze gelijk zijn.");
  process.exit(1);
}

console.log(`Functieregio's gecontroleerd: ${regioVan.size} functies, app en functies zijn het eens.`);
