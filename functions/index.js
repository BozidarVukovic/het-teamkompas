const { setGlobalOptions } = require("firebase-functions");
const { onCall, onRequest, HttpsError } = require("firebase-functions/v2/https");
const crypto = require("crypto");
const admin = require("firebase-admin");
const { FieldValue } = require("firebase-admin/firestore");
const adviesmotor = require("./adviesmotor");

admin.initializeApp();

const db = admin.firestore();

setGlobalOptions({ maxInstances: 10 });

const COLLECTION_VRAGENLIJSTEN = "vragenlijsten";
const COLLECTION_ANTWOORDEN = "antwoorden";
const COLLECTION_ADVIESRAPPORTEN = "adviesrapporten";
const COLLECTION_TEAMWIELEN = "teamwielen";

// Gratis individuele teamscan: inhoud en scoremodel zijn bewust deterministisch.
// Houd deze twee versies gelijk aan src/data/freeScanConfig.js.
const FREE_SCAN_VERSION = "1.1.0";
// Moet gelijk blijven aan SCORE_MODEL_VERSION in src/data/freeScanConfig.js.
const FREE_SCORE_VERSION = "2.0.0";
const FREE_THEMES = [
  ["veiligheid","Psychologische veiligheid","Ruimte om zorgen, fouten en verschil uit te spreken.","Welk gesprek stel jij uit omdat de ruimte nog niet veilig genoeg voelt?","Vraag aan het einde van één overleg: welk belangrijk punt is nog niet uitgesproken?"],
  ["communicatie","Communicatie en luisteren","Elkaar begrijpen en misverstanden constructief bespreken.","Wanneer voelde jij je voor het laatst echt gehoord in je team?","Vat in één overleg eerst het standpunt van een ander samen voordat je reageert."],
  ["eigenaarschap","Eigenaarschap en duidelijkheid","Weten wat wordt verwacht en verbeteringen daadwerkelijk oppakken.","Bij welk besluit is nu niet helder wie de volgende stap zet?","Leg bij één besluit eigenaar, eerstvolgende stap en evaluatiedatum vast."],
  ["verbinding","Samenwerking en verbinding","Steun, respect voor verschillen en gezamenlijke betrokkenheid.","Welk verschil in stijl kan jullie samenwerking juist sterker maken?","Vraag één collega welke steun die deze week van jou nodig heeft."],
  ["energie","Energie en motivatie","Voldoening, haalbare belasting en ruimte voor herstel.","Wat is het kleinste terugkerende energielek dat je kunt beïnvloeden?","Benoem in een check-in één energiegever en één beïnvloedbaar energielek."],
  ["leiderschap","Leiderschap en beweging","Open dialoog, richting en ruimte om te leren en bewegen.","Waar helpt meer richting, en waar helpt juist meer ruimte?","Vraag bij één verandering expliciet wat mensen nodig hebben om mee te bewegen."],
].map(([id,label,description,reflection,experiment])=>({id,label,description,reflection,experiment}));
const FREE_QUESTION_THEMES = {v1:"veiligheid",v2:"veiligheid",v3:"veiligheid",v4:"veiligheid",c1:"communicatie",c2:"communicatie",c3:"communicatie",c4:"communicatie",e1:"eigenaarschap",e2:"eigenaarschap",e3:"eigenaarschap",e4:"eigenaarschap",s1:"verbinding",s2:"verbinding",s3:"verbinding",s4:"verbinding",n1:"energie",n2:"energie",n3:"energie",n4:"energie",l1:"leiderschap",l2:"leiderschap",l3:"leiderschap",l4:"leiderschap"};
// Omgekeerd gescoorde vragen: een hoge score is daar juist ongunstig.
// Moet gelijk blijven aan FREE_SCAN_REVERSED in src/data/freeScanConfig.js.
const FREE_REVERSED = new Set(["v3","c4","e3","n4"]);
const FREE_PATTERNS = [
  ["betrokken_lage_energie","verbinding","energie","Betrokkenheid vraagt energie","Je antwoorden kunnen wijzen op veel onderlinge betrokkenheid, terwijl de beschikbare energie onder druk staat."],
  ["veilig_weinig_eigenaarschap","veiligheid","eigenaarschap","Ruimte kan nog meer beweging krijgen","Er lijkt ruimte om je uit te spreken, maar die ruimte vertaalt zich mogelijk nog niet altijd naar eigenaarschap en opvolging."],
  ["steun_weinig_aanspreken","verbinding","communicatie","Steun en het echte gesprek","Onderlinge steun lijkt aanwezig, terwijl het constructief bespreken van verschil mogelijk extra aandacht verdient."],
  ["richting_lage_veiligheid","leiderschap","veiligheid","Richting zonder alle stemmen","Richting wordt mogelijk duidelijk ervaren, maar niet iedere zorg of afwijkende mening lijkt even gemakkelijk op tafel te komen."],
  ["veel_praten_weinig_bewegen","communicatie","eigenaarschap","Van gesprek naar opvolging","Er lijkt veel basis voor gesprek, terwijl besluiten en verbeteringen mogelijk niet steeds een duidelijke eigenaar krijgen."],
].map(([id,high,low,title,text])=>({id,high,low,title,text}));

