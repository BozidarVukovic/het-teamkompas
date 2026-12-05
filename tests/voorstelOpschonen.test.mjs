// Tests voor de opschoning van een profielvoorstel.
//
// Een facilitator leest het Insights-profiel van iemand anders in en zet dat
// klaar. Wat hier doorheen komt, komt in de database te staan op naam van die
// persoon — op een plek waar een beheerder bij kan tot diegene het overneemt of
// weggooit. Er stond geen enkele test op.

import test from "node:test";
import assert from "node:assert/strict";

import { MAX_TEKENS, schoneSecties, schoonVoorstel } from "../src/lib/app/voorstelOpschonen.js";
import { SECTIE_IDS } from "../src/data/app/handleiding.js";
import { KLEUR_IDS } from "../src/lib/app/insights.js";

const SECTIE = SECTIE_IDS[0];

test("bekende secties blijven staan", () => {
  const uit = schoonVoorstel({ teksten: { [SECTIE]: "Ik werk graag vlot." } });
  assert.equal(uit.teksten[SECTIE], "Ik werk graag vlot.");
});

test("een sectie die we niet kennen, komt de database niet in", () => {
  const uit = schoonVoorstel({ teksten: { verzonnen: "Van alles", [SECTIE]: "Iets" } });
  assert.deepEqual(Object.keys(uit.teksten), [SECTIE]);
});

test("een onbekende kleur wordt niet overgenomen", () => {
  const uit = schoonVoorstel({ voorkeurskleur: "paars", tweedeKleur: KLEUR_IDS[0] });
  assert.equal(uit.voorkeurskleur, null);
  assert.equal(uit.tweedeKleur, KLEUR_IDS[0]);
});

test("lange tekst wordt afgekapt", () => {
  const uit = schoonVoorstel({ teksten: { [SECTIE]: "a".repeat(5000) } });
  assert.equal(uit.teksten[SECTIE].length, 1000);
});

test("witruimte telt niet als tekst", () => {
  const uit = schoonVoorstel({ teksten: { [SECTIE]: "   \n  " } });
  assert.deepEqual(uit.teksten, {});
});

test("er komen geen andere velden doorheen dan deze vijf", () => {
  const uit = schoonVoorstel({
    voorkeurskleur: KLEUR_IDS[0],
    teksten: {},
    // Alles hieronder hoort te verdwijnen.
    uid: "iemand-anders",
    rol: "beheerder",
    ruweTekst: "de hele pdf",
  });
  assert.deepEqual(
    Object.keys(uit).sort(),
    ["functie", "teksten", "tweedeKleur", "type", "voorkeurskleur"]
  );
});

test("de functie gaat mee, geschoond en begrensd", () => {
  const uit = schoonVoorstel({ voorkeurskleur: KLEUR_IDS[0], functie: "  teamleider   HR " });
  assert.equal(uit.functie, "teamleider HR");
  assert.equal(schoonVoorstel({ functie: "x".repeat(200) }).functie.length, 60);
});

test("geen functie is een lege string, geen undefined", () => {
  // undefined zou Firestore weigeren; dit veld moet altijd bestaan.
  assert.equal(schoonVoorstel({ voorkeurskleur: KLEUR_IDS[0] }).functie, "");
});

test("zonder gegevens komt er een leeg voorstel in plaats van een fout", () => {
  const uit = schoonVoorstel({});
  assert.equal(uit.voorkeurskleur, null);
  assert.deepEqual(uit.teksten, {});
});

/* ------------------------------- tekst die een facilitator klaarzet */

// Dit is dezelfde soort schrijfactie op andermans naam, maar met tekst die uit
// een teamsessie komt in plaats van uit een PDF. Wat er niet doorheen hoort,
// hoort er ook hier niet doorheen.

test("bekende secties komen er doorheen, verzonnen secties niet", () => {
  const uit = schoneSecties({
    [SECTIE]: "Ik werk het liefst met een duidelijk doel.",
    "verzonnen-sectie": "Dit hoort hier niet.",
  });
  assert.deepEqual(Object.keys(uit), [SECTIE]);
  assert.equal(uit[SECTIE], "Ik werk het liefst met een duidelijk doel.");
});

test("lege en spaties-alleen secties verdwijnen", () => {
  const uit = schoneSecties({ [SECTIE]: "   ", [SECTIE_IDS[1]]: "" });
  assert.deepEqual(uit, {});
});

test("tekst wordt afgekapt op de maximumlengte", () => {
  const uit = schoneSecties({ [SECTIE]: "a".repeat(MAX_TEKENS + 500) });
  assert.equal(uit[SECTIE].length, MAX_TEKENS);
});

test("witruimte om de tekst heen gaat eraf", () => {
  const uit = schoneSecties({ [SECTIE]: "  Kom met feiten.  " });
  assert.equal(uit[SECTIE], "Kom met feiten.");
});

test("niets erin is niets eruit, zonder te klappen", () => {
  assert.deepEqual(schoneSecties(), {});
  assert.deepEqual(schoneSecties(null), {});
  assert.deepEqual(schoneSecties({}), {});
});

test("een niet-tekstwaarde wordt tekst, geen object in de database", () => {
  const uit = schoneSecties({ [SECTIE]: 42 });
  assert.equal(uit[SECTIE], "42");
});
