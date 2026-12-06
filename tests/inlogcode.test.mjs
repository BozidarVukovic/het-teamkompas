// De code waarmee je inlogt zonder op een link te klikken.
//
// Wat hier getest kan worden is het stuk zonder database: de code zelf en de
// hash die we ervan bewaren. De rest -- geldigheid, pogingen, eenmaligheid --
// zit in een transactie en staat beschreven in inlogcode.js.

import test from "node:test";
import assert from "node:assert/strict";

import inlogcode from "../functions/inlogcode.js";

const { nieuweCode, hashVan, GELDIG_MINUTEN, MAX_POGINGEN } = inlogcode;

test("een code is zes cijfers, ook als hij met nullen begint", () => {
  for (let i = 0; i < 500; i += 1) {
    const code = nieuweCode();
    assert.match(code, /^\d{6}$/, code);
  }
});

test("de codes zijn niet voorspelbaar", () => {
  // Geen bewijs van willekeur, wel een vangnet tegen een vaste of
  // doortellende waarde: dat is de fout die je pas merkt als het misgaat.
  const gezien = new Set();
  for (let i = 0; i < 300; i += 1) gezien.add(nieuweCode());
  assert.ok(gezien.size > 250, `${gezien.size} verschillende codes uit 300 is te weinig`);
});

test("de hash hangt aan het adres, niet alleen aan de code", () => {
  // Zo past de code van de een niet bij de ander, ook niet bij toeval.
  assert.notEqual(hashVan("anna@voorbeeld.nl", "123456"), hashVan("bram@voorbeeld.nl", "123456"));
  assert.equal(hashVan("anna@voorbeeld.nl", "123456"), hashVan("anna@voorbeeld.nl", "123456"));
});

test("de code zelf is niet uit de hash te halen", () => {
  const hash = hashVan("anna@voorbeeld.nl", "123456");
  assert.equal(hash.length, 64);
  assert.ok(!hash.includes("123456"));
  assert.ok(!hash.includes("anna"));
});

test("de grenzen staan op een uitlegbare waarde", () => {
  assert.ok(GELDIG_MINUTEN >= 5 && GELDIG_MINUTEN <= 30, "een kwartier is de bedoeling");
  assert.ok(MAX_POGINGEN <= 5, "meer pogingen maakt zes cijfers raadbaar");
});
