// Leiderschapskompas — de interpretatieregels als code.
//
// Van antwoorden naar rapport, zonder AI en zonder toeval. Dezelfde antwoorden
// met dezelfde versie geven altijd hetzelfde rapport. Alle drempels komen uit
// REGELS in de versie; hier staat geen enkel getal dat de uitkomst bepaalt.
//
// Wat er gebeurt, in volgorde:
//   1. telling        per aanpak: hoe vaak kon hij gekozen worden, hoe vaak is
//                     hij als eerste en als tweede gekozen, in welke situaties
//   2. profiel        enkel type, combinatie of gemengd (regels R3-R5)
//   3. veranderingen  wat er gebeurt bij tijd, informatie en mandaat (R6)
//   4. kansen         drie ontwikkelkansen in volgorde van relevantie (R7)
//   5. rapport        alles samen, als platte gegevens die zo de database in
//                     kunnen en daarna niet meer veranderen
//
// De eerste en tweede keuze binnen één situatie zijn nooit twee afzonderlijke
// bevestigingen: een situatie telt per aanpak hooguit één keer.
//
// Pure functies: geen React, geen database, wel te testen.

const tel = (lijst) => lijst.length;

/** Het type (K, G, R, W, P, V) achter een gekozen optie, of null. */
export function typeVan(situatie, optieId) {
  if (!situatie || !optieId) return null;
  const optie = situatie.opties.find((o) => o.id === optieId);
  return optie ? optie.type : null;
}

export function optieVan(situatie, optieId) {
  if (!situatie || !optieId) return null;
  return situatie.opties.find((o) => o.id === optieId) || null;
}

const heeftOptie = (situatie, type) => situatie.opties.some((o) => o.type === type);

/** Zijn alle situaties beantwoord, eerste én tweede keuze? */
export function isVolledig(v, antwoorden = {}) {
  return v.SITUATIES.every((s) => {
    const a = antwoorden[s.id];
    return a && typeVan(s, a.eerste) && typeVan(s, a.tweede);
  });
}

/**
 * Waar ben je gebleven? De eerste situatie waar nog iets ontbreekt, en of dat
 * de eerste of de tweede keuze is. Null als alles is ingevuld.
 */
export function volgendeStap(v, antwoorden = {}) {
  for (let i = 0; i < v.SITUATIES.length; i += 1) {
    const s = v.SITUATIES[i];
    const a = antwoorden[s.id] || {};
    if (!typeVan(s, a.eerste)) return { index: i, deel: "eerste" };
    if (!typeVan(s, a.tweede)) return { index: i, deel: "tweede" };
  }
  return null;
}

export function aantalBeantwoord(v, antwoorden = {}) {
  return v.SITUATIES.filter((s) => {
    const a = antwoorden[s.id];
    return a && typeVan(s, a.eerste) && typeVan(s, a.tweede);
  }).length;
}

/* -------------------------------------------------------------- 1. telling */

/**
 * Per aanpak: kansen, eerste keuzes, tweede keuzes en de situaties waarin hij
 * terugkwam. `situaties` telt elke situatie één keer, ook als de aanpak zowel
 * eerste als tweede keuze was.
 */
export function maakTelling(v, antwoorden = {}) {
  const telling = {};
  for (const t of v.TYPE_VOLGORDE) {
    telling[t] = { type: t, kansen: [], eerste: [], tweede: [], situaties: [], dilemmasEerste: [] };
  }

  for (const s of v.SITUATIES) {
    const a = antwoorden[s.id] || {};
    const eerste = typeVan(s, a.eerste);
    const tweede = typeVan(s, a.tweede);
    for (const o of s.opties) telling[o.type].kansen.push(s.id);
    if (eerste) {
      telling[eerste].eerste.push(s.id);
      if (!telling[eerste].dilemmasEerste.includes(s.dilemma)) telling[eerste].dilemmasEerste.push(s.dilemma);
    }
    if (tweede) telling[tweede].tweede.push(s.id);
    for (const t of new Set([eerste, tweede].filter(Boolean))) telling[t].situaties.push(s.id);
  }
  return telling;
}

