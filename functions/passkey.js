// Inloggen met Face ID.
//
// Wat hier gebeurt heet een passkey; Face ID of je vingerafdruk is alleen het
// slot waarmee de telefoon hem ontgrendelt. Er gaat geen gezichtsgegeven over
// de lijn en er wordt er geen bewaard: het toestel maakt een sleutelpaar, de
// geheime helft blijft in de beveiligde opslag van dat toestel, en wij krijgen
// alleen de publieke helft. Daarmee kunnen we een handtekening controleren en
// verder niets.
//
// Waarom dit meer is dan gemak. Een sessie staat in de opslag van de website,
// en die ruimt Safari op als je een week niet langskomt. Een passkey staat in
// de sleutelhanger van het toestel en overleeft dat. Wie na twee weken
// terugkomt, is met één blik binnen in plaats van met een mail, een code en
// een half gedoe -- en dat is precies het moment waarop mensen afhaken.
//
// De controle doen we niet met de hand. Dit is beveiligingscode waarin elk
// vergeten randgeval een gat is, dus staat de verificatie in een beproefde
// bibliotheek en beperkt dit bestand zich tot het eromheen: wie mag wat, wat
// bewaren we, en hoelang is een uitdaging geldig.

const { onCall, HttpsError } = require("firebase-functions/v2/https");
const admin = require("firebase-admin");
const {
  generateRegistrationOptions,
  verifyRegistrationResponse,
  generateAuthenticationOptions,
  verifyAuthenticationResponse,
} = require("@simplewebauthn/server");

// De naam van de sleutelbos zoals de telefoon hem toont, en het domein waar
// een passkey bij hoort. Het domein is bewust zonder www: dan werkt dezelfde
// sleutel op mijnteamkompas.nl en op www.mijnteamkompas.nl.
const NAAM = "Mijn Teamkompas";
const DOMEIN = "mijnteamkompas.nl";
const HERKOMSTEN = ["https://www.mijnteamkompas.nl", "https://mijnteamkompas.nl"];

/** Een uitdaging is een paar minuten geldig. Langer hoeft niet en is alleen maar ruimte. */
const UITDAGING_MINUTEN = 5;

/**
 * Voert een functie uit en laat nooit een kale fout naar buiten.
 *
 * Een fout die hier niet wordt gevangen, komt bij de browser aan als het
 * woord "INTERNAL" -- en dat stond een keer letterlijk op het inlogscherm.
 * Wat de gebruiker hoort te zien is een zin; wat wij nodig hebben is een
 * logregel die zegt welke stap het was. Vandaar allebei.
 */
async function bewaakt(naam, werk) {
  try {
    return await werk();
  } catch (fout) {
    if (fout instanceof HttpsError) throw fout;
    console.error(`${naam} mislukt`, (fout && fout.stack) || fout);
    throw new HttpsError("internal", "Dit lukte niet. Log in met een code uit je mail.");
  }
}

const uitdagingRef = (db, id) => db.collection("passkeyuitdagingen").doc(id);
const passkeyRef = (db, id) => db.collection("passkeys").doc(id);

function verlooptOp(minuten) {
  return admin.firestore.Timestamp.fromMillis(Date.now() + minuten * 60 * 1000);
}

/** Haalt een uitdaging op en gooit hem meteen weg: eenmalig, altijd. */
async function pakUitdaging(db, id) {
  const ref = uitdagingRef(db, id);
  const snap = await ref.get();
  if (!snap.exists) return null;
  const data = snap.data() || {};
  await ref.delete().catch(() => {});
  if (Date.now() - (data.gemaaktOp || 0) > UITDAGING_MINUTEN * 60 * 1000) return null;
  return data;
}

const willekeurigId = () => admin.firestore().collection("_").doc().id;

/* ───────────────────────────────────────────── een passkey aanmaken */

