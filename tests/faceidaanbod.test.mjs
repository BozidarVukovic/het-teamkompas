// Wanneer het aanbod voor Face ID langskomt.
//
// Eén keer, en pas vanaf het tweede bezoek. De fout die je hier kunt maken is
// hem te vaak laten komen: een kaart die blijft terugkomen leert mensen
// kaarten wegklikken zonder te lezen, en dan werkt de volgende melding ook
// niet meer.

import test from "node:test";
import assert from "node:assert/strict";

import { magVragen, BEZOEKEN_VOOR_AANBOD } from "../src/lib/app/faceidaanbod.js";

function nepOpslag(start = {}) {
  const data = { ...start };
  return {
    data,
    lees: (s) => (s in data ? data[s] : null),
    schrijf: (s, w) => {
      data[s] = w;
    },
  };
}

test("het eerste bezoek levert geen aanbod op", () => {
  const opslag = nepOpslag();
  assert.equal(magVragen(opslag), false);
});

test("het tweede bezoek wel, en daarna nooit meer", () => {
  const opslag = nepOpslag();
  assert.equal(magVragen(opslag), false);
  assert.equal(magVragen(opslag), true);
  assert.equal(magVragen(opslag), false);
  assert.equal(magVragen(opslag), false);
});

test("wie het al gevraagd kreeg, krijgt het niet opnieuw", () => {
  const opslag = nepOpslag({ "teamkompas.faceid.gevraagd": "ja" });
  assert.equal(magVragen(opslag), false);
  // En de telling loopt dan ook niet verder op.
  assert.equal(opslag.data["teamkompas.faceid.bezoeken"], undefined);
});

test("het moment staat op een uitlegbare waarde", () => {
  // Bij 1 komt het aanbod tussen het invullen van het profiel; bij meer dan
  // een paar bezoeken is iemand al een keer uitgelogd geweest, en dan is het
  // te laat.
  assert.ok(BEZOEKEN_VOOR_AANBOD >= 2 && BEZOEKEN_VOOR_AANBOD <= 3);
});
