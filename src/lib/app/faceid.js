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
import { codeVan, netteFout as vertaal } from "./functiefouten.js";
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
 * Waarom de browser geen sleutel wilde maken of gebruiken.
 *
 * Deze stond eerst allemaal onder één zin: "Dit toestel kon geen sleutel
 * maken." Daarmee is niet te zien of iemand het zelf afbrak, of dat de sleutel
 * er al stond, of dat dit soort venster het niet toestaat -- en dat zijn drie
 * heel verschillende dingen, waarvan er maar één een fout is.
 *
 * De namen komen uit de webstandaard en zijn in elke browser hetzelfde.
 */
export function browserreden(fout) {
  const naam = (fout && fout.name) || "";

  // Afgebroken of te lang gewacht. Geen fout: iemand bedacht zich.
  if (naam === "NotAllowedError" || naam === "AbortError") return { gestopt: true };

  // Er staat al een sleutel voor dit account op dit toestel. Dat is geen
  // probleem maar het antwoord: het staat al aan. Komt voor als je de app in
  // een ander venster opent, want wat dit toestel onthoudt, onthoudt elk
  // venster apart.
  if (naam === "InvalidStateError") return { alAan: true };

  if (naam === "NotSupportedError") {
    return { fout: "Dit toestel of deze browser kan Face ID nog niet voor websites gebruiken." };
  }
  if (naam === "SecurityError") {
    return {
      fout:
        "In dit venster kan het niet. Open mijnteamkompas.nl in Safari of Chrome, of vanaf je beginscherm, en probeer het daar.",
    };
  }
  if (naam === "ConstraintError") {
    return { fout: "Je toestel vraagt eerst om een schermvergrendeling met Face ID, Touch ID of een code." };
  }
  return { fout: "Dit lukte niet. Je kunt gewoon met een code uit je mail inloggen." };
}

/** De uitweg hier is altijd dezelfde: vraag een inloglink aan. */
export const netteFout = (fout) => vertaal(fout, "Vraag hieronder een inloglink aan.");

/** Zegt de server dat deze sleutel hier niet meer bekend is? */
export function sleutelOnbekend(fout) {
  const code = codeVan(fout);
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
    const reden = browserreden(fout);
    if (reden.gestopt) return { gestopt: true };
    // De sleutel stond er al. Dan hoeft er niets gemaakt te worden; dit
    // toestel wist het alleen nog niet in dit venster.
    if (reden.alAan) {
      schrijf(true);
      return { alAan: true };
    }
    throw new Error(reden.fout);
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
    const reden = browserreden(fout);
    if (reden.gestopt || reden.alAan) return { gestopt: true };
    throw new Error(reden.fout);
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