// Scorecategorieën op de schaal van 1 tot en met 5. Moet gelijk blijven aan
// SCORE_ZONES in src/data/freeScanConfig.js: 3,50 is sterk, 3,49 is wisselend,
// 2,50 is wisselend en 2,49 is een duidelijke ontwikkelbehoefte.
function freeZone(gemiddelde){ return gemiddelde>=3.5?{id:"strong",label:"Relatief sterke basis"}:gemiddelde>=2.5?{id:"attention",label:"Wisselend of kwetsbaar"}:{id:"pattern",label:"Duidelijke ontwikkelbehoefte"}; }
function calculateFreeResults(answers){
  // Het gemiddelde blijft leidend en wordt met volle precisie bewaard. `score`
  // is de oude weergave van 0 tot 100 en blijft erin staan voor eerder
  // opgeslagen rapporten en het e-mailsjabloon. Ontbrekende antwoorden tellen
  // nooit als nul mee: ze doen niet mee aan het gemiddelde.
  const themeScores=FREE_THEMES.map(theme=>{const vragen=Object.entries(FREE_QUESTION_THEMES).filter(([,t])=>t===theme.id);const values=vragen.map(([id])=>{const v=Number(answers[id]);if(!Number.isFinite(v)||v<1||v>5)return null;return FREE_REVERSED.has(id)?6-v:v;}).filter(v=>v!==null);const voldoende=vragen.length>0&&values.length/vragen.length>=0.75;const gemiddelde=voldoende?values.reduce((a,b)=>a+b,0)/values.length:null;const score=gemiddelde===null?null:Math.round((gemiddelde-1)*25);return {...theme,gemiddelde,score,answered:values.length,gevraagd:vragen.length,zone:gemiddelde===null?null:freeZone(gemiddelde)};});
  if(themeScores.some(t=>t.answered!==4)) throw new HttpsError("invalid-argument","Beantwoord alle 24 vragen.");
  const ranked=[...themeScores].sort((a,b)=>b.gemiddelde-a.gemiddelde), strengths=ranked.slice(0,2), opportunities=[...ranked].reverse().slice(0,2);
  const patterns=FREE_PATTERNS.filter(p=>themeScores.find(t=>t.id===p.high).gemiddelde>=3.5&&themeScores.find(t=>t.id===p.low).gemiddelde<3).slice(0,2);
  return {themeScores,strengths,opportunities,patterns,reflections:opportunities.map(t=>t.reflection),experiments:opportunities.map(t=>t.experiment),scoreModelVersion:FREE_SCORE_VERSION};
}

const freeRate = new Map();
function enforceFreeRate(request, limit=12){const ip=request.rawRequest?.ip||"unknown", now=Date.now(), recent=(freeRate.get(ip)||[]).filter(t=>now-t<3600000);if(recent.length>=limit)throw new HttpsError("resource-exhausted","Te veel verzoeken. Probeer het later opnieuw.");recent.push(now);freeRate.set(ip,recent);}

// ─── Conceptadvies voor de beheeromgeving ─────────────────────────────────
// Het advies komt uit de eigen regelmotor (adviesmotor.js), niet meer uit een
// taalmodel. Er gaat dus niets van wat teamleden invullen naar een externe
// dienst. Alleen Bozidar en Edmond mogen een advies laten opstellen.

