// Tests voor het label dat zegt wie een punt kan zien.
//
// Dit label is een belofte. Zegt het "Privé" terwijl het gedeeld is, dan
// vertelt de app iemand iets over zijn eigen gegevens dat niet waar is.

import test from "node:test";
import assert from "node:assert/strict";

import { gedeeldeNoemer, zichtbaarheidVan } from "../src/lib/app/zichtbaarheid.js";

const THUIS = { orgId: "org1", teamId: "teamA", teamNaam: "Directie" };
const WERK = { orgId: "org1", teamId: "teamB", teamNaam: "Projectteam" };

test("niets gedeeld heet privé", () => {
  const z = zichtbaarheidVan({ gedeeldMet: [] }, [THUIS]);
  assert.equal(z.gedeeld, false);
  assert.equal(z.label, "Privé");
});

test("een punt zonder gedeeldMet is ook privé", () => {
  assert.equal(zichtbaarheidVan({}, [THUIS]).label, "Privé");
  assert.equal(zichtbaarheidVan(null, [THUIS]).label, "Privé");
});

test("gedeeld met één team noemt dat team bij naam", () => {
  const z = zichtbaarheidVan({ gedeeldMet: ["org1/teamA"] }, [THUIS, WERK]);
  assert.equal(z.gedeeld, true);
  assert.equal(z.label, "Gedeeld met Directie");
});

test("gedeeld met meer teams telt ze", () => {
  const z = zichtbaarheidVan({ gedeeldMet: ["org1/teamA", "org1/teamB"] }, [THUIS, WERK]);
  assert.equal(z.aantal, 2);
  assert.equal(z.label, "Gedeeld met 2 teams");
});

test("delen met een team dat je hebt verlaten telt niet meer mee", () => {
  const z = zichtbaarheidVan({ gedeeldMet: ["org1/teamB"] }, [THUIS]);
  assert.equal(z.gedeeld, false);
  assert.equal(z.label, "Privé");
});

test("zonder teams is alles privé", () => {
  assert.equal(zichtbaarheidVan({ gedeeldMet: ["org1/teamA"] }, []).label, "Privé");
  assert.equal(zichtbaarheidVan({ gedeeldMet: ["org1/teamA"] }).label, "Privé");
});

test("een team zonder naam krijgt een leesbaar label", () => {
  const z = zichtbaarheidVan({ gedeeldMet: ["org1/teamA"] }, [{ orgId: "org1", teamId: "teamA" }]);
  assert.equal(z.label, "Gedeeld met je team");
});

/* ── de gedeelde noemer ────────────────────────────────────────────────────
   "Gedeeld met <team>" stond twaalf keer onder twaalf punten. Wat overal
   hetzelfde zegt hoort één keer te staan; wat afwijkt blijft staan waar het
   gebeurt. */

const GEDEELD = { gedeeld: true, aantal: 1, label: "Gedeeld met Directie" };
const ANDERS = { gedeeld: true, aantal: 1, label: "Gedeeld met Projectteam" };
const PRIVE = { gedeeld: false, aantal: 0, label: "Privé" };

test("alles hetzelfde: één noemer, geen enkele regel blijft staan", () => {
  const uit = gedeeldeNoemer([GEDEELD, GEDEELD, GEDEELD]);
  assert.equal(uit.meeste.label, "Gedeeld met Directie");
  assert.equal(uit.aantalMeeste, 3);
  assert.deepEqual(uit.afwijkend, [false, false, false]);
});

test("één uitzondering blijft wél staan", () => {
  const uit = gedeeldeNoemer([GEDEELD, PRIVE, GEDEELD, GEDEELD]);
  assert.equal(uit.aantalMeeste, 3);
  assert.deepEqual(uit.afwijkend, [false, true, false, false]);
});

test("twee even grote groepen: de noemer is er een van, de rest wijkt af", () => {
  const uit = gedeeldeNoemer([GEDEELD, GEDEELD, ANDERS, ANDERS]);
  assert.equal(uit.aantalMeeste, 2);
  assert.equal(uit.afwijkend.filter(Boolean).length, 2);
});

test("allemaal verschillend: geen noemer, elke regel blijft staan", () => {
  const uit = gedeeldeNoemer([GEDEELD, ANDERS, PRIVE]);
  assert.equal(uit.meeste, null);
  assert.deepEqual(uit.afwijkend, [true, true, true]);
});

test("niets ingevuld levert geen noemer op", () => {
  const uit = gedeeldeNoemer([null, null]);
  assert.equal(uit.meeste, null);
  assert.deepEqual(uit.afwijkend, [true, true]);
});

test("een lege lijst stort niet in", () => {
  const uit = gedeeldeNoemer([]);
  assert.equal(uit.meeste, null);
  assert.deepEqual(uit.afwijkend, []);
});
