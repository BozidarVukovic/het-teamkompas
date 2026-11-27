import test from 'node:test';
import assert from 'node:assert/strict';
import { valideerOmgeving, splitsBestand, controleerPdf, normaliseerTekst, deelTekst, maakBronPakket, maakOnderdelenlijst, leesTijdlijn, splitsInSecties, magInklappen, eersteSectieOpen, heeftTijdlijnplek, leesVragen, heeftVragenplek, leesAfspraken, leesOpenVraag, pasWijzigingToe } from '../src/lib/app/teamomgeving.js';
import { createHash } from 'node:crypto';
const geldig = () => ({ versie:1, inhoud:{titel:'Testteam',onderdelen:[{id:'overzicht',titel:'Overzicht',tekst:'Alleen teamleden'}]},beheer:{tekst:'Apart'},bestanden:[] });
test('geldige teamomgeving wordt geaccepteerd', () => assert.equal(valideerOmgeving(geldig()).versie,1));
test('beheer kan niet als gewoon teamonderdeel worden geïmporteerd', () => {
  const data = geldig(); data.inhoud.onderdelen[0].id='beheer'; assert.throws(() => valideerOmgeving(data));
});
test('gereserveerde en dubbele onderdelen worden geweigerd', () => {
  const data = geldig(); data.inhoud.onderdelen.push(data.inhoud.onderdelen[0]); assert.throws(() => valideerOmgeving(data));
  data.inhoud.onderdelen=[{id:'documenten',titel:'Pdf',tekst:'x'}]; assert.throws(() => valideerOmgeving(data));
});
test('oversized data wordt geweigerd', () => {
  const data = geldig(); data.inhoud.onderdelen[0].tekst='x'.repeat(60001); assert.throws(() => valideerOmgeving(data));
});
test('pdfdelen worden zonder gegevensverlies opgesplitst', () => {
  const tekst='x'.repeat(1300001); const delen=splitsBestand(tekst);
  assert.equal(delen.length,3); assert.equal(delen.join(''),tekst); assert.ok(delen.every((d)=>d.length<=600000));
});
test('pdfintegriteit wordt gecontroleerd voor downloaden', async () => {
  const bytes=Buffer.from('%PDF-1.4\nTest');
  const bestand={base64:bytes.toString('base64'),sha256:createHash('sha256').update(bytes).digest('hex')};
  assert.deepEqual(Buffer.from(await controleerPdf(bestand)),bytes);
  await assert.rejects(controleerPdf({...bestand,base64:Buffer.from('%PDF-beschadigd').toString('base64')}));
});

// De brontekst schrijft een volgnummer soms in een eigen alinea. Dat is dezelfde
// lijst, alleen anders opgeschreven -- en het scherm moet hem als lijst tonen.
const LOSSE_NUMMERS = [
  'Onze aandacht',
  '',
  '1',
  '',
  'Verwachtingen van de leidinggevende',
  '',
  'Stand van zaken nog te bespreken',
  '',
  '2',
  '',
  'De B verfijnen en verdiepen',
  '',
  'Stand van zaken nog te bespreken',
].join('\n');

test('een volgnummer in een eigen alinea wordt een echt lijstitem', () => {
  const uit = normaliseerTekst(LOSSE_NUMMERS);
  assert.match(uit, /^1\. Verwachtingen van de leidinggevende$/m);
  assert.match(uit, /^2\. De B verfijnen en verdiepen$/m);
  assert.match(uit, /^ {3}Stand van zaken nog te bespreken$/m);
  assert.ok(uit.startsWith('Onze aandacht\n\n'));
});

test('normaliseren verandert geen woorden', () => {
  const woorden = (s) => s.split(/[^A-Za-zÀ-ÿ0-9]+/).filter(Boolean).join(' ');
  assert.equal(woorden(normaliseerTekst(LOSSE_NUMMERS)), woorden(LOSSE_NUMMERS));
});

test('een bestaande genummerde lijst blijft ongemoeid', () => {
  const al = '# Kop\n\n1. Eerste\n2. Tweede\n\nSlot.';
  assert.equal(normaliseerTekst(al), al);
});

