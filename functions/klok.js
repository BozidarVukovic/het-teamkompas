// Meten hoe lang het aanvragen van een inloglink duurt, per stap.
//
// Dennis moest twee keer merkbaar wachten op zijn inlogmail. "Merkbaar" kan
// twee heel verschillende dingen betekenen, en de oplossing verschilt per
// geval:
//
//   - de functie zelf is traag (koude start, of acht keer heen en weer naar
//     een database die op een ander continent staat), of
//   - de functie is al klaar en de mail is onderweg bij de ontvangende
//     mailserver.
//
// Zonder dat onderscheid is elke verbetering een gok. Deze klok schrijft na
// elke verzending één regel in de logs met de tijd per stap, en noteert of het
// proces net was opgestart. Samen met het bericht-id bij Resend is daarmee de
// hele keten te volgen, van de klik tot de aflevering.

// Wanneer dit proces begon. Een Cloud Function die een tijd niet is
// aangeroepen wordt afgebroken; de volgende aanroep start een nieuw proces en
// betaalt de opstart. Dat is meestal het grootste deel van het wachten, en het
// is het enige deel dat niet in de functie zelf te zien is.
const PROCES_GESTART = Date.now();
let eerderGedraaid = false;

/**
 * Een klok die stappen bijhoudt.
 *
 * `stap(naam)` sluit de vorige stap af. `regel()` geeft de logregel; roep die
 * aan als alles klaar is.
 */
function begin() {
  const start = Date.now();
  let vorige = start;
  const stappen = [];

  // Alleen de eerste aanroep van dit proces is een koude start. Daarna draait
  // alles in hetzelfde geheugen en is de opstart al betaald.
  const koud = !eerderGedraaid;
  const opstart = koud ? start - PROCES_GESTART : 0;
  eerderGedraaid = true;

  return {
    stap(naam) {
      const nu = Date.now();
      stappen.push(`${naam} ${nu - vorige}ms`);
      vorige = nu;
      return nu;
    },
    koud,
    regel(extra = "") {
      const totaal = Date.now() - start;
      const kop = koud
        ? `inloglink (koude start, ${opstart}ms opstarten vooraf)`
        : "inloglink";
      const delen = [`${kop}: ${stappen.join(", ")}`, `totaal ${totaal}ms`];
      if (extra) delen.push(extra);
      return delen.join(" -- ");
    },
  };
}

/** Alleen voor de tests: doet alsof dit een vers proces is. */
function _herstel() {
  eerderGedraaid = false;
}

module.exports = { begin, _herstel };
