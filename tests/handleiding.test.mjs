// Tests voor de hand-in-handleiding: de tien stukjes en het concept dat je er
// bij elk van krijgt.

import test from "node:test";
import assert from "node:assert/strict";

import { SECTIES, conceptVoorSectie } from "../src/data/app/handleiding.js";
import { kenmerk } from "../src/data/app/kenmerken.js";

test("elk stukje heeft een titel, een uitleg, een voorbeeld en minstens een punt", () => {
  assert.equal(SECTIES.length, 10);
  SECTIES.forEach((s) => {
    assert.ok(s.titel && s.titel.length > 5, s.id);
    assert.ok(s.uitleg && s.uitleg.length > 10, s.id);
    assert.ok(s.voorbeeld && s.voorbeeld.length > 10, s.id);
    assert.ok(s.kenmerken.length >= 1, s.id);
    s.kenmerken.forEach((id) => assert.ok(kenmerk(id), `${s.id} verwijst naar onbekend punt ${id}`));
  });
});

test("zonder antwoorden komt er geen concept", () => {
  SECTIES.forEach((s) => assert.equal(conceptVoorSectie(s.id, {}), ""));
});

/* ------------------------------------------------- wat je van de ander vraagt

   "Wat ik van jou nodig heb" deelt zijn drie punten met drie andere stukjes.
   Dat is de bedoeling -- het vraagt dezelfde dingen van de andere kant -- maar
   het leverde wel drie keer dezelfde zin op die je elders al had gelezen, en in
   de ik-vorm terwijl de kop om een verzoek vraagt. */

test("het van-jou-stukje vraagt iets, het herhaalt niet", () => {
  const waarden = {
    tempo: { waarde: "bedachtzaam" },
    structuur: { waarde: "ruimte" },
    context: { waarde: "veel" },
    feedback: { waarde: "voorbeeld" },
    besluitvorming: { waarde: "meepraten" },
  };
  const vanJou = conceptVoorSectie("van-jou", waarden);
  const werk = conceptVoorSectie("hoe-ik-werk", waarden);
  const feedback = conceptVoorSectie("feedback", waarden);

  assert.ok(vanJou.length > 0);
  // Geen enkele zin uit de andere stukjes komt hier terug.
  [werk, feedback].forEach((ander) => {
    ander
      .split(". ")
      .filter((zin) => zin.trim().length > 10)
      .forEach((zin) => {
        assert.ok(!vanJou.includes(zin.trim()), `"${zin.trim()}" staat ook bij van-jou`);
      });
  });
  // En het is een verzoek: gericht aan de ander, niet aan jezelf.
  assert.ok(!vanJou.startsWith("Ik "), vanJou);
});

test("elk punt onder een verzoek-stukje heeft ook een verzoekzin", () => {
  SECTIES.filter((s) => s.vorm === "verzoek").forEach((s) => {
    s.kenmerken.forEach((id) => {
      kenmerk(id).opties.forEach((o) => {
        assert.ok(
          o.alsVerzoek && o.alsVerzoek.length > 10,
          `${id}/${o.id} mist een verzoekzin en valt dus terug op de ik-vorm`
        );
      });
    });
  });
});