test('een los nummer zonder inhoud erna blijft staan zoals het staat', () => {
  assert.equal(normaliseerTekst('Tekst\n\n7'), 'Tekst\n\n7');
  assert.equal(normaliseerTekst('1\n\n## Kop'), '1\n\n## Kop');
});

test('een jaartal of bedrag wordt niet als volgnummer gelezen', () => {
  const jaar = '2026\n\nHet jaar waarin we dit doen.';
  assert.equal(normaliseerTekst(jaar), jaar);
});

test('bij een tweecijferig nummer springt het vervolg ver genoeg in', () => {
  const uit = normaliseerTekst('10\n\nTiende actie\n\nNog te bespreken');
  assert.match(uit, /^ {4}Nog te bespreken$/m);
});

test('lege of ontbrekende tekst geeft een lege string', () => {
  assert.equal(normaliseerTekst(''), '');
  assert.equal(normaliseerTekst(undefined), '');
  assert.equal(normaliseerTekst(null), '');
});

// Een programma dat als losse regels met een punt ertussen is opgeschreven.
const PROGRAMMA = [
  'Overgenomen uit het opdrachtgeversvoorstel.',
  '',
  'Tijd \u00b7 Onderdeel \u00b7 Inhoud \u00b7',
  '',
  '08.45\u201309.15 \u00b7 Opening en terugblik \u00b7 Waar staan de vier opdrachten? \u00b7',
  '',
  '12.00\u201312.30 \u00b7 Lunch \u00b7 Pauze \u00b7',
  '',
  'Drie routes voor knelpunten',
].join('\n');

test('een tabel die als tekst is getypt wordt weer een tabel', () => {
  const delen = deelTekst(PROGRAMMA);
  assert.deepEqual(delen.map((d) => d.soort), ['tekst', 'tabel', 'tekst']);
  assert.deepEqual(delen[1].kop, ['Tijd', 'Onderdeel', 'Inhoud']);
  assert.equal(delen[1].rijen.length, 2);
  assert.deepEqual(delen[1].rijen[1], ['12.00\u201312.30', 'Lunch', 'Pauze']);
});

test('elke rij heeft evenveel cellen als de kop', () => {
  const { kop, rijen } = deelTekst(PROGRAMMA)[1];
  assert.ok(rijen.every((r) => r.length === kop.length));
});

test('een losse zin met een punt erin blijft gewone tekst', () => {
  const delen = deelTekst('Volgende teamdag \u00b7 8 oktober 2026\n\nWat belemmert ons?');
  assert.deepEqual(delen.map((d) => d.soort), ['tekst']);
});

test('een enkele regel is nog geen tabel', () => {
  const los = 'A \u00b7 B \u00b7 C\n\nGewone alinea.';
  assert.deepEqual(deelTekst(los).map((d) => d.soort), ['tekst']);
});

test('een opsomming met punten erin wordt niet als tabel gelezen', () => {
  const lijst = '- A \u00b7 B \u00b7 C\n- D \u00b7 E \u00b7 F';
  assert.deepEqual(deelTekst(lijst).map((d) => d.soort), ['tekst']);
});

test('een weggelaten regeleinde plakt geen woorden aan elkaar', () => {
  assert.equal(normaliseerTekst('Eerste teamdag<br>Afgerond'), 'Eerste teamdag  \nAfgerond');
  assert.equal(normaliseerTekst('Tweede teamdag<br />Voorstel'), 'Tweede teamdag  \nVoorstel');
});

test('een ander weggelaten label laat een spatie achter', () => {
  assert.equal(normaliseerTekst('<td>Eerste teamdag</td><td>Afgerond</td>').trim(), 'Eerste teamdag Afgerond');
});

test('een codeblok blijft ongemoeid', () => {
  const code = '```\n<br>\n```';
  assert.equal(normaliseerTekst(code), code);
});

test('een korte regel boven een kop wordt een bovenkopje', () => {
  const delen = deelTekst('Slot.\n\nOnze aandacht\n\n### Vier acties uit juni\n\nTekst.');
  assert.deepEqual(delen.map((d) => d.soort), ['tekst', 'bovenkopje', 'tekst']);
  assert.equal(delen[1].tekst, 'Onze aandacht');
});

