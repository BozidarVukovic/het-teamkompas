// De gedeelde toestand van de samenwerkomgeving.
//
// Eén plek waar bekend is wie er is ingelogd, van welke teams die persoon lid
// is, welke kenmerken er van hem of haar bekend zijn en wat er per team
// gedeeld wordt. Componenten halen alles hiervandaan en praten zelf nooit met
// Firestore.

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  isSignInWithEmailLink,
  onAuthStateChanged,
  signInWithEmailLink,
  signInWithCustomToken,
  signOut,
} from "firebase/auth";
import { getFunctions, httpsCallable } from "firebase/functions";
import { logInMetFaceid, vergeetFaceidOpDitToestel } from "./faceid";
import { wachtOpAanmelding } from "./wachttijd";
import { haalInstellingen, zetOnderdeel } from "./onderdelenOpslag";
import { auth } from "../firebase";
import { kenmerkenUitInsights } from "./insights";
import {
  haalHandleidingvoorstel,
  haalVoorstel,
  verwijderHandleidingvoorstel,
  verwijderVoorstel,
} from "./voorstellen";
import { claimProfiel } from "./profielclaim";
import { BEGELEIDER } from "./teamrollen";
import {
  bewaarInsights as bewaarInsightsInDb,
  bewaarProfielteksten,
  bewaarKenmerk as bewaarKenmerkInDb,
  bewaarKenmerken as bewaarKenmerkenInDb,
  bewaarSectie as bewaarSectieInDb,
  bewaarAfspraak as bewaarAfspraakInDb,
  bewaarReflectie as bewaarReflectieInDb,
  blikTerug as blikTerugInDb,
  haalAfspraken,
  haalEigenAdviessessies,
  haalEigenExperimenten,
  haalEigenReflecties,
  haalEigenRollen,
  haalGebruiker,
  startExperiment as startExperimentInDb,
  verwijderAfspraak as verwijderAfspraakInDb,
  haalGedeeldVanTeam,
  haalProfielleden,
  haalTeam,
  haalTeamleden,
  haalHandleiding,
  haalKenmerken,
  haalProfiel,
  maakGebruiker,
  maakOrganisatieMetTeam,
  magTeamsMaken as magTeamsMakenInDb,
  treedToeMetCode,
  vernieuwTeamcode as vernieuwTeamcodeInDb,
  verlaatTeam as verlaatTeamInDb,
  verwijderTeam as verwijderTeamInDb,
  verwijderEigenGegevens as verwijderEigenGegevensInDb,
  werkAlleGedeeldBij,
  bewaarKleurenDelen as bewaarKleurenDelenInDb,
  werkGebruikerBij,
  zetTeamrol as zetTeamrolInDb,
  werkLidgegevensBij,
  wisInsights as wisInsightsInDb,
} from "./opslag";
import { schoneFunctie } from "./naam";

const SLEUTEL_EMAIL = "teamkompas.app.email";
const SLEUTEL_TEAM = "teamkompas.app.actiefTeam";
const SLEUTEL_CODE = "teamkompas.app.uitnodiging";

const AppContext = createContext(null);

export function useApp() {
  const waarde = useContext(AppContext);
  if (!waarde) throw new Error("useApp moet binnen AppProvider gebruikt worden.");
  return waarde;
}

function leesOpslag(sleutel) {
  try {
    return window.localStorage.getItem(sleutel);
  } catch {
    return null;
  }
}

function schrijfOpslag(sleutel, waarde) {
  try {
    if (waarde === null) window.localStorage.removeItem(sleutel);
    else window.localStorage.setItem(sleutel, waarde);
  } catch {
    /* privémodus of geblokkeerde opslag; de app werkt door */
  }
}

