// Tests voor het Leiderschapskompas. Draaien met `npm run test:leiderschap`.
//
// Wat hier wordt bewaakt:
//   - de inhoud: twaalf situaties, vier opties, bestaande bronartikelen;
//   - de balans: elke aanpak heeft evenveel kansen, in meerdere dilemma's;
//   - de regels: eerste en tweede keuze tellen niet dubbel, wisselen is geen
//     oordeel, tijdsdruk vraagt meerdere situaties, gemengd blijft gemengd;
//   - de drie voorbeeldrapporten geven de uitkomst die erbij hoort;
//   - een vastgestelde versie verandert niet stilletjes (vingerafdruk).

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import crypto from "node:crypto";

import { HUIDIGE_VERSIE, VERSIES, versie } from "../src/data/leiderschap/index.js";
import { VOORBEELDEN } from "../src/data/leiderschap/voorbeelden.js";
import {
  aanleidingPast,
  bepaalProfiel,
  bepaalVeranderingen,
  dekking,
  isVolledig,
  maakTelling,
  stelRapportSamen,
  volgendeStap,
  vraagtVervolg,
} from "../src/lib/app/leiderschap/interpretatie.js";

const v = versie(HUIDIGE_VERSIE);
const blogMap = new URL("../src/content/blog/", import.meta.url);

/** Antwoorden waarbij in elke situatie het gevraagde type als eerste (en tweede) keuze staat, voor zover het een optie is. */
function kiesType(typePerSituatie, tweedeZelfde = true) {
  const uit = {};
  for (const s of v.SITUATIES) {
    const gewenst = typePerSituatie[s.id];
    const optie = s.opties.find((o) => o.type === gewenst) || s.opties[0];
    uit[s.id] = { eerste: optie.id, tweede: tweedeZelfde ? optie.id : s.opties.find((o) => o.id !== optie.id).id };
  }
  return uit;
}

test("de inhoud heeft twaalf situaties met elk vier verschillende aanpakken", () => {
  assert.equal(v.SITUATIES.length, 12);
  for (const s of v.SITUATIES) {
    assert.equal(s.opties.length, 4, s.id);
    assert.equal(new Set(s.opties.map((o) => o.type)).size, 4, `${s.id} heeft een aanpak dubbel`);
    assert.deepEqual(s.opties.map((o) => o.id), ["A", "B", "C", "D"], s.id);
    for (const o of s.opties) {
      assert.ok(o.tekst.startsWith("Ik "), `${s.id}${o.id} staat niet in de ik-vorm`);
      assert.ok(o.voordeel && o.afweging, `${s.id}${o.id} mist voordeel of afweging`);
    }
    assert.ok(v.VERANDERINGEN[s.verandering.soort], `${s.id} heeft een onbekende verandering`);
  }
});

test("elk dilemma heeft precies twee situaties", () => {
  for (const d of v.DILEMMAS) {
    assert.equal(v.SITUATIES.filter((s) => s.dilemma === d.id).length, 2, d.id);
  }
});

test("de opties binnen een situatie zijn vergelijkbaar van lengte", () => {
  for (const s of v.SITUATIES) {
    const woorden = s.opties.map((o) => o.tekst.split(/\s+/).length);
    assert.ok(Math.max(...woorden) - Math.min(...woorden) <= 9, `${s.id}: ${woorden.join(", ")} woorden`);
    for (const n of woorden) assert.ok(n >= 7 && n <= 22, `${s.id}: optie van ${n} woorden`);
  }
});

test("elke aanpak heeft evenveel kansen, verspreid over meerdere dilemma's", () => {
  const { rijen } = dekking(v);
  for (const r of rijen) {
    assert.equal(r.kansen, 8, `${r.naam} komt ${r.kansen} keer voor`);
    assert.ok(r.dilemmas >= 4, `${r.naam} komt maar in ${r.dilemmas} dilemma's voor`);
  }
});

test("elke soort verandering komt in vier situaties voor", () => {
  for (const soort of Object.keys(v.VERANDERINGEN)) {
    assert.equal(v.SITUATIES.filter((s) => s.verandering.soort === soort).length, 4, soort);
  }
});

test("elk bronartikel bestaat in het CMS", () => {
  const gebruikt = new Set();
  for (const s of v.SITUATIES) s.bronnen.forEach((b) => gebruikt.add(b));
  for (const t of Object.values(v.TYPEN)) t.artikelen.forEach((b) => gebruikt.add(b));
  v.GEMENGD.artikelen.forEach((b) => gebruikt.add(b));
  for (const slug of gebruikt) {
    assert.ok(v.ARTIKELEN[slug], `${slug} heeft geen titel in ARTIKELEN`);
    assert.ok(fs.existsSync(new URL(`${slug}.md`, blogMap)), `${slug}.md bestaat niet`);
  }
});