/** De typen gesorteerd: meeste eerste keuzes, dan meeste situaties, dan vaste volgorde. */
export function rangorde(v, telling) {
  return [...v.TYPE_VOLGORDE].sort((x, y) => {
    const a = telling[x];
    const b = telling[y];
    return (
      tel(b.eerste) - tel(a.eerste) ||
      tel(b.situaties) - tel(a.situaties) ||
      v.TYPE_VOLGORDE.indexOf(x) - v.TYPE_VOLGORDE.indexOf(y)
    );
  });
}

/* --------------------------------------------------------------- 2. profiel */

const isSterk = (R, t) => tel(t.eerste) >= R.enkelMinEerste && tel(t.dilemmasEerste) >= R.enkelMinDilemmas;
const isSteun = (R, t) => tel(t.eerste) >= R.steunMinEerste && tel(t.dilemmasEerste) >= R.steunMinDilemmas;

/**
 * Enkel type, combinatie of gemengd.
 *
 * Geeft ook terug welke regel de doorslag gaf, zodat het rapport en het
 * beoordelingsscherm dat kunnen laten zien.
 */
export function bepaalProfiel(v, telling) {
  const R = v.REGELS;
  const volgorde = rangorde(v, telling);
  const [eerste, tweede] = volgorde.map((t) => telling[t]);

  const combinatieMogelijk =
    isSteun(R, eerste) && isSteun(R, tweede) && tel(eerste.eerste) + tel(tweede.eerste) >= R.combinatieMinSamen;

  if (combinatieMogelijk && (isSterk(R, eerste) || isSteun(R, eerste))) {
    const h = v.TYPEN[eerste.type];
    const z = v.TYPEN[tweede.type];
    return {
      soort: "combinatie",
      hoofdtype: eerste.type,
      tweedeType: tweede.type,
      naam: `De ${z.bijvoeglijk} ${h.zelfstandig}`,
      regel: "R4",
      volgorde,
    };
  }

  if (isSterk(R, eerste)) {
    return {
      soort: "enkel",
      hoofdtype: eerste.type,
      tweedeType: null,
      naam: v.TYPEN[eerste.type].naam,
      regel: "R3",
      volgorde,
    };
  }

  return {
    soort: "gemengd",
    hoofdtype: null,
    tweedeType: null,
    naam: v.GEMENGD.naam,
    regel: "R5",
    volgorde,
  };
}

/* --------------------------------------------------------- 3. veranderingen */

const BIJ = {
  tijd: "Bij tijdsdruk",
  informatie: "Bij nieuwe informatie",
  mandaat: "Bij een veranderd mandaat",
};

/**
 * Per soort verandering: hoe vaak koos je een andere aanpak, en is er een
 * richting die in meerdere situaties terugkomt?
 *
 * Wisselen is geen oordeel (R6). De tekst beschrijft wat er gebeurde en zegt
 * niet of dat goed of slecht is.
 */
export function bepaalVeranderingen(v, antwoorden = {}) {
  const R = v.REGELS;
  return Object.keys(v.VERANDERINGEN).map((soort) => {
    const situaties = v.SITUATIES.filter((s) => s.verandering.soort === soort);
    const wissels = [];
    for (const s of situaties) {
      const a = antwoorden[s.id] || {};
      const van = typeVan(s, a.eerste);
      const naar = typeVan(s, a.tweede);
      if (van && naar && van !== naar) wissels.push({ situatie: s.id, titel: s.titel, van, naar });
    }

    const perNaar = {};
    for (const w of wissels) perNaar[w.naar] = (perNaar[w.naar] || []).concat(w);
    const richting = v.TYPE_VOLGORDE
      .filter((t) => perNaar[t])
      .sort((x, y) => perNaar[y].length - perNaar[x].length || v.TYPE_VOLGORDE.indexOf(x) - v.TYPE_VOLGORDE.indexOf(y))[0];
    const inRichting = richting ? perNaar[richting] : [];

    const n = situaties.length;
    const bij = BIJ[soort];
    let tekst;
    let naarType = null;
    let onderbouwd = false;

    if (inRichting.length >= R.veranderingMinSituaties) {
      naarType = richting;
      onderbouwd = true;
      const titels = inRichting.map((w) => `'${w.titel}'`).join(" en ");
      tekst = `${bij} koos je in ${wissels.length} van de ${n} situaties een andere aanpak. In ${inRichting.length} daarvan koos je dan voor ${v.TYPEN[richting].gedrag}: ${titels}.`;
    } else if (wissels.length >= 2) {
      tekst = `${bij} koos je in ${wissels.length} van de ${n} situaties een andere aanpak, telkens in een andere richting. Daar is geen eenduidig patroon in te zien.`;
    } else if (wissels.length === 1) {
      const w = wissels[0];
      tekst = `${bij} bleef je in ${n - 1} van de ${n} situaties bij je eerste keuze. Alleen in '${w.titel}' koos je voor ${v.TYPEN[w.naar].gedrag}.`;
    } else {
      tekst = `${bij} bleef je in alle ${n} situaties bij je eerste keuze.`;
    }

    return {
      soort,
      label: v.VERANDERINGEN[soort].label,
      aantalSituaties: n,
      aantalWissels: wissels.length,
      wissels,
      naarType,
      onderbouwd,
      tekst,
    };
  });
}

