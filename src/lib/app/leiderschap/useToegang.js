// Wie mag het Leiderschapskompas zien?
//
// De pilot is besloten: alleen wie op de pilotlijst staat, plus de twee makers.
// Dit is de interface-kant; de databaseregels weigeren het hoe dan ook.

import { useEffect, useState } from "react";
import { useApp } from "../AppContext";
import { haalToegang } from "./opslag";

export default function useToegang() {
  const { gebruiker } = useApp();
  const [stand, setStand] = useState({ klaar: false, deelnemer: false, coach: false, maker: false });

  useEffect(() => {
    let geldig = true;
    if (!gebruiker) {
      setStand({ klaar: true, deelnemer: false, coach: false, maker: false });
      return () => {};
    }
    haalToegang(gebruiker.email).then((t) => {
      if (geldig) setStand({ klaar: true, ...t });
    });
    return () => {
      geldig = false;
    };
  }, [gebruiker]);

  return stand;
}
