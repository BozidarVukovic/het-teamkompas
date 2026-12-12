// Herkennen wie er inlogt, en hem zijn eigen profiel geven.
//
// Een facilitator zet de Insights-rapporten van een team klaar als profielen,
// vaak weken voordat die mensen zelf inloggen. Een profiel koppelen aan een
// account kan pas als dat account bestaat -- en dan zit iedereen al in de app
// en is het te laat om het ongemerkt te regelen. De eerste indruk is dan een
// leeg formulier met twaalf vragen, bij mensen die het al druk genoeg hebben.
//
// Daarom legt de facilitator vooraf het e-mailadres bij elk profiel vast. Wie
// inlogt wordt hier herkend aan het adres uit zijn inlogbewijs, en krijgt zijn
// twaalf punten als voorstel klaarstaan.
//
// Waarom op de server en niet in de app: die adressen staan in een collectie
// die alleen beheerders mogen lezen. Ze zijn niet door de collega zelf gedeeld
// en horen dus niet bij wat zijn teamgenoten kunnen opvragen. Hier wordt
// alleen vergeleken, en er gaat geen adres terug naar de app.
//
// Het adres komt uit het inlogbewijs en nooit uit het verzoek. Wie dat wel zou
// overnemen, laat iemand het profiel van een ander opeisen door diens adres te
// raden.
//
// Wat hier NIET gebeurt, en dat is het hele punt van een voorstel: er wordt
// niets in iemands profiel geschreven. Het blijft een voorstel dat alleen die
// persoon zelf kan overnemen.

const { onCall, HttpsError } = require("firebase-functions/v2/https");
const admin = require("firebase-admin");

/** Een adres zoals we het vergelijken. Zelfde regel als in de app. */
function adressleutel(adres) {
  return String(adres || "").trim().toLowerCase();
}

/**
 * Het voorstel dat uit een profiel komt.
 *
 * Alleen de kleuren: bij het overnemen leidt de app de twaalf kenmerken daar
 * zelf weer uit af, net als bij een upload. De kenmerken uit het profiel gaan
 * bewust niet mee -- die zijn al eens afgeleid, en nog een keer kopiëren
 * levert twee bronnen op die uit elkaar kunnen lopen. Dezelfde regel als in
 * src/lib/app/profiellidVoorstel.js; die staat daar omdat het scherm hem ook
 * nodig heeft, en hier omdat de server de app niet kan importeren.
 */
function voorstelUit(profiel) {
  const insights = profiel.insights || {};
  if (!insights.voorkeurskleur) return null;
  return {
    voorkeurskleur: insights.voorkeurskleur,
    tweedeKleur: insights.tweedeKleur || null,
    type: null,
    teksten: {},
    functie: String(profiel.functie || "").slice(0, 120),
  };
}

/** De eigen woorden bij een profiel, als handleidingvoorstel. */
function sectiesUit(profiel) {
  const uit = {};
  (Array.isArray(profiel.handleiding) ? profiel.handleiding : []).forEach((s) => {
    if (!s || !s.sectieId) return;
    const tekst = String(s.tekst || "").trim();
    if (tekst) uit[s.sectieId] = tekst.slice(0, 4000);
  });
  return uit;
}

/** Een naam uit een verzoek: kort, en zonder tekens die een pad kunnen breken. */
function schoonId(waarde) {
  const uit = String(waarde || "").trim();
  return /^[A-Za-z0-9_-]{1,64}$/.test(uit) ? uit : "";
}

exports.claimProfiel = onCall({ region: "us-central1" }, async (verzoek) => {
  const uid = verzoek.auth && verzoek.auth.uid;
  if (!uid) throw new HttpsError("unauthenticated", "Log eerst in.");

  const adres = adressleutel(verzoek.auth.token && verzoek.auth.token.email);
  if (!adres) return { gevonden: 0 };

  // Het team komt uit het verzoek, want de uid staat als documentnaam in de
  // ledenlijst en daar valt niet in één zoekopdracht op te filteren. Dat het
  // uit het verzoek komt maakt niet uit: hieronder wordt gecontroleerd dat
  // deze gebruiker er werkelijk lid van is. Zonder die controle kon iemand
  // een willekeurig team noemen en kijken wat eruit komt.
  const db = admin.firestore();
  const gevraagd = Array.isArray(verzoek.data && verzoek.data.teams) ? verzoek.data.teams : [];
  const teams = [];
  for (const t of gevraagd.slice(0, 20)) {
    const orgId = schoonId(t && t.orgId);
    const teamId = schoonId(t && t.teamId);
    if (!orgId || !teamId) continue;
    const team = db.collection("organisaties").doc(orgId).collection("teams").doc(teamId);
    const lid = await team.collection("leden").doc(uid).get();
    if (lid.exists) teams.push(team);
  }

  let gevonden = 0;

  for (const team of teams) {
    const contacten = await team.collection("profielcontact").get();
    const passend = contacten.docs.filter((d) => adressleutel((d.data() || {}).adres) === adres);

    for (const contact of passend) {
      const profielSnap = await team.collection("profielleden").doc(contact.id).get();
      if (!profielSnap.exists) continue;
      const profiel = profielSnap.data() || {};

      // Al van iemand anders: dan heeft een beheerder met de hand gekoppeld en
      // gaat die keuze voor. Al van hemzelf: dan staat het voorstel er al.
      if (profiel.voorgesteldAan) continue;

      const voorstel = voorstelUit(profiel);
      if (!voorstel) continue;

      // Staat er al een voorstel voor deze persoon, dan laten we dat met rust:
      // overschrijven zou iets weggooien waar hij misschien net mee bezig is.
      const bestaand = await team.collection("profielvoorstellen").doc(uid).get();
      if (bestaand.exists) continue;

      await team.collection("profielvoorstellen").doc(uid).set({
        ...voorstel,
        vanUid: profiel.toegevoegdDoor || "",
        vanNaam: profiel.toegevoegdDoorNaam || "",
        aangemaaktOp: admin.firestore.FieldValue.serverTimestamp(),
      });

      const secties = sectiesUit(profiel);
      if (Object.keys(secties).length > 0) {
        await team.collection("handleidingvoorstellen").doc(uid).set({
          secties,
          vanUid: profiel.toegevoegdDoor || "",
          vanNaam: profiel.toegevoegdDoorNaam || "",
          aangemaaktOp: admin.firestore.FieldValue.serverTimestamp(),
        });
      }

      // Zodat de lijst met collega's deze persoon niet twee keer toont: één
      // keer als account en één keer als profiel. Zie dubbeleNamen.
      await profielSnap.ref.set({ voorgesteldAan: uid }, { merge: true });
      gevonden += 1;
    }
  }

  return { gevonden };
});
