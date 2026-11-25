# Leiderschapskompas — besloten pilot

Centrale vraag: *wat doe jij als leider wanneer het spannend wordt, en wat kan je team daarna zelf beter?*

Een uitgenodigde deelnemer doorloopt 12 situaties, kiest steeds een eerste aanpak, ziet één veranderde omstandigheid en kiest opnieuw. Daarna volgt een persoonlijk rapport: een onderbouwde profielnaam, een kompasfiguur met drie ontwikkelkansen en één praktijkproef van 30 dagen.

## Waar je de pilot doorloopt

| Wat | Adres | Voor wie |
|---|---|---|
| Overzicht, starten, hervatten | `/app/leiderschap` | pilotdeelnemers, coaches, makers |
| De situaties | `/app/leiderschap/ronde/:id` | de deelnemer zelf |
| Rapport | `/app/leiderschap/rapport/:id` | de deelnemer; een coach alleen als het met hem is gedeeld |
| Drie voorbeeldrapporten | `/app/leiderschap/voorbeelden` | makers en coaches |
| Beoordelen en beheren | `/app/leiderschap/beoordelen` | alleen Bozidar en Edmond |

Ingang in de app: een kaart op **Ik** (onder "Mijn ontwikkeling") en, voor wie geen team heeft, op het welkomscherm. Wie niet op de pilotlijst staat, ziet niets.

## Activeren voor de pilot

1. Deploy de nieuwe databaseregels: `firebase deploy --only firestore:rules`. Zonder deze stap werkt opslaan niet.
2. Draai eerst `npm run test:regels` (emulator) om de nieuwe regels te controleren.
3. Ga naar `/app/leiderschap/beoordelen` en zet per deelnemer het e-mailadres op de pilotlijst. Kies "Deelnemer en bevoegde coach" voor wie rapporten mag ontvangen.
4. Stuur de deelnemer de link `https://mijnteamkompas.nl/app/leiderschap`. Wie nog geen account heeft, logt in met een e-maillink en vult alleen een naam in; een team is niet nodig.

Bozidar en Edmond hebben altijd toegang en zijn altijd bevoegd coach.

## Privacy en toegang (afgedwongen in `firestore.rules`)

- Alleen wie op `leiderschapspilot/{email}` staat, kan een ronde starten.
- Een ronde is strikt van de deelnemer. **Ook de makers kunnen hem niet lezen.**
- De deelnemer kiest zelf of het afgeronde rapport wordt gedeeld met één bevoegde coach, en kan dat weer stoppen.
- Een afgerond rapport verandert niet meer; alleen het delen kan nog aan of uit.
- Gedragstests: `tests/leiderschapRules.test.mjs` (draait met `npm run test:regels`).

## Versies

De volledige methode staat in `src/data/leiderschap/v1.js`: typen, situaties, stellingen met voordeel en afweging, bronnen, interpretatieregels en de kansenbibliotheek. Bij afronden wordt het **hele berekende rapport** opgeslagen, met het versienummer. Een nieuwe versie (v2.js, aanmelden in `index.js`) verandert eerder afgeronde rapporten daardoor niet. De test controleert met een vingerafdruk (`vingerafdrukken.json`) dat een vastgestelde versie niet stilletjes wordt aangepast.

Er zit geen AI in de berekening of de formulering: alle teksten komen uit de versie en uit vaste regels.

## Interpretatieregels (v1)

| Regel | Inhoud |
|---|---|
| R1 | Het profiel volgt uit de eerste keuze per situatie. De tweede keuze telt niet als extra bevestiging. |
| R2 | Elke aanpak komt in 8 van de 12 situaties als optie voor, in 5–6 dilemma's. |
| R3 | Eén profielnaam bij ≥ 4 eerste keuzes in ≥ 3 dilemma's. |
| R4 | Combinatienaam ("De onderzoekende koersgever") als de tweede aanpak ≥ 3 keer in ≥ 2 dilemma's terugkomt en beide samen ≥ 7 situaties beslaan. |
| R5 | Anders: "Jouw leiderschap verschilt per situatie", met per dilemma wat er gekozen is. |
| R6 | Wisselen krijgt geen waardering. Een uitspraak over tijdsdruk, nieuwe informatie of mandaat vraagt ≥ 2 van de 4 vergelijkbare situaties met dezelfde richting. |
| R7 | Kansen hebben een vaste aanleiding in de keuzes; rangorde = aantal onderbouwende situaties + vast gewicht voor de profieltypen. Een aantoonbare wissel krijgt een plek bij de drie. Minder dan 2 situaties = verkenningsvraag. |
| R8 | Geen normgroepen, percentielen of geschiktheidsoordelen. |

