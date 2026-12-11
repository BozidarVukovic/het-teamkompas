// De vooraf geschreven adviesteksten.
//
// Twee soorten blokken:
//
// - `BEHOEFTEN` beschrijven wat één persoon nodig heeft. Bruikbaar zodra die
//   persoon het kenmerk heeft gedeeld, ook als jij het jouwe niet kent.
// - `CONTRASTEN` beschrijven wat er tussen twee mensen kan wringen. Die komen
//   pas in beeld wanneer van allebei iets bekend is.
//
// Alle teksten zijn voorzichtig geformuleerd. Ze beschrijven gedrag en
// voorkeuren, nooit persoonlijkheid, en ze eindigen nooit met een oordeel.

/** Wat iemand met deze voorkeur doorgaans nodig heeft. */
export const BEHOEFTEN = {
  tempo: {
    bedachtzaam: {
      duiding: "Je collega heeft aangegeven bij belangrijke besluiten eerst tijd te willen om na te denken.",
      duidingAfgeleid: "Het toegevoegde profiel suggereert dat je collega bij belangrijke besluiten eerst tijd wil om na te denken.",
      suggestie: "Deel het onderwerp kort vooraf en vraag niet meteen om een definitief antwoord.",
      voorbeeldzin: "Ik wil hier graag met je over nadenken. Zullen we het morgen bespreken, dan heb je even tijd om erover na te denken?",
    },
    snel: {
      duiding: "Je collega werkt graag vlot naar een besluit toe.",
      suggestie: "Kom met een voorstel in plaats van een open vraag, en zeg erbij wat je van hem of haar nodig hebt.",
      voorbeeldzin: "Mijn voorstel is dit. Kun jij zeggen of je daarin meegaat, of wat er dan nog moet gebeuren?",
    },
    gemiddeld: {
      duiding: "Je collega heeft aangegeven dat het per onderwerp verschilt hoe snel een besluit kan vallen.",
      duidingAfgeleid: "Het toegevoegde profiel suggereert dat het per onderwerp verschilt hoe snel een besluit kan vallen.",
      suggestie: "Vraag aan het begin of dit een onderwerp is om nu te beslissen of om even te laten bezinken.",
      voorbeeldzin: "Is dit iets waar we nu uit kunnen komen, of wil je er even over nadenken?",
    },
  },
  context: {
    veel: {
      duiding: "Je collega heeft aangegeven eerst het grotere geheel te willen begrijpen.",
      duidingAfgeleid: "Het toegevoegde profiel suggereert dat je collega eerst het grotere geheel wil begrijpen.",
      suggestie: "Begin bij het waarom en de samenhang, en ga daarna pas naar wat je concreet vraagt.",
      voorbeeldzin: "Ik schets eerst even waar dit vandaan komt, dan snap je beter waarom ik het vraag.",
    },
    detail: {
      duiding: "Je collega begint het liefst bij het concrete geval en ziet de samenhang onderweg.",
      suggestie: "Maak meteen duidelijk wat er praktisch verandert, en houd de achtergrond kort.",
      voorbeeldzin: "Concreet betekent dit voor jouw werk het volgende. Als je meer achtergrond wilt, vertel ik dat er graag bij.",
    },
    kort: {
      duiding: "Je collega heeft aangegeven aan een korte aanleiding meestal genoeg te hebben.",
      duidingAfgeleid: "Het toegevoegde profiel suggereert dat je collega aan een korte aanleiding meestal genoeg heeft.",
      suggestie: "Houd de inleiding kort en kom snel bij je vraag.",
      voorbeeldzin: "In het kort: dit speelt er, en dit wil ik je vragen.",
    },
  },
  structuur: {
    structuur: {
      duiding: "Je collega werkt het prettigst met duidelijke afspraken.",
      suggestie: "Sluit af met wie wat doet en wanneer, ook als het gesprek informeel was.",
      voorbeeldzin: "Zullen we even vastleggen wie wat oppakt, zodat we er allebei van uit kunnen gaan?",
    },
    ruimte: {
      duiding: "Je collega bepaalt graag onderweg hoe iets het beste kan.",
      suggestie: "Spreek het doel af en laat de invulling open, in plaats van de aanpak voor te schrijven.",
      voorbeeldzin: "Dit is wat er moet gebeuren. Hoe je het aanpakt, laat ik aan jou.",
    },
    gemengd: {
      duiding: "Je collega werkt graag binnen duidelijke kaders, met ruimte in de uitvoering.",
      suggestie: "Leg vast wat er moet gebeuren en wanneer het klaar is, en laat het hoe open.",
      voorbeeldzin: "Dit is wat er moet liggen en wanneer. Hoe je het aanpakt, bepaal jij.",
    },
  },
  denken: {
    alleen: {
      duiding: "Je collega denkt eerst voor zichzelf na en komt daarna met een reactie.",
      suggestie: "Stel je vraag en laat een stilte vallen, of geef hem of haar bedenktijd tot een volgend moment.",
      voorbeeldzin: "Denk er gerust even over. Ik hoor het graag als je zover bent.",
    },
    wisselend: {
      duiding: "Je collega heeft aangegeven dat het per onderwerp verschilt of hardop denken helpt of juist niet.",
      duidingAfgeleid: "Het toegevoegde profiel suggereert dat het per onderwerp verschilt of hardop denken helpt of juist niet.",
      suggestie: "Vraag welke van de twee dit is voordat je begint, in plaats van het te raden.",
      voorbeeldzin: "Zullen we dit samen doordenken, of wil je er liever eerst zelf naar kijken?",
    },
    hardop: {
      duiding: "Je collega denkt het beste hardop, in gesprek.",
      suggestie: "Ga het gesprek in zonder afgerond voorstel; laat ruimte om samen te denken.",
      voorbeeldzin: "Ik heb het nog niet helemaal scherp. Zullen we er samen even doorheen lopen?",
    },
  },
  contact: {
    relatie: {
      duiding: "Voor je collega hoort even bijpraten bij goed samenwerken.",
      suggestie: "Begin niet meteen bij het onderwerp; neem een minuut voor hoe het gaat.",
      voorbeeldzin: "Voordat we de inhoud in duiken: hoe gaat het eigenlijk met je?",
    },
    beide: {
      duiding: "Je collega begint graag met iets persoonlijks en gaat daarna naar de inhoud.",
      suggestie: "Neem één vraag over hoe het gaat, wacht het antwoord af, en stap dan over.",
      voorbeeldzin: "Hoe gaat het met je? En dan wil ik het daarna even hebben over dat overleg.",
    },
    taak: {
      duiding: "Je collega begint een overleg het liefst meteen bij de inhoud.",
      suggestie: "Kom snel ter zake. Dat is geen afstandelijkheid, dat is hoe het prettig werkt.",
      voorbeeldzin: "Ik val meteen met de deur in huis: dit wil ik met je bespreken.",
    },
  },
  feedback: {
    direct: {
      duiding: "Je collega hoort feedback het liefst direct en zonder omhaal.",
      suggestie: "Zeg waar het over gaat in de eerste zin. Omtrekkende bewegingen maken het onrustiger, niet zachter.",
      voorbeeldzin: "Ik wil iets met je bespreken over het overleg van dinsdag.",
    },
    voorbeeld: {
      duiding: "Bij je collega landt feedback het best met een concreet voorbeeld erbij.",
      suggestie: "Kies één situatie en beschrijf wat je zag, niet wat je ervan vond.",
      voorbeeldzin: "Dinsdag in het overleg gebeurde er iets waar ik het met je over wil hebben.",
    },
    rustig: {
      duiding: "Je collega hoort feedback het liefst rustig en onder vier ogen.",
      suggestie: "Kies een moment zonder anderen erbij en zonder tijdsdruk.",
      voorbeeldzin: "Heb je straks een half uur? Ik wil iets met je bespreken, niets ernstigs.",
    },
  },
  spanning: {
    stiller: {
      duiding: "Je collega heeft aangegeven stiller te worden wanneer de spanning oploopt.",
      duidingAfgeleid: "Het toegevoegde profiel suggereert dat je collega stiller wordt wanneer de spanning oploopt.",
      suggestie: "Vat samen wat je hebt gehoord en vraag expliciet wat hij of zij denkt. Stilte is hier geen instemming.",
      voorbeeldzin: "Ik merk dat je stil bent geworden. Wat gaat er door je heen?",
    },
    sneller: {
      duiding: "Je collega heeft aangegeven directer te worden wanneer de spanning oploopt.",
      duidingAfgeleid: "Het toegevoegde profiel suggereert dat je collega directer wordt wanneer de spanning oploopt.",
      suggestie: "Lees dat niet als boosheid. Vertraag zelf en benoem wat je ziet gebeuren.",
      voorbeeldzin: "Ik merk dat het gesprek versnelt. Zullen we even een stap terug doen?",
    },
    terugtrekken: {
      duiding: "Je collega heeft aangegeven bij spanning even ruimte nodig te hebben.",
      duidingAfgeleid: "Het toegevoegde profiel suggereert dat je collega bij spanning even ruimte nodig heeft.",
      suggestie: "Bied een pauze aan in plaats van door te praten, en maak meteen een afspraak wanneer je verdergaat.",
      voorbeeldzin: "Zullen we hier even mee stoppen en er morgen op terugkomen?",
    },
    uitleg: {
      duiding: "Je collega heeft aangegeven bij spanning meer te gaan uitleggen dan nodig is.",
      duidingAfgeleid: "Het toegevoegde profiel suggereert dat je collega bij spanning meer gaat uitleggen dan nodig is.",
      suggestie: "Laat merken dat je het begrepen hebt; dan hoeft de uitleg niet door te gaan.",
      voorbeeldzin: "Ik denk dat ik snap wat je bedoelt. Klopt het dat het je vooral hierom gaat?",
    },
  },
  besluitvorming: {
    meepraten: {
      duiding: "Je collega staat achter een besluit wanneer hij of zij erover heeft kunnen meepraten.",
      suggestie: "Betrek hem of haar voordat het besluit vastligt, ook kort.",
      voorbeeldzin: "Voordat ik hierover besluit: hoe kijk jij ernaar?",
    },
    waarom: {
      duiding: "Je collega kan goed verder met een besluit als duidelijk is waarom het genomen is.",
      suggestie: "Leg de afweging uit, ook wanneer het besluit al vaststaat.",
      voorbeeldzin: "Het besluit is genomen. Ik vertel je graag welke afweging eronder zit.",
    },
    knoop: {
      duiding: "Je collega heeft liever een besluit dan een lang gesprek over alle opties.",
      suggestie: "Beperk het aantal opties tot twee en vraag om een keuze.",
      voorbeeldzin: "Er zijn twee routes. Welke heeft jouw voorkeur?",
    },
  },
  energieverlies: {
    onduidelijk: {
      duiding: "Onduidelijkheid kost je collega veel energie.",
      suggestie: "Zeg erbij wat je van hem of haar verwacht en wanneer, ook als dat vanzelfsprekend lijkt.",
      voorbeeldzin: "Wat ik van je nodig heb is dit, en het liefst voor vrijdag.",
    },
    onderbreking: {
      duiding: "Steeds onderbroken worden kost je collega veel energie.",
      suggestie: "Bundel je vragen en plan een moment in plaats van tussendoor binnen te lopen.",
      voorbeeldzin: "Ik heb een paar dingen. Zullen we daar één moment voor pakken?",
    },
    langoverleg: {
      duiding: "Lange overleggen zonder besluit kosten je collega veel energie.",
      suggestie: "Zeg vooraf wat er aan het einde van het gesprek besloten moet zijn.",
      voorbeeldzin: "Ik wil dat we hier uitkomen op één keuze. Dat is wat mij betreft het doel van dit gesprek.",
    },
    conflict: {
      duiding: "Onuitgesproken spanning kost je collega veel energie.",
      suggestie: "Benoem wat je merkt, ook als je het nog niet precies kunt duiden.",
      voorbeeldzin: "Ik heb het gevoel dat er iets tussen zit. Klopt dat, of zie ik het verkeerd?",
    },
  },
  misverstand: {
    kortaf: {
      duiding: "Je collega heeft aangegeven soms kortaf over te komen terwijl hij of zij met de inhoud bezig is.",
      duidingAfgeleid: "Het toegevoegde profiel suggereert dat je collega soms kortaf overkomt terwijl hij of zij met de inhoud bezig is.",
      suggestie: "Vat het niet persoonlijk op en vraag door wanneer je twijfelt.",
      voorbeeldzin: "Ik merk dat je kort reageert. Zit er iets, of ben je gewoon in de inhoud?",
    },
    twijfel: {
      duiding: "Je collega heeft aangegeven dat veel vragen stellen bij hem of haar geen twijfel aan jou betekent.",
      duidingAfgeleid: "Het toegevoegde profiel suggereert dat je collega veel vragen stelt. Dat hoeft geen twijfel aan jou te betekenen.",
      suggestie: "Lees de vragen als betrokkenheid en geef ruimte om ze te stellen.",
      voorbeeldzin: "Vraag gerust door, ik leg het graag uit.",
    },
    stilte: {
      duiding: "Je collega heeft aangegeven dat stilte bij hem of haar nadenken betekent, geen desinteresse.",
      duidingAfgeleid: "Het toegevoegde profiel suggereert dat je collega stil wordt om na te denken. Dat hoeft geen desinteresse te zijn.",
      suggestie: "Vul de stilte niet in. Vraag na een moment wat er speelt.",
      voorbeeldzin: "Ik laat het even stil. Zeg het maar wanneer je zover bent.",
    },
    enthousiasme: {
      duiding: "Je collega heeft aangegeven dat enthousiasme bij hem of haar niet altijd een toezegging is.",
      duidingAfgeleid: "Het toegevoegde profiel suggereert dat je collega enthousiast reageert. Dat is niet altijd een toezegging.",
      suggestie: "Vraag expliciet of iets is afgesproken voordat je ervan uitgaat.",
      voorbeeldzin: "Even scherp: doe jij dit, of denken we er nog over na?",
    },
  },
  aanspreken: {
    tempo: { duiding: "Je collega vindt het prima om aangesproken te worden als hij of zij te snel gaat.", suggestie: "Zeg het gerust op het moment zelf.", voorbeeldzin: "Je gaat mij nu te snel. Kunnen we een stap terug?" },
    detail: { duiding: "Je collega vindt het prima om aangesproken te worden op te lang in de details blijven.", suggestie: "Benoem het en stel voor om uit te zoomen.", voorbeeldzin: "Ik verlies het overzicht. Kunnen we even naar de hoofdlijn?" },
    stil: { duiding: "Je collega vindt het prima om aangesproken te worden wanneer hij of zij stil blijft.", suggestie: "Nodig hem of haar rechtstreeks uit.", voorbeeldzin: "Ik hoor jou nog niet. Hoe kijk jij hiernaar?" },
    toezegging: { duiding: "Je collega vindt het prima om aangesproken te worden op een toezegging die niet is nagekomen.", suggestie: "Verwijs naar de afspraak, niet naar de persoon.", voorbeeldzin: "We hadden afgesproken dat dit vrijdag klaar zou zijn. Wat is er nodig?" },
  },
  energie: {
    samen: { duiding: "Je collega krijgt energie van dingen samen aanpakken.", suggestie: "Doe het samen in plaats van te verdelen, als dat kan.", voorbeeldzin: "Zullen we hier samen een uur voor gaan zitten?" },
    afronden: { duiding: "Je collega krijgt energie van iets echt afronden.", suggestie: "Werk naar een duidelijk eindpunt toe en benoem dat ook.", voorbeeldzin: "Als dit klaar is, is het ook echt af. Dat lijkt mij een mooi moment." },
    nieuw: { duiding: "Je collega krijgt energie van nieuwe ideeën en mogelijkheden.", suggestie: "Laat ruimte om te verkennen voordat je naar de uitvoering gaat.", voorbeeldzin: "Voordat we kiezen: welke mogelijkheden zie jij nog?" },
    verdieping: { duiding: "Je collega krijgt energie van ergens rustig goed in duiken.", suggestie: "Geef aaneengesloten tijd in plaats van losse momenten.", voorbeeldzin: "Neem er gerust een dagdeel voor, dan hoef je niet te haasten." },
  },
};