/**
 * Stap 1: de telefoon vragen een sleutel te maken.
 *
 * Alleen vanuit een sessie die er al is. Een passkey aanmaken voor iemand die
 * niet is ingelogd zou betekenen dat je een slot op andermans deur zet.
 */
exports.beginPasskey = onCall(async (request) => bewaakt("beginPasskey", async () => {
  if (!request.auth) throw new HttpsError("unauthenticated", "Log eerst in.");
  const uid = request.auth.uid;
  const email = String((request.auth.token && request.auth.token.email) || "");
  const db = admin.firestore();

  // Wat er al staat gaat mee, zodat dezelfde telefoon niet twee keer een
  // sleutel aanmaakt voor hetzelfde account.
  const bestaand = await db.collection("passkeys").where("uid", "==", uid).get();

  const opties = await generateRegistrationOptions({
    rpName: NAAM,
    rpID: DOMEIN,
    userName: email || "teamgenoot",
    userDisplayName: email || "teamgenoot",
    attestationType: "none",
    excludeCredentials: bestaand.docs.map((d) => ({ id: d.id })),
    authenticatorSelection: {
      // Op het toestel zelf, niet op een losse sleutel aan je sleutelbos.
      authenticatorAttachment: "platform",
      // Vindbaar, zodat inloggen kan zonder eerst een adres te typen.
      residentKey: "preferred",
      userVerification: "required",
    },
  });

  const uitdagingId = willekeurigId();
  await uitdagingRef(db, uitdagingId).set({
    uid,
    uitdaging: opties.challenge,
    gemaaktOp: Date.now(),
    verlooptOp: verlooptOp(UITDAGING_MINUTEN),
  });

  return { uitdagingId, opties };
}));

/**
 * Stap 2: de sleutel die de telefoon maakte controleren en bewaren.
 *
 * Van wat hier binnenkomt bewaren we de publieke helft en een teller. Meer is
 * er niet, en meer hoort er niet te zijn.
 */
exports.bewaarPasskey = onCall(async (request) => bewaakt("bewaarPasskey", async () => {
  if (!request.auth) throw new HttpsError("unauthenticated", "Log eerst in.");
  const uid = request.auth.uid;
  const db = admin.firestore();

  const uitdagingId = String((request.data && request.data.uitdagingId) || "");
  const antwoord = request.data && request.data.antwoord;
  if (!uitdagingId || !antwoord) throw new HttpsError("invalid-argument", "Er ontbreekt iets.");

  const bewaard = await pakUitdaging(db, uitdagingId);
  if (!bewaard || bewaard.uid !== uid) {
    throw new HttpsError("permission-denied", "Dat verzoek is verlopen. Probeer het opnieuw.");
  }

  let uitkomst;
  try {
    uitkomst = await verifyRegistrationResponse({
      response: antwoord,
      expectedChallenge: bewaard.uitdaging,
      expectedOrigin: HERKOMSTEN,
      expectedRPID: DOMEIN,
      requireUserVerification: true,
    });
  } catch (err) {
    console.error("Passkey controleren mislukt", err && err.message);
    throw new HttpsError("permission-denied", "Dit lukte niet. Probeer het opnieuw.");
  }

  if (!uitkomst.verified || !uitkomst.registrationInfo) {
    throw new HttpsError("permission-denied", "Dit lukte niet. Probeer het opnieuw.");
  }

  const { credential } = uitkomst.registrationInfo;
  await passkeyRef(db, credential.id).set({
    uid,
    publiekeSleutel: Buffer.from(credential.publicKey).toString("base64"),
    teller: credential.counter || 0,
    gemaaktOp: admin.firestore.FieldValue.serverTimestamp(),
  });

  return { gelukt: true };
}));

/* ─────────────────────────────────────────── inloggen met een passkey */

/**
 * Stap 1: de telefoon om een handtekening vragen.
 *
 * Zonder account erbij: de telefoon weet zelf welke sleutel bij dit domein
 * hoort. Daardoor hoeft niemand eerst zijn adres te typen, en verraadt deze
 * functie ook niet of een adres bestaat.
 */