async function getVragenlijstDocs(vragenlijstIds) {
  const docs = [];
  for (const vragenlijstId of vragenlijstIds) {
    const doc = await db.collection(COLLECTION_VRAGENLIJSTEN).doc(vragenlijstId).get();
    if (!doc.exists) {
      throw new HttpsError("not-found", `Geen vragenlijst gevonden met id: ${vragenlijstId}.`);
    }
    docs.push(doc);
  }
  return docs;
}

async function getAntwoordenForVragenlijsten(vragenlijstIds) {
  const alle = [];
  for (const vragenlijstId of vragenlijstIds) {
    const snapshot = await db
      .collection(COLLECTION_ANTWOORDEN)
      .where("vragenlijstId", "==", vragenlijstId)
      .get();
    alle.push(...snapshot.docs);
  }
  return alle;
}

async function getTeamwielInsights(teamwielId) {
  if (!teamwielId) {
    return {
      beschikbaar: false,
      teamwielId: "",
      melding: "Er is geen teamwiel gekoppeld aan dit adviesrapport.",
    };
  }
  const teamwielDoc = await db.collection(COLLECTION_TEAMWIELEN).doc(teamwielId).get();
  if (!teamwielDoc.exists) {
    throw new HttpsError("not-found", `Geen teamwiel gevonden met id: ${teamwielId}.`);
  }
  const data = teamwielDoc.data() || {};
  return {
    beschikbaar: true,
    teamwielId,
    klantNaam: data.klantNaam || "",
    teamNaam: data.teamNaam || "",
    rapportageNaam: data.rapportageNaam || "",
    bron: data.bron || "",
    aantalTeamleden: data.aantalTeamleden || null,
    status: data.status || "",
    kleurGemiddelden: data.kleurGemiddelden || {},
    kleurVerdeling: data.kleurVerdeling || {},
    dominanteVoorkeuren: data.dominanteVoorkeuren || [],
    ondervertegenwoordigdeVoorkeuren: data.ondervertegenwoordigdeVoorkeuren || [],
    teamwielDuiding: data.teamwielDuiding || [],
    adviesVoorVervolgstappen: data.adviesVoorVervolgstappen || [],
  };
}

