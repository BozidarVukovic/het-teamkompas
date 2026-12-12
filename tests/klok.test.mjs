// De klok die bijhoudt waar het wachten op een inloglink vandaan komt.
//
// Niet de tijden zelf worden hier vastgelegd -- die hangen van de dag af --
// maar dat de logregel de twee dingen bevat waar het om draait: de stappen
// met hun duur, en of dit een koude start was.

import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const klok = require("../functions/klok.js");

test("de logregel noemt elke stap met zijn duur", () => {
  klok._herstel();
  const tijd = klok.begin();
  tijd.stap("rem");
  tijd.stap("opzoeken");
  const regel = tijd.regel();

  assert.match(regel, /rem \d+ms/);
  assert.match(regel, /opzoeken \d+ms/);
  assert.match(regel, /totaal \d+ms/);
});

test("de eerste aanroep van een proces heet koud, de volgende niet", () => {
  klok._herstel();
  const eerste = klok.begin();
  assert.equal(eerste.koud, true);
  assert.match(eerste.regel(), /koude start, \d+ms opstarten vooraf/);

  const tweede = klok.begin();
  assert.equal(tweede.koud, false);
  assert.doesNotMatch(tweede.regel(), /koude start/);
});

test("wat erbij gegeven wordt komt achteraan te staan", () => {
  klok._herstel();
  const tijd = klok.begin();
  tijd.stap("versturen");
  assert.match(tijd.regel("bericht abc-123"), /-- bericht abc-123$/);
});

test("zonder stappen blijft de regel bruikbaar", () => {
  klok._herstel();
  assert.match(klok.begin().regel(), /totaal \d+ms/);
});
