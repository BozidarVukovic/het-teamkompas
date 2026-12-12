// Alle communicatie met Firestore voor de samenwerkomgeving.
//
// Eén laag, zodat de rest van de app niet weet hoe de database is ingedeeld.
// De indeling zelf staat beschreven in docs/APP-ARCHITECTUUR.md; de kern is
// dat brondata (profielen, handleidingen) strikt privé is en dat wat je deelt
// als aparte kopie per team wordt weggeschreven. Delen is dus een schrijfactie,
// intrekken is een verwijderactie.

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from "firebase/firestore";
import { db } from "../firebase";
import { deelzin } from "../../data/app/kenmerken";
import { SECTIES, sectie } from "../../data/app/handleiding";
import { haalVoorstel, verwijderHandleidingvoorstel, verwijderVoorstel } from "./voorstellen";
import { stelGedeeldeKopieSamen } from "./gedeeldeKopie";
import { schoneAfspraak } from "./afspraken";
import { schoneTerugblik } from "./experimenten";
import { schoneReflectie } from "./reflecties";
import { schoneFunctie } from "./naam";

/* ------------------------------------------------------------------ paden */

export const teamsleutel = (orgId, teamId) => `${orgId}/${teamId}`;

export function splitsTeamsleutel(sleutel) {
  const [orgId, teamId] = String(sleutel || "").split("/");
  return orgId && teamId ? { orgId, teamId } : null;
}

const gebruikerRef = (uid) => doc(db, "gebruikers", uid);
const organisatieRef = (orgId) => doc(db, "organisaties", orgId);
const teamRef = (orgId, teamId) => doc(db, "organisaties", orgId, "teams", teamId);
const ledenCol = (orgId, teamId) => collection(db, "organisaties", orgId, "teams", teamId, "leden");
const lidRef = (orgId, teamId, uid) => doc(db, "organisaties", orgId, "teams", teamId, "leden", uid);
const gedeeldCol = (orgId, teamId) => collection(db, "organisaties", orgId, "teams", teamId, "gedeeld");
const afsprakenCol = (orgId, teamId) =>
  collection(db, "organisaties", orgId, "teams", teamId, "afspraken");
const afspraakRef = (orgId, teamId, id) =>
  doc(db, "organisaties", orgId, "teams", teamId, "afspraken", id);
const profielledenCol = (orgId, teamId) =>
  collection(db, "organisaties", orgId, "teams", teamId, "profielleden");
const profiellidRef = (orgId, teamId, id) =>
  doc(db, "organisaties", orgId, "teams", teamId, "profielleden", id);
const gedeeldRef = (orgId, teamId, uid) => doc(db, "organisaties", orgId, "teams", teamId, "gedeeld", uid);
const profielRef = (uid) => doc(db, "profielen", uid);
const kenmerkenCol = (uid) => collection(db, "profielen", uid, "kenmerken");
const kenmerkRef = (uid, kenmerkId) => doc(db, "profielen", uid, "kenmerken", kenmerkId);
const handleidingRef = (uid) => doc(db, "handleidingen", uid);
const sectiesCol = (uid) => collection(db, "handleidingen", uid, "secties");
const sectieRef = (uid, sectieId) => doc(db, "handleidingen", uid, "secties", sectieId);
const teamcodeRef = (code) => doc(db, "teamcodes", code);

/* ------------------------------------------------------------- gebruikers */

export async function haalGebruiker(uid) {
  const snap = await getDoc(gebruikerRef(uid));
  return snap.exists() ? { uid, ...snap.data() } : null;
}

export async function maakGebruiker(uid, { naam, email }) {
  const gegevens = {
    naam: naam || "",
    email: email || "",
    lidmaatschappen: [],
    aangemaaktOp: serverTimestamp(),
  };
  await setDoc(gebruikerRef(uid), gegevens, { merge: true });
  return { uid, ...gegevens, lidmaatschappen: [] };
}

export async function werkGebruikerBij(uid, velden) {
  await updateDoc(gebruikerRef(uid), velden);
}

/* ------------------------------------------------- organisaties en teams */

/** Een leesbare code die niet te raden is, maar wel over te typen. */
export function nieuweTeamcode() {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const cijfers = "23456789";
  const trek = (bron, n) =>
    Array.from({ length: n }, () => bron[Math.floor(Math.random() * bron.length)]).join("");
  return `${trek(letters, 4)}-${trek(cijfers, 4)}`;
}

/**
 * Maakt een organisatie met een eerste team. De maker wordt beheerder van dat
 * team. Beheerder zijn geeft geen enkel inzicht in profielen van anderen; het
 * gaat alleen over de teamgegevens zelf.
 */
