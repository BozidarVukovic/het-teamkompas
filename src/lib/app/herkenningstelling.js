// Wat de regels over de vraagingang bij elkaar zeggen.
//
// Losse module zonder database-import, zodat er een test op kan draaien
// zonder Firebase op te starten. Dezelfde reden als bij voorstelOpschonen.js:
// een telling die bepaalt waar we na de pilot naar kijken, hoort niet
// ongetest te zijn omdat hij toevallig naast een import staat.

/** De vier manieren waarop een gestelde vraag kan aflopen. */
export const UITKOMSTEN = ["duidelijk", "keuze", "onbekend", "lijst"];

/**
 * De cijfers die ertoe doen.
 *
 * `raak` is het aandeel vragen waar een situatie uit kwam waarmee de gebruiker
 * ook verderging. Dat is de enige maat die telt: een voorstel dat niemand
 * aanklikt, is geen treffer.
 */
export function cijfers(regels = []) {
  const totaal = regels.length;
  const perUitkomst = Object.fromEntries(UITKOMSTEN.map((u) => [u, 0]));
  const perSituatie = new Map();
  let metSituatie = 0;
  let doorgevraagd = 0;

  for (const r of regels) {
    if (perUitkomst[r.uitkomst] === undefined) continue;
    perUitkomst[r.uitkomst] += 1;
    if (r.stappen > 0) doorgevraagd += 1;
    if (r.situatieId) {
      metSituatie += 1;
      perSituatie.set(r.situatieId, (perSituatie.get(r.situatieId) || 0) + 1);
    }
  }

  return {
    totaal,
    perUitkomst,
    doorgevraagd,
    raak: totaal === 0 ? 0 : metSituatie / totaal,
    situaties: [...perSituatie.entries()]
      .map(([id, aantal]) => ({ id, aantal }))
      .sort((a, b) => b.aantal - a.aantal || a.id.localeCompare(b.id)),
  };
}
