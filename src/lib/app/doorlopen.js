// Je profiel of je handleiding in één keer doorlopen.
//
// Beide stonden als lijst op het scherm: twaalf punten, elf stukjes, allemaal
// tegelijk zichtbaar en allemaal in te klappen. Dat is goed om in te
// bladeren, maar slecht om af te maken. Je ziet hoeveel er nog is, je moet
// zelf kiezen waar je begint, en bij elke rij is er iets te beslissen voordat
// je iets hebt ingevuld. Wie het druk heeft -- en dat is iedereen voor wie we
// dit bouwen -- legt dat weg.
//
// Doorlopen is hetzelfde werk in de andere vorm: één ding per scherm, een
// balk die zegt hoeveel er nog komt, en aan het eind de mededeling dat je
// klaar bent. Dezelfde vorm als de pulsmeting, die het team al kent.
//
// Hier staat alleen welke stappen er zijn en waar je bent. Het scherm staat in
// Doorlopen.jsx; wat een punt of stukje betekent staat in kenmerken.js en
// handleiding.js.

import { KENMERKEN } from "../../data/app/kenmerken.js";
import { SECTIES } from "../../data/app/handleiding.js";

/** De twee dingen die je kunt doorlopen. */
export const SOORTEN = ["profiel", "handleiding"];

export function isSoort(waarde) {
  return SOORTEN.includes(waarde);
}

/**
 * Welke punten van je profiel nog een antwoord missen.
 *
 * Een punt waar je "geen van deze drie" bij koos telt als beantwoord: je hebt
 * ernaar gekeken en er iets over gezegd. Het opnieuw voorleggen zou je
 * dwingen dezelfde keuze nog eens te maken.
 */
export function openProfielpunten(kenmerken = []) {
  const per = {};
  (kenmerken || []).forEach((k) => { if (k && k.kenmerkId) per[k.kenmerkId] = k; });
  return KENMERKEN.filter((kenmerk) => {
    const eigen = per[kenmerk.id];
    return !(eigen && (eigen.waarde || eigen.bevestigd === "nee"));
  });
}

/** Welke stukjes van je handleiding nog leeg zijn. */
export function openSecties(handleiding = {}) {
  return SECTIES.filter((sectie) => {
    const bewaard = (handleiding || {})[sectie.id];
    return !(bewaard && String(bewaard.tekst || "").trim());
  });
}

/**
 * De stappen van een doorloop.
 *
 * Alleen wat nog open staat. Wie al tien van de twaalf punten heeft, hoort
 * er twee te zien en niet twaalf -- de module is om aan te vullen, en het
 * volledige overzicht staat op het scherm waar je vandaan komt.
 *
 * De volgorde is die van de lijst zelf en niet van "makkelijkste eerst". Die
 * volgorde is doordacht en springen zou de samenhang breken: de punten over
 * communicatie staan bij elkaar, en de stukjes van de handleiding bouwen op
 * elkaar voort.
 */
export function stappenVoor({ soort, kenmerken = [], handleiding = {} } = {}) {
  if (soort === "profiel") {
    return openProfielpunten(kenmerken).map((kenmerk) => ({
      id: kenmerk.id,
      soort: "profiel",
      kenmerk,
    }));
  }
  if (soort === "handleiding") {
    return openSecties(handleiding).map((sectie) => ({
      id: sectie.id,
      soort: "handleiding",
      sectie,
    }));
  }
  return [];
}

/**
 * Hoe ver je bent, in woorden die kloppen.
 *
 * `van` is wat je bij binnenkomst te doen had en niet wat er nú nog open
 * staat: dat laatste loopt terug terwijl je bezig bent, en dan staat er bij
 * de laatste stap "1 van 1" terwijl je er zeven hebt gedaan.
 */
export function standVan({ nu, van }) {
  const totaal = Math.max(0, van || 0);
  const stap = Math.min(Math.max(0, nu || 0), totaal);
  return {
    nummer: stap + 1,
    van: totaal,
    percentage: totaal === 0 ? 100 : Math.round((stap / totaal) * 100),
    klaar: stap >= totaal,
  };
}

/** Wat er boven de module staat. */
export function kopVan(soort, aantal) {
  if (soort === "handleiding") {
    return {
      titel: "Je handleiding aanvullen",
      onder: aantal === 1 ? "Nog één stukje" : `${aantal} stukjes · ongeveer ${Math.max(1, Math.round(aantal * 0.75))} minuten`,
    };
  }
  return {
    titel: "Je profiel aanvullen",
    onder: aantal === 1 ? "Nog één punt" : `${aantal} punten · ongeveer ${Math.max(1, Math.round(aantal * 0.25))} minuten`,
  };
}
