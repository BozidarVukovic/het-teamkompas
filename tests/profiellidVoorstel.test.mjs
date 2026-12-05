// Een toegevoegd profiel koppelen aan de collega die later zelf inlogt.
//
// Het profiel hangt aan een naam en de collega aan een account; er was geen weg
// waarlangs die twee elkaar vonden. Deze tests leggen vast wat er wél en niet
// meegaat bij het koppelen -- vooral dat niet.

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  kanKlaarzetten, voorstelUitProfiellid, mogelijkeOntvangers, boodschapNaKlaarzetten,
} from '../src/lib/app/profiellidVoorstel.js';
import { schoonVoorstel } from '../src/lib/app/voorstelOpschonen.js';

const profiel = (extra = {}) => ({
  id: 'p1',
  naam: 'Dennis',
  insights: { voorkeurskleur: 'geel', tweedeKleur: 'rood', energieen: { geel: 70 } },
  kenmerken: [{ kenmerkId: 'tempo', waarde: 'snel', zin: 'Ik werk graag vlot naar een besluit toe.' }],
  ...extra,
});

test('een profiel met een voorkeurskleur kan klaargezet worden', () => {
  assert.equal(kanKlaarzetten(profiel()).kan, true);
});

test('zonder voorkeurskleur gebeurt er niets, met uitleg waarom', () => {
  const uit = kanKlaarzetten(profiel({ insights: null }));
  assert.equal(uit.kan, false);
  assert.ok(uit.reden.includes('opnieuw'), 'de melding hoort te zeggen wat je dan wel kunt doen');
  assert.equal(voorstelUitProfiellid(profiel({ insights: null })), null);
  assert.equal(voorstelUitProfiellid(profiel({ insights: { tweedeKleur: 'rood' } })), null);
});

test('het voorstel draagt de kleuren en verder niets', () => {
  const { voorstel } = voorstelUitProfiellid(profiel());
  assert.equal(voorstel.voorkeurskleur, 'geel');
  assert.equal(voorstel.tweedeKleur, 'rood');
  assert.deepEqual(voorstel.teksten, {});
  assert.equal(voorstel.type, null);
});

test('de functie gaat mee als de beheerder hem wist', () => {
  // Niet om de collega iets op te leggen: het scheelt hem intypen wat er al
  // staat, en bij het overnemen wint een eigen functie altijd.
  const { voorstel } = voorstelUitProfiellid(profiel({ functie: 'teamleider' }));
  assert.equal(voorstel.functie, 'teamleider');
  assert.equal(schoonVoorstel(voorstel).functie, 'teamleider');
});

test('zonder functie gaat er een lege string mee, geen undefined', () => {
  const { voorstel } = voorstelUitProfiellid(profiel());
  assert.equal(voorstel.functie, '');
});

// De kenmerken zijn al eens uit de kleuren afgeleid. Ze nog een keer meesturen
// levert twee bronnen op die uit elkaar kunnen lopen; bij het overnemen leidt
// de app ze opnieuw af, precies zoals bij een upload.
test('de afgeleide kenmerken gaan niet mee', () => {
  const { voorstel } = voorstelUitProfiellid(profiel());
  assert.equal(voorstel.kenmerken, undefined);
  assert.ok(!JSON.stringify(voorstel).includes('tempo'));
});

test('het voorstel komt ongeschonden door de opschoning', () => {
  const { voorstel } = voorstelUitProfiellid(profiel());
  const schoon = schoonVoorstel(voorstel);
  assert.equal(schoon.voorkeurskleur, 'geel', 'anders weigert bewaarVoorstel het voorstel');
  assert.equal(schoon.tweedeKleur, 'rood');
});

test('eigen woorden gaan apart mee als secties', () => {
  const { secties } = voorstelUitProfiellid(profiel({
    handleiding: [
      { sectieId: 'samenwerken', tekst: '  Even bijpraten hoort erbij.  ' },
      { sectieId: 'leeg', tekst: '   ' },
      { sectieId: null, tekst: 'zonder sectie' },
    ],
  }));
  assert.deepEqual(secties, { samenwerken: 'Even bijpraten hoort erbij.' });
});

test('zonder eigen woorden blijven de secties leeg', () => {
  assert.deepEqual(voorstelUitProfiellid(profiel()).secties, {});
  assert.deepEqual(voorstelUitProfiellid(profiel({ handleiding: null })).secties, {});
});

test('alleen leden met een account kunnen een voorstel krijgen', () => {
  const uit = mogelijkeOntvangers([
    { uid: 'u2', naam: 'Stephanie', rol: 'lid' },
    { uid: 'u1', naam: 'Dennis', rol: 'lid' },
    { uid: 'u3', naam: 'Bozidar', rol: 'begeleider' },
    { naam: 'Zonder account' },
    null,
  ]);
  assert.deepEqual(uit.map((l) => l.naam), ['Dennis', 'Stephanie']);
});

// Het toegevoegde profiel blijft staan tot het is overgenomen: weggooien zou
// het team zijn advies afnemen voordat er iets voor in de plaats is.
test('de melding zegt dat het profiel voorlopig blijft staan', () => {
  const met = boodschapNaKlaarzetten('Dennis', 2);
  assert.ok(met.includes('Dennis'));
  assert.ok(met.includes('verwijderen'));
  assert.ok(met.includes('handleiding'), 'bij eigen woorden hoort dat erbij te staan');
  assert.ok(!boodschapNaKlaarzetten('Dennis', 0).includes('handleiding'));
});