/* ---------------------------------------------------------------- 4. kansen */

/**
 * Past de aanleiding van een kans bij deze situatie en dit antwoord?
 * Zie de uitleg boven KANSEN in de versie.
 */
export function aanleidingPast(aanleiding, situatie, antwoord = {}) {
  const eerste = typeVan(situatie, antwoord.eerste);
  const tweede = typeVan(situatie, antwoord.tweede);
  if (!eerste) return false;

  const { typen, waarOptie, waarOptieEen, verandering, situaties } = aanleiding;
  if (waarOptie && !heeftOptie(situatie, waarOptie)) return false;
  if (waarOptieEen && !waarOptieEen.some((t) => heeftOptie(situatie, t))) return false;
  if (verandering && !verandering.includes(situatie.verandering.soort)) return false;

  const gewisseld = tweede && tweede !== eerste;

  // Een wissel naar of weg van een type telt bij sommige kansen ook buiten de
  // genoemde situaties: het gaat dan juist om wat er verandert.
  if (aanleiding.ookWisselNaar && gewisseld && typen.includes(tweede)) return true;
  if (aanleiding.ookWisselWeg && gewisseld && typen.includes(eerste)) return true;

  if (situaties && !situaties.includes(situatie.id)) return false;

  switch (aanleiding.moment) {
    case "eerste":
      return typen.includes(eerste);
    case "beide":
      return typen.includes(eerste) || Boolean(tweede && typen.includes(tweede));
    case "bleef":
      return tweede === eerste && typen.includes(eerste);
    case "wisselNaar":
      return Boolean(gewisseld && typen.includes(tweede));
    case "wisselWeg":
      return Boolean(gewisseld && typen.includes(eerste));
    default:
      return false;
  }
}

/** De situaties die een kans onderbouwen. */
export function onderbouwing(v, kans, antwoorden = {}) {
  return v.SITUATIES.filter((s) => aanleidingPast(kans.aanleiding, s, antwoorden[s.id] || {}));
}

/**
 * Uit welke typen komen de kansen?
 *
 * Bij een enkel profiel het hoofdtype, bij een combinatie beide. Een type
 * waarnaar iemand aantoonbaar wisselde bij een veranderde omstandigheid komt
 * erbij. Bij een gemengd profiel de drie typen die het vaakst terugkwamen.
 */
export function kansTypen(v, profiel, veranderingen, telling) {
  const typen = [];
  if (profiel.soort === "gemengd") typen.push(...profiel.volgorde.slice(0, 3));
  else {
    typen.push(profiel.hoofdtype);
    if (profiel.tweedeType) typen.push(profiel.tweedeType);
  }
  for (const w of veranderingen) if (w.naarType && !typen.includes(w.naarType)) typen.push(w.naarType);
  void telling;
  return typen;
}

