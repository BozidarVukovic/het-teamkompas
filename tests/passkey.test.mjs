// Inloggen met Face ID: wat hier zonder database te testen valt.
//
// De handtekening zelf laten we controleren door @simplewebauthn; dat is
// beveiligingscode waarin elk vergeten randgeval een gat is, en die willen we
// niet zelf schrijven. Wat wij er wél zelf omheen hebben gezet, is de
// uitdaging: één poging, en kort geldig. Een uitdaging die twee keer werkt,
// maakt een afgeluisterde handtekening opnieuw bruikbaar.

import test from "node:test";
import assert from "node:assert/strict";

import passkey from "../functions/passkey.js";

const { pakUitdaging, UITDAGING_MINUTEN, DOMEIN, HERKOMSTEN } = passkey._test;

/** Een database van één document, die bijhoudt of hij is leeggehaald. */
function nepDb(data) {
  const staat = { data, weg: false };
  const ref = {
    get: async () => ({ exists: staat.data !== null, data: () => staat.data }),
    delete: async () => {
      staat.weg = true;
      staat.data = null;
    },
  };
  return {
    staat,
    collection: () => ({ doc: () => ref }),
  };
}

test("een uitdaging werkt één keer en is daarna weg", async () => {
  const db = nepDb({ uid: "anna", uitdaging: "abc", gemaaktOp: Date.now() });

  const eerste = await pakUitdaging(db, "u1");
  assert.equal(eerste.uitdaging, "abc");
  assert.equal(db.staat.weg, true, "de uitdaging hoort meteen weg te zijn");

  // Dezelfde uitdaging een tweede keer: niets meer.
  assert.equal(await pakUitdaging(db, "u1"), null);
});

test("een verlopen uitdaging geldt niet meer, en wordt ook opgeruimd", async () => {
  const teOud = Date.now() - (UITDAGING_MINUTEN * 60 * 1000 + 1000);
  const db = nepDb({ uid: "anna", uitdaging: "abc", gemaaktOp: teOud });

  assert.equal(await pakUitdaging(db, "u1"), null);
  assert.equal(db.staat.weg, true, "ook een verlopen uitdaging hoort niet te blijven staan");
});

test("een uitdaging die er niet is, geeft geen uitzondering", async () => {
  const db = nepDb(null);
  assert.equal(await pakUitdaging(db, "weg"), null);
});

test("de sleutel hangt aan het domein zonder www", () => {
  // Zo werkt dezelfde sleutel op mijnteamkompas.nl en op www.mijnteamkompas.nl.
  // Met "www" erin werkt hij op precies één van de twee, en dat merk je pas
  // als iemand de andere opent.
  assert.equal(DOMEIN, "mijnteamkompas.nl");
  assert.ok(HERKOMSTEN.includes("https://www.mijnteamkompas.nl"));
  assert.ok(HERKOMSTEN.includes("https://mijnteamkompas.nl"));
  // Alleen https, en geen andere adressen: een sleutel van onze omgeving mag
  // nergens anders te gebruiken zijn.
  HERKOMSTEN.forEach((h) => assert.match(h, /^https:\/\/(www\.)?mijnteamkompas\.nl$/));
});

test("een uitdaging is kort geldig", () => {
  assert.ok(UITDAGING_MINUTEN >= 1 && UITDAGING_MINUTEN <= 10, "een paar minuten is de bedoeling");
});
