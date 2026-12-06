// Waarom de browser geen sleutel wilde maken.
//
// Aanleiding: op het scherm stond "Dit toestel kon geen sleutel maken",
// terwijl er in werkelijkheid al een sleutel lag. Alles wat geen afbreking
// was, viel onder diezelfde ene zin -- en daarmee was niet te zien of iemand
// zich bedacht, of de sleutel er al stond, of dit soort venster het niet
// toestaat. Drie heel verschillende dingen, waarvan er maar één een fout is.

import test from "node:test";
import assert from "node:assert/strict";

import { browserreden } from "../src/lib/app/faceid.js";

const domfout = (naam) => Object.assign(new Error(naam), { name: naam });

test("afbreken is geen fout", () => {
  assert.deepEqual(browserreden(domfout("NotAllowedError")), { gestopt: true });
  assert.deepEqual(browserreden(domfout("AbortError")), { gestopt: true });
});

test("een sleutel die er al ligt is het antwoord, geen fout", () => {
  // Dit gebeurt zodra je de app in een ander venster opent: wat dit toestel
  // onthoudt, onthoudt elk venster apart, maar de sleutel is er één.
  assert.deepEqual(browserreden(domfout("InvalidStateError")), { alAan: true });
});

test("een venster dat het niet toestaat zegt waar het wel kan", () => {
  const reden = browserreden(domfout("SecurityError"));
  assert.ok(reden.fout);
  assert.match(reden.fout, /Safari|Chrome|beginscherm/);
});

test("elke andere reden noemt de uitweg", () => {
  for (const naam of ["NotSupportedError", "ConstraintError", "UnknownError", ""]) {
    const reden = browserreden(domfout(naam));
    assert.ok(reden.fout, naam);
    assert.ok(!reden.gestopt && !reden.alAan, naam);
  }
  // En voor wie het niet kan, staat er wat dan wel kan.
  assert.match(browserreden(domfout("UnknownError")).fout, /code uit je mail/);
});
