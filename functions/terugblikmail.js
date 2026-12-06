// De mail die één keer terugkomt op wat je jezelf voornam.
//
// Onder elk advies staat een kleine actie, en je kunt zeggen: dit ga ik
// dertig dagen proberen. Dat voornemen stond daarna stil. Wie niet uit
// zichzelf het Ik-scherm opende, zag het nooit meer terug -- en dat is precies
// het patroon waar Dennis het over had toen hij zei dat hij nooit meer naar
// zijn hand-in-handleiding had gekeken.
//
// Deze functie draait één keer per dag en zoekt de experimenten die dertig
// dagen lopen en waar nog geen terugblik op staat. Daar gaat één mail over.
// Eén, niet elke week: een herinnering die blijft komen is geen herinnering
// meer maar een aanmaning, en dit is iets wat iemand met zichzelf afsprak.
//
// Wat er in de mail staat is wat die persoon zelf heeft opgeschreven, en hij
// gaat naar zijn eigen adres. Er staat niets in over een collega: bij een
// experiment wordt niet bewaard waar het advies over ging.

const { onSchedule } = require("firebase-functions/v2/scheduler");
const { defineSecret } = require("firebase-functions/params");
const admin = require("firebase-admin");

const RESEND_API_KEY = defineSecret("RESEND_API_KEY");

const AFZENDER = "Mijn Teamkompas <inloggen@auth.mijnteamkompas.nl>";
const ANTWOORD_NAAR = "bozidar@mijnteamkompas.nl";

const LOOPTIJD_DAGEN = 30;

/** Hoeveel mails er hooguit in één ronde weggaan. Beschermt de rekening, niet de toegang. */
const MAX_PER_RONDE = 100;

