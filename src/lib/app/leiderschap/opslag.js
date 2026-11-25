// Leiderschapskompas — opslag in Firestore.
//
// Twee collecties.
//
//   leiderschapspilot/{email}   wie mag meedoen, en wie coach is. Alleen de
//                               makers schrijven hier; je mag opvragen of jíj
//                               erop staat.
//   leiderschapsrondes/{id}     één doorloop van één deelnemer: antwoorden,
//                               voortgang en, na afronding, het rapport.
//
// Een ronde is strikt van de deelnemer. Ook de makers kunnen hem niet lezen.
// Alleen wie de deelnemer bewust kiest als coach -- en die als coach op de
// pilotlijst staat -- kan een afgerond rapport inzien. Dat wordt afgedwongen in
// firestore.rules, niet alleen hier.
//
// Een afgerond rapport verandert niet meer: na afronding mag alleen nog worden
// aangepast met wie het gedeeld is. Ook dat staat in de regels.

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
} from "firebase/firestore";
import { db } from "../../firebase";

const MAKERS = ["bozidar@mijnteamkompas.nl", "edmond@mijnteamkompas.nl"];
export const ROLLEN = [
  { id: "deelnemer", label: "Deelnemer" },
  { id: "coach", label: "Deelnemer en bevoegde coach" },
];

const schoonAdres = (email) => String(email || "").trim().toLowerCase();
export const isMaker = (email) => MAKERS.includes(schoonAdres(email));

const MAX_TOELICHTING = 600;

/** Alleen wat er mag staan, in de vorm die de regels verwachten. */
export function schoneAntwoorden(ruw = {}) {
  const uit = {};
  for (const [id, a] of Object.entries(ruw || {})) {
    if (!/^S\d{2}$/.test(id) || !a) continue;
    const schoon = {};
    if (/^[A-D]$/.test(a.eerste || "")) schoon.eerste = a.eerste;
    if (/^[A-D]$/.test(a.tweede || "")) schoon.tweede = a.tweede;
    const opbrengst = String(a.opbrengst || "").trim().slice(0, MAX_TOELICHTING);
    const vervolg = String(a.vervolg || "").trim().slice(0, MAX_TOELICHTING);
    if (opbrengst) schoon.opbrengst = opbrengst;
    if (vervolg) schoon.vervolg = vervolg;
    if (Object.keys(schoon).length) uit[id] = schoon;
  }
  return uit;
}

/* ---------------------------------------------------------------- toegang */

/**
 * Mag deze persoon meedoen, en is hij coach?
 *
 * Een leesfout betekent "nee": hooguit ziet iemand de pilot dan niet, en dat
 * valt op. De twee makers staan er los van, zodat een lege lijst hen niet
 * buitensluit.
 */
export async function haalToegang(email) {
  const adres = schoonAdres(email);
  if (!adres) return { deelnemer: false, coach: false, maker: false };
  if (isMaker(adres)) return { deelnemer: true, coach: true, maker: true };
  try {
    const snap = await getDoc(doc(db, "leiderschapspilot", adres));
    if (!snap.exists()) return { deelnemer: false, coach: false, maker: false };
    return { deelnemer: true, coach: snap.data().rol === "coach", maker: false };
  } catch {
    return { deelnemer: false, coach: false, maker: false };
  }
}

export async function haalPilotlijst() {
  const snap = await getDocs(collection(db, "leiderschapspilot"));
  return snap.docs
    .map((d) => ({ email: d.id, ...d.data() }))
    .sort((a, b) => a.email.localeCompare(b.email));
}

export async function zetPilotlid({ email, naam = "", rol = "deelnemer" }) {
  const adres = schoonAdres(email);
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(adres)) throw new Error("Dit is geen geldig e-mailadres.");
  await setDoc(doc(db, "leiderschapspilot", adres), {
    naam: String(naam || "").trim().slice(0, 80),
    rol: rol === "coach" ? "coach" : "deelnemer",
    toegevoegdOp: serverTimestamp(),
  });
}

export async function verwijderPilotlid(email) {
  await deleteDoc(doc(db, "leiderschapspilot", schoonAdres(email)));
}

/* ----------------------------------------------------------------- rondes */

const rondes = () => collection(db, "leiderschapsrondes");

export async function haalEigenRondes(uid) {
  const snap = await getDocs(query(rondes(), where("uid", "==", uid)));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function haalRonde(id) {
  const snap = await getDoc(doc(db, "leiderschapsrondes", id));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function startRonde({ uid, naam, versie }) {
  const ref = await addDoc(rondes(), {
    uid,
    naam: String(naam || "").trim().slice(0, 80),
    versie,
    status: "bezig",
    antwoorden: {},
    gedeeldMet: null,
    gestartOp: serverTimestamp(),
    bijgewerktOp: serverTimestamp(),
  });
  return ref.id;
}

/** Tussentijds opslaan. Alleen zolang de ronde nog niet is afgerond. */
export async function bewaarAntwoorden(id, antwoorden) {
  await updateDoc(doc(db, "leiderschapsrondes", id), {
    antwoorden: schoneAntwoorden(antwoorden),
    bijgewerktOp: serverTimestamp(),
  });
}

/** Afronden: de antwoorden en het berekende rapport gaan samen vast. */
export async function rondAf(id, antwoorden, rapport) {
  await updateDoc(doc(db, "leiderschapsrondes", id), {
    antwoorden: schoneAntwoorden(antwoorden),
    rapport,
    status: "afgerond",
    afgerondOp: serverTimestamp(),
    bijgewerktOp: serverTimestamp(),
  });
}

/**
 * Delen met een coach, of het delen intrekken (email = null).
 *
 * De regels controleren dat het adres een bevoegde coach is. Lukt dat niet,
 * dan komt hier een fout terug die het scherm in gewone taal laat zien.
 */
export async function deelMetCoach(id, email) {
  const adres = email ? schoonAdres(email) : null;
  await updateDoc(doc(db, "leiderschapsrondes", id), {
    gedeeldMet: adres,
    gedeeldOp: adres ? serverTimestamp() : null,
  });
}

export async function haalGedeeldMetMij(email) {
  const snap = await getDocs(
    query(rondes(), where("gedeeldMet", "==", schoonAdres(email)), where("status", "==", "afgerond"))
  );
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function verwijderRonde(id) {
  await deleteDoc(doc(db, "leiderschapsrondes", id));
}