export function rangschikKansen(v, antwoorden, profiel, veranderingen, telling) {
  const R = v.REGELS;
  const typen = kansTypen(v, profiel, veranderingen, telling);
  const veranderTypen = veranderingen.filter((w) => w.naarType).map((w) => w.naarType);

  const bonus = (type) => {
    if (profiel.soort !== "gemengd" && type === profiel.hoofdtype) return R.kansBonusHoofdtype;
    if (type === profiel.tweedeType) return R.kansBonusTweedeType;
    if (veranderTypen.includes(type)) return R.kansBonusVeranderType;
    return 0;
  };

  const kandidaten = v.KANSEN.filter((k) => typen.includes(k.type)).map((k) => {
    const situaties = onderbouwing(v, k, antwoorden);
    return {
      kans: k,
      situaties,
      aantal: situaties.length,
      gewicht: situaties.length + bonus(k.type),
      onderbouwd: situaties.length >= R.kansMinSituaties,
    };
  });

  const volgorde = (a, b) =>
    b.gewicht - a.gewicht ||
    b.aantal - a.aantal ||
    typen.indexOf(a.kans.type) - typen.indexOf(b.kans.type) ||
    v.KANSEN.indexOf(a.kans) - v.KANSEN.indexOf(b.kans);

  kandidaten.sort(volgorde);
  let gekozen = kandidaten.slice(0, 3);

  // Een aantoonbare wissel krijgt een plek bij de drie (R7).
  if (R.kansPlekVoorVerandering) {
    for (const t of veranderTypen) {
      // Voorkeur voor een kans die juist over wisselen gaat; anders de best
      // onderbouwde kans van dat type.
      const vanType = kandidaten.filter((k) => k.kans.type === t && k.onderbouwd);
      const overWisselen = (k) => Boolean(k.kans.aanleiding.ookWisselNaar || k.kans.aanleiding.moment === "wisselNaar");
      const beste = vanType.find(overWisselen) || vanType[0];
      if (!beste || gekozen.includes(beste)) continue;
      const zelfdeType = gekozen.findIndex((k) => k.kans.type === t);
      const weg = zelfdeType >= 0 ? zelfdeType : 2;
      gekozen = gekozen.filter((_, i) => i !== weg).concat(beste).sort(volgorde);
    }
  }

  return gekozen;
}

/* --------------------------------------------------------------- 5. rapport */

const titelsVan = (situaties) => situaties.map((s) => `'${s.titel}'`);

function zinMetTitels(begin, situaties) {
  const titels = titelsVan(situaties);
  if (titels.length === 0) return `${begin}.`;
  const laatste = titels.pop();
  const opsomming = titels.length ? `${titels.join(", ")} en ${laatste}` : laatste;
  return `${begin}: ${opsomming}.`;
}

function voorbeeldKeuzes(v, antwoorden, type, max, alGebruikt = []) {
  const uit = [];
  const dilemmas = new Set();
  // Eerst uit verschillende dilemma's, daarna aanvullen.
  for (const ronde of [true, false]) {
    for (const s of v.SITUATIES) {
      if (uit.length >= max) break;
      if (alGebruikt.includes(s.id) || uit.some((u) => u.situatieId === s.id)) continue;
      const a = antwoorden[s.id] || {};
      if (typeVan(s, a.eerste) !== type) continue;
      if (ronde && dilemmas.has(s.dilemma)) continue;
      dilemmas.add(s.dilemma);
      uit.push({
        situatieId: s.id,
        situatie: s.titel,
        dilemma: v.DILEMMAS.find((d) => d.id === s.dilemma).naam,
        keuze: optieVan(s, a.eerste).tekst,
        type,
        typeNaam: v.TYPEN[type].naam,
      });
    }
  }
  return uit;
}

function kernzin(v, profiel, telling) {
  const n = v.SITUATIES.length;
  if (profiel.soort === "enkel") {
    const t = telling[profiel.hoofdtype];
    return `In ${t.eerste.length} van de ${n} situaties koos je als eerste voor ${v.TYPEN[profiel.hoofdtype].gedrag}, in ${t.dilemmasEerste.length} verschillende dilemma's.`;
  }
  if (profiel.soort === "combinatie") {
    const h = telling[profiel.hoofdtype];
    const z = telling[profiel.tweedeType];
    return `Je koos het vaakst voor ${v.TYPEN[profiel.hoofdtype].kortGedrag} (${h.eerste.length} van de ${n}) en daarnaast voor ${v.TYPEN[profiel.tweedeType].kortGedrag} (${z.eerste.length} van de ${n}).`;
  }
  const max = Math.max(...v.TYPE_VOLGORDE.map((t) => telling[t].eerste.length));
  return `Geen aanpak kwam vaker dan ${max} keer terug als eerste keuze. Je koos per situatie een andere aanpak.`;
}

