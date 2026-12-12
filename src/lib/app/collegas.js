// De mensen in je team over wie je advies kunt vragen.
//
// Twee soorten door elkaar: teamgenoten met een eigen account, en profielen die
// een beheerder heeft toegevoegd op basis van een Insights-rapport. Voor de
// advieslogica maakt dat niets uit — over allebei valt evengoed iets te zeggen
// — maar in beeld moet het verschil wel te zien zijn, dus staat het erbij.
//
// Eén plek, zodat het startscherm en "Samenwerken met..." dezelfde mensen in
// dezelfde volgorde tonen. Stonden ze los, dan kon je op het ene scherm iemand
// zien die op het andere ontbrak.
//
// Wie het team begeleidt staat er niet bij. Die is er om het team op te zetten,
// niet om erin samen te werken — en hij deelt met dit team ook niets. Zonder
// deze uitzondering staat de facilitator tussen de mensen van zijn klant.

import { doetMee } from "./teamrollen.js";

/**
 * Een naam zoals we hem vergelijken.
 *
 * Zonder hoofdletters, zonder accenten en zonder leestekens. Alle drie om
 * dezelfde reden: dezelfde persoon wordt op twee plekken net anders
 * opgeschreven, en dan hoort de app dat te zien in plaats van de koppeling
 * te laten vallen. Een profiel heet "Stephanie" en de lijst zegt "Stéphanie";
 * iemand plakt "Tessa: tessa@..." en de dubbele punt plakt aan haar naam.
 */
