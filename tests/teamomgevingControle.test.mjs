import test from 'node:test';
import assert from 'node:assert/strict';
import { controleerOmgeving } from '../src/lib/app/teamomgevingControle.js';

const afsprakenTekst = `Twee afspraken uit de tweede teamdag.

[afspraken]

1. Eerste afspraak

   Een zin erbij.

   Trekker: Stéphanie

2. Tweede afspraak

   Nog een zin.

### Daarna
`;

const basis = () => ({
  titel: 'Testteam',
  onderdelen: [
    { id: 'overzicht', titel: 'Overzicht', tekst: 'Inleiding.\n\n[tijdlijn]\n\n### Een\n\nTekst.\n\n### Twee\n\nTekst.',
      inklapbaar: true, tijdlijn: [{ wanneer: '8 oktober', wat: 'Teamdag', stand: 'Afgerond' }] },
    { id: 'afspraken', titel: 'Onze afspraken', tekst: afsprakenTekst },
  ],
});

const teksten = (lijst) => lijst.map((m) => m.tekst).join(' | ');

test('een omgeving die klopt levert geen fouten op', () => {
  const { fouten } = controleerOmgeving(basis());
  assert.deepEqual(fouten, [], teksten(fouten));
});

test('een getal in de tekst dat niet klopt met het aantal kaarten is een fout', () => {
  const data = basis();
  data.onderdelen[1].tekst = afsprakenTekst.replace('Twee afspraken', 'Vijf afspraken');
  const uit = controleerOmgeving(data);
  assert.match(teksten(uit.fouten), /zegt .Vijf afspraken. maar er zijn 2/i);
});

test('koppen zonder uitklapbaar worden gemeld', () => {
  const data = basis();
  delete data.onderdelen[0].inklapbaar;
  const { letop } = controleerOmgeving(data);
  assert.match(teksten(letop), /2 koppen maar staat niet op uitklapbaar/);
});

test('eerste sectie open zonder uitklapbaar is een fout', () => {
  const data = basis();
  delete data.onderdelen[0].inklapbaar;
  data.onderdelen[0].eersteOpen = true;
  const { fouten } = controleerOmgeving(data);
  assert.match(teksten(fouten), /doet niets/);
});

test('een tijdlijnplek zonder haltes is een fout, en haltes zonder plek een let op', () => {
  const zonder = basis();
  delete zonder.onderdelen[0].tijdlijn;
  assert.match(teksten(controleerOmgeving(zonder).fouten), /geen haltes/);

  const losseHaltes = basis();
  losseHaltes.onderdelen[0].tekst = 'Alleen tekst.\n\n### Een\n\nA.\n\n### Twee\n\nB.';
  assert.match(teksten(controleerOmgeving(losseHaltes).letop), /geen regel \[tijdlijn\]/);
});

test('een afspraakkaart zonder trekker is een let op, zonder samenvatting een fout', () => {
  const uit = controleerOmgeving(basis());
  assert.match(teksten(uit.letop), /Zonder trekker: 2\. Tweede afspraak/);

  const data = basis();
  data.onderdelen[1].tekst = '[afspraken]\n\n1. Alleen een titel\n\n### Daarna\n';
  assert.match(teksten(controleerOmgeving(data).fouten), /geen samenvatting/);
});

test('ontbrekende of dubbele afsprakenmarkering wordt gemeld', () => {
  const geen = basis();
  geen.onderdelen[1].tekst = 'Gewone tekst zonder markering.';
  assert.match(teksten(controleerOmgeving(geen).fouten), /Nergens staat een regel \[afspraken\]/);

  const dubbel = basis();
  dubbel.onderdelen[0].tekst = afsprakenTekst;
  assert.match(teksten(controleerOmgeving(dubbel).fouten), /Meer dan één onderdeel/);
});

test('beloftetaal wordt opgemerkt', () => {
  const data = basis();
  data.onderdelen[0].tekst += '\n\nDe terugkoppeling is nog niet beschikbaar.';
  assert.match(teksten(controleerOmgeving(data).letop), /nog niet beschikbaar/);
});

test('een verwijzing naar een verborgen onderdeel is een fout', () => {
  const data = basis();
  data.onderdelen.push({ id: 'persoonlijk', titel: 'Persoonlijke ontwikkeling', tekst: 'Iets.', verborgen: true });
  data.onderdelen[1].tekst += '\n\nDe uitwerking staat bij Persoonlijke ontwikkeling.';
  assert.match(teksten(controleerOmgeving(data).fouten), /verborgen voor het team/);
});

test('een leeg zichtbaar onderdeel is een fout, een leeg verborgen onderdeel niet', () => {
  const data = basis();
  data.onderdelen.push({ id: 'nieuw', titel: 'Nieuw blok', tekst: '' });
  assert.match(teksten(controleerOmgeving(data).fouten), /leeg en toch zichtbaar/);
  data.onderdelen[2].verborgen = true;
  assert.ok(!/leeg en toch zichtbaar/.test(teksten(controleerOmgeving(data).fouten)));
});

test('een lege omgeving laat de controle niet omvallen', () => {
  assert.doesNotThrow(() => controleerOmgeving(null));
  assert.doesNotThrow(() => controleerOmgeving({ onderdelen: [null, undefined] }));
});

test('een getal over vragen elders in de omgeving telt niet mee', () => {
  // "Vijf vragen voordat we iets oppakken" gaat over de toets bij nieuw werk,
  // niet over de pulsmeting. Daar hoort de controle niet op af te gaan.
  const data = basis();
  data.onderdelen[1].tekst += '\n\nVijf vragen voordat we iets oppakken.';
  data.onderdelen.push({ id: 'teamcheck', titel: 'Teamcheck', inklapbaar: true, tekst:
    '### De vragen\n\nTekst.\n\n[vragen]\n\n1. Een\n\n   Stelling een.\n\n2. Twee\n\n   Stelling twee.\n\n### Slot\n\nNog iets.' });
  const uit = controleerOmgeving(data);
  assert.ok(!/pulsvragen/.test(teksten(uit.fouten)), teksten(uit.fouten));
});

test('een getal over vragen in het vragenonderdeel zelf telt wel', () => {
  const data = basis();
  data.onderdelen.push({ id: 'teamcheck', titel: 'Teamcheck', inklapbaar: true, tekst:
    '### De vijf vragen\n\nTekst.\n\n[vragen]\n\n1. Een\n\n   Stelling een.\n\n2. Twee\n\n   Stelling twee.\n\n### Slot\n\nNog iets.' });
  assert.match(teksten(controleerOmgeving(data).fouten), /maar er zijn 2 pulsvragen/);
});
