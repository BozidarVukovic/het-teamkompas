// De twee ingangen van de samenwerkingstool.
//
// De eerste begint bij een collega: je kiest iemand en krijgt advies over het
// samenwerken met die persoon. De tweede begint bij een taak: je beschrijft
// waar je vastloopt en de app kijkt wie daarbij zou kunnen helpen.
//
// Staat op allebei de schermen, zodat je altijd ziet welke ingang je gebruikt
// en met één tik naar de andere kunt. Geen nieuw menu-item: in de balk staat
// "Samenwerken", en dit zijn twee manieren om daaraan te beginnen.
//
// Twee volle kaarten met uitleg eronder kostten een halve schermhoogte op een
// telefoon, terwijl dit niet de vraag van het scherm is maar de context ervan:
// je hebt hier al voor gekozen door op Start op een route te tikken. Daarom
// een schakelaar met twee woorden per kant.

import { NavLink } from "react-router-dom";

export default function IngangKeuze() {
  return (
    <nav className="tk-ingangen" aria-label="Hoe wil je beginnen?">
      <NavLink to="/app/samenwerken" end className={({ isActive }) => (isActive ? "tk-ingang actief" : "tk-ingang")}>
        Met een collega
      </NavLink>
      <NavLink to="/app/hulp" className={({ isActive }) => (isActive ? "tk-ingang actief" : "tk-ingang")}>
        Hulp bij een taak
      </NavLink>
    </nav>
  );
}
