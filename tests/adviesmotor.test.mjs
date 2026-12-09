// Tests voor de regelmotor achter "Genereer advies" in de beheeromgeving.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const motor = require("../functions/adviesmotor.js");

const MW = { id: "mw", trajectRol: "medewerkers", doelgroep: "Teamlid", type: "medewerkersscan" };
const MG = { id: "mg", trajectRol: "management", doelgroep: "Leidinggevende", type: "managementscan" };

// Vult alle schaalvragen van een groep met één waarde per domein.
const SCHAAL = {
  team: { veiligheid: [1006, 1007, 1008, 1009, 1010], verandering: [1012, 1013, 1014, 1015], energie: [1017, 1018, 1019, 1020], leren: [1022, 1023, 1024, 1025], samenwerking: [1001, 1002, 1003, 1004], richting: [1027, 1028] },
  management: { veiligheid: [2006, 2007, 2008, 2009, 2010], verandering: [2012, 2013, 2014, 2015], energie: [2017, 2018, 2019, 2020], leren: [2022, 2023, 2024, 2025], samenwerking: [2001, 2002, 2003, 2004], richting: [2027, 2028] },
};
function antwoord(vragenlijstId, groep, waarden, extra = {}) {
  const antwoorden = { ...extra };
  for (const [domein, ids] of Object.entries(SCHAAL[groep])) for (const id of ids) antwoorden[id] = waarden[domein];
  return { vragenlijstId, antwoorden };
}

function maak(teamWaarden, mgWaarden, { aantalTeam = 6, extra = {}, teamwiel = null } = {}) {
  const antwoorden = [];
  for (let i = 0; i < aantalTeam; i++) antwoorden.push(antwoord("mw", "team", teamWaarden, extra));
  if (mgWaarden) antwoorden.push(antwoord("mg", "management", mgWaarden));
  const berekend = motor.berekenDomeinen({ vragenlijsten: [MW, MG], antwoorden });
  const advies = motor.stelAdviesSamen({ ...berekend, teamwiel, klantNaam: "Testklant", rapportageNaam: "Team A" });
  return { berekend, advies };
}

const per = (berekend, key) => berekend.domeinen.find((d) => d.key === key);

test("rekent team en management apart, met het verschil als management min team", () => {
  const { berekend } = maak(
    { veiligheid: 2.5, verandering: 3, energie: 3, leren: 3, samenwerking: 4, richting: 4 },
    { veiligheid: 4, verandering: 3, energie: 3, leren: 3, samenwerking: 4, richting: 4 }
  );
  const v = per(berekend, "veiligheidLeiderschap");
  assert.equal(v.team, 2.5);
  assert.equal(v.management, 4);
  assert.equal(v.gap, 1.5);
  assert.equal(v.score, 2.5, "de teamscore is leidend");
  assert.deepEqual(berekend.respondenten, { team: 6, management: 1 });
});

test("verwijderde antwoorden en waarden buiten 1 tot 5 tellen niet mee", () => {
  const antwoorden = [
    antwoord("mw", "team", { veiligheid: 4, verandering: 4, energie: 4, leren: 4, samenwerking: 4, richting: 4 }),
    { ...antwoord("mw", "team", { veiligheid: 1, verandering: 1, energie: 1, leren: 1, samenwerking: 1, richting: 1 }), verwijderd: true },
    antwoord("mw", "team", { veiligheid: 9, verandering: 0, energie: "4", leren: 4, samenwerking: 4, richting: 4 }),
  ];
  const { domeinen, respondenten } = motor.berekenDomeinen({ vragenlijsten: [MW, MG], antwoorden });
  assert.equal(respondenten.team, 2);
  assert.equal(domeinen.find((d) => d.key === "veiligheidLeiderschap").score, 4);
  assert.equal(domeinen.find((d) => d.key === "energieMotivatie").score, 4, "tekst '4' telt als 4");
});

test("vult alle velden die de beheeromgeving toont", () => {
  const { advies } = maak(
    { veiligheid: 3, verandering: 3.2, energie: 2.6, leren: 3.4, samenwerking: 4, richting: 3.8 },
    { veiligheid: 4, verandering: 3.5, energie: 3.5, leren: 4, samenwerking: 4.2, richting: 4.2 }
  );
  for (const veld of ["kernobservatie", "belangrijkstePatroon", "perceptiegap", "teamwielDuiding", "risicoAlsNietsVerandert", "adviesVoorLeidinggevende", "adviesVoorTeam", "toonEnGebruik"]) {
    assert.equal(typeof advies[veld], "string", veld);
    assert.ok(advies[veld].length > 20, veld);
  }
  assert.ok(advies.vervolgstappen.length >= 3);
  assert.ok(advies.voorstelTeamsessie.opbouw.every((o) => o.onderdeel && o.tijd && o.werkvorm && o.doel));
  assert.match(advies.toonEnGebruik, /zonder taalmodel/);
});