async function generateAdviceForVragenlijstIds({ vragenlijstIds, rapportageNaam, klantNaam, teamwielId }) {
  if (!Array.isArray(vragenlijstIds) || vragenlijstIds.length < 2 || vragenlijstIds.length > 10) {
    throw new HttpsError("invalid-argument", "Geef twee tot tien vragenlijstIds mee: medewerkers en management.");
  }
  const ids = vragenlijstIds.map((id) => String(id || "").trim()).filter(Boolean);

  const vragenlijstDocs = await getVragenlijstDocs(ids);
  const answerDocs = await getAntwoordenForVragenlijsten(ids);
  const teamwielInsights = await getTeamwielInsights(teamwielId);

  const { domeinen, respondenten, openAntwoorden } = adviesmotor.berekenDomeinen({
    vragenlijsten: vragenlijstDocs.map((d) => ({ id: d.id, ...d.data() })),
    antwoorden: answerDocs.map((d) => ({ id: d.id, ...d.data() })),
  });

  let inhoud;
  try {
    inhoud = adviesmotor.stelAdviesSamen({
      domeinen,
      respondenten,
      openAntwoorden,
      teamwiel: teamwielInsights,
      klantNaam,
      rapportageNaam,
    });
  } catch (fout) {
    throw new HttpsError("failed-precondition", fout.message);
  }

  const domainScores = Object.fromEntries(domeinen.map(({ key, ...rest }) => [key, rest]));
  const metScore = domeinen.filter((d) => d.score !== null).sort((a, b) => a.score - b.score);
  const zonderKey = (d) => (d ? (({ key, ...rest }) => rest)(d) : null);
  const lowestDomain = zonderKey(metScore[0]);
  const highestDomain = zonderKey(metScore[metScore.length - 1]);
  const answerCount = respondenten.team + respondenten.management;

  const adviesRef = db.collection(COLLECTION_ADVIESRAPPORTEN).doc();
  await adviesRef.set({
    status: "concept",
    source: `regelmotor_v${adviesmotor.MOTOR_VERSIE}`,
    generatedAt: FieldValue.serverTimestamp(),
    rapportageNaam: rapportageNaam || "",
    klantNaam: klantNaam || "",
    vragenlijstIds: ids,
    teamwielId: teamwielId || "",
    teamwielInsights,
    teamwielSummary: inhoud.teamwielDuiding,
    dataQuality: {
      vragenlijstCount: vragenlijstDocs.length,
      answerCount,
      teamAnswerCount: respondenten.team,
      managementAnswerCount: respondenten.management,
      hasVragenlijsten: vragenlijstDocs.length > 0,
      hasAnswers: answerCount > 0,
      hasTeamwiel: Boolean(teamwielInsights.beschikbaar),
      openAnswersSampleCount: Math.min(openAntwoorden.length, 30),
      hasAiAdvice: true,
    },
    vragenlijsten: vragenlijstDocs.map((doc) => {
      const data = doc.data() || {};
      return {
        id: doc.id,
        titel: data.titel || data.naam || "",
        type: data.type || data.scanType || "",
        doelgroep: data.doelgroep || "",
        metingId: data.metingId || "",
      };
    }),
    executiveSummary: inhoud.kernobservatie,
    highestDomain,
    lowestDomain,
    domainScores,
    recommendedNextSteps: inhoud.vervolgstappen,
    openAnswersSample: openAntwoorden.slice(0, 30).map(({ vraagId, antwoord }) => ({ vraagId, antwoord })),
    // De veldnaam aiAdvice blijft, omdat de beheeromgeving en eerdere
    // rapporten die gebruiken. De inhoud komt uit de regelmotor.
    aiAdvice: {
      beschikbaar: true,
      fallback: false,
      bron: "regelmotor",
      versie: adviesmotor.MOTOR_VERSIE,
      inhoud,
    },
    aiModel: `regelmotor ${adviesmotor.MOTOR_VERSIE}`,
    aiAdviceGeneratedAt: FieldValue.serverTimestamp(),
    reportSections: {
      opening:
        "Dit conceptadvies is opgesteld met de regelmotor van Mijn Teamkompas, op basis van de teamscandata van medewerkers en management.",
      interpretation:
        "De scores geven een eerste beeld van hoe het team samenwerking, verandering, energie en verbeterkracht ervaart. Bespreek de uitkomst altijd met de leidinggevende en het team, zodat de cijfers worden verbonden aan voorbeelden uit de praktijk.",
      teamwielInterpretation: inhoud.teamwielDuiding,
      leadershipAdvice: inhoud.adviesVoorLeidinggevende,
      teamAdvice: inhoud.adviesVoorTeam,
    },
  });

  return {
    success: true,
    route: "vragenlijstIds",
    message: `Conceptadvies is opgeslagen bij adviesrapporten/${adviesRef.id}.`,
    adviesrapportId: adviesRef.id,
    vragenlijstCount: vragenlijstDocs.length,
    answerCount,
    hasTeamwiel: Boolean(teamwielInsights.beschikbaar),
    hasAiAdvice: true,
    teamwielId: teamwielId || "",
    lowestDomain: lowestDomain ? lowestDomain.label : null,
    highestDomain: highestDomain ? highestDomain.label : null,
  };
}

exports.generateTeamAdvice = onCall(async (request) => {
  if (!isAdminRequest(request)) {
    throw new HttpsError("permission-denied", "Alleen beheerders.");
  }
  const { vragenlijstIds, rapportageNaam, klantNaam, teamwielId } = request.data || {};
  try {
    return await generateAdviceForVragenlijstIds({ vragenlijstIds, rapportageNaam, klantNaam, teamwielId });
  } catch (error) {
    // Alleen de melding loggen, nooit de invoer: daar staan klantgegevens in.
    console.error("generateTeamAdvice:", error.message);
    if (error instanceof HttpsError) throw error;
    throw new HttpsError("internal", "Er ging iets mis bij het maken van het advies.");
  }
});

