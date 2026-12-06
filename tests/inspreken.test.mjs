// Wanneer de tip over inspreken op het scherm komt.
//
// Drie grenzen, en ze zijn er alle drie om een reden. Op een laptop staat er
// geen microfoontje op het toetsenbord; een tip over een knop die je niet
// hebt, maakt mensen onzeker over wat ze missen. Boven een vak waar al iets
// in staat is hij te laat. En zodra iemand ergens begint te typen is hij
// overal klaar: wie typt, weet hoe zijn toetsenbord werkt, en bij elk volgend
// vak zou de tip ruis zijn.

import test from "node:test";
import assert from "node:assert/strict";

import {
  magTonen,
  alGetypt,
  onthoudGetypt,
  heeftAanraakscherm,
  browseropslag,
} from "../src/lib/app/inspreken.js";

function nepOpslag(start = {}) {
  const data = { ...start };
  return {
    data,
    lees: (s) => (s in data ? data[s] : null),
    schrijf: (s, w) => {
      data[s] = w;
    },
  };
}

const telefoon = { matchMedia: (vraag) => ({ matches: vraag.includes("coarse") }) };
const laptop = { matchMedia: (vraag) => ({ matches: !vraag.includes("coarse") }) };

test("op een toestel met aanraakscherm komt de tip", () => {
  assert.equal(magTonen({ opslag: nepOpslag(), venster: telefoon }), true);
});

test("op een laptop komt hij niet", () => {
  assert.equal(magTonen({ opslag: nepOpslag(), venster: laptop }), false);
});

test("boven een vak waar al iets staat komt hij niet", () => {
  // Dan is hij te laat: wie al schrijft, heeft hem niet nodig gehad.
  assert.equal(magTonen({ opslag: nepOpslag(), venster: telefoon, leeg: false }), false);
});

test("zodra iemand ergens begint te typen is hij overal klaar", () => {
  const opslag = nepOpslag();
  assert.equal(magTonen({ opslag, venster: telefoon }), true);
  // Nog niet getypt: hij blijft staan, ook bij een volgend leeg vak. Een tip
  // die na één keer kijken verdwijnt, mist precies degene voor wie hij is.
  assert.equal(magTonen({ opslag, venster: telefoon }), true);

  onthoudGetypt(opslag);
  assert.equal(alGetypt(opslag), true);
  assert.equal(magTonen({ opslag, venster: telefoon }), false);
});

test("een browser zonder matchMedia valt terug op de ruwere vraag", () => {
  // Oude Android-browsers kennen pointer: coarse niet. Dan nog steeds de tip,
  // want juist daar zit de groep die hem nodig heeft.
  assert.equal(heeftAanraakscherm({ ontouchstart: null, navigator: {} }), true);
  assert.equal(heeftAanraakscherm({ navigator: { maxTouchPoints: 5 } }), true);
  assert.equal(heeftAanraakscherm({ navigator: { maxTouchPoints: 0 } }), false);
});

test("zonder venster gebeurt er niets", () => {
  // Bij het bouwen van de pagina's is er geen browser. Dan geen tip en geen
  // uitzondering.
  assert.equal(heeftAanraakscherm(null), false);
});

test("een browser zonder opslag breekt de tip niet", () => {
  // Privémodus: localStorage gooit bij het lezen. Dan weten we niet of iemand
  // de tip al heeft gezien, en komt hij nog een keer. Dat is de goede kant om
  // naar de verkeerde kant te vallen -- een tip te veel is hinderlijk, een tip
  // te weinig laat iemand met een leeg veld zitten.
  assert.equal(alGetypt(browseropslag), false);
  assert.doesNotThrow(() => onthoudGetypt(browseropslag));
});