exports.beginPasskeyInlog = onCall(async () => bewaakt("beginPasskeyInlog", async () => {
  const db = admin.firestore();
  const opties = await generateAuthenticationOptions({
    rpID: DOMEIN,
    userVerification: "required",
  });

  const uitdagingId = willekeurigId();
  await uitdagingRef(db, uitdagingId).set({
    uitdaging: opties.challenge,
    gemaaktOp: Date.now(),
    verlooptOp: verlooptOp(UITDAGING_MINUTEN),
  });

  return { uitdagingId, opties };
}));

/**
 * Stap 2: de handtekening controleren en er een sessie van maken.
 *
 * De teller gaat mee omhoog. Blijft hij staan of loopt hij terug, dan is de
 * sleutel mogelijk gekopieerd -- bij passkeys die tussen toestellen
 * synchroniseren is een teller van nul normaal, dus daar kijken we alleen
 * naar als het toestel er zelf een bijhoudt.
 */
exports.wisselPasskey = onCall(async (request) => bewaakt("wisselPasskey", async () => {
  const db = admin.firestore();
  const uitdagingId = String((request.data && request.data.uitdagingId) || "");
  const antwoord = request.data && request.data.antwoord;
  if (!uitdagingId || !antwoord || !antwoord.id) {
    throw new HttpsError("invalid-argument", "Er ontbreekt iets.");
  }

  const bewaard = await pakUitdaging(db, uitdagingId);
  if (!bewaard) throw new HttpsError("permission-denied", "Dat verzoek is verlopen. Probeer het opnieuw.");

  const snap = await passkeyRef(db, antwoord.id).get();
  if (!snap.exists) throw new HttpsError("permission-denied", "Deze sleutel is hier niet bekend.");
  const sleutel = snap.data() || {};

  let uitkomst;
  try {
    uitkomst = await verifyAuthenticationResponse({
      response: antwoord,
      expectedChallenge: bewaard.uitdaging,
      expectedOrigin: HERKOMSTEN,
      expectedRPID: DOMEIN,
      requireUserVerification: true,
      credential: {
        id: antwoord.id,
        publicKey: Buffer.from(sleutel.publiekeSleutel, "base64"),
        counter: sleutel.teller || 0,
      },
    });
  } catch (err) {
    console.error("Passkey-inlog mislukt", err && err.message);
    throw new HttpsError("permission-denied", "Dit lukte niet. Log in met een code uit je mail.");
  }

  if (!uitkomst.verified) {
    throw new HttpsError("permission-denied", "Dit lukte niet. Log in met een code uit je mail.");
  }

  const nieuweTeller = (uitkomst.authenticationInfo && uitkomst.authenticationInfo.newCounter) || 0;
  await snap.ref.update({ teller: nieuweTeller, laatstGebruiktOp: admin.firestore.FieldValue.serverTimestamp() });

  return { token: await admin.auth().createCustomToken(sleutel.uid) };
}));

/** Een sleutel weghalen. Alleen je eigen, en alleen vanuit een sessie. */
exports.verwijderPasskeys = onCall(async (request) => bewaakt("verwijderPasskeys", async () => {
  if (!request.auth) throw new HttpsError("unauthenticated", "Log eerst in.");
  const db = admin.firestore();
  const eigen = await db.collection("passkeys").where("uid", "==", request.auth.uid).get();
  await Promise.all(eigen.docs.map((d) => d.ref.delete()));
  return { verwijderd: eigen.size };
}));

// Voor de tests. De controle van een handtekening zit in de bibliotheek; wat
// hier eigen logica is, is de uitdaging: eenmalig en kort geldig.
exports._test = { pakUitdaging, UITDAGING_MINUTEN, DOMEIN, HERKOMSTEN };
