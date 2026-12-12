// De e-mailadressen bij de toegevoegde profielen.
//
// Elf adressen één voor één invullen is elf keer een kaart openklappen; ze
// staan bij de facilitator al in een lijst. Deze tests leggen vast wat er uit
// zo'n geplakte lijst komt, en vooral wat er níet stil misgaat.

import test from "node:test";
import assert from "node:assert/strict";
import {
  adressleutel, lijktOpAdres, leesAdreslijst, koppelAdressen,
} from "../src/lib/app/profielcontact.js";
import { naamsleutel, voornaamsleutel } from "../src/lib/app/collegas.js";

const koppel = (profielleden, regels) =>
  koppelAdressen({ profielleden, regels, sleutelVan: naamsleutel, voornaamVan: voornaamsleutel });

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

test("twee Jacquelines: niet raden", () => {
  const profielleden = [{ id: "p1", naam: "Jacqueline O." }, { id: "p2", naam: "Jacqueline T." }];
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