export async function maakOrganisatieMetTeam({
  uid,
  naam,
  organisatieNaam,
  teamNaam,
  begeleid = false,
}) {
  const orgId = doc(collection(db, "organisaties")).id;
  const teamId = doc(collection(db, "organisaties", orgId, "teams")).id;
  const code = nieuweTeamcode();

  await setDoc(organisatieRef(orgId), {
    naam: organisatieNaam,
    eigenaar: uid,
    aangemaaktOp: serverTimestamp(),
  });

  await setDoc(teamRef(orgId, teamId), {
    naam: teamNaam,
    code,
    aangemaaktDoor: uid,
    aangemaaktOp: serverTimestamp(),
  });

  // Wie een team begeleidt, beheert het wel maar doet er niet aan mee. Dat is
  // meteen bij het aanmaken de juiste rol: anders komt de facilitator eerst
  // tussen de mensen van zijn klant te staan en moet hij zich daar daarna weer
  // uit halen.
  await setDoc(lidRef(orgId, teamId, uid), {
    naam,
    rol: begeleid ? "begeleider" : "beheerder",
    code,
    sindsOp: serverTimestamp(),
  });

  // De teamcode komt ná het ledendocument, en die volgorde is niet vrijblijvend.
  // De securityregels laten een code alleen aanmaken door wie het team beheert,
  // en dat leiden ze af uit dat ledendocument. Staat het er nog niet, dan wordt
  // de code geweigerd.
  await setDoc(teamcodeRef(code), {
    orgId,
    teamId,
    aangemaaktDoor: uid,
    aangemaaktOp: serverTimestamp(),
  });

  const lidmaatschap = { orgId, teamId, orgNaam: organisatieNaam, teamNaam };
  await voegLidmaatschapToe(uid, lidmaatschap);
  return lidmaatschap;
}

/**
 * Mag dit adres zelf een organisatie met een team opzetten?
 *
 * De app is op uitnodiging: meedoen met een bestaand team kan met een code,
 * maar een nieuw team beginnen is voor de mensen die teams begeleiden. Die
 * staan in /begeleiders. De regels dwingen dit af; deze functie bepaalt alleen
 * of de app de knop laat zien, zodat niemand op een weigering stuit.
 *
 * Een leesfout betekent hier "nee". Dat is de veilige kant: hooguit ontbreekt
 * een knop, en dan valt op dat er iets niet klopt.
 */
// Dezelfde twee adressen als in de regels en in de inlogfunctie. Ze staan hier
// los van de lijst, zodat een lege of verwijderde lijst de makers niet uit hun
// eigen omgeving sluit.
const ALTIJD_BEGELEIDER = ["bozidar@mijnteamkompas.nl", "edmond@mijnteamkompas.nl"];

export async function magTeamsMaken(email) {
  const schoon = String(email || "").trim().toLowerCase();
  if (!schoon) return false;
  if (ALTIJD_BEGELEIDER.includes(schoon)) return true;
  try {
    const snap = await getDoc(doc(db, "begeleiders", schoon));
    return snap.exists();
  } catch {
    return false;
  }
}

/**
 * Geeft een team een nieuwe code en trekt de oude in.
 *
 * Een teamcode gaat rond in mailtjes en groepsapps en blijft daar jaren staan.
 * Zonder deze knop kon je een code alleen kwijtraken door het hele team te
 * verwijderen, en bleef een oude uitnodiging bij een klant van vorig jaar dus
 * gewoon werken.
 *
 * De volgorde is niet vrijblijvend. Eerst de nieuwe code aanmaken, dan het
 * teamdocument laten wijzen naar die nieuwe, en pas daarna de oude weghalen.
 * Klapt er onderweg iets om, dan is het team in het slechtste geval even via
 * twee codes bereikbaar; andersom zou het team zonder werkende code komen te
 * zitten.
 */
export async function vernieuwTeamcode({ uid, orgId, teamId, oudeCode }) {
  const code = nieuweTeamcode();

  await setDoc(teamcodeRef(code), {
    orgId,
    teamId,
    aangemaaktDoor: uid,
    aangemaaktOp: serverTimestamp(),
  });

  await setDoc(teamRef(orgId, teamId), { code }, { merge: true });

  if (oudeCode && oudeCode !== code) {
    await deleteDoc(teamcodeRef(oudeCode)).catch(() => {});
  }

  return code;
}

/** Zoekt het team dat bij een teamcode hoort. */
export async function zoekTeamViaCode(code) {
  const schoon = String(code || "").trim().toUpperCase();
  if (!schoon) return null;

  const codeSnap = await getDoc(teamcodeRef(schoon));
  if (!codeSnap.exists()) return null;

  const { orgId, teamId } = codeSnap.data();
  // Het teamdocument mag je pas lezen als je lid bent. Vóór toetreden geeft
  // Firestore hier dus een weigering; dat is de bedoeling en geen fout.
  const [orgSnap, teamSnap] = await Promise.all([
    getDoc(organisatieRef(orgId)).catch(() => null),
    getDoc(teamRef(orgId, teamId)).catch(() => null),
  ]);

  return {
    code: schoon,
    orgId,
    teamId,
    orgNaam: orgSnap && orgSnap.exists() ? orgSnap.data().naam : "",
    // Het teamdocument is pas leesbaar als je lid bent; vóór toetreden blijft
    // de naam daarom leeg. Dat is geen fout, maar het gevolg van de regels.
    teamNaam: teamSnap && teamSnap.exists() ? teamSnap.data().naam : "",
  };
}

export async function treedToeMetCode({ uid, naam, code }) {
  const gevonden = await zoekTeamViaCode(code);
  if (!gevonden) return null;

  await setDoc(lidRef(gevonden.orgId, gevonden.teamId, uid), {
    naam,
    rol: "lid",
    code: gevonden.code,
    sindsOp: serverTimestamp(),
  });

  // Nu we lid zijn, is het teamdocument wél leesbaar.
  const teamSnap = await getDoc(teamRef(gevonden.orgId, gevonden.teamId));
  const teamNaam = teamSnap.exists() ? teamSnap.data().naam : gevonden.teamNaam;

  const lidmaatschap = {
    orgId: gevonden.orgId,
    teamId: gevonden.teamId,
    orgNaam: gevonden.orgNaam,
    teamNaam,
  };
  await voegLidmaatschapToe(uid, lidmaatschap);
  return lidmaatschap;
}

