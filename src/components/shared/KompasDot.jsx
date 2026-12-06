import { PUB } from "../../styles/tokens";

/**
 * De kompasstip uit het logo.
 *
 * De vier kwarten staan zoals ze in de huisstijl staan: linksboven
 * Verandering (blauw), rechtsboven Veiligheid (groen), rechtsonder Energie
 * (oranje), linksonder Leren (paars). Een conic-gradient begint bovenaan en
 * loopt met de klok mee, dus die volgorde is groen, oranje, paars, blauw.
 *
 * Dat stond hier lange tijd anders, en daardoor hadden drie van de vier
 * domeinen in de app een andere kleur dan op het kompas waar dit bedrijf om
 * draait. Het verschil valt pas op als je ze naast elkaar legt, en dan valt
 * het niet meer weg te kijken.
 */
export default function KompasDot({ size = 26 }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        flexShrink: 0,
        background: `conic-gradient(${PUB.groen} 0 25%,${PUB.oranje} 25% 50%,${PUB.paars} 50% 75%,${PUB.blauw} 75% 100%)`,
        boxShadow: "0 10px 30px rgba(0,0,0,.18)",
      }}
    />
  );
}