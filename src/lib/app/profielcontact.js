// De e-mailadressen bij de toegevoegde profielen.
//
// Een facilitator zet de Insights-rapporten van een team klaar als profielen,
// vaak weken voordat die mensen zelf inloggen. Op dat moment is er nog geen
// account om een profiel aan te koppelen, en na de introductie zit iedereen al
// in de app -- dan is het te laat om het nog ongemerkt te regelen.
//
// Met het e-mailadres erbij kan het wél vooraf. Wie inlogt wordt op de server
// herkend aan het adres uit zijn inlogbewijs, en krijgt zijn eigen twaalf
// punten in plaats van een leeg formulier.
//
// Hier staat alleen het lezen van wat de facilitator plakt. Het bewaren staat
// in opslag.js, het herkennen in functions/profielclaim.js.

/** Een adres zoals we het vergelijken: zonder hoofdletters en spaties eromheen. */
export function adressleutel(adres) {
  return String(adres || "").trim().toLowerCase();
}

/**
 * Lijkt dit op een e-mailadres?
 *
 * Expres ruim. Een adres dat hier doorheen komt en niet bestaat, levert
 * hoogstens een profiel op dat nooit wordt opgehaald; een geldig adres dat we
 * hier weigeren, kost de facilitator een zoektocht naar wat er mis is.
 */
export function lijktOpAdres(adres) {
  const a = adressleutel(adres);
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a);
}

/**
 * Wat er in het plakveld staat, uit elkaar gehaald.
 *
 * Elf adressen één voor één bij elf profielen invullen is elf keer een kaart
 * openklappen. Ze staan bij de facilitator al in een lijst, een mail of een
 * spreadsheet, dus hier mag hij die lijst gewoon plakken.
 *
 * Eén regel per persoon, naam en adres gescheiden door een puntkomma, een
 * komma, een tab of een stel spaties. Regels zonder adres worden overgeslagen
 * zonder klacht: een kopregel of een lege regel hoort geen fout te zijn.
 *
 * @returns {{regels: Array<{naam: string, adres: string, geldig: boolean}>}}
 */
export function leesAdreslijst(tekst) {
  const regels = [];
  String(tekst || "").split(/\r?\n/).forEach((ruw) => {
    const regel = ruw.trim();
    if (!regel) return;

    // Het adres is het stuk met een apenstaartje; de rest is de naam. Zo maakt
    // het niet uit of iemand "Naam; adres" of "adres, Naam" plakt, en ook niet
    // welk scheidingsteken zijn spreadsheet gebruikt.
    const stukken = regel.split(/[;,\t]|\s{2,}/).map((d) => d.trim()).filter(Boolean);
    const losse = stukken.length > 1 ? stukken : regel.split(/\s+/).map((d) => d.trim());

    const adres = losse.find((d) => d.includes("@")) || "";
    const naam = losse.filter((d) => d !== adres).join(" ").trim();

    if (!adres) return;
    regels.push({ naam, adres: adressleutel(adres), geldig: lijktOpAdres(adres) });
  });
  return { regels };
}

/**
 * Welke geplakte regel bij welk profiel hoort.
 *
 * Dezelfde regel als bij het koppelen van een profiel aan een account: eerst
 * de volledige naam, dan voornaam plus initiaal, dan de voornaam alleen -- en
 * die laatste alleen als hij in dit team niemand anders kan aanwijzen. Wat
 * niet thuis te brengen is komt apart terug, zodat het op het scherm kan staan
 * in plaats van stil te verdwijnen.
 *
 * @param {object[]} profielleden
 * @param {object[]} regels uit leesAdreslijst
 * @param {Function} sleutelVan naamsleutel
 * @param {Function} voornaamVan voornaamsleutel
 * @param {Function} [initiaalVan] initiaalsleutel
 */
export function koppelAdressen({ profielleden = [], regels = [], sleutelVan, voornaamVan, initiaalVan = null }) {
  const bruikbaar = regels.filter((r) => r.geldig);

  const bouw = (lijst, van) => {
    const kaart = new Map();
    lijst.forEach((item) => {
      const sleutel = van(item.naam);
      if (!sleutel) return;
      kaart.set(sleutel, kaart.has(sleutel) ? null : item);
    });
    return kaart;
  };

  const opNaam = bouw(bruikbaar, sleutelVan);
  const opInitiaal = initiaalVan ? bouw(bruikbaar, initiaalVan) : new Map();
  const opVoornaam = bouw(bruikbaar, voornaamVan);
  const profielVoornamen = bouw(profielleden, voornaamVan);

  const paren = [];
  const zonder = [];
  const gebruikt = new Set();

  (profielleden || []).forEach((pl) => {
    if (!pl || !pl.id) return;
    const sleutel = sleutelVan(pl.naam);
    const voornaam = voornaamVan(pl.naam);
    const initiaal = initiaalVan ? initiaalVan(pl.naam) : "";

    let regel = opNaam.get(sleutel);
    let dubbel = opNaam.has(sleutel) && regel === null;

    // "Jacqueline O." en "Jacqueline Overduin": op de volledige naam matcht
    // dat niet en op de voornaam alleen zijn het er twee.
    if (!regel && !dubbel && initiaal) {
      regel = opInitiaal.get(initiaal);
      dubbel = opInitiaal.has(initiaal) && regel === null;
    }

    if (!regel && !dubbel && voornaam && profielVoornamen.get(voornaam) !== null) {
      regel = opVoornaam.get(voornaam);
      dubbel = opVoornaam.has(voornaam) && regel === null;
    }

    if (regel) {
      paren.push({ profiel: pl, adres: regel.adres });
      gebruikt.add(regel);
    } else {
      zonder.push({ profiel: pl, reden: dubbel ? "Meer dan één regel past hierbij." : "Geen regel met deze naam." });
    }
  });

  // Regels die nergens bij pasten: meestal een naam die net anders geschreven
  // is dan bij het profiel. Die hoort de facilitator te zien, want anders
  // denkt hij dat alles gelukt is.
  const over = bruikbaar.filter((r) => !gebruikt.has(r));
  const ongeldig = regels.filter((r) => !r.geldig);

  return { paren, zonder, over, ongeldig };
}

/**
 * De adressen die al bewaard zijn, terug als lijst om te bewerken.
 *
 * Het tekstvak begon leeg, ook als er al adressen stonden. Wie dan zijn lijst
 * aanvulde, moest alles opnieuw plakken en kon niet zien wat er al was -- en
 * zes van de elf ziet eruit als "gelukt" zolang je het totaal niet kent. De
 * schrijfwijze is dezelfde die leesAdreslijst verwacht, zodat wat eruit komt
 * er zo weer in kan.
 */
export function adreslijstTekst({ profielleden = [], contacten = {} } = {}) {
  return profielleden
    .filter((p) => contacten[p.id])
    .map((p) => `${p.naam}; ${contacten[p.id]}`)
    .join("\n");
}

/** De profielen waar nog geen adres bij staat, in dezelfde volgorde. */
export function profielenZonderAdres({ profielleden = [], contacten = {} } = {}) {
  return profielleden.filter((p) => !contacten[p.id]);
}
