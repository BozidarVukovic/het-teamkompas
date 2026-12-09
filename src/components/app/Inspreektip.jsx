// Eén regel bij een tekstvak: je kunt dit ook inspreken.
//
// Wanneer hij komt staat in lib/app/inspreken.js: alleen op een toestel met
// een aanraaktoetsenbord, alleen boven een leeg vak, en niet meer nadat
// iemand hier ergens is begonnen met typen.
//
// Er stond eerst een knopje "Duidelijk" achter. Dat was er een te veel: een
// tip die zichzelf op het goede moment terugtrekt, hoeft niet ook nog om een
// handeling te vragen. Het moment waarop hij zich terugtrekt is dat je begint
// -- vanaf dan weet je hoe je toetsenbord werkt, en bij elk volgend vak zou
// hij ruis zijn.

import { useEffect, useRef, useState } from "react";
import { magTonen, onthoudGetypt } from "../../lib/app/inspreken";
import Icoon from "../shared/Icoon";

export default function Inspreektip({ leeg = true }) {
  // Eén keer bij het openen bepaald. Zou dit meelopen met elke toetsaanslag,
  // dan knipperde de tip weg en terug bij het wissen van een laatste letter.
  const [mag] = useState(() => magTonen({ leeg }));
  const wasLeeg = useRef(leeg);

  useEffect(() => {
    if (wasLeeg.current && !leeg) {
      // Hier begint iemand te typen of in te spreken. Dat is het signaal dat
      // de tip zijn werk heeft gedaan -- overal, niet alleen in dit vak.
      onthoudGetypt();
      wasLeeg.current = false;
    }
  }, [leeg]);

  if (!mag || !leeg) return null;

  return (
    <p className="tk-fijn tk-inspreektip">
      <Icoon naam="microfoon" /> Liever praten dan typen? Tik in het vak en dan op het
      microfoontje op je toetsenbord.
    </p>
  );
}
