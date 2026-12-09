// Eén set lijniconen voor de hele site, december 2026.
//
// Op de site, in de beheeromgeving en in de rapporten stonden emoji als
// iconen (👥 👔 🧭 📊 🗑️ ✅ ...). Die zien er op elk apparaat anders uit en
// lezen als snel in elkaar gezet. Deze iconen zijn zelf getekend op een raster
// van 24 bij 24, met één lijndikte en ronde uiteinden, en nemen de tekstkleur
// over (currentColor). Geen extern pakket: dat houdt de site licht.
//
// Gebruik in React:   <Icoon naam="team" />            (grootte in px, standaard 1em)
// In HTML-tekst:      icoonSvg("team", { grootte: 14 }) (voor de rapporten)

export const ICONEN = {
  team: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c0-3.2 2.5-5.5 5.5-5.5s5.5 2.3 5.5 5.5"/><circle cx="16.5" cy="9" r="2.6"/><path d="M15.8 13.6c2.7.2 4.7 2.3 4.7 5.4"/>',
  leidinggevende: '<circle cx="12" cy="7.5" r="3.5"/><path d="M5 20c0-3.9 3.1-6.5 7-6.5s7 2.6 7 6.5"/><path d="M12 13.5l-1.2 2.2L12 19l1.2-3.3z"/>',
  persoon: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.9 3.1-6.5 7-6.5s7 2.6 7 6.5"/>',
  prullenbak: '<path d="M4 7h16"/><path d="M9.5 7V4.5h5V7"/><path d="M6.5 7l1 13h9l1-13"/><path d="M10 11v5M14 11v5"/>',
  lijst: '<rect x="5" y="4.5" width="14" height="16" rx="2"/><path d="M9 3.5h6v3H9z"/><path d="M8.5 11.5h7M8.5 15.5h5"/>',
  document: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M9.5 12h6M9.5 16h6"/>',
  grafiek: '<path d="M4 20h16"/><path d="M7 16v-5M12 16V7M17 16v-8"/>',
  waarschuwing: '<path d="M12 4l9 16H3z"/><path d="M12 10v4"/><path d="M12 17.2v.1"/>',
  kalender: '<rect x="4" y="5.5" width="16" height="15" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  trend: '<path d="M4 17l5-5 4 3 7-8"/><path d="M15 7h5v5"/>',
  gebouw: '<rect x="5" y="3.5" width="10" height="17" rx="1"/><path d="M15 9.5h4v11h-4"/><path d="M8 7.5h1M11 7.5h1M8 11h1M11 11h1M8 14.5h1M11 14.5h1M9 20.5v-3h2v3"/>',
  bewerken: '<path d="M5 19l1-4L15.5 5.5a2.1 2.1 0 0 1 3 3L9 18z"/><path d="M13.5 7.5l3 3"/>',
  inbox: '<path d="M4 13l2.5-7.5h11L20 13v6H4z"/><path d="M4 13h4.5l1.5 2.5h4l1.5-2.5H20"/>',
  zoeken: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>',
  gelukt: '<circle cx="12" cy="12" r="8.5"/><path d="M8 12.3l2.7 2.7L16.2 9.5"/>',
  schild: '<path d="M12 3.5l7 2.8v5.4c0 4.3-2.9 7.6-7 8.8-4.1-1.2-7-4.5-7-8.8V6.3z"/>',
  verversen: '<path d="M19 8a7.5 7.5 0 0 0-13.3 1"/><path d="M19 4v4h-4"/><path d="M5 16a7.5 7.5 0 0 0 13.3-1"/><path d="M5 20v-4h4"/>',
  energie: '<path d="M13 3L5.5 13.5H12L11 21l7.5-10.5H12z"/>',
  verbinding: '<circle cx="9" cy="12" r="5"/><circle cx="15" cy="12" r="5"/>',
  pakket: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',
  mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M4 7l8 6 8-6"/>',
  meter: '<path d="M4.5 16a7.5 7.5 0 1 1 15 0"/><path d="M12 16l3.5-4.5"/><path d="M4.5 19.5h15"/>',
  instellingen: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  boek: '<path d="M4 5.5c2.7-1 5.3-1 8 .8 2.7-1.8 5.3-1.8 8-.8V19c-2.7-1-5.3-1-8 .8-2.7-1.8-5.3-1.8-8-.8z"/><path d="M12 6.3v13.5"/>',
  werkvorm: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  doel: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  experiment: '<path d="M9.5 3.5h5M10.5 3.5v5.5L5.5 18a1.8 1.8 0 0 0 1.6 2.5h9.8a1.8 1.8 0 0 0 1.6-2.5L13.5 9V3.5"/><path d="M7.5 15h9"/>',
  gesprek: '<path d="M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v8.5a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 3.5V17H5a1.5 1.5 0 0 1-1.5-1.5V7A1.5 1.5 0 0 1 5 5.5z"/>',
  uitspreken: '<path d="M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v8.5a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 3.5V17H5a1.5 1.5 0 0 1-1.5-1.5V7A1.5 1.5 0 0 1 5 5.5z"/><path d="M8 9.5h8M8 13h5"/>',
  slot: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
  printer: '<path d="M7 9V3.5h10V9"/><rect x="4" y="9" width="16" height="8" rx="1.5"/><path d="M7 14.5h10v6H7z"/>',
  microfoon: '<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v2.5"/>',
  weegschaal: '<path d="M12 4v16M7 20h10M5 7h14"/><path d="M5 7l-2.5 6h5zM19 7l-2.5 6h5z"/>',
  herhalen: '<path d="M17 4l3 3-3 3"/><path d="M4 11V9.5A2.5 2.5 0 0 1 6.5 7H20"/><path d="M7 20l-3-3 3-3"/><path d="M20 13v1.5a2.5 2.5 0 0 1-2.5 2.5H4"/>',
  golf: '<path d="M3 9c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 3 2"/><path d="M3 15c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 3 2"/>',
  batterij: '<rect x="3.5" y="7.5" width="15" height="9" rx="2"/><path d="M21 10.5v3M7 10.5v3M10 10.5v3"/>',
  spiegel: '<ellipse cx="12" cy="10" rx="5.5" ry="6.5"/><path d="M12 16.5V21M9 21h6"/>',
  download: '<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5"/><path d="M5 19.5h14"/>',
  klok: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  kompas: '<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
};

const BASIS = 'xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"';

/** Het icoon als SVG-tekst, voor HTML die als tekst wordt opgebouwd (rapporten). */
export function icoonSvg(naam, { grootte = 16, kleur = "currentColor" } = {}) {
  const paden = ICONEN[naam];
  if (!paden) return "";
  return `<svg ${BASIS} width="${grootte}" height="${grootte}" style="color:${kleur};vertical-align:-0.15em;flex-shrink:0" aria-hidden="true">${paden}</svg>`;
}

/** Het icoon als React-onderdeel. Decoratief: de tekst ernaast zegt wat het is. */
export default function Icoon({ naam, grootte = "1em", kleur, style, className, titel }) {
  const paden = ICONEN[naam];
  if (!paden) return null;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={grootte}
      height={grootte}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={{ verticalAlign: "-0.15em", flexShrink: 0, ...(kleur ? { color: kleur } : {}), ...style }}
      aria-hidden={titel ? undefined : "true"}
      role={titel ? "img" : undefined}
      aria-label={titel}
      dangerouslySetInnerHTML={{ __html: paden }}
    />
  );
}
