// Tests voor de hand-in-handleiding: de tien stukjes en het concept dat je er
// bij elk van krijgt.

import test from "node:test";
import assert from "node:assert/strict";

import { SECTIES, conceptVoorSectie } from "../src/data/app/handleiding.js";
import { kenmerk } from "../src/data/app/kenmerken.js";
import { SECTIES_UIT_PROFIEL } from "../src/lib/app/insightsParser.js";

test("elk stukje heeft een titel, een uitleg en een voorbeeld", () => {
  assert.equal(SECTIES.length, 11);
  SECTIES.forEach((s) => {
    assert.ok(s.titel && s.titel.length > 5, s.id);
    assert.ok(s.uitleg && s.uitleg.length > 10, s.id);
    assert.ok(s.voorbeeld && s.voorbeeld.length > 10, s.id);
    s.kenmerken.forEach((id) => assert.ok(kenmerk(id), `${s.id} verwijst naar onbekend punt ${id}`));
  });
});

test("alleen 'wat ik meebreng' heeft geen punten uit de twaalf", () => {
  // De app vraagt nergens wat je bijdraagt; dat staat alleen in je rapport en
  // in je eigen woorden. Een stukje zonder punten hoort daarom uit te leggen
  // waar de regels dan wél vandaan komen.
  const zonder = SECTIES.filter((s) => s.kenmerken.length === 0);
  assert.deepEqual(zonder.map((s) => s.id), ["meebreng"]);
  zonder.forEach((s) => assert.ok(s.profielUitleg, `${s.id} mist een uitleg bij de profielregels`));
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

test("de stukjes waar het rapport niets over zegt, zijn bekend", () => {
  // Het scherm zegt bij deze stukjes dat je profiel er niets over zegt. Die
  // lijst wordt afgeleid uit de koppeling in de parser, niet apart bijgehouden,
  // zodat hij meeverhuist als een kopje een ander stukje krijgt. Deze test is
  // er om te merken dát het schuift, niet om het tegen te houden.
  const buiten = SECTIES.map((s) => s.id).filter((id) => !SECTIES_UIT_PROFIEL.includes(id));
  assert.deepEqual(buiten, ["feedback", "spanning", "energie", "energieverlies"]);
  // En wat er wel in staat, bestaat ook echt.
  SECTIES_UIT_PROFIEL.forEach((id) =>
    assert.ok(SECTIES.some((s) => s.id === id), `de parser wijst naar onbekend stukje ${id}`)
  );
});