function isAdminRequest(request) {
  const email = request.auth && request.auth.token && request.auth.token.email;
  return ["bozidar@mijnteamkompas.nl", "edmond@mijnteamkompas.nl"].includes(email || "");
}

exports.getCustomerPortal = onCall(async (request) => {
  const token = String((request.data && request.data.token) || "").trim();
  const klantId = String((request.data && request.data.klantId) || "").trim();
  const rapportId = String((request.data && request.data.rapportId) || "").trim();

  let klantDoc = null;

  if (klantId && isAdminRequest(request)) {
    const byId = await db.collection("klanten").doc(klantId).get();
    if (byId.exists) klantDoc = byId;
  } else {
    if (!token || token.length < 32 || !/^[a-f0-9]+$/i.test(token)) {
      throw new HttpsError("permission-denied", "Ongeldige klantportaal-token.");
    }
    const snap = await db.collection("klanten").where("portalToken", "==", token).limit(1).get();
    if (!snap.empty) klantDoc = snap.docs[0];
  }

  if (!klantDoc || !klantDoc.exists) {
    throw new HttpsError("not-found", "Klantportaal niet gevonden.");
  }

  const klant = klantDoc.data() || {};
  if (klant.verwijderd || klant.status === "Verwijderd") {
    throw new HttpsError("permission-denied", "Dit klantportaal is niet actief.");
  }

  // Detailmodus: één specifieke rapportage ophalen (alleen van deze klant)
  if (rapportId) {
    const rapDoc = await db.collection("portalRapporten").doc(rapportId).get();
    const rap = rapDoc.exists ? rapDoc.data() || {} : null;
    if (!rap || (rap.klantNaam || "") !== (klant.naam || "")) {
      throw new HttpsError("not-found", "Rapportage niet gevonden.");
    }
    return { rapportHtml: rap.html || "", titel: rap.titel || "Rapportage" };
  }

  const vragenSnap = await db.collection("vragenlijsten").where("klant", "==", klant.naam || "").get();
  const trajecten = vragenSnap.docs
    .map((doc) => ({ id: doc.id, ...(doc.data() || {}) }))
    .filter((v) => !v.verwijderd && v.status !== "Verwijderd")
    .map((v) => ({
      id: v.id,
      naam: v.naam || "Teamkompas-traject",
      status: v.status || "Actief",
      doelgroep: v.doelgroep || v.trajectRol || "",
      scanLink: v.status === "Actief" ? `https://www.mijnteamkompas.nl/deelnemen/${v.id}` : "",
    }));

  let rapporten = [];
  try {
    const rapSnap = await db.collection("portalRapporten").where("klantNaam", "==", klant.naam || "").get();
    rapporten = rapSnap.docs
      .map((d) => {
        const r = d.data() || {};
        return {
          id: d.id,
          titel: r.titel || "Rapportage",
          rol: r.rol || "",
          trajectNaam: r.trajectNaam || "",
          datum: r.aangemaaktIso ? r.aangemaaktIso.slice(0, 10) : "",
        };
      })
      .sort((a, b) => String(b.datum).localeCompare(String(a.datum)));
  } catch (err) {
    rapporten = [];
  }

  return {
    klant: {
      id: klantDoc.id,
      naam: klant.naam || "",
      contact: klant.contact || "",
      sector: klant.sector || "",
    },
    welkom: klant.portalWelkom || "",
    materialen: Array.isArray(klant.portalMaterialen) ? klant.portalMaterialen : [],
    trajecten,
    rapporten,
  };
});

exports.startFreeScan = onCall(async (request) => {
  enforceFreeRate(request);
  const data=request.data||{}, ref=db.collection("freeScanInstances").doc();
  const cleanUtm=Object.fromEntries(Object.entries(data.utm||{}).filter(([k,v])=>/^utm_(source|medium|campaign|content|term)$/.test(k)&&typeof v==="string").map(([k,v])=>[k,v.slice(0,120)]));
  await ref.set({sessionId:ref.id,status:"started",questionnaireVersion:FREE_SCAN_VERSION,scoreModelVersion:FREE_SCORE_VERSION,startedAt:FieldValue.serverTimestamp(),source:String(data.source||"direct").slice(0,200),utm:cleanUtm,retentionUntil:admin.firestore.Timestamp.fromMillis(Date.now()+365*86400000)});
  return {sessionId:ref.id,questionnaireVersion:FREE_SCAN_VERSION};
});

