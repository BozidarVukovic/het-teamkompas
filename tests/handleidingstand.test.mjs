// Tests voor de regel van een dichtgeklapt handleidingstukje.
//
// Het stukje kan dicht terwijl er tekst in het vak staat die nog niet bewaard
// is. Zegt de regel dat niet, dan denkt iemand dat zijn werk weg is -- of
// erger: hij ververst de pagina en dan is het dat ook.

import test from "node:test";
import assert from "node:assert/strict";

import { sectiestand } from "../src/lib/app/handleidingstand.js";

test("leeg stukje zonder concept: niets te melden", () => {
  const u = sectiestand({ tekst: "", bewaardeTekst: "", concept: "" });
  assert.equal(u.ingevuld, false);
  assert.equal(u.nietBewaard, false);
  assert.equal(u.samenvatting, "");
});

test("leeg stukje met een onaangeraakt concept telt als leeg", () => {
  const c = "Ik werk graag vlot naar een besluit toe.";
  const u = sectiestand({ tekst: c, bewaardeTekst: "", concept: c });
  assert.equal(u.isConcept, true);
  assert.equal(u.ingevuld, false);
  // Niet "Niet bewaard": je hebt nog niets gedaan.
  assert.equal(u.nietBewaard, false);
  // En de regel toont de suggestie niet alsof hij van jou is.
  assert.equal(u.samenvatting, "");
});

test("concept aangepast maar nog niet bewaard: dat moet je zien", () => {
  const c = "Ik werk graag vlot naar een besluit toe.";
  const u = sectiestand({ tekst: `${c} En ik zeg het als iets te lang duurt.`, bewaardeTekst: "", concept: c });
  assert.equal(u.isConcept, false);
  assert.equal(u.nietBewaard, true);
  assert.match(u.samenvatting, /te lang duurt/);
});

test("bewaard en onveranderd: een vinkje en je eigen zin", () => {
  const u = sectiestand({ tekst: "Mijn zin.", bewaardeTekst: "Mijn zin.", concept: "" });
  assert.equal(u.ingevuld, true);
  assert.equal(u.nietBewaard, false);
  assert.equal(u.samenvatting, "Mijn zin.");
});

test("bewaard en daarna bijgewerkt: de regel toont het nieuwe", () => {
  const u = sectiestand({ tekst: "Mijn nieuwe zin.", bewaardeTekst: "Mijn zin.", concept: "" });
  assert.equal(u.ingevuld, true);
  assert.equal(u.nietBewaard, true);
  assert.equal(u.samenvatting, "Mijn nieuwe zin.");
});

test("alleen spaties erbij is geen wijziging", () => {
  const u = sectiestand({ tekst: "  Mijn zin.  ", bewaardeTekst: "Mijn zin.", concept: "" });
  assert.equal(u.nietBewaard, false);
});

test("leeggemaakt na bewaren telt wel als wijziging", () => {
  const u = sectiestand({ tekst: "", bewaardeTekst: "Mijn zin.", concept: "" });
  assert.equal(u.nietBewaard, true);
  // Wat er bewaard is, blijft in de regel staan tot je het leeg bewaart.
  assert.equal(u.samenvatting, "Mijn zin.");
});

test("regelafbrekingen worden één regel", () => {
  const u = sectiestand({ tekst: "Eerste zin.\n\nTweede zin.", bewaardeTekst: "Eerste zin.\n\nTweede zin." });
  assert.equal(u.samenvatting, "Eerste zin. Tweede zin.");
});

test("zonder argumenten stort hij niet in", () => {
  const u = sectiestand();
  assert.equal(u.ingevuld, false);
  assert.equal(u.nietBewaard, false);
});
