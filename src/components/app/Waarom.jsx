// Eén zin zichtbaar, de rest achter een knopje.
//
// Voor de uitleg die hier hoort te staan maar op een telefoon in de weg zit.
// De korte zin is geen samenvatting die het achterliggende overbodig maakt:
// hij moet op zichzelf waar zijn, want de helft van de mensen klapt nooit
// open. Wat achter het knopje staat, is de onderbouwing -- niet de kern.
//
// Wanneer het open staat bij het openen van het scherm, staat in
// lib/app/uitleg.js: op een laptop open, op een telefoon dicht.

import { useState } from "react";
import { staatOpenBijStart } from "../../lib/app/uitleg";

export default function Waarom({ kort, label = "Waarom?", children, id }) {
  const [open, setOpen] = useState(() => staatOpenBijStart());
  const [vlak] = useState(() => id || `tk-vouw-${Math.random().toString(36).slice(2, 9)}`);

  return (
    <div className="tk-vouw">
      {kort && <p className="tk-fijn tk-vouw-kort">{kort}</p>}
      <button
        type="button"
        className="tk-uitklap tk-vouw-knop"
        aria-expanded={open}
        aria-controls={vlak}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="tk-optie-pijl" aria-hidden="true">›</span> {open ? "Minder" : label}
      </button>
      {open && (
        <div className="tk-vouw-meer" id={vlak}>
          {children}
        </div>
      )}
    </div>
  );
}
