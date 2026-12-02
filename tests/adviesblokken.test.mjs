// De vorm van de adviesteksten zelf.
//
// De contrastteksten -- "jij dit, je collega dat, en daardoor gebeurt er dit"
// -- zijn het enige in de motor dat iets zegt over het paar en niet over één
// van de twee. Ze bestonden voor maar een kwart van de combinaties; bij de
// rest viel het advies terug op een beschrijving van de ander. Deze tests
// bewaken dat wat er nu staat compleet en bruikbaar blijft.

import test from 'node:test';
import assert from 'node:assert/strict';
import { BEHOEFTEN, CONTRASTEN } from '../src/data/app/adviesblokken.js';
import { WAAROM, VOORBEHOUD } from '../src/data/app/waarom.js';
import { steltAdviesSamen } from '../src/lib/app/advies/regels.js';

// De vier kenmerken die in de meeste adviezen opduiken. Hier is de dekking
// volledig gemaakt; raakt er één zoek, dan valt een advies ongemerkt terug op
// de algemene tekst en merkt niemand dat de kwaliteit zakt.
const VOLLEDIG = ['contact', 'spanning', 'denken', 'besluitvorming', 'feedback', 'context'];

const paren = (kenmerk) => {
  const opties = Object.keys(BEHOEFTEN[kenmerk]);
  return opties.flatMap((mijn) => opties.map((hun) => [mijn, hun]));
};

test('de vier meest gebruikte kenmerken hebben voor elke combinatie een contrasttekst', () => {
  for (const kenmerk of VOLLEDIG) {
    const ontbreekt = paren(kenmerk)
      .filter(([mijn, hun]) => !(CONTRASTEN[kenmerk] || {})[mijn]?.[hun])
      .map(([mijn, hun]) => `${kenmerk}: ${mijn} x ${hun}`);
    assert.deepEqual(ontbreekt, [], `zonder deze teksten valt het advies terug op de algemene tekst`);
  }
});

test('elke contrasttekst is compleet', () => {
  for (const [kenmerk, mijnwaarden] of Object.entries(CONTRASTEN)) {
    for (const [mijn, hunwaarden] of Object.entries(mijnwaarden)) {
      for (const [hun, blok] of Object.entries(hunwaarden)) {
        const waar = `${kenmerk}: ${mijn} x ${hun}`;
        for (const veld of ['duiding', 'suggestie', 'voorbeeldzin']) {
          assert.equal(typeof blok[veld], 'string', `${waar} mist ${veld}`);
          assert.ok(blok[veld].trim().length > 0, `${waar} heeft een lege ${veld}`);
        }
      }
    }
  }
});

test('een contrast verwijst naar een waarde die het kenmerk echt kent', () => {
  for (const [kenmerk, mijnwaarden] of Object.entries(CONTRASTEN)) {
    const opties = Object.keys(BEHOEFTEN[kenmerk] || {});
    assert.ok(opties.length, `${kenmerk} heeft geen behoeften en kan dus geen contrast hebben`);
    for (const [mijn, hunwaarden] of Object.entries(mijnwaarden)) {
      assert.ok(opties.includes(mijn), `${kenmerk}: ${mijn} is geen bestaande waarde`);
      for (const hun of Object.keys(hunwaarden)) {
        assert.ok(opties.includes(hun), `${kenmerk}: ${hun} is geen bestaande waarde`);
      }
    }
  }
});

test('een voorbeeldzin is iets wat je hardop kunt zeggen', () => {
  for (const [kenmerk, mijnwaarden] of Object.entries(CONTRASTEN)) {
    for (const [mijn, hunwaarden] of Object.entries(mijnwaarden)) {
      for (const [hun, blok] of Object.entries(hunwaarden)) {
        const zin = blok.voorbeeldzin;
        const waar = `${kenmerk}: ${mijn} x ${hun}`;
        assert.ok(/[.!?]$/.test(zin.trim()), `${waar}: de voorbeeldzin eindigt niet af`);
        // Geen plaatshouders die op het scherm zouden belanden.
        assert.ok(!/\{|\}|\[|\]/.test(zin), `${waar}: er staat een plaatshouder in de voorbeeldzin`);
        assert.ok(zin.trim().length <= 180, `${waar}: te lang om vlak voor een gesprek te onthouden`);
      }
    }
  }
});