exports.completeFreeScan = onCall(async (request) => {
  enforceFreeRate(request,8); const data=request.data||{}, participant=data.participant||{};
  if(participant.hp) throw new HttpsError("permission-denied","Inzending geweigerd.");
  const sessionId=String(data.sessionId||""); if(!/^[\w-]{10,80}$/.test(sessionId))throw new HttpsError("invalid-argument","Ongeldige scansessie.");
  const firstName=String(participant.firstName||"").trim().slice(0,80), email=String(participant.email||"").trim().toLowerCase().slice(0,254);
  if(!firstName||!/^\S+@\S+\.\S+$/.test(email)||participant.consentProcessing!==true)throw new HttpsError("invalid-argument","Naam, geldig e-mailadres en toestemming zijn verplicht.");
  if(data.questionnaireVersion!==FREE_SCAN_VERSION)throw new HttpsError("failed-precondition","De vragenlijst is gewijzigd. Vernieuw de pagina om veilig opnieuw te starten.");
  const result=calculateFreeResults(data.answers||{}), token=crypto.randomBytes(32).toString("hex"), ref=db.collection("freeScanInstances").doc(sessionId), existing=await ref.get();
  if(!existing.exists)throw new HttpsError("not-found","Scansessie niet gevonden.");
  if(existing.data().status!=="started"){const old=existing.data();return {result:old.result,reportUrl:`/gratis-teamscan/rapport/${old.reportToken}`,emailStatus:old.email?.status||"pending"};}
  const now=new Date(), reportExpiresAt=admin.firestore.Timestamp.fromMillis(Date.now()+90*86400000);
  await ref.update({status:"report_generated",completedAt:FieldValue.serverTimestamp(),participant:{firstName,email,role:String(participant.role||"").slice(0,100),organisation:String(participant.organisation||"").slice(0,120),teamSize:String(participant.teamSize||"").slice(0,30)},consents:{processing:{granted:true,at:now.toISOString(),version:"privacy-2026-07"},marketing:{granted:participant.consentMarketing===true,at:now.toISOString(),version:"marketing-2026-07"}},answers:data.answers,result,report:{version:"1.0.0",generatedAt:now.toISOString(),expiresAt:reportExpiresAt},reportToken:token,email:{status:"pending",attempts:0,templateVersion:"1.0.0"}});
  let emailStatus="pending", emailError="";
  try {
    const service=process.env.EMAILJS_SERVICE_ID, template=process.env.EMAILJS_FREE_SCAN_TEMPLATE_ID, publicKey=process.env.EMAILJS_PUBLIC_KEY;
    if(!service||!template||!publicKey) throw new Error("E-mailconfiguratie ontbreekt");
    const reportUrl=`https://www.mijnteamkompas.nl/gratis-teamscan/rapport/${token}`;
    const response=await fetch("https://api.emailjs.com/api/v1.0/email/send",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({service_id:service,template_id:template,user_id:publicKey,template_params:{to_email:email,to_name:firstName,subject:"Jouw persoonlijke Teamkompas staat klaar",strength:result.strengths[0].label,opportunity:result.opportunities[0].label,reflection:result.reflections[0],experiment:result.experiments[0],report_url:reportUrl,reply_to:"info@mijnteamkompas.nl"}})});
    if(!response.ok)throw new Error(`Providerstatus ${response.status}`); emailStatus="sent";
  } catch(err){emailStatus="failed";emailError=String(err.message||"Verzenden mislukt").slice(0,200);}
  await ref.update({status:emailStatus==="sent"?"email_sent":"email_failed",email:{status:emailStatus,attempts:1,lastAttemptAt:new Date().toISOString(),error:emailError}});
  return {result,reportUrl:`/gratis-teamscan/rapport/${token}`,emailStatus};
});