test('een gewone zin boven een kop blijft een zin', () => {
  assert.deepEqual(deelTekst('Dit is een gewone zin die eindigt op een punt.\n\n## Kop').map((d) => d.soort), ['tekst']);
  assert.deepEqual(deelTekst('Onze aandacht\n\nGeen kop hierna.').map((d) => d.soort), ['tekst']);
});

test('een tabel met pijpen mag twee kolommen hebben', () => {
  const delen = deelTekst('| Wat | Wanneer |\n\n| --- | --- |\n\n| Teamdag | 8 oktober |\n\n| Terugblik | november |');
  assert.equal(delen.length, 1);
  assert.deepEqual(delen[0].kop, ['Wat', 'Wanneer']);
  assert.equal(delen[0].rijen.length, 2);
});

test('twee kolommen met een punt blijven gewone tekst', () => {
  const zinnen = 'Volgende teamdag \u00b7 8 oktober 2026\n\nVorige teamdag \u00b7 4 juni 2026';
  assert.deepEqual(deelTekst(zinnen).map((d) => d.soort), ['tekst']);
});

const geladen = () => ({
  inhoud: {
    titel: 'Testteam',
    intro: 'Een zin.',
    onderdelen: [{ id: 'overzicht', titel: 'Overzicht', tekst: 'Onze aandacht' }],
    documentContext: 'Context.',
    documenten: [{ id: 'handleiding', titel: 'Handleiding', naam: 'h.pdf', beschrijving: 'Kort', sha256: 'a'.repeat(64), delen: 2 }],
    aangemaaktOp: { seconds: 1, nanoseconds: 0 },
  },
  magBeheer: true,
  beheer: { tekst: 'Alleen voor begeleiders', notities: 'Wat ik in het gesprek zag' },
});

test('de brontekst komt eruit als een geldig pakket', () => {
  const pakket = maakBronPakket(geladen());
  assert.equal(valideerOmgeving(pakket).versie, 1);
  assert.equal(pakket.inhoud.onderdelen[0].tekst, 'Onze aandacht');
  assert.equal(pakket.beheer.tekst, 'Alleen voor begeleiders');
  assert.equal(pakket.inhoud.documentContext, 'Context.');
});

test('bespreeknotities en pdfinhoud gaan niet mee in de export', () => {
  const pakket = maakBronPakket(geladen());
  assert.equal(pakket.beheer.notities, undefined);
  assert.deepEqual(pakket.bestanden, []);
  assert.equal(pakket.inhoud.documenten[0].sha256, undefined);
  assert.ok(!JSON.stringify(pakket).includes('Wat ik in het gesprek zag'));
});

test('exporteren zonder omgeving geeft een nette fout', () => {
  assert.throws(() => maakBronPakket(null));
  assert.throws(() => maakBronPakket({ inhoud: {} }));
});

test('de stand van zaken van de laatste actie wordt geen bovenkopje', () => {
  const tekst = ['### Vier acties uit juni', '', '4', '', 'Meer met elkaar delen', '', 'Stand van zaken nog te bespreken', '', '### Ons traject', '', 'Slot.'].join('\n');
  const delen = deelTekst(tekst);
  assert.deepEqual(delen.map((d) => d.soort), ['tekst']);
  assert.match(delen[0].tekst, /^4\. Meer met elkaar delen$/m);
  assert.match(delen[0].tekst, /^ {3}Stand van zaken nog te bespreken$/m);
});

const inhoudMet = (onderdelen) => ({ onderdelen, documenten: [] });

test('zonder groepen is de navigatie een lopende lijst', () => {
  const groepen = maakOnderdelenlijst(inhoudMet([
    { id: 'overzicht', titel: 'Overzicht' },
    { id: 'afspraken', titel: 'Onze afspraken' },
  ]), false);
  assert.equal(groepen.length, 1);
  assert.deepEqual(groepen[0].items.map((i) => i.id), ['overzicht', 'afspraken', 'documenten']);
  assert.equal(groepen[0].naam, '');
});

