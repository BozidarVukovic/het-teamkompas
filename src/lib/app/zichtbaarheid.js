// Wie kan dit punt zien?
//
// Bij elk punt in je profiel hoort te staan wie het kan zien — niet in de
// kleine lettertjes onderaan, maar naast het punt zelf, want daar wordt de
// keuze gemaakt. "Privé" is daarbij geen tussenstand die je nog moet afmaken:
// het is een geldige keuze, en die hoort er net zo duidelijk te staan als het
// delen zelf.
//
// Losse module en geen React, zodat er een test op kan. Een label dat "Gedeeld"
// zegt terwijl er niets gedeeld is — of andersom — is een vertrouwensfout, geen
// opmaakfoutje.

/**
 * @param huidig          het opgeslagen kenmerk ({ gedeeldMet: [...] })
 * @param lidmaatschappen de teams waar je bij hoort
 */
export function zichtbaarheidVan(huidig, lidmaatschappen = []) {
  const met = (huidig && huidig.gedeeldMet) || [];
  const teams = (lidmaatschappen || []).filter((l) => met.includes(`${l.orgId}/${l.teamId}`));

  if (teams.length === 0) return { gedeeld: false, aantal: 0, label: "Privé" };
  if (teams.length === 1) {
    return { gedeeld: true, aantal: 1, label: `Gedeeld met ${teams[0].teamNaam || "je team"}` };
  }
  return { gedeeld: true, aantal: teams.length, label: `Gedeeld met ${teams.length} teams` };
}

/**
 * Welke zichtbaarheid de meeste punten delen, en welke daarvan afwijken.
 *
 * Onder elk van de twaalf punten stond dezelfde regel: "Gedeeld met <team>",
 * twaalf keer, in de kleur die ook de uitzondering zou moeten dragen. Daarmee
 * was het meest opvallende op het scherm precies wat voor elk punt gelijk was,
 * terwijl het punt dat je apart hebt gezet -- privé, of met een ander team --
 * er juist in verdween.
 *
 * Dezelfde gedachte als onderscheidendeZinnen in collegas.js: wat overal
 * hetzelfde zegt, hoort één keer te staan.
 *
 * @param punten  per punt de uitkomst van zichtbaarheidVan
 * @returns {{meeste: object|null, aantalMeeste: number, afwijkend: boolean[]}}
 *   meeste is null zolang er niets is ingevuld. afwijkend is even lang als de
 *   invoer en zegt per punt of de regel daar wél moet blijven staan.
 */
export function gedeeldeNoemer(punten = []) {
  const geteld = new Map();
  for (const p of punten) {
    if (!p || !p.label) continue;
    geteld.set(p.label, (geteld.get(p.label) || 0) + 1);
  }

  let meesteLabel = null;
  let aantalMeeste = 0;
  for (const [label, aantal] of geteld) {
    if (aantal > aantalMeeste) {
      meesteLabel = label;
      aantalMeeste = aantal;
    }
  }

  // Eén punt met deze zichtbaarheid is geen noemer maar een uitzondering: dan
  // blijft de regel gewoon bij elk punt staan.
  if (aantalMeeste < 2) {
    return { meeste: null, aantalMeeste: 0, afwijkend: punten.map(() => true) };
  }

  const meeste = punten.find((p) => p && p.label === meesteLabel) || null;
  return {
    meeste,
    aantalMeeste,
    afwijkend: punten.map((p) => !p || !p.label || p.label !== meesteLabel),
  };
}
