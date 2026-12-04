// Tests voor het bestand dat je meekrijgt bij "meenemen".
//
// Het ging over van JSON naar een pagina die je kunt openen. Daarmee komt wat
// iemand zelf heeft getypt in HTML terecht, en dus moet het ontsnappen van
// tekens hier vastliggen: een handleiding met een < erin hoort geen pagina te
// breken, en hoort al helemaal geen script te kunnen uitvoeren.

import test from "node:test";
import assert from "node:assert/strict";

import { alsLeesbarePagina, datum } from "../src/lib/app/gegevensExport.js";
import { kenmerk } from "../src/data/app/kenmerken.js";
import { SECTIES } from "../src/data/app/handleiding.js";

const TEAM = { orgId: "org1", teamId: "teamA", teamNaam: "Thuis" };

const gegevens = (extra = {}) => ({
  geexporteerdOp: "2026-12-04T10:00:00.000Z",
  gebruiker: { naam: "Bo", email: "bo@example.nl", lidmaatschappen: [TEAM] },
  kenmerken: [],
  handleiding: {},
  adviessessies: [],
  experimenten: [],
  reflecties: [],
  ...extra,
});

test("de pagina noemt je naam, je adres en je teams", () => {
  const html = alsLeesbarePagina(gegevens(), { naam: "Bo", email: "bo@example.nl" });
  assert.match(html, /<!doctype html>/i);
  assert.match(html, /Bo/);
  assert.match(html, /bo@example\.nl/);
  assert.match(html, /Thuis/);
});

test("een ingevuld punt staat er als leesbare zin, niet als code", () => {
  const tempo = kenmerk("tempo");
  const optie = tempo.opties[0];
  const html = alsLeesbarePagina(
    gegevens({
      kenmerken: [
        {
          kenmerkId: "tempo",
          waarde: optie.id,
          bron: "manual",
          bevestigd: "sterk",
          gedeeldMet: ["org1/teamA"],
        },
      ],
    })
  );
  assert.match(html, new RegExp(tempo.label));
  assert.match(html, new RegExp(optie.deelbaarAls.slice(0, 20)));
  // De sleutel van het team hoort er niet in te staan; de naam wel.
  assert.ok(!html.includes("org1/teamA"), "de teamsleutel hoort niet in het bestand");
  assert.match(html, /gedeeld met Thuis/);
});

test("wat je zelf hebt getypt kan de pagina niet breken", () => {
  const sectie = SECTIES[0];
  const html = alsLeesbarePagina(
    gegevens({
      handleiding: { [sectie.id]: { tekst: '<script>alert("hoi")</script> 3 < 5' } },
    })
  );
  assert.ok(!html.includes("<script>alert"), "een script hoort ontsnapt te zijn");
  assert.match(html, /&lt;script&gt;/);
  assert.match(html, /3 &lt; 5/);
});

test("een leeg profiel levert geen lege pagina op maar een uitleg", () => {
  const html = alsLeesbarePagina(gegevens());
  assert.match(html, /nog geen punten ingevuld/);
  assert.match(html, /nog niets in je handleiding/);
});

test("een datum wordt voorgelezen, in welke vorm hij ook binnenkomt", () => {
  assert.equal(datum("2026-12-04T10:00:00.000Z"), "4 december 2026");
  assert.equal(datum({ seconds: Math.floor(Date.UTC(2026, 11, 4, 10) / 1000) }), "4 december 2026");
  assert.equal(datum(null), "");
  assert.equal(datum("geen datum"), "");
});