/**
 * Waar het tussen twee voorkeuren kan wringen.
 *
 * De sleutel is `kenmerk` → `jouwWaarde` → `waardeVanDeAnder`. Alleen
 * combinaties die er werkelijk toe doen staan hier; gelijke voorkeuren krijgen
 * een eigen blok wanneer ook dat een valkuil heeft.
 */
export const CONTRASTEN = {
  tempo: {
    snel: {
      bedachtzaam: {
        duiding: "Jij werkt graag vlot naar een besluit toe; je collega wil eerst tijd om na te denken. Dat verschil zorgt er vaak voor dat de een aandringt en de ander afhaakt.",
        suggestie: "Deel het onderwerp vooraf en vraag in het gesprek niet om een definitief antwoord.",
        voorbeeldzin: "Ik wil dit graag met je bespreken. Je hoeft er nu niet uit te zijn.",
      },
    },
    bedachtzaam: {
      snel: {
        duiding: "Jij wilt eerst nadenken; je collega werkt graag vlot naar een besluit. Zonder afspraak daarover voelt het voor de een gejaagd en voor de ander traag.",
        suggestie: "Zeg wanneer je erop terugkomt, dan hoeft de ander niet aan te dringen.",
        voorbeeldzin: "Ik wil hier even over nadenken. Morgen laat ik je weten wat ik ervan vind.",
      },
      bedachtzaam: {
        duiding: "Jullie willen allebei eerst nadenken. Dat gaat zelden mis, maar besluiten kunnen wel blijven liggen.",
        suggestie: "Spreek een datum af waarop de knoop hoe dan ook doorgehakt wordt.",
        voorbeeldzin: "Zullen we afspreken dat we er vrijdag uit zijn, wat de uitkomst ook is?",
      },
    },
  },
  context: {
    detail: {
      veel: {
        duiding: "Jij begint bij het concrete; je collega wil eerst snappen hoe het samenhangt. Een rij details zonder kader komt dan over als losse opdrachten.",
        suggestie: "Zeg in twee zinnen waar dit vandaan komt voordat je naar het praktische gaat.",
        voorbeeldzin: "Dit komt voort uit wat we in het najaar hebben afgesproken. Concreet betekent het dit.",
      },
      detail: {
        duiding: "Jullie beginnen allebei bij het concrete. Dat werkt snel, maar jullie kunnen zo veel afspreken zonder dat iemand de vraag erachter heeft gesteld.",
        suggestie: "Vraag een keer waar dit eigenlijk voor nodig is, voordat jullie het inrichten.",
        voorbeeldzin: "Voordat we dit uitwerken: wat willen we er eigenlijk mee bereiken?",
      },
      kort: {
        duiding: "Jij begint bij het concrete geval; je collega heeft aan één zin aanleiding genoeg. Wat voor jou nuttig is om te weten, kan voor de ander te veel worden om te volgen.",
        suggestie: "Geef de kern en zeg erbij dat de details er zijn wanneer de ander ze wil.",
        voorbeeldzin: "Dit is de kern. De uitwerking staat in het document als je die wilt zien.",
      },
    },
    kort: {
      detail: {
        duiding: "Jij hebt aan een korte aanleiding genoeg; je collega wil weten wat het praktisch betekent. Jouw samenvatting laat dan precies weg wat de ander nodig heeft.",
        suggestie: "Zeg er een zin bij over wat dit in het werk verandert.",
        voorbeeldzin: "Kort gezegd gaat het hierom. Voor jouw werk betekent het dit.",
      },
      kort: {
        duiding: "Jullie hebben allebei genoeg aan een korte aanleiding. Dat gaat snel, maar aannames blijven zo makkelijk onbesproken.",
        suggestie: "Vraag een keer na of jullie hetzelfde voor ogen hebben voordat jullie verdergaan.",
        voorbeeldzin: "We zijn er snel uit. Bedoelen we hetzelfde?",
      },
      veel: {
        duiding: "Jij hebt aan een korte aanleiding genoeg; je collega wil eerst het grotere geheel. Wat voor jou volledig voelt, kan voor de ander te dun zijn.",
        suggestie: "Neem twee minuten extra voor het waarom voordat je je vraag stelt.",
        voorbeeldzin: "Ik schets eerst even de aanleiding, dan komt mijn vraag beter aan.",
      },
    },
    veel: {
      veel: {
        duiding: "Jullie willen allebei eerst het grotere geheel. Dat geeft een gedeeld beeld, maar een gesprek kan daardoor pas aan het eind bij de vraag aankomen.",
        suggestie: "Zeg aan het begin welke vraag er uiteindelijk ligt, en schets daarna de samenhang.",
        voorbeeldzin: "Ik kom straks uit op een vraag. Eerst even waar dit vandaan komt.",
      },
      detail: {
        duiding: "Jij begint bij het grotere geheel; je collega wil weten wat er praktisch verandert. Je achtergrond landt pas wanneer duidelijk is waar het in het werk over gaat.",
        suggestie: "Noem eerst wat er concreet anders wordt, en geef de samenhang daarna.",
        voorbeeldzin: "Concreet verandert dit voor jou. Als je wilt weten waarom, vertel ik dat erbij.",
      },
      kort: {
        duiding: "Jij geeft graag het hele plaatje; je collega heeft aan een korte aanleiding genoeg. Je uitleg kan dan overkomen als omslachtig.",
        suggestie: "Begin bij je vraag en bied de achtergrond aan in plaats van hem te geven.",
        voorbeeldzin: "Mijn vraag is dit. Wil je weten waar het vandaan komt, dan vertel ik dat erbij.",
      },
    },
  },
  denken: {
    wisselend: {
      alleen: {
        duiding: "Bij jou hangt het van het onderwerp af; je collega denkt eerst voor zichzelf na. Begin je hardop, dan loop je vooruit op iemand die nog niet zover is.",
        suggestie: "Geef het onderwerp vooraf mee, ook wanneer je zelf wel meteen kunt.",
        voorbeeldzin: "Denk er rustig over na, ik hoor het morgen wel.",
      },
      wisselend: {
        duiding: "Bij jullie allebei hangt het van het onderwerp af. Dat geeft ruimte, maar jullie kunnen er ook allebei van uitgaan dat de ander het wel aangeeft.",
        suggestie: "Zeg aan het begin welke van de twee dit voor jou is.",
        voorbeeldzin: "Dit is er voor mij een om even over na te denken.",
      },
      hardop: {
        duiding: "Bij jou hangt het van het onderwerp af; je collega denkt het beste in gesprek. Kom je met een afgerond voorstel, dan valt er voor de ander niets meer te denken.",
        suggestie: "Laat bewust een stuk open wanneer het onderwerp zich daarvoor leent.",
        voorbeeldzin: "Ik heb een richting, maar nog geen uitgewerkt plan. Denk je mee?",
      },
    },
    hardop: {
      wisselend: {
        duiding: "Jij denkt het beste in gesprek; bij je collega hangt het van het onderwerp af. Hardop denken komt dan soms over als een standpunt terwijl je nog zoekt.",
        suggestie: "Zeg erbij dat je nog aan het denken bent.",
        voorbeeldzin: "Ik denk even hardop, dit is nog geen conclusie.",
      },
      hardop: {
        duiding: "Jullie denken allebei het beste in gesprek. Dat levert veel op, maar zelden een besluit, en achteraf weet niemand precies wat er is afgesproken.",
        suggestie: "Schrijf aan het eind op waar jullie op uitkomen, al is het een regel.",
        voorbeeldzin: "Even vastleggen: waar komen we op uit?",
      },
      alleen: {
        duiding: "Jij denkt hardop; je collega denkt eerst voor zichzelf. In een gesprek betekent dat vaak dat jij het woord hebt en de ander later pas met een reactie komt.",
        suggestie: "Stel je vraag en laat daarna een stilte vallen, ook als die ongemakkelijk voelt.",
        voorbeeldzin: "Ik heb hardop gedacht. Neem gerust even de tijd voordat je reageert.",
      },
    },
    alleen: {
      alleen: {
        duiding: "Jullie denken allebei eerst voor jezelf na. Een overleg kan dan stil verlopen terwijl jullie allebei iets te zeggen hebben, alleen nog niet.",
        suggestie: "Stuur het onderwerp vooraf en bespreek het pas daarna.",
        voorbeeldzin: "Ik stuur je vooraf waar het over gaat, dan hebben we er allebei over nagedacht.",
      },
      wisselend: {
        duiding: "Jij denkt eerst voor jezelf na; bij je collega hangt het van het onderwerp af. Daar valt niet naar te raden.",
        suggestie: "Vraag aan het begin of dit iets is om nu te bespreken of om eerst apart over na te denken.",
        voorbeeldzin: "Wil je hier nu over sparren, of zal ik het je eerst sturen?",
      },
      hardop: {
        duiding: "Jij denkt eerst voor jezelf; je collega denkt hardop. Wat hij of zij zegt is dan niet altijd een standpunt, maar denkwerk.",
        suggestie: "Vraag of iets een gedachte of een conclusie is voordat je erop reageert.",
        voorbeeldzin: "Is dit al je conclusie, of ben je nog aan het verkennen?",
      },
    },
  },
  contact: {
    beide: {
      relatie: {
        duiding: "Jij begint met iets persoonlijks en gaat dan naar de inhoud; je collega heeft aan dat eerste stuk meer. Stap je te snel over, dan komt het zakelijk over terwijl je dat niet bedoelt.",
        suggestie: "Wacht met de overstap tot de ander ook iets heeft teruggevraagd.",
        voorbeeldzin: "En hoe gaat het verder met jou?",
      },
      beide: {
        duiding: "Jullie doen allebei hetzelfde: eerst even persoonlijk, dan de inhoud. Dit is de combinatie waar het zelden misgaat.",
        suggestie: "Let er alleen op dat het bij drukte niet het eerste is wat wegvalt; juist dan is het de moeite.",
        voorbeeldzin: "Even kort: hoe gaat het? En dan door naar het onderwerp.",
      },
      taak: {
        duiding: "Jij begint graag met iets persoonlijks; je collega liever meteen bij de inhoud. Dat de ander snel ter zake komt is geen afstandelijkheid.",
        suggestie: "Houd de opening kort en bewaar het bijpraten voor na afloop.",
        voorbeeldzin: "Ik begin meteen bij het onderwerp, dan hebben we achteraf nog even tijd.",
      },
    },
    taak: {
      beide: {
        duiding: "Jij begint het liefst meteen bij de inhoud; je collega heeft eerst een kort persoonlijk moment nodig. Die ene minuut kost jou weinig en scheelt de ander veel.",
        suggestie: "Stel een vraag over hoe het gaat en wacht het antwoord af voordat je begint.",
        voorbeeldzin: "Hoe is je week tot nu toe? Daarna wil ik het over het voorstel hebben.",
      },
      taak: {
        duiding: "Jullie gaan allebei meteen van start. Dat werkt efficiënt, maar als er iets tussen jullie scheef zit komt dat zo niet snel ter sprake.",
        suggestie: "Plan een keer een overleg zonder agenda.",
        voorbeeldzin: "Zullen we een keer bijpraten zonder onderwerp?",
      },
      relatie: {
        duiding: "Jij begint graag meteen bij de inhoud; voor je collega hoort even bijpraten bij goed samenwerken. Meteen ter zake komen kan dan afstandelijk overkomen.",
        suggestie: "Neem de eerste minuut voor hoe het gaat. Dat kost weinig en verandert de rest van het gesprek.",
        voorbeeldzin: "Voordat we beginnen: hoe gaat het met je?",
      },
    },
    relatie: {
      relatie: {
        duiding: "Jullie beginnen allebei graag met even bijpraten. Dat maakt het contact makkelijk, maar een overleg van een half uur kan er zo voor de helft aan opgaan.",
        suggestie: "Spreek af tot hoe laat het bijpraten duurt, dan hoeft niemand het gesprek af te kappen.",
        voorbeeldzin: "Zullen we eerst even bijpraten en om kwart over bij het onderwerp beginnen?",
      },
      beide: {
        duiding: "Jij praat graag eerst even bij; je collega doet dat ook, maar korter. Dat gaat meestal goed, tot jij nog in dat gesprek zit terwijl de ander al is overgestapt.",
        suggestie: "Laat de ander het moment van overstappen bepalen en ga daarin mee.",
        voorbeeldzin: "Zeg het maar wanneer je naar het onderwerp wilt.",
      },
      taak: {
        duiding: "Jij begint graag persoonlijk; je collega wil meteen bij de inhoud. Je opening kan dan aanvoelen als uitstel.",
        suggestie: "Benoem kort waar het gesprek over gaat en houd het bijpraten voor daarna.",
        voorbeeldzin: "Ik val meteen met de deur in huis, dan hebben we daarna tijd om bij te praten.",
      },
    },
  },
  spanning: {
    uitleg: {
      stiller: {
        duiding: "Jij gaat meer uitleggen; je collega wordt stiller. Je vult de stilte met uitleg, en de ander komt er steeds minder tussen.",
        suggestie: "Stel een vraag en laat de stilte staan tot er antwoord komt.",
        voorbeeldzin: "Ik heb veel gezegd. Wat vind jij ervan?",
      },
      sneller: {
        duiding: "Jij gaat meer uitleggen; je collega wordt directer. Jouw uitleg klinkt dan als verdediging, en de reactie wordt nog korter.",
        suggestie: "Zeg je punt in een zin en wacht af.",
        voorbeeldzin: "Kort gezegd: dit is wat ik ervan vind.",
      },
      terugtrekken: {
        duiding: "Jij gaat meer uitleggen; je collega heeft ruimte nodig. Meer woorden maken het dan juist moeilijker om terug te komen.",
        suggestie: "Rond af en spreek een moment af, in plaats van het nu helemaal uit te praten.",
        voorbeeldzin: "Ik laat het hierbij. Zullen we er later deze week op terugkomen?",
      },
      uitleg: {
        duiding: "Jullie gaan allebei meer uitleggen als het spannend wordt. Het gesprek wordt dan lang zonder dat er iets wordt besloten.",
        suggestie: "Spreek af dat jullie allebei eerst in een zin zeggen wat je wilt, en pas daarna toelichten.",
        voorbeeldzin: "Zullen we allebei eerst in een zin zeggen wat we willen?",
      },
    },
    terugtrekken: {
      stiller: {
        duiding: "Jij hebt ruimte nodig; je collega wordt stiller. Stap je uit het gesprek, dan blijft de ander met een onuitgesproken punt achter.",
        suggestie: "Zeg dat je even ruimte neemt en wanneer je terugkomt, anders leest de ander het als afhaken.",
        voorbeeldzin: "Ik wil hier even over nadenken. Morgenochtend kom ik erop terug.",
      },
      sneller: {
        duiding: "Jij hebt ruimte nodig; je collega wordt juist directer. Hoe meer afstand jij neemt, hoe steviger de ander aandringt.",
        suggestie: "Benoem dat je niet afhaakt maar tijd nodig hebt.",
        voorbeeldzin: "Ik loop niet weg voor dit gesprek. Ik heb even tijd nodig om het goed te zeggen.",
      },
      terugtrekken: {
        duiding: "Jullie nemen allebei afstand wanneer het spannend wordt. Dan is het gesprek voorbij zonder dat iemand het heeft beeindigd, en komt het er vaak niet meer van.",
        suggestie: "Leg vast wanneer jullie verdergaan voordat jullie uit elkaar gaan.",
        voorbeeldzin: "Laten we hier nu mee stoppen en het vrijdag afmaken.",
      },
      uitleg: {
        duiding: "Jij hebt ruimte nodig; je collega gaat meer uitleggen. Die uitleg houdt het gesprek gaande op het moment dat jij er juist even uit wilt.",
        suggestie: "Zeg wat je nodig hebt in plaats van het gesprek te laten doorlopen.",
        voorbeeldzin: "Je hoeft het me niet verder uit te leggen, ik snap het. Ik wil er even over nadenken.",
      },
    },
    sneller: {
      sneller: {
        duiding: "Jullie worden allebei directer als het spannend wordt. Dat klinkt al snel hard terwijl geen van beiden boos is.",
        suggestie: "Spreek af dat jullie bij een verhitte uitwisseling pauzeren in plaats van door te gaan.",
        voorbeeldzin: "We gaan allebei op scherp. Vijf minuten pauze?",
      },
      uitleg: {
        duiding: "Jij wordt directer; je collega gaat meer uitleggen. Jouw kortheid klinkt dan als ongeduld, en daar komt nog meer uitleg van.",
        suggestie: "Laat merken dat je het begrepen hebt voordat je je eigen punt maakt.",
        voorbeeldzin: "Ik volg je. Mag ik zeggen hoe ik het zie?",
      },
      stiller: {
        duiding: "Jij wordt directer als de spanning oploopt; je collega wordt stiller. Dat versterkt elkaar: hoe directer jij wordt, hoe stiller de ander.",
        suggestie: "Vertraag bewust en stel een vraag in plaats van je punt te herhalen.",
        voorbeeldzin: "Ik merk dat ik snel ga. Wat denk jij hiervan?",
      },
      terugtrekken: {
        duiding: "Jij wordt directer bij spanning; je collega heeft dan juist even ruimte nodig. Doorpraten helpt hier niet.",
        suggestie: "Stel een pauze voor voordat het gesprek vastloopt, en spreek af wanneer je verdergaat.",
        voorbeeldzin: "Zullen we hier even mee stoppen en morgen verder praten?",
      },
    },
    stiller: {
      stiller: {
        duiding: "Jullie worden allebei stiller wanneer de spanning oploopt. Dan lijkt het alsof iets is uitgepraat terwijl er niets is gezegd.",
        suggestie: "Spreek af dat wie als eerste merkt dat het stil wordt, dat hardop benoemt.",
        voorbeeldzin: "We worden allebei stil. Zal ik beginnen met wat ik lastig vind?",
      },
      terugtrekken: {
        duiding: "Jij wordt stiller; je collega heeft ruimte nodig. Jullie wachten dan allebei af, en het blijft liggen tot het groter is geworden.",
        suggestie: "Spreek een moment af om erop terug te komen voordat jullie uit elkaar gaan.",
        voorbeeldzin: "Laten we er nu geen conclusie aan verbinden. Donderdag verder?",
      },
      uitleg: {
        duiding: "Jij wordt stiller; je collega gaat juist meer uitleggen. Hoe stiller jij wordt, hoe meer de ander praat, en dat versterkt zichzelf.",
        suggestie: "Onderbreek vriendelijk en zeg wat je nodig hebt, al is het alleen even tijd.",
        voorbeeldzin: "Ik snap wat je bedoelt. Ik heb even een moment nodig om te zeggen hoe ik het zie.",
      },
      sneller: {
        duiding: "Jij wordt stiller als de spanning oploopt; je collega wordt directer. Jouw stilte wordt dan makkelijk gelezen als instemming.",
        suggestie: "Zeg hardop dat je even nodig hebt, in plaats van te zwijgen.",
        voorbeeldzin: "Ik heb even een moment nodig om dit te laten landen.",
      },
    },
  },
  besluitvorming: {
    waarom: {
      meepraten: {
        duiding: "Jij wilt weten waarom; je collega wil erover kunnen meepraten. Een goede uitleg achteraf komt voor de ander te laat.",
        suggestie: "Vraag wat de ander ervan vindt voordat het besluit vastligt.",
        voorbeeldzin: "Voordat ik hier een knoop over doorhak: wat vind jij ervan?",
      },
      waarom: {
        duiding: "Jullie willen allebei de afweging kennen. Dat voorkomt misverstanden, maar het gesprek kan lang bij het waarom blijven hangen.",
        suggestie: "Spreek af wanneer het van uitleggen naar kiezen gaat.",
        voorbeeldzin: "We snappen allebei de afweging. Zullen we nu kiezen?",
      },
      knoop: {
        duiding: "Jij wilt de afweging kennen; je collega wil vooral een besluit. Jouw vragen klinken dan als twijfel terwijl je alleen wilt begrijpen.",
        suggestie: "Zeg erbij waarom je het vraagt.",
        voorbeeldzin: "Ik ben niet tegen, ik wil alleen snappen waarom we dit zo doen.",
      },
    },
    knoop: {
      waarom: {
        duiding: "Jij hebt liever een besluit dan een lang gesprek; je collega wil de afweging kennen. Hak je snel de knoop door, dan haakt de ander af omdat hij niet weet waarop.",
        suggestie: "Noem in twee zinnen waarom je hiervoor kiest voordat je om instemming vraagt.",
        voorbeeldzin: "Ik kies hiervoor omdat het anders tot februari blijft liggen. Kun je daarin mee?",
      },
      knoop: {
        duiding: "Jullie hakken allebei liever snel de knoop door. Dat gaat lekker, tot blijkt dat jullie iets hebben besloten zonder dat iemand de nadelen heeft genoemd.",
        suggestie: "Vraag een keer hardop wat er mis kan gaan voordat jullie het vastleggen.",
        voorbeeldzin: "We zijn er snel uit. Wat zou er mis kunnen gaan?",
      },
      meepraten: {
        duiding: "Jij hakt liever een knoop door; je collega wil erover meegepraat hebben. Een snel besluit kan dan later alsnog terugkomen.",
        suggestie: "Vraag om een reactie voordat je besluit, ook als het maar vijf minuten kost.",
        voorbeeldzin: "Ik neig hiernaar. Voordat ik het vastleg: mis ik iets?",
      },
    },
    meepraten: {
      meepraten: {
        duiding: "Jullie willen allebei kunnen meepraten voordat er iets vastligt. Dat werkt, zolang duidelijk is wie het besluit uiteindelijk neemt.",
        suggestie: "Spreek vooraf af wie de knoop doorhakt als jullie er samen niet uitkomen.",
        voorbeeldzin: "Als we er vrijdag niet uit zijn, beslis jij dan?",
      },
      waarom: {
        duiding: "Jij wilt kunnen meepraten; je collega wil vooral weten waarom. Leg je alleen de uitkomst uit, dan mist de ander de afweging en jij het gesprek.",
        suggestie: "Deel je afweging hardop, dan krijgen jullie allebei waar je op zit te wachten.",
        voorbeeldzin: "Dit is hoe ik ertegenaan kijk en waarom. Wat zie jij?",
      },
      knoop: {
        duiding: "Jij wilt meepraten over besluiten; je collega hakt liever door. Je inbreng komt dan soms te laat.",
        suggestie: "Zeg vooraf dat je wilt meedenken en wanneer je dat doet.",
        voorbeeldzin: "Ik wil hier graag over meedenken. Kan ik je morgenochtend laten weten wat ik ervan vind?",
      },
    },
  },
  structuur: {
    structuur: {
      ruimte: {
        duiding: "Jij werkt graag met duidelijke afspraken; je collega bepaalt liever onderweg hoe iets gaat. Je afspraken kunnen dan als inperking voelen.",
        suggestie: "Leg het resultaat vast en laat de aanpak open.",
        voorbeeldzin: "Dit is wat er moet liggen en wanneer. Hoe je het doet, is aan jou.",
      },
    },
    ruimte: {
      structuur: {
        duiding: "Jij bepaalt graag onderweg; je collega wil duidelijke afspraken. Ruimte laten kan bij hem of haar als onduidelijkheid aankomen.",
        suggestie: "Spreek in ieder geval één ijkpunt af, ook als de rest open blijft.",
        voorbeeldzin: "Laten we afspreken dat we volgende week donderdag kijken waar we staan.",
      },
    },
  },
  feedback: {
    voorbeeld: {
      direct: {
        duiding: "Jij bouwt het op met een voorbeeld; je collega hoort liever meteen waar het over gaat. Het voorbeeld voelt dan als een aanloop die het spannender maakt dan nodig.",
        suggestie: "Zeg je punt in de eerste zin en gebruik het voorbeeld daarna als onderbouwing.",
        voorbeeldzin: "Ik vond je reactie dinsdag te kort door de bocht. Ik leg uit waarom.",
      },
      voorbeeld: {
        duiding: "Jullie werken allebei met concrete situaties. Dat maakt een gesprek precies, maar het kan ook blijven hangen bij wie wat wanneer deed.",
        suggestie: "Spreek af dat het voorbeeld dient om af te spreken wat jullie de volgende keer doen.",
        voorbeeldzin: "We weten nu allebei wat er gebeurd is. Wat doen we de volgende keer anders?",
      },
      rustig: {
        duiding: "Jij brengt het met een voorbeeld erbij; je collega hoort feedback liever rustig en onder vier ogen. Een voorbeeld waar anderen bij waren, kan dan voelen als een afrekening.",
        suggestie: "Kies een moment zonder anderen erbij, ook wanneer het voorbeeld uit een overleg komt.",
        voorbeeldzin: "Heb je straks even? Ik wil terugkomen op dinsdag.",
      },
    },
    direct: {
      direct: {
        duiding: "Jullie zeggen het allebei graag zonder omhaal. Dat voorkomt misverstanden, maar een kort gesprek kan harder aankomen dan jullie allebei bedoelen.",
        suggestie: "Zeg er een zin bij over waarom je het aankaart, dan blijft het een gesprek en geen oordeel.",
        voorbeeldzin: "Ik zeg het direct, omdat ik denk dat je daar meer aan hebt.",
      },
      voorbeeld: {
        duiding: "Jij zegt het graag in een zin; je collega heeft een concrete situatie nodig om het te plaatsen. Zonder dat voorbeeld klinkt jouw samenvatting als een oordeel.",
        suggestie: "Noem een situatie en beschrijf wat je zag, voordat je zegt wat je ervan vindt.",
        voorbeeldzin: "Dinsdag in het overleg zag ik iets gebeuren. Mag ik daarover iets zeggen?",
      },
      rustig: {
        duiding: "Jij zegt het graag direct; je collega hoort feedback liever rustig en onder vier ogen. Dezelfde boodschap komt dan heel anders aan.",
        suggestie: "Kies het moment zorgvuldiger dan de woorden.",
        voorbeeldzin: "Heb je straks even? Ik wil iets met je bespreken.",
      },
    },
    rustig: {
      voorbeeld: {
        duiding: "Jij neemt er rustig de tijd voor; je collega wil weten over welke situatie het precies gaat. Zonder voorbeeld blijft jouw zorgvuldigheid vaag.",
        suggestie: "Noem de situatie vroeg in het gesprek, dan weet de ander waar het over gaat.",
        voorbeeldzin: "Ik wil het hebben over hoe dinsdag ging. Heb je daar even tijd voor?",
      },
      rustig: {
        duiding: "Jullie willen er allebei rustig de tijd voor nemen. Dat is prettig, maar een gesprek kan daardoor blijven opschuiven tot het niet meer actueel is.",
        suggestie: "Zet het in de agenda in plaats van te wachten op een goed moment.",
        voorbeeldzin: "Zullen we er donderdag een half uur voor nemen?",
      },
      direct: {
        duiding: "Jij brengt feedback graag rustig; je collega hoort het liever zonder omhaal. Je zorgvuldige aanloop kan dan spannender maken dan nodig.",
        suggestie: "Zeg in de eerste zin waar het over gaat.",
        voorbeeldzin: "Ik wil iets met je bespreken over gisteren. Niets ernstigs, wel belangrijk.",
      },
    },
  },
  // Vier kenmerken hadden geen enkel contrastblok, terwijl situaties.js ze juist
  // bovenaan meerdere prioriteitenlijsten zet. Ze konden dus nooit in "waar je
  // op kunt letten" komen. Hieronder staan niet alle combinaties, maar de
  // combinaties waar werkelijk iets wringt — de rest is verschil zonder
  // gevolgen, en daar hoort geen advies bij.
  energie: {
    afronden: {
      nieuw: {
        duiding: "Jij krijgt energie van iets afmaken; je collega van nieuwe ideeën en mogelijkheden. Daardoor komt er steeds iets bij terwijl jij juist wilt afsluiten.",
        suggestie: "Spreek af wat er af moet voordat er iets nieuws bij mag, en zet dat op papier.",
        voorbeeldzin: "Goede ideeën. Zullen we ze parkeren tot dit stuk klaar is?",
      },
    },
    nieuw: {
      afronden: {
        duiding: "Jij krijgt energie van nieuwe mogelijkheden; je collega van dingen afmaken. Wat voor jou meedenken is, kan voor de ander voelen als werk dat erbij komt.",
        suggestie: "Zeg erbij of iets een idee is of een voorstel, zodat de ander weet of er iets mee moet.",
        voorbeeldzin: "Dit is hardop denken, geen voorstel. Er hoeft nu niets mee te gebeuren.",
      },
    },
    samen: {
      verdieping: {
        duiding: "Jij pakt dingen graag samen op; je collega duikt er liever alleen goed in. Meedenken kan dan aanvoelen als onderbreken.",
        suggestie: "Vraag of iemand er eerst zelf in wil duiken, en spreek een moment af om samen te kijken.",
        voorbeeldzin: "Wil je er eerst zelf naar kijken? Dan bespreken we het donderdag samen.",
      },
    },
    verdieping: {
      samen: {
        duiding: "Jij duikt ergens graag alleen in; je collega krijgt energie van samen optrekken. Jouw stilte kan dan lezen als afstand.",
        suggestie: "Zeg wanneer je weer bovenkomt, zodat de ander niet hoeft te raden of het nog loopt.",
        voorbeeldzin: "Ik ga er even goed in duiken. Vrijdag laat ik zien wat ik heb.",
      },
    },
  },
  energieverlies: {
    langoverleg: {
      onduidelijk: {
        duiding: "Jij verliest energie aan lange overleggen zonder besluit; je collega aan onduidelijkheid. Jij wilt dus korter praten, de ander juist langer.",
        suggestie: "Zet een eindtijd op het gesprek en sluit af met wie wat doet. Dan is het kort én duidelijk.",
        voorbeeldzin: "Zullen we hier een half uur voor nemen en eindigen met wie wat oppakt?",
      },
    },
    onduidelijk: {
      langoverleg: {
        duiding: "Jij verliest energie aan onduidelijkheid; je collega aan overleggen die maar doorgaan. Jouw behoefte om het uit te praten kan de ander uitputten.",
        suggestie: "Schrijf vooraf op wat er precies duidelijk moet worden, zodat het gesprek daarover gaat en niet over de rest.",
        voorbeeldzin: "Ik wil twee dingen helder hebben. Verder hoeven we het er niet over te hebben.",
      },
    },
    onderbreking: {
      conflict: {
        duiding: "Jij verliest energie als je steeds wordt onderbroken; je collega aan spanning die blijft hangen. Wat voor jou uitstel is, is voor de ander laten liggen.",
        suggestie: "Spreek een vast moment af waarop dit soort dingen wél besproken worden, zodat uitstellen niet ontwijken wordt.",
        voorbeeldzin: "Ik wil er zeker over praten. Zullen we er vanmiddag om vier uur even voor zitten?",
      },
    },
    conflict: {
      onderbreking: {
        duiding: "Jij verliest energie aan onuitgesproken spanning; je collega aan onderbroken worden. Meteen iets aankaarten helpt jou en kost de ander juist.",
        suggestie: "Zeg wat er speelt en vraag wanneer het uitkomt, in plaats van het gesprek nu te voeren.",
        voorbeeldzin: "Er zit me iets dwars over vanochtend. Wanneer komt het jou uit om dat te bespreken?",
      },
    },
  },
  aanspreken: {
    tempo: {
      stil: {
        duiding: "Jij hoort het graag als je te snel gaat; je collega als hij niets zegt. Jullie wachten dus allebei op een signaal dat de ander niet uit zichzelf geeft.",
        suggestie: "Vraag het rechtstreeks in plaats van te wachten tot het vanzelf komt.",
        voorbeeldzin: "Ik hoor je weinig. Wat vind jij hiervan?",
      },
    },
    stil: {
      tempo: {
        duiding: "Jij wilt aangesproken worden als je stil blijft; je collega als hij te snel gaat. Blijf je wachten op ruimte, dan komt die er misschien niet vanzelf.",
        suggestie: "Zeg op het moment zelf dat je iets wilt inbrengen, ook als het gesprek al doorloopt.",
        voorbeeldzin: "Mag ik hier even op inhaken voordat we verdergaan?",
      },
    },
    detail: {
      toezegging: {
        duiding: "Jij wilt het horen als je te lang in details blijft; je collega als hij iets niet nakomt. Jullie letten dus op verschillende dingen bij elkaar.",
        suggestie: "Sluit af met wie wat toezegt, en vraag halverwege of het niveau nog klopt.",
        voorbeeldzin: "Zitten we nog op het goede niveau? En zullen we straks vastleggen wie wat doet?",
      },
    },
    toezegging: {
      detail: {
        duiding: "Jij wilt aangesproken worden als je iets niet nakomt; je collega als hij te ver in de details zakt. Wat voor de een zorgvuldigheid is, kan voor de ander uitstel lijken.",
        suggestie: "Spreek af wanneer iets af is, niet alleen hoe grondig het moet zijn.",
        voorbeeldzin: "Wanneer is dit wat jou betreft klaar genoeg om te versturen?",
      },
    },
  },
  misverstand: {
    kortaf: {
      stilte: {
        duiding: "Jij komt weleens kortaf over; je collega merkt dat stilte bij hem als desinteresse wordt gelezen. Samen kan dat een gesprek stiller maken dan bedoeld.",
        suggestie: "Zeg erbij dat je met de inhoud bezig bent, en vraag naar wat de ander denkt in plaats van de stilte te laten staan.",
        voorbeeldzin: "Ik klink misschien kort, dat zit in het onderwerp. Wat is jouw beeld hierbij?",
      },
      twijfel: {
        duiding: "Jij komt weleens kortaf over; bij je collega worden vragen soms gelezen als twijfel. Een korte reactie op een vraag kan dan harder aankomen dan bedoeld.",
        suggestie: "Beantwoord de vraag en zeg erbij dat je hem terecht vindt.",
        voorbeeldzin: "Goede vraag. Kort antwoord: dit is waarom we het zo doen.",
      },
    },
    stilte: {
      kortaf: {
        duiding: "Bij jou wordt stilte weleens gelezen als desinteresse; je collega komt soms kortaf over. Jullie kunnen elkaar dan allebei verkeerd inschatten.",
        suggestie: "Zeg wat je stilte betekent, en vraag na wat een korte reactie betekende.",
        voorbeeldzin: "Ik ben aan het meedenken, ik zeg alleen even niets. Hoe bedoelde je dat net?",
      },
    },
    enthousiasme: {
      kortaf: {
        duiding: "Bij jou wordt enthousiasme weleens gelezen als toezegging; je collega komt soms kortaf over. Jij kunt een korte reactie dan opvatten als afwijzing terwijl die er niet is.",
        suggestie: "Maak expliciet of je iets toezegt of alleen leuk vindt, en vraag na hoe een korte reactie bedoeld was.",
        voorbeeldzin: "Ik vind het een goed idee; of ik het oppak weet ik nog niet. Hoe kijk jij ernaar?",
      },
      twijfel: {
        duiding: "Bij jou wordt enthousiasme weleens gelezen als toezegging; bij je collega worden vragen soms gelezen als twijfel. Een vraag over jouw idee kan dan zwaarder landen dan bedoeld.",
        suggestie: "Zeg dat je de vraag waardeert en wat je nog niet hebt toegezegd.",
        voorbeeldzin: "Fijn dat je doorvraagt. Ik heb er nog niets over beloofd, ik denk hardop.",
      },
    },
  },
};

