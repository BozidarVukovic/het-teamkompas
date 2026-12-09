import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../../lib/app/AppContext";
import { heeftOmgeving } from "../../lib/app/teamomgevingOpslag";

// De ingang naar de teamomgeving.
//
// Dit was een onderstreepte tekstlink in een kaart. Daarmee zag de enige plek
// waar het werk van een heel team samenkomt eruit als een voetnoot -- en op een
// scherm waar verder alleen bollen met voornamen staan, is een blauwe streep
// niet het ding waar je oog naartoe gaat.
//
// De hele kaart is de knop. De pil rechts is een pijl geworden. Die pil was
// oranje gemaakt toen dit de enige actie op Start was; dat klopte toen. Sinds
// de twee hoofdroutes erboven staan, staan er drie oranje knoppen op één
// scherm en wijst oranje nergens meer naar. De ingang blijft een hele kaart --
// goed te raken en duidelijk klikbaar -- maar hij komt na de twee vragen waar
// dit scherm voor bestaat.
function Team({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15.5 19.5v-1.6a3.6 3.6 0 0 0-3.6-3.6H6.1a3.6 3.6 0 0 0-3.6 3.6v1.6" />
      <circle cx="9" cy="7.4" r="3.3" />
      <path d="M21.5 19.5v-1.6a3.6 3.6 0 0 0-2.7-3.5" />
      <path d="M15.2 4.3a3.3 3.3 0 0 1 0 6.2" />
    </svg>
  );
}

export default function TeamomgevingLink() {
  const { actiefTeam, gebruiker } = useApp();
  const [zichtbaarVoor, setZichtbaarVoor] = useState("");
  const sleutel = actiefTeam && gebruiker ? `${gebruiker.uid}/${actiefTeam.orgId}/${actiefTeam.teamId}` : "";
  useEffect(() => {
    let geldig = true;
    if (sleutel) heeftOmgeving(actiefTeam).then((ja) => {
      if (geldig) setZichtbaarVoor(ja ? sleutel : "");
    }).catch(() => {
      // Optionele ingang: geen onjuiste teamlink tonen bij ontbrekende toegang.
      if (geldig) setZichtbaarVoor("");
    });
    return () => { geldig = false; };
  }, [sleutel]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!sleutel || zichtbaarVoor !== sleutel) return null;
  const team = actiefTeam.teamNaam ? ` van ${actiefTeam.teamNaam}` : "";
  return (
    /* Dezelfde vorm als de twee routes op Start, met een eigen kompaskleur.
       Dit was een bredere kaart met een losse actieregel eronder; naast de
       nieuwe routes las dat als iets van een andere orde, terwijl het gewoon
       de derde plek is waar je heen kunt. */
    <Link className="tk-kaart tk-route" to="/app/teamomgeving" style={{ "--tk-route-kleur": "var(--tk-insights-groen)" }}>
      <span className="tk-route-ikoon"><Team /></span>
      <span className="tk-route-tekst">
        <strong className="tk-route-kop">Onze teamomgeving</strong>
        <small className="tk-route-uitleg">Onze afspraken, de volgende stap en de stukken{team}.</small>
      </span>
      <span className="tk-optie-pijl" aria-hidden="true">›</span>
    </Link>
  );
}
