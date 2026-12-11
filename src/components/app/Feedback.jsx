// Een vraag of een opmerking naar de makers.
//
// Hier stond een hulpchat: een paneel waarin je een vraag kon typen en dat
// antwoord gaf uit een bibliotheek die wij hadden geschreven. Deterministisch,
// zonder taalmodel, en dat was de bedoeling. Maar wie zelf een vraag mag typen
// verwacht ook antwoord op de vraag die hij stelt, en niet op de vraag die wij
// hadden bedacht. "Ik wil mijn antwoord op vraag 8 aanpassen" leverde iets heel
// anders op. Een antwoord dat ernaast zit is erger dan geen antwoord: het kost
// tijd en het neemt het vertrouwen mee.
//
// Wat eronder zat is gebleven: de weg naar een mens. Die staat nu niet meer
// achter een zwevende knop op elk scherm, maar in het accountmenu en op deze
// pagina. Uit de weg, zodat je er alleen komt als je echt iets wilt zeggen --
// en vindbaar op de plek waar je al heen gaat voor alles wat met jou te maken
// heeft.
//
// Het heet geen "hulp" meer. Vragen zijn welkom, maar een opmerking over een
// scherm dat niet deugt is net zo bruikbaar, en die krijg je niet binnen als je
// er "hulp" boven zet.

import { useState } from "react";
import { useApp } from "../../lib/app/AppContext";
import { MAX_VRAAG, stuurVraagAanMakers } from "../../lib/app/vraagAanMakers";

export default function Feedback() {
  const { naam, actiefTeam } = useApp();
  const [tekst, setTekst] = useState("");
  const [bezig, setBezig] = useState(false);
  const [verstuurd, setVerstuurd] = useState(false);
  const [fout, setFout] = useState("");

  async function versturen(e) {
    e.preventDefault();
    if (bezig) return;
    setBezig(true);
    setFout("");
    try {
      await stuurVraagAanMakers({
        vraag: tekst,
        scherm: "gegevens",
        teamNaam: (actiefTeam && actiefTeam.teamNaam) || "",
        naam,
      });
      setVerstuurd(true);
      setTekst("");
    } catch (err) {
      setFout((err && err.message) || "Het versturen is niet gelukt. Probeer het zo nog eens.");
    }
    setBezig(false);
  }

  return (
    <div className="tk-kaart" id="feedback">
      <h2>Vraag of feedback</h2>
      <p>
        Loop je ergens tegenaan, of kan iets beter? Schrijf het hier op; het komt rechtstreeks bij
        Bozidar en Ed terecht. Opmerkingen zijn net zo welkom als vragen.
      </p>

      <form onSubmit={versturen}>
        <label className="tk-label" htmlFor="tk-feedback">Wat wil je kwijt?</label>
        <textarea
          id="tk-feedback"
          className="tk-tekstvak"
          rows={4}
          maxLength={MAX_VRAAG}
          value={tekst}
          onChange={(e) => { setTekst(e.target.value); setVerstuurd(false); }}
          placeholder="Waar loop je tegenaan, of wat zou je anders doen?"
        />
        <p className="tk-fijn">
          Je naam en e-mailadres gaan mee, anders kunnen we niet antwoorden. Je teamgenoten zien
          hier niets van.
        </p>
        {fout && <p className="tk-melding tk-melding-fout" role="alert">{fout}</p>}
        {verstuurd && <p className="tk-melding" role="status">
          Verstuurd. We antwoorden op het adres waarmee je inlogt.
        </p>}
        <div className="tk-knoppen" style={{ marginTop: 8 }}>
          <button type="submit" className="tk-knop tk-knop-rand tk-knop-klein" disabled={bezig || tekst.trim().length < 5}>
            {bezig ? "Bezig…" : "Versturen"}
          </button>
        </div>
      </form>
    </div>
  );
}