test("elke aanpak heeft drie kansen met een uitgewerkte praktijkproef", () => {
  for (const t of v.TYPE_VOLGORDE) {
    const kansen = v.KANSEN.filter((k) => k.type === t);
    assert.equal(kansen.length, 3, t);
    for (const k of kansen) {
      for (const veld of ["titel", "handeling", "teamMerkt", "vraag", "aanleidingTekst"]) assert.ok(k[veld], `${k.id}.${veld}`);
      for (const veld of ["werksituatie", "gedrag", "bijhouden", "collegavraag"]) assert.ok(k.proef[veld], `${k.id}.proef.${veld}`);
    }
  }
});

test("eerste en tweede keuze in dezelfde situatie tellen één keer", () => {
  const antwoorden = kiesType(Object.fromEntries(v.SITUATIES.map((s) => [s.id, "K"])));
  const telling = maakTelling(v, antwoorden);
  assert.equal(telling.K.eerste.length, 8);
  assert.equal(telling.K.tweede.length, 8);
  assert.equal(telling.K.situaties.length, 8, "een situatie mag maar één keer meetellen");
});

test("wie overal hetzelfde type kiest, krijgt die profielnaam", () => {
  for (const t of v.TYPE_VOLGORDE) {
    const antwoorden = kiesType(Object.fromEntries(v.SITUATIES.map((s) => [s.id, t])));
    const profiel = bepaalProfiel(v, maakTelling(v, antwoorden));
    assert.equal(profiel.hoofdtype, t);
    assert.notEqual(profiel.soort, "gemengd");
  }
});

test("een tweede keuze kan het profiel niet maken", () => {
  // Eerste keuzes verspreid, tweede keuze steeds K: dat mag geen koersgever opleveren.
  const antwoorden = {};
  for (const s of v.SITUATIES) {
    const k = s.opties.find((o) => o.type === "K");
    const ander = s.opties.find((o) => o.type !== "K");
    antwoorden[s.id] = { eerste: ander.id, tweede: (k || ander).id };
  }
  const profiel = bepaalProfiel(v, maakTelling(v, antwoorden));
  assert.notEqual(profiel.hoofdtype, "K");
});

test("wisselen van aanpak is op zichzelf geen oordeel", () => {
  const vast = kiesType(Object.fromEntries(v.SITUATIES.map((s) => [s.id, "R"])), true);
  const wissel = kiesType(Object.fromEntries(v.SITUATIES.map((s) => [s.id, "R"])), false);
  const a = stelRapportSamen(v, vast);
  const b = stelRapportSamen(v, wissel);
  assert.equal(a.profiel.naam, b.profiel.naam, "het profiel hangt niet af van wisselen");
  const woorden = /\b(goed|slecht|beter|zwak|sterk|flexibel|star|wispelturig)\b/i;
  for (const w of [...a.veranderingen, ...b.veranderingen]) assert.ok(!woorden.test(w.tekst), w.tekst);
});

test("een uitspraak over tijdsdruk vraagt meerdere situaties met tijdsdruk", () => {
  const tijd = v.SITUATIES.filter((s) => s.verandering.soort === "tijd");
  const antwoorden = kiesType(Object.fromEntries(v.SITUATIES.map((s) => [s.id, "W"])));
  // Eén wissel naar G bij tijdsdruk: geen uitspraak.
  const s1 = tijd[0];
  antwoorden[s1.id] = { ...antwoorden[s1.id], tweede: s1.opties.find((o) => o.type === "G").id };
  let w = bepaalVeranderingen(v, antwoorden).find((x) => x.soort === "tijd");
  assert.equal(w.onderbouwd, false);
  // Twee wissels naar G bij tijdsdruk: wel.
  const s2 = tijd[1];
  antwoorden[s2.id] = { ...antwoorden[s2.id], tweede: s2.opties.find((o) => o.type === "G").id };
  w = bepaalVeranderingen(v, antwoorden).find((x) => x.soort === "tijd");
  assert.equal(w.onderbouwd, true);
  assert.equal(w.naarType, "G");
});

test("de vervolgvraag verschijnt alleen bij tijdelijk zelf ingrijpen", () => {
  const s = v.SITUATIES.find((x) => x.id === "S05");
  assert.equal(vraagtVervolg(s, { eerste: "C", tweede: "C" }), false);
  assert.equal(vraagtVervolg(s, { eerste: "C", tweede: "A" }), true);
});