exports.getFreeScanReport = onCall(async (request) => {
  enforceFreeRate(request,30); const token=String(request.data?.token||"");
  if(!/^[a-f0-9]{64}$/.test(token))throw new HttpsError("permission-denied","Ongeldige rapporttoken.");
  const snap=await db.collection("freeScanInstances").where("reportToken","==",token).limit(1).get(); if(snap.empty)throw new HttpsError("not-found","Rapport niet gevonden.");
  const item=snap.docs[0].data(); if(item.anonymized||item.report?.expiresAt?.toMillis()<Date.now())throw new HttpsError("permission-denied","Rapport is verlopen.");
  return {participant:{firstName:item.participant?.firstName||""},result:item.result,completedAt:item.completedAt?.toDate().toISOString()||new Date().toISOString(),questionnaireVersion:item.questionnaireVersion};
});

exports.manageFreeScan = onCall(async (request) => {
  if(!isAdminRequest(request))throw new HttpsError("permission-denied","Alleen beheerders.");
  const {id,action}=request.data||{}, ref=db.collection("freeScanInstances").doc(String(id||"")), snap=await ref.get(); if(!snap.exists)throw new HttpsError("not-found","Inzending niet gevonden.");
  if(action==="delete"){await ref.delete();return {ok:true};}
  if(action==="anonymize"){await ref.update({participant:{firstName:"Geanonimiseerd",email:"",role:"",organisation:"",teamSize:""},answers:{},reportToken:FieldValue.delete(),anonymized:true,anonymizedAt:FieldValue.serverTimestamp(),status:"anonymized"});return {ok:true};}
  throw new HttpsError("invalid-argument","Onbekende beheeractie.");
});

// Publieke statuscontrole voor de gratis teamscan. Geeft geen gegevens prijs:
// bevestigt alleen dat de functies draaien en dat Firestore bereikbaar is.
// Wordt wekelijks automatisch bevraagd zodat een storing niet weken onopgemerkt blijft.
exports.healthCheck = onRequest(async (req, res) => {
  res.set("Cache-Control", "no-store");
  try {
    await db.collection("freeScanInstances").select().limit(1).get();
    res.status(200).json({
      ok: true,
      scan: "bereikbaar",
      questionnaireVersion: FREE_SCAN_VERSION,
      scoreModelVersion: FREE_SCORE_VERSION,
      checkedAt: new Date().toISOString(),
    });
  } catch (err) {
    res.status(503).json({ ok: false, fout: "database-onbereikbaar" });
  }
});

// De inlogmail van de samenwerkomgeving. Staat in een eigen bestand omdat het
// een los verhaal is: het maakt en verstuurt de inloglink zelf in plaats van
// dat aan Firebase over te laten. Zie functions/inloglink.js.
exports.stuurInloglink = require("./inloglink").stuurInloglink;
exports.stuurVraagAanMakers = require("./vraagAanMakers").stuurVraagAanMakers;
exports.wisselInlogcode = require("./inlogcode").wisselInlogcode;
exports.herinnerAanTerugblik = require("./terugblikmail").herinnerAanTerugblik;

// Inloggen met Face ID. Vier functies: twee om een sleutel aan te maken vanuit
// een sessie die er al is, twee om er mee in te loggen. Zie functions/passkey.js.
const passkey = require("./passkey");
exports.beginPasskey = passkey.beginPasskey;
exports.bewaarPasskey = passkey.bewaarPasskey;
exports.beginPasskeyInlog = passkey.beginPasskeyInlog;
exports.wisselPasskey = passkey.wisselPasskey;
exports.verwijderPasskeys = passkey.verwijderPasskeys;

// Een mail naar Bozidar zodra er een contactaanvraag, teamscanaanvraag,
// reflectiekaartaanvraag of ingevulde gratis scan binnenkomt.
const leadmelding = require("./leadmelding");
exports.meldContactaanvraag = leadmelding.meldContactaanvraag;
exports.meldTeamscanAanvraag = leadmelding.meldTeamscanAanvraag;
exports.meldReflectiekaartLead = leadmelding.meldReflectiekaartLead;
exports.meldGratisScan = leadmelding.meldGratisScan;

// Wie inlogt en van wie het profiel al klaarstaat, krijgt het meteen als
// voorstel. Herkenning gaat op het e-mailadres uit het inlogbewijs; zie
// profielclaim.js voor waarom dat hier gebeurt en niet in de app.
exports.claimProfiel = require("./profielclaim").claimProfiel;
