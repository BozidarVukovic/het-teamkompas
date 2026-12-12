// Je profiel of handleiding in één keer doorlopen.
//
// De lijst is goed om in te bladeren en slecht om af te maken. Deze tests
// leggen vast wat er in de module komt te staan: alleen wat nog open is, in
// de volgorde van de lijst, en een teller die niet onder je handen vandaan
// verandert.

import test from "node:test";
import assert from "node:assert/strict";
import {
  isSoort, openProfielpunten, openSecties, stappenVoor, standVan, kopVan,
} from "../src/lib/app/doorlopen.js";
import { KENMERKEN } from "../src/data/app/kenmerken.js";
import { SECTIES } from "../src/data/app/handleiding.js";

test("alleen deze twee zijn door te lopen", () => {
  assert.equal(isSoort("profiel"), true);
  assert.equal(isSoort("handleiding"), true);
  assert.equal(isSoort("verzonnen"), false);
  assert.equal(isSoort(""), false);
});

test("zonder ingevulde punten staat alles open", () => {
  assert.equal(openProfielpunten([]).length, KENMERKEN.length);
  assert.equal(openProfielpunten().length, KENMERKEN.length);
});

test("een ingevuld punt valt eruit", () => {
  const open = openProfielpunten([{ kenmerkId: KENMERKEN[0].id, waarde: "iets" }]);
  assert.equal(open.length, KENMERKEN.length - 1);
  assert.equal(open.some((k) => k.id === KENMERKEN[0].id), false);
});

test('"geen van deze drie" telt als beantwoord', () => {
  // Je hebt ernaar gekeken en er iets over gezegd. Nog eens voorleggen zou je
  // dwingen dezelfde keuze opnieuw te maken.
  const open = openProfielpunten([{ kenmerkId: KENMERKEN[0].id, bevestigd: "nee" }]);
  assert.equal(open.some((k) => k.id === KENMERKEN[0].id), false);
});

test("een leeg stukje handleiding staat open, een gevuld niet", () => {
  assert.equal(openSecties({}).length, SECTIES.length);
  const metEen = openSecties({ [SECTIES[0].id]: { tekst: "Zo werk ik." } });
  assert.equal(metEen.length, SECTIES.length - 1);

  const leeg = openSecties({ [SECTIES[0].id]: { tekst: "   " } });
  assert.equal(leeg.length, SECTIES.length, "witruimte is geen tekst");
});

test("de stappen houden de volgorde van de lijst", () => {
  // Die volgorde is doordacht: de punten over communicatie staan bij elkaar.
  const stappen = stappenVoor({ soort: "profiel", kenmerken: [] });
  assert.deepEqual(stappen.map((s) => s.id), KENMERKEN.map((k) => k.id));
  assert.equal(stappen[0].soort, "profiel");
  assert.ok(stappen[0].kenmerk);
});

test("handleidingstappen dragen hun sectie mee", () => {
  const stappen = stappenVoor({ soort: "handleiding", handleiding: {} });
  assert.equal(stappen.length, SECTIES.length);
  assert.ok(stappen[0].sectie);
});

test("een onbekende soort levert geen stappen op", () => {
  assert.deepEqual(stappenVoor({ soort: "verzonnen" }), []);
  assert.deepEqual(stappenVoor(), []);
});

test("de teller rekent met wat je bij binnenkomst te doen had", () => {
  // Zou hij met het aantal openstaande punten rekenen, dan stond er bij de
  // laatste stap "1 van 1" terwijl je er zeven had gedaan.
  assert.deepEqual(standVan({ nu: 0, van: 8 }), { nummer: 1, van: 8, percentage: 0, klaar: false });
  assert.deepEqual(standVan({ nu: 4, van: 8 }), { nummer: 5, van: 8, percentage: 50, klaar: false });
  assert.deepEqual(standVan({ nu: 8, van: 8 }), { nummer: 9, van: 8, percentage: 100, klaar: true });
});

test("de teller loopt niet buiten zijn oevers", () => {
  assert.equal(standVan({ nu: 99, van: 3 }).nummer, 4);
  assert.equal(standVan({ nu: -2, van: 3 }).nummer, 1);
  assert.equal(standVan({ nu: 0, van: 0 }).klaar, true, "niets te doen is klaar");
});

test("de kop zegt wat het is en hoe lang het duurt", () => {
  assert.match(kopVan("profiel", 8).titel, /profiel/);
  assert.match(kopVan("profiel", 8).onder, /8 punten/);
  assert.match(kopVan("profiel", 1).onder, /één punt/);
  assert.match(kopVan("handleiding", 1).onder, /één stukje/);
  assert.match(kopVan("handleiding", 4).onder, /4 stukjes/);
});
