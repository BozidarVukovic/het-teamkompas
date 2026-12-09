// Schema's voor de kennispagina's, december 2026.
//
// De kennispagina's waren na de opening vooral tekst en kaartjes. Elk schema
// hier laat het kernidee van één pagina in één beeld zien. Ze zijn gewone
// HTML met de klassen .tk-schema-* uit global.css, geen plaatjes: zo schalen
// ze mee op de telefoon en blijft de tekst leesbaar voor schermlezers en
// zoekmachines. Kleuren komen uit de huisstijl (--tk-color-*).

// Eigenaarschap: het zichzelf versterkende patroon. Op een breed scherm een
// lus van zes stappen (1-2-3 rechtsom, 4-5-6 terug), op de telefoon een rij
// onder elkaar met "en weer terug naar 1".
export function EigenaarschapPatroon({ stappen }) {
  const [a, b, c, d, e, f] = stappen;
  const Kaart = ({ nr, stap }) => (
    <div className="tk-schema-kaart">
      <span className="tk-schema-nr" aria-hidden="true">{nr}</span>
      <strong>{stap[0]}</strong>
      <span>{stap[1]}</span>
    </div>
  );
  return (
    <figure className="tk-schema-lus" aria-label="Een patroon in zes stappen dat zichzelf versterkt: hoe meer de leidinggevende overneemt, hoe minder het team zelf denkt">
      <ol className="tk-schema-lus-raster">
        <li style={{ gridArea: "a" }}><Kaart nr={1} stap={a} /></li>
        <li aria-hidden="true" className="tk-schema-pijl" style={{ gridArea: "p1" }}>→</li>
        <li style={{ gridArea: "b" }}><Kaart nr={2} stap={b} /></li>
        <li aria-hidden="true" className="tk-schema-pijl" style={{ gridArea: "p2" }}>→</li>
        <li style={{ gridArea: "c" }}><Kaart nr={3} stap={c} /></li>
        <li aria-hidden="true" className="tk-schema-pijl tk-schema-pijl--neer" style={{ gridArea: "p3" }}>↓</li>
        <li style={{ gridArea: "d" }}><Kaart nr={4} stap={d} /></li>
        <li aria-hidden="true" className="tk-schema-pijl" style={{ gridArea: "p4" }}>←</li>
        <li style={{ gridArea: "e" }}><Kaart nr={5} stap={e} /></li>
        <li aria-hidden="true" className="tk-schema-pijl" style={{ gridArea: "p5" }}>←</li>
        <li style={{ gridArea: "f" }}><Kaart nr={6} stap={f} /></li>
        <li aria-hidden="true" className="tk-schema-pijl tk-schema-pijl--op" style={{ gridArea: "p6" }}>↑</li>
      </ol>
      <figcaption>↻ En zo begint het patroon opnieuw, een stap sterker. Doorbreken kan bij elke stap, het makkelijkst bij de tweede: een vraag stellen in plaats van de oplossing geven.</figcaption>
    </figure>
  );
}

// Sociale en psychologische veiligheid als twee lagen: de brede ondergrens
// draagt de smallere bovengrens. Op beide pagina's te gebruiken.
export function VeiligheidLagen() {
  return (
    <figure className="tk-schema-lagen" aria-label="Sociale veiligheid is de ondergrens, psychologische veiligheid de bovengrens die erop rust">
      <div className="tk-schema-laag tk-schema-laag--boven">
        <span className="tk-schema-laag-label">Bovengrens</span>
        <strong>Psychologische veiligheid</strong>
        <span>Iedereen durft bij te dragen: vragen stellen, fouten benoemen, het oneens zijn.</span>
      </div>
      <div className="tk-schema-laag tk-schema-laag--onder">
        <span className="tk-schema-laag-label">Ondergrens</span>
        <strong>Sociale veiligheid</strong>
        <span>Niemand wordt beschadigd: geen pesten, intimidatie, discriminatie of uitsluiting.</span>
      </div>
      <figcaption>De bovenste laag rust op de onderste. Een team kan sociaal veilig zijn en toch psychologisch onveilig; andersom kan niet.</figcaption>
    </figure>
  );
}

// Psychologische veiligheid tegenover de lat die het team zichzelf stelt,
// naar Amy Edmondson. Vier zones; alleen rechtsboven leert een team.
export function VeiligheidMatrix() {
  const zones = [
    ["comfort", "Comfortzone", "Veel veiligheid, weinig verwachtingen. Prettig samenwerken, maar zonder scherpte."],
    ["leren", "Leerzone", "Veel veiligheid én een hoge lat. Mensen durven fouten te benoemen omdat het resultaat ertoe doet. Hier leert en presteert een team."],
    ["apathie", "Apathie", "Weinig veiligheid, weinig verwachtingen. Mensen doen wat moet en houden zich verder afzijdig."],
    ["angst", "Angstzone", "Weinig veiligheid, een hoge lat. Er wordt hard gewerkt, maar fouten en twijfels worden verstopt."],
  ];
  return (
    <figure className="tk-schema-matrix" aria-label="Vier zones naar Amy Edmondson: psychologische veiligheid tegenover de lat die een team zichzelf stelt">
      <div className="tk-schema-matrix-as tk-schema-matrix-as--y"><span>Psychologische veiligheid →</span></div>
      <div className="tk-schema-matrix-vakken">
        {zones.map(([id, titel, tekst]) => (
          <div key={id} className={`tk-schema-zone tk-schema-zone--${id}`}>
            <strong>{titel}</strong>
            <span>{tekst}</span>
          </div>
        ))}
      </div>
      <div className="tk-schema-matrix-as tk-schema-matrix-as--x"><span>Lat en verwachtingen →</span></div>
      <figcaption>Naar Amy Edmondson. Psychologische veiligheid is dus iets anders dan aardig zijn: zonder een hoge lat belandt een veilig team in de comfortzone.</figcaption>
    </figure>
  );
}
