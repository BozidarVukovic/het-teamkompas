// Of de app doorheeft dat iemand op een telefoon zit.
//
// Het gaat hier om één gevolg: op een beheerde werktelefoon lukt het kiezen van
// een pdf niet, en dan hoort het scherm dat te zeggen in plaats van iemand een
// kwartier te laten zoeken. Fout naar de veilige kant is een tablet die de
// waarschuwing ook krijgt; fout naar de verkeerde kant is een laptop met
// aanraakscherm die hem krijgt terwijl uploaden er prima werkt.

import test from "node:test";
import assert from "node:assert/strict";
import { isTelefoon, TELEFOONBREEDTE } from "../src/lib/app/toestel.js";

const venster = ({ breed, coarse = true, touchPoints = 0 }) => ({
  innerWidth: breed,
  matchMedia: (vraag) => ({ matches: vraag.includes("coarse") ? coarse : false }),
  navigator: { maxTouchPoints: touchPoints },
});

test("een telefoon: smal scherm en aanraakbediening", () => {
  assert.equal(isTelefoon(venster({ breed: 390 })), true);
  assert.equal(isTelefoon(venster({ breed: TELEFOONBREEDTE })), true);
});

test("een laptop met aanraakscherm is geen telefoon", () => {
  // Breed genoeg om een bestandskiezer te hebben die werkt.
  assert.equal(isTelefoon(venster({ breed: 1440 })), false);
  assert.equal(isTelefoon(venster({ breed: TELEFOONBREEDTE + 1 })), false);
});

test("een smal venster op een laptop is geen telefoon", () => {
  // Wie zijn browservenster klein sleept, houdt zijn muis en zijn schijf.
  assert.equal(isTelefoon(venster({ breed: 400, coarse: false })), false);
});

test("zonder matchMedia valt hij terug op aanraakpunten", () => {
  const oud = { innerWidth: 390, navigator: { maxTouchPoints: 5 } };
  assert.equal(isTelefoon(oud), true);
  assert.equal(isTelefoon({ innerWidth: 390, navigator: { maxTouchPoints: 0 } }), false);
});

test("zonder venster is er niets te zeggen", () => {
  assert.equal(isTelefoon(null), false);
  assert.equal(isTelefoon({}), false);
});
