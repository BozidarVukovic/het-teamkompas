// Veelgestelde vragen: één vorm voor de hele site.
//
// Gebouwd op <details>, zodat de antwoorden altijd in de HTML staan (goed
// voor Google en voor wie zonder JavaScript leest) en het openen zonder
// state werkt. Het standaardpijltje van de browser is weggehaald; rechts
// staat een eigen plusteken dat bij openen een min wordt.
//
// items: lijst van [vraag, antwoord] of { vraag, antwoord }. Een antwoord
// mag tekst of JSX zijn. variant: "licht" (standaard) of "donker" voor
// secties op een donkere achtergrond.

function normaliseer(item) {
  if (Array.isArray(item)) return { vraag: item[0], antwoord: item[1] };
  return { vraag: item.vraag ?? item.q, antwoord: item.antwoord ?? item.a };
}

export default function Faq({ items, variant = "licht", className = "", style }) {
  return (
    <div className={`tk-faq tk-faq--${variant} ${className}`.trim()} style={style}>
      {items.map((item) => {
        const { vraag, antwoord } = normaliseer(item);
        return (
          <details key={vraag} className="tk-faq__item">
            <summary className="tk-faq__vraag">
              <span>{vraag}</span>
              <span className="tk-faq__teken" aria-hidden="true" />
            </summary>
            <div className="tk-faq__antwoord">
              {typeof antwoord === "string" ? <p>{antwoord}</p> : antwoord}
            </div>
          </details>
        );
      })}
    </div>
  );
}
