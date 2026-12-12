// Inloggen met een inloglink per e-mail. Geen wachtwoord, dus ook niets te lekken.

import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useApp } from "../../lib/app/AppContext";
import KompasDot from "../../components/shared/KompasDot";
import { heeftFaceidOpDitToestel } from "../../lib/app/faceid";
import { netteFout } from "../../lib/app/functiefouten";

/**
 * Vertaalt een Firebase-foutcode naar iets waar iemand wat aan heeft.
 *
 * Belangrijk onderscheid: een verlopen of al gebruikte inloglink is iets heel
 * anders dan een verkeerd e-mailadres. Beide dezelfde melding geven stuurt
 * mensen de verkeerde kant op — dan gaan ze hun adres controleren terwijl ze
 * een nieuwe link nodig hebben.
 */
function foutmelding(err) {
  const code = (err && err.code) || "";
  if (code === "auth/invalid-email") {
    return { tekst: "Dat lijkt geen geldig e-mailadres.", nieuweLink: false };
  }
  if (code === "auth/invalid-action-code" || code === "auth/expired-action-code") {
    return {
      tekst:
        "Deze inloglink is niet meer geldig. Een inloglink werkt één keer en verloopt na korte tijd. Vraag hieronder een nieuwe aan.",
      nieuweLink: true,
    };
  }
  if (code === "auth/user-disabled") {
    return { tekst: "Dit account is geblokkeerd.", nieuweLink: false };
  }
  if (code === "auth/network-request-failed") {
    return { tekst: "Er is even geen verbinding. Probeer het zo nog eens.", nieuweLink: false };
  }
  return {
    tekst: "Inloggen is niet gelukt. Vraag hieronder een nieuwe inloglink aan.",
    nieuweLink: true,
  };
}