/** Vaste teksten rond het advies. */
export const ADVIESKADER = {
  // Twee zinnen, want er zijn twee situaties en ze spreken elkaar tegen zodra
  // je er één van maakt. Welke eronder komt te staan hangt af van waar de
  // gebruikte kenmerken vandaan kwamen; zie bronstatus.js.
  transparantie:
    "Dit advies is gebaseerd op informatie die jij en je collega zelf hebben gedeeld of bevestigd. Het is bedoeld als hulpmiddel voor samenwerking en is geen beoordeling van jullie persoonlijkheid of relatie.",
  transparantieAfgeleid:
    "Dit advies is deels gebaseerd op een Insights-profiel dat door een beheerder is toegevoegd en dat je collega niet zelf heeft bevestigd. Een profiel geeft aanwijzingen voor werkvoorkeuren, geen zekerheid. Vraag het na in plaats van ervan uit te gaan.",
  transparantieGemengd:
    "Dit advies gebruikt wat jullie zelf hebben gedeeld én aanwijzingen uit een toegevoegd profiel dat je collega niet zelf heeft bevestigd. Bij elk punt staat waar het vandaan komt.",
  afsluiters: [
    "Vraag vooral of dit voor de ander herkenbaar is.",
    "Gebruik dit als startpunt voor het gesprek, niet als waarheid over de ander.",
  ],
  weinigInformatie:
    "Je collega heeft nog weinig met dit team gedeeld. Daardoor blijft dit advies algemeen. Het helpt om er samen naar te kijken en te vragen wat voor hem of haar werkt.",
  nietsGedeeld:
    "Je collega heeft nog niets met dit team gedeeld. We kunnen daarom niets zeggen over wat voor hem of haar prettig werkt. Vraag het gerust rechtstreeks; dat is vaak een goed begin van het gesprek.",
  // Wel eigen woorden, geen profielpunten. Dan is "niets gedeeld" onwaar: er
  // staat hieronder letterlijk wat die collega zelf heeft opgeschreven.
  alleenEigenWoorden:
    "Je collega heeft geen profielpunten gedeeld, wel iets in eigen woorden. Dat staat hieronder, letterlijk zoals het er staat. Een vergelijking tussen jullie voorkeuren kunnen we niet maken.",
  geenEigenProfiel:
    "Je hebt zelf nog geen voorkeuren vastgelegd. Het advies gaat daardoor alleen over je collega. Vul je profiel aan om te zien waar jullie van elkaar verschillen.",
};
