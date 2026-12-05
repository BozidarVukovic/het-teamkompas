// Hoe mensen hun vraag werkelijk stellen.
//
// De situatielijst in situaties.js is geschreven om te kiezen: "Ik wil
// feedback geven". Zo zegt niemand het als hij het zelf opschrijft. Dan is het
// "ik wil iets zeggen over hoe hij het aanpakte" of "ik moet steeds achter
// afspraken aan". Dit bestand legt die twee werelden naast elkaar.
//
// Per situatie:
//   vraagt   hele zinnen zoals ze getypt worden. Mag ruim zijn; een hele zin
//            die terugkomt weegt het zwaarst en kost verder niets.
//   woorden  losse trefwoorden en synoniemen, voor wie het anders formuleert.
//
// Twee dingen die hier met opzet NIET gebeuren.
//
// Er wordt niet geraden. Komt een vraag niet duidelijk boven de rest uit, dan
// hoort de gebruiker te kiezen uit een paar herkenbare situaties -- "ik moet
// steeds achter afspraken aan" kan onduidelijk eigenaarschap zijn of
// botsende prioriteiten, en dat vraagt een andere aanpak. De woorden hieronder
// zijn daarom bewust over meerdere situaties verdeeld waar dat in het echt ook
// zo ligt.
//
// En er wordt niets afgeleid over de ander. Wat hier staat gaat over de vraag
// van de gebruiker, nooit over wat een collega bedoelt of is.

export const VRAAGVARIANTEN = {
  /* ------------------------------------------------------------ bespreken */
  "bespreekbaar-maken": {
    vraagt: [
      "ik wil iets bespreekbaar maken",
      "er speelt iets dat niet op tafel ligt",
      "hoe begin ik erover",
      "ik durf het niet aan te kaarten",
      "ik wil iets ter sprake brengen",
    ],
    woorden: ["bespreekbaar", "aankaarten", "aansnijden", "onbesproken", "ter sprake", "beginnen over", "onderwerp aansnijden"],
  },
  "iets-moeilijks": {
    vraagt: [
      "ik moet een lastig gesprek voeren",
      "hoe bereid ik een moeilijk gesprek voor",
      "ik zie op tegen dit gesprek",
      "ik moet slecht nieuws brengen",
    ],
    woorden: ["lastig gesprek", "moeilijk gesprek", "spannend gesprek", "opzien tegen", "slecht nieuws", "zwaar gesprek", "eng"],
  },
  "feedback-geven": {
    vraagt: [
      "hoe geef ik feedback",
      "hoe kan ik feedback geven aan een collega",
      "ik wil iemand aanspreken op zijn gedrag",
      "ik wil zeggen wat me opvalt",
      "ik wil kritiek geven zonder dat het verkeerd valt",
    ],
    woorden: ["feedback geven", "aanspreken", "kritiek", "terugkoppeling geven", "opvalt", "aanmerking", "corrigeren"],
  },
  "feedback-ontvangen": {
    vraagt: [
      "ik wil feedback vragen over mezelf",
      "hoe kom ik erachter wat ze van mijn werk vinden",
      "ik wil weten hoe hij de samenwerking ervaart",
    ],
    woorden: ["feedback vragen", "feedback ontvangen", "van mij vinden", "hoe ervaart", "over mezelf horen", "spiegel"],
  },
  "iets-nodig": {
    vraagt: [
      // "ik moet steeds achter afspraken aan" staat hier met opzet niet als
      // hele zin: die kan net zo goed over herhaling of over weerstand gaan,
      // en dan hoort de gebruiker te kiezen in plaats van wij.
      "ik wacht op iets en het komt niet",
      "ik krijg geen antwoord op mijn vraag",
      "ik heb een besluit van iemand nodig",
      "hij levert niet op tijd aan",
      "ik wil hulp vragen",
    ],
    woorden: ["wachten", "wacht", "achteraan", "achter iemand aan", "afspraken", "nakomen", "toezeggingen", "komt niet na", "levert", "aanleveren", "deadline", "toezegging", "rappelleren", "herinneren", "hulp vragen", "niet gereageerd"],
  },

  /* ------------------------------------------------------------- spanning */
  irritatie: {
    vraagt: [
      "ik erger me aan een collega",
      "het irriteert me al een tijd",
      "er zit iets tussen ons",
      "ik word er gek van",
    ],
    woorden: ["irritatie", "ergernis", "irriteert", "ergert", "frustratie", "frustreert", "stoort", "zit me dwars"],
  },
  "elkaar-niet-begrijpen": {
    vraagt: [
      "we praten langs elkaar heen",
      "we begrijpen elkaar niet goed",
      "mijn boodschap komt niet over",
      "er ontstaan steeds misverstanden",
    ],
    woorden: ["langs elkaar", "misverstand", "onbegrip", "komt niet over", "begrijpt me niet", "spraakverwarring", "andere taal"],
  },
  "verschil-van-mening": {
    vraagt: [
      "we zijn het niet eens over de aanpak",
      "we denken er heel anders over",
      "we hebben steeds discussie over de inhoud",
    ],
    woorden: ["oneens", "mening", "meningsverschil", "discussie", "standpunt", "anders over denken", "botsen"],
  },
  weerstand: {
    vraagt: [
      "ik merk weerstand bij mijn collega",
      "hij wil er niet in mee",
      "mijn collega werkt tegen",
      "er gebeurt niets met wat we afspreken",
    ],
    woorden: ["weerstand", "tegenwerken", "niet mee", "afhoudend", "tegenstribbelen", "blokkeert", "houdt af", "gaat er niet in mee"],
  },
  "grens-aangeven": {
    vraagt: [
      "ik wil een grens aangeven",
      "het wordt me te veel",
      "ik wil leren nee zeggen",
      "ik word steeds overvraagd",
    ],
    woorden: ["grens", "grenzen", "nee zeggen", "te veel", "overvraagd", "overbelast", "mijn bord"],
  },
  "conflict-voorkomen": {
    vraagt: [
      "ik wil voorkomen dat dit uit de hand loopt",
      "het gaat de verkeerde kant op",
      "ik wil ruzie voorkomen",
    ],
    woorden: ["conflict", "ruzie", "escaleren", "escalatie", "uit de hand", "verkeerde kant", "oplopen"],
  },

  /* -------------------------------------------------------------- vooruit */
  "besluit-nemen": {
    vraagt: [
      "we lopen steeds vast als we samen een besluit moeten nemen",
      "we komen niet tot een besluit",
      "we moeten samen een knoop doorhakken",
      "de beslissing blijft hangen",
    ],
    woorden: ["besluit", "beslissing", "beslissen", "knoop", "keuze maken", "besluiteloos", "vastlopen", "uitstellen"],
  },
  overtuigen: {
    vraagt: [
      "hoe krijg ik hem mee in mijn voorstel",
      "hoe overtuig ik mijn collega",
      "ik wil draagvlak voor mijn plan",
    ],
    woorden: ["overtuigen", "meekrijgen", "draagvlak", "voorstel", "plan verkopen", "enthousiast maken", "mee krijgen"],
  },
  herhaling: {
    vraagt: [
      "we blijven over hetzelfde praten",
      "elke keer dezelfde discussie",
      "het komt telkens terug en er verandert niets",
      "we spreken iets af en er gebeurt niets mee",
    ],
    woorden: ["telkens", "steeds weer", "herhaling", "iedere keer", "blijft terugkomen", "verandert niets", "rondjes", "cirkeltje"],
  },
  benaderen: {
    vraagt: [
      "hoe kan ik deze persoon het beste benaderen",
      "hoe betrek ik mijn collega beter",
      "wat werkt bij hem en wat niet",
      "mijn collega zegt weinig in het overleg",
    ],
    woorden: ["benaderen", "betrekken", "bereiken", "wat werkt bij", "aanvliegen", "stil in overleg", "zegt weinig"],
  },
  aanvullen: {
    vraagt: [
      "hoe kunnen we elkaar beter aanvullen",
      "hoe benutten we onze verschillen",
      "het gaat goed en ik wil er meer uit halen",
    ],
    woorden: ["aanvullen", "versterken", "benutten", "samenspel", "verschillen benutten", "complementair"],
  },
};

