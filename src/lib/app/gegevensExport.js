// Je gegevens in een bestand dat je kunt openen.
//
// Dit was een JSON-bestand. Technisch de juiste keuze -- het is compleet en
// machineleesbaar -- maar wie bij "meenemen wat van jou is" klikt, krijgt een
// bestand waar zijn computer niets mee doet. Dennis, bij het testen: "Ja, niet
// openen."
//
// Dus maken we er een pagina van. HTML opent in elke browser, is op elke
// telefoon te lezen, en gaat met Cmd+P naar PDF zonder dat wij een
// PDF-bibliotheek hoeven mee te leveren. De JSON blijft bestaan voor wie zijn
// gegevens echt wil meenemen naar iets anders; dat is wat de AVG bedoelt met
// overdraagbaarheid.

import { kenmerk, optieVan, BRONNEN } from "../../data/app/kenmerken.js";
import { SECTIES } from "../../data/app/handleiding.js";
import { situatie } from "../../data/app/situaties.js";

const veilig = (tekst) =>
  String(tekst == null ? "" : tekst)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

/** Een datum zoals je hem voorleest, niet zoals de database hem bewaart. */
export function datum(waarde) {
  if (!waarde) return "";
  // Firestore geeft een Timestamp, een export geeft een string, en soms staat
  // er niets bruikbaars. Alle drie mogen hier binnenkomen.
  const d =
    typeof waarde === "object" && waarde !== null && typeof waarde.seconds === "number"
      ? new Date(waarde.seconds * 1000)
      : new Date(waarde);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" });
}

const bronLabel = (bron) => {
  const b = BRONNEN.find((x) => x.id === bron);
  return b ? b.label : "Zelf ingevuld";
};

const bevestigingLabel = (bevestigd) => {
  if (bevestigd === "sterk") return "door jou bevestigd";
  if (bevestigd === "soms") return "bevestigd met een voorbehoud";
  if (bevestigd === "nee") return "door jou weggestreept";
  return "nog niet nagelopen";
};

function teamnaam(lidmaatschap) {
  if (!lidmaatschap) return "een team";
  return lidmaatschap.teamNaam || lidmaatschap.teamId || "een team";
}

/** De twaalf punten, in de volgorde waarin ze op het scherm staan. */
function puntenLijst(gegevens) {
  const perId = {};
  (gegevens.kenmerken || []).forEach((k) => {
    if (k && k.kenmerkId) perId[k.kenmerkId] = k;
  });

  const teams = (gegevens.gebruiker && gegevens.gebruiker.lidmaatschappen) || [];
  const naamVanSleutel = {};
  teams.forEach((l) => {
    naamVanSleutel[`${l.orgId}/${l.teamId}`] = teamnaam(l);
  });

  return Object.keys(perId)
    .map((id) => {
      const k = perId[id];
      const def = kenmerk(id);
      const optie = optieVan(id, k.waarde);
      if (!def) return null;
      const gedeeldMet = (k.gedeeldMet || [])
        .map((s) => naamVanSleutel[s] || s)
        .filter(Boolean);
      return {
        label: def.label,
        zin: optie ? optie.deelbaarAls : "(geen antwoord)",
        bron: bronLabel(k.bron),
        bevestigd: bevestigingLabel(k.bevestigd),
        gedeeld: gedeeldMet.length ? `gedeeld met ${gedeeldMet.join(", ")}` : "niet gedeeld",
      };
    })
    .filter(Boolean);
}

function blok(titel, inhoud) {
  if (!inhoud) return "";
  return `<section><h2>${veilig(titel)}</h2>${inhoud}</section>`;
}

/**
 * Alles wat er van iemand bewaard wordt, als een pagina die je kunt openen.
 *
 * Wat er niet in staat, staat er ook niet in de database: dit is dezelfde
 * inhoud als het JSON-bestand, alleen voorgelezen.
 */