test('een groep uit het pakket wordt een groep in de navigatie', () => {
  const groepen = maakOnderdelenlijst(inhoudMet([
    { id: 'overzicht', titel: 'Overzicht' },
    { id: 'afspraken', titel: 'Onze afspraken', groep: 'Samenwerken' },
    { id: 'experimenten', titel: 'Experimenten', groep: 'Samenwerken' },
    { id: 'teamdagen', titel: 'Onze teamdagen', groep: 'Traject' },
  ]), false);
  assert.deepEqual(groepen.map((g) => g.naam), ['', 'Samenwerken', 'Traject', '']);
  assert.deepEqual(groepen[1].items.map((i) => i.id), ['afspraken', 'experimenten']);
  assert.deepEqual(groepen[3].items.map((i) => i.id), ['documenten']);
});

test('beheer staat apart en alleen voor de begeleiders', () => {
  const zonder = maakOnderdelenlijst(inhoudMet([{ id: 'overzicht', titel: 'Overzicht' }]), false);
  assert.ok(!zonder.some((g) => g.items.some((i) => i.id === 'beheer')));
  const met = maakOnderdelenlijst(inhoudMet([{ id: 'overzicht', titel: 'Overzicht' }]), true);
  const laatste = met[met.length - 1];
  assert.equal(laatste.apart, true);
  assert.deepEqual(laatste.items.map((i) => i.id), ['beheer']);
});

test('een lege of ontbrekende inhoud geeft alleen de vaste onderdelen', () => {
  assert.deepEqual(maakOnderdelenlijst(null, false)[0].items.map((i) => i.id), ['documenten']);
  assert.deepEqual(maakOnderdelenlijst({}, false)[0].items.map((i) => i.id), ['documenten']);
});

test('een groep blijft behouden in de geexporteerde brontekst', () => {
  const omgeving = { inhoud: { titel: 'T', onderdelen: [{ id: 'afspraken', titel: 'Onze afspraken', groep: 'Samenwerken', tekst: 'x' }] } };
  assert.equal(maakBronPakket(omgeving).inhoud.onderdelen[0].groep, 'Samenwerken');
});

const TRAJECT = [
  { wanneer: '4 juni', wat: 'Eerste teamdag', stand: 'Afgerond' },
  { wanneer: '8 oktober', wat: 'Tweede teamdag', stand: 'Voorstel' },
  { wanneer: '30 dagen', wat: 'Toepassing', stand: 'Voorgesteld' },
];

test('een halte die afgerond is, wordt als afgerond gelezen', () => {
  const haltes = leesTijdlijn({ tijdlijn: TRAJECT });
  assert.deepEqual(haltes.map((h) => h.gedaan), [true, false, false]);
  assert.equal(haltes[0].wat, 'Eerste teamdag');
});

test('het pakket mag zelf zeggen of een halte achter de rug is', () => {
  const haltes = leesTijdlijn({ tijdlijn: [{ wanneer: 'Q1', stand: 'Loopt', gedaan: true }] });
  assert.equal(haltes[0].gedaan, true);
  assert.equal(haltes[0].wat, '');
});

test('zonder tijdlijn of met onzin komt er een lege lijst uit', () => {
  assert.deepEqual(leesTijdlijn(undefined), []);
  assert.deepEqual(leesTijdlijn({}), []);
  assert.deepEqual(leesTijdlijn({ tijdlijn: 'geen lijst' }), []);
  assert.deepEqual(leesTijdlijn({ tijdlijn: [null, {}, { wanneer: '  ' }] }), []);
});

test('de regel [tijdlijn] is een plek, geen tekst', () => {
  const delen = deelTekst('Een zin.\n\n[tijdlijn]\n\nNog een zin.');
  assert.deepEqual(delen.map((d) => d.soort), ['tekst', 'tijdlijn', 'tekst']);
  assert.ok(!JSON.stringify(delen).includes('[tijdlijn]'));
});

test('een tijdlijn blijft behouden in de geexporteerde brontekst', () => {
  const omgeving = { inhoud: { titel: 'T', onderdelen: [{ id: 'overzicht', titel: 'Overzicht', tekst: 'x', tijdlijn: TRAJECT }] } };
  assert.deepEqual(maakBronPakket(omgeving).inhoud.onderdelen[0].tijdlijn, TRAJECT);
});

