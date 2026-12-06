// Inloggen met een code, naast de link.
//
// De link in de mail werkt alleen in het venster waar hij opent. Dat is
// Safari, altijd — ook als je de omgeving vanaf je beginscherm hebt geopend.
// Zo'n icoontje is op een telefoon een eigen venster met een eigen geheugen,
// dus wie daar binnenkomt is niet ingelogd en wordt dat ook niet door op de
// link te klikken: die logt je in Safari in. Elke keer opnieuw.
//
// Dezelfde oorzaak zat al in de werkinstructie verstopt, als de regel "open de
// link op hetzelfde apparaat". Met een code verdwijnt die regel: je typt zes
// cijfers over in het venster waar je al staat, en het maakt niet meer uit
// waar je je mail leest.
//
// Hoe het werkt:
//
//   De mail die de link draagt, draagt nu ook een code. Er wordt dus niets
//   extra's verstuurd en er is geen tweede knop waarmee mail te versturen is.
//
//   Van de code bewaren we alleen een hash, met het adres erin verwerkt. Wie
//   de database leest, heeft daar niets aan: hij kan er geen code uit halen
//   en ook niet zien wie er probeerde in te loggen.
//
//   Vijftien minuten geldig, vijf pogingen, en eenmalig. Daarna is hij weg,
//   ook als hij nooit is gebruikt.
//
// Wat de code teruggeeft is een custom token van Firebase. De browser wisselt
// dat zelf in voor een sessie, in het venster waar hij op dat moment staat.
// Dat is precies het verschil met de link.

const { onCall, HttpsError } = require("firebase-functions/v2/https");
const admin = require("firebase-admin");
const { bewaakt } = require("./bewaakt");
const crypto = require("crypto");

/** Zo lang is een code bruikbaar. Lang genoeg om te zoeken, kort genoeg om niets waard te zijn. */
const GELDIG_MINUTEN = 15;

/** Zoveel keer mag je het mis hebben. Daarna is de code weg, niet het account. */
const MAX_POGINGEN = 5;

/** Zes cijfers. Met vijf pogingen in een kwartier is dat ruim buiten bereik van raden. */
function nieuweCode() {
  // randomInt is gelijkmatig verdeeld; Math.random is dat niet en hoort hier niet.
  return String(crypto.randomInt(0, 1000000)).padStart(6, "0");
}

/**
 * De hash die we bewaren.
 *
 * Het adres zit erin verwerkt, zodat een code van de een niet bij de ander
 * past en een gestolen tabel niet te ontcijferen is met een lijstje van
 * duizend mogelijke codes.
 */
function hashVan(email, code) {
  return crypto.createHash("sha256").update(`${email}|${code}`).digest("hex");
}

const sleutelVan = (email) => crypto.createHash("sha256").update(email).digest("hex");

const ref = (db, email) => db.collection("inlogcodes").doc(sleutelVan(email));

/**
 * Maak een code en leg hem klaar.
 *
 * Wordt aangeroepen vanuit de functie die de inlogmail verstuurt, zodat er
 * precies één mail is en één rem. Geeft de code terug om in die mail te
 * zetten; hij staat nergens anders.
 */
async function maakInlogcode(db, email) {
  const code = nieuweCode();
  await ref(db, email).set({
    hash: hashVan(email, code),
    pogingen: 0,
    gemaaktOp: Date.now(),
    verlooptOp: admin.firestore.Timestamp.fromMillis(Date.now() + GELDIG_MINUTEN * 60 * 1000),
  });
  return code;
}

/**
 * Wissel een code in voor een sessie.
 *
 * Geeft bij elke mislukking dezelfde melding terug. Of een code verlopen is,
 * nooit heeft bestaan of bij een ander adres hoort, is niets wat iemand van
 * buitenaf uit elkaar hoort te kunnen houden.
 */
exports.wisselInlogcode = onCall(async (request) => bewaakt("wisselInlogcode", async () => {
  const email = String((request.data && request.data.email) || "").trim().toLowerCase();
  const code = String((request.data && request.data.code) || "").replace(/\D/g, "");

  if (!email || code.length !== 6) {
    throw new HttpsError("invalid-argument", "Vul je e-mailadres en de zes cijfers uit de mail in.");
  }

  const db = admin.firestore();
  const doc = ref(db, email);
  const mislukt = new HttpsError("permission-denied", "Die code klopt niet of is verlopen. Vraag een nieuwe aan.");

  // De poging telt eerst, en dan pas kijken we of hij klopt. Andersom kan
  // iemand onbeperkt proberen door de verbinding te verbreken voor het tellen.
  const uitkomst = await db.runTransaction(async (t) => {
    const snap = await t.get(doc);
    if (!snap.exists) return { goed: false };

    const data = snap.data() || {};
    const verlopen = Date.now() - (data.gemaaktOp || 0) > GELDIG_MINUTEN * 60 * 1000;
    const opgebruikt = (data.pogingen || 0) >= MAX_POGINGEN;
    if (verlopen || opgebruikt) {
      t.delete(doc);
      return { goed: false };
    }

    // De vergelijking duurt even lang of hij nu bij het eerste of bij het
    // laatste teken misgaat. Anders is uit de tijd af te leiden hoe ver je
    // zat, en dan is raden ineens doenlijk.
    const bewaard = typeof data.hash === "string" ? data.hash : "";
    const verwacht = hashVan(email, code);
    const klopt = bewaard.length === verwacht.length
      && crypto.timingSafeEqual(Buffer.from(bewaard, "hex"), Buffer.from(verwacht, "hex"));

    if (!klopt) {
      t.update(doc, { pogingen: (data.pogingen || 0) + 1 });
      return { goed: false };
    }

    // Eenmalig: gebruikt is weg.
    t.delete(doc);
    return { goed: true };
  });

  if (!uitkomst.goed) throw mislukt;

  // Er is al vastgesteld dat dit adres hier binnen mag: zonder dat recht is er
  // nooit een mail verstuurd en bestaat er dus geen code.
  let gebruiker = await admin.auth().getUserByEmail(email).catch(() => null);
  if (!gebruiker) {
    gebruiker = await admin.auth().createUser({ email, emailVerified: true });
  }

  return { token: await admin.auth().createCustomToken(gebruiker.uid) };
}));

exports.maakInlogcode = maakInlogcode;
exports.GELDIG_MINUTEN = GELDIG_MINUTEN;
exports.MAX_POGINGEN = MAX_POGINGEN;
// Voor de tests: de twee stukken die zonder database te controleren zijn.
exports.nieuweCode = nieuweCode;
exports.hashVan = hashVan;