export function AppProvider({ children }) {
  const [gebruiker, setGebruiker] = useState(null);
  const [authKlaar, setAuthKlaar] = useState(false);
  const [gebruikerDoc, setGebruikerDoc] = useState(null);
  const [kenmerken, setKenmerken] = useState([]);
  const [handleiding, setHandleiding] = useState({});
  const [profiel, setProfiel] = useState(null);
  const [gegevensKlaar, setGegevensKlaar] = useState(false);
  const [voorstellen, setVoorstellen] = useState([]);
  const [mijnRollen, setMijnRollen] = useState({});
  const [tekstvoorstellen, setTekstvoorstellen] = useState([]);
  const [experimenten, setExperimenten] = useState([]);
  const [sessies, setSessies] = useState([]);
  const [reflecties, setReflecties] = useState([]);
  // Welke onderdelen dit team aan heeft staan. Null betekent "nog niet
  // geladen" en is iets anders dan een leeg object -- dat laatste betekent
  // "geladen, en er staat niets aan". Het verschil telt: zonder dat zou een
  // scherm tijdens het laden al concluderen dat iets uitstaat en je wegsturen.
  const [onderdeelInstellingen, setOnderdeelInstellingen] = useState(null);
  const [onderdelenKlaar, setOnderdelenKlaar] = useState(false);

  const [teamOverzicht, setTeamOverzicht] = useState({
    team: null,
    leden: [],
    gedeeld: {},
    profielleden: [],
    afspraken: [],
    laden: true,
  });
  const [actiefTeamSleutel, setActiefTeamSleutel] = useState(() => leesOpslag(SLEUTEL_TEAM));

  // Een uitnodigingslink draagt de teamcode mee: /app?code=ABCD-1234. Die halen
  // we er meteen uit en onthouden we, want inloggen gaat via een e-mail en dan
  // is de link met de code allang weg.
  const [uitnodigingscode, setUitnodigingscode] = useState(() => {
    try {
      const uitLink = new URLSearchParams(window.location.search).get("code");
      if (uitLink) {
        const schoon = uitLink.trim().toUpperCase();
        schrijfOpslag(SLEUTEL_CODE, schoon);
        return schoon;
      }
    } catch {
      /* geen geldige url; dan is er ook geen code */
    }
    return leesOpslag(SLEUTEL_CODE);
  });

  const vergeetUitnodiging = useCallback(() => {
    schrijfOpslag(SLEUTEL_CODE, null);
    setUitnodigingscode(null);
  }, []);

  /* ------------------------------------------------------------- inloggen */

  useEffect(() => {
    let vorigeUid = null;

    return wachtOpAanmelding((ontvang) => onAuthStateChanged(auth, ontvang), (u) => {
      const uid = u ? u.uid : null;
      const gewisseld = uid !== vorigeUid;
      vorigeUid = uid;

      setGebruiker(u || null);
      setAuthKlaar(true);
      if (!gewisseld) return;

      // Bij elke wissel gaan de gegevens van de vorige situatie weg — ook bij
      // inloggen, niet alleen bij uitloggen. Deden we dat niet, dan was er na
      // opnieuw inloggen één render waarin de app een ingelogde gebruiker zag
      // met nul teams: de gegevens van de vorige waren al gewist en die van de
      // nieuwe nog niet binnen. Op grond daarvan stuurde hij door naar het
      // welkomscherm, en dat adres bleef staan als de gegevens er eenmaal
      // waren. Je logde in en kwam uit bij "Bij een ander team aansluiten".
      setGebruikerDoc(null);
      setKenmerken([]);
      setHandleiding({});
      setProfiel(null);
      setVoorstellen([]);

      // Zonder gebruiker valt er niets op te halen en zijn we meteen klaar.
      // Mét gebruiker begint het ophalen juist, dus zijn we dat nog niet.
      setGegevensKlaar(!u);
    });
  }, []);

/**
 * Het adres waar de inloglink naar terugkeert.
 *
 * Bewust vast op www voor de echte site: vraag je de inloglink aan op
 * mijnteamkompas.nl en kom je terug op www.mijnteamkompas.nl (of andersom), dan
 * zijn dat voor de browser twee verschillende adressen. Het onthouden
 * e-mailadres staat dan aan de andere kant en de app vraagt er onnodig opnieuw
 * om. Lokaal ontwikkelen blijft gewoon werken.
 */
function terugkeeradres() {
  const host = window.location.hostname;
  if (host.endsWith("mijnteamkompas.nl")) return "https://www.mijnteamkompas.nl/app/inloggen";
  return `${window.location.origin}/app/inloggen`;
}

  /**
   * Vraagt een inloglink aan.
   *
   * Ging via Firebase zelf, gaat nu via onze eigen functie. Reden: de afzender
   * van Firebase is noreply@<project>.firebaseapp.com, en die mail belandt bij
   * vrijwel iedereen in de spammap. Het sjabloon van de inloglink is bovendien
   * als enige niet aan te passen — vandaar de Engelse datum en het "u".
   *
   * Het inloggen zelf is niet veranderd: dezelfde link, dezelfde eenmalige
   * code, dezelfde controle door Firebase. Alleen het versturen is van ons.
   */
  const stuurInloglink = useCallback(async (email) => {
    const schoon = String(email || "").trim().toLowerCase();
    if (!schoon) throw new Error("Vul een e-mailadres in.");

    // Deze ene functie draait in Europa, bij de database; de rest staat nog
    // op de standaardregio. Wijkt dit af van waar de functie is uitgerold,
    // dan komt er een "not-found" terug en gaat er geen mail weg -- dus deze
    // regel en de regio in functions/inloglink.js horen bij elkaar.
    const functies = getFunctions(undefined, "europe-west1");
    await httpsCallable(functies, "stuurInloglink")({
      email: schoon,
      terug: terugkeeradres(),
      // De app is op uitnodiging. Zit er een teamcode in de link waarmee
      // iemand hier kwam, dan gaat die mee: de functie stuurt alleen een
      // inloglink bij een geldige uitnodiging, een bestaand account of een
      // adres van een begeleider.
      code: uitnodigingscode || "",
    });

    schrijfOpslag(SLEUTEL_EMAIL, schoon);
    return schoon;
  }, [uitnodigingscode]);

  const isInloglink = useCallback(() => isSignInWithEmailLink(auth, window.location.href), []);

  /**
   * Inloggen met de zes cijfers uit de mail.
   *
   * Een link logt je in in het venster waar hij opent, en dat is altijd de
   * browser. Wie de omgeving vanaf zijn beginscherm opent, zit in een eigen
   * venster met een eigen geheugen en wordt daar dus nooit ingelogd. Met de
   * code gebeurt het aanmelden hier, in het venster waar iemand al staat.
   *
   * De functie geeft een custom token terug; Firebase maakt daar dezelfde
   * sessie van als bij de link, met dezelfde opslag en dezelfde regels.
   */
  const inloggenMetCode = useCallback(async (email, code) => {
    const adres = String(email || "").trim().toLowerCase();
    const cijfers = String(code || "").replace(/\D/g, "");
    if (!adres) throw new Error("Vul eerst je e-mailadres in.");
    if (cijfers.length !== 6) throw new Error("De code bestaat uit zes cijfers.");

    const functies = getFunctions(undefined, "us-central1");
    const uitkomst = await httpsCallable(functies, "wisselInlogcode")({ email: adres, code: cijfers });
    const token = uitkomst && uitkomst.data && uitkomst.data.token;
    if (!token) throw new Error("Die code klopt niet of is verlopen. Vraag een nieuwe aan.");

    await signInWithCustomToken(auth, token);
    schrijfOpslag(SLEUTEL_EMAIL, adres);
    return adres;
  }, []);

  /**
   * Inloggen met Face ID.
   *
   * Hetzelfde eindpunt als de code: een custom token, waar Firebase dezelfde
   * sessie van maakt. Het verschil zit aan de voorkant -- geen mail, geen
   * zes cijfers, één blik.
   *
   * De knop verdwijnt alleen als de server zegt dat deze sleutel niet meer
   * bestaat. Bij een storing of een haperende verbinding blijft hij staan:
   * iemand zijn snelle weg naar binnen afpakken omdat de server even plat
   * lag, is erger dan een knop die vandaag niet werkt.
   */
  const inloggenMetFaceid = useCallback(async () => {
    let uitkomst;
    try {
      uitkomst = await logInMetFaceid();
    } catch (fout) {
      if (fout && fout.sleutelWeg) vergeetFaceidOpDitToestel();
      throw fout;
    }
    if (uitkomst.gestopt) return { gestopt: true };
    await signInWithCustomToken(auth, uitkomst.token);
    return { gelukt: true };
  }, []);

  const voltooiInloggen = useCallback(async (emailAlsGevraagd) => {
    const email = emailAlsGevraagd || leesOpslag(SLEUTEL_EMAIL);
    if (!email) return { nodig: "email" };
    await signInWithEmailLink(auth, email, window.location.href);
    schrijfOpslag(SLEUTEL_EMAIL, null);
    // De inloglink staat nog in de adresbalk en is eenmalig. Laten we hem
    // staan, dan blijft de app denken dat er nog ingelogd moet worden en komt
    // hij niet voorbij het aanmeldscherm. Bovendien is een gebruikte
    // inloglink niets om in de geschiedenis te bewaren.
    window.history.replaceState({}, "", "/app");
    return { nodig: null };
  }, []);

  const logUit = useCallback(async () => {
    await signOut(auth);
    schrijfOpslag(SLEUTEL_TEAM, null);
    setActiefTeamSleutel(null);
  }, []);

  /* -------------------------------------------------------------- gegevens */

  const laadGegevens = useCallback(async (uid, email) => {
    setGegevensKlaar(false);
    let doc = await haalGebruiker(uid);
    if (!doc) doc = await maakGebruiker(uid, { naam: "", email: email || "" });

    const [eigenKenmerken, eigenHandleiding, eigenProfiel] = await Promise.all([
      haalKenmerken(uid),
      haalHandleiding(uid),
      haalProfiel(uid),
    ]);

    // Staat er ergens een profielvoorstel van een facilitator klaar? Dat halen
    // we op zodat de app het kan tonen; overnemen doet de gebruiker zelf.
    const lidmaatschappenUitDoc = (doc && doc.lidmaatschappen) || [];

    const [
      openstaandeVoorstellen,
      eigenExperimenten,
      openstaandeTeksten,
      rollen,
      eigenSessies,
      eigenReflecties,
    ] = await Promise.all([
      Promise.all(
        lidmaatschappenUitDoc.map((l) =>
          haalVoorstel({ orgId: l.orgId, teamId: l.teamId, uid }).catch(() => null)
        )
      ),
      // Wat je aan jezelf probeert te veranderen. Strikt van jou: niet zichtbaar
      // voor je team en ook niet voor de makers.
      haalEigenExperimenten(uid).catch(() => []),
      // Tekst die een facilitator uit een teamsessie voor je klaarzette. Staat
      // los van het profielvoorstel: dat komt uit een Insights-PDF en verdwijnt
      // zodra je het overneemt, dit zijn je eigen woorden en blijft staan tot
      // jij zegt dat je ermee klaar bent.
      Promise.all(
        lidmaatschappenUitDoc.map((l) =>
          haalHandleidingvoorstel({ orgId: l.orgId, teamId: l.teamId, uid }).catch(() => null)
        )
      ),
      // Je rol per team; zie haalEigenRollen. Nodig om te weten in welke teams
      // je meedoet en welke je alleen begeleidt.
      haalEigenRollen(uid, lidmaatschappenUitDoc).catch(() => ({})),
      // Waar je advies over vroeg, om na een dag of wat te kunnen vragen hoe
      // dat gesprek ging. Er staat geen persoon bij, en dat blijft zo.
      haalEigenAdviessessies(uid).catch(() => []),
      haalEigenReflecties(uid).catch(() => []),
    ]);
    let openstaand = openstaandeVoorstellen.filter(Boolean);

    // Staat er nog geen voorstel en heb je ook nog geen punten, dan kan het
    // zijn dat een begeleider je profiel al klaarzette met je e-mailadres
    // erbij, zonder dat jij toen een account had. De server kijkt of dat zo
    // is; zie functions/profielclaim.js. Mislukt dat, dan is er niets aan de
    // hand -- je ziet dan gewoon het gewone formulier.
    if (openstaand.length === 0 && eigenKenmerken.length === 0 && lidmaatschappenUitDoc.length > 0) {
      const raak = await claimProfiel(lidmaatschappenUitDoc).catch(() => 0);
      if (raak > 0) {
        const opnieuw = await Promise.all(
          lidmaatschappenUitDoc.map((l) =>
            haalVoorstel({ orgId: l.orgId, teamId: l.teamId, uid }).catch(() => null)
          )
        );
        openstaand = opnieuw.filter(Boolean);
      }
    }

    setGebruikerDoc(doc);
    setKenmerken(eigenKenmerken);
    setHandleiding(eigenHandleiding);
    setProfiel(eigenProfiel);
    setVoorstellen(openstaand);
    setTekstvoorstellen(openstaandeTeksten.filter(Boolean));
    setExperimenten(eigenExperimenten);
    setSessies(eigenSessies);
    setReflecties(eigenReflecties);
    setMijnRollen(rollen);
    setGegevensKlaar(true);
    return doc;
  }, []);

  useEffect(() => {
    if (!gebruiker) return;
    laadGegevens(gebruiker.uid, gebruiker.email).catch(() => setGegevensKlaar(true));
  }, [gebruiker, laadGegevens]);

  const lidmaatschappen = useMemo(
    () => (gebruikerDoc && gebruikerDoc.lidmaatschappen) || [],
    [gebruikerDoc]
  );

  const actiefTeam = useMemo(() => {
    if (lidmaatschappen.length === 0) return null;
    const gevonden = lidmaatschappen.find(
      (l) => `${l.orgId}/${l.teamId}` === actiefTeamSleutel
    );
    return gevonden || lidmaatschappen[0];
  }, [lidmaatschappen, actiefTeamSleutel]);

  // Begeleid je een team, dan doe je er zelf niet aan mee: je hoort niet tussen
  // de teamgenoten en de app vraagt je niet je profiel met die klant te delen.
  // De rol staat in het ledendocument — dezelfde plek waar de securityregels
  // naar kijken — en wordt hier één keer per team afgeleid, zodat elk scherm
  // hetzelfde zegt. Ook voor teams waar je nu niet in werkt: op je profiel
  // staat een vinkje per team, en daar hoort een team dat je begeleidt niet bij.
  const begeleideTeams = useMemo(
    () =>
      Object.keys(mijnRollen || {}).filter((sleutel) => mijnRollen[sleutel] === BEGELEIDER),
    [mijnRollen]
  );

  const ikBegeleid = useMemo(
    () => Boolean(actiefTeam) && begeleideTeams.includes(`${actiefTeam.orgId}/${actiefTeam.teamId}`),
    [actiefTeam, begeleideTeams]
  );

  /**
   * Het team waar je nu in werkt: wie erin zitten en wat zij gedeeld hebben.
   * Eén keer ophalen op deze plek, zodat elk scherm hetzelfde weet en de
   * volgende stap overal gelijk uitpakt.
   */
  const laadTeamOverzicht = useCallback(async (l) => {
    if (!l) {
      setTeamOverzicht({
        team: null, leden: [], gedeeld: {}, profielleden: [], afspraken: [], laden: false,
      });
      return;
    }
    setTeamOverzicht((t) => ({ ...t, laden: true }));
    try {
      const [team, leden, gedeeld, profielleden, afspraken] = await Promise.all([
        haalTeam(l.orgId, l.teamId),
        haalTeamleden(l.orgId, l.teamId),
        haalGedeeldVanTeam(l.orgId, l.teamId),
        haalProfielleden(l.orgId, l.teamId).catch(() => []),
        haalAfspraken(l.orgId, l.teamId).catch(() => []),
      ]);
      setTeamOverzicht({ team, leden, gedeeld, profielleden, afspraken, laden: false });
    } catch {
      setTeamOverzicht({
        team: null, leden: [], gedeeld: {}, profielleden: [], afspraken: [], laden: false,
      });
    }
  }, []);

  useEffect(() => {
    if (!gebruiker) return;
    laadTeamOverzicht(actiefTeam);
  }, [gebruiker, actiefTeam, laadTeamOverzicht]);

  // De instellingen staan los van het teamoverzicht: ze zijn er ook voor wie
  // de ledenlijst niet mag opvragen, en een mislukte ledenlijst hoort niet te
  // betekenen dat de app niet meer weet wat ze mag tonen.
  //
  // Mislukt het ophalen, dan blijft alles uit. Dat is de veilige kant: liever
  // een onderdeel dat even niet verschijnt dan een onderdeel dat verschijnt
  // bij een team dat er niet om heeft gevraagd.
  useEffect(() => {
    let geldig = true;
    setOnderdelenKlaar(false);
    if (!gebruiker || !actiefTeam) {
      setOnderdeelInstellingen(null);
      setOnderdelenKlaar(Boolean(gebruiker));
      return () => { geldig = false; };
    }
    haalInstellingen(actiefTeam)
      .then((d) => { if (geldig) setOnderdeelInstellingen(d || {}); })
      .catch(() => { if (geldig) setOnderdeelInstellingen({}); })
      .finally(() => { if (geldig) setOnderdelenKlaar(true); });
    return () => { geldig = false; };
  }, [gebruiker, actiefTeam]);

  const zetOnderdeelAan = useCallback(
    async (id, aan) => {
      if (!actiefTeam || !gebruiker) throw new Error("Selecteer eerst een team.");
      const nieuw = await zetOnderdeel(actiefTeam, gebruiker.uid, id, aan);
      setOnderdeelInstellingen(nieuw);
      return nieuw;
    },
    [actiefTeam, gebruiker]
  );

  // Zelf een team opzetten is voor wie teams begeleidt. Staat dit op false, dan
  // laat de app die keuze niet zien; de regels weigeren hem hoe dan ook.
  const [magTeams, setMagTeams] = useState(false);
  useEffect(() => {
    let geldig = true;
    if (!gebruiker) {
      setMagTeams(false);
      return () => {};
    }
    magTeamsMakenInDb(gebruiker.email).then((mag) => {
      if (geldig) setMagTeams(mag);
    });
    return () => {
      geldig = false;
    };
  }, [gebruiker]);

  const kiesTeam = useCallback((sleutel) => {
    setActiefTeamSleutel(sleutel);
    schrijfOpslag(SLEUTEL_TEAM, sleutel);
  }, []);

  /* --------------------------------------------------------------- acties */

  const naam = (gebruikerDoc && gebruikerDoc.naam) || "";
  const functie = (gebruikerDoc && gebruikerDoc.functie) || "";
  const foto = (gebruikerDoc && gebruikerDoc.foto) || "";

  const synchroniseerGedeeld = useCallback(
    async (nieuweKenmerken, nieuweHandleiding) => {
      if (!gebruiker) return;
      await werkAlleGedeeldBij({
        uid: gebruiker.uid,
        naam,
        lidmaatschappen,
        kenmerken: nieuweKenmerken,
        handleiding: nieuweHandleiding,
        insights: (gebruikerDoc && gebruikerDoc.insights) || null,
        kleurenDelen: !(gebruikerDoc && gebruikerDoc.kleurenDelen === false),
      });
    },
    [gebruiker, naam, lidmaatschappen, gebruikerDoc]
  );

  /**
   * Of je kleuren bij je naam mogen staan, aan of uit.
   *
   * Twee schrijfacties: de keuze op je eigen document, en daarna elke gedeelde
   * kopie opnieuw. Dat tweede is het echte werk -- zonder dat blijft er een
   * kopie met kleuren staan bij een team waar je net nee zei.
   */
  const zetKleurenDelen = useCallback(
    async (aan) => {
      if (!gebruiker) return;
      await bewaarKleurenDelenInDb(gebruiker.uid, aan);
      await werkAlleGedeeldBij({
        uid: gebruiker.uid,
        naam,
        lidmaatschappen,
        kenmerken,
        handleiding,
        insights: (gebruikerDoc && gebruikerDoc.insights) || null,
        kleurenDelen: aan !== false,
      });
      await laadGegevens(gebruiker.uid, gebruiker.email);
    },
    [gebruiker, naam, lidmaatschappen, kenmerken, handleiding, gebruikerDoc, laadGegevens]
  );

  /**
   * Je naam en je functie: het eerste is verplicht, het tweede optioneel.
   *
   * Allebei gaan ze mee naar elk team waar je lid van bent — daar is een
   * functie voor. Wat je met een team deelt aan kenmerken en handleiding staat
   * hier los van; dat blijft jouw keuze per punt.
   */
  const zetProfielgegevens = useCallback(
    async ({ naam: nieuweNaam, functie: nieuweFunctie, foto: nieuweFoto } = {}) => {
      if (!gebruiker) return;

      const velden = {};
      if (nieuweNaam !== undefined) velden.naam = nieuweNaam;
      if (nieuweFunctie !== undefined) velden.functie = nieuweFunctie;
      if (nieuweFoto !== undefined) velden.foto = nieuweFoto;
      if (Object.keys(velden).length === 0) return;

      await werkGebruikerBij(gebruiker.uid, velden);
      setGebruikerDoc((d) => ({ ...(d || {}), ...velden }));

      await werkLidgegevensBij({
        uid: gebruiker.uid,
        lidmaatschappen,
        naam: velden.naam !== undefined ? velden.naam : naam,
        functie: velden.functie !== undefined ? velden.functie : functie,
        foto: velden.foto !== undefined ? velden.foto : foto,
      });
    },
    [gebruiker, lidmaatschappen, naam, functie, foto]
  );

  const zetNaam = useCallback(
    (nieuweNaam) => zetProfielgegevens({ naam: nieuweNaam }),
    [zetProfielgegevens]
  );

  const bewaarKenmerk = useCallback(
    async (kenmerk) => {
      if (!gebruiker) return;
      const opgeslagen = await bewaarKenmerkInDb(gebruiker.uid, kenmerk);
      const nieuw = [
        ...kenmerken.filter((k) => k.kenmerkId !== opgeslagen.kenmerkId),
        opgeslagen,
      ];
      setKenmerken(nieuw);
      await synchroniseerGedeeld(nieuw, handleiding);
    },
    [gebruiker, kenmerken, handleiding, synchroniseerGedeeld]
  );

  const bewaarMeerKenmerken = useCallback(
    async (lijst) => {
      if (!gebruiker || lijst.length === 0) return;
      const opgeslagen = await bewaarKenmerkenInDb(gebruiker.uid, lijst);
      const ids = opgeslagen.map((k) => k.kenmerkId);
      const nieuw = [...kenmerken.filter((k) => !ids.includes(k.kenmerkId)), ...opgeslagen];
      setKenmerken(nieuw);
      await synchroniseerGedeeld(nieuw, handleiding);
    },
    [gebruiker, kenmerken, handleiding, synchroniseerGedeeld]
  );

  const bewaarSectie = useCallback(
    async (sectieGegevens) => {
      if (!gebruiker) return;
      const opgeslagen = await bewaarSectieInDb(gebruiker.uid, sectieGegevens);
      const nieuw = { ...handleiding, [opgeslagen.sectieId]: opgeslagen };
      setHandleiding(nieuw);
      await synchroniseerGedeeld(kenmerken, nieuw);
    },
    [gebruiker, handleiding, kenmerken, synchroniseerGedeeld]
  );

  /**
   * Zet de rol van iemand in het team waar je nu in werkt.
   *
   * Eén bijzonderheid: wie zichzelf op begeleiden zet, doet niet meer mee aan
   * dit team. Dan hoort er ook niets meer van hem gedeeld te staan. Alleen de
   * gedeelde kopie weggooien is niet genoeg — dan blijven de vinkjes op je
   * eigen profiel staan en zegt het profielscherm dat je nog deelt terwijl je
   * teamgenoten niets zien. De vinkjes gaan dus eerst weg, en de kopie volgt
   * daar vanzelf uit.
   */
  const zetRol = useCallback(
    async ({ uid, rol }) => {
      if (!gebruiker || !actiefTeam) return;
      const { orgId, teamId } = actiefTeam;
      const sleutel = `${orgId}/${teamId}`;

      if (rol === BEGELEIDER && uid === gebruiker.uid) {
        const zonderDitTeam = (lijst) => (lijst || []).filter((s) => s !== sleutel);

        const geraakteKenmerken = kenmerken
          .filter((k) => (k.gedeeldMet || []).includes(sleutel))
          .map((k) => ({ ...k, gedeeldMet: zonderDitTeam(k.gedeeldMet) }));

        const geraakteSecties = Object.values(handleiding || {})
          .filter((s) => s && (s.gedeeldMet || []).includes(sleutel))
          .map((s) => ({ ...s, gedeeldMet: zonderDitTeam(s.gedeeldMet) }));

        if (geraakteKenmerken.length > 0) await bewaarMeerKenmerken(geraakteKenmerken);
        for (const sectie of geraakteSecties) await bewaarSectie(sectie);
      }

      await zetTeamrolInDb({ orgId, teamId, uid, rol });
      // Je eigen rol staat ook in de kaart die bij het inloggen is opgehaald.
      // Die hier meteen bijwerken scheelt een volledige herlaadronde — en zonder
      // dit blijft het profielscherm een vinkje tonen voor een team dat je net
      // bent gaan begeleiden.
      if (uid === gebruiker.uid) setMijnRollen((r) => ({ ...r, [sleutel]: rol }));
      await laadTeamOverzicht(actiefTeam);
    },
    [
      gebruiker,
      actiefTeam,
      kenmerken,
      handleiding,
      bewaarMeerKenmerken,
      bewaarSectie,
      laadTeamOverzicht,
    ]
  );

  /**
   * De klaargezette handleidingtekst wegdoen.
   *
   * Overnemen gebeurt per stukje in het tekstvak, want het zijn jouw woorden en
   * je moet ze kunnen bijstellen voordat ze ergens staan. Ben je ze langsgelopen,
   * dan haal je het voorstel hier weg — daarna staat er niets meer over jou op
   * een plek waar de beheerder bij kan.
   */
  const wijsTekstvoorstelAf = useCallback(
    async (voorstel) => {
      if (!gebruiker || !voorstel) return;
      await verwijderHandleidingvoorstel({
        orgId: voorstel.orgId,
        teamId: voorstel.teamId,
        uid: gebruiker.uid,
      });
      setTekstvoorstellen((lijst) =>
        lijst.filter((v) => !(v.orgId === voorstel.orgId && v.teamId === voorstel.teamId))
      );
    },
    [gebruiker]
  );

  /**
   * Een teamafspraak opschrijven of bijstellen.
   *
   * Van het team samen: iedereen mag het, en er staat bij wie hem opschreef.
   * Geef je een id mee, dan stel je een bestaande bij en blijft de herkomst
   * staan; zonder id komt er een nieuwe bij. Zie afspraken.js.
   */
  const bewaarAfspraak = useCallback(
    async ({ id, tekst, toelichting }) => {
      if (!gebruiker || !actiefTeam) return null;
      const uit = await bewaarAfspraakInDb({
        orgId: actiefTeam.orgId,
        teamId: actiefTeam.teamId,
        id,
        tekst,
        toelichting,
        uid: gebruiker.uid,
        naam,
      });
      await laadTeamOverzicht(actiefTeam);
      return uit;
    },
    [gebruiker, actiefTeam, naam, laadTeamOverzicht]
  );

  /** Een afspraak weghalen. Alleen de beheerder; zie firestore.rules. */
  const verwijderAfspraak = useCallback(
    async (id) => {
      if (!actiefTeam) return;
      await verwijderAfspraakInDb({ orgId: actiefTeam.orgId, teamId: actiefTeam.teamId, id });
      await laadTeamOverzicht(actiefTeam);
    },
    [actiefTeam, laadTeamOverzicht]
  );

  /**
   * Een kleine actie dertig dagen proberen.
   *
   * Waar het advies over ging slaan we niet op — geen naam, geen collega. Wat
   * er blijft staan is de actie. Zie experimenten.js.
   */
  const startExperiment = useCallback(
    async ({ actie, situatieId, situatieLabel }) => {
      if (!gebruiker) return null;
      const id = await startExperimentInDb({
        uid: gebruiker.uid,
        actie,
        situatieId,
        situatieLabel,
      });
      setExperimenten(await haalEigenExperimenten(gebruiker.uid).catch(() => experimenten));
      return id;
    },
    [gebruiker, experimenten]
  );

  /**
   * Terugkijken op een gesprek dat je hebt gevoerd.
   *
   * De sessie waar het bij hoort gaat mee, zodat dezelfde vraag niet morgen
   * opnieuw gesteld wordt. Wie erbij was, gaat niet mee — dat weet de app niet
   * en het hoort ook niet ergens te komen staan. Zie reflecties.js.
   */
  const bewaarReflectie = useCallback(
    async ({ sessieId, situatieId, situatieLabel, terugblik, tekst }) => {
      if (!gebruiker) return null;
      const id = await bewaarReflectieInDb({
        uid: gebruiker.uid,
        sessieId,
        situatieId,
        situatieLabel,
        terugblik,
        tekst,
      });
      setReflecties(await haalEigenReflecties(gebruiker.uid).catch(() => reflecties));
      return id;
    },
    [gebruiker, reflecties]
  );

  const blikTerug = useCallback(
    async ({ id, uitkomst, tekst }) => {
      if (!gebruiker) return;
      await blikTerugInDb({ id, uitkomst, tekst });
      setExperimenten(await haalEigenExperimenten(gebruiker.uid).catch(() => experimenten));
    },
    [gebruiker, experimenten]
  );

  const bewaarInsights = useCallback(
    async (insights) => {
      if (!gebruiker) return;
      await bewaarInsightsInDb(gebruiker.uid, insights);
      setProfiel((p) => ({ ...(p || {}), insights }));
    },
    [gebruiker]
  );

  const wisInsights = useCallback(async () => {
    if (!gebruiker) return;
    await wisInsightsInDb(gebruiker.uid);
    setProfiel((p) => ({ ...(p || {}), insights: null }));
  }, [gebruiker]);

  /**
   * Neemt een ingelezen Insights-profiel over.
   *
   * Wat je zelf hebt ingevuld of bevestigd blijft staan: de suggesties vullen
   * alleen de gaten. De punten uit de profieltekst worden apart bewaard als
   * naslag; ze komen nooit vanzelf in een handleidingtekst en worden nooit
   * vanzelf gedeeld.
   */
  const neemInsightsOver = useCallback(
    async ({ voorkeurskleur, tweedeKleur, teksten }) => {
      if (!gebruiker || !voorkeurskleur) return 0;
      const nieuweInsights = { voorkeurskleur, tweedeKleur: tweedeKleur || null };
      await bewaarInsightsInDb(gebruiker.uid, nieuweInsights);

      const heeftTeksten = teksten && Object.keys(teksten).length > 0;
      if (heeftTeksten) await bewaarProfielteksten(gebruiker.uid, teksten);

      setProfiel((p) => ({
        ...(p || {}),
        insights: nieuweInsights,
        ...(heeftTeksten ? { insightsTeksten: teksten } : {}),
      }));

      const bestaand = {};
      kenmerken.forEach((k) => {
        bestaand[k.kenmerkId] = k;
      });

      const nieuw = kenmerkenUitInsights(nieuweInsights)
        .filter((a) => {
          const b = bestaand[a.kenmerkId];
          return !b || (!b.bevestigd && b.bron === "insights_discovery");
        })
        .map((a) => ({
          ...a,
          gedeeldMet: (bestaand[a.kenmerkId] && bestaand[a.kenmerkId].gedeeldMet) || [],
        }));

      if (nieuw.length > 0) await bewaarMeerKenmerken(nieuw);
      return nieuw.length;
    },
    [gebruiker, kenmerken, bewaarMeerKenmerken]
  );

  const wijsVoorstelAf = useCallback(async (voorstel) => {
    await verwijderVoorstel(voorstel);
    setVoorstellen((lijst) =>
      lijst.filter((v) => !(v.orgId === voorstel.orgId && v.teamId === voorstel.teamId))
    );
  }, []);

  /**
   * Een voorstel overnemen, inclusief de functie als die erbij stond.
   *
   * De beheerder die het profiel toevoegde wist vaak al welke functie iemand
   * heeft. Die hoeft de collega dan niet opnieuw in te typen. Alleen als er nog
   * geen eigen functie staat: wat iemand zelf heeft ingevuld wint altijd, ook
   * als de beheerder iets anders dacht.
   */
  const neemVoorstelOver = useCallback(
    async (voorstel) => {
      const aantal = await neemInsightsOver(voorstel);
      const voorgesteld = schoneFunctie(voorstel && voorstel.functie);
      if (voorgesteld && !functie) await zetProfielgegevens({ functie: voorgesteld });
      await wijsVoorstelAf(voorstel);
      return aantal;
    },
    [neemInsightsOver, wijsVoorstelAf, functie, zetProfielgegevens]
  );

  const maakTeam = useCallback(
    async ({ organisatieNaam, teamNaam, mijnNaam, begeleid = false }) => {
      if (!gebruiker) return null;
      if (mijnNaam && mijnNaam !== naam) await zetNaam(mijnNaam);
      const lidmaatschap = await maakOrganisatieMetTeam({
        uid: gebruiker.uid,
        naam: mijnNaam || naam,
        organisatieNaam,
        teamNaam,
        begeleid,
      });
      await laadGegevens(gebruiker.uid, gebruiker.email);
      kiesTeam(`${lidmaatschap.orgId}/${lidmaatschap.teamId}`);
      return lidmaatschap;
    },
    [gebruiker, naam, zetNaam, laadGegevens, kiesTeam]
  );

  const doeMee = useCallback(
    async ({ code, mijnNaam }) => {
      if (!gebruiker) return null;
      if (mijnNaam && mijnNaam !== naam) await zetNaam(mijnNaam);
      const lidmaatschap = await treedToeMetCode({
        uid: gebruiker.uid,
        naam: mijnNaam || naam,
        code,
      });
      if (!lidmaatschap) return null;
      await laadGegevens(gebruiker.uid, gebruiker.email);
      kiesTeam(`${lidmaatschap.orgId}/${lidmaatschap.teamId}`);
      return lidmaatschap;
    },
    [gebruiker, naam, zetNaam, laadGegevens, kiesTeam]
  );

  const verlaatTeam = useCallback(
    async ({ orgId, teamId }) => {
      if (!gebruiker) return;
      await verlaatTeamInDb({ uid: gebruiker.uid, orgId, teamId });
      await laadGegevens(gebruiker.uid, gebruiker.email);
    },
    [gebruiker, laadGegevens]
  );

  const verwijderTeam = useCallback(
    async ({ orgId, teamId, code }) => {
      if (!gebruiker) return;
      await verwijderTeamInDb({ uid: gebruiker.uid, orgId, teamId, code });
      kiesTeam(null);
      await laadGegevens(gebruiker.uid, gebruiker.email);
    },
    [gebruiker, kiesTeam, laadGegevens]
  );

  // Een nieuwe code voor het team; de oude werkt daarna niet meer. Bedoeld voor
  // wie teams van klanten begeleidt en niet wil dat een uitnodiging van vorig
  // jaar nog toegang geeft.
  const vernieuwCode = useCallback(
    async ({ orgId, teamId, oudeCode }) => {
      if (!gebruiker) return null;
      const code = await vernieuwTeamcodeInDb({ uid: gebruiker.uid, orgId, teamId, oudeCode });
      await laadTeamOverzicht(actiefTeam);
      return code;
    },
    [gebruiker, actiefTeam, laadTeamOverzicht]
  );

  const verwijderAlles = useCallback(async () => {
    if (!gebruiker) return;
    await verwijderEigenGegevensInDb(gebruiker.uid);
    await logUit();
  }, [gebruiker, logUit]);

  const waarde = useMemo(
    () => ({
      gebruiker,
      authKlaar,
      gegevensKlaar,
      gebruikerDoc,
      naam,
      functie,
      foto,
      lidmaatschappen,
      actiefTeam,
      kenmerken,
      handleiding,
      profiel,
      uitnodigingscode,
      vergeetUitnodiging,
      teamOverzicht,
      onderdeelInstellingen,
      onderdelenKlaar,
      zetOnderdeelAan,
      ikBegeleid,
      begeleideTeams,
      zetRol,
      bewaarAfspraak,
      verwijderAfspraak,
      experimenten,
      startExperiment,
      blikTerug,
      sessies,
      reflecties,
      bewaarReflectie,
      herlaadTeam: () => laadTeamOverzicht(actiefTeam),
      voorstellen,
      tekstvoorstellen,
      wijsTekstvoorstelAf,
      neemInsightsOver,
      neemVoorstelOver,
      wijsVoorstelAf,
      kiesTeam,
      stuurInloglink,
      isInloglink,
      voltooiInloggen,
      inloggenMetCode,
      inloggenMetFaceid,
      logUit,
      zetNaam,
      zetProfielgegevens,
      bewaarKenmerk,
      bewaarMeerKenmerken,
      bewaarSectie,
      bewaarInsights,
      wisInsights,
      zetKleurenDelen,
      maakTeam,
      doeMee,
      verlaatTeam,
      verwijderTeam,
      vernieuwCode,
      magTeams,
      verwijderAlles,
      herlaad: () => (gebruiker ? laadGegevens(gebruiker.uid, gebruiker.email) : null),
    }),
    [
      gebruiker, authKlaar, gegevensKlaar, gebruikerDoc, naam, functie, foto, lidmaatschappen, actiefTeam,
      kenmerken, handleiding, profiel, uitnodigingscode, vergeetUitnodiging, teamOverzicht,
      onderdeelInstellingen, onderdelenKlaar, zetOnderdeelAan, ikBegeleid, begeleideTeams, zetRol, bewaarAfspraak, verwijderAfspraak, experimenten, startExperiment, blikTerug, sessies, reflecties, bewaarReflectie, laadTeamOverzicht, voorstellen, tekstvoorstellen, wijsTekstvoorstelAf, neemInsightsOver, neemVoorstelOver,
      wijsVoorstelAf, kiesTeam, stuurInloglink, isInloglink, voltooiInloggen, inloggenMetCode, inloggenMetFaceid,
      logUit, zetNaam, bewaarKenmerk, bewaarMeerKenmerken, bewaarSectie, bewaarInsights,
      wisInsights, zetKleurenDelen, maakTeam, doeMee, verlaatTeam, verwijderTeam, vernieuwCode, magTeams, verwijderAlles, laadGegevens,
    ]
  );

  return <AppContext.Provider value={waarde}>{children}</AppContext.Provider>;
}

export default AppProvider;