test('een onderdeel zonder tijdlijn krijgt het veld niet cadeau', () => {
  const omgeving = { inhoud: { titel: 'T', onderdelen: [{ id: 'overzicht', titel: 'Overzicht', tekst: 'x' }] } };
  assert.equal('tijdlijn' in maakBronPakket(omgeving).inhoud.onderdelen[0], false);
});

test('een groep verzamelt zijn onderdelen ook als ze niet op elkaar volgen', () => {
  const groepen = maakOnderdelenlijst(inhoudMet([
    { id: 'overzicht', titel: 'Overzicht' },
    { id: 'afspraken', titel: 'Onze afspraken', groep: 'Samenwerken' },
    { id: 'teamdagen', titel: 'Onze teamdagen', groep: 'Traject' },
    { id: 'experimenten', titel: 'Experimenten', groep: 'Samenwerken' },
    { id: 'teamcheck', titel: 'Teamcheck', groep: 'Traject' },
  ]), false);
  assert.deepEqual(groepen.map((g) => g.naam), ['', 'Samenwerken', 'Traject', '']);
  assert.deepEqual(groepen[1].items.map((i) => i.id), ['afspraken', 'experimenten']);
  assert.deepEqual(groepen[2].items.map((i) => i.id), ['teamdagen', 'teamcheck']);
});

test('inspringing van een lijstitem blijft staan', () => {
  const lijst = '1. Eerste actie\n\n   Stand van zaken nog te bespreken\n\n2. Tweede actie';
  assert.equal(normaliseerTekst(lijst), lijst);
});

test('spaties die overblijven waar een label stond, worden er een', () => {
  assert.equal(normaliseerTekst('<b>Een</b>   <i>twee</i>').trim(), 'Een twee');
});

const WERKVORMEN = [
  'Vier werkvormen bij het traject.',
  '',
  '15 minuten \u00b7 rollen en processen',
  '',
  '### Een knelpunt verder brengen',
  '',
  '1. Beschrijf een situatie.',
  '',
  '> Voorkom dat een systeemprobleem een gedragsopdracht wordt.',
  '',
  '20 minuten \u00b7 elkaar begrijpen',
  '',
  '### Hand-in-Hand in een duo',
  '',
  '1. Kies een situatie.',
].join('\n');

test('een onderdeel valt uiteen in inleiding en secties', () => {
  const { inleiding, secties } = splitsInSecties(WERKVORMEN);
  assert.equal(inleiding, 'Vier werkvormen bij het traject.');
  assert.deepEqual(secties.map((s) => s.kop), ['Een knelpunt verder brengen', 'Hand-in-Hand in een duo']);
});

test('de korte regel boven een kop hoort bij die kop, niet bij de vorige', () => {
  const { secties } = splitsInSecties(WERKVORMEN);
  assert.equal(secties[0].bovenkopje, '15 minuten \u00b7 rollen en processen');
  assert.equal(secties[1].bovenkopje, '20 minuten \u00b7 elkaar begrijpen');
  assert.ok(!secties[0].tekst.includes('20 minuten'));
});

test('de inhoud van een sectie loopt tot de volgende kop', () => {
  const { secties } = splitsInSecties(WERKVORMEN);
  assert.match(secties[0].tekst, /Beschrijf een situatie/);
  assert.match(secties[0].tekst, /systeemprobleem/);
  assert.ok(!secties[0].tekst.includes('Hand-in-Hand'));
});

test('zonder koppen is alles inleiding', () => {
  const { inleiding, secties } = splitsInSecties('Een zin.\n\nNog een zin.');
  assert.equal(secties.length, 0);
  assert.equal(inleiding, 'Een zin.\n\nNog een zin.');
  assert.deepEqual(splitsInSecties(undefined), { inleiding: '', secties: [] });
});

test('een gewone zin boven een kop blijft in de vorige sectie staan', () => {
  const { secties } = splitsInSecties('### Een\n\nDit is een gewone zin die eindigt op een punt.\n\n### Twee');
  assert.equal(secties[1].bovenkopje, '');
  assert.match(secties[0].tekst, /gewone zin/);
});