export function alsLeesbarePagina(gegevens, { naam = "", email = "" } = {}) {
  const g = gegevens || {};
  const teams = (g.gebruiker && g.gebruiker.lidmaatschappen) || [];
  const punten = puntenLijst(g);

  const wieJeBent = `<dl>
    <dt>Naam</dt><dd>${veilig(naam || (g.gebruiker && g.gebruiker.naam) || "")}</dd>
    <dt>E-mailadres</dt><dd>${veilig(email || (g.gebruiker && g.gebruiker.email) || "")}</dd>
    ${g.gebruiker && g.gebruiker.functie ? `<dt>Functie</dt><dd>${veilig(g.gebruiker.functie)}</dd>` : ""}
    <dt>Teams</dt><dd>${teams.length ? veilig(teams.map(teamnaam).join(", ")) : "geen"}</dd>
  </dl>`;

  const puntenHtml = punten.length
    ? `<table>
        <tr><th>Punt</th><th>Jouw antwoord</th><th>Herkomst</th><th>Zichtbaarheid</th></tr>
        ${punten
          .map(
            (p) =>
              `<tr><td>${veilig(p.label)}</td><td>${veilig(p.zin)}</td><td>${veilig(
                `${p.bron}, ${p.bevestigd}`
              )}</td><td>${veilig(p.gedeeld)}</td></tr>`
          )
          .join("")}
      </table>`
    : "<p>Je hebt nog geen punten ingevuld.</p>";

  const secties = SECTIES.map((s) => {
    const stuk = (g.handleiding || {})[s.id];
    if (!stuk || !stuk.tekst) return "";
    return `<h3>${veilig(s.titel)}</h3><p>${veilig(stuk.tekst)}</p>`;
  }).join("");

  const sessies = (g.adviessessies || []).length
    ? `<p>Je hebt ${(g.adviessessies || []).length} keer advies opgevraagd. Hierbij is vastgelegd
       wanneer en bij welke situatie, nooit over wie het ging of wat er stond.</p>
       <ul>${(g.adviessessies || [])
         .map((s) => {
           const sit = situatie(s.situatieId);
           const wanneer = datum(s.opgevraagdOp);
           return `<li>${veilig(sit ? sit.label : s.situatieId || "onbekend")}${
             wanneer ? ` &middot; ${veilig(wanneer)}` : ""
           }${s.bruikbaar === true ? " &middot; je vond het bruikbaar" : ""}${
             s.bruikbaar === false ? " &middot; je vond het niet bruikbaar" : ""
           }</li>`;
         })
         .join("")}</ul>`
    : "";

  const experimenten = (g.experimenten || []).length
    ? `<ul>${(g.experimenten || [])
        .map(
          (e) =>
            `<li>${veilig(e.actie || "")}${e.uitkomst ? ` &middot; ${veilig(e.uitkomst)}` : ""}</li>`
        )
        .join("")}</ul>`
    : "";

  const reflecties = (g.reflecties || []).length
    ? `<ul>${(g.reflecties || [])
        .map((r) => `<li>${veilig(r.terugblik || "")}</li>`)
        .join("")}</ul>`
    : "";

  return `<!doctype html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Mijn Teamkompas: mijn gegevens</title>
<style>
  body { max-width: 46em; margin: 0 auto; padding: 32px 20px 64px; background: #fff; color: #182430;
         font-family: Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; }
  h1 { font-size: 1.7rem; margin: 0 0 4px; }
  h2 { font-size: 1.15rem; margin: 36px 0 10px; padding-top: 14px; border-top: 1px solid #d9e1e8; }
  h3 { font-size: 1rem; margin: 20px 0 2px; }
  p, li, dd { color: #38505f; }
  dl { display: grid; grid-template-columns: 11em 1fr; gap: 2px 12px; margin: 0; }
  dt { font-weight: 500; color: #182430; }
  dd { margin: 0; }
  table { border-collapse: collapse; width: 100%; margin-top: 8px; font-size: .95rem; }
  th, td { text-align: left; vertical-align: top; padding: 8px 10px; border-bottom: 1px solid #e4eaef; }
  th { color: #182430; font-weight: 500; }
  .voet { margin-top: 40px; font-size: .9rem; color: #60727f; }
  @media print { body { padding: 0; } h2 { break-after: avoid; } }
</style>
</head>
<body>
<h1>Mijn gegevens</h1>
<p>Alles wat Mijn Teamkompas van je bewaart, op ${veilig(datum(g.geexporteerdOp) || datum(new Date().toISOString()))}.</p>
${blok("Wie je bent", wieJeBent)}
${blok("Je twaalf punten", puntenHtml)}
${blok("Je handleiding", secties || "<p>Je hebt nog niets in je handleiding geschreven.</p>")}
${blok("Advies dat je hebt opgevraagd", sessies)}
${blok("Je experimenten", experimenten)}
${blok("Waar je op terugkeek", reflecties)}
<p class="voet">Deze pagina kun je opslaan of printen. Wil je je gegevens meenemen naar een ander
systeem, download ze dan als JSON-bestand; daarin staat precies hetzelfde, maar dan in een vorm
die software kan lezen.</p>
</body>
</html>`;
}