test("herkent het patroon prettig samenwerken maar niet alles wordt gezegd", () => {
  const { advies } = maak(
    { veiligheid: 3, verandering: 3.8, energie: 3.8, leren: 3.8, samenwerking: 4.2, richting: 3.8 },
    null
  );
  assert.match(advies.belangrijkstePatroon, /^Prettig samenwerken/);
});

test("zet bij een onveilig team eerst een gesprek met de leidinggevende", () => {
  const { advies } = maak(
    { veiligheid: 2.2, verandering: 3, energie: 2.5, leren: 3, samenwerking: 3.6, richting: 3.6 },
    { veiligheid: 4, verandering: 3.5, energie: 3.5, leren: 3.5, samenwerking: 4, richting: 4 }
  );
  assert.match(advies.vervolgstappen[0], /één op één met de leidinggevende/);
  assert.match(advies.voorstelTeamsessie.opbouw[0].werkvorm, /zonder namen/);
});

test("benoemt een grote perceptiegap met de juiste richting", () => {
  const hoger = maak(
    { veiligheid: 3.8, verandering: 3.8, energie: 3.8, leren: 3.8, samenwerking: 3.8, richting: 2.8 },
    { veiligheid: 3.8, verandering: 3.8, energie: 3.8, leren: 3.8, samenwerking: 3.8, richting: 4.4 }
  ).advies;
  assert.match(hoger.perceptiegap, /De leidinggevende ervaart dit domein positiever/);

  const lager = maak(
    { veiligheid: 4, verandering: 4, energie: 4, leren: 4, samenwerking: 4, richting: 4 },
    { veiligheid: 4, verandering: 4, energie: 3, leren: 4, samenwerking: 4, richting: 4 }
  ).advies;
  assert.match(lager.perceptiegap, /Het team ervaart dit domein positiever/);

  const zonder = maak({ veiligheid: 4, verandering: 4, energie: 4, leren: 4, samenwerking: 4, richting: 4 }, null).advies;
  assert.match(zonder.perceptiegap, /niet te berekenen/);
});

test("vertaalt teamwielkleuren naar voorkeursgedrag zonder kleurlabels als oordeel", () => {
  const { advies } = maak(
    { veiligheid: 3.8, verandering: 3.8, energie: 3.8, leren: 3, samenwerking: 3.8, richting: 3.8 },
    null,
    { teamwiel: { beschikbaar: true, dominanteVoorkeuren: ["Vurig rood", "Zonnig geel"], ondervertegenwoordigdeVoorkeuren: ["Koel blauw"] } }
  );
  assert.match(advies.teamwielDuiding, /tempo, richting en resultaat/);
  assert.match(advies.teamwielDuiding, /aandachtspunt verbeteren en leren/);
  assert.doesNotMatch(advies.teamwielDuiding, /team is (rood|geel|blauw|groen)/i);
  assert.ok(advies.vervolgstappen.some((s) => s.startsWith("Teamwiel:")));
});

test("telt thema's in open antwoorden zonder ze te citeren", () => {
  const { advies } = maak(
    { veiligheid: 3.8, verandering: 3.8, energie: 3, leren: 3.8, samenwerking: 3.8, richting: 3.8 },
    null,
    { extra: { 1021: "De werkdruk is te hoog en er is weinig herstel" } }
  );
  assert.match(advies.kernobservatie, /energie en motivatie \(6\)/);
  assert.doesNotMatch(advies.kernobservatie, /werkdruk is te hoog/);
});

test("waarschuwt bij minder dan drie teamleden", () => {
  const { advies } = maak({ veiligheid: 4, verandering: 4, energie: 4, leren: 4, samenwerking: 4, richting: 4 }, null, { aantalTeam: 2 });
  assert.match(advies.kernobservatie, /indicatief/);
});

test("weigert een advies zonder bruikbare antwoorden", () => {
  const berekend = motor.berekenDomeinen({ vragenlijsten: [MW, MG], antwoorden: [] });
  assert.throws(() => motor.stelAdviesSamen({ ...berekend }), /nog geen bruikbare antwoorden/);
});

test("dezelfde invoer geeft altijd hetzelfde advies", () => {
  const w = { veiligheid: 3.1, verandering: 2.9, energie: 3.3, leren: 3.6, samenwerking: 3.9, richting: 3.2 };
  assert.deepEqual(maak(w, w).advies, maak(w, w).advies);
});
