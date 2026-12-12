// De e-mailadressen bij de toegevoegde profielen.
//
// Elf adressen één voor één invullen is elf keer een kaart openklappen; ze
// staan bij de facilitator al in een lijst. Deze tests leggen vast wat er uit
// zo'n geplakte lijst komt, en vooral wat er níet stil misgaat.

import test from "node:test";
import assert from "node:assert/strict";
import {
  adressleutel, adreslijstTekst, lijktOpAdres, leesAdreslijst, koppelAdressen,
  profielenZonderAdres,
} from "../src/lib/app/profielcontact.js";
import { initiaalsleutel, naamsleutel, voornaamsleutel } from "../src/lib/app/collegas.js";

const koppel = (profielleden, regels) => koppelAdressen({
  profielleden,
  regels,
  sleutelVan: naamsleutel,
  voornaamVan: voornaamsleutel,
  initiaalVan: initiaalsleutel,
});

test("een adres is hoofdletterloos en zonder spaties eromheen", () => {
  assert.equal(adressleutel("  Dennis.Gordon@Evides.NL "), "dennis.gordon@evides.nl");
  assert.equal(adressleutel(null), "");
});

test("wat op een adres lijkt en wat niet", () => {
  assert.equal(lijktOpAdres("a@b.nl"), true);
  assert.equal(lijktOpAdres("Dennis"), false);
  assert.equal(lijktOpAdres("a@b"), false, "zonder punt achter de @");
  assert.equal(lijktOpAdres("a b@c.nl"), false, "een spatie erin");
});

test("naam en adres uit een geplakte regel", () => {
  // Het stuk met een apenstaartje is het adres; de rest is de naam. Dan maakt
  // het niet uit in welke volgorde of met welk teken iemand plakt.
  const vormen = [
    "Dennis Gordon; dennis@evides.nl",
    "Dennis Gordon, dennis@evides.nl",
    "Dennis Gordon\tdennis@evides.nl",
    "dennis@evides.nl; Dennis Gordon",
    "Dennis Gordon   dennis@evides.nl",
  ];
  vormen.forEach((vorm) => {
    const { regels } = leesAdreslijst(vorm);
    assert.equal(regels.length, 1, vorm);
    assert.equal(regels[0].naam, "Dennis Gordon", vorm);
    assert.equal(regels[0].adres, "dennis@evides.nl", vorm);
  });
});

test("lege regels en regels zonder adres worden overgeslagen", () => {
  // Een kopregel uit een spreadsheet hoort geen foutmelding te zijn.
  const { regels } = leesAdreslijst("Naam; E-mail\n\nDennis; dennis@evides.nl\n   \n");
  assert.equal(regels.length, 1);
  assert.equal(regels[0].naam, "Dennis");
});

test("een adres dat niet klopt komt er wel uit, maar gemarkeerd", () => {
  const { regels } = leesAdreslijst("Anouk; anouk@evides");
  assert.equal(regels.length, 1);
  assert.equal(regels[0].geldig, false);
});

test("profielen krijgen het adres van de regel met hun naam", () => {
  const profielleden = [{ id: "p1", naam: "Dennis" }, { id: "p2", naam: "Anouk" }];
  const { regels } = leesAdreslijst("Dennis Gordon; dennis@evides.nl\nAnouk; anouk@evides.nl");
  const { paren, zonder, over } = koppel(profielleden, regels);

  assert.equal(paren.length, 2);
  assert.equal(paren.find((p) => p.profiel.id === "p1").adres, "dennis@evides.nl", "voornaam volstaat");
  assert.deepEqual(zonder, []);
  assert.deepEqual(over, []);
});

test("een regel die nergens bij past komt apart terug", () => {
  // Anders denkt de facilitator dat alles is gelukt terwijl er iemand mist.
  const { regels } = leesAdreslijst("Wim; wim@evides.nl");
  const { paren, zonder, over } = koppel([{ id: "p1", naam: "Dennis" }], regels);
  assert.deepEqual(paren, []);
  assert.equal(zonder.length, 1);
  assert.equal(over.length, 1);
  assert.equal(over[0].naam, "Wim");
});

test("twee Jacquelines zonder onderscheid: niet raden", () => {
  // Heten beide profielen alleen "Jacqueline", dan is er niets om op te
  // kiezen en hoort de app dat te zeggen in plaats van er één te gokken.
  const profielleden = [{ id: "p1", naam: "Jacqueline" }, { id: "p2", naam: "Jacqueline" }];
  const { regels } = leesAdreslijst("Jacqueline Overduin; jo@evides.nl\nJacqueline Trompetter; jt@evides.nl");
  const { paren, zonder } = koppel(profielleden, regels);
  assert.deepEqual(paren, []);
  assert.equal(zonder.length, 2);
});

test("een exacte naam wint van een voornaam", () => {
  const profielleden = [{ id: "p1", naam: "Jan Jansen" }];
  const { regels } = leesAdreslijst("Jan Jansen; jansen@evides.nl\nJan Pietersen; pietersen@evides.nl");
  const { paren } = koppel(profielleden, regels);
  assert.equal(paren.length, 1);
  assert.equal(paren[0].adres, "jansen@evides.nl");
});

test("een ongeldig adres koppelt nergens aan", () => {
  const { regels } = leesAdreslijst("Dennis; dennis@evides");
  const { paren, zonder, ongeldig } = koppel([{ id: "p1", naam: "Dennis" }], regels);
  assert.deepEqual(paren, []);
  assert.equal(zonder.length, 1);
  assert.equal(ongeldig.length, 1);
});

