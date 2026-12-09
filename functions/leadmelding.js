// Een mail zodra een mogelijke klant zich meldt.
//
// Tot december 2026 ging de melding van een contactaanvraag vanuit de browser
// van de bezoeker, via EmailJS, naar info@. Dat had drie zwakke plekken: een
// adblocker of een haperende verbinding kon de mail tegenhouden zonder dat
// iemand het merkte, de aanvragen voor de digitale teamscan gaven alleen de
// aanvrager een bevestiging en ons niets, en het kwam niet bij Bozidar zelf.
//
// Deze functies luisteren daarom naar Firestore. Wat daar binnenkomt, is
// echt binnengekomen, en daar hangt de mail aan. Ze versturen via Resend,
// hetzelfde account en domein als de inlogmail.
//
// Firestore staat in eur3; triggers voor eur3 draaien in europe-west1.

const { onDocumentCreated, onDocumentUpdated } = require("firebase-functions/v2/firestore");
const { defineSecret } = require("firebase-functions/params");
const admin = require("firebase-admin");

const RESEND_API_KEY = defineSecret("RESEND_API_KEY");

const AFZENDER = "Mijn Teamkompas <inloggen@auth.mijnteamkompas.nl>";
// Wil Ed ook meelezen, zet dan "edmond@mijnteamkompas.nl" erbij.
const NAAR = ["bozidar@mijnteamkompas.nl"];
const BEHEER = "https://www.mijnteamkompas.nl/beheer";
const OPTIES = { region: "europe-west1", secrets: [RESEND_API_KEY], retry: false };

function tekst(waarde, maximaal = 2000) {
  return String(waarde ?? "").trim().slice(0, maximaal);
}

function alsHtml(waarde) {
  return String(waarde ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const geldigAdres = (adres) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adres || "");

/**
 * Bouwt de mail. velden: [label, waarde]; lege waarden vallen weg.
 * Exporteren we voor de test.
 */
function stelMailSamen({ soort, naam, email, organisatie, velden, bericht }) {
  const wie = [naam, organisatie].filter(Boolean).join(", ") || email || "onbekend";
  const regels = velden.filter(([, w]) => tekst(w) !== "");
  const subject = `Nieuwe ${soort}: ${wie}`.slice(0, 160);

  const plat = [
    `Nieuwe ${soort} via de website.`,
    "",
    ...regels.map(([l, w]) => `${l}: ${tekst(w, 500)}`),
    ...(bericht ? ["", "Bericht:", tekst(bericht)] : []),
    "",
    geldigAdres(email) ? "Reageren kan door op deze mail te antwoorden." : "",
    `Alle aanvragen staan in het beheer: ${BEHEER}`,
  ].join("\n");

  const rijen = regels
    .map(([l, w]) => `<tr><td style="padding:4px 16px 4px 0;color:#5a6672;vertical-align:top;white-space:nowrap">${alsHtml(l)}</td><td style="padding:4px 0;color:#0d1b2a">${alsHtml(tekst(w, 500))}</td></tr>`)
    .join("");

  const html = `
    <div style="font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;font-size:15px;line-height:1.55;color:#0d1b2a;max-width:600px">
      <p style="margin:0 0 4px;color:#0f766e;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase">Nieuwe ${alsHtml(soort)}</p>
      <p style="margin:0 0 18px;font-size:20px;font-weight:700">${alsHtml(wie)}</p>
      <table style="border-collapse:collapse;font-size:14px;margin:0 0 18px">${rijen}</table>
      ${bericht ? `<div style="background:#f4f6f8;border-radius:10px;padding:14px 16px;margin:0 0 18px;white-space:pre-wrap">${alsHtml(tekst(bericht))}</div>` : ""}
      <p style="margin:0;color:#5a6672;font-size:13px">${geldigAdres(email) ? "Reageren kan door op deze mail te antwoorden. " : ""}Alle aanvragen staan in het <a href="${BEHEER}" style="color:#0f766e">beheer</a>.</p>
    </div>`;

  return { subject, html, text: plat, replyTo: geldigAdres(email) ? email : undefined };
}

async function verstuur(mail) {
  const antwoord = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY.value()}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: AFZENDER,
      to: NAAR,
      ...(mail.replyTo ? { reply_to: mail.replyTo } : {}),
      subject: mail.subject,
      html: mail.html,
      text: mail.text,
    }),
  });
  if (!antwoord.ok) {
    const uitleg = await antwoord.text().catch(() => "");
    throw new Error(`Resend ${antwoord.status}: ${uitleg.slice(0, 300)}`);
  }
}

/**
 * Verstuurt hooguit één melding per document. Triggers kunnen bij uitzondering
 * twee keer afgaan; het vlaggetje leadmelding.verstuurd vangt dat op.
 */
