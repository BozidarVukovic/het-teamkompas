// Van een getypte zin naar een adviessituatie.
//
// De grens die deze tests bewaken is niet "vindt hij het juiste antwoord" maar
// "weet hij wanneer hij het niet zeker weet". Een adviseur die bij elke zin
// stellig een situatie noemt, stuurt mensen een gesprek in dat over het
// verkeerde gaat. Twijfel hoort zichtbaar te zijn.

import test from "node:test";
import assert from "node:assert/strict";

import {
  herkenVraag, wijstOpOnveiligheid, DREMPEL, VOORSPRONG, MAX_KEUZES,
  ALGEMENE_EERSTE_STAP, VERDUIDELIJKING,
} from "../src/lib/app/advies/vraagherkenning.js";
import { SITUATIE_IDS, SITUATIES } from "../src/data/app/situaties.js";
import { ONVEILIG, VRAAGVARIANTEN } from "../src/data/app/vraagherkenning.js";

/* ------------------------------------------------------------- de vier uit de opdracht */

test("hoe kan ik feedback geven aan een collega die graag eerst nadenkt", () => {
  const uit = herkenVraag("Hoe kan ik feedback geven aan een collega die graag eerst nadenkt?");
  assert.equal(uit.soort, "duidelijk");
  assert.equal(uit.situatie.id, "feedback-geven");
});

test("waarom zegt mijn collega zo weinig in het overleg", () => {
  const uit = herkenVraag("Waarom zegt mijn collega zo weinig in het overleg?");
  // Of hij nu één situatie voorstelt of een keuze geeft: er hoort iets bruikbaars
  // uit te komen, en de andere lezingen horen binnen handbereik te staan.
  assert.notEqual(uit.soort, "onbekend");
  const genoemd = [...(uit.situatie ? [uit.situatie.id] : []), ...uit.keuzes.map((k) => k.id)];
  assert.ok(genoemd.includes("benaderen"), `benaderen hoort erbij te staan, kreeg: ${genoemd}`);
});

test("ik moet steeds achter afspraken aan", () => {
  const uit = herkenVraag("Ik moet steeds achter afspraken aan.");
  assert.notEqual(uit.soort, "onbekend");
  const genoemd = [...(uit.situatie ? [uit.situatie.id] : []), ...uit.keuzes.map((k) => k.id)];
  // De twee lezingen uit de opdracht: wachten op iets, of hetzelfde dat
  // telkens terugkomt. Allebei binnen bereik, zodat de gebruiker kiest.
  assert.ok(genoemd.includes("iets-nodig"), genoemd.join(", "));
  assert.ok(genoemd.includes("herhaling"), genoemd.join(", "));
});

test("we lopen steeds vast als we samen een besluit moeten nemen", () => {
  const uit = herkenVraag("We lopen steeds vast als we samen een besluit moeten nemen.");
  assert.equal(uit.soort, "duidelijk");
  assert.equal(uit.situatie.id, "besluit-nemen");
});

/* ------------------------------------------------------------------ randen */

test("een typefout mag", () => {
  const uit = herkenVraag("hoe geef ik fedback aan een collega");
  assert.equal(uit.soort, "duidelijk");
  assert.equal(uit.situatie.id, "feedback-geven");
});

test("een vraag buiten de onderwerpen levert geen gezocht advies op", () => {
  for (const vraag of ["wat is het weer morgen", "hoeveel vakantiedagen heb ik nog"]) {
    assert.equal(herkenVraag(vraag).soort, "onbekend", vraag);
  }
});

test("een lege vraag is geen onbekende vraag", () => {
  assert.equal(herkenVraag("   ").soort, "leeg");
  assert.equal(herkenVraag(null).soort, "leeg");
});

test("bij twijfel hoogstens drie keuzes, en nooit meer dan dat", () => {
  const uit = herkenVraag("ik erger me al weken aan hem");
  assert.equal(uit.soort, "keuze");
  assert.ok(uit.keuzes.length >= 2, "bij twijfel horen er meerdere te staan");
  assert.ok(uit.keuzes.length <= MAX_KEUZES);
  uit.keuzes.forEach((k) => {
    assert.ok(SITUATIE_IDS.includes(k.id));
    assert.ok(k.label, "een keuze zonder label is geen keuze");
    assert.ok(k.uitleg, "zonder uitleg kun je niet kiezen tussen twee verklaringen");
  });
});

