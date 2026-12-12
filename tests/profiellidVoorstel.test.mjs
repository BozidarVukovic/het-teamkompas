// Een toegevoegd profiel koppelen aan de collega die later zelf inlogt.
//
// Het profiel hangt aan een naam en de collega aan een account; er was geen weg
// waarlangs die twee elkaar vonden. Deze tests leggen vast wat er wél en niet
// meegaat bij het koppelen -- vooral dat niet.

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  kanKlaarzetten, voorstelUitProfiellid, mogelijkeOntvangers, boodschapNaKlaarzetten,
  stelKoppelingenVoor,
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

/* ── alles in één keer voorstellen ─────────────────────────────── */

// Deze functie koppelt niets, hij stelt voor. Wat eruit komt staat op het
// scherm voordat er iets gebeurt, want koppelen op naam kan misgaan.

const MET_KLEUR = { insights: { voorkeurskleur: 'blauw' } };

test('een profiel vindt het teamlid dat zo heet', () => {
  const { paren, zonder } = stelKoppelingenVoor({
    profielleden: [{ id: 'p1', naam: 'Dennis Gordon', ...MET_KLEUR }],
    leden: [{ uid: 'u1', naam: 'Dennis Gordon' }, { uid: 'u2', naam: 'Nikki' }],
  });
  assert.equal(paren.length, 1);
  assert.equal(paren[0].ontvanger.uid, 'u1');
  assert.deepEqual(zonder, []);
});

test('hoofdletters en spaties maken niet uit', () => {
  const { paren } = stelKoppelingenVoor({
    profielleden: [{ id: 'p1', naam: '  dennis  gordon ', ...MET_KLEUR }],
    leden: [{ uid: 'u1', naam: 'Dennis Gordon' }],
  });
  assert.equal(paren.length, 1);
});

test('zonder naamgenoot met een account blijft het profiel liggen', () => {
  const { paren, zonder } = stelKoppelingenVoor({
    profielleden: [{ id: 'p1', naam: 'Irene', ...MET_KLEUR }],
    leden: [{ uid: 'u1', naam: 'Dennis Gordon' }],
  });
  assert.deepEqual(paren, []);
  assert.equal(zonder.length, 1);
  assert.match(zonder[0].reden, /Geen teamlid met deze naam/);
});

test('twee naamgenoten: kiezen doet de mens, niet de knop', () => {
  const { paren, zonder } = stelKoppelingenVoor({
    profielleden: [{ id: 'p1', naam: 'Jan', ...MET_KLEUR }],
    leden: [{ uid: 'u1', naam: 'Jan' }, { uid: 'u2', naam: 'Jan' }],
  });
  assert.deepEqual(paren, []);
  assert.match(zonder[0].reden, /Twee teamleden heten zo/);
});

test('zonder voorkeurskleur valt er niets klaar te zetten', () => {
  const { paren, zonder } = stelKoppelingenVoor({
    profielleden: [{ id: 'p1', naam: 'Dennis Gordon' }],
    leden: [{ uid: 'u1', naam: 'Dennis Gordon' }],
  });
  assert.deepEqual(paren, []);
  assert.match(zonder[0].reden, /voorkeurskleur/);
});

test('wat al klaargezet is blijft met rust', () => {
  // Opnieuw klaarzetten zou het voorstel overschrijven terwijl de collega er
  // misschien al mee bezig is.
  const { paren, zonder } = stelKoppelingenVoor({
    profielleden: [{ id: 'p1', naam: 'Dennis Gordon', voorgesteldAan: 'u1', ...MET_KLEUR }],
    leden: [{ uid: 'u1', naam: 'Dennis Gordon' }],
  });
  assert.deepEqual(paren, []);
  assert.deepEqual(zonder, []);
});

