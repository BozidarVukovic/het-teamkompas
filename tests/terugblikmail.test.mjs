// De mail die één keer terugkomt op een experiment.
//
// Wat hier te bewaken valt is de toon en wat er wel en niet in staat. Een
// herinnering aan iets wat je met jezelf afsprak, mag niet lezen als een
// aanmaning, en er hoort niets in te staan over een collega.

import test from "node:test";
import assert from "node:assert/strict";

import terugblikmail from "../functions/terugblikmail.js";

const { mailtekst, LOOPTIJD_DAGEN } = terugblikmail;

const ACTIE = "Vraag eerst of het nu uitkomt, voordat je begint over wat je wilt bespreken.";

test("de eigen woorden staan erin, letterlijk", () => {
  const { plat, html } = mailtekst({ voornaam: "Dennis", actie: ACTIE });
  assert.ok(plat.includes(ACTIE));
  assert.ok(html.includes(ACTIE));
});

test("er wordt niet gevraagd of het gelukt is", () => {
  // Geen streep, geen score, geen volgehouden; zie de kop van experimenten.js.
  const { plat } = mailtekst({ voornaam: "Dennis", actie: ACTIE });
  for (const woord of ["gelukt", "volgehouden", "score", "gehaald", "gefaald"]) {
    assert.ok(!plat.toLowerCase().includes(woord), `"${woord}" hoort hier niet in te staan`);
  }
});

test("er staat dat dit de enige mail hierover is", () => {
  // Anders leest één herinnering als het begin van een reeks.
  const { plat } = mailtekst({ actie: ACTIE });
  assert.ok(plat.includes("enige mail"));
});

test("zonder voornaam blijft de aanhef kloppen", () => {
  const { plat } = mailtekst({ actie: ACTIE });
  assert.ok(plat.startsWith("Hoi,"), plat.slice(0, 20));
});

test("tekst met een punthaak erin blijft tekst", () => {
  const { html } = mailtekst({ actie: 'Zeg "nee" als <het> niet past' });
  assert.ok(!html.includes("<het>"), "dit hoort geschermd te worden");
  assert.ok(html.includes("&lt;het&gt;"));
});

test("de looptijd is dezelfde dertig dagen als in de app", () => {
  assert.equal(LOOPTIJD_DAGEN, 30);
});
