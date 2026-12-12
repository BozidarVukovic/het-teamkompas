// Vragen of er een profiel klaarstaat op jouw naam.
//
// Een begeleider kan het e-mailadres bij een toegevoegd profiel vastleggen,
// weken voordat die collega een account heeft. Zodra hij inlogt, hoort zijn
// profiel er te staan -- niet een leeg formulier met twaalf vragen.
//
// Het vergelijken gebeurt op de server en niet hier: die adressen staan in een
// collectie die alleen beheerders mogen lezen, want ze zijn niet door de
// collega zelf gedeeld. Zie functions/profielclaim.js.
//
// Mislukt dit, dan is er niets aan de hand. Het is een meevaller en geen
// functie: zonder deze aanroep ziet iemand gewoon het gewone formulier, en
// een foutmelding bij het inloggen is erger dan een gemiste snelkoppeling.

import { getFunctions, httpsCallable } from "firebase/functions";

/**
 * @param {Array<{orgId: string, teamId: string}>} lidmaatschappen
 * @returns {Promise<number>} hoeveel profielen er zijn klaargezet
 */
export async function claimProfiel(lidmaatschappen = []) {
  const teams = (lidmaatschappen || [])
    .filter((l) => l && l.orgId && l.teamId)
    .map((l) => ({ orgId: l.orgId, teamId: l.teamId }));
  if (teams.length === 0) return 0;

  const functies = getFunctions(undefined, "us-central1");
  const uitkomst = await httpsCallable(functies, "claimProfiel")({ teams });
  return (uitkomst && uitkomst.data && uitkomst.data.gevonden) || 0;
}
