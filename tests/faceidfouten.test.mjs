// Wat de gebruiker te zien krijgt als Face ID niet lukt.
//
// Aanleiding: op het inlogscherm stond het woord "INTERNAL". Dat is de code
// die een mislukte functie-aanroep teruggeeft, en hij was rechtstreeks
// doorgegeven aan het scherm. Wie dat leest, weet niet of hij iets fout deed,
// of moet wachten, of beter een mail kan aanvragen.

import test from "node:test";
import assert from "node:assert/strict";

import { netteFout, sleutelOnbekend } from "../src/lib/app/faceid.js";

const serverfout = (code, bericht) => Object.assign(new Error(bericht), { code });

test("het woord INTERNAL komt nooit op het scherm", () => {
  const uit = netteFout(serverfout("functions/internal", "INTERNAL"));
  assert.ok(!/INTERNAL/i.test(uit.message), uit.message);
  // En er staat bij wat je dan wel kunt doen.
  assert.match(uit.message, /inloglink/i);
});

test("geen verbinding is iets anders dan een fout", () => {
  const uit = netteFout(serverfout("functions/unavailable", "UNAVAILABLE"));
  assert.match(uit.message, /verbinding/i);
});

test("een zin van de server zelf blijft staan", () => {
  // Die is specifieker dan wat wij eromheen kunnen bedenken.
  const uit = netteFout(serverfout("functions/permission-denied", "Deze sleutel is hier niet bekend."));
  assert.equal(uit.message, "Deze sleutel is hier niet bekend.");
});

test("een lege of nietszeggende boodschap wordt wel vervangen", () => {
  const uit = netteFout(serverfout("functions/permission-denied", "INTERNAL"));
  assert.ok(!/INTERNAL/i.test(uit.message), uit.message);
});

test("alleen een onbekende sleutel haalt de knop weg", () => {
  // Een storing mag iemand zijn snelle weg naar binnen niet afpakken.
  assert.equal(sleutelOnbekend(serverfout("functions/permission-denied", "Deze sleutel is hier niet bekend.")), true);
  assert.equal(sleutelOnbekend(serverfout("functions/internal", "INTERNAL")), false);
  assert.equal(sleutelOnbekend(serverfout("functions/unavailable", "UNAVAILABLE")), false);
  assert.equal(sleutelOnbekend(serverfout("functions/permission-denied", "Dit lukte niet. Probeer het opnieuw.")), false);
});
