// Leiderschapskompas: wie mag wat.
//
// De beloftes die in de databaseregels moeten staan, niet alleen op het scherm:
//   - alleen wie op de pilotlijst staat, start een ronde;
//   - een ronde is van de deelnemer, ook de makers lezen hem niet;
//   - een afgerond rapport verandert niet meer;
//   - delen kan alleen met een bevoegde coach, en die leest alleen wat met hem
//     gedeeld is.
//
// Draait met `npm run test:regels`. Zonder emulator slaat deze suite zichzelf
// over; dat staat dan in de uitvoer.

import test from "node:test";
import fs from "node:fs";
import { initializeTestEnvironment, assertFails, assertSucceeds } from "@firebase/rules-unit-testing";
import { collection, deleteDoc, doc, getDoc, getDocs, query, setDoc, updateDoc, where } from "firebase/firestore";

let draait = false;
try {
  draait = (await fetch("http://127.0.0.1:8080/")).status < 500;
} catch {
  /* De losse suite meldt de overgeslagen beveiligingstest. */
}

const MAKER = "bozidar@mijnteamkompas.nl";

test("leiderschapskompas: pilot, privé rapport en delen met een coach", { skip: !draait }, async (t) => {
  const env = await initializeTestEnvironment({
    projectId: "leiderschap-regeltest",
    firestore: { host: "127.0.0.1", port: 8080, rules: fs.readFileSync("firestore.rules", "utf8") },
  });

  const db = (uid, email) => env.authenticatedContext(uid, { email }).firestore();
  const ada = () => db("ada", "ada@klant.nl");
  const buiten = () => db("buiten", "buiten@klant.nl");
  const coach = () => db("coach", "coach@klant.nl");
  const nietCoach = () => db("bert", "bert@klant.nl");
  const maker = () => db("maker", MAKER);

  const nieuweRonde = (uid = "ada") => ({
    uid, naam: "Ada", versie: "lk-2026.11-v1", status: "bezig", antwoorden: {}, gedeeldMet: null,
  });

  try {
    await env.clearFirestore();
    await env.withSecurityRulesDisabled(async (ctx) => {
      const d = ctx.firestore();
      await setDoc(doc(d, "leiderschapspilot/ada@klant.nl"), { rol: "deelnemer" });
      await setDoc(doc(d, "leiderschapspilot/bert@klant.nl"), { rol: "deelnemer" });
      await setDoc(doc(d, "leiderschapspilot/coach@klant.nl"), { rol: "coach" });
    });

    await t.test("de pilotlijst: alleen de makers beheren, je ziet alleen of jij erop staat", async () => {
      await assertSucceeds(getDoc(doc(ada(), "leiderschapspilot/ada@klant.nl")));
      await assertFails(getDoc(doc(ada(), "leiderschapspilot/bert@klant.nl")));
      await assertFails(getDocs(collection(ada(), "leiderschapspilot")));
      await assertFails(setDoc(doc(ada(), "leiderschapspilot/ada@klant.nl"), { rol: "coach" }));
      await assertSucceeds(getDocs(collection(maker(), "leiderschapspilot")));
      await assertSucceeds(setDoc(doc(maker(), "leiderschapspilot/nieuw@klant.nl"), { rol: "deelnemer" }));
    });

    await t.test("alleen wie in de pilot zit, start een ronde", async () => {
      await assertSucceeds(setDoc(doc(ada(), "leiderschapsrondes/r1"), nieuweRonde()));
      await assertFails(setDoc(doc(buiten(), "leiderschapsrondes/r2"), nieuweRonde("buiten")));
      await assertFails(setDoc(doc(ada(), "leiderschapsrondes/r3"), nieuweRonde("bert")));
      await assertFails(setDoc(doc(ada(), "leiderschapsrondes/r4"), { ...nieuweRonde(), rapport: { nep: true } }));
      await assertFails(setDoc(doc(ada(), "leiderschapsrondes/r5"), { ...nieuweRonde(), gedeeldMet: "coach@klant.nl" }));
    });

    await t.test("een ronde is van de deelnemer, ook de makers lezen niet mee", async () => {
      await assertSucceeds(getDoc(doc(ada(), "leiderschapsrondes/r1")));
      await assertFails(getDoc(doc(maker(), "leiderschapsrondes/r1")));
      await assertFails(getDoc(doc(coach(), "leiderschapsrondes/r1")));
      await assertSucceeds(getDocs(query(collection(ada(), "leiderschapsrondes"), where("uid", "==", "ada"))));
    });

    await t.test("tussentijds opslaan en afronden", async () => {
      await assertSucceeds(updateDoc(doc(ada(), "leiderschapsrondes/r1"), { antwoorden: { S01: { eerste: "A" } } }));
      await assertFails(updateDoc(doc(ada(), "leiderschapsrondes/r1"), { versie: "lk-2027-v2" }));
      await assertFails(updateDoc(doc(ada(), "leiderschapsrondes/r1"), { gedeeldMet: "coach@klant.nl" }));
      await assertFails(updateDoc(doc(nietCoach(), "leiderschapsrondes/r1"), { antwoorden: {} }));
      await assertSucceeds(updateDoc(doc(ada(), "leiderschapsrondes/r1"), { status: "afgerond", rapport: { profiel: { naam: "X" } } }));
    });

    await t.test("een afgerond rapport verandert niet meer", async () => {
      await assertFails(updateDoc(doc(ada(), "leiderschapsrondes/r1"), { rapport: { profiel: { naam: "Anders" } } }));
      await assertFails(updateDoc(doc(ada(), "leiderschapsrondes/r1"), { antwoorden: {} }));
      await assertFails(updateDoc(doc(ada(), "leiderschapsrondes/r1"), { status: "bezig" }));
    });

    await t.test("delen kan alleen met een bevoegde coach", async () => {
      await assertFails(updateDoc(doc(ada(), "leiderschapsrondes/r1"), { gedeeldMet: "bert@klant.nl", gedeeldOp: null }));
      await assertFails(updateDoc(doc(ada(), "leiderschapsrondes/r1"), { gedeeldMet: "vreemde@ergens.nl", gedeeldOp: null }));
      await assertSucceeds(updateDoc(doc(ada(), "leiderschapsrondes/r1"), { gedeeldMet: "coach@klant.nl", gedeeldOp: null }));
    });

    await t.test("de coach leest alleen wat met hem gedeeld is", async () => {
      await assertSucceeds(getDoc(doc(coach(), "leiderschapsrondes/r1")));
      await assertFails(getDoc(doc(nietCoach(), "leiderschapsrondes/r1")));
      await assertSucceeds(
        getDocs(query(collection(coach(), "leiderschapsrondes"), where("gedeeldMet", "==", "coach@klant.nl"), where("status", "==", "afgerond")))
      );
      await assertFails(updateDoc(doc(coach(), "leiderschapsrondes/r1"), { gedeeldMet: null }));
    });

    await t.test("delen stoppen en weggooien kan alleen de deelnemer", async () => {
      await assertSucceeds(updateDoc(doc(ada(), "leiderschapsrondes/r1"), { gedeeldMet: null, gedeeldOp: null }));
      await assertFails(getDoc(doc(coach(), "leiderschapsrondes/r1")));
      await assertFails(deleteDoc(doc(maker(), "leiderschapsrondes/r1")));
      await assertSucceeds(deleteDoc(doc(ada(), "leiderschapsrondes/r1")));
    });
  } finally {
    await env.cleanup();
  }
});
