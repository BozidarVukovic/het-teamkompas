// Alles over jezelf op één plek.
//
// Mijn profiel, mijn handleiding en mijn gegevens stonden los in het menu. Voor
// wie de app niet kent zijn dat drie namen voor hetzelfde onderwerp: ik.
//
// Bovenaan staat wie je bent. Daaronder, alleen zolang er iets te doen is, hoe
// ver je bent — is alles af, dan verdwijnt die hele machinerie en blijft er één
// regel over. Onderaan de drie onderdelen als lijst, met per onderdeel in één
// oogopslag waar je staat.

import { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../../lib/app/AppContext";
import { isAan } from "../../lib/app/onderdelen";
import { openProfielpunten, openSecties } from "../../lib/app/doorlopen";
import useActie from "../../components/app/useActie";
import Melding from "../../components/app/Melding";
import Voortgang from "../../components/app/Voortgang";
import Beginscherm from "../../components/app/Beginscherm";
import Faceid from "../../components/app/Faceid";
import { bepaalVoortgang } from "../../lib/app/voortgang";
import Fotokiezer from "../../components/app/Fotokiezer";
import {
  KAN_VASTHOUDEN,
  LOOPTIJD_DAGEN,
  MAX_TERUGBLIK,
  UITKOMSTEN,
  isTerugblikKlaar,
  sorteerExperimenten,
  standInEenZin,
} from "../../lib/app/experimenten";
import {
  MAX_TEKST,
  TERUGBLIKKEN,
  VRAAGT_TERUGBLIK,
  openstaandeSessie,
  sorteerReflecties,
  terugblikLabel,
  waaroverInEenZin,
} from "../../lib/app/reflecties";
import { situatie } from "../../data/app/situaties";
import { STANDEN, bewaarStand, haalStand, pasToe } from "../../lib/app/thema";

/**
 * Licht of donker.
 *
 * Staat onderaan en niet bovenaan: het is een voorkeur voor het scherm, geen
 * onderdeel van wie je bent. Drie knoppen naast elkaar in plaats van een
 * schuifje met twee standen, want "volg mijn telefoon" is een echte derde
 * keuze en geen tussenstand.
 *
 * De keuze geldt voor dit apparaat. Dat staat er ook bij -- anders verwacht je
 * hem morgen op je laptop terug te zien.
 */
function Weergave() {
  const [stand, setStand] = useState(haalStand);

  const kies = (id) => {
    setStand(id);
    bewaarStand(id);
    pasToe(id);
  };

  return (
    <div className="tk-apparaatdeel">
      <div className="tk-standen" role="group" aria-label="Licht of donker">
        {STANDEN.map((s) => (
          <button
            key={s.id}
            type="button"
            className="tk-stand"
            data-gekozen={stand === s.id ? "ja" : undefined}
            aria-pressed={stand === s.id}
            onClick={() => kies(s.id)}
          >
            <strong>{s.label}</strong>
            <small>{s.uitleg}</small>
          </button>
        ))}
      </div>
      <p className="tk-fijn" style={{ margin: "12px 0 0" }}>
        Deze keuze geldt voor dit apparaat. Op je telefoon stel je hem apart in.
      </p>
    </div>
  );
}

function Regel({ naar, titel, uitleg, stand = null, klaar = false }) {
  return (
    <Link to={naar} className="tk-optie">
      <span className="tk-optie-tekst">
        <strong>{titel}</strong>
        <small>{uitleg}</small>
      </span>
      {stand && (
        <span className={`tk-optie-stand${klaar ? " klaar" : ""}`}>
          {klaar && <span aria-hidden="true">✓ </span>}
          {stand}
        </span>
      )}
      <span className="tk-optie-pijl" aria-hidden="true">›</span>
    </Link>
  );
}

/**
 * Eén experiment: wat je gaat proberen, hoe lang het loopt, en na afloop de
 * ene vraag die erbij hoort.
 *
 * Er staat met opzet geen teller bij en geen "je bent er nog niet". De app
 * weet niet wat je gedaan hebt, en gaat daar ook niet naar raden.
 */
function Experiment({ experiment, opTerugblik }) {
  const [open, setOpen] = useState(false);
  const [uitkomst, setUitkomst] = useState(null);
  const [tekst, setTekst] = useState("");
  const { bezig, melding, voerUit, wisMelding } = useActie();

  const klaar = isTerugblikKlaar(experiment);
  const uitkomstLabel = (UITKOMSTEN.find((u) => u.id === experiment.uitkomst) || {}).label;

  // Hier stond een lege catch met "lukt het niet, dan blijft het gewoon staan".
  // Dat is precies wat er misging: je koos iets, klikte Bewaren, en er gebeurde
  // niets -- niet te onderscheiden van een kapotte knop. Nu zegt hij wat er
  // mis is; lukt het wel, dan is het verdwijnen van de vraag de bevestiging.
  const bewaar = () => {
    if (!uitkomst || bezig) return;
    voerUit("je terugblik bewaren", () =>
      opTerugblik({ id: experiment.id, uitkomst, tekst })
    );
  };

  return (
    <div className="tk-kaart">
      <p style={{ margin: 0, fontSize: "var(--tk-t-lead)", lineHeight: 1.6 }}>{experiment.actie}</p>
      <p className="tk-fijn" style={{ margin: "8px 0 0" }}>
        {standInEenZin(experiment)}
        {experiment.situatieLabel ? ` · ${experiment.situatieLabel}` : ""}
      </p>

      {experiment.terugblikOp && uitkomstLabel && (
        <p style={{ marginBottom: 0 }}>
          <strong>{uitkomstLabel}</strong>
          {experiment.tekst ? `: ${experiment.tekst}` : ""}
        </p>
      )}

      {klaar && !open && (
        <button
          type="button"
          className="tk-knop tk-knop-klein"
          style={{ marginTop: 12 }}
          onClick={() => setOpen(true)}
        >
          Terugblikken
        </button>
      )}

      {klaar && open && (
        <div style={{ marginTop: 14 }}>
          <Melding melding={melding} onSluiten={wisMelding} />
          <p className="tk-label">Wat doe je hiermee?</p>
          <div className="tk-keuzes">
            {UITKOMSTEN.map((u) => (
              <button
                key={u.id}
                type="button"
                className={`tk-keuze${uitkomst === u.id ? " gekozen" : ""}`}
                aria-pressed={uitkomst === u.id}
                onClick={() => setUitkomst(u.id)}
              >
                <span>{u.label}</span>
              </button>
            ))}
          </div>

          <label className="tk-label" htmlFor="tk-terugblik" style={{ marginTop: 14, display: "block" }}>
            Wat merkte je?{" "}
            <span className="tk-optioneel">(optioneel)</span>
          </label>
          <textarea
            id="tk-terugblik"
            className="tk-tekstvak"
            rows={3}
            maxLength={MAX_TERUGBLIK}
            value={tekst}
            onChange={(e) => setTekst(e.target.value)}
            placeholder="Bijvoorbeeld: het werkte vooral als ik het aan het begin van een overleg deed."
          />

          <div className="tk-knoppen" style={{ marginTop: 10 }}>
            <button
              type="button"
              className="tk-knop tk-knop-klein"
              disabled={!uitkomst || bezig}
              onClick={bewaar}
            >
              {bezig ? "Bezig..." : "Bewaren"}
            </button>
            <button
              type="button"
              className="tk-knop tk-knop-rand tk-knop-klein"
              onClick={() => setOpen(false)}
            >
              Later
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * De ene vraag na een gesprek: hoe kijk je erop terug?
 *
 * Vier antwoorden waarvan er één "ik heb het niet gevoerd" is, en een veld dat
 * leeg mag blijven. Er staat nergens een vraag over de ander — wat hier komt te
 * staan gaat over jou.
 */
function Terugkijken({ sessie, label, opBewaren }) {
  const [terugblik, setTerugblik] = useState(null);
  const [tekst, setTekst] = useState("");
  const { bezig, melding, voerUit, wisMelding } = useActie();

  // Zelfde verhaal als bij het experiment: de lege catch maakte een mislukte
  // opslag onzichtbaar. De vraag bleef staan alsof je niets had gedaan.
  const bewaar = () => {
    if (!terugblik || bezig) return;
    voerUit("je terugblik bewaren", () =>
      opBewaren({
        sessieId: sessie.id,
        situatieId: sessie.situatieId,
        situatieLabel: label,
        terugblik,
        tekst,
      })
    );
  };

  return (
    <div className="tk-kaart">
      <h2 style={{ marginTop: 0 }}>Hoe kijk je erop terug?</h2>
      <p className="tk-fijn" style={{ marginTop: -4 }}>{waaroverInEenZin(sessie, label)}</p>

      <Melding melding={melding} onSluiten={wisMelding} />

      <div className="tk-keuzes">
        {TERUGBLIKKEN.map((k) => (
          <button
            key={k.id}
            type="button"
            className={`tk-keuze${terugblik === k.id ? " gekozen" : ""}`}
            aria-pressed={terugblik === k.id}
            onClick={() => setTerugblik(k.id)}
          >
            <span>{k.label}</span>
          </button>
        ))}
      </div>

      <label className="tk-label" htmlFor="tk-reflectie" style={{ marginTop: 16, display: "block" }}>
        Wat viel je op?{" "}
        <span className="tk-optioneel">(optioneel)</span>
      </label>
      <textarea
        id="tk-reflectie"
        className="tk-tekstvak"
        rows={3}
        maxLength={MAX_TEKST}
        value={tekst}
        onChange={(e) => setTekst(e.target.value)}
        placeholder="Schrijf op wat je opviel aan het gesprek en aan jezelf."
      />

      <div className="tk-knoppen" style={{ marginTop: 10 }}>
        <button
          type="button"
          className="tk-knop tk-knop-klein"
          disabled={!terugblik || bezig}
          onClick={bewaar}
        >
          {bezig ? "Bezig..." : "Bewaren"}
        </button>
      </div>
    </div>
  );
}

export default function Ik() {
  const {
    naam, functie, kenmerken, actiefTeam, handleiding, ikBegeleid,
    experimenten, blikTerug, sessies, reflecties, bewaarReflectie,
    onderdeelInstellingen,
  } = useApp();
  const toestelhulpAan = isAan(onderdeelInstellingen, "toestelhulp");
  // Hoeveel er nog te doen valt bepaalt waar de regels hieronder heen wijzen:
  // naar de module die je erdoorheen leidt, of naar de lijst om bij te stellen.
  const puntenOpen = openProfielpunten(kenmerken).length;
  const sectiesOpen = openSecties(handleiding).length;
  // Staat het vasthouden uit, dan is er niets te tonen en valt het blok
  // hieronder vanzelf weg. Zie KAN_VASTHOUDEN in experimenten.js.
  const rij = KAN_VASTHOUDEN ? sorteerExperimenten(experimenten) : [];

  // Staat de vraag uit, dan is er niets te bespreken en niets terug te lezen:
  // de hele sectie hieronder valt daarmee vanzelf weg. Zie VRAAGT_TERUGBLIK in
  // reflecties.js voor waarom, en voor hoe je hem terugzet.
  const teBespreken = VRAAGT_TERUGBLIK ? openstaandeSessie({ sessies, reflecties }) : null;
  const teBesprekenLabel = teBespreken ? (situatie(teBespreken.situatieId) || {}).label : "";
  const gemaakt = VRAAGT_TERUGBLIK ? sorteerReflecties(reflecties) : [];
  const voortgang = bepaalVoortgang({ kenmerken, actiefTeam, handleiding, ikBegeleid });
  const handleidingKlaar = voortgang.handleidingSecties >= voortgang.handleidingVan;

  return (
    <div className="tk-inhoud">
      <Fotokiezer naam={naam} functie={functie} />

      {/* De uitsplitsing in ingevuld, nagelopen en gedeeld helpt zolang er iets
          te doen is. Staat alles op honderd procent, dan is het een uitleg van
          werk dat al gedaan is. */}
      {ikBegeleid ? (
        <p className="tk-fijn">
          Je begeleidt {actiefTeam ? actiefTeam.teamNaam || "dit team" : "dit team"} en doet er zelf
          niet aan mee, dus je deelt er niets mee. Je profiel is en blijft van jou; in teams waar je
          wél aan meedoet, bepaal je per punt wat je deelt.
        </p>
      ) : !voortgang.volgende ? (
        /* Pas als er niets meer te doen valt -- ingevuld, nagelopen én gedeeld.
           Het percentage is eerder vol dan dat: dat telt alleen het invullen,
           want nalopen en delen zijn verfijningen en geen opdrachten. Zolang er
           nog zo'n verfijning open staat blijft de uitsplitsing staan, anders
           belooft één regel dat alles af is terwijl er nog iets wacht. */
        <p className="tk-af">
          <span aria-hidden="true">✓</span> Je profiel is compleet, nagelopen en gedeeld met je team.
        </p>
      ) : (
        <Voortgang variant="groot" />
      )}

      {/* Staat het onderdeel uit voor dit team, dan is er hier niets te zien.
          Niet grijs en niet met een slotje: wat er niet is, hoort ook niet als
          een gemis te voelen. */}
      {isAan(onderdeelInstellingen, "kwartaaldoelen") && (
        <section className="tk-groep">
          <h2 className="tk-groep-kop">Mijn werk</h2>
          <div className="tk-groep-lijst">
            <Regel
              naar="/app/doelen"
              titel="Mijn kwartaaldoelen"
              uitleg="Wat je dit kwartaal wilt bereiken, en hoeveel ruimte je ervoor hebt."
            />
          </div>
        </section>
      )}

      <section className="tk-groep">
        <h2 className="tk-groep-kop">Over mij</h2>
        <div className="tk-groep-lijst">
          <Regel
            // Staat er nog iets open, dan begint het bij de eerste vraag en
            // niet bij een lijst van twaalf. Een lijst is om in te bladeren,
            // en wie hier klikt wil het afmaken. Is alles ingevuld, dan is de
            // lijst juist wél wat je zoekt: dan kom je om iets bij te stellen.
            naar={puntenOpen > 0 ? "/app/doorlopen/profiel" : "/app/profiel"}
            titel="Mijn profiel"
            uitleg={
              ikBegeleid
                ? "Twaalf punten over hoe jij werkt. Privé zolang je alleen teams begeleidt."
                : "Twaalf punten over hoe jij werkt, gedeeld met je team."
            }
            stand={
              ikBegeleid
                ? `${voortgang.ingevuld} van ${voortgang.van} ingevuld`
                : `${voortgang.gedeeld} van ${voortgang.van}`
            }
            klaar={voortgang.compleet}
          />
          <Regel
            naar={sectiesOpen > 0 ? "/app/doorlopen/handleiding" : "/app/handleiding"}
            titel="Mijn handleiding"
            uitleg="In je eigen woorden. Optioneel, maar het maakt het advies persoonlijker."
            stand={`${voortgang.handleidingSecties} van ${voortgang.handleidingVan}`}
            klaar={handleidingKlaar}
          />
          <Regel
            naar="/app/gegevens"
            titel="Mijn gegevens"
            uitleg="Je naam, je functie, je e-mailadres, je teams, en alles wat er van je is opgeslagen."
          />
        </div>
      </section>

      {rij.length > 0 && (
        <section className="tk-groep">
          <h2 className="tk-groep-kop">Wat ik probeer</h2>
          <p className="tk-fijn" style={{ margin: "0 0 12px" }}>
            Kleine acties uit een advies die je {LOOPTIJD_DAGEN} dagen vasthoudt. Alleen jij ziet ze.
          </p>
          {rij.map((e) => (
            <Experiment key={e.id} experiment={e} opTerugblik={blikTerug} />
          ))}
        </section>
      )}

      {(teBespreken || gemaakt.length > 0) && (
        <section className="tk-groep">
          <h2 className="tk-groep-kop">Terugkijken</h2>
          <p className="tk-fijn" style={{ margin: "0 0 12px" }}>
            Na een gesprek waar je advies bij vroeg, vraagt de app één keer hoe het ging.
          </p>

          {teBespreken && (
            <Terugkijken
              sessie={teBespreken}
              label={teBesprekenLabel}
              opBewaren={bewaarReflectie}
            />
          )}

          {gemaakt.map((r) => (
            <div className="tk-kaart" key={r.id}>
              <div className="tk-label">{r.situatieLabel || "Een gesprek"}</div>
              <p style={{ margin: "6px 0 0", fontSize: "var(--tk-t-lead)", lineHeight: 1.6 }}>
                {terugblikLabel(r.terugblik)}
              </p>
              {r.tekst && <p style={{ marginBottom: 0 }}>{r.tekst}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Weergave, beginscherm en Face ID stonden als drie secties onder
          elkaar, met drie koppen en drie kaarten -- en twee ervan zeiden
          alleen dat het al goed stond. Het zijn alle drie instellingen van
          dit apparaat, dus het is één blok, en wat afgerond is krijgt één
          regel met een vinkje. */}
      <section className="tk-groep tk-laatste">
        <h2 className="tk-groep-kop">Dit apparaat</h2>
        <div className="tk-kaart tk-apparaat">
          <Weergave />
          {/* Een icoontje op het beginscherm en Face ID kunnen allebei door de
              telefoon worden geblokkeerd -- op een beheerd toestel wijst dit
              blok dan de weg naar iets wat niet lukt. Daarom staan ze achter
              een schakelaar van het team en niet vast op het scherm. */}
          {toestelhulpAan && <Beginscherm />}
          {toestelhulpAan && <Faceid />}
        </div>
      </section>
    </div>
  );
}