async function voegLidmaatschapToe(uid, lidmaatschap) {
  const gebruiker = await haalGebruiker(uid);
  const bestaand = (gebruiker && gebruiker.lidmaatschappen) || [];
  const zonderDubbel = bestaand.filter(
    (l) => !(l.orgId === lidmaatschap.orgId && l.teamId === lidmaatschap.teamId)
  );
  await setDoc(
    gebruikerRef(uid),
    { lidmaatschappen: [...zonderDubbel, lidmaatschap] },
    { merge: true }
  );
}

export async function verlaatTeam({ uid, orgId, teamId }) {
  // Eerst weghalen wat gedeeld is, daarna het lidmaatschap zelf. Een voorstel
  // dat nog voor je klaarstond gaat mee: dat gaat over jou en heeft in een team
  // waar je niet meer in zit niets te zoeken.
  await deleteDoc(gedeeldRef(orgId, teamId, uid)).catch(() => {});
  await verwijderVoorstel({ orgId, teamId, uid }).catch(() => {});
  await verwijderHandleidingvoorstel({ orgId, teamId, uid }).catch(() => {});
  await deleteDoc(lidRef(orgId, teamId, uid));

  const gebruiker = await haalGebruiker(uid);
  const over = ((gebruiker && gebruiker.lidmaatschappen) || []).filter(
    (l) => !(l.orgId === orgId && l.teamId === teamId)
  );
  await setDoc(gebruikerRef(uid), { lidmaatschappen: over }, { merge: true });
}

/**
 * Verwijdert een team echt, inclusief de organisatie en de teamcode.
 *
 * Alleen zinvol voor de beheerder die als enige over is: zolang er anderen in
 * zitten, hoort een team niet onder hun voeten weg te kunnen verdwijnen.
 *
 * De volgorde is niet vrijblijvend. De securityregels leiden "ben ik beheerder"
 * af uit het ledendocument, dus dat moet als laatste weg — haal je het er eerst
 * uit, dan mag je het team daarna niet meer verwijderen en blijft het achter.
 */
export async function verwijderTeam({ uid, orgId, teamId, code }) {
  await deleteDoc(gedeeldRef(orgId, teamId, uid)).catch(() => {});
  await deleteDoc(teamRef(orgId, teamId));
  if (code) await deleteDoc(teamcodeRef(code)).catch(() => {});
  await deleteDoc(organisatieRef(orgId)).catch(() => {});
  await deleteDoc(lidRef(orgId, teamId, uid)).catch(() => {});

  const gebruiker = await haalGebruiker(uid);
  const over = ((gebruiker && gebruiker.lidmaatschappen) || []).filter(
    (l) => !(l.orgId === orgId && l.teamId === teamId)
  );
  await setDoc(gebruikerRef(uid), { lidmaatschappen: over }, { merge: true });
}

/**
 * Zet je naam en functie in elk team waar je lid van bent.
 *
 * Je naam staat op drie plekken: in je eigen gebruikersdocument, in het
 * lid-document per team, en in de kopie die je met een team deelt. Alleen de
 * eerste bijwerken is niet genoeg — dan blijven je teamgenoten de oude naam
 * zien tot je toevallig iets aan je profiel verandert.
 *
 * Je functie is optioneel en gaat mee naar je teams, want daar is hij voor.
 * Leeg laten betekent leeg wegschrijven, zodat weghalen ook echt weghalen is.
 *
 * Voor je foto geldt hetzelfde. Die staat als klein vierkantje in het
 * ledendocument zelf -- zie src/lib/app/foto.js voor waarom daar en niet in
 * Firebase Storage. Leeg wegschrijven is hier het hele verwijdermechanisme:
 * er is geen tweede plek waar nog een kopie kan achterblijven.
 *
 * De gedeelde kopie krijgt alleen je naam. Daar staan de punten in die je
 * bewust deelt; het ledendocument is waar de app de ledenlijst uit tekent, en
 * dat is de enige plek waar een foto gelezen wordt.
 */
export async function werkLidgegevensBij({ uid, lidmaatschappen = [], naam = "", functie = "", foto = "" }) {
  const velden = { naam, functie, foto };

  await Promise.all(
    (lidmaatschappen || []).map((l) =>
      setDoc(lidRef(l.orgId, l.teamId, uid), velden, { merge: true }).catch(() => {})
    )
  );

  // De gedeelde kopie bestaat alleen als je iets deelt. Bestaat hij niet, dan
  // valt er niets bij te werken en is dat geen fout.
  await Promise.all(
    (lidmaatschappen || []).map((l) =>
      updateDoc(gedeeldRef(l.orgId, l.teamId, uid), { naam }).catch(() => {})
    )
  );
}

/**
 * Zet de rol van iemand in dit team op "lid" of "beheerder".
 *
 * Alleen een beheerder mag dit; firestore.rules houdt de rest tegen. De vraag
 * of het in dít geval verstandig is — je mag nooit de laatste beheerder
 * wegnemen — wordt beantwoord in teamrollen.js, voordat we hier komen.
 *
 * De rol staat uitsluitend in het ledendocument. Hij stond ook in het
 * lidmaatschap in je eigen gebruikersdocument, en dat kon niet kloppen: als een
 * beheerder jou promoveert, kan hij jouw gebruikersdocument niet schrijven, dus
 * bleef daar "lid" staan. Niets las het gelukkig, maar een veld dat structureel
 * kan liegen hoort er niet te zijn. Nu is er één plek, en dat is dezelfde plek
 * waar de securityregels naar kijken.
 */
