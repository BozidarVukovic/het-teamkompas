// Drie fictieve deelnemers voor het beoordelen van de pilot.
//
// Elk voorbeeld laat een andere uitkomst van de interpretatieregels zien:
//   1. een duidelijk terugkerend type;
//   2. een terugkerend type met een aantoonbaar andere aanpak bij tijdsdruk;
//   3. een gemengd profiel waarin per situatie een andere aanpak gekozen is.
//
// Het rapport wordt niet hier opgeschreven maar door dezelfde code berekend als
// bij een echte deelnemer. De tests controleren dat elk voorbeeld de uitkomst
// geeft die erbij hoort; past iemand de regels aan, dan valt dat daar op.
//
// Namen en situaties zijn verzonnen.

export const VOORBEELDEN = [
  {
    id: "duidelijk-type",
    naam: "Sanne (fictief)",
    rol: "Teamleider klantenservice, 14 collega's",
    verwacht: { soort: "enkel", hoofdtype: "W" },
    toelichting: "Een duidelijk terugkerend leiderschapstype.",
    antwoorden: {
      S01: { eerste: "B", tweede: "B" },
      S02: { eerste: "A", tweede: "A", opbrengst: "Dat we niet over drie weken ontdekken dat de helft er niet achter stond." },
      S03: { eerste: "D", tweede: "D" },
      S04: { eerste: "B", tweede: "A" },
      S05: { eerste: "B", tweede: "B", opbrengst: "Dat beide teams zien wat een dag vertraging aan de andere kant betekent." },
      S06: { eerste: "D", tweede: "B" },
      S07: { eerste: "C", tweede: "C", opbrengst: "Dat collega's niet meer in het weekend hoeven door te werken." },
      S08: { eerste: "B", tweede: "B" },
      S09: { eerste: "A", tweede: "C" },
      S10: { eerste: "A", tweede: "A", opbrengst: "Dat de drie mensen die overwerken weer normale weken draaien." },
      S11: { eerste: "B", tweede: "B", opbrengst: "Een eerlijk beeld na acht weken in plaats van een besluit op gevoel." },
      S12: { eerste: "A", tweede: "A" },
    },
  },
  {
    id: "anders-bij-tijdsdruk",
    naam: "Ahmed (fictief)",
    rol: "Afdelingsmanager logistiek, drie teams",
    verwacht: { soort: "enkel", hoofdtype: "R", tijdsdrukNaar: "K" },
    toelichting: "Een terugkerend type met een aantoonbaar andere aanpak bij tijdsdruk.",
    antwoorden: {
      S01: { eerste: "C", tweede: "A" },
      S02: { eerste: "D", tweede: "A", opbrengst: "Dat het team de verdeling zelf draagt." },
      S03: { eerste: "C", tweede: "C" },
      S04: { eerste: "C", tweede: "C" },
      S05: {
        eerste: "C", tweede: "A",
        opbrengst: "Dat de teams elkaar niet meer nodig hebben om te weten wie wat bewaakt.",
        vervolg: "Na de vier dagen. Dan vraag ik ze samen een werkafspraak te maken.",
      },
      S06: { eerste: "B", tweede: "B" },
      S07: { eerste: "A", tweede: "C", opbrengst: "Rust in het team en een afspraak die ook echt werkt." },
      S08: { eerste: "B", tweede: "B" },
      S09: { eerste: "C", tweede: "C" },
      S10: { eerste: "D", tweede: "D", opbrengst: "Dat we zien wat werkt voordat we het vastleggen." },
      S11: { eerste: "C", tweede: "C", opbrengst: "Een overleg waar het team zelf achter staat." },
      S12: { eerste: "A", tweede: "C" },
    },
  },
  {
    id: "gemengd",
    naam: "Mila (fictief)",
    rol: "Projectleider in een zorgorganisatie",
    verwacht: { soort: "gemengd", mandaatNaar: "P" },
    toelichting: "Een gemengd profiel: per situatie een andere aanpak.",
    antwoorden: {
      S01: { eerste: "A", tweede: "A" },
      S02: { eerste: "A", tweede: "A", opbrengst: "Dat ik niet achteraf hoor wat er mis was met het voorstel." },
      S03: { eerste: "D", tweede: "A" },
      S04: { eerste: "B", tweede: "A" },
      S05: {
        eerste: "C", tweede: "A",
        opbrengst: "Dat de overdracht niet meer van mij afhangt.",
        vervolg: "Zodra de opdrachtgever gerust is, eind van de week.",
      },
      S06: { eerste: "C", tweede: "B" },
      S07: { eerste: "B", tweede: "A", opbrengst: "Duidelijkheid voor iedereen in de keten." },
      S08: { eerste: "A", tweede: "B" },
      S09: { eerste: "D", tweede: "A" },
      S10: { eerste: "C", tweede: "A", opbrengst: "Dat het team het nog maanden kan volhouden." },
      S11: { eerste: "C", tweede: "A", opbrengst: "Dat iedereen aan het woord komt." },
      S12: { eerste: "D", tweede: "D" },
    },
  },
];

export function voorbeeld(id) {
  return VOORBEELDEN.find((v) => v.id === id) || null;
}