## Welke artikelen de 12 situaties onderbouwen

| # | Situatie | Dilemma | Verandering | Artikelen |
|---|---|---|---|---|
| 1 | Klachten na een nieuwe werkwijze | Doorpakken of onderzoeken | tijd | Los je het echte probleem op…; Onder druk wordt leiderschap smaller |
| 2 | Een voorstel waar niemand iets van zegt | Doorpakken of onderzoeken | informatie | Onder druk wordt leiderschap smaller; De vergadering was het eens, het team niet |
| 3 | Iedereen knikt | Relatie of spanning | mandaat | Waarom aardige teams gevaarlijk kunnen zijn; Inspraak zonder invloed kost vertrouwen |
| 4 | Twee collega's die elkaar ontwijken | Relatie of spanning | tijd | Een teamconflict begint met een gesprek dat niet wordt gevoerd; Waarom collega's verwachten dat de manager het gedoe oplost |
| 5 | Een overdracht tussen twee teams | Ingrijpen of bij team laten | tijd | Drie dagen vertraging…; Wanneer helpen omslaat in overnemen |
| 6 | Een voorstel dat morgen weg moet | Ingrijpen of bij team laten | informatie | Wanneer helpen omslaat in overnemen; Ondersteunen is iets anders dan redden |
| 7 | Steeds te laat aangeleverd | Aanspreken of werk onderzoeken | informatie | Te lang wachten met een moeilijk gesprek; Een lastig gesprek begint met een te snelle conclusie; Gedrag is nooit alleen van de persoon |
| 8 | Informatie die verloren gaat bij de overdracht | Aanspreken of werk onderzoeken | tijd | Waarom je team steeds dezelfde fouten herhaalt; Na een fout: voorkom een oordeel over het hele team; Gedrag is nooit alleen van de persoon |
| 9 | Nog een initiatief erbij | Prestatie of werkdruk | mandaat | Elk nieuw initiatief is ook een besluit over capaciteit; Als ieder goed idee meteen een deadline krijgt |
| 10 | Een collega valt langdurig uit | Prestatie of werkdruk | mandaat | Als één collega uitvalt…; Werkdruk is niet altijd het probleem |
| 11 | Een nieuw overleg halverwege | Vasthouden, bijstellen, stoppen | informatie | Stoppen is ook leiderschap; Waarom experimenteren essentieel is |
| 12 | Dezelfde lessen als vorig jaar | Vasthouden, bijstellen, stoppen | mandaat | Evalueren zonder te verbeteren; Waarom je team steeds dezelfde fouten herhaalt |

Het artikel over Buber ("Als een profiel of functie het beeld van een collega bepaalt") is gebruikt voor de toon van het rapport: een profiel mag een gesprek openen, niet afsluiten. Die tekst staat onderaan elk rapport.

## Hergebruikte onderdelen van de app

- **Inloggen en accounts**: dezelfde e-maillink/wachtwoord-login en `AppContext`.
- **Rollen**: de makers-lijst (`isAdmin` in de regels), naar het model van de `begeleiders`-lijst.
- **Vormgeving**: `app.css` (kleuren, kaarten, knoppen, licht/donker thema, `KompasDot`); eigen aanvullingen in `leiderschap.css`.
- **Experimenten en 30-dagencheck**: de praktijkproef start een experiment via `startExperiment` (collectie `experimenten`, strikt privé), met "dag x van 30" en de bestaande terugblik (`UITKOMSTEN`, `blikTerug`). De proef is zichtbaar op de rapportpagina, ook nu `KAN_VASTHOUDEN` op het Ik-scherm uit staat.
- **Testopzet**: `node --test` met dezelfde opbouw als de teamscan-tests; regelstests naar het model van `onderdelenRules`.
- **Teamscan/rapportages**: niet technisch hergebruikt — de teamscanrapporten zijn domeinscores per team, het kompas beschrijft keuzes van één persoon. Wel dezelfde uitgangspunten: vaste beslisregels, geen AI, print/pdf via de browser.

