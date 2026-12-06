// Eén regel bij een tekstvak: je kunt dit ook inspreken.
//
// Wanneer hij komt staat in lib/app/inspreken.js: alleen op een toestel met
// een aanraaktoetsenbord, en niet meer nadat iemand hem heeft weggeklikt.

import { useState } from "react";
import { magTonen, onthoudGezien } from "../../lib/app/inspreken";

export default function Inspreektip() {
  const [toon, setToon] = useState(() => magTonen());
  if (!toon) return null;

  return (
    <p className="tk-fijn tk-inspreektip">
      <span aria-hidden="true">🎙</span> Liever praten dan typen? Tik in het vak en dan op het
      microfoontje op je toetsenbord.{" "}
      <button
        type="button"
        className="tk-tekstknop"
        onClick={() => {
          onthoudGezien();
          setToon(false);
        }}
      >
        Duidelijk
      </button>
    </p>
  );
}
