// Een vraag uit de app rechtstreeks bij Bozidar en Ed.
//
// De hulpchat kent deze omgeving en de adviseur kent zestien situaties. Alles
// wat daarbuiten valt eindigde bij "vraag het degene die het team beheert",
// en dat is bij een klant iemand die de omgeving zelf net kent.
//
// Anders dan de rest van wat de app vastlegt, gaat hier wél een naam mee. Dat
// is het punt: iemand stelt een vraag omdat hij antwoord wil. Het scherm zegt
// dat vóór het versturen, en het e-mailadres komt uit het inlogbewijs en niet
// uit de browser -- zo kan niemand een vraag op naam van een ander sturen.

import { getFunctions, httpsCallable } from "firebase/functions";

/** Langer dan dit is geen vraag meer maar een verhaal. */
export const MAX_VRAAG = 1000;

export async function stuurVraagAanMakers({ vraag, scherm = "", teamNaam = "", naam = "" }) {
  const schoon = String(vraag || "").trim().slice(0, MAX_VRAAG);
  if (schoon.length < 5) throw new Error("Schrijf even op waar het over gaat.");

  const functies = getFunctions(undefined, "us-central1");
  await httpsCallable(functies, "stuurVraagAanMakers")({
    vraag: schoon,
    scherm,
    teamNaam,
    naam,
  });
  return true;
}