export default function Inloggen() {
  const {
    stuurInloglink, isInloglink, voltooiInloggen, inloggenMetCode, inloggenMetFaceid,
    gebruiker, uitnodigingscode,
  } = useApp();
  const navigeer = useNavigate();
  const locatie = useLocation();

  /**
   * Waar iemand heen wilde voordat hij moest inloggen.
   *
   * De poort in AppRoutes legt dat al vast in de locatiestatus, maar niemand
   * deed er iets mee: na het inloggen kwam je altijd op Start uit. Dat valt
   * niet op zolang mensen zelf naar de app gaan, en het valt wel op zodra je
   * een link rondstuurt naar één pagina -- dan landt iedereen die nog geen
   * sessie heeft ergens anders dan waar de mail hem naartoe stuurde, en mag
   * hij zelf gaan zoeken.
   *
   * Alleen een eigen pad binnen de app, en nooit het inlogscherm zelf: dat
   * laatste zou een lus zijn.
   */
  const bestemming = (() => {
    const vandaan = locatie.state && locatie.state.vandaan;
    if (typeof vandaan !== "string") return "/app";
    if (!vandaan.startsWith("/app") || vandaan.startsWith("/app/inloggen")) return "/app";
    return vandaan;
  })();


  const [email, setEmail] = useState("");
  const [bezig, setBezig] = useState(false);
  const [verstuurd, setVerstuurd] = useState(false);
  // Of dit scherm nog om een e-mailadres vraagt. Dit stond op `!email`, en dat
  // leest live mee: bij de eerste letter die iemand typte verdween het
  // invoerveld onder zijn handen vandaan, en bleef die ene letter als adres
  // staan. Daarna werkte geen enkele code meer. Het hangt nu aan hoe je
  // binnenkomt en niet aan wat er al is ingetypt.
  const [vraagtAdres, setVraagtAdres] = useState(false);
  const [fout, setFout] = useState("");
  const [vraagEmail, setVraagEmail] = useState(false);
  const [afhandelen, setAfhandelen] = useState(false);
  const [toonUitleg, setToonUitleg] = useState(false);

  // De zes cijfers uit de mail. Een link logt je in in het venster waar hij
  // opent, en dat is altijd de browser; wie de omgeving vanaf zijn
  // beginscherm opent komt daardoor nooit ingelogd binnen. Met de code
  // gebeurt het aanmelden hier.
  const [inlogcode, setInlogcode] = useState("");
  const [codeBezig, setCodeBezig] = useState(false);
  // Pas na een halve minuut een knop om het nog eens te proberen. Eerder helpt
  // niet: de eerste mail is dan gewoon nog onderweg, en een tweede aanvraag
  // eet de rem op van vijf per uur. Zonder deze knop was de enige uitweg de
  // pagina herladen, en dat doet niemand uit zichzelf.
  const [magOpnieuw, setMagOpnieuw] = useState(false);
  // Face ID staat alleen op het scherm als er op dít toestel een sleutel is
  // gemaakt. Een knop die bij iedereen staat en bij bijna niemand werkt, leert
  // mensen knoppen negeren.
  const [faceidHier] = useState(() => heeftFaceidOpDitToestel());
  const [faceidBezig, setFaceidBezig] = useState(false);

  const alGeprobeerd = useRef(false);

  useEffect(() => {
    if (!isInloglink() || alGeprobeerd.current) return;
    alGeprobeerd.current = true;
    setAfhandelen(true);
    voltooiInloggen()
      .then((uitkomst) => {
        if (uitkomst.nodig === "email") {
          setVraagEmail(true);
          setAfhandelen(false);
          return;
        }
        navigeer(bestemming, { replace: true });
      })
      .catch((err) => {
        // Een inloglink is eenmalig. Ben je al ingelogd, dan is dit geen fout
        // maar een herhaalde klik of een verversing van de pagina.
        if (gebruiker) {
          navigeer(bestemming, { replace: true });
          return;
        }
        setFout(foutmelding(err).tekst);
        setAfhandelen(false);
      });
  }, [isInloglink, voltooiInloggen, navigeer, gebruiker, bestemming]);

  useEffect(() => {
    if (gebruiker && !afhandelen) navigeer(bestemming, { replace: true });
  }, [gebruiker, afhandelen, navigeer, bestemming]);

  // Een aanmeldscherm mag nooit eindeloos blijven draaien. Duurt het te lang,
  // dan zeggen we dat gewoon en bieden we een nieuwe inloglink aan.
  useEffect(() => {
    if (!afhandelen) return undefined;
    const teLang = setTimeout(() => {
      setAfhandelen(false);
      setFout("Inloggen duurde te lang. Vraag hieronder een nieuwe inloglink aan.");
    }, 15000);
    return () => clearTimeout(teLang);
  }, [afhandelen]);

  const versturen = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setFout("");
    setBezig(true);
    setMagOpnieuw(false);
    try {
      await stuurInloglink(email);
      setVerstuurd(true);
      setVraagtAdres(false);
    } catch (err) {
      // De functie stuurt soms een zin mee die beter is dan wat wij hier
      // kunnen bedenken -- bijvoorbeeld dat er vanaf deze plek net veel
      // inloglinks zijn aangevraagd. Die hoort de gebruiker te lezen.
      setFout(
        err && err.code === "auth/invalid-email"
          ? "Dat lijkt geen geldig e-mailadres."
          : netteFout(err, "Probeer het zo nog eens.").message
      );
    } finally {
      setBezig(false);
    }
  };

  // De knop om het nog eens te proberen verschijnt vanzelf, niet meteen.
  useEffect(() => {
    if (!verstuurd || vraagtAdres || magOpnieuw) return undefined;
    const t = setTimeout(() => setMagOpnieuw(true), 45000);
    return () => clearTimeout(t);
  }, [verstuurd, vraagtAdres, magOpnieuw]);

  const bevestigEmail = async (e) => {
    e.preventDefault();
    setFout("");
    setBezig(true);
    try {
      await voltooiInloggen(email);
    } catch (err) {
      setFout(foutmelding(err).tekst);
      if (foutmelding(err).nieuweLink) setVraagEmail(false);
    } finally {
      setBezig(false);
    }
  };

  if (afhandelen) {
    return (
      <div className="tk-inhoud tk-smal" style={{ paddingTop: 70, textAlign: "center" }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
          <KompasDot size={30} />
        </div>
        <p className="tk-onderkop">Je wordt aangemeld...</p>
      </div>
    );
  }

  if (vraagEmail) {
    return (
      <div className="tk-inhoud tk-smal" style={{ paddingTop: 60 }}>
        <h1 className="tk-kop">Nog even je e-mailadres</h1>
        <p className="tk-onderkop">
          Je opent de inloglink op een ander apparaat dan waar je hem hebt aangevraagd. Vul je
          e-mailadres in, dan controleren we of de link bij jou hoort.
        </p>
        {fout && <div className="tk-melding tk-melding-fout">{fout}</div>}
        <form onSubmit={bevestigEmail} className="tk-kaart">
          <label className="tk-label" htmlFor="tk-email-bevestig">E-mailadres</label>
          <input
            id="tk-email-bevestig"
            className="tk-invoer"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <div className="tk-knoppen" style={{ marginTop: 14 }}>
            <button className="tk-knop" type="submit" disabled={bezig}>
              {bezig ? "Bezig..." : "Aanmelden"}
            </button>
            <button
              type="button"
              className="tk-knop tk-knop-rand tk-knop-klein"
              onClick={() => {
                setVraagEmail(false);
                setFout("");
                alGeprobeerd.current = true;
                window.history.replaceState({}, "", "/app/inloggen");
              }}
            >
              Nieuwe inloglink aanvragen
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="tk-inhoud tk-smal" style={{ paddingTop: 60 }}>
      <div className="tk-stap">Mijn Teamkompas</div>
      <h1 className="tk-kop">Inloggen</h1>
      {/* Eén regel, en die verandert mee met wat we van iemand weten. Kwam hij
          via een uitnodiging, dan hoeft er niets uitgelegd te worden. */}
      <p className="tk-onderkop">
        {uitnodigingscode
          ? "Je bent uitgenodigd voor een team. Vul je e-mailadres in, dan ontvang je een inloglink. Een wachtwoord heb je niet nodig."
          : "Vul je e-mailadres in, dan ontvang je een inloglink. Een wachtwoord heb je niet nodig."}
      </p>

      {/* Op het codescherm staat de fout bij de knop en niet hier: de knop
          staat onderaan een lange kaart, en een melding bovenin ziet niemand
          die daar net op heeft gedrukt. */}
      {fout && !verstuurd && <div className="tk-melding tk-melding-fout">{fout}</div>}

      {/* Face ID staat boven het formulier, want wie hier een sleutel heeft
          hoort zijn mail niet meer nodig te hebben. Het formulier blijft
          eronder staan: een toestel kan van eigenaar wisselen, en een sleutel
          kan weg zijn zonder dat wij dat weten. */}
      {faceidHier && !verstuurd && (
        <div className="tk-kaart" style={{ marginBottom: 14 }}>
          <button
            className="tk-knop"
            type="button"
            disabled={faceidBezig}
            onClick={async () => {
              setFout("");
              setFaceidBezig(true);
              try {
                const uitkomst = await inloggenMetFaceid();
                if (uitkomst.gelukt) navigeer(bestemming, { replace: true });
              } catch (err) {
                setFout(
                  (err && err.message) ||
                    "Inloggen met Face ID lukte niet. Vraag hieronder een inloglink aan."
                );
              }
              setFaceidBezig(false);
            }}
          >
            {faceidBezig ? "Bezig..." : "Inloggen met Face ID"}
          </button>
          <p className="tk-fijn" style={{ margin: "10px 0 0" }}>
            Op dit toestel heb je Face ID aangezet. Lukt het niet, vraag dan hieronder gewoon een
            inloglink aan.
          </p>
        </div>
      )}

      {verstuurd ? (
        <div className="tk-kaart">
          <h2>{vraagtAdres ? "Vul je code in" : "Kijk in je mail"}</h2>
          <p>
            {vraagtAdres
              ? "Vul het adres in waar de mail naartoe ging, en de zes cijfers die erin staan."
              : <>De mail is onderweg naar <strong>{email}</strong>. Meestal is hij er binnen een minuut. Klik op de link, of vul hieronder de code uit die mail in.</>}
          </p>
          <p style={{ marginBottom: 12 }}>
            <strong>Niets ontvangen?</strong> Kijk bij ongewenste berichten of spam. De eerste mail
            komt daar vaak terecht. Markeer hem als "geen ongewenste e-mail", dan gaat het de
            volgende keer vanzelf goed.
          </p>
          {!uitnodigingscode && (
            <p className="tk-fijn" style={{ marginBottom: 12 }}>
              Blijft het stil en heb je hier nog nooit ingelogd? Dan is dit adres nog niet
              uitgenodigd. Open de link uit de uitnodiging van je team, of vraag die op bij degene
              die het team beheert.
            </p>
          )}
          {/* De code werkt wél in dit venster. Daarom staat hij hier en niet
              weggestopt: wie vanaf zijn beginscherm binnenkomt, heeft aan de
              link niets. */}
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (codeBezig) return;
              setCodeBezig(true);
              setFout("");
              try {
                await inloggenMetCode(email, inlogcode);
              } catch (err) {
                // Een kale foutcode ("INTERNAL") stuurt mensen nergens heen.
                // Wat hier hoort te staan is een zin met een uitweg erin.
                setFout(netteFout(err, "Of vraag hierboven een nieuwe mail aan.").message);
              }
              setCodeBezig(false);
            }}
            style={{ marginBottom: 14 }}
          >
            {vraagtAdres && (
              <>
                <label className="tk-label" htmlFor="tk-codemail">E-mailadres</label>
                <input
                  id="tk-codemail"
                  className="tk-invoer"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jij@voorbeeld.nl"
                  style={{ marginBottom: 14 }}
                />
              </>
            )}
            <label className="tk-label" htmlFor="tk-inlogcode">
              {vraagtAdres ? "De code uit de mail" : "Of vul de code uit de mail in"}
            </label>
            <p className="tk-fijn" style={{ margin: "0 0 8px" }}>
              Handig als je deze omgeving vanaf je beginscherm opent of je mail op een ander
              apparaat leest: dan logt de link je in het verkeerde venster in.
            </p>
            <div className="tk-knoppen">
              <input
                id="tk-inlogcode"
                className="tk-invoer"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={7}
                value={inlogcode}
                onChange={(e) => setInlogcode(e.target.value)}
                placeholder="123456"
                style={{ maxWidth: 140, letterSpacing: "0.18em" }}
              />
              <button
                type="submit"
                className="tk-knop tk-knop-klein"
                disabled={codeBezig || !email.trim() || inlogcode.replace(/\D/g, "").length !== 6}
              >
                {codeBezig ? "Bezig..." : "Inloggen"}
              </button>
            </div>
            {fout && <div className="tk-melding tk-melding-fout" style={{ marginTop: 12 }}>{fout}</div>}
          </form>

          {magOpnieuw && !vraagtAdres && (
            <p className="tk-fijn" style={{ margin: "0 0 12px" }}>
              Nog steeds niets? Kijk eerst bij ongewenste berichten. Staat hij daar ook niet, dan
              kun je hem nog een keer laten sturen.
            </p>
          )}
          <div className="tk-knoppen">
            {magOpnieuw && !vraagtAdres && (
              <button
                type="button"
                className="tk-knop tk-knop-rand tk-knop-klein"
                disabled={bezig}
                onClick={() => versturen()}
              >
                {bezig ? "Versturen..." : "Stuur hem nog een keer"}
              </button>
            )}
            <button
              type="button"
              className="tk-knop tk-knop-rand tk-knop-klein"
              onClick={() => { setVerstuurd(false); setVraagtAdres(false); }}
            >
              {vraagtAdres ? "Toch een mail aanvragen" : "Ander adres gebruiken"}
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={versturen} className="tk-kaart">
          <label className="tk-label" htmlFor="tk-email">E-mailadres</label>
          <input
            id="tk-email"
            className="tk-invoer"
            type="email"
            autoComplete="email"
            placeholder="jij@voorbeeld.nl"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <div className="tk-knoppen" style={{ marginTop: 14 }}>
            <button className="tk-knop" type="submit" disabled={bezig || !email}>
              {bezig ? "Versturen..." : "Stuur mij een inloglink"}
            </button>
          </div>

          {/* Wie zijn mail op een ander apparaat leest, of deze omgeving vanaf
              zijn beginscherm opent, heeft de code al in handen en hoeft geen
              tweede mail. Zonder deze knop moest hij er wel een aanvragen. */}
          <button
            type="button"
            className="tk-tekstknop"
            style={{ marginTop: 14 }}
            onClick={() => { setVraagtAdres(!email); setVerstuurd(true); }}
          >
            Ik heb al een code uit een eerdere mail
          </button>

          {/* Wat dit toestel onthoudt, onthoudt elk venster apart: wie zijn
              sleutel in Safari aanmaakte en de omgeving nu vanaf zijn
              beginscherm opent, ziet de knop hierboven niet staan terwijl de
              sleutel er wel is. Daarom hier een weg voor wie weet dat hij hem
              heeft. Hij staat klein en onderaan, want voor iedereen die geen
              sleutel heeft doet hij niets. */}
          {!faceidHier && (
            <button
              type="button"
              className="tk-tekstknop"
              style={{ marginTop: 4 }}
              disabled={faceidBezig}
              onClick={async () => {
                setFout("");
                setFaceidBezig(true);
                try {
                  const uitkomst = await inloggenMetFaceid();
                  if (uitkomst.gelukt) navigeer(bestemming, { replace: true });
                  else setFout("Er staat geen Face ID-sleutel op dit toestel. Vraag hierboven een inloglink aan.");
                } catch (err) {
                  setFout((err && err.message) || "Inloggen met Face ID lukte niet.");
                }
                setFaceidBezig(false);
              }}
            >
              Ik heb Face ID op dit toestel aangezet
            </button>
          )}
        </form>
      )}

      {/* De uitleg staat ná het formulier en ingeklapt. Wie terugkomt zoekt het
          invulveld en niets anders; wie hier voor het eerst is, klapt open. Zo
          hoeft de belangrijkste knop niet onder de vouw te verdwijnen. */}
      <button
        type="button"
        className="tk-uitklap"
        aria-expanded={toonUitleg}
        onClick={() => setToonUitleg((t) => !t)}
      >
        <span className="tk-optie-pijl" aria-hidden="true">›</span> Wat kun je hier doen?
      </button>

      {toonUitleg && (
        <ul className="tk-uitleg-lijst" style={{ marginTop: 10 }}>
          <li>Vastleggen hoe jij werkt en waar anderen je mee helpen.</li>
          <li>Advies vragen over de samenwerking met een collega.</li>
          <li>Zelf bepalen wat je met je team deelt, en dat weer intrekken.</li>
          <li>Eén kleine actie een maand vasthouden.</li>
          {/* Zelf een team beginnen kan alleen vanaf de begeleiderslijst, dus
              dat staat hier niet meer. Voor wie dit scherm leest is de teamcode
              de enige weg naar binnen. */}
          <li>Je hebt een teamcode nodig van iemand uit je team.</li>
        </ul>
      )}

      <p className="tk-fijn" style={{ marginTop: 18 }}>
        Deze omgeving is besloten en werkt op uitnodiging. Wat je invult is van jou.{" "}
        {/* De inlogknop op de site wijst hierheen, want dit is waar de meeste
            mensen moeten zijn. Beheerders zijn met een paar en klikken één keer
            extra. */}
        Beheer je een organisatie? Log dan in via de <a href="/beheer">beheeromgeving</a>.
      </p>
    </div>
  );
}
