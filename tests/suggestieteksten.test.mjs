// Elke suggestietekst naast de waarde die eronder voorgeselecteerd staat.
//
// Bij de testronde met Dennis stond bij punt 1 "Ik werk graag vlot naar een
// besluit toe" geselecteerd, terwijl eronder stond dat zijn profiel juist
// suggereerde dat hij eerst tijd wilde om na te denken. De oorzaak was dat die
// ene tekst geen vraag was maar een bewering over één van de drie opties,
// getoond ongeacht welke optie voorstond. Met het blote oog is zoiets pas te
// zien als je toevallig het goede profiel voor je hebt.
//
// Daarom legt deze test elke tekst die de app kan tonen naast de waarde die
// erbij hoort, voor elk mogelijk Insights-profiel. Drie soorten controle:
//
//   1. teksten die onafhankelijk van de keuze worden getoond, mogen geen
//      enkele keuze beweren; dat was de fout bij tempo;
//   2. een zin hoort bij precies één waarde, zodat hij nooit als een andere
//      gelezen kan worden;
//   3. de suggestietabel wordt rechtstreeks gelezen en niet via de afleiding,
//      want die telt stemmen: een verkeerde waarde die altijd verliest komt
//      nooit op het scherm en blijft daarmee onzichtbaar.

import test from 'node:test';
import assert from 'node:assert/strict';
import { KENMERKEN, deelzin, optieVan } from '../src/data/app/kenmerken.js';
import { SECTIES, conceptVoorSectie } from '../src/data/app/handleiding.js';
import {
  KLEUR_IDS, KENMERKEN_UIT_INSIGHTS, SUGGESTIES, kenmerkenUitInsights,
} from '../src/lib/app/insights.js';

/** Elk profiel dat iemand kan hebben: elke voorkeurskleur, met en zonder tweede. */
const ALLE_PROFIELEN = KLEUR_IDS.flatMap((voorkeurskleur) =>
  [...KLEUR_IDS, null].map((tweedeKleur) => ({ voorkeurskleur, tweedeKleur }))
);

const noem = (p) => `${p.voorkeurskleur}${p.tweedeKleur ? ` met ${p.tweedeKleur}` : ' alleen'}`;

/* ─────────────────────────────── 1. teksten die los van de keuze verschijnen */