/** De korte zin voor het midden van de kompasfiguur. */
function kortPatroon(v, profiel, telling) {
  const n = v.SITUATIES.length;
  if (profiel.soort === "enkel") {
    return `${telling[profiel.hoofdtype].eerste.length} van ${n} keer: ${v.TYPEN[profiel.hoofdtype].kortGedrag}`;
  }
  if (profiel.soort === "combinatie") {
    return `Vooral ${v.TYPEN[profiel.hoofdtype].kortGedrag}, daarnaast ${v.TYPEN[profiel.tweedeType].kortGedrag}`;
  }
  return "Per situatie een andere aanpak";
}

function perDilemma(v, antwoorden) {
  return v.DILEMMAS.map((d) => ({
    dilemma: d.naam,
    keuzes: v.SITUATIES.filter((s) => s.dilemma === d.id).map((s) => {
      const a = antwoorden[s.id] || {};
      const t = typeVan(s, a.eerste);
      return {
        situatieId: s.id,
        situatie: s.titel,
        keuze: optieVan(s, a.eerste)?.tekst || "",
        type: t,
        typeNaam: t ? v.TYPEN[t].naam : "",
      };
    }),
  }));
}

function toelichtingen(v, antwoorden) {
  const uit = [];
  for (const s of v.SITUATIES) {
    const a = antwoorden[s.id] || {};
    const opbrengst = String(a.opbrengst || "").trim();
    const vervolg = String(a.vervolg || "").trim();
    if (s.opbrengstvraag && opbrengst) {
      uit.push({ situatie: s.titel, vraag: "Wat moet jouw aanpak voor het team opleveren?", tekst: opbrengst });
    }
    if (s.vervolgvraag && vervolg) {
      uit.push({ situatie: s.titel, vraag: s.vervolgvraag.vraag, tekst: vervolg });
    }
  }
  return uit;
}

/** Moet de vervolgvraag bij deze situatie gesteld worden, gegeven de keuzes? */
export function vraagtVervolg(situatie, antwoord = {}) {
  if (!situatie.vervolgvraag) return false;
  const t = situatie.vervolgvraag.alsType;
  return typeVan(situatie, antwoord.eerste) === t || typeVan(situatie, antwoord.tweede) === t;
}

/**
 * Het volledige rapport, als platte gegevens.
 *
 * Alles wat het scherm laat zien staat hierin als tekst. Een afgerond rapport
 * wordt zo bewaard en daarna niet meer opnieuw berekend; een nieuwe versie van
 * de vragen of regels verandert het dus niet.
 */