test("niets in, niets uit", () => {
  assert.deepEqual(leesAdreslijst("").regels, []);
  assert.deepEqual(leesAdreslijst(null).regels, []);
  const leeg = koppel([], []);
  assert.deepEqual(leeg.paren, []);
  assert.deepEqual(leeg.over, []);
});

/* ── wat er bij Evides misging ─────────────────────────────────── */

// Elf profielen, elf adressen, en vijf regels die bleven liggen. Alle drie de
// oorzaken staan hieronder; het zijn drie manieren waarop dezelfde persoon op
// twee plekken net anders is opgeschreven.

test("een dubbele punt plakt niet aan de naam", () => {
  // "Tessa: tessa@..." leverde de naam "Tessa:" op, en die matcht nergens mee.
  const { regels } = leesAdreslijst("Tessa: tessa.knijnenburg@evides.nl");
  const { paren } = koppel([{ id: "p1", naam: "Tessa" }], regels);
  assert.equal(paren.length, 1);
});

test("een accent telt niet mee", () => {
  // Het profiel heet "Stephanie", de lijst zegt "Stéphanie de Hooge".
  const { regels } = leesAdreslijst("Stéphanie de Hooge; s.dehooge@evides.nl");
  const { paren } = koppel([{ id: "p1", naam: "Stephanie" }], regels);
  assert.equal(paren.length, 1);
});

test("voornaam plus initiaal brengt twee naamgenoten uit elkaar", () => {
  // "Jacqueline O." hoort bij "Jacqueline Overduin" en niet bij Trompetter.
  // Op de volledige naam matcht het niet, op de voornaam zijn het er twee.
  const profielleden = [{ id: "p1", naam: "Jacqueline O." }, { id: "p2", naam: "Jacqueline T." }];
  const { regels } = leesAdreslijst(
    "Jacqueline Overduin; j.overduin@evides.nl\nJacqueline Trompetter; jt@evides.nl"
  );
  const { paren, zonder } = koppel(profielleden, regels);
  assert.deepEqual(zonder, []);
  assert.equal(paren.find((p) => p.profiel.id === "p1").adres, "j.overduin@evides.nl");
  assert.equal(paren.find((p) => p.profiel.id === "p2").adres, "jt@evides.nl");
});

test("tussenvoegsels staan de initiaal niet in de weg", () => {
  const { regels } = leesAdreslijst("Irene van der Wielen; irene@evides.nl");
  const { paren } = koppel([{ id: "p1", naam: "Irene W." }], regels);
  assert.equal(paren.length, 1);
});

test("de elf van Evides komen er alle elf doorheen", () => {
  const namen = ["Anouk", "Dennis", "Irene", "Jacomine", "Jacqueline O.", "Jacqueline T.",
    "Klazina", "Marleen", "Stephanie", "Tessa", "Yvon"];
  const profielleden = namen.map((naam, i) => ({ id: `p${i}`, naam }));
  const { regels } = leesAdreslijst([
    "Anouk: anouk.de.vaal@evides.nl",
    "Dennis: dennis.gordon@evides.nl",
    "Irene: irene.van.der.wielen@evides.nl",
    "Jacomine: janine.van.zoest@evides.nl",
    "Jacqueline Overduin: j.overduin@evides.nl",
    "Jacqueline Trompetter: jacqueline.trompetter02@evides.nl",
    "Klazina: klazina.oldenhuis@evides.nl",
    "Marleen: marleen.bhola@evides.nl",
    "Stéphanie de Hooge: s.dehooge@evides.nl",
    "Tessa: tessa.knijnenburg@evides.nl",
    "Yvon: yvon.lanting@evides.nl",
  ].join("\n"));

  const { paren, zonder, over } = koppel(profielleden, regels);
  assert.equal(paren.length, 11);
  assert.deepEqual(zonder, []);
  assert.deepEqual(over, []);
});

/* ------------------------------------------ terug naar een lijst om te bewerken */

const drie = [
  { id: "a", naam: "Anouk" },
  { id: "b", naam: "Dennis Gordon" },
  { id: "c", naam: "Stéphanie de Hooge" },
];

test("wat bewaard is komt terug in de schrijfwijze die weer te lezen is", () => {
  const tekst = adreslijstTekst({
    profielleden: drie,
    contacten: { a: "anouk@evides.nl", c: "stephanie@evides.nl" },
  });
  assert.equal(tekst, "Anouk; anouk@evides.nl\nStéphanie de Hooge; stephanie@evides.nl");

  // en die tekst is weer te lezen, anders is bewerken een eenrichtingsstraat
  const { regels } = leesAdreslijst(tekst);
  assert.equal(regels.length, 2);
  assert.deepEqual(regels.map((r) => r.adres), ["anouk@evides.nl", "stephanie@evides.nl"]);
  assert.deepEqual(regels.map((r) => r.naam), ["Anouk", "Stéphanie de Hooge"]);
});

test("zonder bewaarde adressen blijft het vak leeg in plaats van half gevuld", () => {
  assert.equal(adreslijstTekst({ profielleden: drie, contacten: {} }), "");
  assert.equal(adreslijstTekst(), "");
});

test("wie nog geen adres heeft is op naam te noemen", () => {
  const open = profielenZonderAdres({
    profielleden: drie,
    contacten: { a: "anouk@evides.nl" },
  });
  assert.deepEqual(open.map((p) => p.naam), ["Dennis Gordon", "Stéphanie de Hooge"]);
});

test("een leeg adres telt als geen adres, niet als ingevuld", () => {
  const open = profielenZonderAdres({ profielleden: drie, contacten: { a: "", b: "d@evides.nl" } });
  assert.deepEqual(open.map((p) => p.id), ["a", "c"]);
});
