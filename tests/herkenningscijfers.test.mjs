// De cijfers over de vraagingang.
//
// Wat hier wordt geteld bepaalt waar we na de pilot naar kijken, dus de
// grens die deze tests bewaken is vooral: wat er níét in terechtkomt. Geen
// tekst, geen personen, en geen verzonnen uitkomsten.

import test from "node:test";
import assert from "node:assert/strict";

import { cijfers, UITKOMSTEN } from "../src/lib/app/herkenningstelling.js";
import { SITUATIE_IDS } from "../src/data/app/situaties.js";

const regel = (uitkomst, situatieId = "", stappen = 0) => ({ uitkomst, situatieId, stappen });

test("zonder regels staat alles op nul in plaats van op NaN", () => {
  const uit = cijfers([]);
  assert.equal(uit.totaal, 0);
  assert.equal(uit.raak, 0);
  assert.deepEqual(uit.situaties, []);
  UITKOMSTEN.forEach((u) => assert.equal(uit.perUitkomst[u], 0));
});

test("raak is het aandeel vragen waar een situatie uit kwam", () => {
  const uit = cijfers([
    regel("duidelijk", "feedback-geven"),
    regel("keuze", "irritatie"),
    regel("lijst"),
    regel("onbekend"),
  ]);
  assert.equal(uit.totaal, 4);
  assert.equal(uit.raak, 0.5);
  assert.equal(uit.perUitkomst.lijst, 1);
});

test("een voorstel dat niemand aanklikt telt niet als treffer", () => {
  // Naar de lijst gaan is de duidelijkste vorm van "dit bracht het niet
  // thuis", ook als er een voorstel op het scherm stond.
  const uit = cijfers([regel("lijst"), regel("lijst")]);
  assert.equal(uit.raak, 0);
});

test("doorvragen wordt apart geteld", () => {
  const uit = cijfers([regel("duidelijk", "benaderen", 1), regel("duidelijk", "benaderen", 0)]);
  assert.equal(uit.doorgevraagd, 1);
});

test("de situaties staan op volgorde van hoe vaak ze langskwamen", () => {
  const uit = cijfers([
    regel("duidelijk", "irritatie"),
    regel("duidelijk", "irritatie"),
    regel("keuze", "weerstand"),
  ]);
  assert.equal(uit.situaties[0].id, "irritatie");
  assert.equal(uit.situaties[0].aantal, 2);
  uit.situaties.forEach((s) => assert.ok(SITUATIE_IDS.includes(s.id), s.id));
});

test("een regel met een onbekende uitkomst telt nergens in mee", () => {
  const uit = cijfers([regel("iets anders", "irritatie"), regel("duidelijk", "irritatie")]);
  assert.equal(uit.perUitkomst.duidelijk, 1);
  assert.equal(uit.situaties.length, 1);
});
