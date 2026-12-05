// Een vraag uit de app, rechtstreeks bij ons.
//
// De hulpchat kent de omgeving en de adviseur kent zestien situaties. Daar
// valt van alles buiten, en tot nu toe eindigde dat bij "vraag het degene die
// het team beheert". Bij Evides is dat Dennis, en die kan niet alles weten
// over een omgeving die hij zelf pas een week gebruikt.
//
// Dus kan een teamlid zijn vraag hier bij ons neerleggen. Eén knop, één mail.
//
// Wat er meegaat en waarom: de vraag, het scherm waar hij stond, de naam van
// zijn team, en zijn naam en e-mailadres. Dat laatste is het hele punt --
// iemand stelt een vraag omdat hij een antwoord wil, en dat kan niet anoniem.
// Op het scherm staat dat ook, vóór het versturen.
//
// Het adres komt uit het inlogbewijs en niet uit het verzoek. Wie dat wel zou
// overnemen, laat iemand anders mail versturen op naam van een ander.

const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { defineSecret } = require("firebase-functions/params");
const admin = require("firebase-admin");

const RESEND_API_KEY = defineSecret("RESEND_API_KEY");

const AFZENDER = "Mijn Teamkompas <inloggen@auth.mijnteamkompas.nl>";
const NAAR = ["bozidar@mijnteamkompas.nl", "edmond@mijnteamkompas.nl"];

/** Zoveel vragen per persoon per uur. Genoeg om door te vragen, te weinig om te stoken. */
const PER_PERSOON_PER_UUR = 5;

const MAX_VRAAG = 1000;

function schoon(waarde, maximaal) {
  return String(waarde || "").replace(/\s+/g, " ").trim().slice(0, maximaal);
}

/** Zet tekst veilig in html. */
function alsHtml(tekst) {
  return String(tekst || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Hooguit een handvol per uur, per account.
 *
 * Simpeler dan bij de inloglink: dit kan alleen wie is ingelogd, dus er valt
 * niet met adressen te strooien. De rem beschermt vooral tegen een knop die
 * per ongeluk blijft hangen.
 */
async function magVersturen(db, uid) {
  const nu = Date.now();
  const uur = 60 * 60 * 1000;
  const ref = db.collection("vraagverzoeken").doc(uid);

  return db.runTransaction(async (t) => {
    const snap = await t.get(ref);
    const data = snap.exists ? snap.data() : {};
    const vers = nu - (data.begonnenOp || 0) < uur;
    const aantal = vers ? data.aantal || 0 : 0;
    if (aantal >= PER_PERSOON_PER_UUR) return false;
    t.set(ref, { begonnenOp: vers ? data.begonnenOp : nu, aantal: aantal + 1 }, { merge: true });
    return true;
  });
}

exports.stuurVraagAanMakers = onCall({ secrets: [RESEND_API_KEY] }, async (request) => {
  if (!request.auth) {
    throw new HttpsError("unauthenticated", "Log eerst in.");
  }

  const vraag = schoon(request.data && request.data.vraag, MAX_VRAAG);
  if (vraag.length < 5) {
    throw new HttpsError("invalid-argument", "Schrijf even op waar het over gaat.");
  }

  const scherm = schoon(request.data && request.data.scherm, 40);
  const teamNaam = schoon(request.data && request.data.teamNaam, 80);
  const naam = schoon(request.data && request.data.naam, 80);

  // Uit het inlogbewijs, niet uit het verzoek.
  const email = String((request.auth.token && request.auth.token.email) || "").toLowerCase();
  if (!email) {
    throw new HttpsError("failed-precondition", "Bij dit account staat geen e-mailadres.");
  }

  const db = admin.firestore();
  if (!(await magVersturen(db, request.auth.uid))) {
    throw new HttpsError("resource-exhausted", "Er zijn net al een paar vragen verstuurd. Probeer het over een uur nog eens.");
  }

  const regels = [
    teamNaam ? `Team: ${teamNaam}` : "",
    scherm ? `Scherm: ${scherm}` : "",
    `Van: ${naam || "onbekend"} (${email})`,
  ].filter(Boolean);

  const plat = [...regels, "", vraag, "", "Antwoorden kan door op deze mail te reageren."].join("\n");
  const html = `
    <p style="color:#5a6672;font-size:13px;margin:0 0 14px">${regels.map(alsHtml).join("<br>")}</p>
    <p style="font-size:16px;line-height:1.6;white-space:pre-wrap;margin:0 0 18px">${alsHtml(vraag)}</p>
    <p style="color:#5a6672;font-size:13px;margin:0">Antwoorden kan door op deze mail te reageren.</p>
  `;

  const antwoord = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY.value()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: AFZENDER,
      to: NAAR,
      // Zo is antwoorden één klik, en komt het antwoord bij de juiste persoon.
      reply_to: email,
      subject: `Vraag uit de app${teamNaam ? ` (${teamNaam})` : ""}`,
      html,
      text: plat,
    }),
  });

  if (!antwoord.ok) {
    const uitleg = await antwoord.text().catch(() => "");
    console.error("Resend weigerde de vraag", antwoord.status, uitleg.slice(0, 500));
    throw new HttpsError("internal", "Het versturen is niet gelukt.");
  }

  return { verstuurd: true };
});
