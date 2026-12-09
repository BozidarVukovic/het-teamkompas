import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { _test: t } = require("../functions/leadmelding.js");

test("contactaanvraag: onderwerp, antwoordadres en velden", () => {
  const mail = t.contactMail({ naam: "Anna de Vries", organisatie: "Gemeente X", email: "anna@x.nl", interesse: "Teamdag", bericht: "Wij willen <graag> een teamdag.", pagina: "https://www.mijnteamkompas.nl/teamdag" });
  assert.equal(mail.subject, "Nieuwe aanvraag – Teamdag: Anna de Vries, Gemeente X");
  assert.equal(mail.replyTo, "anna@x.nl");
  assert.match(mail.text, /Organisatie: Gemeente X/);
  assert.doesNotMatch(mail.text, /Telefoon:/);
  assert.match(mail.html, /&lt;graag&gt;/);
});

test("ongeldig e-mailadres geeft geen antwoordadres", () => {
  const mail = t.contactMail({ naam: "B", email: "geen-adres" });
  assert.equal(mail.replyTo, undefined);
});

test("teamscanaanvraag en gratis scan", () => {
  const ts = t.teamscanMail({ managerNaam: "Kees", bedrijf: "Evides", managerEmail: "kees@evides.nl", teamGrootte: 12, collegaEmailsLaterToevoegen: true });
  assert.equal(ts.subject, "Nieuwe aanvraag digitale teamscan: Kees, Evides");
  assert.match(ts.text, /volgen later/);
  const gs = t.gratisScanMail({ participant: { firstName: "Lot", email: "lot@a.nl", organisation: "A" } });
  assert.equal(gs.subject, "Nieuwe gratis teamscan ingevuld: Lot, A");
});