test('inklappen is een keuze van het pakket, geen gok van het scherm', () => {
  assert.equal(magInklappen({ inklapbaar: true }), true);
  assert.equal(magInklappen({ inklapbaar: 'ja' }), false);
  assert.equal(magInklappen({}), false);
  assert.equal(magInklappen(null), false);
});

test('inklapbaar blijft behouden in de geexporteerde brontekst', () => {
  const omgeving = { inhoud: { titel: 'T', onderdelen: [{ id: 'leren', titel: 'Samen leren', tekst: 'x', inklapbaar: true }] } };
  assert.equal(maakBronPakket(omgeving).inhoud.onderdelen[0].inklapbaar, true);
});

test('het eerste blok staat open als het pakket dat zegt', () => {
  assert.equal(eersteSectieOpen({ inklapbaar: true, eersteOpen: true }), true);
  assert.equal(eersteSectieOpen({ inklapbaar: true }), false);
  assert.equal(eersteSectieOpen({ eersteOpen: 'ja' }), false);
  assert.equal(eersteSectieOpen(null), false);
});

test('de plek voor de tijdlijn wordt herkend', () => {
  assert.equal(heeftTijdlijnplek('Een zin.\n\n[tijdlijn]\n\nNog een.'), true);
  assert.equal(heeftTijdlijnplek('[tijdlijn]'), true);
  assert.equal(heeftTijdlijnplek('We noemen dit de [tijdlijn] van het team.'), false);
  assert.equal(heeftTijdlijnplek('Geen plek hier.'), false);
  assert.equal(heeftTijdlijnplek(undefined), false);
});

test('de tijdlijnplek zit in de sectie, niet in de inleiding', () => {
  const tekst = 'Inleiding zonder lijn.\n\n### Ons traject\n\n[tijdlijn]\n\nSlot.';
  const { inleiding, secties } = splitsInSecties(tekst);
  assert.equal(heeftTijdlijnplek(inleiding), false);
  assert.equal(heeftTijdlijnplek(secties[0].tekst), true);
});

test('eersteOpen blijft behouden in de geexporteerde brontekst', () => {
  const omgeving = { inhoud: { titel: 'T', onderdelen: [{ id: 'overzicht', titel: 'Overzicht', tekst: 'x', inklapbaar: true, eersteOpen: true }] } };
  const uit = maakBronPakket(omgeving).inhoud.onderdelen[0];
  assert.equal(uit.inklapbaar, true);
  assert.equal(uit.eersteOpen, true);
});

/* ── de vragenset uit de brontekst ─────────────────────────────── */

const metVragen = `### De vragen van de pulse

Inleiding.

[vragen]

1. Prioriteiten

   De prioriteiten uit onze OGSM helpen ons om keuzes te maken.

2. Kalender

   De HR-kalender maakt eigenaren en termijnen voldoende duidelijk.

### Open vraag

Wat helpt je het meest?
`;

test('zonder [vragen] komt er geen vragenset uit', () => {
  assert.equal(heeftVragenplek('### Kop\n\n1. Een\n\n   Twee\n'), false);
  assert.deepEqual(leesVragen('### Kop\n\n1. Een\n\n   Twee\n'), []);
});

test('de genummerde lijst onder [vragen] wordt de stellingen', () => {
  assert.equal(heeftVragenplek(metVragen), true);
  const vragen = leesVragen(metVragen);
  assert.equal(vragen.length, 2);
  assert.deepEqual(vragen[0], {
    id: 'prioriteiten',
    thema: 'Prioriteiten',
    tekst: 'De prioriteiten uit onze OGSM helpen ons om keuzes te maken.',
  });
  assert.equal(vragen[1].id, 'kalender');
});

test('een vraag zonder stelling telt niet mee', () => {
  const vragen = leesVragen('[vragen]\n\n1. Alleen een thema\n\n### Daarna\n');
  assert.deepEqual(vragen, []);
});

test('twee keer hetzelfde thema levert geen dubbel id op', () => {
  const vragen = leesVragen('[vragen]\n\n1. Focus\n\n   Eerste.\n\n2. Focus\n\n   Tweede.\n\n### Daarna\n');
  assert.deepEqual(vragen.map((v) => v.id), ['focus', 'focus-2']);
});

