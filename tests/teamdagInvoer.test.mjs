import test from 'node:test';
import assert from 'node:assert/strict';
import {
  vindPlekken, maakBovenkopje, valideerInvoer, maakWijziging, telwoordVoorstel, legeInvoer,
} from '../src/lib/app/teamdagInvoer.js';
import { deelTekst, leesAfspraken, leesTijdlijn, splitsInSecties, pasWijzigingToe, telwoordVan } from '../src/lib/app/teamomgeving.js';
import { controleerOmgeving } from '../src/lib/app/teamomgevingControle.js';

// Een omgeving met dezelfde vorm als die van de eerste klant: de terugblikken
// onder een bovenkopje met een datum, de afspraken onder [afspraken] met een
// kop eronder, en de tijdlijn als gegevens bij het overzicht.
const omgeving = () => ({
  titel: 'HR B&B',
  onderdelen: [
    {
      id: 'overzicht', titel: 'Overzicht', inklapbaar: true, eersteOpen: true,
      tekst: 'Waar we nu staan · november 2026\n\nDe werkaanpak loopt sinds begin november.\n\nHoe het verder gaat\n\n### De komende maanden\n\n[tijdlijn]',
      tijdlijn: [
        { wanneer: '8 oktober', wat: 'Tweede teamdag', stand: 'Afgerond' },
        { wanneer: 'Begin december', wat: 'Eerste pulsmeting', stand: 'Gepland' },
      ],
    },
    {
      id: 'afspraken', titel: 'Onze afspraken', inklapbaar: true,
      tekst: 'Twee afspraken uit de tweede teamdag van 8 oktober.\n\n[afspraken]\n\n1. Bij nieuw werk maken we een bewuste keuze\n\n   Vijf vragen voordat we iets oppakken.\n\n   Trekker: het hele team\n\n2. De HR-kalender wordt concreter\n\n   Eigenaar, resultaat en termijnen per onderwerp.\n\n### De toets bij nieuw werk\n\n1. Wat is de vraag?\n2. Hoort het bij B&B?',
    },
    {
      id: 'workshops', titel: 'Onze teamdagen', inklapbaar: true,
      tekst: '4 juni 2026 · terugblik\n\n### Elkaar kennen en richting vinden\n\nDe teamscan gaf taal aan onze samenwerking.',
    },
  ],
});

const invoer = (extra = {}) => ({
  ...legeInvoer(),
  datum: '27 november 2026',
  soort: 'terugblik',
  titel: 'Samen kiezen en afmaken',
  terugblik: 'We begonnen met een ronde.\n\nDaarna kozen we twee spanningen.',
  ...extra,
});

test('de plekken worden uit de inhoud afgeleid, niet vastgelegd', () => {
  const plekken = vindPlekken(omgeving());
  assert.equal(plekken.terugblik.id, 'workshops');
  assert.equal(plekken.afspraken.id, 'afspraken');
  assert.equal(plekken.tijdlijn.id, 'overzicht');
});

test('een omgeving zonder die markeringen levert geen plekken op', () => {
  const kaal = { onderdelen: [{ id: 'start', titel: 'Start', tekst: 'Alleen tekst.' }] };
  assert.deepEqual(vindPlekken(kaal), { terugblik: null, afspraken: null, tijdlijn: null });
});

// Het punt van dit bestand: de gegenereerde vorm moet door de parsers van de
// app heen komen. Niet een regex die op de regex lijkt, maar deelTekst zelf.
test('de terugblik wordt als bovenkopje met sectie gelezen', () => {
  const { wijziging } = maakWijziging(omgeving(), invoer());
  const tekst = wijziging.onderdelen.find((o) => o.id === 'workshops').tekst;
  const delen = deelTekst(tekst);
  const kopjes = delen.filter((d) => d.soort === 'bovenkopje').map((d) => d.tekst);
  assert.deepEqual(kopjes, ['4 juni 2026 · terugblik', '27 november 2026 · terugblik']);
  const secties = splitsInSecties(tekst).secties;
  assert.equal(secties.length, 2);
  assert.equal(secties[1].kop, 'Samen kiezen en afmaken');
  assert.equal(secties[1].bovenkopje, '27 november 2026 · terugblik');
  assert.ok(secties[1].tekst.includes('twee spanningen'));
});