/* ------------------------------------------------------------- onveiligheid */

// Signalen waarbij een samenwerkingsadvies niet het goede antwoord is.
//
// Dit is geen beoordeling van wat er aan de hand is en het stelt niets vast.
// Het zegt alleen: hier hoort een mens bij, geen advieskaart. Liever een keer
// te vaak aangeboden dan een keer te weinig -- de route is een aanbod, geen
// onderbreking, en de gewone adviesroute blijft ernaast gewoon bereikbaar.
//
// Losse woorden staan er bewust niet in waar ze alledaags zijn: "spanning" en
// "conflict" horen bij gewone samenwerking. Wat hier staat is specifieker.
export const ONVEILIG = [
  "pesten", "gepest", "pest mij", "pest me", "treiteren", "getreiterd",
  "intimidatie", "intimideert", "geintimideerd", "bedreigd", "bedreiging", "bedreigt me",
  "uitgescholden", "scheldt", "schelden", "vernederd", "vernedert", "kleineert", "kleineren",
  "buitengesloten", "buitensluiten", "genegeerd door iedereen",
  "discriminatie", "discrimineert", "racisme", "racistisch",
  "seksuele intimidatie", "ongewenst gedrag", "grensoverschrijdend", "grensoverschrijdende",
  "machtsmisbruik", "misbruik van zijn positie",
  "bang voor hem", "bang voor haar", "bang op mijn werk", "onveilig", "niet veilig",
  "schreeuwt tegen mij", "schreeuwt tegen me", "agressief tegen mij",
];
