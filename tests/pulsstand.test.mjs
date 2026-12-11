// De stand van de pulsmeting boven de teamomgeving.
//
// De aanleiding: de tijdlijn in het pakket zei "Eerste pulsmeting · Begin
// december · Gepland" terwijl de ronde allang openstond. Een planning die niet
// wordt bijgewerkt gaat liegen, dus wat hier staat komt uit de database.

import test from "node:test";
import assert from "node:assert/strict";
import { openRonde, standInWoorden } from "../src/lib/app/pulsstand.js";
import { DREMPEL } from "../src/lib/app/teamcheck.js";

const IDS = ["d30", "d60", "d90"];

test("de ronde die openstaat", () => {
  assert.equal(openRonde({ d30: { status: "open" } }, IDS), "d30");
  assert.equal(openRonde({ d30: { status: "gesloten" } }, IDS), "");
  assert.equal(openRonde({ d30: { status: "nietgeopend" } }, IDS), "");
});

test("staan er twee open, dan telt de laatste", () => {
  // Dat is het meetmoment waar het team nu in zit; de eerdere is blijven
  // openstaan omdat niemand hem sloot.
  const standen = { d30: { status: "open" }, d60: { status: "open" } };
  assert.equal(openRonde(standen, IDS), "d60");
});

test("niets te zien zonder rondes", () => {
  assert.equal(openRonde(null, IDS), "");
  assert.equal(openRonde({}, IDS), "");
});

test("de stand zegt in woorden wat de breuk betekent", () => {
  // Een breuk alleen laat de lezer zelf uitzoeken of dat goed nieuws is.
  const nogNiet = standInWoorden({ ingevuld: 1, totaal: 9 });
  assert.match(nogNiet, /1 van de 9/);
  assert.match(nogNiet, new RegExp(`Nog ${DREMPEL - 1} te gaan`));

  const wel = standInWoorden({ ingevuld: DREMPEL, totaal: 9 });
  assert.match(wel, /teambeeld staat klaar/);
});

test("zonder bekend aantal leden geen breuk", () => {
  const zin = standInWoorden({ ingevuld: 3, totaal: 0 });
  assert.match(zin, /3 antwoorden binnen/);
  assert.doesNotMatch(zin, /van de/);
  assert.match(standInWoorden({ ingevuld: 1, totaal: 0 }), /1 antwoord binnen/);
});