test("hervatten begint waar je gebleven was", () => {
  assert.deepEqual(volgendeStap(v, {}), { index: 0, deel: "eerste" });
  assert.deepEqual(volgendeStap(v, { S01: { eerste: "A" } }), { index: 0, deel: "tweede" });
  assert.deepEqual(volgendeStap(v, { S01: { eerste: "A", tweede: "B" } }), { index: 1, deel: "eerste" });
  assert.equal(isVolledig(v, {}), false);
  assert.throws(() => stelRapportSamen(v, {}));
});

test("aanleidingen tellen alleen waar ze bedoeld zijn", () => {
  const s = v.SITUATIES.find((x) => x.id === "S05");
  assert.equal(aanleidingPast({ moment: "bleef", typen: ["R"] }, s, { eerste: "C", tweede: "A" }), false);
  assert.equal(aanleidingPast({ moment: "wisselNaar", typen: ["K"] }, s, { eerste: "C", tweede: "A" }), true);
  assert.equal(aanleidingPast({ moment: "eerste", typen: ["K"], waarOptie: "P" }, s, { eerste: "A", tweede: "A" }), false);
});

test("voorbeeld 1: een duidelijk terugkerend type", () => {
  const vb = VOORBEELDEN[0];
  const r = stelRapportSamen(v, vb.antwoorden);
  assert.equal(r.profiel.soort, "enkel");
  assert.equal(r.profiel.hoofdtype, vb.verwacht.hoofdtype);
  assert.equal(r.kansen.length, 3);
  assert.ok(r.onderbouwing.length >= 2 && r.onderbouwing.length <= 3);
  assert.ok(r.veranderingen.every((w) => !w.onderbouwd));
});

test("voorbeeld 2: een terugkerend type met een andere aanpak bij tijdsdruk", () => {
  const vb = VOORBEELDEN[1];
  const r = stelRapportSamen(v, vb.antwoorden);
  assert.equal(r.profiel.hoofdtype, vb.verwacht.hoofdtype);
  const tijd = r.veranderingen.find((w) => w.soort === "tijd");
  assert.equal(tijd.onderbouwd, true);
  assert.equal(tijd.naarType, vb.verwacht.tijdsdrukNaar);
  assert.ok(r.kansen.some((k) => k.type === vb.verwacht.tijdsdrukNaar), "de wissel krijgt een kans");
  assert.ok(r.toelichtingen.some((t) => t.vraag.includes("beslisruimte")), "het antwoord op de vervolgvraag staat erin");
});

test("voorbeeld 3: een gemengd profiel", () => {
  const vb = VOORBEELDEN[2];
  const r = stelRapportSamen(v, vb.antwoorden);
  assert.equal(r.profiel.soort, "gemengd");
  assert.equal(r.profiel.naam, "Jouw leiderschap verschilt per situatie");
  assert.equal(r.perDilemma.length, 6);
  assert.equal(r.veranderingen.find((w) => w.soort === "mandaat").naarType, vb.verwacht.mandaatNaar);
});

test("het rapport bevat geen normen of percentielen", () => {
  for (const vb of VOORBEELDEN) {
    const tekst = JSON.stringify(stelRapportSamen(v, vb.antwoorden));
    assert.ok(!/percentiel|%|norm(groep)?\b|geschikt/i.test(tekst.replace(/geen geschiktheid|oordeel over geschiktheid|Geen normen/gi, "")));
  }
});

test("het rapport is gewone gegevens en verandert niet bij opnieuw berekenen", () => {
  const r = stelRapportSamen(v, VOORBEELDEN[1].antwoorden);
  assert.deepEqual(JSON.parse(JSON.stringify(r)), r);
  assert.deepEqual(stelRapportSamen(v, VOORBEELDEN[1].antwoorden), r);
  assert.equal(r.versie, HUIDIGE_VERSIE);
});

test("een vastgestelde versie verandert niet stilletjes", () => {
  const vingerafdrukken = JSON.parse(
    fs.readFileSync(new URL("../src/data/leiderschap/vingerafdrukken.json", import.meta.url), "utf8")
  );
  for (const [id, inhoud] of Object.entries(VERSIES)) {
    const hash = crypto.createHash("sha256").update(JSON.stringify(inhoud)).digest("hex");
    assert.equal(
      hash,
      vingerafdrukken[id],
      `Versie ${id} is aangepast. Maak een nieuwe versie in plaats van deze te wijzigen; afgeronde rapporten verwijzen ernaar.`
    );
  }
});