test('een duiding benoemt allebei de kanten', () => {
  for (const [kenmerk, mijnwaarden] of Object.entries(CONTRASTEN)) {
    for (const [mijn, hunwaarden] of Object.entries(mijnwaarden)) {
      for (const [hun, blok] of Object.entries(hunwaarden)) {
        const d = blok.duiding.toLowerCase();
        const overBeiden = /\bjullie\b/.test(d) || (/\bjij\b|\bjou\b/.test(d) && /collega/.test(d));
        assert.ok(overBeiden,
          `${kenmerk}: ${mijn} x ${hun} -- een contrast hoort over jullie samen te gaan, niet alleen over de ander`);
      }
    }
  }
});

/* ─────────────────────────────── de verdiepingslaag */

test('elk kenmerk met adviesteksten heeft ook een uitleg waarom het werkt', () => {
  const zonder = Object.keys(BEHOEFTEN).filter((k) => !WAAROM[k]);
  assert.deepEqual(zonder, [], 'zonder uitleg blijft de uitklap bij dit punt leeg');
});

test('een uitleg is compleet en noemt de theorie bij naam', () => {
  for (const [kenmerk, u] of Object.entries(WAAROM)) {
    for (const veld of ['werking', 'theorie', 'grond']) {
      assert.equal(typeof u[veld], 'string', `${kenmerk} mist ${veld}`);
      assert.ok(u[veld].trim().length > 0, `${kenmerk} heeft een lege ${veld}`);
    }
    assert.ok(u.theorie.length <= 70, `${kenmerk}: de theorienaam is te lang voor een regel`);
  }
});

// Insights Discovery is beschermd materiaal en bovendien zelf gebouwd op
// oudere psychologie. Wat hier staat is die oudere laag; het mag nooit op
// naam van Insights komen te staan, en Insights-tekst hoort hier niet.
test('de verdieping presenteert geen algemene psychologie als Insights Discovery', () => {
  for (const [kenmerk, u] of Object.entries(WAAROM)) {
    const alles = `${u.werking} ${u.theorie} ${u.grond}`.toLowerCase();
    assert.ok(!/insights/.test(alles), `${kenmerk} noemt Insights in de theorie-onderbouwing`);
    for (const kleur of ['fiery red', 'sunshine yellow', 'earth green', 'cool blue', 'kleurenergie']) {
      assert.ok(!alles.includes(kleur), `${kenmerk} gebruikt beschermde terminologie: ${kleur}`);
    }
  }
});

test('het voorbehoud staat er en zegt dat dit geen vaststelling is', () => {
  assert.ok(VOORBEHOUD.length > 40);
  assert.ok(/geen uitspraak over hoe iemand in elkaar zit/.test(VOORBEHOUD));
});

test('de uitleg komt mee met de blokken van een advies', () => {
  const zelf = (kenmerkId, waarde) => ({ kenmerkId, waarde, bron: 'user_confirmation' });
  const advies = steltAdviesSamen({
    mijnKenmerken: [zelf('tempo', 'snel'), zelf('contact', 'taak')],
    hunKenmerken: [zelf('tempo', 'bedachtzaam'), zelf('contact', 'relatie')],
    situatieId: 'besluit-nemen',
    naamAnder: 'Anouk',
  });
  assert.ok(advies.blokken.length > 0);
  for (const b of advies.blokken) {
    assert.ok(b.waarom, `blok ${b.kenmerkId} heeft geen uitleg`);
    assert.equal(typeof b.waarom.werking, 'string');
  }
});