## Inhoudelijke aannames om met deelnemers te toetsen

1. **Herkenbaarheid**: zijn de 12 situaties herkenbaar voor leidinggevenden buiten zorg en dienstverlening (bijvoorbeeld techniek of onderwijs)?
2. **Gelijkwaardigheid van opties**: voelt geen van de vier opties als het "sociaal wenselijke" antwoord? Let vooral op de gespreksopener- en ruimtegever-opties.
3. **Eerste keuze als patroon**: is "wat zou je waarschijnlijk als eerste doen" een betere basis voor het profiel dan de keuze na de verandering?
4. **Drempels**: geven 4 van 12 (enkel type) en 7 van 12 (combinatie) een naam die deelnemers herkennen, of te vaak "verschilt per situatie"?
5. **Typen**: zijn de zes typen onderscheidend genoeg? Koersgever en prioriteitensteller, en werkontwerper en praktijkvernieuwer, liggen het dichtst bij elkaar.
6. **Veranderingen**: is één omstandigheid per situatie genoeg, en lezen deelnemers "minder tijd" ook echt als tijdsdruk?
7. **Kansen**: herkent de deelnemer de aanleiding bij kans 1, en is de proef binnen 30 dagen uitvoerbaar?
8. **Coachrol**: willen deelnemers delen met een coach, en wat heeft een coach nodig naast het rapport?

## Bronnen: wat is gebruikt en wat ontbreekt

- Map `Artikelen` (bureaublad): **140 PDF's** van mijnteamkompas.nl/inspiratie, alle met volledige tekst.
- CMS (`src/content/blog`): **143 artikelen met volledige tekst**. Alle 140 PDF's zijn aan een CMS-artikel gekoppeld; 3 CMS-artikelen hebben (nog) geen PDF: *AI bespaart tijd, waarom voelen we ons dan drukker?*, *Miyamoto Musashi, kijk naar het detail en het geheel* en *Adam Smith, de onpartijdige toeschouwer*.
- Daarmee is van alle artikelen de volledige tekst beschikbaar; er ontbreken geen bronnen voor de pilot. De eerdere telling van 89 volledige teksten is achterhaald.
- Voor de pilot zijn **25 artikelen** gebruikt (situaties, typen en rapport). Alle 140 PDF-teksten zijn ingelezen en per dilemma gescoord op thema; de best passende zijn volledig gelezen.
- De PDF-titels wijken soms af van de CMS-titel (SEO-titel tegenover artikeltitel). De tabel hieronder koppelt ze.

### Volledige inventaris