export async function zetTeamrol({ orgId, teamId, uid, rol }) {
  await updateDoc(lidRef(orgId, teamId, uid), { rol });
}

/**
 * Je eigen rol per team.
 *
 * De rol staat in het ledendocument — dezelfde plek waar de securityregels naar
 * kijken — en dus per team apart. Hij stond ooit ook in het lidmaatschap in je
 * eigen gebruikersdocument, maar dat kon niet kloppen: een beheerder die jou
 * promoveert kan jouw gebruikersdocument niet schrijven.
 *
 * Mislukt het ophalen voor een team, dan blijft dat team hier weg. De app leest
 * dat als "gewoon lid", en dat is de veilige kant: iemand ten onrechte als
 * begeleider behandelen zou zijn gedeelde punten verbergen.
 */
export async function haalEigenRollen(uid, lidmaatschappen = []) {
  const paren = await Promise.all(
    (lidmaatschappen || []).map(async (l) => {
      try {
        const snap = await getDoc(lidRef(l.orgId, l.teamId, uid));
        if (!snap.exists()) return null;
        return [teamsleutel(l.orgId, l.teamId), snap.data().rol || "lid"];
      } catch {
        return null;
      }
    })
  );

  return Object.fromEntries(paren.filter(Boolean));
}

/* ------------------------------------------------------- teamafspraken */

/**
 * Wat het team met elkaar heeft afgesproken.
 *
 * Van het team samen, niet van één persoon: iedereen mag schrijven, en er staat
 * bij wie het opschreef. Zie afspraken.js voor waarom dat zo is.
 */
