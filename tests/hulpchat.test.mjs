// Tests voor de hulpchat.
//
// De chat zegt iets over je voortgang en over wat je team ziet. Dat zijn
// uitspraken waar iemand op vertrouwt, dus ze moeten uit de echte stand komen
// en niet uit een vaste tekst. En wat hij niet weet, moet hij niet verzinnen.

import test from "node:test";
import assert from "node:assert/strict";

import { maakContext, beantwoord, voorbeeldvragen, begroeting } from "../src/lib/app/hulpchat.js";
import {
  meldPoging,
  meldPuntGeopend,
  vergeetBezoek,
  POGINGEN_VOOR_MELDING,
} from "../src/lib/app/hulpchatTrigger.js";

const voortgang = (extra = {}) => ({
  van: 12,
  ingevuld: 12,
  nagelopen: 12,
  gedeeld: 3,
  compleet: true,
  ikBegeleid: false,
  volgende: { id: "gedeeld", naar: "/app/profiel?doen=gedeeld", open: 9 },
  ...extra,
});

/* ------------------------------------------------------------------ context */

test("de context houdt alleen tellingen en een bestemming vast", () => {
  const ctx = maakContext({ voortgang: voortgang(), scherm: "profiel", teamNaam: "Thuis" });
  const sleutels = Object.keys(ctx).sort();
  assert.deepEqual(sleutels, [
    "compleet", "gedeeld", "ikBegeleid", "ingevuld", "nagelopen", "scherm", "teamNaam", "van", "volgende",
  ]);
  // De volgende stap draagt waar hij heen gaat, niet wat erin staat.
  assert.deepEqual(Object.keys(ctx.volgende).sort(), ["id", "naar", "open"]);
});

test("er komt geen profielinhoud in de context terecht", () => {
  const ctx = maakContext({
    voortgang: {
      ...voortgang(),
      // Zoals bepaalVoortgang hem teruggeeft: met van alles erin dat de chat niet hoort te zien.
      onderdelen: [{ id: "ingevuld", uitleg: "Bij hoeveel van de twaalf punten staat een antwoord." }],
      kenmerken: [{ kenmerkId: "tempo", waarde: "bedachtzaam" }],
      insights: { voorkeurskleur: "blauw" },
    },
    teamNaam: "Thuis",
  });
  const alsTekst = JSON.stringify(ctx);
  assert.ok(!alsTekst.includes("bedachtzaam"), "een antwoord op een punt hoort er niet in");
  assert.ok(!alsTekst.includes("blauw"), "het Insights-profiel hoort er niet in");
  assert.ok(!alsTekst.includes("kenmerken"), "de punten zelf horen er niet in");
});

/* ---------------------------------------------------------------- antwoorden */

test("bij twaalf nagelopen en drie gedeeld noemt hij beide getallen", () => {
  const ctx = maakContext({ voortgang: voortgang() });
  const a = beantwoord("Waar ga ik verder?", ctx);
  assert.equal(a.tekst, "Je hebt alle 12 profielpunten nagelopen. Je team kan 3 punten zien.");
  assert.equal(a.knop.label, "Bekijk wat je deelt");
});

test("bij zeven nagelopen wijst hij naar het volgende punt", () => {
  const ctx = maakContext({
    voortgang: voortgang({
      nagelopen: 7,
      gedeeld: 0,
      compleet: false,
      volgende: { id: "nagelopen", naar: "/app/profiel?doen=nagelopen", open: 5 },
    }),
  });
  const a = beantwoord("waar ga ik verder", ctx);
  assert.equal(a.tekst, "Je hebt 7 van de 12 punten nagelopen. Wil je verder met het volgende punt?");
  assert.equal(a.knop.naar, "/app/profiel?doen=nagelopen");
});

test("de getallen komen uit de stand, niet uit de tekst", () => {
  const een = beantwoord("wat ziet mijn team", maakContext({ voortgang: voortgang({ gedeeld: 1 }) }));
  const geen = beantwoord("wat ziet mijn team", maakContext({ voortgang: voortgang({ gedeeld: 0 }) }));
  assert.match(een.tekst, /1 punt van je zien/);
  assert.match(geen.tekst, /deelt op dit moment niets/);
});

test("een begeleider krijgt te horen dat hij zelf niets deelt", () => {
  const ctx = maakContext({ voortgang: voortgang({ ikBegeleid: true, gedeeld: 0 }) });
  assert.match(beantwoord("wat ziet mijn team", ctx).tekst, /begeleidt dit team/);
});

test("wat de chat niet weet, verzint hij niet", () => {
  const ctx = maakContext({ voortgang: voortgang() });
  const a = beantwoord("hoeveel verdient mijn collega", ctx);
  assert.equal(a.id, "onbekend");
  assert.match(a.tekst, /weet ik niet genoeg van/);
  assert.ok(a.knop, "ook dan wijst hij naar een scherm");
});

test("een lege vraag is geen onbekende vraag", () => {
  assert.equal(beantwoord("   ", maakContext({ voortgang: voortgang() })).id, "leeg");
});

test("hoofdletters en leestekens maken niet uit", () => {
  const ctx = maakContext({ voortgang: voortgang() });
  assert.equal(beantwoord("WAT ZIET MIJN TEAM?!", ctx).id, "zichtbaarheid");
  assert.equal(beantwoord("Kan ik het delen weer intrekken...", ctx).id, "delen-terugdraaien");
});

test("elk scherm heeft twee voorbeeldvragen en een begroeting", () => {
  ["profiel", "delen"].forEach((scherm) => {
    const ctx = maakContext({ voortgang: voortgang(), scherm });
    const vragen = voorbeeldvragen(ctx);
    assert.equal(vragen.length, 2);
    assert.ok(begroeting(ctx).length > 10);
    // Een voorbeeldvraag die de chat zelf niet begrijpt is een slechte grap.
    vragen.forEach((v) => assert.notEqual(beantwoord(v, ctx).id, "onbekend", v));
  });
});

/* ------------------------------------------------------------------ trigger */

function opslag() {
  const inhoud = new Map();
  return {
    getItem: (k) => (inhoud.has(k) ? inhoud.get(k) : null),
    setItem: (k, v) => inhoud.set(k, v),
    removeItem: (k) => inhoud.delete(k),
  };
}

test("de melding komt pas bij de tweede poging", () => {
  const o = opslag();
  assert.equal(meldPoging(o), false);
  assert.equal(meldPoging(o), POGINGEN_VOOR_MELDING === 2);
});

test("de melding komt maar één keer per bezoek", () => {
  const o = opslag();
  meldPoging(o);
  assert.equal(meldPoging(o), true);
  assert.equal(meldPoging(o), false);
  assert.equal(meldPoging(o), false);
});

test("wie een punt heeft geopend krijgt geen melding meer", () => {
  const o = opslag();
  meldPoging(o);
  meldPuntGeopend(o);
  assert.equal(meldPoging(o), false);
});

test("een nieuw bezoek begint opnieuw", () => {
  const o = opslag();
  meldPoging(o);
  meldPoging(o);
  vergeetBezoek(o);
  assert.equal(meldPoging(o), false);
  assert.equal(meldPoging(o), true);
});

test("zonder opslag werkt alles, er komt alleen geen melding", () => {
  assert.equal(meldPoging(null), false);
  assert.doesNotThrow(() => meldPuntGeopend(null));
  const stuk = {
    getItem: () => { throw new Error("geblokkeerd"); },
    setItem: () => { throw new Error("geblokkeerd"); },
  };
  assert.doesNotThrow(() => meldPoging(stuk));
});
