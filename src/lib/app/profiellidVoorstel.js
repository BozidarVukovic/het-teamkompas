/* ═════════════════════════ een toegevoegd profiel aan een teamlid koppelen

   Een facilitator heeft vaak de Insights-rapporten van een team al in huis en
   zet ze als toegevoegd profiel in de omgeving, zodat het team meteen advies
   kan vragen. Zo'n profiel hangt aan een naam, niet aan een account.

   Logt die collega later zelf in, dan staat hij er twee keer: één keer als lid
   met een leeg profiel en één keer als het profiel dat de facilitator invoerde.
   En hem wordt niets gevraagd -- er is geen weg waarlangs die twee elkaar
   vinden. Tot nu toe was het enige antwoord: het rapport nog een keer
   uploaden, nu als voorstel. Dat is tweemaal hetzelfde werk voor gegevens die
   er al staan.

   Hier wordt dat één handeling. De facilitator wijst aan bij wie het profiel
   hoort, en het gaat als voorstel klaar te staan.

   Wat NIET verandert, en dat is het hele punt van een voorstel: er wordt nog
   steeds niets in andermans profiel geschreven. Het blijft een voorstel dat
   alleen die persoon kan overnemen, en bij het overnemen loopt hij elk punt
   zelf na. Een profiel dat een ander invulde, blijft een profiel dat een ander
   invulde tot de eigenaar het bevestigt. */

/** De velden die een voorstel nodig heeft, staan in `insights` van het profiel. */
export function kanKlaarzetten(profiellid) {
  const pl = profiellid || {};
  const kleur = pl.insights && pl.insights.voorkeurskleur;
  if (!kleur) {
    return {
      kan: false,
      reden:
        "Bij dit profiel is geen voorkeurskleur bewaard. Dat gebeurde bij profielen "
        + "van voor die werd opgeslagen. Upload het Insights-rapport opnieuw bij de "
        + "collega zelf; dan staat het meteen goed klaar.",
    };
  }
  return { kan: true, reden: "" };
}

/**
 * Het voorstel en de eigen woorden die uit een toegevoegd profiel komen.
 *
 * Het voorstel draagt alleen de kleuren: bij het overnemen leidt de app de
 * twaalf kenmerken daar zelf weer uit af, net als bij een upload. De kenmerken
 * uit het toegevoegde profiel gaan dus bewust niet mee -- die zijn al eens
 * afgeleid, en nog een keer kopiëren levert twee bronnen op die uit elkaar
 * kunnen lopen.
 *
 * Wat de facilitator zelf bij het profiel schreef gaat apart mee, als
 * handleidingvoorstel. Dat zijn geen afgeleide kenmerken maar woorden, en die
 * horen in de hand-in-handleiding thuis.
 *
 * @returns {{voorstel: object, secties: object}|null}
 */
export function voorstelUitProfiellid(profiellid) {
  const pl = profiellid || {};
  if (!kanKlaarzetten(pl).kan) return null;

  const secties = {};
  (Array.isArray(pl.handleiding) ? pl.handleiding : []).forEach((s) => {
    if (!s || !s.sectieId) return;
    const tekst = String(s.tekst || "").trim();
    if (tekst) secties[s.sectieId] = tekst;
  });

  return {
    voorstel: {
      voorkeurskleur: pl.insights.voorkeurskleur,
      tweedeKleur: pl.insights.tweedeKleur || null,
      // Het wiel en de tekstfragmenten uit het rapport worden bij een
      // toegevoegd profiel niet bewaard; een voorstel mag ze missen.
      type: null,
      teksten: {},
      // Wist de beheerder de functie al, dan gaat die mee. Zo hoeft de collega
      // bij het overnemen niet in te typen wat er al staat.
      functie: pl.functie || "",
    },
    secties,
  };
}

/** Wie in dit team een voorstel kan krijgen: leden met een account. */
export function mogelijkeOntvangers(leden = [], begeleiderRol = "begeleider") {
  return (Array.isArray(leden) ? leden : [])
    .filter((l) => l && l.uid && l.rol !== begeleiderRol)
    .map((l) => ({ uid: l.uid, naam: l.naam || "Naamloos" }))
    .sort((a, b) => a.naam.localeCompare(b.naam));
}

/**
 * Wat er daarna op het scherm hoort te staan.
 *
 * Het toegevoegde profiel blijft bestaan tot de collega het voorstel heeft
 * overgenomen. Meteen weggooien zou het team zijn advies afnemen op het moment
 * dat er nog niets voor in de plaats is gekomen.
 */
export function boodschapNaKlaarzetten(naam, aantalSecties) {
  const wie = naam || "deze collega";
  const woorden = aantalSecties > 0
    ? ` De eigen woorden bij dit profiel staan apart klaar als concept voor ${wie}s handleiding.`
    : "";
  return `Klaargezet voor ${wie}.${woorden} Zodra ${wie} het heeft overgenomen, kun je dit `
    + "toegevoegde profiel verwijderen; tot die tijd blijft het advies erop werken.";
}
