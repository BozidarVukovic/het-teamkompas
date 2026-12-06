// Wanneer de tip over inspreken op het scherm komt.
//
// Twee grenzen, en ze zijn er beide om een reden. Op een laptop staat er geen
// microfoontje op het toetsenbord; een tip over een knop die je niet hebt,
// maakt mensen onzeker over wat ze missen. En de tip hoort één keer te komen,
// niet bij elk tekstvak: wie het weet, weet het, en daarna is het ruis.

import test from "node:test";
import assert from "node:assert/strict";

import {
  magTonen,
  alGezien,
  onthoudGezien,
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

test("na wegklikken komt hij nergens meer terug", () => {
  const opslag = nepOpslag();
  assert.equal(magTonen({ opslag, venster: telefoon }), true);
  // Nog niet weggeklikt: hij blijft staan, ook bij een volgend tekstvak. Een
  // tip die na één keer kijken verdwijnt, mist precies degene voor wie hij is.
  assert.equal(magTonen({ opslag, venster: telefoon }), true);

  onthoudGezien(opslag);
  assert.equal(alGezien(opslag), true);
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
  assert.equal(alGezien(browseropslag), false);
  assert.doesNotThrow(() => onthoudGezien(browseropslag));
});