export function naamsleutel(naam) {
  return String(naam || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    // Punten en dubbele punten verdwijnen; koppeltekens en apostrofs blijven,
    // want die horen in een naam thuis (Anne-Marie, d'Hondt).
    .replace(/[.,:;!?]/g, " ")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

/**
 * Het eerste woord van een naam, om op terug te vallen.
 *
 * Een facilitator typt bij een Insights-rapport vaak alleen de voornaam in --
 * "Dennis", "Anouk" -- terwijl diezelfde persoon zich met "Dennis Gordon"
 * aanmeldt. Exact vergelijken vindt die twee nooit, en dan lijkt het alsof er
 * niets te koppelen valt.
 *
 * Een voornaam alleen is zwakker bewijs dan een volledige naam, dus hij telt
 * alleen waar hij in dit team niemand anders kan aanwijzen. Twee Jacquelines
 * leveren geen koppeling op, en dat hoort ook niet.
 */
export function voornaamsleutel(naam) {
  return naamsleutel(naam).split(" ")[0] || "";
}

/**
 * Voornaam plus de eerste letter van wat erachter staat.
 *
 * Een facilitator die twee Jacquelines in een team heeft, typt bij de
 * profielen "Jacqueline O." en "Jacqueline T.". De accounts heten "Jacqueline
 * Overduin" en "Jacqueline Trompetter". Op de volledige naam matcht dat niet
 * en op de voornaam alleen zijn het er twee -- precies het geval waarvoor die
 * afkorting bedoeld was, en precies het geval waarin we hem lieten vallen.
 *
 * Leeg als er niets achter de voornaam staat; dan zegt deze sleutel niets
 * meer dan de voornaam zelf en hoort hij niet mee te tellen.
 */
export function initiaalsleutel(naam) {
  const delen = naamsleutel(naam).split(" ").filter(Boolean);
  if (delen.length < 2) return "";
  // Tussenvoegsels zeggen niets over wie het is: "Irene van der Wielen" en
  // "Irene W." horen bij elkaar te komen.
  const tussen = ["van", "de", "der", "den", "het", "ten", "ter", "te", "du", "le", "la"];
  const achter = delen.slice(1).find((d) => !tussen.includes(d));
  return achter ? `${delen[0]} ${achter[0]}` : "";
}

/**
 * Hetzelfde mens, twee keer in de lijst.
 *
 * Een facilitator zet de Insights-rapporten van een team als toegevoegd
 * profiel klaar, zodat er meteen advies te vragen is. Logt zo iemand later
 * zelf in, dan staat hij er twee keer: als lid met een eigen account en als
 * het profiel dat de facilitator invoerde. In het keuzescherm zag je dan twee
 * keer dezelfde naam, zonder enig verschil ertussen.
 *
 * Het toegevoegde profiel blijft bestaan -- dat is met opzet, zie
 * profiellidVoorstel.js: weggooien voordat de collega zijn voorstel heeft
 * overgenomen, neemt het team zijn advies af. Maar in de lijst hoort het
 * account voor te gaan: dat zijn de woorden van de persoon zelf, en het
 * profiel is een afleiding die een ander maakte.
 *
 * Eerst op `voorgesteldAan`: de uid die de facilitator aanwees toen hij het
 * profiel als voorstel klaarzette. Dat is het echte antwoord en het kan niet
 * misgaan. Profielen van vóór dat veld, en profielen die nooit zijn
 * klaargezet, vallen terug op de naam. Twee verschillende mensen die precies
 * hetzelfde heten zou die terugval misverstaan, en daarom staat het ook in het
 * beheerscherm, met de naam erbij.
 */
export function dubbeleNamen({ leden = [], profielleden = [], eigenUid = null } = {}) {
  const meedoende = (leden || []).filter((l) => l && l.uid && l.uid !== eigenUid && doetMee(l));
  const uids = new Set(meedoende.map((l) => l.uid));
  const namen = new Set(meedoende.map((l) => naamsleutel(l.naam)).filter(Boolean));

  return (profielleden || [])
    .filter((pl) => {
      if (!pl || !pl.id) return false;
      // Is het profiel aan iemand gekoppeld, dan telt alleen die koppeling.
      // Een profiel dat voor een ander is klaargezet, hoort niet weg te vallen
      // omdat het toevallig een naamgenoot heeft.
      if (pl.voorgesteldAan) return uids.has(pl.voorgesteldAan);
      return namen.has(naamsleutel(pl.naam));
    })
    .map((pl) => pl.id);
}

export function collegasVan({ leden = [], gedeeld = {}, profielleden = [], eigenUid = null } = {}) {
  const dubbel = new Set(dubbeleNamen({ leden, profielleden, eigenUid }));
  const echt = (leden || [])
    .filter((l) => l && l.uid && l.uid !== eigenUid && doetMee(l))
    .map((l) => ({
      ...l,
      sleutel: l.uid,
      doorBeheerder: false,
      kenmerken: ((gedeeld || {})[l.uid] || {}).kenmerken || [],
      // Wat iemand in eigen woorden schreef en met dit team deelde. Het advies
      // citeert daaruit; zie regels.js.
      handleiding: ((gedeeld || {})[l.uid] || {}).handleiding || [],
    }));

  const toegevoegd = (profielleden || [])
    .filter((pl) => pl && pl.id && !dubbel.has(pl.id))
    .map((pl) => ({
      uid: pl.id,
      sleutel: pl.id,
      naam: pl.naam,
      doorBeheerder: true,
      toegevoegdDoorNaam: pl.toegevoegdDoorNaam,
      kenmerken: pl.kenmerken || [],
      // Bij een toegevoegd profiel kan een beheerder tekst hebben overgenomen
      // uit een teamsessie: woorden die die persoon zelf schreef, maar niet in
      // de app heeft bevestigd. Staat er niets, dan blijft het leeg.
      handleiding: pl.handleiding || [],
    }));

  return [...echt, ...toegevoegd]
    .map((c) => ({ ...c, punten: (c.kenmerken || []).length }))
    .sort((a, b) => String(a.naam || "").localeCompare(String(b.naam || ""), "nl"));
}

/**
 * Eén regel onder een naam: wie het is en wat er van diegene bekend is.
 *
 * De functie staat vooraan als iemand er een heeft ingevuld. Hij zegt vanuit
 * welke rol iemand meedoet, en dat is bruikbaarder dan een aantal.
 */
export function collegaInEenZin(collega) {
  if (!collega) return "";

  const delen = [];
  if (collega.functie) delen.push(collega.functie);

  if (collega.punten === 0) {
    delen.push("Heeft nog niets gedeeld");
  } else {
    const punten = `${collega.punten} ${collega.punten === 1 ? "punt" : "punten"}`;
    delen.push(
      collega.doorBeheerder
        ? `${punten} · toegevoegd door ${collega.toegevoegdDoorNaam || "een beheerder"}`
        : `${punten} gedeeld`
    );
  }

  return delen.join(" · ");
}

/**
 * Wat iemand deelt, in twee woorden.
 *
 * De regel hierboven is geschreven voor een lijst met volle breedte ("Teamleider
 * \u00b7 9 punten gedeeld"). Onder een gezicht in een raster van vier is daar geen
 * plek voor, en de functie zegt daar ook niets: je ziet de persoon al. Wat je
 * daar wel moet weten is of er iets te halen valt.
 *
 * @param {object} collega
 * @returns {string}
 */
export function kortGedeeld(collega) {
  if (!collega) return "";
  if (collega.punten === 0) return "nog niets";
  return `${collega.punten} gedeeld`;
}

/**
 * Dezelfde regels, maar leeg gemaakt zodra ze voor iedereen hetzelfde zijn.
 *
 * Op het scherm waar je kiest over wie het gaat, hoort onder een naam te staan
 * wat die persoon van de anderen onderscheidt. Komen alle profielen uit
 * hetzelfde Insights-rapport en zijn ze door dezelfde beheerder toegevoegd, dan
 * staat er negen keer "12 punten · toegevoegd door Bozidar" en heb je er niets
 * aan. Doet er één echt teamlid mee, dan verschilt de regel weer en komt hij
 * vanzelf terug.
 *
 * Uitzondering: "Heeft nog niets gedeeld" blijft altijd staan. Dat is geen
 * onderscheid maar een waarschuwing -- het zegt dat er weinig advies uit gaat
 * komen. Die weglaten omdat hij voor iedereen geldt, verbergt precies het geval
 * waarin je hem het hardst nodig hebt.
 *
 * @param {object[]} collegas
 * @returns {string[]} even lang als de invoer, in dezelfde volgorde
 */
export function onderscheidendeZinnen(collegas = []) {
  const zinnen = collegas.map((c) => collegaInEenZin(c));

  const iemandDeeltNiets = collegas.some((c) => c && c.punten === 0);
  if (iemandDeeltNiets) return zinnen;

  return new Set(zinnen).size <= 1 ? zinnen.map(() => "") : zinnen;
}
