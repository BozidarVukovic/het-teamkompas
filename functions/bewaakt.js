// Laat nooit een kale fout naar de browser gaan.
//
// Aanleiding: op het inlogscherm stond het woord "INTERNAL". Dat is wat een
// mislukte aanroep teruggeeft als de functie iets gooit dat geen HttpsError
// is. Voor de gebruiker zegt het niets -- deed ik iets fout, moet ik wachten,
// kan ik beter een mail aanvragen? -- en voor ons ook niet, want zonder
// logregel met de naam van de stap erbij is zo'n fout niet te vinden. De
// browser krijgt per ontwerp niets te horen over wat er binnen misging, en
// dat hoort ook zo.
//
// Vandaar allebei: een logregel met de volledige stack, en naar buiten een
// zin met een uitweg erin.

const { HttpsError } = require("firebase-functions/v2/https");

async function bewaakt(naam, werk) {
  try {
    return await werk();
  } catch (fout) {
    if (fout instanceof HttpsError) throw fout;
    console.error(`${naam} mislukt`, (fout && fout.stack) || fout);
    throw new HttpsError("internal", "Dit lukte niet. Probeer het straks opnieuw.");
  }
}

module.exports = { bewaakt };