async function meld(ref, mail) {
  const db = admin.firestore();
  const mag = await db.runTransaction(async (t) => {
    const snap = await t.get(ref);
    if (!snap.exists || snap.get("leadmelding.status")) return false;
    t.update(ref, { leadmelding: { status: "bezig" } });
    return true;
  });
  if (!mag) return;
  try {
    await verstuur(mail);
    await ref.update({ leadmelding: { status: "verstuurd", op: admin.firestore.FieldValue.serverTimestamp() } });
  } catch (fout) {
    console.error("Leadmelding niet verstuurd", ref.path, fout.message);
    await ref.update({ leadmelding: { status: "mislukt", fout: String(fout.message).slice(0, 300) } });
  }
}

// ---- Per formulier: wat er in de mail komt ------------------------------

function contactMail(d) {
  return stelMailSamen({
    soort: `aanvraag${d.interesse ? ` – ${tekst(d.interesse, 60)}` : ""}`,
    naam: tekst(d.naam, 120),
    email: tekst(d.email, 254),
    organisatie: tekst(d.organisatie, 120),
    velden: [
      ["Naam", d.naam], ["Organisatie", d.organisatie], ["E-mail", d.email], ["Telefoon", d.telefoon],
      ["Interesse", d.interesseDetail || d.interesse], ["Gewenste stap", d.gewensteStap],
      ["Teamgrootte", d.teamgrootte], ["Aantal personen", d.aantalPersonen],
      ["Bron", d.bron], ["Pagina", d.pagina],
    ],
    bericht: tekst(d.bericht),
  });
}

function teamscanMail(d) {
  return stelMailSamen({
    soort: "aanvraag digitale teamscan",
    naam: tekst(d.managerNaam, 120),
    email: tekst(d.managerEmail, 254),
    organisatie: tekst(d.bedrijf, 120),
    velden: [
      ["Naam", d.managerNaam], ["Organisatie", d.bedrijf], ["Afdeling/team", d.afdeling], ["E-mail", d.managerEmail],
      ["Teamgrootte", d.teamGrootte], ["E-mailadressen collega's", d.collegaEmailsLaterToevoegen ? "volgen later" : d.aantalCollegaEmailsIngevuld],
      ["Pagina", d.pagina],
    ],
    bericht: tekst(d.toelichting),
  });
}

function reflectiekaartMail(d) {
  const naam = [d.voornaam, d.achternaam].map((x) => tekst(x, 60)).filter(Boolean).join(" ");
  return stelMailSamen({
    soort: "aanvraag reflectiekaart",
    naam,
    email: tekst(d.email, 254),
    organisatie: tekst(d.organisatie, 120),
    velden: [["Naam", naam], ["Organisatie", d.organisatie], ["Functie", d.functie], ["E-mail", d.email], ["Thema", d.thema], ["Bronpagina", d.bronPagina]],
  });
}

function gratisScanMail(d) {
  const p = d.participant || {};
  return stelMailSamen({
    soort: "gratis teamscan ingevuld",
    naam: tekst(p.firstName, 80),
    email: tekst(p.email, 254),
    organisatie: tekst(p.organisation, 120),
    velden: [["Voornaam", p.firstName], ["Organisatie", p.organisation], ["Rol", p.role], ["Teamgrootte", p.teamSize], ["E-mail", p.email]],
  });
}

exports.meldContactaanvraag = onDocumentCreated({ ...OPTIES, document: "contactaanvragen/{id}" }, async (event) => {
  if (event.data) await meld(event.data.ref, contactMail(event.data.data()));
});

exports.meldTeamscanAanvraag = onDocumentCreated({ ...OPTIES, document: "teamscanSelfserviceAanvragen/{id}" }, async (event) => {
  if (event.data) await meld(event.data.ref, teamscanMail(event.data.data()));
});

exports.meldReflectiekaartLead = onDocumentCreated({ ...OPTIES, document: "reflectiekaartLeads/{id}" }, async (event) => {
  if (event.data) await meld(event.data.ref, reflectiekaartMail(event.data.data()));
});

// De gratis scan wordt eerst aangemaakt en pas bij het afronden ingevuld met
// naam en e-mail. Daarom luisteren we naar die overgang.
exports.meldGratisScan = onDocumentUpdated({ ...OPTIES, document: "freeScanInstances/{id}" }, async (event) => {
  const voor = event.data?.before.data() || {};
  const na = event.data?.after.data() || {};
  if (voor.status === "started" && na.status === "report_generated") {
    await meld(event.data.after.ref, gratisScanMail(na));
  }
});

exports._test = { stelMailSamen, contactMail, teamscanMail, reflectiekaartMail, gratisScanMail };
