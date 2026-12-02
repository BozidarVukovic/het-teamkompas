import test from 'node:test';
import assert from 'node:assert/strict';
import {
  cijfers, blokfrequentie, herhaling, perGebruiker, perSituatie, oordelen, oordeelVan,
} from '../src/lib/app/advies/gebruikscijfers.js';
import { blokIdsVan, vergelijkMetEerder, vergeetEerderGezien } from '../src/lib/app/advies/eerderGezien.js';

/* ───────────────────────────────────────────── de cijfers */

const sessie = (uid, situatieId, blokken, extra = {}) => ({
  uid, situatieId, blokken, opgevraagdOp: extra.op || '2026-12-01T10:00:00.000Z', ...extra,
});

test('blokken worden geteld van vaak naar zelden', () => {
  const uit = blokfrequentie([
    sessie('a', 'feedback', ['contact', 'tempo']),
    sessie('a', 'conflict', ['contact', 'spanning']),
    sessie('b', 'besluit', ['contact']),
  ]);
  assert.deepEqual(uit[0], { id: 'contact', aantal: 3 });
  assert.equal(uit.length, 3);
});

test('een advies telt pas als herhaling als er niets nieuws in stond', () => {
  const uit = herhaling([
    sessie('a', 'een', ['contact', 'tempo'], { op: '2026-12-01T10:00:00.000Z' }),
    // één nieuw punt erbij: geen herhaling
    sessie('a', 'twee', ['contact', 'spanning'], { op: '2026-12-01T11:00:00.000Z' }),
    // allebei al gezien: wel herhaling
    sessie('a', 'drie', ['contact', 'spanning'], { op: '2026-12-01T12:00:00.000Z' }),
  ]);
  assert.equal(uit.gemeten, 3);
  assert.equal(uit.herhaald, 1);
});

test('herhaling telt per gebruiker, niet over gebruikers heen', () => {
  const uit = herhaling([
    sessie('a', 'een', ['contact'], { op: '2026-12-01T10:00:00.000Z' }),
    sessie('b', 'een', ['contact'], { op: '2026-12-01T11:00:00.000Z' }),
  ]);
  assert.equal(uit.herhaald, 0, 'de tweede gebruiker zag dit blok voor het eerst');
});

test('sessies zonder blokken tellen niet mee in de herhaling', () => {
  const uit = herhaling([sessie('a', 'een', []), sessie('a', 'twee', null)]);
  assert.equal(uit.gemeten, 0);
  assert.equal(uit.aandeel, 0);
});

test('het plafond van vier vragen wordt zichtbaar gemaakt', () => {
  const veel = Array.from({ length: 6 }, (_, i) => sessie('a', `s${i}`, ['contact']));
  const uit = perGebruiker([...veel, sessie('b', 'een', ['tempo'])]);
  assert.equal(uit.gebruikers, 2);
  assert.equal(uit.meeste, 6);
  assert.equal(uit.voorbijVier, 1);
});

test('een oud ja-nee-oordeel blijft leesbaar naast het nieuwe', () => {
  assert.equal(oordeelVan({ bruikbaar: true }), 'bruikbaar');
  assert.equal(oordeelVan({ bruikbaar: false }), 'niet');
  assert.equal(oordeelVan({ bruikbaar: true, reden: 'bekend' }), 'bekend');
  assert.equal(oordeelVan({}), null);
  const telling = oordelen([{ uid: 'a', bruikbaar: true }, { uid: 'a', bruikbaar: true, reden: 'bekend' }, { uid: 'a' }]);
  assert.deepEqual(telling, { bruikbaar: 1, bekend: 1, niet: 0, geen: 1 });
});

test('situaties worden geteld en onbekend verdwijnt niet', () => {
  const uit = perSituatie([sessie('a', 'feedback', []), sessie('a', null, [])]);
  assert.deepEqual(uit.map((s) => s.id).sort(), ['feedback', 'onbekend']);
});

