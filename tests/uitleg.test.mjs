// Staat de uitleg open of dicht als een scherm opent?
//
// Op een laptop open, want daar was niets kapot: de uitleg is precies waarom
// mensen deze omgeving vertrouwen, en wie hem moet aanklikken leest hem niet.
// Op een telefoon dicht, want daar wordt dezelfde tekst een muur, en een muur
// sla je over -- ook de regel die je had moeten lezen.

import test from "node:test";
import assert from "node:assert/strict";

import { staatOpenBijStart, SMAL } from "../src/lib/app/uitleg.js";

const venster = (breedte) => ({
  innerWidth: breedte,
  matchMedia: (vraag) => {
    const grens = Number((vraag.match(/(\d+)px/) || [])[1]);
    return { matches: breedte <= grens };
  },
});

test("op een laptop staat de uitleg open", () => {
  assert.equal(staatOpenBijStart(venster(1280)), true);
});

test("op een telefoon staat hij dicht", () => {
  assert.equal(staatOpenBijStart(venster(390)), false);
});

test("de grens ligt waar de letters ook omhoog gaan", () => {
  // Dezelfde 720 pixels als in app.css. Twee verschillende grenzen zouden een
  // scherm opleveren dat half telefoon en half laptop is.
  assert.equal(SMAL, 720);
  assert.equal(staatOpenBijStart(venster(SMAL)), false);
  assert.equal(staatOpenBijStart(venster(SMAL + 1)), true);
});

test("een browser zonder matchMedia valt terug op de breedte", () => {
  assert.equal(staatOpenBijStart({ innerWidth: 390 }), false);
  assert.equal(staatOpenBijStart({ innerWidth: 1280 }), true);
});

test("zonder venster staat de uitleg open", () => {
  // Bij het bouwen van de pagina's is er geen browser. Dan de volledige tekst,
  // want dat is wat een zoekmachine en een voorleesprogramma te zien krijgen.
  assert.equal(staatOpenBijStart(null), true);
  assert.equal(staatOpenBijStart({}), true);
});