test('het id houdt geen accenten of leestekens over', () => {
  const vragen = leesVragen('[vragen]\n\n1. Afhankelijkheden & café\n\n   Een stelling.\n\n### Daarna\n');
  assert.equal(vragen[0].id, 'afhankelijkheden-cafe');
});

test('de afsprakenlezer trekt zich niets aan van [vragen]', () => {
  assert.deepEqual(leesAfspraken(metVragen).kaarten, []);
  const afspraken = '[afspraken]\n\n1. Titel\n\n   Zin.\n\n   Trekker: Jan\n\n### Daarna\n';
  assert.equal(leesAfspraken(afspraken).kaarten.length, 1);
  assert.deepEqual(leesVragen(afspraken), []);
});

test('de open vraag komt uit de alinea onder [openvraag]', () => {
  assert.equal(leesOpenVraag('### Open vraag\n\n[openvraag]\n\nWat helpt je het meest?\n'), 'Wat helpt je het meest?');
  assert.equal(leesOpenVraag('### Open vraag\n\nWat helpt je het meest?\n'), '', 'zonder markering geen eigen vraag');
  assert.equal(leesOpenVraag('[openvraag]\n\n### Meteen een kop\n'), '', 'een kop is geen open vraag');
  assert.equal(leesOpenVraag('[openvraag]\n'), '', 'zonder alinea erna geen open vraag');
});

test('de markeringen komen niet in de leesbare tekst terecht', () => {
  const uit = JSON.stringify(deelTekst('Zin.\n\n[vragen]\n\n1. Thema\n\n   Stelling.\n\n[openvraag]\n\nEen vraag?\n'));
  assert.ok(!uit.includes('[vragen]'));
  assert.ok(!uit.includes('[openvraag]'));
  assert.ok(uit.includes('Stelling.'), 'de lijst zelf blijft wel staan');
  assert.ok(uit.includes('Een vraag?'), 'de open vraag blijft wel staan');
});

/* ── een onderdeel beheren zonder de brontekst ─────────────────── */

const omgeving = () => ({
  titel: 'Testteam',
  onderdelen: [
    { id: 'overzicht', titel: 'Overzicht', tekst: 'Een', inklapbaar: true, eersteOpen: true,
      tijdlijn: [{ wanneer: '4 juni', wat: 'Eerste teamdag', stand: 'Afgerond' }] },
    { id: 'afspraken', titel: 'Onze afspraken', tekst: 'Twee', groep: 'Samenwerken' },
  ],
});

test('een titel en een groep zijn te wijzigen zonder de tekst te raken', () => {
  const uit = pasWijzigingToe(omgeving(), { instellingen: { id: 'afspraken', titel: 'Afspraken', groep: 'Traject' } });
  assert.equal(uit.onderdelen[1].titel, 'Afspraken');
  assert.equal(uit.onderdelen[1].groep, 'Traject');
  assert.equal(uit.onderdelen[1].tekst, 'Twee', 'de tekst blijft staan');
});

test('een lege groep haalt de groep weg in plaats van hem leeg te zetten', () => {
  const uit = pasWijzigingToe(omgeving(), { instellingen: { id: 'afspraken', groep: '   ' } });
  assert.ok(!('groep' in uit.onderdelen[1]), 'geen groep is geen lege groep');
});

test('een titel mag niet verdwijnen', () => {
  assert.throws(() => pasWijzigingToe(omgeving(), { instellingen: { id: 'afspraken', titel: '  ' } }), /titel/);
});

test('vlaggen gaan aan en helemaal weg, niet op false', () => {
  const aan = pasWijzigingToe(omgeving(), { instellingen: { id: 'afspraken', inklapbaar: true } });
  assert.equal(aan.onderdelen[1].inklapbaar, true);
  const uit = pasWijzigingToe(aan, { instellingen: { id: 'overzicht', eersteOpen: false } });
  assert.ok(!('eersteOpen' in uit.onderdelen[0]), 'uit betekent weg');
});