export async function haalAfspraken(orgId, teamId) {
  const snap = await getDocs(afsprakenCol(orgId, teamId));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function bewaarAfspraak({ orgId, teamId, id, tekst, toelichting, uid, naam }) {
  const schoon = schoneAfspraak({ tekst, toelichting });
  if (!schoon) throw new Error("Een afspraak heeft in elk geval een zin nodig.");

  const afspraakId = id || doc(afsprakenCol(orgId, teamId)).id;

  // Bij het bijstellen van een bestaande afspraak blijft doorUid en doorNaam
  // staan; wie hem oorspronkelijk opschreef verandert niet. De securityregels
  // dwingen dat ook af — dit is de app-kant van dezelfde afspraak.
  const velden = id
    ? { ...schoon, bijgewerktDoorNaam: naam || "", bijgewerktOp: serverTimestamp() }
    : {
        ...schoon,
        doorUid: uid,
        doorNaam: naam || "",
        aangemaaktOp: serverTimestamp(),
        bijgewerktOp: serverTimestamp(),
      };

  // Een lege toelichting hoort weg te zijn, niet leeg te blijven staan.
  if (id && !schoon.toelichting) velden.toelichting = "";

  await setDoc(afspraakRef(orgId, teamId, afspraakId), velden, { merge: true });
  return { id: afspraakId, ...velden };
}

export async function verwijderAfspraak({ orgId, teamId, id }) {
  await deleteDoc(afspraakRef(orgId, teamId, id));
}

export async function haalTeamleden(orgId, teamId) {
  const snap = await getDocs(ledenCol(orgId, teamId));
  return snap.docs
    .map((d) => ({ uid: d.id, ...d.data() }))
    .sort((a, b) => String(a.naam || "").localeCompare(String(b.naam || "")));
}

export async function haalTeam(orgId, teamId) {
  const snap = await getDoc(teamRef(orgId, teamId));
  return snap.exists() ? { orgId, teamId, ...snap.data() } : null;
}

/* ---------------------------------------------------------- eigen profiel */

export async function haalProfiel(uid) {
  const snap = await getDoc(profielRef(uid));
  return snap.exists() ? snap.data() : null;
}

/**
 * Of je kleuren bij je naam mogen staan.
 *
 * Staat op je eigen gebruikersdocument en niet in de gedeelde kopie: het is een
 * keuze over jou, niet iets dat je per team anders zet. Ontbreekt het veld, dan
 * geldt "ja" -- dat is de stand waarmee dit is ingevoerd, en die staat zichtbaar
 * op Mijn profiel met de schakelaar ernaast.
 */
export async function bewaarKleurenDelen(uid, aan) {
  await setDoc(
    gebruikerRef(uid),
    { kleurenDelen: aan !== false, bijgewerktOp: serverTimestamp() },
    { merge: true }
  );
}

export async function bewaarInsights(uid, insights) {
  await setDoc(
    profielRef(uid),
    { insights, bijgewerktOp: serverTimestamp() },
    { merge: true }
  );
}

/**
 * Bewaart de punten die uit een Insights-profiel zijn gehaald.
 *
 * Strikt privé, net als de rest van het profiel. Ze dienen als naslag bij het
 * schrijven van de handleiding; ze worden nooit vanzelf gedeeld en ook nooit
 * vanzelf in een handleidingtekst gezet.
 */
export async function bewaarProfielteksten(uid, teksten) {
  await setDoc(
    profielRef(uid),
    { insightsTeksten: teksten || {}, bijgewerktOp: serverTimestamp() },
    { merge: true }
  );
}

export async function wisInsights(uid) {
  await setDoc(
    profielRef(uid),
    { insights: null, insightsTeksten: {}, bijgewerktOp: serverTimestamp() },
    { merge: true }
  );
}

export async function haalKenmerken(uid) {
  const snap = await getDocs(kenmerkenCol(uid));
  return snap.docs.map((d) => ({ kenmerkId: d.id, ...d.data() }));
}

/**
 * Bewaart één kenmerk. `gedeeldMet` bepaalt met welke teams dit kenmerk
 * gedeeld wordt; die lijst is leidend bij het bijwerken van de gedeelde kopie.
 */
export async function bewaarKenmerk(uid, kenmerk) {
  const gegevens = {
    kenmerkId: kenmerk.kenmerkId,
    waarde: kenmerk.waarde || null,
    bron: kenmerk.bron || "manual",
    bevestigd: kenmerk.bevestigd || null,
    gedeeldMet: kenmerk.gedeeldMet || [],
    laatstBevestigdOp: new Date().toISOString(),
  };
  await setDoc(kenmerkRef(uid, kenmerk.kenmerkId), gegevens, { merge: true });
  return gegevens;
}

export async function bewaarKenmerken(uid, kenmerken) {
  const batch = writeBatch(db);
  const nu = new Date().toISOString();
  const uit = [];
  kenmerken.forEach((k) => {
    const gegevens = {
      kenmerkId: k.kenmerkId,
      waarde: k.waarde || null,
      bron: k.bron || "manual",
      bevestigd: k.bevestigd || null,
      gedeeldMet: k.gedeeldMet || [],
      laatstBevestigdOp: nu,
    };
    batch.set(kenmerkRef(uid, k.kenmerkId), gegevens, { merge: true });
    uit.push(gegevens);
  });
  await batch.commit();
  return uit;
}

export async function verwijderKenmerk(uid, kenmerkId) {
  await deleteDoc(kenmerkRef(uid, kenmerkId));
}

/* ------------------------------------------------------------ handleiding */

export async function haalHandleiding(uid) {
  const snap = await getDocs(sectiesCol(uid));
  const uit = {};
  snap.docs.forEach((d) => {
    uit[d.id] = { sectieId: d.id, ...d.data() };
  });
  return uit;
}

export async function bewaarSectie(uid, { sectieId, tekst, gedeeldMet, bron }) {
  await setDoc(handleidingRef(uid), { bijgewerktOp: serverTimestamp() }, { merge: true });
  const gegevens = {
    sectieId,
    tekst: tekst || "",
    gedeeldMet: gedeeldMet || [],
    bron: bron || null,
    bijgewerktOp: new Date().toISOString(),
  };
  await setDoc(sectieRef(uid, sectieId), gegevens, { merge: true });
  return gegevens;
}

export async function verwijderSectie(uid, sectieId) {
  await deleteDoc(sectieRef(uid, sectieId));
}

/* ----------------------------------------------------------- delen per team */

/**
 * Schrijft de gedeelde kopie voor één team opnieuw weg.
 *
 * Alleen wat de gebruiker voor dit team heeft aangevinkt komt erin, en altijd
 * als leesbare zin — nooit als ruwe waarde met bron erbij. Is er niets
 * aangevinkt, dan wordt de kopie verwijderd. Zo bestaat er geen document met
 * restanten van eerder delen.
 */
export async function werkGedeeldBij({ uid, naam, orgId, teamId, kenmerken, handleiding, insights, kleurenDelen }) {
  // Wát er in de kopie komt, staat in gedeeldeKopie.js — een pure functie, met
  // tests. Hier wordt er alleen nog mee geschreven of verwijderd.
  const kopie = stelGedeeldeKopieSamen({
    naam,
    sleutel: teamsleutel(orgId, teamId),
    kenmerken,
    handleiding,
    insights,
    kleurenDelen,
  });

  if (!kopie) {
    // Niets aangevinkt betekent geen kopie, niet een lege kopie. Zo blijven er
    // geen restanten van eerder delen achter.
    await deleteDoc(gedeeldRef(orgId, teamId, uid)).catch(() => {});
    return null;
  }

  const gegevens = { ...kopie, bijgewerktOp: serverTimestamp() };
  await setDoc(gedeeldRef(orgId, teamId, uid), gegevens);
  return gegevens;
}

/** Werkt de gedeelde kopie bij voor elk team waar de gebruiker lid van is. */
export async function werkAlleGedeeldBij({ uid, naam, lidmaatschappen, kenmerken, handleiding, insights, kleurenDelen }) {
  await Promise.all(
    (lidmaatschappen || []).map((l) =>
      werkGedeeldBij({ uid, naam, orgId: l.orgId, teamId: l.teamId, kenmerken, handleiding, insights, kleurenDelen })
    )
  );
}

export async function haalGedeeldVanTeam(orgId, teamId) {
  const snap = await getDocs(gedeeldCol(orgId, teamId));
  const uit = {};
  snap.docs.forEach((d) => {
    uit[d.id] = { uid: d.id, ...d.data() };
  });
  return uit;
}

export async function haalGedeeldVanPersoon(orgId, teamId, uid) {
  const snap = await getDoc(gedeeldRef(orgId, teamId, uid));
  return snap.exists() ? { uid, ...snap.data() } : null;
}

/* ------------------------------------------------------- profielen van de beheerder */

/**
 * Een profiel dat een beheerder zelf toevoegt.
 *
 * Bedoeld voor mensen die nog geen account hebben, of om een team compleet te
 * maken bij een sessie. Het staat los van de profielen van echte gebruikers en
 * is voor het hele team leesbaar, want het is per definitie gedeelde informatie:
 * de beheerder zet het er neer om ermee te werken.
 *
 * Bij zo'n profiel hoort altijd wie het heeft toegevoegd. De app laat dat zien,
 * zodat niemand denkt dat de persoon zelf dit heeft ingevuld en bevestigd.
 */
export async function bewaarProfiellid({
  orgId,
  teamId,
  id,
  naam,
  functie,
  kenmerken,
  handleiding,
  insights,
  toegevoegdDoor,
  toegevoegdDoorNaam,
}) {
  const profielId = id || doc(profielledenCol(orgId, teamId)).id;
  const gegevens = {
    naam: naam || "",
    // Wist de beheerder de functie al bij het toevoegen, dan hoeft de collega
    // hem straks niet nog een keer in te typen. Hij gaat mee in het voorstel.
    functie: schoneFunctie(functie),
    kenmerken: (kenmerken || []).filter((k) => k && k.kenmerkId && k.waarde && k.zin),
    // Wat iemand in een teamsessie zelf opschreef. Bij een toegevoegd profiel
    // is er geen eigenaar die per sectie een vinkje zet, dus staat er geen
    // gedeeldMet bij: wat de beheerder erin zet, ziet het team.
    ...(handleiding ? { handleiding: handleiding.filter((s) => s && s.sectieId && s.tekst) } : {}),
    insights: insights || null,
    toegevoegdDoor,
    toegevoegdDoorNaam: toegevoegdDoorNaam || "",
    bijgewerktOp: serverTimestamp(),
  };
  await setDoc(profiellidRef(orgId, teamId, profielId), gegevens, { merge: true });
  return { id: profielId, ...gegevens };
}

export async function haalProfielleden(orgId, teamId) {
  const snap = await getDocs(profielledenCol(orgId, teamId));
  return snap.docs
    .map((d) => ({ id: d.id, ...d.data(), doorBeheerder: true }))
    .sort((a, b) => String(a.naam || "").localeCompare(String(b.naam || "")));
}

/**
 * De naam en de functie van een toegevoegd profiel bijstellen.
 *
 * Een beheerder tikt een naam in bij het uploaden van een Insights-rapport, en
 * daarna kon die nooit meer veranderen: een tikfout of een ontbrekende
 * achternaam betekende het profiel weggooien en opnieuw uploaden, inclusief de
 * eigen woorden die er intussen bij stonden.
 *
 * Met opzet updateDoc en niet bewaarProfiellid: die laatste schrijft het hele
 * document en zou bij een lege lijst de kenmerken wissen. Hier veranderen
 * alleen de naam en de functie, en blijft toegevoegdDoor staan, waar de
 * securityregel op controleert.
 *
 * De functie laten we met rust als hij niet wordt meegegeven. Een lege string
 * is wel een opdracht: dan wil iemand hem weghalen.
 */
export async function pasProfiellidAan({ orgId, teamId, id, naam, functie }) {
  await updateDoc(profiellidRef(orgId, teamId, id), {
    naam: naam || "",
    ...(functie === undefined ? {} : { functie: schoneFunctie(functie) }),
    bijgewerktOp: serverTimestamp(),
  });
}

/**
 * Vastleggen bij wie dit toegevoegde profiel hoort.
 *
 * De facilitator wijst bij het klaarzetten aan wie het voorstel krijgt. Dat
 * ging naar het voorstel en nergens anders heen, dus wist het profiel zelf
 * niet bij wie het hoorde -- en stond die collega bij Samenwerken twee keer,
 * één keer als account en één keer als profiel. Op naam koppelen is de
 * terugval en gaat mis bij twee mensen die hetzelfde heten; dit is het echte
 * antwoord.
 *
 * Het blijft staan als de collega het voorstel afwijst. Dat is geen fout: het
 * profiel hoort dan nog steeds bij hem, het is alleen niet overgenomen, en de
 * lijst hoort hem niet alsnog dubbel te tonen.
 */
export async function koppelProfiellidAan({ orgId, teamId, id, uid }) {
  await updateDoc(profiellidRef(orgId, teamId, id), {
    voorgesteldAan: uid,
    bijgewerktOp: serverTimestamp(),
  });
}

/* ───────────────────────────────── adressen bij toegevoegde profielen

   In een eigen collectie en niet bij het profiel: dat is leesbaar voor het
   hele team, en een adres dat de facilitator invoert is niet door die collega
   zelf gedeeld. Alleen beheerders komen erbij; het herkennen gebeurt op de
   server. Zie profielcontact.js en functions/profielclaim.js. */

const profielcontactRef = (orgId, teamId, id) =>
  doc(db, "organisaties", orgId, "teams", teamId, "profielcontact", id);

export async function bewaarProfielcontact({ orgId, teamId, id, adres, doorUid }) {
  await setDoc(profielcontactRef(orgId, teamId, id), {
    adres: String(adres || "").trim().toLowerCase(),
    doorUid,
    bijgewerktOp: serverTimestamp(),
  });
}

export async function haalProfielcontacten(orgId, teamId) {
  const snap = await getDocs(collection(db, "organisaties", orgId, "teams", teamId, "profielcontact"));
  const uit = {};
  snap.docs.forEach((d) => { uit[d.id] = (d.data() || {}).adres || ""; });
  return uit;
}

export async function verwijderProfielcontact({ orgId, teamId, id }) {
  await deleteDoc(profielcontactRef(orgId, teamId, id));
}

export async function verwijderProfiellid({ orgId, teamId, id }) {
  await deleteDoc(profiellidRef(orgId, teamId, id));
}

/* ------------------------------------------------------------- adviessessies */

/**
 * Legt vast dát er advies is gevraagd, nooit wát er geadviseerd is en over wie.
 * Bedoeld om te leren of de app werkt, niet om gedrag te volgen.
 *
 * `blokken` zijn de id's van de getoonde tekstblokken -- "tempo", "contact".
 * Dat is geen uitzondering op de regel hierboven: een blok-id is de naam van
 * een algemene tekst uit adviesblokken.js en wijst niemand aan. Zonder deze
 * id's is niet vast te stellen dat dezelfde twaalf teksten blijven rondgaan,
 * en dat is precies wat we willen weten.
 */
export async function logAdviessessie({ uid, situatieId, aantalBlokken, blokken }) {
  const ref = doc(collection(db, "adviessessies"));
  await setDoc(ref, {
    uid,
    situatieId,
    aantalBlokken: aantalBlokken || 0,
    blokken: (Array.isArray(blokken) ? blokken : [])
      .filter((id) => typeof id === "string" && id)
      .slice(0, 12),
    opgevraagdOp: serverTimestamp(),
  });
  return ref.id;
}

/**
 * Het oordeel over een advies.
 *
 * `reden` onderscheidt "klopt wel maar kende ik al" van een gewoon ja. Zonder
 * dat onderscheid verdwijnt juist de klacht waar het om gaat: een herhaald
 * advies is niet onjuist, dus wie alleen ja of nee kan kiezen drukt op ja.
 */
export async function beoordeelAdviessessie(sessieId, bruikbaar, toelichting, reden) {
  if (!sessieId) return;
  const velden = { bruikbaar };
  if (reden === "bekend") velden.reden = "bekend";
  // Alleen wat iemand echt heeft ingetypt slaan we op; een leeg veld is geen
  // antwoord en hoort niet als lege string in de database te belanden.
  const tekst = String(toelichting || "").trim();
  if (tekst) velden.toelichting = tekst.slice(0, 500);
  await updateDoc(doc(db, "adviessessies", sessieId), velden);
}

/** De adviessessies van één persoon. Nodig om ze te kunnen meenemen en wissen. */
/* --------------------------------------------------------- experimenten */

/**
 * Eén kleine actie die je dertig dagen probeert.
 *
 * Strikt van jou. Niet zichtbaar voor je team en ook niet voor de makers: zodra
 * iemand meekijkt bij wat je aan jezelf probeert te veranderen, wordt het een
 * prestatie in plaats van een experiment. Zie experimenten.js.
 *
 * Waar het advies over ging slaan we niet op — geen naam, geen collega. Wat er
 * blijft staan is de actie en wat jij ervan vond.
 */
export async function startExperiment({ uid, actie, situatieId, situatieLabel }) {
  const schoon = String(actie || "").trim().slice(0, 400);
  if (!schoon) throw new Error("Een experiment heeft een actie nodig.");

  const ref = await addDoc(collection(db, "experimenten"), {
    uid,
    actie: schoon,
    situatieId: situatieId || null,
    situatieLabel: situatieLabel || "",
    gestartOp: serverTimestamp(),
    terugblikOp: null,
  });
  return ref.id;
}

export async function haalEigenExperimenten(uid) {
  const snap = await getDocs(query(collection(db, "experimenten"), where("uid", "==", uid)));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function blikTerug({ id, uitkomst, tekst }) {
  const schoon = schoneTerugblik({ uitkomst, tekst });
  await updateDoc(doc(db, "experimenten", id), {
    ...schoon,
    terugblikOp: serverTimestamp(),
  });
}

export async function verwijderExperiment(id) {
  await deleteDoc(doc(db, "experimenten", id));
}

/**
 * Terugkijken op een gesprek.
 *
 * Wat erin gaat: bij welke situatie het was, hoe je erop terugkijkt, en wat je
 * er zelf over schrijft. Wat er niet in gaat: met wie het gesprek was. Dat is
 * dezelfde grens als bij een adviessessie, en de app kent die persoon hier ook
 * niet — bij het loggen van een sessie wordt hij al niet meegegeven.
 */
export async function bewaarReflectie({ uid, sessieId, situatieId, situatieLabel, terugblik, tekst }) {
  const schoon = schoneReflectie({ terugblik, tekst });
  if (!schoon) throw new Error("Kies eerst hoe je erop terugkijkt.");
  const ref = await addDoc(collection(db, "reflecties"), {
    uid,
    sessieId: sessieId || null,
    situatieId: situatieId || null,
    situatieLabel: situatieLabel || "",
    ...schoon,
    gemaaktOp: serverTimestamp(),
  });
  return ref.id;
}

export async function haalEigenReflecties(uid) {
  const snap = await getDocs(query(collection(db, "reflecties"), where("uid", "==", uid)));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function verwijderReflectie(id) {
  await deleteDoc(doc(db, "reflecties", id));
}

export async function haalEigenAdviessessies(uid) {
  const snap = await getDocs(query(collection(db, "adviessessies"), where("uid", "==", uid)));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

/**
 * Alle adviessessies, voor de makers van de app.
 *
 * Alleen de velden die iets zeggen over het gebruik van de app. De uid gaat
 * mee om verschillende mensen te kunnen tellen, maar wordt nergens getoond en
 * is met opzet niet naar een naam te herleiden — daar bestaat geen weg voor.
 */
export async function haalAdviessessies() {
  const snap = await getDocs(collection(db, "adviessessies"));
  return snap.docs.map((d) => {
    const g = d.data();
    return {
      id: d.id,
      uid: g.uid || null,
      situatieId: g.situatieId || null,
      bruikbaar: typeof g.bruikbaar === "boolean" ? g.bruikbaar : null,
      reden: g.reden || null,
      blokken: Array.isArray(g.blokken) ? g.blokken : [],
      toelichting: g.toelichting || "",
      // Een Firestore-tijdstempel sorteert niet als tekst. Voor de cijfers is
      // alleen de volgorde nodig, dus hier meteen naar ISO.
      opgevraagdOp: g.opgevraagdOp && g.opgevraagdOp.toDate
        ? g.opgevraagdOp.toDate().toISOString()
        : g.opgevraagdOp || null,
    };
  });
}

/* -------------------------------------------------- eigen gegevens beheren */

/** Alles wat van deze gebruiker is opgeslagen, als leesbaar object. */
export async function exporteerEigenGegevens(uid) {
  const [gebruiker, profiel, kenmerken, handleiding, adviessessies, experimenten, reflecties] =
    await Promise.all([
    haalGebruiker(uid),
    haalProfiel(uid),
    haalKenmerken(uid),
    haalHandleiding(uid),
    // Hier staat je uid in, dus het hoort in je export. Zonder dit klopte de
    // zin "hieronder staat precies wat er van je bewaard wordt" niet.
    haalEigenAdviessessies(uid).catch(() => []),
    haalEigenExperimenten(uid).catch(() => []),
    haalEigenReflecties(uid).catch(() => []),
  ]);

  const gedeeld = {};
  const voorstellen = {};
  for (const l of (gebruiker && gebruiker.lidmaatschappen) || []) {
    const naam = `${l.orgNaam || l.orgId} – ${l.teamNaam || l.teamId}`;
    const eigen = await haalGedeeldVanPersoon(l.orgId, l.teamId, uid);
    if (eigen) gedeeld[naam] = eigen;

    // Een voorstel dat een facilitator voor je klaarzette, staat op jouw naam
    // en gaat over jou. Dus ook dat is van jou.
    const voorstel = await haalVoorstel({ orgId: l.orgId, teamId: l.teamId, uid }).catch(() => null);
    if (voorstel) voorstellen[naam] = voorstel;
  }

  return {
    geexporteerdOp: new Date().toISOString(),
    gebruiker,
    profiel,
    kenmerken,
    handleiding,
    gedeeldMetTeams: gedeeld,
    profielvoorstellen: voorstellen,
    adviessessies,
    experimenten,
    reflecties,
  };
}

/** Verwijdert werkelijk alles: eerst het gedeelde, dan de brondata. */
export async function verwijderEigenGegevens(uid) {
  const gebruiker = await haalGebruiker(uid);
  const lidmaatschappen = (gebruiker && gebruiker.lidmaatschappen) || [];

  for (const l of lidmaatschappen) {
    await deleteDoc(gedeeldRef(l.orgId, l.teamId, uid)).catch(() => {});
    await deleteDoc(lidRef(l.orgId, l.teamId, uid)).catch(() => {});
    // Een voorstel dat iemand voor je klaarzette gaat over jou en staat op
    // jouw naam. Bleef het staan, dan bleef er profielinformatie over jou
    // achter op een plek waar een beheerder bij kan.
    await verwijderVoorstel({ orgId: l.orgId, teamId: l.teamId, uid }).catch(() => {});
    // Zelfde verhaal voor tekst die een facilitator voor je klaarzette: het
    // zijn jouw woorden en ze horen niet achter te blijven.
    await verwijderHandleidingvoorstel({ orgId: l.orgId, teamId: l.teamId, uid }).catch(() => {});
  }

  const [kenmerkenSnap, sectiesSnap, sessies, experimenten, reflecties] = await Promise.all([
    getDocs(kenmerkenCol(uid)),
    getDocs(sectiesCol(uid)),
    // Hier staat je uid in. Lieten we ze staan, dan bleef er na "alles
    // verwijderen" een spoor achter dat je zelf niet kunt vinden.
    haalEigenAdviessessies(uid).catch(() => []),
    // Wat je aan jezelf probeerde te veranderen hoort net zo goed weg te gaan.
    haalEigenExperimenten(uid).catch(() => []),
    // En hoe je op je gesprekken terugkeek.
    haalEigenReflecties(uid).catch(() => []),
  ]);

  const batch = writeBatch(db);
  kenmerkenSnap.docs.forEach((d) => batch.delete(d.ref));
  sectiesSnap.docs.forEach((d) => batch.delete(d.ref));
  sessies.forEach((s) => batch.delete(doc(db, "adviessessies", s.id)));
  experimenten.forEach((e) => batch.delete(doc(db, "experimenten", e.id)));
  reflecties.forEach((r) => batch.delete(doc(db, "reflecties", r.id)));
  batch.delete(profielRef(uid));
  batch.delete(handleidingRef(uid));
  batch.delete(gebruikerRef(uid));
  await batch.commit();
}