| CMS-artikel (slug) | PDF in map Artikelen | Woorden volledige tekst (CMS) | Gebruikt in pilot |
|---|---|---|---|
| aandacht-voor-de-verkeerde-mensen | Waarom de meeste aandacht naar de meest ontevreden collega gaat | 775 |  |
| aanwezig-maar-niet-verbonden | Iedereen was op kantoor. En toch sprak niemand elkaar | 729 |  |
| ai-maakt-onduidelijkheid-zichtbaar | AI maakt zichtbaar hoe onduidelijk organisaties eigenlijk zijn ingericht | 1343 |  |
| ai-verandert-ook-leiderschap | AI verandert niet alleen het werk, maar ook leiderschap | 894 |  |
| als-alles-bij-de-leidinggevende-terechtkomt | Als alles bij de leidinggevende terechtkomt | Mijn Teamkompas | 665 |  |
| als-een-collega-uitvalt-wordt-het-hele-team-geraakt | Als één collega uitvalt, wordt het hele team geraakt | 801 | ja |
| als-ieder-goed-idee-meteen-een-deadline-krijgt | Als ieder goed idee meteen een deadline krijgt | Mijn Teamkompas | 870 | ja |
| als-iedereen-zegt-dat-het-goed-gaat | Als iedereen zegt dat het goed gaat, moet je soms extra goed luisteren | 1269 |  |
| als-je-verklaring-het-zicht-belemmert | Weinig eigenaarschap in je team? Toets eerst je verklaring | 823 |  |
| altijd-bereikbaar-is-nog-geen-verbinding | Altijd bereikbaar is nog geen verbinding | Mijn Teamkompas | 907 |  |
| amerikaanse-daadkracht-botst-met-nederlandse-tegenspraak | Wanneer Amerikaanse daadkracht botst met Nederlandse tegenspraak | 1388 |  |
| begrijpen-geeft-meer-vrijheid-dan-onderdrukken | Frustratie als leidinggevende: uiten, wegdrukken of begrijpen? | 840 |  |
| betrokkenheid-stopt-niet-bij-je-eigen-team | Eigenaarschap voorbij je eigen team: wie merkt de gevolgen? | 476 |  |
| bouw-de-dijken-voor-de-storm | Je team voorbereiden op drukte, zolang het nog rustig is | 621 |  |
| collegas-meekrijgen-bij-verandering | Hoe krijg je collega's mee die moeite hebben met verandering? | 1585 |  |
| complexe-situatie-als-manager-aanpakken | Hoe pak je als manager een complexe situatie aan? | 1662 |  |
| de-afstand-tussen-een-functietitel-en-de-praktijk | Onduidelijke rollen in je team: van functietitel naar praktijk | 703 |  |
| de-finishlijn-bestaat-niet | De finishlijn bestaat niet, en dat verandert hoe je naar werk kijkt | 716 |  |
| de-impact-van-goedemorgen | De impact van één woord: goedemorgen | Mijn Teamkompas | 241 |  |
| de-laatste-twintig-minuten | Waarom goede voetbalteams pas in de laatste twintig minuten instorten | 1074 |  |
| de-leider-is-niet-het-belangrijkste | Mensgericht leidinggeven: het verschil blijkt als het iets kost | 690 |  |
| de-tweede-baan-die-niemand-ziet | De tweede baan die niemand ziet | Mijn Teamkompas | 780 |  |
| de-vergadering-was-het-eens-het-team-niet | De vergadering was het eens, het team niet | Mijn Teamkompas | 883 | ja |
| discussieren-met-de-werkelijkheid | Waarom discussiëren met de werkelijkheid een team geen stap verder brengt | 826 |  |
| drie-dagen-vertraging-of-drie-dagen-minder | Drie dagen vertraging, of drie dagen minder om het werk te doen | 772 | ja |
| duidelijk-zijn-zonder-terug-te-slaan | Duidelijk zijn zonder terug te slaan | Mijn Teamkompas | 755 |  |
| duidelijkheid-is-vriendelijker-dan-veel-ruimte | Waarom duidelijk leidinggeven soms vriendelijker is dan veel ruimte geven | 1196 |  |
| echte-inspraak-vraagt-invloed | Inspraak zonder invloed kost vertrouwen | Mijn Teamkompas | 750 | ja |
| een-gedachte-is-nog-geen-opdracht | Irritatie over een mail: reageren of eerst een vraag stellen? | 659 |  |
| een-goede-strategie-heeft-geen-vaste-vorm | Houvast geven terwijl je aanpak moet meebewegen | Mijn Teamkompas | 735 |  |
| een-goede-voorzitter-zorgt-niet-voor-alle-antwoorden | Een goede voorzitter zorgt niet voor alle antwoorden | 781 |  |
| een-lastig-gesprek-begint-vaak-met-een-te-snelle-conclusie | Een lastig gesprek begint vaak met een te snelle conclusie | 806 | ja |
| een-leider-die-om-zichzelf-kan-lachen | Een leider die om zichzelf kan lachen, maakt ruimte voor anderen | 514 |  |
| een-medewerker-is-meer-dan-een-functie | Als een profiel of functie het beeld van een collega bepaalt | 695 | ja |
| een-patroon-is-nog-geen-bewezen-oorzaak | Cijfers en gedrag: een patroon is nog geen oorzaak | 702 |  |
| een-team-groeit-niet-nadat-de-druk-voorbij-is | Een team groeit niet pas nadat de druk voorbij is | 450 |  |
| eerlijke-regels-ontwerp-je-zonder-je-eigen-positie-te-kennen | Eerlijke teamregels maken: een praktische leiderschapstest | 509 |  |
| eigenaarschap-vraagt-om-invloed | Meer eigenaarschap vragen zonder invloed te geven | 580 |  |
| elk-nieuw-initiatief-is-ook-een-besluit-over-capaciteit | Elk nieuw initiatief is ook een besluit over capaciteit | 504 | ja |
| ervaring-wordt-niet-vanzelf-een-les | Waarom je team steeds dezelfde fouten herhaalt | Mijn Teamkompas | 655 | ja |
| escaleren-is-hulp-organiseren | Escaleren is hulp organiseren, geen oordeel over je collega | 643 |  |
| evalueren-is-nog-geen-leren | Evalueren zonder te verbeteren: wanneer leert een team echt? | 761 | ja |
| expertise-kan-mogelijkheden-onzichtbaar-maken | Wanneer ervaring in een team blinde vlekken oplevert | 550 |  |
| flexibiliteit-vraagt-om-georganiseerde-verbondenheid | Flexibiliteit vraagt om bewust georganiseerde verbondenheid | 809 |  |
| formeel-een-team-maar-elkaar-niet-nodig | Wanneer collega's formeel een team zijn, maar elkaar niet nodig hebben | 1318 |  |
| gedrag-is-nooit-alleen-van-de-persoon | Waarom gedrag nooit alleen van de persoon is | Mijn Teamkompas | 946 | ja |
| geen-open-cultuur-met-gesloten-middelen | Je kunt geen open cultuur bouwen met gesloten middelen | 711 |  |
| generatiemanagement-is-gewoon-goed-leiderschap | Generatiemanagement, hoe voorkom je dat leeftijdsverschillen samenwerking in de weg staan? | 842 |  |
| goed-leiderschap-laat-ruimte | De beste leider is degene van wie het team zegt: dit hebben we zelf gedaan | 612 | ja |
| goed-werk-moet-passen-in-een-goed-leven | Goed werk moet passen in een goed leven | Mijn Teamkompas | 661 |  |
| goede-strategie-begint-voor-de-actie | Goede strategie begint vóór de actie | Mijn Teamkompas | 666 |  |
| goede-vragen-veranderen-meer-dan-adviezen | Waarom goede vragen meer veranderen dan goede adviezen | 961 |  |
| hard-werken-is-geen-richting | Waarom hard werken niet hetzelfde is als richting hebben | 685 |  |
| het-echte-probleem-of-het-zichtbare | Los je het echte probleem op, of alleen wat je aan de oppervlakte ziet? | 964 | ja |
| het-project-is-af-wie-zorgt-dat-het-blijft-werken | Het project is afgerond. Wie zorgt dat het blijft werken? | 818 |  |
| hoe-ai-ons-werk-verandert | Hoe AI en intelligente machines ons werk veranderen (en wat dat met ons doet) | 1408 |  |
| hoe-een-meningsverschil-een-teamconflict-wordt | Een teamconflict begint vaak met een gesprek dat niet wordt gevoerd | 1559 | ja |
| hoe-hoger-de-werkdruk-hoe-groter-de-verleiding-om-te-controleren | Hoe hoger de werkdruk, hoe groter de verleiding om te controleren | 491 |  |
| hoe-kan-een-jaargesprek-echt-waarde-toevoegen | Hoe kan een jaargesprek echt waarde toevoegen? | Mijn Teamkompas | 553 |  |
| hoe-lang-kan-werk-op-betrokkenheid-blijven-draaien | Hoe lang kan werk op betrokkenheid blijven draaien? | 723 |  |
| hoe-ziet-de-zorg-er-over-tien-jaar-uit | Hoe ziet de gezondheidszorg er over tien jaar uit? | 1111 |  |
| houvast-tijdens-onzekerheid | Waarom medewerkers tijdens onzekerheid minder behoefte hebben aan antwoorden dan aan houvast | 1323 |  |
| innovatie-loopt-vast-op-gedrag | Waarom innovatie vaak vastloopt op gedrag, niet op techniek | 912 |  |
| je-daden-bepalen-wie-je-wordt | Het moeilijke gesprek blijven uitstellen als leidinggevende | 759 |  |
| je-mag-zelf-beslissen-maar-kun-je-het-ook | Je team krijgt alle ruimte en er gebeurt weinig | Mijn Teamkompas | 685 |  |
| jouw-perspectief-is-niet-de-werkelijkheid | Jouw perspectief is niet de werkelijkheid zelf | Mijn Teamkompas | 769 |  |
| leiderschapslessen-van-oude-filosofen | Zeven leiderschapslessen van oude filosofen die nog steeds werken | 1146 |  |
| leidinggeven-aan-een-groot-team | Hoe stuur je als manager een team van 40 collega's succesvol aan? | 719 |  |
| luisteren-wordt-moeilijker-zodra-je-het-oneens-bent | Waarom luisteren moeilijker wordt zodra je het ergens niet mee eens bent | 1347 |  |
| maatwerk-in-werktijden | Maatwerk in werktijden, zonder de bedrijfsvoering uit het oog te verliezen | 740 |  |
| manager-worden-van-je-eigen-groep | Manager worden van je eigen groep | Mijn Teamkompas | 987 |  |
| mannelijke-en-vrouwelijke-leiders | Mannelijke en vrouwelijke leiders: gaat het om geslacht of om leiderschap? | 702 |  |
| medemenselijkheid-begint-bij-handelen | Medemenselijkheid begint pas wanneer je ernaar handelt | 941 |  |
| mensen-zijn-meer-dan-hun-bijdrage | Als je steeds dezelfde collega om hulp vraagt | Mijn Teamkompas | 687 |  |
| niemand-verantwoordelijk-voor-het-geheel | Wat er gebeurt als niemand zich verantwoordelijk voelt voor het geheel | 1555 |  |
| niemand-wil-de-rekening-betalen | Niemand wil de rekening betalen | Mijn Teamkompas | 652 |  |
| onder-druk-wordt-leiderschap-smaller | Onder druk wordt leiderschap zichtbaar, en tegelijk een stuk smaller | 913 | ja |
| ondersteunen-is-iets-anders-dan-redden | Ondersteunen is iets anders dan redden | Mijn Teamkompas | 1044 | ja |
| onmisbare-medewerker-als-risico | Waarom onmisbare medewerkers een risico kunnen worden voor het team | 1507 |  |
| ontwerp-het-werk-van-morgen-met-de-mensen-van-vandaag | Ontwerp het werk van morgen met de mensen van vandaag | 883 |  |
| oog-voor-vandaag-en-morgen-als-manager | Hoe houd je als manager oog voor vandaag én morgen? | 597 |  |
| organisatie-tegen-slecht-leiderschap | Een goede organisatie moet ook tegen slecht leiderschap kunnen | 758 |  |
| psychologische-veiligheid-team | Psychologische veiligheid in een team, wat het is en hoe je het vergroot | 352 |  |
| relationele-intelligentie | Relationele intelligentie, beter samenwerken begint bij wat er tussen mensen gebeurt | 812 |  |
| samenwerken-zonder-gezamenlijke-baas | Samenwerken zonder gezamenlijke baas | Mijn Teamkompas | 609 |  |
| samenwerking-verslechtert-onder-druk | Waarom samenwerking juist verslechtert wanneer we elkaar het hardst nodig hebben | 1291 |  |
| sociale-veiligheid-is-de-basis-van-een-afdeling | Sociale veiligheid op je afdeling: wat je als leidinggevende doet | 970 |  |
| status-boven-samenwerking | Waarom goede zorg stokt wanneer status belangrijker wordt dan samenwerking | 887 |  |
| stoppen-is-ook-leiderschap | Stoppen is ook leiderschap | Mijn Teamkompas | 818 | ja |
| strategisch-leiderschap-in-de-praktijk | Waarom een goede strategie zo vaak blijft steken in de presentatie | 651 |  |
| te-lang-wachten-met-een-moeilijk-gesprek | Waarom leidinggevenden te lang wachten met een moeilijk gesprek | 1218 | ja |
| teambuilding-werkt-niet-zonder-basis | Waarom teambuilding niet werkt als de basis ontbreekt | 719 |  |
| thuiswerken-of-op-kantoor | Thuiswerken of op kantoor: een vraagstuk zonder ideale oplossing | 1126 |  |
| toets-je-keuze-alsof-iedereen-haar-zou-volgen | Toezeggingen doen om een lastig gesprek af te ronden | 608 |  |
| van-functieomschrijving-naar-talent | Waarom slimme organisaties minder sturen op functieomschrijvingen en meer op talenten | 800 |  |
| veel-afstemmen-en-toch-langs-elkaar-heen | Waarom teams alles met elkaar afstemmen en toch langs elkaar heen werken | 1141 |  |
| verandering-begint-niet-met-uitleggen | Waarom verandering niet begint met beter uitleggen | 824 |  |
| vergrijzing-en-samenwerken-met-robots | Nederland vergrijst. Waarom werken we nog niet vanzelfsprekend samen met robots? | 635 |  |
| verhalen-vertellen-als-managementvaardigheid | Waarom verhalen vertellen een van de sterkste managementvaardigheden is | 820 |  |
| verschil-is-geen-probleem | Verschil is geen probleem dat moet worden opgelost | 923 |  |
| verschuil-je-niet-achter-je-rol | Zo ben ik nu eenmaal: als een rol het gesprek afsluit | 640 |  |
| vertrouwen-groeit-wanneer-de-meetlat-zichtbaar-is | Vertrouwen in je team: maak je criteria zichtbaar | 781 |  |
| voor-wie-werkt-jouw-leiderschap | Voor wie werkt jouw leiderschap? | Mijn Teamkompas | 590 |  |
| voorbeeldgedrag-versus-kernwaarden | Waarom voorbeeldgedrag belangrijker is dan kernwaarden aan de muur | 1160 |  |
| voorkom-de-tweede-pijl | Na een fout: voorkom een oordeel over het hele team | 609 | ja |
| vragen-voor-de-dagstart-met-het-mt | Dagstart met het MT: welke vragen maken het verschil? | 1357 |  |
| waarheid-verandert-als-de-manager-binnenkomt | Waarom de waarheid verandert zodra de manager binnenkomt | 1286 |  |
| waarom-aardige-teams-gevaarlijk-kunnen-zijn | Waarom aardige teams gevaarlijk kunnen zijn | Mijn Teamkompas | 916 | ja |
| waarom-collegas-verwachten-dat-de-manager-het-oplost | Waarom collega's verwachten dat de manager het gedoe oplost | 1241 | ja |
| waarom-de-beste-kpis-niet-door-het-management-worden-bedacht | Waarom de beste KPI's niet door het management worden bedacht | 624 |  |
| waarom-diversiteit-positief-werkt-voor-het-teamresultaat | Waarom diversiteit positief werkt voor het teamresultaat | 903 |  |
| waarom-een-goed-team-niet-zonder-conflicten-kan | Waarom een goed team niet zonder conflicten kan | Mijn Teamkompas | 1217 | ja |
| waarom-een-goed-voornemen-na-twee-weken-verdwijnt | Waarom een goed voornemen na twee weken verdwijnt | 660 |  |
| waarom-een-onmogelijk-doel-soms-precies-is-wat-een-team-nodig-heeft | Waarom een onmogelijk doel soms precies is wat een team nodig heeft | 578 |  |
| waarom-experimenteren-essentieel-is-voor-betere-samenwerking | Waarom experimenteren essentieel is voor betere samenwerking | 703 | ja |
| waarom-generaties-anders-met-verandering-omgaan | Waarom de ene generatie anders met verandering lijkt om te gaan dan de andere | 762 |  |
| waarom-informele-leiders-verandering-bepalen | Waarom de informele leider vaak belangrijker is dan de manager tijdens verandering | 847 |  |
| waarom-innovatie-en-creativiteit-belangrijker-worden | Waarom innovatie en creativiteit steeds belangrijker worden | 1262 |  |
| waarom-jonge-werknemers-nooit-helemaal-offline-zijn | Waarom jonge werknemers nooit helemaal offline zijn | 1429 |  |
| waarom-kiezen-de-meeste-mensen-voor-de-roltrap | Waarom kiezen de meeste mensen voor de roltrap? | Mijn Teamkompas | 575 |  |
| waarom-manager-worden-niet-meer-vanzelf-de-volgende-stap-is | Waarom manager worden niet meer vanzelf de volgende carrièrestap is | 621 |  |
| waarom-missen-we-ons-werk-pas-als-het-er-niet-meer-is | Waarom missen we ons werk pas als het er niet meer is? | 392 |  |
| waarom-niemand-de-uitkomsten-van-het-mto-herkent | Waarom herkent niemand de uitkomsten van het medewerkerstevredenheidsonderzoek? | 810 |  |
| waarom-ogsm-vaak-niet-werkt | Waarom OGSM in veel organisaties niet werkt (en hoe het wél een kompas wordt) | 647 |  |
| waarom-teamleden-het-lastig-vinden-als-anderen-een-project-trekken | Waarom teamleden het lastig vinden als anderen een project trekken | 680 |  |
| waarom-vacatures-niet-ingevuld-raken | Waarom krijg je vacatures niet ingevuld terwijl er zoveel mensen zoeken? | 636 |  |
| waarom-ziekteverzuim-zo-moeilijk-omlaag-te-houden-is | Waarom het zo moeilijk is om ziekteverzuim omlaag te houden | 635 |  |
| wacht-niet-tot-alles-af-is | Wachten tot het rustiger wordt: uitstel als leidinggevende | 727 |  |
| wanneer-helpen-omslaat-in-overnemen | Wanneer helpen omslaat in overnemen | Mijn Teamkompas | 1934 | ja |
| wat-anderen-van-ons-denken | Waarom we ons zo druk maken om wat anderen van ons denken | 812 |  |
| wat-betekent-het-als-je-procesverantwoordelijk-bent | Wat betekent het eigenlijk als je procesverantwoordelijk bent? | 876 |  |
| wat-je-meet-vormt-hoe-mensen-werken | KPI's en dashboards: wat je meet, stuurt gedrag | Mijn Teamkompas | 626 |  |
| wat-je-openlaat-maakt-het-geheel-bruikbaar | Een overleg voorbereiden waarin de echte vraag ruimte krijgt | 631 |  |
| wat-verstaan-we-onder-proactiviteit | Wat verstaan we eigenlijk onder proactiviteit? | Mijn Teamkompas | 939 |  |
| weet-jouw-team-waar-het-naartoe-beweegt | Weet jouw team eigenlijk waar het naartoe beweegt? | 831 |  |
| werk-en-prive-in-balans | Hoe zorg je voor een goede balans tussen werk en privé? | 1052 |  |
| werkdruk-of-onduidelijkheid | Werkdruk is niet altijd het probleem: vaak is onduidelijkheid de echte energielek | 904 | ja |
| werkelijke-macht-ontstaat-tussen-mensen | Besluiten die steeds druk nodig hebben: controle of draagvlak? | 743 |  |
| wie-bepaalt-hoe-jouw-werk-er-straks-uitziet | Wie bepaalt hoe jouw werk er straks uitziet? | Mijn Teamkompas | 809 |  |
| wie-maakt-er-ruimte-voor-het-echte-werk | Wie maakt er ruimte voor het echte werk? | Mijn Teamkompas | 631 |  |
| ai-bespaart-tijd-waarom-voelen-we-ons-drukker | (geen PDF) | 748 |  |
| kijk-naar-het-detail-en-het-geheel | (geen PDF) | 534 |  |
| de-onpartijdige-toeschouwer | (geen PDF) | 601 |  |