test('de tijdlijn is te vervangen en haltes zonder wanneer vallen af', () => {
  const uit = pasWijzigingToe(omgeving(), { tijdlijn: { id: 'overzicht', haltes: [
    { wanneer: '8 oktober', wat: 'Tweede teamdag', stand: 'Afgerond' },
    { wanneer: '  ', wat: 'Zonder datum', stand: 'Gepland' },
  ] } });
  assert.equal(uit.onderdelen[0].tijdlijn.length, 1);
  assert.equal(uit.onderdelen[0].tijdlijn[0].wanneer, '8 oktober');
});

test('een lege tijdlijn haalt het veld weg', () => {
  const uit = pasWijzigingToe(omgeving(), { tijdlijn: { id: 'overzicht', haltes: [] } });
  assert.ok(!('tijdlijn' in uit.onderdelen[0]));
});

test('een nieuw onderdeel komt verborgen binnen, op de gevraagde plek', () => {
  const uit = pasWijzigingToe(omgeving(), { nieuwOnderdeel: { titel: 'Persoonlijke ontwikkeling', na: 'overzicht' } });
  assert.equal(uit.onderdelen.length, 3);
  assert.equal(uit.onderdelen[1].id, 'persoonlijke-ontwikkeling', 'het adres komt uit de titel');
  assert.equal(uit.onderdelen[1].verborgen, true, 'leeg hoort niet meteen bij het team op het scherm');
  assert.equal(uit.onderdelen[1].tekst, '');
});

test('een nieuw onderdeel kan geen bestaand of gereserveerd adres krijgen', () => {
  assert.throws(() => pasWijzigingToe(omgeving(), { nieuwOnderdeel: { titel: 'Overzicht' } }), /al een onderdeel/);
  assert.throws(() => pasWijzigingToe(omgeving(), { nieuwOnderdeel: { titel: 'Beheer' } }), /gereserveerd/);
  assert.throws(() => pasWijzigingToe(omgeving(), { nieuwOnderdeel: { titel: '???' } }), /bruikbaar adres/);
});

test('de volgorde is te wisselen, maar alleen volledig', () => {
  const uit = pasWijzigingToe(omgeving(), { volgorde: { ids: ['afspraken', 'overzicht'] } });
  assert.deepEqual(uit.onderdelen.map((d) => d.id), ['afspraken', 'overzicht']);
  assert.throws(() => pasWijzigingToe(omgeving(), { volgorde: { ids: ['afspraken'] } }), /komt niet overeen/);
});

test('een wijziging aan een verdwenen onderdeel loopt niet stilletjes dood', () => {
  for (const wens of [
    { instellingen: { id: 'weg', titel: 'X' } },
    { tijdlijn: { id: 'weg', haltes: [] } },
  ]) assert.throws(() => pasWijzigingToe(omgeving(), wens), /staat niet meer/);
});

test('wat eruit komt blijft een geldige omgeving', () => {
  const uit = pasWijzigingToe(omgeving(), { nieuwOnderdeel: { titel: 'Nieuw blok' } });
  assert.doesNotThrow(() => valideerOmgeving({ versie: 1, inhoud: uit, beheer: { tekst: '' }, bestanden: [] }));
});

test('twee wijzigingen in één aanroep stapelen op elkaar', () => {
  // Het instellingenformulier stuurt instellingen en tijdlijn samen. Leest de
  // tweede opnieuw uit de bron, dan verdwijnt de eerste zonder foutmelding.
  const uit = pasWijzigingToe(omgeving(), {
    instellingen: { id: 'overzicht', titel: 'Waar we staan', inklapbaar: true },
    tijdlijn: { id: 'overzicht', haltes: [{ wanneer: '8 oktober', wat: 'Tweede teamdag', stand: 'Afgerond' }] },
  });
  assert.equal(uit.onderdelen[0].titel, 'Waar we staan', 'de titel mag niet zijn overschreven');
  assert.equal(uit.onderdelen[0].tijdlijn[0].wanneer, '8 oktober');
});

test('een nieuw onderdeel en een volgorde in één aanroep kunnen samen', () => {
  const uit = pasWijzigingToe(omgeving(), {
    nieuwOnderdeel: { titel: 'Derde blok' },
    volgorde: { ids: ['derde-blok', 'overzicht', 'afspraken'] },
  });
  assert.deepEqual(uit.onderdelen.map((d) => d.id), ['derde-blok', 'overzicht', 'afspraken']);
});