test('de vraag bij een kenmerk is een vraag en geen bewering', () => {
  // Deze tekst staat onder het punt zolang je nog niets hebt bevestigd, naast
  // een waarde die het profiel al heeft voorgeselecteerd. Een bewering botst
  // dan met iedereen die de andere kant op zit; een vraag kan dat niet.
  for (const k of KENMERKEN) {
    assert.ok(k.vraag.trim().endsWith('?'), `${k.id}: de vraag hoort op een vraagteken te eindigen, maar is "${k.vraag}"`);
    assert.ok(!/\b(ik|mijn|m'n)\b/i.test(k.vraag), `${k.id}: de vraag spreekt in de ik-vorm en beweert daarmee iets: "${k.vraag}"`);
    assert.ok(!/profiel|suggereert/i.test(k.vraag), `${k.id}: de vraag zegt wat het profiel vindt in plaats van het te vragen: "${k.vraag}"`);
  }
});

test('geen enkele vraag herhaalt letterlijk een van de antwoorden', () => {
  // Staat het antwoord al in de vraag, dan leest de voorselectie als een
  // bevestiging van die ene optie, ook bij wie een andere heeft.
  for (const k of KENMERKEN) {
    const vraag = k.vraag.toLowerCase();
    for (const o of k.opties) {
      assert.ok(
        !vraag.includes(o.deelbaarAls.toLowerCase().replace(/[.;]$/, '')),
        `${k.id}/${o.id}: de deelzin staat letterlijk in de vraag`
      );
    }
  }
});

/* ─────────────────────────────────── 2. een zin hoort bij precies één waarde */

test('elke optie heeft een deelzin, en die zin is nergens anders in gebruik', () => {
  const gezien = new Map();
  for (const k of KENMERKEN) {
    for (const o of k.opties) {
      assert.ok(o.deelbaarAls && o.deelbaarAls.trim(), `${k.id}/${o.id}: geen deelzin`);
      const sleutel = o.deelbaarAls.trim().toLowerCase();
      assert.equal(
        gezien.get(sleutel),
        undefined,
        `${k.id}/${o.id} deelt zijn zin met ${gezien.get(sleutel)}; dan is uit de zin niet meer op te maken wat iemand koos`
      );
      gezien.set(sleutel, `${k.id}/${o.id}`);
    }
  }
});

test('een verzoekzin vraagt iets van de ander en herhaalt de deelzin niet', () => {
  for (const k of KENMERKEN) {
    for (const o of k.opties) {
      if (!o.alsVerzoek) continue;
      assert.notEqual(o.alsVerzoek, o.deelbaarAls, `${k.id}/${o.id}: de verzoekzin is dezelfde zin als de deelzin`);
      assert.ok(
        !/^ik\b/i.test(o.alsVerzoek.trim()),
        `${k.id}/${o.id}: de verzoekzin begint in de ik-vorm en vraagt dus niets: "${o.alsVerzoek}"`
      );
    }
  }
});

test('een stukje dat om een verzoek vraagt, heeft bij elke optie een verzoekzin', () => {
  // Valt er één terug op de deelzin, dan staat er midden in een lijst verzoeken
  // ineens een zin over jezelf. Dat is dezelfde soort mismatch, een laag hoger.
  for (const s of SECTIES.filter((x) => x.vorm === 'verzoek')) {
    for (const kenmerkId of s.kenmerken) {
      const k = KENMERKEN.find((x) => x.id === kenmerkId);
      assert.ok(k, `${s.id} noemt kenmerk ${kenmerkId}, dat niet bestaat`);
      for (const o of k.opties) {
        assert.ok(o.alsVerzoek, `${s.id} vraagt om verzoeken, maar ${kenmerkId}/${o.id} heeft er geen`);
      }
    }
  }
});

/* ──────────────────────────────────────── 3. de suggestietabel, rechtstreeks */

test('elke kleur suggereert dezelfde kenmerken', () => {
  for (const kleurId of KLEUR_IDS) {
    assert.ok(SUGGESTIES[kleurId], `${kleurId} staat niet in de suggestietabel`);
    assert.deepEqual(
      Object.keys(SUGGESTIES[kleurId]).sort(),
      [...KENMERKEN_UIT_INSIGHTS].sort(),
      `${kleurId} suggereert andere kenmerken dan de rest; de afleiding leest alleen de kenmerken van de eerste kleur, dus een afwijking hier verdwijnt stil`
    );
  }
});

test('elke suggestie wijst naar een optie die bestaat', () => {
  for (const kleurId of KLEUR_IDS) {
    for (const [kenmerkId, waarde] of Object.entries(SUGGESTIES[kleurId])) {
      const k = KENMERKEN.find((x) => x.id === kenmerkId);
      assert.ok(k, `${kleurId} suggereert iets voor ${kenmerkId}, dat niet bestaat`);
      assert.ok(
        optieVan(kenmerkId, waarde),
        `${kleurId}/${kenmerkId}: "${waarde}" is geen optie van dit kenmerk (wel: ${k.opties.map((o) => o.id).join(', ')})`
      );
    }
  }
});

/* ──────────────── 4. elk mogelijk profiel, elke tekst naast zijn eigen waarde */

test('bij elk profiel hoort de getoonde zin bij de voorgeselecteerde waarde', () => {
  for (const profiel of ALLE_PROFIELEN) {
    const afgeleid = kenmerkenUitInsights(profiel);
    assert.equal(
      afgeleid.length,
      KENMERKEN_UIT_INSIGHTS.length,
      `${noem(profiel)}: niet elk kenmerk kreeg een waarde`
    );
    for (const { kenmerkId, waarde } of afgeleid) {
      const optie = optieVan(kenmerkId, waarde);
      assert.ok(optie, `${noem(profiel)}: ${kenmerkId} kreeg waarde "${waarde}", die niet bestaat`);
      assert.equal(
        deelzin(kenmerkId, waarde),
        optie.deelbaarAls,
        `${noem(profiel)}: de zin bij ${kenmerkId} hoort niet bij de voorgeselecteerde optie ${waarde}`
      );
      // En terug: de zin mag maar op één manier te lezen zijn.
      const k = KENMERKEN.find((x) => x.id === kenmerkId);
      const passend = k.opties.filter((o) => o.deelbaarAls === optie.deelbaarAls);
      assert.equal(passend.length, 1, `${kenmerkId}: de zin past ook bij een andere optie`);
    }
  }
});

test('het concept van een stukje bevat geen zin van een keuze die niet is gemaakt', () => {
  // De handleiding plakt per stukje de zinnen van de gekozen waarden achter
  // elkaar. Komt daar een zin van een andere optie in terecht, dan leest de
  // gebruiker over zichzelf iets dat hij niet heeft gekozen.
  for (const profiel of ALLE_PROFIELEN) {
    const waarden = Object.fromEntries(
      kenmerkenUitInsights(profiel).map((k) => [k.kenmerkId, k])
    );
    for (const s of SECTIES) {
      const tekst = conceptVoorSectie(s.id, waarden);
      if (!tekst) continue;
      for (const kenmerkId of s.kenmerken) {
        const k = KENMERKEN.find((x) => x.id === kenmerkId);
        if (!k || !waarden[kenmerkId]) continue;
        const gekozen = waarden[kenmerkId].waarde;
        for (const o of k.opties) {
          if (o.id === gekozen) continue;
          assert.ok(
            !tekst.includes(o.deelbaarAls),
            `${noem(profiel)} / ${s.id}: het concept bevat de zin van ${kenmerkId}/${o.id}, terwijl ${gekozen} is gekozen`
          );
          if (o.alsVerzoek) {
            assert.ok(
              !tekst.includes(o.alsVerzoek),
              `${noem(profiel)} / ${s.id}: het concept bevat de verzoekzin van ${kenmerkId}/${o.id}, terwijl ${gekozen} is gekozen`
            );
          }
        }
      }
    }
  }
});

test('elk stukje van de handleiding noemt alleen kenmerken die bestaan', () => {
  // Een stukje dat naar een verdwenen kenmerk wijst, blijft stil leeg: geen
  // foutmelding, alleen een concept dat niets zegt.
  for (const s of SECTIES) {
    for (const kenmerkId of s.kenmerken) {
      assert.ok(
        KENMERKEN.some((k) => k.id === kenmerkId),
        `${s.id} noemt kenmerk ${kenmerkId}, dat niet in de catalogus staat`
      );
    }
  }
});