export function stelRapportSamen(v, antwoorden = {}) {
  if (!isVolledig(v, antwoorden)) throw new Error("Nog niet alle situaties zijn beantwoord.");

  const telling = maakTelling(v, antwoorden);
  const profiel = bepaalProfiel(v, telling);
  const veranderingen = bepaalVeranderingen(v, antwoorden);
  const kansen = rangschikKansen(v, antwoorden, profiel, veranderingen, telling);

  const gemengd = profiel.soort === "gemengd";
  const hoofd = gemengd ? null : v.TYPEN[profiel.hoofdtype];
  const tweede = profiel.tweedeType ? v.TYPEN[profiel.tweedeType] : null;

  let onderbouwingKeuzes = [];
  if (!gemengd) {
    onderbouwingKeuzes = voorbeeldKeuzes(v, antwoorden, profiel.hoofdtype, tweede ? 2 : 3);
    if (tweede) {
      onderbouwingKeuzes.push(
        ...voorbeeldKeuzes(v, antwoorden, profiel.tweedeType, 1, onderbouwingKeuzes.map((k) => k.situatieId))
      );
    }
  }

  const bijdrage = gemengd ? [v.GEMENGD.bijdrage] : [hoofd.bijdrage, ...(tweede ? [tweede.bijdrage] : [])];

  const artikelSlugs = gemengd ? v.GEMENGD.artikelen : [hoofd.artikelen[0], (tweede || hoofd).artikelen[tweede ? 0 : 1]];
  const artikelen = [...new Set(artikelSlugs)].slice(0, 2).map((slug) => ({
    slug,
    titel: v.ARTIKELEN[slug],
    url: `/blog/${slug}`,
  }));

  const kansUit = kansen.map((k, i) => ({
    nummer: i + 1,
    id: k.kans.id,
    type: k.kans.type,
    typeNaam: v.TYPEN[k.kans.type].naam,
    titel: k.kans.titel,
    tekst: k.kans.tekst,
    onderbouwd: k.onderbouwd,
    vraag: k.kans.vraag,
    aanleiding: k.aantal ? zinMetTitels(k.kans.aanleidingTekst, k.situaties) : "Deze kans volgt uit je profiel; in je keuzes is er nog weinig aanleiding voor gevonden.",
    situaties: k.situaties.map((s) => s.id),
    handeling: k.kans.handeling,
    teamMerkt: k.kans.teamMerkt,
  }));

  const eersteKans = kansen[0].kans;

  return {
    versie: v.META.id,
    profiel: {
      soort: profiel.soort,
      naam: profiel.naam,
      hoofdtype: profiel.hoofdtype,
      tweedeType: profiel.tweedeType,
      regel: profiel.regel,
      kernzin: kernzin(v, profiel, telling),
      kort: kortPatroon(v, profiel, telling),
      omschrijving: gemengd
        ? "Je koos in verschillende situaties voor verschillende aanpakken. Hieronder staat per dilemma wat je koos."
        : [hoofd.omschrijving, tweede ? tweede.omschrijving : null].filter(Boolean).join(" "),
    },
    onderbouwing: onderbouwingKeuzes,
    perDilemma: perDilemma(v, antwoorden),
    bijdrage,
    veranderingen: veranderingen.map((w) => ({
      soort: w.soort,
      label: w.label,
      tekst: w.tekst,
      onderbouwd: w.onderbouwd,
      naarType: w.naarType,
      aantalWissels: w.aantalWissels,
      aantalSituaties: w.aantalSituaties,
    })),
    kansen: kansUit,
    proef: {
      kansId: eersteKans.id,
      titel: eersteKans.titel,
      dagen: 30,
      ...eersteKans.proef,
    },
    coachvraag: gemengd ? v.GEMENGD.coachvraag : hoofd.coachvraag,
    artikelen,
    toelichtingen: toelichtingen(v, antwoorden),
    telling: v.TYPE_VOLGORDE.map((t) => ({
      type: t,
      naam: v.TYPEN[t].naam,
      kansen: telling[t].kansen.length,
      eerste: telling[t].eerste.length,
      tweede: telling[t].tweede.length,
      dilemmas: telling[t].dilemmasEerste.length,
      situaties: telling[t].eerste.map((id) => v.SITUATIES.find((s) => s.id === id).titel),
    })),
    regels: v.REGELS_UITLEG.map((r) => ({ id: r.id, titel: r.titel, tekst: r.tekst })),
    over: v.OVER_DIT_RAPPORT,
    lmb: v.LMB,
  };
}

/* ------------------------------------------------------------- dekking */

/**
 * Hebben alle aanpakken vergelijkbare kansen? Voor het validatiescript, de
 * tests en het beoordelingsscherm.
 */
export function dekking(v) {
  const rijen = v.TYPE_VOLGORDE.map((t) => {
    const situaties = v.SITUATIES.filter((s) => heeftOptie(s, t));
    const perVerandering = {};
    for (const soort of Object.keys(v.VERANDERINGEN)) {
      perVerandering[soort] = situaties.filter((s) => s.verandering.soort === soort).length;
    }
    return {
      type: t,
      naam: v.TYPEN[t].naam,
      kansen: situaties.length,
      dilemmas: new Set(situaties.map((s) => s.dilemma)).size,
      perVerandering,
      situaties: situaties.map((s) => s.id),
    };
  });
  const perLetter = {};
  for (const s of v.SITUATIES) {
    for (const o of s.opties) {
      perLetter[o.id] = perLetter[o.id] || {};
      perLetter[o.id][o.type] = (perLetter[o.id][o.type] || 0) + 1;
    }
  }
  return { rijen, perLetter };
}
