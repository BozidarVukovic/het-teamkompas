// Maakt overzicht-artikelen.csv: datum, titel, slug en bronvermelding van elk blogartikel.
// Gebruik: node scripts/maak-overzicht-artikelen.mjs
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const map = "src/content/blog";
const veld = (fm, k) => (fm.match(new RegExp(`^${k}:\\s*(.+)$`, "m"))?.[1] ?? "").trim().replace(/^"|"$/g, "");
const cel = (s) => `"${String(s).replace(/"/g, '""')}"`;

const regels = readdirSync(map)
  .filter((f) => f.endsWith(".md"))
  .map((f) => {
    const tekst = readFileSync(join(map, f), "utf8");
    const fm = tekst.split("---")[1] ?? "";
    const bron = (tekst.match(/^\*Bron:?([\s\S]+?)\*\s*$/m)?.[1] ?? "").replace(/\s+/g, " ").trim();
    return [veld(fm, "date"), veld(fm, "title"), f.replace(/\.md$/, ""), bron];
  })
  .sort((a, b) => a[0].localeCompare(b[0]));

const csv = [["datum", "titel", "slug", "bron"], ...regels].map((r) => r.map(cel).join(";")).join("\n");
writeFileSync("overzicht-artikelen.csv", "\uFEFF" + csv, "utf8");
console.log(`${regels.length} artikelen, waarvan ${regels.filter((r) => r[3]).length} met bronvermelding.`);
