// De ingang naar het Leiderschapskompas, alleen voor wie in de pilot zit.
//
// Wie niet op de pilotlijst staat, ziet hier niets: geen grijze kaart en geen
// slotje. Een besloten pilot hoort voor anderen niet als gemis te voelen.

import { Link } from "react-router-dom";
import useToegang from "../../../lib/app/leiderschap/useToegang";

export default function LeiderschapIngang({ kop = null }) {
  const toegang = useToegang();
  if (!toegang.klaar || !(toegang.deelnemer || toegang.maker)) return null;

  return (
    <section className="tk-groep">
      {kop && <h2 className="tk-groep-kop">{kop}</h2>}
      <Link to="/app/leiderschap" className="tk-kaart tk-toegang">
        <span className="tk-toegang-tekst">
          <span className="tk-toegang-titel">Leiderschapskompas</span>
          <span className="tk-toegang-uitleg">
            Besloten pilot. Wat doe jij als leider wanneer het spannend wordt? Twaalf situaties, een persoonlijk rapport en één
            praktijkproef van 30 dagen.
          </span>
        </span>
        <span className="tk-toegang-pijl" aria-hidden="true">→</span>
      </Link>
    </section>
  );
}
