// Wat er op het scherm staat als een functie faalt.
//
// Aanleiding: twee keer op een dag stond het woord "INTERNAL" op het
// inlogscherm, een keer bij Face ID en een keer bij de code uit de mail.
// Beide schermen gaven de boodschap van de server rechtstreeks door.

import test from "node:test";
import assert from "node:assert/strict";

import { netteFout, codeVan } from "../src/lib/app/functiefouten.js";

const serverfout = (code, bericht) => Object.assign(new Error(bericht), { code });

test("een kale code komt nooit op het scherm", () => {
  for (const code of ["internal", "unknown", "data-loss", "aborted"]) {
    const uit = netteFout(serverfout(`functions/${code}`, "INTERNAL"));
    assert.ok(!/INTERNAL/.test(uit.message), `${code}: ${uit.message}`);
  }
  // Ook niet als hij als boodschap bij een herkende code zit.
  const uit = netteFout(serverfout("functions/permission-denied", "PERMISSION_DENIED"));
  assert.ok(!/PERMISSION_DENIED/.test(uit.message), uit.message);
});

test("de uitweg staat erbij als het scherm er een heeft", () => {
  const uit = netteFout(serverfout("functions/internal", "INTERNAL"), "Vraag een nieuwe mail aan.");
  assert.match(uit.message, /nieuwe mail/);
});

test("geen verbinding en te vaak geprobeerd krijgen hun eigen zin", () => {
  assert.match(netteFout(serverfout("functions/unavailable", "x")).message, /verbinding/i);
  // Zonder zin van de server: dan is het de rem op het eigen adres.
  assert.match(
    netteFout(serverfout("functions/resource-exhausted", "RESOURCE_EXHAUSTED")).message,
    /wacht even/i
  );
});

test("bij een rem die niet aan jou ligt, wint de uitleg van de server", () => {
  // De rem per verbinding treft collega's van elkaar: "jij hebt het al een
  // paar keer geprobeerd" is dan onjuist en stuurt iemand de verkeerde kant op.
  const uit = netteFout(serverfout(
    "functions/resource-exhausted",
    "Er zijn vanaf deze plek net veel inloglinks aangevraagd. Probeer het over een uur nog eens."
  ));
  assert.match(uit.message, /vanaf deze plek/);
  assert.doesNotMatch(uit.message, /jij|je hebt het net/i);
});

test("een zin van de server zelf blijft staan", () => {
  // Die weet waar het misging; wij kunnen dat hier niet beter zeggen.
  const uit = netteFout(serverfout("functions/invalid-argument", "De code bestaat uit zes cijfers."));
  assert.equal(uit.message, "De code bestaat uit zes cijfers.");
});

test("de code is te lezen zonder het voorvoegsel", () => {
  assert.equal(codeVan(serverfout("functions/not-found", "")), "not-found");
  assert.equal(codeVan(new Error("zomaar")), "");
  assert.equal(codeVan(null), "");
});
