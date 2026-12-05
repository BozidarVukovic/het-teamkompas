// Tests voor de hulpchat.
//
// De chat zegt iets over je voortgang en over wat je team ziet. Dat zijn
// uitspraken waar iemand op vertrouwt, dus ze moeten uit de echte stand komen
// en niet uit een vaste tekst. En wat hij niet weet, moet hij niet verzinnen.

import test from "node:test";
import assert from "node:assert/strict";

import {
  maakContext, beantwoord, voorbeeldvragen, begroeting, rangschik, DREMPEL,
} from "../src/lib/app/hulpchat.js";
import { ANTWOORDEN, antwoordMet } from "../src/data/app/hulpantwoorden.js";
import {
  meldPoging,
  meldPuntGeopend,
  meldSchermwissel,
  meldStilstand,
  meldVoortgang,
  staatStil,
  kennismaking,
  vergeetBezoek,
  POGINGEN_VOOR_MELDING,
  SCHERMEN_VOOR_MELDING,
  STILSTAND_DAGEN,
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
  assert.equal(a.tekst, "Je hebt alle 12 profielpunten nagelopen. Je team kan 3 punten van je zien.");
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

test("wat de chat niet zeker weet, raadt hij niet maar vraagt hij na", () => {
  const ctx = maakContext({ voortgang: voortgang() });
  const a = beantwoord("hoeveel verdient mijn collega", ctx);
  assert.equal(a.id, "bedoel-je");
  assert.ok(a.onzeker, "dit hoort als onzeker te tellen, want daar groeit de bibliotheek van");
  assert.ok(a.verder.length > 0, "en er staan onderwerpen bij om uit te kiezen");
});

test("een vraag die nergens over gaat, krijgt geen gezocht antwoord", () => {
  const ctx = maakContext({ voortgang: voortgang() });
  const a = beantwoord("hoe maak ik pasta carbonara", ctx);
  assert.equal(a.id, "onbekend");
  assert.ok(a.onzeker);
  assert.ok(a.knop, "ook dan wijst hij naar iemand die het wel weet");
});

test("een lege vraag is geen onbekende vraag", () => {
  assert.equal(beantwoord("   ", maakContext({ voortgang: voortgang() })).id, "leeg");
});

test("hoofdletters en leestekens maken niet uit", () => {
  const ctx = maakContext({ voortgang: voortgang() });
  assert.equal(beantwoord("WAT ZIET MIJN TEAM?!", ctx).id, "delen-wat-ziet-team");
  assert.equal(beantwoord("Kan ik het delen weer intrekken...", ctx).id, "delen-intrekken");
});

const SCHERMEN = [
  "start", "profiel", "delen", "handleiding", "ik", "samenwerken", "hulp",
  "team", "teambeeld", "teamomgeving", "doelen", "gegevens",
];

test("elk scherm heeft voorbeeldvragen en een begroeting", () => {
  SCHERMEN.forEach((scherm) => {
    const ctx = maakContext({ voortgang: voortgang(), scherm });
    const vragen = voorbeeldvragen(ctx);
    assert.ok(vragen.length >= 2, `${scherm}: te weinig voorbeelden`);
    assert.ok(begroeting(ctx).length > 10, `${scherm}: geen begroeting`);
    // Een voorbeeldvraag die de chat zelf niet begrijpt is een slechte grap.
    vragen.forEach((v) => {
      const a = beantwoord(v, ctx);
      assert.ok(!a.onzeker, `${scherm}: op het voorbeeld "${v}" komt geen antwoord`);
    });
  });
});

/* ------------------------------------------------------- de bibliotheek zelf */

test("elk antwoord is te vinden met zijn eigen vraag, vanaf elk scherm", () => {
  // Dit is de belangrijkste test van het stel. Een antwoord dat in de
  // bibliotheek staat maar niet te vinden is, bestaat niet.
  for (const a of ANTWOORDEN) {
    for (const scherm of ["profiel", "team", "gegevens"]) {
      const ctx = maakContext({ voortgang: voortgang(), scherm });
      const uit = beantwoord(a.vraagt[0], ctx);
      assert.equal(uit.id, a.id, `"${a.vraagt[0]}" (vanaf ${scherm}) leidt naar ${uit.id}`);
    }
  }
});

test("elk antwoord heeft een knop en wijst naar een plek in de app", () => {
  const ctx = maakContext({ voortgang: voortgang() });
  for (const a of ANTWOORDEN) {
    const uit = beantwoord(a.vraagt[0], ctx);
    assert.ok(uit.knop, `${a.id} heeft geen knop`);
    assert.match(uit.knop.naar, /^\/(app|kennisbank)/, `${a.id} wijst naar ${uit.knop.naar}`);
    assert.ok(uit.knop.label, `${a.id} heeft een knop zonder tekst`);
  }
});

test("elk antwoord eindigt bij een volgende vraag die zelf bestaat", () => {
  for (const a of ANTWOORDEN) {
    assert.ok((a.verder || []).length > 0, `${a.id} loopt dood`);
    for (const id of a.verder) {
      const volgend = antwoordMet(id);
      assert.ok(volgend, `${a.id} verwijst naar ${id}, dat niet bestaat`);
      assert.notEqual(id, a.id, `${a.id} verwijst naar zichzelf`);
    }
  }
});

test("twee antwoorden geven niet hetzelfde id of dezelfde openingsvraag", () => {
  const ids = new Set();
  const vragen = new Set();
  for (const a of ANTWOORDEN) {
    assert.ok(!ids.has(a.id), `${a.id} staat er twee keer in`);
    ids.add(a.id);
    const eerste = a.vraagt[0].toLowerCase();
    assert.ok(!vragen.has(eerste), `twee antwoorden openen met "${eerste}"`);
    vragen.add(eerste);
  }
});

test("een antwoord is kort genoeg voor een chat", () => {
  const ctx = maakContext({ voortgang: voortgang() });
  for (const a of ANTWOORDEN) {
    const uit = beantwoord(a.vraagt[0], ctx);
    assert.ok(uit.tekst.length <= 420, `${a.id} is te lang (${uit.tekst.length} tekens)`);
  }
});

/* ------------------------------------------------------------- het zoeken */

test("de bibliotheek is overal bereikbaar, ook vanaf een ander scherm", () => {
  // De aanleiding voor deze hele bibliotheek: Dennis vroeg bij zijn profiel
  // hoe advies vragen werkt en kreeg "daar weet ik niet genoeg van".
  const ctx = maakContext({ voortgang: voortgang(), scherm: "profiel" });
  assert.equal(beantwoord("hoe vraag ik nu advies over en samenwerking", ctx).id, "advies-vragen");
  assert.equal(beantwoord("wat is insights discovery", ctx).id, "insights-wat");
  assert.equal(beantwoord("hoe nodig ik iemand uit", ctx).id, "team-uitnodigen");
  assert.equal(beantwoord("wat kost dit", ctx).id, "product-kosten");
});

test("het scherm waar je staat beslist alleen bij twijfel", () => {
  const vraag = "wat wordt er van mij bewaard";
  const hier = maakContext({ voortgang: voortgang(), scherm: "gegevens" });
  const daar = maakContext({ voortgang: voortgang(), scherm: "team" });
  assert.equal(beantwoord(vraag, hier).id, beantwoord(vraag, daar).id);
});

test("een typefout mag, maar leidt hoogstens tot een voorstel", () => {
  const ctx = maakContext({ voortgang: voortgang() });
  const a = beantwoord("hoe werkt de teamchek", ctx);
  assert.ok(
    a.id === "teamcheck-wat" || (a.onzeker && a.verder.some((v) => v.toLowerCase().includes("teamcheck"))),
    `een typefout hoort bij de teamcheck uit te komen, kreeg: ${a.id}`
  );
});

test("een zeldzaam woord weegt zwaarder dan een woord dat overal staat", () => {
  const ctx = maakContext({ voortgang: voortgang() });
  const lijst = rangschik("insights", ctx);
  assert.ok(lijst[0].punten >= DREMPEL, "een enkel kernwoord hoort genoeg te zijn");
  assert.equal(lijst[0].antwoord.domein, "insights");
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

/* ------------------------------------------- de app biedt uit zichzelf hulp */

const dagenGeleden = (n) => new Date(Date.now() - n * 86400000).toISOString();

test("een paar schermen langs zonder dat er iets verandert", () => {
  const o = opslag();
  for (let i = 1; i < SCHERMEN_VOOR_MELDING; i += 1) {
    assert.equal(meldSchermwissel(o), false, `scherm ${i} is nog gewoon rondkijken`);
  }
  assert.equal(meldSchermwissel(o), true);
  // En daarna niet nog een keer in hetzelfde bezoek.
  assert.equal(meldSchermwissel(o), false);
});

test("verandert er wel iets, dan was het geen zoeken", () => {
  const o = opslag();
  meldSchermwissel(o);
  meldSchermwissel(o);
  meldVoortgang(o);
  for (let i = 1; i < SCHERMEN_VOOR_MELDING; i += 1) assert.equal(meldSchermwissel(o), false);
  assert.equal(meldSchermwissel(o), true, "pas na een volle reeks opnieuw");
});

test("de meldingen delen één plek per bezoek", () => {
  // Twee meldingen in één bezoek is geen hulp meer maar een pop-up.
  const o = opslag();
  assert.equal(meldStilstand(o), true);
  assert.equal(meldStilstand(o), false);
  for (let i = 0; i <= SCHERMEN_VOOR_MELDING; i += 1) {
    assert.equal(meldSchermwissel(o), false, "de stilstandmelding was er al");
  }
});

test("een onaf profiel dat lang stilligt", () => {
  assert.equal(staatStil({ compleet: false, laatsteWijziging: dagenGeleden(STILSTAND_DAGEN + 1) }), true);
  assert.equal(staatStil({ compleet: false, laatsteWijziging: dagenGeleden(1) }), false);
});

test("een afgerond profiel ligt niet stil, het is af", () => {
  assert.equal(staatStil({ compleet: true, laatsteWijziging: dagenGeleden(90) }), false);
});

test("zonder datum geen conclusie", () => {
  assert.equal(staatStil({ compleet: false, laatsteWijziging: null }), false);
  assert.equal(staatStil({ compleet: false, laatsteWijziging: "geen datum" }), false);
  assert.equal(staatStil({}), false);
});

test("de kennismaking komt één keer, en niet één keer per bezoek", () => {
  const o = opslag();
  assert.equal(kennismaking(o), true);
  assert.equal(kennismaking(o), false);
  // Een nieuw tabblad met dezelfde blijvende opslag: nog steeds niet.
  assert.equal(kennismaking(o), false);
});

test("zonder opslag gebeurt er niets, en gaat er niets stuk", () => {
  assert.doesNotThrow(() => meldSchermwissel(null));
  assert.doesNotThrow(() => meldVoortgang(null));
  assert.doesNotThrow(() => kennismaking(null));
  assert.equal(meldStilstand(null), true, "zonder opslag mag de melding er zijn");
});