test('een begeleider krijgt geen voorstel', () => {
  const { paren, zonder } = stelKoppelingenVoor({
    profielleden: [{ id: 'p1', naam: 'Bozidar', ...MET_KLEUR }],
    leden: [{ uid: 'u1', naam: 'Bozidar', rol: 'begeleider' }],
  });
  assert.deepEqual(paren, []);
  assert.equal(zonder.length, 1);
});

test('niets in, niets uit', () => {
  assert.deepEqual(stelKoppelingenVoor(), { paren: [], zonder: [] });
});

test('een voornaam telt mee als hij één persoon aanwijst', () => {
  // De facilitator typt bij een rapport vaak alleen de voornaam; de collega
  // meldt zich aan met zijn volledige naam. Exact vergelijken vond die twee
  // nooit, en dan leek er niets te koppelen.
  const { paren } = stelKoppelingenVoor({
    profielleden: [{ id: 'p1', naam: 'Dennis', ...MET_KLEUR }],
    leden: [{ uid: 'u1', naam: 'Dennis Gordon' }, { uid: 'u2', naam: 'Anouk de Wit' }],
  });
  assert.equal(paren.length, 1);
  assert.equal(paren[0].ontvanger.uid, 'u1');
});

test('twee teamleden met dezelfde voornaam: geen koppeling', () => {
  const { paren, zonder } = stelKoppelingenVoor({
    profielleden: [{ id: 'p1', naam: 'Jacqueline', ...MET_KLEUR }],
    leden: [{ uid: 'u1', naam: 'Jacqueline Overduin' }, { uid: 'u2', naam: 'Jacqueline Trompetter' }],
  });
  assert.deepEqual(paren, []);
  assert.match(zonder[0].reden, /Twee teamleden heten zo/);
});

test('de initiaal brengt twee naamgenoten uit elkaar', () => {
  // "Jacqueline O." hoort bij Overduin en "Jacqueline T." bij Trompetter. Op
  // de voornaam alleen zouden het er twee zijn; de initiaal wijst er één aan.
  const { paren, zonder } = stelKoppelingenVoor({
    profielleden: [
      { id: 'p1', naam: 'Jacqueline O.', ...MET_KLEUR },
      { id: 'p2', naam: 'Jacqueline T.', ...MET_KLEUR },
    ],
    leden: [{ uid: 'u1', naam: 'Jacqueline Overduin' }, { uid: 'u2', naam: 'Jacqueline Trompetter' }],
  });
  assert.deepEqual(zonder, []);
  assert.equal(paren.find((p) => p.profiel.id === 'p1').ontvanger.uid, 'u1');
  assert.equal(paren.find((p) => p.profiel.id === 'p2').ontvanger.uid, 'u2');
});

test('zonder initiaal valt er niets te kiezen', () => {
  // Heten beide profielen alleen "Jacqueline", dan is er niets om op te
  // onderscheiden en hoort de app dat te zeggen in plaats van te gokken.
  const { paren, zonder } = stelKoppelingenVoor({
    profielleden: [
      { id: 'p1', naam: 'Jacqueline', ...MET_KLEUR },
      { id: 'p2', naam: 'Jacqueline', ...MET_KLEUR },
    ],
    leden: [{ uid: 'u1', naam: 'Jacqueline Overduin' }, { uid: 'u2', naam: 'Jacqueline Trompetter' }],
  });
  assert.deepEqual(paren, []);
  assert.equal(zonder.length, 2);
});

test('de volledige naam gaat voor de voornaam', () => {
  // Staat er een exacte match, dan telt die, ook als een voornaam ergens
  // anders ook zou passen.
  const { paren } = stelKoppelingenVoor({
    profielleden: [{ id: 'p1', naam: 'Jan Jansen', ...MET_KLEUR }],
    leden: [{ uid: 'u1', naam: 'Jan Jansen' }, { uid: 'u2', naam: 'Jan Pietersen' }],
  });
  assert.equal(paren.length, 1);
  assert.equal(paren[0].ontvanger.uid, 'u1');
});
