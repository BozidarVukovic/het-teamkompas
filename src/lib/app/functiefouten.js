// Een fout van een functie in gewone taal.
//
// Een mislukte aanroep komt binnen met een code en soms met het woord
// "INTERNAL" als boodschap. Dat heeft letterlijk op het inlogscherm gestaan,
// en wie dat leest weet niet of hij iets fout deed, of moet wachten, of beter
// iets anders kan proberen. Er hoort altijd een zin te staan, en er hoort een
// uitweg in te staan.
//
// Staat los van Face ID en van de inlogcode, want beide hebben hetzelfde
// nodig en een tweede kopie gaat vanzelf uit de pas lopen.

/** De code zonder het "functions/" ervoor. */
export function codeVan(fout) {
  return String((fout && fout.code) || "").replace("functions/", "");
}

/**
 * Vertaalt een fout naar een zin.
 *
 * `uitweg` is wat de gebruiker in plaats hiervan kan doen; die komt achter de
 * algemene melding te staan. Een zin die de server zelf meestuurt is
 * specifieker dan wat wij eromheen kunnen bedenken en blijft staan -- behalve
 * als het die kale code is.
 */
export function netteFout(fout, uitweg = "") {
  const code = codeVan(fout);
  const staart = uitweg ? ` ${uitweg}` : "";

  if (code === "unavailable" || code === "deadline-exceeded") {
    return new Error("Er is even geen verbinding. Probeer het zo nog eens.");
  }
  if (code === "resource-exhausted" || code === "permission-denied"
      || code === "unauthenticated" || code === "invalid-argument") {
    const eigen = fout && fout.message;
    if (eigen && !/^[A-Z_]+$/.test(eigen)) return new Error(eigen);
  }
  if (code === "resource-exhausted") {
    // Geen eigen zin meegekregen: dan is het vrijwel zeker de rem op het
    // eigen adres, en dat heeft deze persoon zelf gedaan.
    return new Error("Je hebt het net al een paar keer geprobeerd. Wacht even en probeer het opnieuw.");
  }
  return new Error(`Dit lukte even niet. Probeer het straks opnieuw.${staart}`);
}