test("ook bij een duidelijke treffer staan er alternatieven klaar", () => {
  // Voor "ik bedoel iets anders": terugvallen op de hele lijst van zestien is
  // geen hulp, dat is de lijst waar iemand net vandaan kwam.
  const uit = herkenVraag("Hoe kan ik feedback geven aan een collega die graag eerst nadenkt?");
  assert.ok(uit.keuzes.length > 0);
  assert.ok(!uit.keuzes.some((k) => k.id === uit.situatie.id), "het voorstel staat niet ook bij de alternatieven");
});

test("bij een groep vallen de situaties af die over één persoon gaan", () => {
  const uit = herkenVraag("hoe geef ik feedback aan mijn collega", { voorGroep: true });
  const genoemd = [...(uit.situatie ? [uit.situatie.id] : []), ...uit.keuzes.map((k) => k.id)];
  assert.ok(!genoemd.includes("feedback-geven"), "feedback geef je aan iemand, niet aan een groep");
  assert.ok(!genoemd.includes("benaderen"), "benaderen gaat over één persoon");
});

/* ------------------------------------------------------------ onveiligheid */

test("signalen van onveiligheid gaan voor op elk samenwerkingsadvies", () => {
  const zinnen = [
    "ik word gepest door een collega",
    "mijn leidinggevende schreeuwt tegen mij",
    "er is sprake van intimidatie in ons team",
    "ik voel me onveilig bij hem",
    "ik word buitengesloten door de rest",
  ];
  for (const z of zinnen) assert.equal(herkenVraag(z).soort, "onveilig", z);
});

test("onveiligheid wint ook als de rest van de zin bij een situatie past", () => {
  const uit = herkenVraag("ik wil feedback geven maar hij scheldt mij altijd uit");
  assert.equal(uit.soort, "onveilig");
  assert.equal(uit.situatie, undefined, "er hoort dan geen advieskaart te komen");
});

test("gewone woorden over spanning zijn geen onveiligheid", () => {
  // Anders staat de route bij elke tweede vraag op het scherm en wordt hij
  // weggeklikt op het moment dat hij er wel toe doet.
  for (const z of ["ik merk spanning in het team", "we hebben een conflict over de aanpak", "ik erger me aan hem"]) {
    assert.equal(wijstOpOnveiligheid(z), false, z);
  }
});

/* -------------------------------------------------------- de gegevens zelf */

test("elke situatie heeft vraagvarianten, en die wijzen naar een bestaande situatie", () => {
  for (const s of SITUATIES) {
    const v = VRAAGVARIANTEN[s.id];
    assert.ok(v, `${s.id} heeft geen vraagvarianten`);
    assert.ok(v.vraagt.length >= 3, `${s.id} heeft te weinig manieren om het te zeggen`);
    assert.ok(v.woorden.length >= 4, `${s.id} heeft te weinig trefwoorden`);
  }
  for (const id of Object.keys(VRAAGVARIANTEN)) {
    assert.ok(SITUATIE_IDS.includes(id), `${id} bestaat niet als situatie`);
  }
});

test("elke variant vindt zijn eigen situatie terug", () => {
  for (const s of SITUATIES) {
    for (const zin of VRAAGVARIANTEN[s.id].vraagt) {
      const uit = herkenVraag(zin);
      const genoemd = [...(uit.situatie ? [uit.situatie.id] : []), ...uit.keuzes.map((k) => k.id)];
      assert.ok(genoemd.includes(s.id), `"${zin}" (${s.id}) leidt naar ${genoemd.join(", ") || "niets"}`);
    }
  }
});

test("de signalenlijst bevat geen alledaagse samenwerkingswoorden", () => {
  const teBreed = ["conflict", "spanning", "irritatie", "ruzie", "boos", "lastig"];
  for (const woord of ONVEILIG) {
    assert.ok(!teBreed.includes(woord), `"${woord}" is te breed voor deze lijst`);
  }
});

test("de drempels staan op een uitlegbare waarde", () => {
  assert.ok(DREMPEL > 0 && VOORSPRONG > 0);
  assert.ok(MAX_KEUZES <= 3, "meer dan drie keuzes is de lijst in het klein");
});

test("er is altijd een eerste stap, ook zonder diagnose", () => {
  assert.ok(ALGEMENE_EERSTE_STAP.stappen.length >= 2);
  assert.ok(ALGEMENE_EERSTE_STAP.waarom.length > 40);
  assert.ok(VERDUIDELIJKING.vraag.endsWith("?") || VERDUIDELIJKING.vraag.includes("?"));
});
