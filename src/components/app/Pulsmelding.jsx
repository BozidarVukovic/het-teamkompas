// Staat er een pulsmeting open die jij nog niet hebt ingevuld?
//
// De teamcheck is het enige in deze omgeving met een moment: hij gaat open,
// je vult in, hij gaat dicht. Dat moment stond alleen in de teamomgeving zelf,
// achter een onderdeel dat je moest openklappen. Wie inlogde zag nergens dat
// er iets van hem werd gevraagd -- en bij een meting die dertig dagen na de
// start hoort, is "ik wist niet dat het openstond" een antwoord dat je mist.
//
// Daarom hier, op het scherm waar iedereen binnenkomt. Hij verdwijnt zodra je
// hebt ingevuld: dan is er niets meer te doen en hoort er niets meer te staan.

import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../../lib/app/AppContext";
import { RONDES, RONDE_IDS } from "../../lib/app/teamcheck";
import { haalRondes, haalEigenAntwoord } from "../../lib/app/teamcheckOpslag";

/**
 * @param onStaat  wordt aangeroepen met true of false zodra bekend is of er
 *   een open ronde voor jou is. Start gebruikt dat om niet twee uitnodigingen
 *   met een volle knop boven elkaar te zetten.
 */
export default function Pulsmelding({ onStaat }) {
  const { actiefTeam, gebruiker } = useApp();
  const [open, setOpen] = useState(null);

  const laad = useCallback(async () => {
    if (!actiefTeam || !gebruiker) return;
    try {
      const standen = await haalRondes(actiefTeam, RONDE_IDS);
      // De eerste ronde die openstaat. Meer dan één tegelijk hoort niet voor
      // te komen, en als het toch gebeurt is de vroegste de bedoelde.
      const id = RONDE_IDS.find((r) => (standen[r] || {}).status === "open");
      if (!id) { setOpen(null); return; }
      const eigen = await haalEigenAntwoord(actiefTeam, id, gebruiker.uid);
      setOpen(eigen ? null : RONDES.find((r) => r.id === id) || null);
    } catch {
      // Geen melding tonen als dit niet lukt. Het is een uitnodiging, geen
      // functie: een foutmelding op het beginscherm is erger dan een gemiste
      // tegel, en de teamcheck zelf zegt het alsnog.
      setOpen(null);
    }
  }, [actiefTeam, gebruiker]);

  useEffect(() => { laad(); }, [laad]);
  useEffect(() => { if (onStaat) onStaat(Boolean(open)); }, [open, onStaat]);

  if (!open) return null;

  return (
    <div className="tk-puls">
      <p className="tk-puls-kop">
        <span aria-hidden="true">●</span> De pulsmeting staat open
      </p>
      <p className="tk-puls-tekst">
        Na {open.dagen} dagen: {open.naam.toLowerCase()}. {open.vraag} Acht korte vragen en één
        open vraag, anoniem. Je collega&apos;s zien je antwoorden niet.
      </p>
      <Link className="tk-knop tk-knop-klein" to="/app/teamomgeving/teamcheck">
        Naar de pulsmeting
      </Link>
    </div>
  );
}
