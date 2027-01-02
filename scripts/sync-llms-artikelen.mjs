// scripts/sync-llms-artikelen.mjs
// Houdt de sectie "## Artikelen" in public/llms.txt gelijk aan de artikelen in
// src/content/blog. Artikelen met een datum in de toekomst staan ingepland en
// horen er nog niet in; zodra hun datum is bereikt komen ze er bij de
// eerstvolgende build vanzelf bij.
//
// Per categorie worden de nieuwste artikelen opgenomen, zodat llms.txt een
// leesbare wegwijzer blijft en geen tweede sitemap wordt.
//
// Draait automatisch mee met `npm run build`.

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const blogDir = path.join(__dirname, "../src/content/blog");
const llmsPath = path.join(__dirname, "../public/llms.txt");
const BASE = "https://www.mijnteamkompas.nl/blog/";
const PER_CATEGORIE = 10;

const START = "## Artikelen";
const EIND = "## Contact";

const vandaag = new Date();
vandaag.setHours(23, 59, 59, 999);

const veld = (tekst, naam) =>
  (tekst.match(new RegExp(`^${naam}:\\s*(.+)$`, "m")) || [])[1]?.trim().replace(/^"|"$/g, "") || "";

const artikelen = fs
  .readdirSync(blogDir)
  .filter((naam) => naam.endsWith(".md"))
  .map((naam) => {
    const raw = fs.readFileSync(path.join(blogDir, naam), "utf-8");
    const datum = veld(raw, "date");
    return {
      slug: naam.replace(/\.md$/, ""),
      titel: veld(raw, "title"),
      categorie: veld(raw, "category") || "Overig",
      datum,
      tijd: Date.parse(datum),
    };
  })
  .filter((a) => a.titel && !Number.isNaN(a.tijd) && a.tijd <= vandaag.getTime())
  .sort((a, b) => b.tijd - a.tijd);

const perCategorie = new Map();
for (const artikel of artikelen) {
  if (!perCategorie.has(artikel.categorie)) perCategorie.set(artikel.categorie, []);
  perCategorie.get(artikel.categorie).push(artikel);
}

const categorieen = [...perCategorie.keys()].sort((a, b) =>
  a.localeCompare(b, "nl"),
);

const regels = [
  START,
  "",
  `Mijn Teamkompas publiceert dagelijks een artikel over samenwerking, leiderschap en verandering. Hieronder per thema de meest recente artikelen. Het volledige overzicht van ${artikelen.length} artikelen staat op https://www.mijnteamkompas.nl/inspiratie`,
  "",
];

for (const categorie of categorieen) {
  regels.push(`### ${categorie}`, "");
  for (const artikel of perCategorie.get(categorie).slice(0, PER_CATEGORIE)) {
    regels.push(`- ${artikel.titel}: ${BASE}${artikel.slug}`);
  }
  regels.push("");
}

const huidig = fs.readFileSync(llmsPath, "utf-8");
const eindIndex = huidig.indexOf(EIND);

if (eindIndex === -1) {
  console.error(`sync-llms-artikelen: sectie "${EIND}" niet gevonden in llms.txt.`);
  process.exit(1);
}

const startIndex = huidig.indexOf(START);
const voor = (startIndex === -1 ? huidig.slice(0, eindIndex) : huidig.slice(0, startIndex)).replace(
  /\s+$/,
  "\n\n",
);
const nieuw = voor + regels.join("\n").replace(/\s+$/, "\n\n") + huidig.slice(eindIndex);

if (nieuw !== huidig) {
  fs.writeFileSync(llmsPath, nieuw);
  console.log(
    `llms.txt bijgewerkt: ${categorieen.length} thema's, ${artikelen.length} gepubliceerde artikelen.`,
  );
} else {
  console.log("llms.txt was al actueel.");
}