test('bij weinig sessies zegt het overzicht dat het te weinig is', () => {
  assert.equal(cijfers([sessie('a', 'een', ['contact'])]).genoegOmIetsTeZeggen, false);
  const veel = Array.from({ length: 25 }, (_, i) => sessie(`u${i}`, 'een', ['contact']));
  assert.equal(cijfers(veel).genoegOmIetsTeZeggen, true);
});

test('toelichtingen komen mee, lege niet', () => {
  const uit = cijfers([
    sessie('a', 'een', ['contact'], { toelichting: '  te algemeen  ' }),
    sessie('a', 'twee', ['tempo'], { toelichting: '   ' }),
  ]);
  assert.deepEqual(uit.toelichtingen, [{ tekst: 'te algemeen', situatieId: 'een' }]);
});

/* ─────────────────────────────────── wat je al eerder las */

function nepOpslag(start = {}) {
  const kluis = { ...start };
  return {
    getItem: (k) => (k in kluis ? kluis[k] : null),
    setItem: (k, v) => { kluis[k] = String(v); },
    removeItem: (k) => { delete kluis[k]; },
    kluis,
  };
}

test('blok-id\'s komen uit beide vormen die een advies kan hebben', () => {
  assert.deepEqual(blokIdsVan({ blokken: [{ id: 'contact' }, { kenmerkId: 'tempo' }] }), ['contact', 'tempo']);
  assert.deepEqual(blokIdsVan({ uiteen: [{ id: 'spanning' }] }), ['spanning']);
  assert.deepEqual(blokIdsVan({}), []);
  assert.deepEqual(blokIdsVan(null), []);
});

test('het eerste advies over iemand levert geen melding op', () => {
  const opslag = nepOpslag();
  assert.equal(vergelijkMetEerder('collega-1', ['contact', 'tempo'], opslag), null);
});

test('de tweede keer wordt gemeld wat bekend is en wat nieuw', () => {
  const opslag = nepOpslag();
  vergelijkMetEerder('collega-1', ['contact', 'tempo'], opslag);
  const uit = vergelijkMetEerder('collega-1', ['contact', 'spanning'], opslag);
  assert.deepEqual(uit.bekend, ['contact']);
  assert.deepEqual(uit.nieuw, ['spanning']);
  assert.equal(uit.allesBekend, false);
});

test('een advies zonder nieuwe punten wordt als zodanig herkend', () => {
  const opslag = nepOpslag();
  vergelijkMetEerder('collega-1', ['contact', 'tempo'], opslag);
  const uit = vergelijkMetEerder('collega-1', ['tempo', 'contact'], opslag);
  assert.equal(uit.allesBekend, true);
});

test('collegas worden uit elkaar gehouden', () => {
  const opslag = nepOpslag();
  vergelijkMetEerder('collega-1', ['contact'], opslag);
  assert.equal(vergelijkMetEerder('collega-2', ['contact'], opslag), null);
});

test('geblokkeerde opslag mag een advies nooit tegenhouden', () => {
  const stuk = {
    getItem() { throw new Error('geblokkeerd'); },
    setItem() { throw new Error('geblokkeerd'); },
    removeItem() { throw new Error('geblokkeerd'); },
  };
  assert.doesNotThrow(() => vergelijkMetEerder('collega-1', ['contact'], stuk));
  assert.doesNotThrow(() => vergeetEerderGezien(stuk));
});

test('onleesbare inhoud wordt genegeerd in plaats van te breken', () => {
  const opslag = nepOpslag({ 'tk-eerder-gezien': 'geen json' });
  assert.equal(vergelijkMetEerder('collega-1', ['contact'], opslag), null);
});

test('zonder opslag of zonder blokken gebeurt er niets', () => {
  assert.equal(vergelijkMetEerder('collega-1', [], nepOpslag()), null);
  assert.equal(vergelijkMetEerder('', ['contact'], nepOpslag()), null);
  assert.equal(vergelijkMetEerder('collega-1', ['contact'], null), null);
});

test('wissen laat niets achter', () => {
  const opslag = nepOpslag();
  vergelijkMetEerder('collega-1', ['contact'], opslag);
  vergeetEerderGezien(opslag);
  assert.equal(opslag.getItem('tk-eerder-gezien'), null);
});
