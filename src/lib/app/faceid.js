// Inloggen met Face ID: de kant van de browser.
//
// Uit het gesprek met Dennis bleek dat hij de handleiding niet meer opent. De
// omgeving op het beginscherm moet dat oplossen, maar dan mag de drempel om
// binnen te komen niet een mail met een code zijn. Twee weken niet geopend en
// Safari heeft de sessie opgeruimd; wie dan een mail moet opvragen, kijkt niet.
//
// Een sleutel in de sleutelhanger van het toestel overleeft dat opruimen. Face
// ID of je vingerafdruk is alleen het slot dat hem ontgrendelt: er gaat geen
// gezichtsgegeven naar ons, en wij bewaren er geen.
//
// Hier staat alleen het gesprek met de telefoon en de twee functies. De
// controle gebeurt op de server, want een browser kan zijn eigen antwoord niet
// nakijken.

import { getFunctions, httpsCallable } from "firebase/functions";
import {
  startRegistration,
  startAuthentication,
  browserSupportsWebAuthn,
  platformAuthenticatorIsAvailable,
} from "@simplewebauthn/browser";

// Dat er op dit toestel een sleutel is gemaakt, weten we hier en niet op de
// server: de server mag niet kunnen zeggen welk toestel bij welk account hoort,
// en de knop op het inlogscherm hoeft alleen te verschijnen waar hij zin heeft.
const SLEUTEL = "tk-faceid";

/**
 * Een fout van de server in gewone taal.
 *
 * Een mislukte aanroep komt binnen met een code en soms met het woord
 * "INTERNAL" als boodschap. Dat heeft een keer letterlijk op het inlogscherm
 * gestaan, en wie dat leest weet niet of hij iets fout deed, of moet wachten,
 * of beter een mail kan aanvragen. Dus vertalen we het, en zeggen we er altijd
 * bij wat de uitweg is.
 */
export function netteFout(fout) {
  const code = String((fout && fout.code) || "").replace("functions/", "");
  if (code === "unavailable" || code === "deadline-exceeded") {
    return new Error("Er is even geen verbinding. Probeer het zo nog eens.");
  }
  if (code === "permission-denied" || code === "unauthenticated") {
    // De server heeft hier zelf een zin bij gezet die uitlegt wat er mis is.
    const eigen = fout && fout.message;
    return new Error(eigen && eigen !== "INTERNAL" ? eigen : "Inloggen met Face ID lukte niet.");
  }
  return new Error("Inloggen met Face ID lukte even niet. Vraag hieronder een inloglink aan.");
}

/** Zegt de server dat deze sleutel hier niet meer bekend is? */
export function sleutelOnbekend(fout) {
  const code = String((fout && fout.code) || "").replace("functions/", "");
  return code === "permission-denied" && /niet bekend/i.test(String((fout && fout.message) || ""));
}

function roep(naam, gegevens) {
  const functies = getFunctions(undefined, "us-central1");
  return httpsCallable(functies, naam)(gegevens || {});
}

function lees() {
  try {
    return window.localStorage.getItem(SLEUTEL) === "ja";
  } catch {
    return false;
  }
}

function schrijf(aan) {
  try {
    if (aan) window.localStorage.setItem(SLEUTEL, "ja");
    else window.localStorage.removeItem(SLEUTEL);
  } catch {
    /* privémodus: dan werkt het deze keer zonder onthouden */
  }
}

/** Staat er op dit toestel een sleutel voor deze omgeving? */
export const heeftFaceidOpDitToestel = () => lees();

/**
 * Kan dit toestel het überhaupt?
 *
 * Twee vragen: kent de browser de techniek, en zit er een slot in het toestel
 * zelf. Een laptop zonder vingerafdruklezer kent de techniek wel maar heeft
 * geen slot; dan heeft het aanbieden geen zin.
 */
export async function faceidMogelijk() {
  if (typeof window === "undefined" || !browserSupportsWebAuthn()) return false;
  try {
    return await platformAuthenticatorIsAvailable();
  } catch {
    return false;
  }
}

/**
 * Een sleutel aanmaken, vanuit een sessie die er al is.
 *
 * Geeft "gestopt" terug als iemand het scherm van de telefoon wegtikt. Dat is
 * geen fout en hoort geen rode melding te worden.
 */
export async function zetFaceidAan() {
  let begin;
  try {
    begin = await roep("beginPasskey");
  } catch (fout) {
    throw netteFout(fout);
  }
  const { uitdagingId, opties } = (begin && begin.data) || {};
  if (!uitdagingId || !opties) throw new Error("Dit lukte niet. Probeer het straks opnieuw.");

  let antwoord;
  try {
    antwoord = await startRegistration({ optionsJSON: opties });
  } catch (fout) {
    if (fout && (fout.name === "NotAllowedError" || fout.name === "AbortError")) {
      return { gestopt: true };
    }
    throw new Error("Dit toestel kon geen sleutel maken.");
  }

  try {
    await roep("bewaarPasskey", { uitdagingId, antwoord });
  } catch (fout) {
    throw netteFout(fout);
  }
  schrijf(true);
  return { gelukt: true };
}

/**
 * Inloggen met de sleutel van dit toestel.
 *
 * De telefoon weet zelf welke sleutel bij deze omgeving hoort, dus hier gaat
 * geen e-mailadres mee. Het custom token dat terugkomt wordt in AppContext
 * dezelfde sessie als bij de mailcode.
 */
export async function logInMetFaceid() {
  let begin;
  try {
    begin = await roep("beginPasskeyInlog");
  } catch (fout) {
    throw netteFout(fout);
  }
  const { uitdagingId, opties } = (begin && begin.data) || {};
  if (!uitdagingId || !opties) throw new Error("Inloggen met Face ID lukte niet.");

  let antwoord;
  try {
    antwoord = await startAuthentication({ optionsJSON: opties });
  } catch (fout) {
    if (fout && (fout.name === "NotAllowedError" || fout.name === "AbortError")) {
      return { gestopt: true };
    }
    throw new Error("Inloggen met Face ID lukte niet.");
  }

  let uitkomst;
  try {
    uitkomst = await roep("wisselPasskey", { uitdagingId, antwoord });
  } catch (fout) {
    // Alleen hier kan blijken dat de sleutel van dit toestel niet meer
    // bestaat; dat geven we door zodat de knop kan verdwijnen.
    const nette = netteFout(fout);
    nette.sleutelWeg = sleutelOnbekend(fout);
    throw nette;
  }
  const token = uitkomst && uitkomst.data && uitkomst.data.token;
  if (!token) throw new Error("Inloggen met Face ID lukte niet.");
  return { token };
}

/** De sleutels van dit account weghalen. */
export async function zetFaceidUit() {
  await roep("verwijderPasskeys");
  schrijf(false);
  return true;
}

/**
 * De knop op het inlogscherm verbergen als de sleutel er niet meer is.
 *
 * Iemand kan zijn sleutels op een ander toestel hebben weggehaald, of de
 * sleutelhanger hebben opgeschoond. Dan staat hier nog "ja" terwijl er niets
 * meer is; één mislukte poging is genoeg om dat te weten.
 */
export const vergeetFaceidOpDitToestel = () => schrijf(false);