function alsHtml(tekst) {
  return String(tekst || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * De mail.
 *
 * Eén vraag, geen oordeel. Er staat nadrukkelijk niet "is het gelukt": een
 * experiment dat niet bij je past is net zo bruikbaar als een dat dat wel
 * doet. Zie de kop van experimenten.js.
 */
function mailtekst({ voornaam, actie }) {
  const aanhef = voornaam ? `Hoi ${voornaam},` : "Hoi,";
  const link = "https://www.mijnteamkompas.nl/app/ik";

  const plat = [
    aanhef,
    "",
    "Een maand geleden nam je je dit voor:",
    `"${actie}"`,
    "",
    "Hoe ging dat? Er is geen goed of fout; een experiment dat niet bij je past zegt net zoveel als een dat dat wel doet.",
    "",
    `Terugkijken kan hier: ${link}`,
    "",
    "Dit is de enige mail die je hierover krijgt.",
    "",
    "Mijn Teamkompas",
  ].join("\n");

  const html = `<!doctype html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<style>
  :root { color-scheme: light dark; supported-color-schemes: light dark; }
  @media (prefers-color-scheme: dark) {
    .tk-buiten { background:#0a1420 !important; }
    .tk-kaart  { background:#152437 !important; }
    .tk-kop    { background:#0D1B2A !important; }
    .tk-tekst  { color:#E8EEF4 !important; }
    .tk-fijn   { color:#93a5b8 !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background:#f4f6f8;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" class="tk-buiten"
         style="background:#f4f6f8;padding:32px 16px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" class="tk-kaart"
             style="max-width:520px;background:#ffffff;border-radius:14px;overflow:hidden;
                    font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
        <tr><td class="tk-kop" style="background:#0D1B2A;padding:22px 28px;">
          <span style="color:#ffffff;font-size:19px;font-weight:600;">Mijn</span><span
                style="color:#00A896;font-size:19px;font-weight:600;"> Teamkompas</span>
        </td></tr>
        <tr><td class="tk-tekst" style="padding:28px;color:#1c2b3a;font-size:16px;line-height:1.6;">
          <p style="margin:0 0 18px;" class="tk-tekst">${alsHtml(aanhef)}</p>
          <p style="margin:0 0 10px;" class="tk-tekst">Een maand geleden nam je je dit voor:</p>
          <p style="margin:0 0 22px;padding:14px 18px;border-left:3px solid #00A896;
                    background:#f4f8f8;font-size:16px;line-height:1.6;" class="tk-tekst">
            ${alsHtml(actie)}
          </p>
          <p style="margin:0 0 24px;" class="tk-tekst">
            Hoe ging dat? Er is geen goed of fout; een experiment dat niet bij je past zegt net
            zoveel als een dat dat wel doet.
          </p>
          <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 24px;">
            <tr><td style="background:#00A896;border-radius:99px;">
              <a href="${link}" style="display:inline-block;padding:13px 30px;color:#062a26;
                 font-size:16px;font-weight:600;text-decoration:none;">Terugkijken</a>
            </td></tr>
          </table>
          <p class="tk-fijn" style="margin:0;color:#5b6b7c;font-size:13.5px;line-height:1.5;">
            Dit is de enige mail die je hierover krijgt.
          </p>
        </td></tr>
        <tr><td class="tk-fijn" style="padding:0 28px 26px;color:#8a97a5;font-size:12.5px;line-height:1.5;">
          Je ontvangt deze mail omdat je in Mijn Teamkompas hebt gezegd dat je deze actie dertig
          dagen wilde proberen. Je teamgenoten zien hier niets van.
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;

  return { html, plat };
}

async function verstuur({ naar, voornaam, actie, sleutel }) {
  const { html, plat } = mailtekst({ voornaam, actie });
  const antwoord = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${sleutel}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: AFZENDER,
      to: [naar],
      reply_to: ANTWOORD_NAAR,
      subject: "Hoe ging je experiment?",
      html,
      text: plat,
    }),
  });
  if (!antwoord.ok) {
    const uitleg = await antwoord.text().catch(() => "");
    throw new Error(`Resend ${antwoord.status}: ${uitleg.slice(0, 200)}`);
  }
}

/**
 * Eén keer per dag, 's ochtends.
 *
 * Een vast tijdstip is hier beter dan het moment waarop de dertig dagen om
 * zijn: een mail die om kwart over elf 's avonds binnenkomt, wordt 's ochtends
 * weggeklikt met de rest.
 */
exports.herinnerAanTerugblik = onSchedule(
  {
    schedule: "every day 09:00",
    timeZone: "Europe/Amsterdam",
    secrets: [RESEND_API_KEY],
  },
  async () => {
    const db = admin.firestore();
    const grens = admin.firestore.Timestamp.fromMillis(
      Date.now() - LOOPTIJD_DAGEN * 24 * 60 * 60 * 1000
    );

    // Alleen wat af is en nog geen herinnering kreeg. Het veld herinnerdOp
    // wordt alleen hier geschreven; de app kent het niet.
    const snap = await db
      .collection("experimenten")
      .where("terugblikOp", "==", null)
      .where("gestartOp", "<=", grens)
      .limit(MAX_PER_RONDE * 3)
      .get();

    let verstuurd = 0;
    let overgeslagen = 0;

    for (const doc of snap.docs) {
      if (verstuurd >= MAX_PER_RONDE) break;
      const data = doc.data() || {};
      if (data.herinnerdOp) continue;

      const gebruiker = await admin.auth().getUser(data.uid).catch(() => null);
      const adres = gebruiker && gebruiker.email;
      if (!adres) {
        // Geen adres, geen mail. Wel afvinken, anders blijft hij elke dag
        // terugkomen in deze zoekopdracht.
        await doc.ref.update({ herinnerdOp: admin.firestore.FieldValue.serverTimestamp() });
        overgeslagen += 1;
        continue;
      }

      try {
        await verstuur({
          naar: adres,
          voornaam: String((gebruiker.displayName || "").split(" ")[0] || ""),
          actie: String(data.actie || ""),
          sleutel: RESEND_API_KEY.value(),
        });
        await doc.ref.update({ herinnerdOp: admin.firestore.FieldValue.serverTimestamp() });
        verstuurd += 1;
      } catch (err) {
        // Niet afvinken: morgen opnieuw proberen is beter dan stil verliezen.
        console.error("Terugblikmail mislukt", err && err.message);
      }
    }

    console.log(`Terugblikmails: ${verstuurd} verstuurd, ${overgeslagen} zonder adres.`);
  }
);

exports.mailtekst = mailtekst;
exports.LOOPTIJD_DAGEN = LOOPTIJD_DAGEN;