test('de terugblik komt achter de bestaande dagen, niet ervoor', () => {
  const { wijziging } = maakWijziging(omgeving(), invoer());
  const tekst = wijziging.onderdelen.find((o) => o.id === 'workshops').tekst;
  assert.ok(tekst.indexOf('4 juni') < tekst.indexOf('27 november'));
});

test('nieuwe kaarten worden als afspraken gelezen en tellen door', () => {
  const { wijziging } = maakWijziging(omgeving(), invoer({
    afspraken: [
      { titel: 'Afhankelijkheden komen op tafel', samenvatting: 'De kalender zegt niet wie capaciteit van een ander team nodig heeft.', trekker: 'Stéphanie', toelichting: 'Dat gesprek begint bij het MT.' },
      { titel: 'Experimenten afronden en vieren', samenvatting: 'Wat heeft het opgeleverd en wat houden we vast?', trekker: '' },
    ],
  }));
  const tekst = wijziging.onderdelen.find((o) => o.id === 'afspraken').tekst;
  const { kaarten } = leesAfspraken(tekst);
  assert.equal(kaarten.length, 4);
  assert.deepEqual(kaarten.map((k) => k.nummer), [1, 2, 3, 4]);
  assert.equal(kaarten[2].titel, 'Afhankelijkheden komen op tafel');
  assert.equal(kaarten[2].trekker, 'Stéphanie');
  assert.equal(kaarten[2].toelichting, 'Dat gesprek begint bij het MT.');
  assert.equal(kaarten[3].trekker, '');
});

// Onder de afspraken staat een ### met de toets bij nieuw werk. Een kaart die
// daarachter belandt, leest leesAfspraken niet meer -- en dat gaat stil.
test('kaarten komen vóór de kop die onder de lijst staat', () => {
  const { wijziging } = maakWijziging(omgeving(), invoer({
    afspraken: [{ titel: 'Klazina en Tessa sluiten aan', samenvatting: 'Stéphanie praat hen bij.' }],
  }));
  const tekst = wijziging.onderdelen.find((o) => o.id === 'afspraken').tekst;
  assert.ok(tekst.indexOf('Klazina') < tekst.indexOf('### De toets bij nieuw werk'));
  assert.ok(tekst.includes('### De toets bij nieuw werk'));
  assert.equal(leesAfspraken(tekst).kaarten.length, 3);
});

test('het telwoord wordt voorgesteld en houdt zijn hoofdletter', () => {
  const voorstel = telwoordVoorstel('Zes afspraken uit de tweede teamdag.', 8);
  assert.equal(voorstel.was, 'Zes afspraken');
  assert.equal(voorstel.wordt, 'Acht afspraken');
  assert.equal(voorstel.tekst, 'Acht afspraken uit de tweede teamdag.');
  assert.equal(telwoordVoorstel('zes afspraken', 8).wordt, 'acht afspraken');
  assert.equal(telwoordVoorstel('Acht afspraken', 8), null);
  assert.equal(telwoordVoorstel('Geen getal te zien', 8), null);
  assert.equal(telwoordVan(1), 'één');
  assert.equal(telwoordVan(13), '');
});

test('het telwoord in de afsprakentekst wordt meteen gelijkgetrokken', () => {
  const { wijziging, voorbeeld } = maakWijziging(omgeving(), invoer({
    afspraken: [{ titel: 'Derde afspraak', samenvatting: 'Een zin.' }],
  }));
  const tekst = wijziging.onderdelen.find((o) => o.id === 'afspraken').tekst;
  assert.ok(tekst.startsWith('Drie afspraken uit de tweede teamdag'));
  assert.ok(voorbeeld.some((v) => v.wat.includes('“Twee afspraken” wordt “Drie afspraken”')));
});

test('de tijdlijn gaat alleen mee als hij verandert', () => {
  const huidig = leesTijdlijn(omgeving().onderdelen[0]).map((h) => ({ wanneer: h.wanneer, wat: h.wat, stand: h.stand }));
  const gelijk = maakWijziging(omgeving(), invoer({ haltes: huidig }));
  assert.equal(gelijk.wijziging.tijdlijn, undefined);

  const anders = maakWijziging(omgeving(), invoer({
    haltes: [...huidig, { wanneer: '27 november', wat: 'Derde teamdag', stand: 'Afgerond' }],
  }));
  assert.equal(anders.wijziging.tijdlijn.id, 'overzicht');
  assert.equal(anders.wijziging.tijdlijn.haltes.length, 3);
  assert.ok(anders.voorbeeld.some((v) => v.wat === 'de tijdlijn bijgewerkt'));
});

test('alles uit één invulling landt in één wijziging', () => {
  const bron = omgeving();
  const { wijziging } = maakWijziging(bron, invoer({
    afspraken: [{ titel: 'Afhankelijkheden op tafel', samenvatting: 'Tijdig afstemmen.' }],
    haltes: [{ wanneer: '27 november', wat: 'Derde teamdag', stand: 'Afgerond' }],
  }));
  const na = pasWijzigingToe(bron, wijziging);
  const opId = Object.fromEntries(na.onderdelen.map((deel) => [deel.id, deel]));
  assert.ok(opId.workshops.tekst.includes('Samen kiezen en afmaken'));
  assert.equal(leesAfspraken(opId.afspraken.tekst).kaarten.length, 3);
  assert.equal(opId.overzicht.tijdlijn.length, 1);
  // De bron blijft zoals hij was: de wijziging maakt een nieuwe stand.
  assert.equal(bron.onderdelen[2].tekst.includes('Samen kiezen'), false);
});

test('de omgeving blijft na het opslaan door de controle komen', () => {
  const bron = omgeving();
  const { wijziging } = maakWijziging(bron, invoer({
    afspraken: [{ titel: 'Afhankelijkheden op tafel', samenvatting: 'Tijdig afstemmen.', trekker: 'Stéphanie' }],
  }));
  const na = pasWijzigingToe(bron, wijziging);
  const { fouten } = controleerOmgeving(na);
  assert.deepEqual(fouten, []);
});

test('een invulling zonder samenvatting wordt tegengehouden', () => {
  const fouten = valideerInvoer(invoer({ afspraken: [{ titel: 'Zonder zin', samenvatting: '' }] }), vindPlekken(omgeving()));
  assert.ok(fouten.some((f) => f.includes('geen samenvatting')));
});

test('een bovenkopje dat geen bovenkopje meer is, wordt tegengehouden', () => {
  const plekken = vindPlekken(omgeving());
  assert.ok(valideerInvoer(invoer({ datum: 'woensdag de zevenentwintigste november van het jaar 2026' }), plekken)
    .some((f) => f.includes('tekens') || f.includes('te lang')));
  assert.ok(valideerInvoer(invoer({ soort: 'terugblik · met Stéphanie' }), plekken)
    .some((f) => f.includes('één ·')));
  // Alleen een eindpunt aan het slot van de regel maakt er een alinea van; een
  // komma halverwege stoort de parser niet en wordt dus niet tegengehouden.
  assert.ok(valideerInvoer(invoer({ soort: 'terugblik:' }), plekken)
    .some((f) => f.includes('punt of komma')));
  assert.deepEqual(valideerInvoer(invoer({ datum: '27 november 2026,' }), plekken), []);
});

test('opmaak die de lijst afkapt, wordt tegengehouden', () => {
  const plekken = vindPlekken(omgeving());
  const fouten = valideerInvoer(invoer({
    afspraken: [{ titel: 'Goed', samenvatting: 'Een zin.', toelichting: '### Een kop in de toelichting' }],
  }), plekken);
  assert.ok(fouten.some((f) => f.includes('kapt de lijst af')));
  assert.ok(valideerInvoer(invoer({ afspraken: [{ titel: '- Met een streepje', samenvatting: 'Een zin.' }] }), plekken)
    .some((f) => f.includes('mag niet met')));
});

test('een trekker in het verkeerde veld wordt gesignaleerd', () => {
  const fouten = valideerInvoer(invoer({
    afspraken: [{ titel: 'Goed', samenvatting: 'Trekker: Stéphanie' }],
  }), vindPlekken(omgeving()));
  assert.ok(fouten.some((f) => f.includes('trekkerveld')));
});

test('niets ingevuld levert geen wijziging op', () => {
  const leeg = maakWijziging(omgeving(), legeInvoer());
  assert.equal(leeg.wijziging, null);
  assert.ok(leeg.fouten.length);
});

test('het bovenkopje blijft leesbaar als de soort ontbreekt', () => {
  assert.equal(maakBovenkopje('27 november 2026', ''), '27 november 2026');
  assert.equal(maakBovenkopje('', 'terugblik'), 'terugblik');
  assert.equal(maakBovenkopje(' 27  november 2026 ', 'Terugblik'), '27 november 2026 · terugblik');
});
