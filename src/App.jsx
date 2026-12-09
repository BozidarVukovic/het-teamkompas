// ─────────────────────────────────────────────
// HET TEAMKOMPAS — Productie-klare versie
// Vul de credentials in bij "STAP 1 / 2 / 3"
// ─────────────────────────────────────────────

import { useState, useEffect, useRef, lazy, Suspense } from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Navigate, Routes, Route, useNavigate } from "react-router-dom";
import { laadPagina } from "./lib/paginaLaden";
import { isBeheerpad, scanUitAdres } from "./lib/opstart";
const OnzeAanpak = lazy(() => laadPagina(() => import("./OnzeAanpak")));
import heroContent from "./content/heroContent";
import { SEO_PAGINAS } from "./content/seoPaginas";
import { trackEvent } from "./lib/analytics";
const Verkennen = lazy(() => laadPagina(() => import("./Verkennen")));
const TeamscanDigitaal = lazy(() => laadPagina(() => import("./TeamscanDigitaal")));
import ContactModal from "./ContactModal";
import { auth, db, ADMIN_EMAILS } from "./firebase";
const FunnelDashboard = lazy(() => laadPagina(() => import("./FunnelDashboard")));
import { PUB, ADM } from "./styles/tokens";
import "./styles/admin-klanten.css";
import { useInView, useIsMobile } from "./components/shared/hooks";
import Fade from "./components/shared/Fade";
import LoginScreen from "./components/admin/LoginScreen";
// De samenwerkomgeving onder /app is een eigen toepassing met een eigen
// stijlblad en eigen schermen. Een bezoeker die een artikel komt lezen heeft er
// geen letter van nodig, dus wordt hij pas opgehaald wanneer iemand /app opent.
const AppRoutes = lazy(() => laadPagina(() => import("./pages/app/AppRoutes")));

/** Wat er staat terwijl een apart geladen deel binnenkomt. */
function Laadscherm() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0D1B2A",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#8fa3bb",
      }}
    >
      Even laden...
    </div>
  );
}
import KompasDot from "./components/shared/KompasDot";
const ScanInvullen = lazy(() => laadPagina(() => import("./pages/public/ScanInvullen")));
import Blog from "./pages/public/Blog";
import BlogPost from "./pages/public/BlogPost";
const Klantenportaal = lazy(() => laadPagina(() => import("./pages/public/Klantenportaal")));
const InsightsDiscoveryProfiel = lazy(() => laadPagina(() => import("./pages/public/InsightsDiscoveryProfiel")));
const KenniskaartTeamontwikkeling = lazy(() => laadPagina(() => import("./pages/public/KenniskaartTeamontwikkeling")));
const BevlogenheidInHetWerk = lazy(() => laadPagina(() => import("./pages/public/BevlogenheidInHetWerk")));
const Teamenergie = lazy(() => laadPagina(() => import("./pages/public/Teamenergie")));
const WerkPriveBalans = lazy(() => laadPagina(() => import("./pages/public/WerkPriveBalans")));
const SamenwerkenMetAi = lazy(() => laadPagina(() => import("./pages/public/SamenwerkenMetAi")));
const HighPerformingTeam = lazy(() => laadPagina(() => import("./pages/public/HighPerformingTeam")));
const GrowthMindsetInTeams = lazy(() => laadPagina(() => import("./pages/public/GrowthMindsetInTeams")));
const Teamcultuur = lazy(() => laadPagina(() => import("./pages/public/Teamcultuur")));
const Sprekers = lazy(() => laadPagina(() => import("./pages/public/Sprekers")));
const SprekerEdmondLam = lazy(() => laadPagina(() => import("./pages/public/SprekerEdmondLam")));
const IndividueleCoaching = lazy(() => laadPagina(() => import("./pages/public/IndividueleCoaching")));
const EigenaarschapInTeams = lazy(() => laadPagina(() => import("./pages/public/EigenaarschapInTeams")));
const Verandermanagement = lazy(() => laadPagina(() => import("./pages/public/Verandermanagement")));
const ImpactVanEenTeamdag = lazy(() => laadPagina(() => import("./pages/public/ImpactVanEenTeamdag")));
const Kennisbank = lazy(() => laadPagina(() => import("./pages/public/Kennisbank")));
const KennisbankItem = lazy(() => laadPagina(() => import("./pages/public/KennisbankItem")));
const Gespreksvoorbereider = lazy(() => laadPagina(() => import("./pages/public/Gespreksvoorbereider")));
const TeamdagGenerator = lazy(() => laadPagina(() => import("./pages/public/TeamdagGenerator")));
import { AI_INTERESSE, CONTACT_INTEREST_FILTERS, aiAanvraagOverzicht, getCurrentPageInfo, getInterestConfig } from "./contactMetadata";
import BlogTeaser from "./components/shared/BlogTeaser";
import KansenCarrousel from "./components/shared/KansenCarrousel";
import { VeiligheidLagen, VeiligheidMatrix } from "./components/shared/KennisSchemas";
import RelatedArticles from "./components/shared/RelatedArticles";
import { LerendTeamBijdrage, LerendTeamSectie, OefenVoorbeelden, BijdragePerOnderdeel, TrajectSamenLeren, VoortgangVolgen } from "./components/teamontwikkeling/LerendTeam";
import NieuwsbriefFormulier from "./components/shared/NieuwsbriefFormulier";
import CookieBanner from "./components/shared/CookieBanner";
import ReflectiekaartFormulier from "./ReflectiekaartFormulier";
import { useKennismaking } from "./lib/kennismaking";
import { Analytics } from "@vercel/analytics/react";
const PageScans = lazy(() => laadPagina(() => import("./pages/admin/PageScans")));
const PageGratisTeamscan = lazy(() => laadPagina(() => import("./pages/admin/PageGratisTeamscan")));
const PageAppgebruik = lazy(() => laadPagina(() => import("./pages/admin/PageAppgebruik")));
const GratisTeamscan = lazy(() => laadPagina(() => import("./pages/public/GratisTeamscan")));
const GratisTeamscanReport = lazy(() =>
  import("./pages/public/GratisTeamscan").then((m) => ({ default: m.GratisTeamscanReport }))
);
import {
  berekenScanScoresVoorMeting,
  isVeiligheidLeiderschapVerdieping,
  getVeiligheidLeiderschapDimensies,
  interpretVeiligheidLeiderschapScore,
  isBelevingVeranderingVerdieping,
  isEnergieMotivatieVerdieping,
  isVerbeterenLerenVerdieping,
  isGecombineerdeVerdieping,
} from "./lib/scanUtils";
import {
  PIJLERS,
  DEFAULT_STELLINGEN,
  MEDEWERKERSSCAN_INTRO,
  MANAGEMENTSCAN_INTRO,
  MEDEWERKERSSCAN_STELLINGEN,
  MANAGEMENTSCAN_STELLINGEN,
  getScanTemplate,
  VEILIGHEID_LEIDERSCHAP_STELLINGEN,
  VEILIGHEID_LEIDERSCHAP_INTERPRETATIE,
  VEILIGHEID_LEIDERSCHAP_REFLECTIEVRAGEN,
  VERBETEREN_LEREN_STELLINGEN,
  VERBETEREN_LEREN_INTERPRETATIE,
  VERBETEREN_LEREN_REFLECTIEVRAGEN,
  ENERGIE_MOTIVATIE_STELLINGEN,
  ENERGIE_MOTIVATIE_REFLECTIEVRAGEN,
  BELEVING_VERANDERING_STELLINGEN,
  BELEVING_VERANDERING_REFLECTIEVRAGEN,
  VERDIEPING_BLOKKEN,
} from "./data/scanData";
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { getFunctions, httpsCallable } from "firebase/functions";
import Icoon, { icoonSvg } from "./components/shared/Icoon";
import {
  collection,
  doc,
  addDoc,
  getDocs,
  getDoc,
  deleteDoc,
  updateDoc,
  setDoc,
  query,
  where,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";

// ─────────────────────────────────────────────
// DESIGN TOKENS
// ─────────────────────────────────────────────
// ─────────────────────────────────────────────
// SHARED UTILITIES
// ─────────────────────────────────────────────

// ─────────────────────────────────────────────
// SHARED SCAN DATA
// ─────────────────────────────────────────────


function flattenVerdiepingStellingen(keys = []) {
  return keys.flatMap((k) => VERDIEPING_BLOKKEN[k]?.stellingen || []);
}

function gecombineerdeVerdiepingTitel(keys = []) {
  const labels = keys.map((k) => VERDIEPING_BLOKKEN[k]?.titel).filter(Boolean);
  return labels.length ? `Verdieping: ${labels.join(" + ")}` : "Verdieping";
}

// ─────────────────────────────────────────────
// PUBLIC SITE COMPONENTS
// ─────────────────────────────────────────────
function Strepen() {
  return (
    <div style={{ position:"absolute",left:0,top:0,bottom:0,width:6,display:"flex",flexDirection:"column",zIndex:3 }}>
      {[PUB.groen,PUB.blauw,PUB.oranje,PUB.paars].map((c,i)=><div key={i} style={{flex:1,background:c}}/>)}
    </div>
  );
}


function KompasAnim() {
  const isMobile = useIsMobile();
  const size = isMobile ? 340 : 460;
  const cx = size / 2;
  const id = "kmp";

  // Ring animation via CSS injected once
  const css = `
    @keyframes ${id}Spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
    @keyframes ${id}SpinR { from { transform: rotate(0deg); } to { transform: rotate(-360deg); } }
    @keyframes ${id}Pulse { 0%,100%{opacity:.55} 50%{opacity:.85} }
    .${id}-outerRing { transform-origin: ${cx}px ${cx}px; animation: ${id}Spin 28s linear infinite; }
    .${id}-midRing   { transform-origin: ${cx}px ${cx}px; animation: ${id}SpinR 18s linear infinite; }
    .${id}-glow      { animation: ${id}Pulse 4s ease-in-out infinite; }
  `;

  const R  = cx - 4;          // outer ring radius
  const R2 = R - 22;          // mid ring radius
  const R3 = R - 50;          // inner quad radius (edge of coloured segments)
  const Rc = isMobile ? 56 : 64; // centre circle radius

  // Compass points on outer ring
  const cardinals = [
    { label:"N", angle:-90 },
    { label:"O", angle:0   },
    { label:"Z", angle:90  },
    { label:"W", angle:180 },
  ];
  // Tick marks every 22.5 deg
  const ticks = Array.from({length:16},(_,i)=>i*22.5);

  // Quadrant arcs (each 90°), drawn as SVG paths
  // order: top-right=Veiligheid(groen), bottom-right=Energie(oranje), bottom-left=Leren(paars), top-left=Verandering(blauw)
  const quads = [
    { color: PUB.groen,  startDeg: -90, label:"Veiligheid",  lx: cx + R3*0.42, ly: cx - R3*0.42 },
    { color: PUB.oranje, startDeg:   0, label:"Energie",     lx: cx + R3*0.42, ly: cx + R3*0.42 },
    { color: PUB.paars,  startDeg:  90, label:"Leren",       lx: cx - R3*0.42, ly: cx + R3*0.42 },
    { color: PUB.blauw,  startDeg: 180, label:"Verandering", lx: cx - R3*0.42, ly: cx - R3*0.42 },
  ];

  function polar(cx, cy, r, deg) {
    const rad = (deg * Math.PI) / 180;
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
  }

  function quadPath(cx, cy, outerR, innerR, startDeg, endDeg, gap=2) {
    const s1 = startDeg + gap, e1 = endDeg - gap;
    const [x1,y1] = polar(cx,cy,outerR,s1);
    const [x2,y2] = polar(cx,cy,outerR,e1);
    const [x3,y3] = polar(cx,cy,innerR,e1);
    const [x4,y4] = polar(cx,cy,innerR,s1);
    return `M${x1},${y1} A${outerR},${outerR} 0 0,1 ${x2},${y2} L${x3},${y3} A${innerR},${innerR} 0 0,0 ${x4},${y4} Z`;
  }

  return (
    <div style={{ width:size, height:size, position:"relative", flexShrink:0 }}>
      <style>{css}</style>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{overflow:"visible"}}>
        <defs>
          {/* Radial gradient per quadrant for depth */}
          {quads.map((q,i)=>(
            <radialGradient key={i} id={`${id}qg${i}`} cx="50%" cy="50%" r="70%">
              <stop offset="0%" stopColor={q.color} stopOpacity="1"/>
              <stop offset="100%" stopColor={q.color} stopOpacity="0.55"/>
            </radialGradient>
          ))}
          {/* Centre glow */}
          <radialGradient id={`${id}cg`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={PUB.teal} stopOpacity="0.22"/>
            <stop offset="100%" stopColor={PUB.teal} stopOpacity="0"/>
          </radialGradient>
          {/* Outer ring gradient */}
          <linearGradient id={`${id}rg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.18)"/>
            <stop offset="100%" stopColor="rgba(255,255,255,0.04)"/>
          </linearGradient>
          {/* Drop shadow filter */}
          <filter id={`${id}shadow`} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="12" floodColor="#000" floodOpacity="0.45"/>
          </filter>
          {/* Inner bevel filter */}
          <filter id={`${id}bevel`}>
            <feGaussianBlur in="SourceAlpha" stdDeviation="3" result="blur"/>
            <feOffset dx="0" dy="3" result="offsetBlur"/>
            <feComposite in="SourceGraphic" in2="offsetBlur" operator="over"/>
          </filter>
        </defs>

        {/* Subtle outer glow halo */}
        <circle cx={cx} cy={cx} r={R+8} fill="none" stroke={PUB.teal} strokeWidth="18" strokeOpacity="0.06" className={`${id}-glow`}/>

        {/* === ROTATING OUTER RING (N/O/Z/W) === */}
        <g className={`${id}-outerRing`}>
          {/* Ring band */}
          <circle cx={cx} cy={cx} r={R} fill={`url(#${id}rg)`} stroke="rgba(255,255,255,0.12)" strokeWidth="1"/>
          <circle cx={cx} cy={cx} r={R-18} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1"/>

          {/* Tick marks */}
          {ticks.map((deg,i)=>{
            const isMajor = i % 4 === 0;
            const [x1,y1] = polar(cx,cx,R-1, deg);
            const [x2,y2] = polar(cx,cx,R-(isMajor?14:8), deg);
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
              stroke={isMajor?"rgba(255,255,255,0.7)":"rgba(255,255,255,0.25)"}
              strokeWidth={isMajor?1.5:0.8}/>;
          })}

          {/* Cardinal labels — each individually counter-rotated to stay upright */}
          {cardinals.map(({label,angle},i)=>{
            const [lx,ly] = polar(cx,cx, R-10, angle);
            const counterRot = -angle - 90; // cancel out the ring rotation offset
            return (
              <text key={i}
                x={lx} y={ly+1}
                textAnchor="middle" dominantBaseline="middle"
                fontSize={isMobile?10:11} fontWeight="700" fontFamily="Roboto,sans-serif"
                fill={label==="N"?"#E8821A":"rgba(255,255,255,0.85)"}
                transform={`rotate(${counterRot + 90}, ${lx}, ${ly})`}>
                {label}
              </text>
            );
          })}
        </g>

        {/* === ROTATING MID RING (decorative, counter-direction) === */}
        <g className={`${id}-midRing`}>
          <circle cx={cx} cy={cx} r={R2} fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="1" strokeDasharray="4 8"/>
        </g>

        {/* === QUADRANT SEGMENTS with depth === */}
        {quads.map((q,i)=>(
          <g key={i} filter={`url(#${id}shadow)`}>
            <path d={quadPath(cx,cx, R3, Rc+4, q.startDeg, q.startDeg+90)}
              fill={`url(#${id}qg${i})`}/>
            {/* Highlight arc (top edge shine) */}
            <path d={quadPath(cx,cx, R3, R3-6, q.startDeg, q.startDeg+90, 3)}
              fill="rgba(255,255,255,0.10)"/>
          </g>
        ))}

        {/* Dividing lines between quadrants */}
        {[0,90,180,270].map((deg,i)=>{
          const [x1,y1] = polar(cx,cx,Rc+4,deg);
          const [x2,y2] = polar(cx,cx,R3,deg);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
            stroke="rgba(13,27,42,0.6)" strokeWidth="1.5"/>;
        })}

        {/* Quadrant labels */}
        {quads.map((q,i)=>(
          <text key={i} x={q.lx} y={q.ly}
            textAnchor="middle" dominantBaseline="middle"
            fontSize={isMobile?12:13} fontWeight="700" fontFamily="Roboto,sans-serif"
            fill="rgba(255,255,255,0.92)" letterSpacing="0.02em">
            {q.label}
          </text>
        ))}

        {/* === CENTRE CIRCLE === */}
        {/* Glow behind centre */}
        <circle cx={cx} cy={cx} r={Rc+12} fill={`url(#${id}cg)`}/>
        {/* Circle with 3D gradient */}
        <circle cx={cx} cy={cx} r={Rc}
          fill={PUB.donker}
          stroke={PUB.teal} strokeWidth="1.5" strokeOpacity="0.5"
          filter={`url(#${id}shadow)`}/>
        {/* Top highlight for 3D pop */}
        <ellipse cx={cx} cy={cx - Rc*0.28} rx={Rc*0.55} ry={Rc*0.22}
          fill="rgba(255,255,255,0.07)"/>
        {/* Label */}
        <text x={cx} y={cx+2}
          textAnchor="middle" dominantBaseline="middle"
          fontSize={isMobile?18:20} fontWeight="700" fontFamily="Roboto,sans-serif"
          fill={PUB.teal}>
          Gedrag
        </text>
      </svg>
    </div>
  );
}

function NavBar({ isMobile, onLoginClick, openModal }) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navLinks = [
    ["Voor wie", "voor-wie"],
    ["Eerste stap", "eerste-stap"],
    ["Teamscan", "teamscan"],
    ["Contact", "contact"]
  ];
  const handleNavClick = (id) => {
    setMenuOpen(false);

    if (id === "contact") {
      openModal();
      return;
    }

    if (id === "teamscan") {
      navigate("/teamscan");
      return;
    }

    if (id === "teamdag") {
      navigate("/teamdag");
      return;
    }

    const scrollToTarget = () => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    if (window.location.pathname !== "/") {
      // ScrollManager pikt de hash op zodra de homepage gemonteerd is.
      // Zelf een setTimeout gebruiken zou daar tegenin scrollen.
      navigate(`/#${id}`);
      return;
    }

    scrollToTarget();
  };
  useEffect(() => {
    const observers = [];
    const ids = ["voor-wie", "eerste-stap", "teamscan", "contact"];
    const updateActive = () => {
      const hero = document.getElementById("home");
      if (hero) {
        const rect = hero.getBoundingClientRect();
        if (rect.top <= 120 && rect.bottom > 120) {
          setActiveSection("home");
          return;
        }
      }

      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 120 && rect.bottom > 120) {
          setActiveSection(id);
          return;
        }
      }
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);

    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
      observers.forEach(obs => obs.disconnect());
    };
  }, []);

  const scrollTo = (id) => {
    const targetId = id === "home" ? "home" : id;
    document.getElementById(targetId)?.scrollIntoView({behavior:"smooth",block:"start"});
    setMenuOpen(false);
  };

  const navLinkStyle = (id) => ({
    position:"relative",
    color: activeSection===id ? "#ffffff" : "rgba(255,255,255,0.62)",
    fontSize:13,
    cursor:"pointer",
    transition:"color 0.2s",
    paddingBottom:12,
    display:"inline-flex",
    alignItems:"center",
  });

  const activeIndicator = {
    position:"absolute",
    left:0,
    right:0,
    bottom:0,
    height:3,
    background:PUB.teal,
    borderRadius:999,
  };

  return (
    <>
      <div style={{position:"fixed",top:0,left:0,right:0,zIndex:200,background:"rgba(13,27,42,0.97)",
        borderBottom:"1px solid rgba(0,168,150,0.2)",height:64,
        display:"flex",alignItems:"center",justifyContent:"space-between",
        padding:isMobile?"0 20px":"0 40px",backdropFilter:"blur(10px)"}}>
        <div onClick={() => { if (window.location.pathname === "/") { window.scrollTo({ top: 0, behavior: "smooth" }); } else { navigate("/"); } }} style={{display:"flex",alignItems:"center",gap:9,cursor:"pointer"}}>
          <KompasDot size={22}/>
          <span style={{fontSize:18,fontWeight:600,color:"#ffffff"}}>Mijn Teamkompas</span>
        </div>

        {isMobile ? (
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <span onClick={openModal} style={{background:"#F4F7F9",color:"#0D1B2A",padding:"8px 12px",
              borderRadius:999,fontWeight:700,fontSize:12,cursor:"pointer",border:"1px solid rgba(0,168,150,0.18)"}}>
              Neem contact op
            </span>
            <div onClick={()=>setMenuOpen(!menuOpen)}
              style={{cursor:"pointer",color:"rgba(255,255,255,0.7)",fontSize:22,lineHeight:1,padding:"4px"}}>
              {menuOpen ? "✕" : "☰"}
            </div>
          </div>
        ) : (
          <div style={{display:"flex",alignItems:"center",gap:22}}>
            <span
              onClick={() => handleNavClick("home")}
              aria-current={activeSection==="home" ? "page" : undefined}
              style={navLinkStyle("home")}
            >
              Home
              {activeSection==="home" && <span style={activeIndicator} />}
            </span>

            {navLinks.map(([l,id])=>(
              <span
                key={l}
                onClick={() => handleNavClick(id)}
                aria-current={activeSection===id ? "page" : undefined}
                style={navLinkStyle(id)}
                onMouseEnter={e=>{ if (activeSection!==id) e.target.style.color="#00A896"; }}
                onMouseLeave={e=>{ if (activeSection!==id) e.target.style.color="rgba(255,255,255,0.62)"; }}
              >
                {l}
                {activeSection===id && <span style={activeIndicator} />}
              </span>
            ))}

            <a
              href="/teamontwikkeling"
              onClick={e=>{ e.preventDefault(); navigate("/teamontwikkeling"); }}
              style={{...navLinkStyle("teamontwikkeling"), color:"rgba(255,255,255,0.76)", textDecoration:"none"}}
              onMouseEnter={e=>{ e.currentTarget.style.color="#00A896"; }}
              onMouseLeave={e=>{ e.currentTarget.style.color="rgba(255,255,255,0.76)"; }}
            >
              Teamontwikkeling
            </a>

            <a
              href="/teamcoaching"
              onClick={e=>{ e.preventDefault(); navigate("/teamcoaching"); }}
              style={{...navLinkStyle("teamcoaching"), color:"rgba(255,255,255,0.76)", textDecoration:"none"}}
              onMouseEnter={e=>{ e.currentTarget.style.color="#00A896"; }}
              onMouseLeave={e=>{ e.currentTarget.style.color="rgba(255,255,255,0.76)"; }}
            >
              Teamcoaching
            </a>

            <a
              href="/teamdag"
              onClick={e=>{ e.preventDefault(); navigate("/teamdag"); }}
              style={{...navLinkStyle("teamdag"), color:"rgba(255,255,255,0.76)", textDecoration:"none"}}
              onMouseEnter={e=>{ e.currentTarget.style.color="#00A896"; }}
              onMouseLeave={e=>{ e.currentTarget.style.color="rgba(255,255,255,0.76)"; }}
            >
              Teamdag
            </a>

            <a
              href="/onze-aanpak"
              onClick={e=>{ e.preventDefault(); navigate("/onze-aanpak"); }}
              style={{...navLinkStyle("onze-aanpak"), color:"rgba(255,255,255,0.76)", textDecoration:"none"}}
              onMouseEnter={e=>{ e.currentTarget.style.color="#00A896"; }}
              onMouseLeave={e=>{ e.currentTarget.style.color="rgba(255,255,255,0.76)"; }}
            >
              Onze aanpak
            </a>

            <a
              href="/blog"
              onClick={e=>{ e.preventDefault(); navigate("/blog"); }}
              style={{...navLinkStyle("blog"), color:"rgba(255,255,255,0.76)", textDecoration:"none"}}
              onMouseEnter={e=>{ e.currentTarget.style.color="#00A896"; }}
              onMouseLeave={e=>{ e.currentTarget.style.color="rgba(255,255,255,0.76)"; }}
            >
              Blog
            </a>

            <a
              href="/klantenportaal"
              onClick={e=>{ e.preventDefault(); navigate("/klantenportaal"); }}
              style={{background:"rgba(0,168,150,0.16)",color:"#00A896",border:"1px solid rgba(0,168,150,0.35)",fontWeight:800,padding:"10px 16px",borderRadius:999,fontSize:13,textDecoration:"none",whiteSpace:"nowrap"}}
              onMouseEnter={e=>{ e.currentTarget.style.color="#00A896"; }}
              onMouseLeave={e=>{ e.currentTarget.style.color="rgba(255,255,255,0.76)"; }}
            >
              Klantportaal
            </a>

            <span
              onClick={openModal}
              style={{background:"#F4F7F9",color:"#0D1B2A",fontWeight:700,padding:"10px 18px",
                borderRadius:999,fontSize:12,cursor:"pointer",boxShadow:"0 8px 22px rgba(0,0,0,0.18)"}}
            >
              Neem contact op
            </span>

            <span onClick={onLoginClick} style={{background:"transparent",color:"rgba(255,255,255,0.55)",
              padding:"7px 14px",borderRadius:4,fontWeight:500,fontSize:12,cursor:"pointer",
              border:"1px solid rgba(255,255,255,0.15)"}}>Inloggen →</span>
          </div>
        )}
      </div>

      {isMobile && menuOpen && (
        <div style={{position:"fixed",top:64,left:0,right:0,zIndex:199,
          background:"rgba(13,27,42,0.98)",borderBottom:"1px solid rgba(0,168,150,0.2)",
          padding:"12px 0"}}>
          <div
            onClick={() => handleNavClick("home")}
            aria-current={activeSection==="home" ? "page" : undefined}
            style={{padding:"14px 24px",color:activeSection==="home" ? "#00A896" : "rgba(255,255,255,0.75)",
              fontSize:15,cursor:"pointer",borderBottom:"1px solid rgba(255,255,255,0.05)"}}
          >
            Home
          </div>
          {navLinks.map(([l,id])=>(
            <div
              key={l}
              onClick={() => handleNavClick(id)}
              aria-current={activeSection===id ? "page" : undefined}
              style={{padding:"14px 24px",color:activeSection===id ? "#00A896" : "rgba(255,255,255,0.75)",
                fontSize:15,cursor:"pointer",borderBottom:"1px solid rgba(255,255,255,0.05)"}}
            >
              {l}
            </div>
          ))}
          <a
            href="/teamontwikkeling"
            onClick={e=>{ e.preventDefault(); navigate("/teamontwikkeling"); setMenuOpen(false); }}
            style={{display:"block",padding:"14px 24px",color:"rgba(255,255,255,0.75)",fontSize:15,cursor:"pointer",borderBottom:"1px solid rgba(255,255,255,0.05)",textDecoration:"none"}}
          >
            Teamontwikkeling
          </a>
          <a
            href="/teamcoaching"
            onClick={e=>{ e.preventDefault(); navigate("/teamcoaching"); setMenuOpen(false); }}
            style={{display:"block",padding:"14px 24px",color:"rgba(255,255,255,0.75)",fontSize:15,cursor:"pointer",borderBottom:"1px solid rgba(255,255,255,0.05)",textDecoration:"none"}}
          >
            Teamcoaching
          </a>
          <a
            href="/teamdag"
            onClick={e=>{ e.preventDefault(); navigate("/teamdag"); setMenuOpen(false); }}
            style={{display:"block",padding:"14px 24px",color:"rgba(255,255,255,0.75)",fontSize:15,cursor:"pointer",borderBottom:"1px solid rgba(255,255,255,0.05)",textDecoration:"none"}}
          >
            Teamdag
          </a>
          <a
            href="/onze-aanpak"
            onClick={e=>{ e.preventDefault(); navigate("/onze-aanpak"); setMenuOpen(false); }}
            style={{display:"block",padding:"14px 24px",color:"rgba(255,255,255,0.75)",fontSize:15,cursor:"pointer",borderBottom:"1px solid rgba(255,255,255,0.05)",textDecoration:"none"}}
          >
            Onze aanpak
          </a>
          <a
            href="/blog"
            onClick={e=>{ e.preventDefault(); navigate("/blog"); setMenuOpen(false); }}
            style={{display:"block",padding:"14px 24px",color:"rgba(255,255,255,0.75)",fontSize:15,cursor:"pointer",borderBottom:"1px solid rgba(255,255,255,0.05)",textDecoration:"none"}}
          >
            Blog
          </a>
          <a
            href="/klantenportaal"
            onClick={e=>{ e.preventDefault(); navigate("/klantenportaal"); setMenuOpen(false); }}
            style={{display:"block",padding:"14px 24px",color:"rgba(255,255,255,0.75)",fontSize:15,cursor:"pointer",borderBottom:"1px solid rgba(255,255,255,0.05)",textDecoration:"none"}}
          >
            Klantenportaal
          </a>
          <div onClick={()=>{openModal();setMenuOpen(false);}}
            style={{padding:"14px 24px",color:"#ffffff",fontSize:15,cursor:"pointer",fontWeight:700,
              borderBottom:"1px solid rgba(255,255,255,0.05)"}}>
            Neem contact op
          </div>
          <div onClick={()=>{onLoginClick();setMenuOpen(false);}}
            style={{padding:"14px 24px",color:"#00A896",fontSize:15,cursor:"pointer",fontWeight:600}}>
            Inloggen →
          </div>
        </div>
      )}
    </>
  );
}

function SeoFaqItem({ vraag, antwoord, isMobile }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      style={{
        background: open ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.04)",
        border: `1px solid ${open ? "rgba(0,168,150,0.24)" : "rgba(255,255,255,0.08)"}`,
        borderRadius: 12,
        overflow: "hidden",
        transition: "all 0.2s ease",
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          background: "transparent",
          border: "none",
          color: PUB.wit,
          padding: isMobile ? "16px 18px" : "18px 22px",
          textAlign: "left",
          cursor: "pointer",
        }}
      >
        <span style={{ fontSize: isMobile ? 15 : 16, fontWeight: 600, lineHeight: 1.45 }}>{vraag}</span>
        <span style={{ color: PUB.teal, fontSize: 22, lineHeight: 1, flexShrink: 0 }}>{open ? "−" : "+"}</span>
      </button>
      {open && (
        <div style={{ padding: isMobile ? "0 18px 18px" : "0 22px 20px", fontSize: 14, color: "rgba(255,255,255,0.7)", lineHeight: 1.75 }}>
          {antwoord}
        </div>
      )}
    </div>
  );
}

function InsightDiscoveryLandingSection({ isMobile, openModal }) {
  const voordelen = [
    "Meer begrip voor verschillen in communicatiestijl en werkvoorkeur.",
    "betere samenwerking binnen teams",
    "Sterkere feedback en constructievere gesprekken.",
    "Meer psychologische veiligheid en openheid.",
    "Leiderschap dat beter aansluit op wat het team nodig heeft.",
    "Meer focus op kwaliteiten, complementariteit en teamdynamiek.",
  ];

  const toepassingen = [
    ["Samenwerking verbeteren", "Wanneer teams langs elkaar heen werken, helpen Insights Discovery-profielen om verschillen in gedrag zichtbaar en bespreekbaar te maken."],
    ["Leiderschap versterken", "Leidinggevenden krijgen meer zicht op hun eigen stijl en leren beter aansluiten op wat verschillende teamleden nodig hebben."],
    ["Verandering begeleiden", "Inzicht in gedrag helpt teams om onder druk of in verandering constructiever te communiceren en sneller begrip op te bouwen."],
  ];

  const faqs = [
    ["Wat is de meerwaarde van Insights Discovery voor teamontwikkeling?", "Insights Discovery maakt gedragsverschillen herkenbaar en bespreekbaar. Daardoor verbeteren communicatie, samenwerking en wederzijds begrip binnen teams."],
    ["Is Insights Discovery alleen geschikt voor individuele ontwikkeling?", "Nee. Het individuele profiel is het vertrekpunt, maar de echte impact ontstaat wanneer gedragsinzicht wordt verbonden aan de teamdynamiek, samenwerking en het leiderschap."],
    ["Voor welke teams is deze aanpak geschikt?", "Voor managementteams, projectteams, zorgteams, stafteams en teams in verandering. Overal waar samenwerking, communicatie en onderlinge afstemming bepalend zijn, voegt gedragsinzicht waarde toe."],
    ["Wat maakt Mijn Teamkompas hierin anders?", "Wij gebruiken Insights Discovery niet als los profiel, maar als onderdeel van een bredere teamanalyse waarin ook veiligheid, motivatie, verandering en leren worden meegenomen."],
  ];

  return (
    <div id="insights-discovery" style={{ background: PUB.wit }}>
      <div style={{ padding: isMobile ? "52px 20px 28px" : "88px 60px 42px" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.05fr 0.95fr", gap: isMobile ? 28 : 42, alignItems: "center" }}>
            <Fade>
              <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.15em", color: PUB.teal, textTransform: "uppercase", marginBottom: 12 }}>Insights Discovery en teamontwikkeling</div>
              <h2 style={{ fontSize: isMobile ? 29 : 42, fontWeight: 700, lineHeight: 1.12, color: PUB.donker, marginBottom: 16 }}>
                Inzicht in gedrag versnelt teamontwikkeling
              </h2>
              <p style={{ fontSize: 15, lineHeight: 1.8, color: PUB.sub, marginBottom: 16, maxWidth: 620 }}>
                Veel teams lopen niet vast door een gebrek aan inzet of expertise, maar doordat verschillen in gedrag, communicatie en tempo onzichtbaar blijven.
                Met <strong style={{ color: PUB.donker }}>Insights Discovery-profielen</strong> maakt Mijn Teamkompas die verschillen zichtbaar en praktisch toepasbaar.
              </p>
              <p style={{ fontSize: 15, lineHeight: 1.8, color: PUB.sub, marginBottom: 26, maxWidth: 620 }}>
                Zo ontstaat meer begrip, sterkere samenwerking, gerichter leiderschap en een stevigere basis voor duurzame <strong style={{ color: PUB.donker }}>teamontwikkeling</strong>.
                Niet als losse teamsessie, maar als onderdeel van een bredere aanpak om samenwerking daadwerkelijk te verbeteren.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 18 }}>
                <span onClick={openModal} style={{ background: PUB.oranje, color: PUB.donker, padding: "13px 22px", borderRadius: 4, fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
                  Plan een vrijblijvende kennismaking
                </span>
                <span onClick={() => document.getElementById("insights-faq")?.scrollIntoView({ behavior: "smooth", block: "start" })} style={{ border: `1px solid ${PUB.lijn}`, color: PUB.donker, padding: "13px 22px", borderRadius: 4, fontSize: 14, cursor: "pointer", background: PUB.wit }}>
                  Bekijk veelgestelde vragen
                </span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                {["Insights Discovery-profielen", "teamontwikkeling", "gedrag in teams", "samenwerking verbeteren"].map((label) => (
                  <span key={label} style={{ fontSize: 11, color: PUB.tealDark, background: "rgba(0,168,150,0.08)", border: "1px solid rgba(0,168,150,0.14)", padding: "6px 10px", borderRadius: 999, fontWeight: 600 }}>
                    {label}
                  </span>
                ))}
              </div>
            </Fade>

            <Fade delay={isMobile ? 0 : 0.1}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <img src="/teamkompas-workshop-hero.jpg" alt="Collega's in overleg over samenwerking en teamontwikkeling" style={{ width: "100%", height: isMobile ? 170 : 250, objectFit: "cover", borderRadius: 12, boxShadow: "none" }} />
                <img src="/teamkompas-intakegesprek.jpg" alt="Leidinggevende in gesprek over gedrag en communicatie in teams" style={{ width: "100%", height: isMobile ? 170 : 250, objectFit: "cover", borderRadius: 12, boxShadow: "none" }} />
                <div style={{ gridColumn: "1 / -1", background: PUB.donker, borderRadius: 14, padding: isMobile ? "18px 18px" : "22px 24px", boxShadow: "none" }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: PUB.teal, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 10 }}>Waarom dit werkt</div>
                  <div style={{ fontSize: isMobile ? 15 : 17, fontWeight: 700, color: PUB.wit, lineHeight: 1.45, marginBottom: 8 }}>
                    Mensen hoeven niet hetzelfde te zijn om beter samen te werken. Ze moeten elkaar beter leren begrijpen.
                  </div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.64)", lineHeight: 1.7 }}>
                    Precies daar maken gedragsprofielen, teamanalyse en gerichte dialoog het verschil.
                  </div>
                </div>
              </div>
            </Fade>
          </div>
        </div>
      </div>

      <div style={{ padding: isMobile ? "0 20px 52px" : "0 60px 78px" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? 18 : 22 }}>
          <Fade>
            <div style={{ background: PUB.licht, border: `1px solid ${PUB.lijn}`, borderRadius: 14, padding: isMobile ? "22px 18px" : "26px 24px", height: "100%" }}>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: PUB.teal, marginBottom: 12 }}>De toegevoegde waarde</div>
              <h3 style={{ fontSize: isMobile ? 23 : 30, lineHeight: 1.18, color: PUB.donker, marginBottom: 14 }}>Waarom inzicht in gedrag zoveel verschil maakt</h3>
              <p style={{ fontSize: 14, lineHeight: 1.8, color: PUB.sub, marginBottom: 20 }}>
                Wanneer teams beter begrijpen hoe mensen communiceren, reageren onder druk en samenwerken, ontstaan minder misverstanden en meer mogelijkheden om kwaliteiten slim te benutten.
              </p>
              <div style={{ display: "grid", gap: 10 }}>
                {voordelen.map((item, i) => (
                  <div key={item} style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "10px 0", borderTop: i === 0 ? "none" : `1px solid ${PUB.lijn}` }}>
                    <div style={{ width: 9, height: 9, borderRadius: "50%", background: PUB.teal, marginTop: 7, flexShrink: 0 }} />
                    <div style={{ fontSize: 14, lineHeight: 1.7, color: PUB.donker }}>{item}</div>
                  </div>
                ))}
              </div>
            </div>
          </Fade>

          <Fade delay={isMobile ? 0 : 0.08}>
            <div style={{ background: PUB.donker, borderRadius: 14, padding: isMobile ? "22px 18px" : "26px 24px", height: "100%", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at top right, rgba(0,168,150,0.18), transparent 40%)" }} />
              <div style={{ position: "relative", zIndex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: PUB.teal, marginBottom: 12 }}>Van profiel naar praktijk</div>
                <h3 style={{ fontSize: isMobile ? 23 : 30, lineHeight: 1.18, color: PUB.wit, marginBottom: 14 }}>Insights Discovery werkt pas echt wanneer je het vertaalt naar het team</h3>
                <p style={{ fontSize: 14, lineHeight: 1.8, color: "rgba(255,255,255,0.66)", marginBottom: 22 }}>
                  Daarom gebruikt Mijn Teamkompas gedragsprofielen niet als los instrument, maar als onderdeel van een bredere analyse van teamdynamiek, leiderschap en samenwerking.
                </p>
                <div style={{ display: "grid", gap: 12 }}>
                  {toepassingen.map(([titel, tekst]) => (
                    <div key={titel} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: "14px 15px" }}>
                      <div style={{ fontSize: 14, fontWeight: 700, color: PUB.wit, marginBottom: 6 }}>{titel}</div>
                      <div style={{ fontSize: 13, color: "rgba(255,255,255,0.66)", lineHeight: 1.7 }}>{tekst}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Fade>
        </div>
      </div>

      <div style={{ background: PUB.licht, padding: isMobile ? "52px 20px" : "76px 60px" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <Fade>
            <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.15em", color: PUB.teal, textTransform: "uppercase", marginBottom: 12 }}>Wat dit oplevert</div>
            <h3 style={{ fontSize: isMobile ? 27 : 38, fontWeight: 700, lineHeight: 1.12, color: PUB.donker, marginBottom: 14, maxWidth: 760 }}>
              Een gedeelde taal voor gedrag, communicatie en teamdynamiek
            </h3>
            <p style={{ fontSize: 15, lineHeight: 1.8, color: PUB.sub, maxWidth: 760, marginBottom: 30 }}>
              Dat helpt teams om eerlijker te praten over wat goed gaat, waar het schuurt en wat nodig is om samenwerking structureel te versterken.
            </p>
          </Fade>

          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: 16, alignItems: "stretch" }}>
            {[
              ["01", "Meer begrip", "Teamleden herkennen elkaars kwaliteiten, voorkeuren en reacties onder druk sneller en met minder oordeel."],
              ["02", "Betere afstemming", "Gesprekken over feedback, rolverdeling, tempo en samenwerking worden concreter en productiever."],
              ["03", "Duurzamere teamontwikkeling", "Inzichten worden gekoppeld aan de praktijk van het team en leiden tot gerichtere interventies en meer eigenaarschap."],
            ].map(([nr, titel, tekst], i) => (
              <Fade key={titel} delay={i * 0.08} style={{ height: "100%" }}>
                <div style={{ height: "100%", background: PUB.wit, border: `1px solid ${PUB.lijn}`, borderRadius: 14, padding: isMobile ? "22px 18px" : "24px 22px", boxShadow: "none" }}>
                  <div style={{ fontSize: 34, lineHeight: 1, fontWeight: 700, color: "rgba(0,168,150,0.16)", marginBottom: 10 }}>{nr}</div>
                  <div style={{ fontSize: 19, fontWeight: 700, color: PUB.donker, marginBottom: 10 }}>{titel}</div>
                  <div style={{ fontSize: 14, lineHeight: 1.75, color: PUB.sub }}>{tekst}</div>
                </div>
              </Fade>
            ))}
          </div>
        </div>
      </div>

      <div id="insights-faq" style={{ background: PUB.donker, padding: isMobile ? "52px 20px" : "76px 60px", position: "relative", overflow: "hidden" }}>
        <Strepen />
        <div style={{ maxWidth: 980, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <Fade>
            <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.15em", color: PUB.teal, textTransform: "uppercase", marginBottom: 12 }}>Veelgestelde vragen</div>
            <h3 style={{ fontSize: isMobile ? 27 : 38, fontWeight: 700, lineHeight: 1.12, color: PUB.wit, marginBottom: 14 }}>
              Insights Discovery, gedrag in teams en samenwerking verbeteren
            </h3>
            <p style={{ fontSize: 15, lineHeight: 1.8, color: "rgba(255,255,255,0.66)", marginBottom: 28, maxWidth: 760 }}>
              Deze vragen leven vaak bij organisaties die gedragsprofielen willen inzetten voor teamontwikkeling, leiderschap en betere communicatie in teams.
            </p>
          </Fade>
          <div style={{ display: "grid", gap: 12 }}>
            {faqs.map(([vraag, antwoord]) => (
              <SeoFaqItem key={vraag} vraag={vraag} antwoord={antwoord} isMobile={isMobile} />
            ))}
          </div>
          <Fade delay={0.1}>
            <div style={{ marginTop: 30, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 12 }}>
              <span onClick={openModal} style={{ background: PUB.oranje, color: PUB.donker, padding: "13px 22px", borderRadius: 4, fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
                Bespreek jouw teamvraag
              </span>
              <span onClick={() => document.getElementById("werkwijze")?.scrollIntoView({ behavior: "smooth", block: "start" })} style={{ border: "1px solid rgba(255,255,255,0.28)", color: PUB.wit, padding: "13px 22px", borderRadius: 4, fontSize: 14, cursor: "pointer" }}>
                Bekijk het traject
              </span>
            </div>
          </Fade>
        </div>
      </div>
    </div>
  );
}



function LeadTrustBar({ isMobile = false, tone = "light" }) {
  const dark = tone === "dark";
  const items = [
    ["Reactie binnen één werkdag", "Geen verkoopgesprek, wel scherpte op jullie vraag"],
    ["Vrijblijvend en concreet", "In 30 minuten helder of teamscan, teamdag of coaching past"],
    ["Inzicht zonder naam of verplichting", "Terugkoppeling op teamniveau, geen individuen in beeld"],
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: 12, marginTop: 22 }}>
      {items.map(([titel, tekst]) => (
        <div key={titel} style={{ background: dark ? "rgba(255,255,255,0.08)" : PUB.wit, border: `1px solid ${dark ? "rgba(255,255,255,0.14)" : PUB.lijn}`, borderRadius: 14, padding: "14px 16px" }}>
          <div style={{ fontSize: 13, fontWeight: 850, color: dark ? PUB.wit : PUB.donker, marginBottom: 4 }}>✓ {titel}</div>
          <div style={{ fontSize: 12, lineHeight: 1.55, color: dark ? "rgba(255,255,255,0.66)" : PUB.sub }}>{tekst}</div>
        </div>
      ))}
    </div>
  );
}

function StickyLeadCta({ onClick, isMobile = false }) {
  // Pas tonen zodra de bezoeker voorbij de hero is. In de hero staat al een
  // eigen kennismakings-knop; twee keer dezelfde vraag naast elkaar maakt het
  // eerste scherm onrustig.
  const [zichtbaar, setZichtbaar] = useState(false);
  // Eenmaal weggeklikt blijft hij weg zolang dit tabblad open is. Een knop die
  // terugkomt nadat je hem hebt weggestuurd, is geen aanbod meer maar aandrang.
  const [weggeklikt, setWeggeklikt] = useState(() => {
    try { return sessionStorage.getItem("tk-cta-weg") === "ja"; } catch { return false; }
  });

  useEffect(() => {
    // Was 0,75 schermhoogte: dan stond hij al bij de tweede sectie en scrolde
    // hij de hele pagina mee. Nu pas voorbij anderhalf scherm, als iemand echt
    // aan het lezen is.
    const drempel = () => Math.max(window.innerHeight * 1.6, 900);
    const onScroll = () => setZichtbaar(window.scrollY > drempel());
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden={!zichtbaar || weggeklikt}
      style={{
        position: "fixed", left: isMobile ? 14 : "auto", right: 14, bottom: 14, zIndex: 900,
        maxWidth: isMobile ? "calc(100% - 28px)" : 360,
        opacity: zichtbaar && !weggeklikt ? 1 : 0,
        transform: zichtbaar && !weggeklikt ? "translateY(0)" : "translateY(12px)",
        pointerEvents: zichtbaar && !weggeklikt ? "auto" : "none",
        transition: "opacity .25s ease, transform .25s ease",
      }}
    >
      <button
        type="button"
        aria-label="Deze knop wegklikken"
        tabIndex={zichtbaar && !weggeklikt ? 0 : -1}
        onClick={() => { setWeggeklikt(true); try { sessionStorage.setItem("tk-cta-weg", "ja"); } catch { /* privémodus */ } }}
        style={{ position: "absolute", top: -9, right: -9, width: 26, height: 26, borderRadius: "50%", border: `1px solid ${PUB.lijn}`, background: PUB.wit, color: PUB.sub, fontSize: 15, lineHeight: 1, cursor: "pointer", display: "grid", placeItems: "center", padding: 0 }}
      >
        ×
      </button>
      <button type="button" onClick={onClick} tabIndex={zichtbaar && !weggeklikt ? 0 : -1} style={{ width: "100%", border: 0, borderRadius: 999, padding: isMobile ? "12px 16px" : "14px 18px", background: PUB.oranje, color: PUB.donker, fontWeight: 900, fontSize: 14, cursor: "pointer", boxShadow: "0 18px 50px rgba(13,27,42,0.28)", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
        Plan een vrijblijvende kennismaking <span aria-hidden="true">→</span>
      </button>
    </div>
  );
}


function SeoHead({ page = "home" }) {
  const pages = {
    home: SEO_PAGINAS.home,
    onzeAanpak: SEO_PAGINAS.onzeAanpak,
    teamscan: SEO_PAGINAS.teamscan,
    teamontwikkeling: SEO_PAGINAS.teamontwikkeling,
    verkennen: {
      title: "Verkennend gesprek | bespreek je teamvraag met Mijn Teamkompas",
      description: "Plan een vrijblijvend verkennend gesprek over teamontwikkeling, teamscan, samenwerking, psychologische veiligheid of leiderschapsbegeleiding.",
      url: "https://www.mijnteamkompas.nl/verkennen",
      image: "https://www.mijnteamkompas.nl/teamkompas-intakegesprek.jpg",
    },
    teamcoaching: SEO_PAGINAS.teamcoaching,
    teamdag: SEO_PAGINAS.teamdag,
    klantenportaal: {
      title: "Klantenportaal | Mijn Teamkompas",
      description: "Toegang tot scanlinks, voorbereiding, documenten en contactinformatie voor klanten en deelnemers van Mijn Teamkompas.",
      url: "https://www.mijnteamkompas.nl/klantenportaal",
      image: "https://www.mijnteamkompas.nl/teamkompas-intakegesprek.jpg",
    },
    beheer: {
      title: "Beheeromgeving | Mijn Teamkompas",
      description: "Beheeromgeving van Mijn Teamkompas.",
      url: "https://www.mijnteamkompas.nl/beheer",
      image: "https://www.mijnteamkompas.nl/teamkompas-workshop-hero.jpg",
      noindex: true,
    },
  };

  const seo = pages[page] || pages.home;

  return (
    <Helmet>
      <html lang="nl" />
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      {seo.noindex && <meta name="robots" content="noindex,nofollow" />}
      <link rel="canonical" href={seo.url} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="nl_NL" />
      <meta property="og:site_name" content="Mijn Teamkompas" />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:url" content={seo.url} />
      <meta property="og:image" content={seo.image} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={seo.image} />
      {page === "teamontwikkeling" && (
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Teamontwikkeling",
            provider: {
              "@type": "ProfessionalService",
              name: "Mijn Teamkompas",
              url: "https://www.mijnteamkompas.nl",
            },
            areaServed: {
              "@type": "Country",
              name: "Nederland",
            },
            serviceType: [
              "Teamontwikkeling",
              "Teamcoaching",
              "Teamscan",
              "Teamdag",
              "Leiderschapsbegeleiding",
            ],
            description: seo.description,
            url: seo.url,
          })}
        </script>
      )}
      {page === "teamontwikkeling" && (
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Wanneer is teamontwikkeling zinvol?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Teamontwikkeling is zinvol wanneer samenwerking meer energie kost dan nodig is, eigenaarschap achterblijft of gesprekken over veiligheid, richting en gedrag te veel aan de oppervlakte blijven.",
                },
              },
              {
                "@type": "Question",
                name: "Waar begint een traject bij Mijn Teamkompas mee?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Een traject begint met het scherp maken van de teamvraag. Dat kan via een verkennend gesprek, intake of teamscan, zodat de vervolgstap aansluit op wat er echt speelt.",
                },
              },
              {
                "@type": "Question",
                name: "Is teamontwikkeling hetzelfde als een teamdag?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Nee. Een teamdag kan onderdeel zijn van teamontwikkeling, maar Mijn Teamkompas koppelt een teamdag aan analyse, dialoog en borging in dagelijks gedrag.",
                },
              },
            ],
          })}
        </script>
      )}
    </Helmet>
  );
}

// ─────────────────────────────────────────────
// PUBLIC SITE
// ─────────────────────────────────────────────

function ThemeDeepDiveSection({ isMobile, openModal }) {
  const themaItems = [
    {
      id: 'veiligheid-leiderschap',
      kleur: PUB.groen,
      label: 'Veiligheid en leiderschap',
      titel: 'Teams groeien wanneer veiligheid en leiderschap elkaar versterken',
      intro: 'Samenwerking verbetert pas echt wanneer mensen zich vrij voelen om zich uit te spreken én leidinggevenden richting geven zonder de verbinding te verliezen.',
      herkenning: [
        'Mensen zeggen na het overleg iets anders dan tijdens het overleg.',
        'Fouten of spanningen worden laat of helemaal niet besproken.',
        'De leidinggevende blijft de belangrijkste bron van richting en initiatief.'
      ],
      opbrengst: 'Meer openheid, meer eigenaarschap en gesprekken die sneller tot beweging leiden.',
      image: '/teamkompas-intakegesprek.jpg',
      alt: 'Teamoverleg waarin collega\'s actief luisteren en samenwerken.'
    },
    {
      id: 'energie-motivatie',
      kleur: PUB.oranje,
      label: 'Energie en motivatie',
      titel: 'Motivatie groeit meestal niet door meer enthousiasme, maar door minder frustratie',
      intro: 'Veel teams zijn niet ongemotiveerd. Ze lopen leeg op onduidelijkheid, verstoringen, onhandige processen en een gebrek aan invloed op het eigen werk.',
      herkenning: [
        'Collega\'s doen wat nodig is, maar nemen weinig extra initiatief.',
        'Kleine irritaties kosten opvallend veel energie.',
        'Werkdruk is structureel gespreksonderwerp geworden.'
      ],
      opbrengst: 'Meer grip op energielekken, scherpere prioriteiten en meer duurzame bevlogenheid.',
      image: '/teamkompas-workshop-hero.jpg',
      alt: 'Collega\'s werken samen aan een tafel in een nuchtere werkomgeving.'
    },
    {
      id: 'beleving-verandering',
      kleur: PUB.blauw,
      label: 'Beleving van verandering',
      titel: 'Verandering stokt zelden op de inhoud, maar vaak op de beleving',
      intro: 'Wat op papier logisch is, kan in de praktijk voelen als verlies van grip, ritme of duidelijkheid. Daarom kijken wij niet alleen naar de veranderopgave, maar vooral naar hoe die binnenkomt.',
      herkenning: [
        'Er is formeel draagvlak, maar weinig echte beweging.',
        'Dezelfde vragen blijven terugkomen.',
        'Teams begrijpen de verandering rationeel, maar voelen nog geen houvast.'
      ],
      opbrengst: 'Meer draagvlak, kleinere haalbare stappen en verandering die beter landt in de dagelijkse praktijk.',
      image: '/blog/images/hedenentoekomst.jpg',
      alt: 'Team dat samen kijkt naar wat er verandert en wat blijft.'
    },
    {
      id: 'verbeteren-leren',
      kleur: PUB.paars,
      label: 'Verbeteren en leren',
      titel: 'Duurzame verbetering ontstaat wanneer leren onderdeel wordt van het werk',
      intro: 'Verbeteren werkt pas wanneer teams ruimte ervaren om samen terug te kijken, kleine stappen te zetten en daarvan zichtbaar te leren.',
      herkenning: [
        'Er zijn genoeg ideeën, maar weinig opvolging.',
        'Verbeteren voelt als iets extra\'s naast het gewone werk.',
        'Teams bespreken knelpunten, maar veranderen hun routines nog onvoldoende.'
      ],
      opbrengst: 'Meer leervermogen, betere opvolging en een cultuur waarin verbeteren werkbaar blijft.',
      image: '/teamkompas-samen-richting.jpg',
      alt: 'Team bij een verbeterbord in gesprek over volgende stappen.'
    }
  ];

  return (
    <div id="themas" style={{ background: PUB.wit, padding: isMobile ? '52px 20px' : '80px 60px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <Fade>
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.15em', color: PUB.teal, textTransform: 'uppercase', marginBottom: 12 }}>Vier thema's</div>
          <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, color: PUB.donker, marginBottom: 14 }}>
            Vier invalshoeken maken zichtbaar wat teams vooruithelpt
          </h2>
          <p style={{ fontSize: 15, lineHeight: 1.78, color: PUB.sub, maxWidth: 760, marginBottom: 34 }}>
            Elk thema belicht een belangrijk onderdeel van sterke samenwerking. Samen geven deze vier thema's richting aan gesprekken over leiderschap, motivatie, verandering en ontwikkeling binnen teams.
          </p>
        </Fade>

        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, minmax(0, 1fr))', gap: isMobile ? 20 : 24 }}>
          {themaItems.map((item, i) => (
            <Fade key={item.id} delay={i * 0.06}>
              <div style={{ border: `1px solid ${PUB.lijn}`, borderRadius: 16, overflow: 'hidden', background: PUB.wit, boxShadow: '0 12px 34px rgba(13,27,42,0.08)', height: '100%', display: 'flex', flexDirection: 'column' }}>
                <img src={item.image} alt={item.alt} style={{ width: '100%', height: isMobile ? 200 : 240, objectFit: 'cover', display: 'block' }} />
                <div style={{ padding: isMobile ? '22px 18px' : '24px 22px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: item.kleur, marginBottom: 12 }}>
                    <span style={{ width: 10, height: 10, borderRadius: '50%', background: item.kleur, display: 'inline-block' }} />
                    {item.label}
                  </div>
                  <h3 style={{ fontSize: isMobile ? 22 : 26, lineHeight: 1.2, color: PUB.donker, marginBottom: 12 }}>{item.titel}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.75, color: PUB.sub, marginBottom: 16 }}>{item.intro}</p>
                  <div style={{ fontSize: 12, fontWeight: 700, color: PUB.donker, marginBottom: 10 }}>Herkenbare signalen:</div>
                  <div style={{ display: 'grid', gap: 9, marginBottom: 16 }}>
                    {item.herkenning.map((punt) => (
                      <div key={punt} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                        <div style={{ width: 8, height: 8, borderRadius: '50%', background: item.kleur, marginTop: 7, flexShrink: 0 }} />
                        <div style={{ fontSize: 13, lineHeight: 1.7, color: PUB.donker }}>{punt}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ padding: '14px 15px', borderRadius: 12, background: PUB.licht, border: `1px solid ${PUB.lijn}`, marginBottom: 16 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: PUB.donker, marginBottom: 6 }}>Wat dit oplevert</div>
                    <div style={{ fontSize: 13, lineHeight: 1.7, color: PUB.sub }}>{item.opbrengst}</div>
                  </div>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 'auto' }}>
                    <span onClick={openModal} style={{ background: item.kleur, color: PUB.wit, padding: '11px 16px', borderRadius: 6, fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>
                      Bespreek dit thema
                    </span>
                    <span onClick={() => document.getElementById('werkwijze')?.scrollIntoView({ behavior: 'smooth', block: 'start' })} style={{ border: `1px solid ${PUB.lijn}`, color: PUB.donker, padding: '11px 16px', borderRadius: 6, fontSize: 13, cursor: 'pointer', background: PUB.wit }}>
                      Bekijk de werkwijze
                    </span>
                  </div>
                </div>
              </div>
            </Fade>
          ))}
        </div>
      </div>
    </div>
  );
}

function DiverseWorkplacesSection({ isMobile }) {
  const plekken = [
    {
      titel: 'Niet alleen voor kantooromgevingen',
      tekst: 'Onze aanpak werkt juist ook in organisaties waar het werk snel, praktisch en onder druk is. Denk aan zorg, publieke dienstverlening, onderwijs en uitvoerende teams.',
      image: '/teamkompas-intakegesprek.jpg',
      alt: 'Professionals in een zorgomgeving in overleg.'
    },
    {
      titel: 'Ook waar dagelijks werk leidend is',
      tekst: 'Samenwerking verbeteren moet aansluiten op hoe mensen echt werken. Daarom past Mijn Teamkompas net zo goed bij operationele teams en werkvloeren als bij managementteams.',
      image: '/teamkompas-samen-richting.jpg',
      alt: 'Collega\'s overleggen op een praktische werkvloer.'
    },
    {
      titel: 'Menselijk, nuchter en toepasbaar',
      tekst: 'Geen gelikte theorie voor alleen luxe boardrooms, maar begeleiding die werkt in echte organisaties met echte druk, echte verschillen en echte verantwoordelijkheden.',
      image: '/teamkompas-workshop-hero.jpg',
      alt: 'Divers team werkt samen aan een tafel in een alledaagse werkomgeving.'
    }
  ];

  return (
    <div style={{ background: PUB.licht, padding: isMobile ? '52px 20px' : '78px 60px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <Fade>
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.15em', color: PUB.teal, textTransform: 'uppercase', marginBottom: 12 }}>In diverse werkomgevingen</div>
          <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, color: PUB.donker, marginBottom: 14 }}>
            Samenwerking vraagt overal iets anders, van zorg en uitvoering tot kantoor en projectteam
          </h2>
          <p style={{ fontSize: 15, lineHeight: 1.78, color: PUB.sub, maxWidth: 780, marginBottom: 30 }}>
            Niet iedereen werkt in een strak directiekantoor. Juist de dagelijkse context bepaalt hoe leiderschap, communicatie en teamontwikkeling vorm krijgen.
          </p>
        </Fade>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, minmax(0, 1fr))', gap: isMobile ? 18 : 20 }}>
          {plekken.map((plek, i) => (
            <Fade key={plek.titel} delay={i * 0.08}>
              <div style={{ background: PUB.wit, border: `1px solid ${PUB.lijn}`, borderRadius: 16, overflow: 'hidden', boxShadow: '0 12px 30px rgba(13,27,42,0.08)' }}>
                <img src={plek.image} alt={plek.alt} style={{ width: '100%', height: isMobile ? 210 : 220, objectFit: 'cover', display: 'block' }} />
                <div style={{ padding: '20px 18px 22px' }}>
                  <div style={{ fontSize: 18, fontWeight: 700, color: PUB.donker, marginBottom: 8 }}>{plek.titel}</div>
                  <div style={{ fontSize: 14, lineHeight: 1.72, color: PUB.sub }}>{plek.tekst}</div>
                </div>
              </div>
            </Fade>
          ))}
        </div>
      </div>
    </div>
  );
}

function PublicSite({ onLoginClick }) {
  const cookieBannerRef = useRef(null);
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const isMobile = useIsMobile();

  const openModal = () => setModalOpen(true);
  // De knop in de menubalk opent dit venster in plaats van weg te navigeren
  // naar /verkennen. Zie src/lib/kennismaking.js.
  useKennismaking(openModal);

  const closeModal = () => setModalOpen(false);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  const funnelSteps = [
    ["1", "Contact via website", "Laagdrempelig een vraagstuk delen zonder verplichting."],
    ["2", "Kennismaking & intake", "Samen scherp krijgen wat er speelt en wat nodig is."],
    ["3", "Voorstel / trajectontwerp", "Een passende aanpak voor jullie team en context."],
    ["4", "Teamscan uitzetten", "Veilig en gestructureerd ophalen wat teamleden ervaren."],
    ["5", "Analyse teamscan", "Patronen, verschillen en signalen vertalen naar betekenis."],
    ["6", "Insights Discovery-profielen", "Gedrag, communicatie en samenwerking concreet maken."],
    ["7", "Terugkoppeling & maatwerkadvies", "Duidelijke conclusies en haalbare vervolgstappen."],
    ["8", "Workshop of teamdag", "Gerichte interventie waarin inzicht wordt omgezet in gedrag."],
    ["9", "Borging / follow-up", "Zorgen dat inzichten blijven landen in het dagelijks werk."],
  ];

  const aanbodItems = [
    [
      "Teamscan",
      "We maken zichtbaar wat er speelt in het team.",
      "Met de teamscan brengen we gedrag, samenwerking, veiligheid, energie en veranderkracht in kaart. Zo ontstaat een scherp beeld van wat helpt, wat belemmert en waar het gesprek over moet gaan.",
      PUB.blauw,
      "/teamscan",
      "Bekijk de teamscan",
    ],
    [
      "Workshops en teamdagen",
      "We begeleiden het echte gesprek in het team.",
      "In workshops en teamdagen helpen we teams om patronen te herkennen, verschillen bespreekbaar te maken en concrete afspraken te maken over samenwerking en gedrag.",
      PUB.groen,
      "/teamdag",
      "Bekijk de teamdag",
    ],
    [
      "Coaching van leiders en teams",
      "We helpen leiders en teams ander gedrag vol te houden.",
      "Met coaching vertalen we inzichten naar dagelijks leiderschap, eigenaarschap en betere gesprekken in de praktijk.",
      PUB.oranje,
      "/teamcoaching",
      "Bekijk teamcoaching",
    ],
    [
      "Insights Discovery-profielen",
      "Begrijp jezelf en elkaar beter.",
      "Een Insights Discovery-profiel geeft inzicht in communicatievoorkeuren, kwaliteiten, mogelijke valkuilen en gedrag onder druk. Het helpt professionals en teams om verschillen beter te begrijpen en bewuster samen te werken.",
      PUB.paars,
      "/insights-discovery-profiel",
      "Ontdek Insights Discovery",
    ],
  ];

  const vragen = [
    "Als samenwerking veel energie kost.",
    "Als gesprekken niet gevoerd worden.",
    "Als verandering blijft hangen in plannen.",
    "Als jij als leidinggevende alles moet blijven trekken.",
    "Als spanning, onduidelijkheid of weerstand onder de oppervlakte blijft.",
    "Als afspraken na een overleg of teamdag niet worden opgevolgd.",
  ];


  const ctaStyle = { background: PUB.oranje, color: PUB.donker, padding: "14px 22px", borderRadius: 8, fontWeight: 700, fontSize: 14, cursor: "pointer", textAlign: "center", boxShadow: "0 12px 28px rgba(232,130,26,0.28)" };
  const ghostStyle = { border: "1px solid rgba(255,255,255,0.30)", color: PUB.wit, padding: "14px 22px", borderRadius: 8, fontWeight: 600, fontSize: 14, cursor: "pointer", textAlign: "center", background: "rgba(255,255,255,0.04)" };

  return (
    <>
      <SeoHead page="home" />

      <div style={{ fontFamily: "'Roboto', sans-serif", color: PUB.donker, overflowX: "hidden", paddingTop: 64, background: PUB.wit }}>

        {/* De foto vult de hele opening en de tekst ligt erop. Eerder stond er
            links een donker vlak en rechts de foto; dat las als twee pagina's
            naast elkaar. De leesbaarheid komt nu van de overlay en niet van een
            eigen vlak, vandaar twee lagen: een horizontale die de tekstkant
            donker houdt, en een naar boven aflopende die de onderrand draagt.
            Het stippenpatroon is weg -- de foto geeft de textuur nu.

            Op desktop precies het scherm hoog, min de vaste balk van 64, zodat
            je eerst landt voordat het volgende blok in beeld schuift. */}
        <section id="home" style={{ background: PUB.donker, minHeight: isMobile ? "auto" : "calc(100svh - 64px)", display: "flex", flexDirection: "column", position: "relative", overflow: "hidden" }}>
          <img
            src="/teamkompas-workshop-hero.jpg"
            alt="Teamworkshop van Mijn Teamkompas met kompaswerkvorm en gezamenlijke dialoog"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: isMobile ? "center" : "72% center" }}
          />
          <div style={{ position: "absolute", inset: 0, background: isMobile
            ? "linear-gradient(to bottom, rgba(13,27,42,0.82), rgba(13,27,42,0.90))"
            : "linear-gradient(to right, rgba(13,27,42,0.96) 0%, rgba(13,27,42,0.92) 34%, rgba(13,27,42,0.62) 66%, rgba(13,27,42,0.45) 100%)" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(13,27,42,0.80), rgba(13,27,42,0) 34%)" }} />
          <Strepen />
          <div style={{ flex: "1 1 auto", display: "flex", alignItems: "center", padding: isMobile ? "52px 24px 32px" : "48px 58px 40px 72px", position: "relative", zIndex: 2 }}>
            <div style={{ maxWidth: 640 }}>
            {/* Geen kapitalen meer. Een regel van 46 tekens in hoofdletters met
                0,16em spatiering leest woord voor woord in plaats van in een
                oogopslag, en juist deze regel moet in een oogopslag duidelijk
                maken voor wie de pagina is. Normale schrijfwijze, iets groter,
                en de teal-variant die op navy wel contrast heeft. */}
            <div style={{ fontSize: isMobile ? 14 : 15, fontWeight: 600, letterSpacing: "0.005em", color: PUB.tealOpDonker, marginBottom: 16 }}>{heroContent.eyebrow}</div>
            {/* Regellengte begrensd via maxWidth, zodat losse woorden niet los op een regel vallen. */}
            <h1 style={{ fontSize: isMobile ? 32 : 52, fontWeight: 800, lineHeight: 1.08, color: PUB.wit, marginBottom: 20, letterSpacing: "-0.03em", maxWidth: isMobile ? "100%" : 620, textWrap: "balance" }}>
              {heroContent.title}
            </h1>
            <p style={{ fontSize: isMobile ? 16 : 18, lineHeight: 1.75, color: "rgba(255,255,255,0.76)", maxWidth: 600, marginBottom: 0 }}>
              {heroContent.subtitle}
            </p>
            <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", flexWrap: "wrap", gap: 12, marginTop: 30 }}>
              <a
                href={heroContent.scanCta.href}
                onClick={(e) => { e.preventDefault(); trackEvent(heroContent.scanCta.event); navigate(heroContent.scanCta.href); }}
                style={{ ...ctaStyle, fontWeight: 800, fontSize: 15, textDecoration: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", width: isMobile ? "100%" : "auto", boxSizing: "border-box" }}
              >
                {heroContent.scanCta.label}
              </a>
            </div>
            {/* Hier stonden een regel tekst en daaronder drie kaarten met een
                kop en een zin elk. Samen namen ze meer ruimte dan de kop en
                zeiden ze drie keer hetzelfde soort ding: het kost weinig tijd,
                het levert meteen iets op, je zit nergens aan vast. Nu drie
                vinkjes op één regel. Ze zijn er nog, ze roepen alleen niet meer.

                De kennismaking is uit de hero verdwenen als tweede knop; die
                staat rechtsboven in de balk op elke pagina. */}
            <ul style={{ listStyle: "none", display: "flex", flexWrap: "wrap", gap: isMobile ? "8px 18px" : "10px 26px", margin: "18px 0 0", padding: 0 }}>
              {heroContent.bewijs.map((punt) => (
                <li key={punt} style={{ display: "flex", alignItems: "center", gap: 8, color: "rgba(255,255,255,0.82)", fontSize: 15 }}>
                  <span aria-hidden="true" style={{ color: PUB.tealOpDonker, fontWeight: 800 }}>✓</span>
                  {punt}
                </li>
              ))}
            </ul>
            </div>
          </div>

          {/* December 2026: de strook Luisteren / Meten / Bewegen stond hier.
              De drieslag kwam op de homepage vier keer terug; hij staat nu
              alleen nog in het blok met foto's verderop, waar hij het
              meeste zegt. */}
        </section>

        <section id="voor-wie" style={{ padding: isMobile ? "54px 20px" : "82px 60px", background: PUB.licht }}>
          <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : ".9fr 1.1fr", gap: 42, alignItems: "center" }}>
            <Fade>
              {/* De opener "Wanneer schakel je ons in?" staat nu boven aan de
                  pagina, bij het blok dat uit de hero kwam. Twee keer dezelfde
                  vraag op een pagina leest als een herhaling; de kop hieronder
                  draagt deze sectie prima alleen. */}
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, color: PUB.donker, marginBottom: 16 }}>Als gedrag, verandering of leiderschap vastloopt.</h2>
              {/* December 2026: de kennismakingsknop is hier weg. Hij stond
                  vijf keer op de pagina; nu bij de werkwijze en onderaan. */}
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub, margin: 0 }}>De inhoud wordt wel besproken, maar het gesprek over samenwerking, spanning en verantwoordelijkheid komt niet op tafel. Daar beginnen wij.</p>
            </Fade>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 14, alignItems: "stretch" }}>
              {vragen.map((v, i) => (
                <Fade key={v} delay={i * .05} style={{ height: "100%" }}>
                  <div style={{ background: PUB.wit, border: `1px solid ${PUB.lijn}`, borderRadius: 16, padding: 22, minHeight: 120, height: "100%", boxSizing: "border-box", boxShadow: "none" }}>
                    {/* Geen nummers: dit zijn zes situaties, geen volgorde. */}
                    <div style={{ width: 28, height: 4, borderRadius: 2, background: PUB.teal, marginBottom: 16 }} aria-hidden="true" />
                    <div style={{ fontSize: 16, lineHeight: 1.55, color: PUB.donker, fontWeight: 700 }}>{v}</div>
                  </div>
                </Fade>
              ))}
            </div>
          </div>
        </section>

        {/* Het blok dat eerder over de foto zweefde. Als wit vlak in de hoek van
            het openingsscherm brak het de rust; hier is het gewoon het eerste
            wat je leest zodra je verder scrollt. */}
        <section aria-label="Wanneer schakel je ons in" style={{ background: PUB.wit, padding: isMobile ? "44px 20px" : "64px 60px", borderBottom: `1px solid ${PUB.lijn}` }}>
          <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "minmax(0, 300px) minmax(0, 1fr)", gap: isMobile ? 10 : 48, alignItems: "start" }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: PUB.teal }}>{heroContent.infoCard.label}</div>
            <div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, color: PUB.donker, lineHeight: 1.12, margin: "0 0 14px" }}>{heroContent.infoCard.title}</h2>
              <p style={{ fontSize: 16, lineHeight: 1.75, color: PUB.sub, margin: 0, maxWidth: "68ch" }}>{heroContent.infoCard.text}</p>
            </div>
          </div>
        </section>

        <section id="beelden-aanpak" style={{ background: PUB.wit, padding: isMobile ? "52px 20px" : "74px 60px", borderBottom: `1px solid ${PUB.lijn}` }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <Fade>
              <div style={{ maxWidth: 760, marginBottom: 28 }}>
                <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, color: PUB.donker, marginBottom: 14 }}>Eerst luisteren, dan meten, daarna bewegen.</h2>
                <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub, margin: 0 }}>
                  De methode komt pas na de vraag. We starten bij wat het team ervaart, geven samen betekenis aan de patronen en vertalen dit naar gedrag, afspraken en vervolgstappen.
                </p>
              </div>
            </Fade>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: 18 }}>
              {[
                ["Luisteren", "In een intake en voorbereidende gesprekken halen we op wat mensen ervaren, ook wat niet hardop wordt gezegd.", "/blog/images/goedevragen.jpg", "Twee collega's in gesprek, waarbij de een aandachtig luistert naar de ander"],
                ["Meten", "Met de teamscan maken we patronen en verschillen zichtbaar en geven we er samen betekenis aan, zodat het gesprek concreet en veilig wordt.", "/blog/images/afstemmen.jpg", "Team kijkt samen naar uitkomsten op een scherm"],
                ["Bewegen", "In workshops, teamdagen en coaching vertalen we inzicht naar ander gedrag, duidelijke afspraken en eigenaarschap.", "/blog/images/experimenteren.jpg", "Begeleider bij een flip-over met de cyclus van proberen, kijken en leren"]
              ].map(([titel, tekst, image, alt], i) => (
                <Fade key={titel} delay={i * 0.06} style={{ height: "100%" }}>
                  <div style={{ height: "100%", background: PUB.wit, border: `1px solid ${PUB.lijn}`, borderRadius: 18, overflow: "hidden", boxShadow: "none" }}>
                    <img src={image} alt={alt} loading="lazy" style={{ width: "100%", height: isMobile ? 220 : 230, objectFit: "cover", display: "block" }} />
                    <div style={{ padding: 22 }}>
                      <div style={{ fontSize: 18, fontWeight: 800, color: PUB.donker, marginBottom: 8 }}>{titel}</div>
                      <div style={{ fontSize: 14, lineHeight: 1.75, color: PUB.sub }}>{tekst}</div>
                    </div>
                  </div>
                </Fade>
              ))}
            </div>
            <Fade delay={0.12}>
              <div style={{ marginTop: 26, display: "flex", flexWrap: "wrap", gap: 12 }}>
                <span style={{ ...ctaStyle, display: "inline-block" }} onClick={openModal}>Plan een vrijblijvende kennismaking</span>
                <span style={{ border: `1px solid ${PUB.lijn}`, color: PUB.donker, padding: "14px 22px", borderRadius: 8, fontWeight: 700, fontSize: 14, cursor: "pointer", background: PUB.wit }} onClick={() => navigate("/onze-aanpak")}>Bekijk onze aanpak</span>
              </div>
            </Fade>
          </div>
        </section>


        {/* ── Een team dat blijft leren ─────────────────────────────────
            November 2026. Waar de begeleiding naartoe werkt: niet alleen deze
            samenwerkingsvraag oplossen, maar het vermogen om de volgende zelf
            aan te pakken. Staat direct na de werkwijze, omdat het daar logisch
            uit volgt: na luisteren, meten en bewegen komt de vraag wat er
            blijft als wij weer weg zijn.

            Drie gedragingen en niet meer. Het zijn voorbeelden die een
            leidinggevende in zijn eigen team kan herkennen, geen lijst van
            kenmerken. De knop is een omlijning: oranje blijft de ene actie op
            het scherm. */}
        <section id="team-dat-blijft-leren" style={{ background: PUB.licht, padding: isMobile ? "52px 20px" : "78px 60px", borderBottom: `1px solid ${PUB.lijn}` }}>
          <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "minmax(0, 1fr) minmax(0, 1fr)", gap: isMobile ? 28 : 56, alignItems: "start" }}>
            <Fade>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, color: PUB.donker, margin: "0 0 16px" }}>Waar we naartoe werken: een team dat blijft leren</h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub, margin: "0 0 16px", maxWidth: "62ch" }}>
                Een team dat goed samenwerkt, leert van elkaar, van feedback en van wat anders loopt dan gepland. Wij helpen teams en leidinggevenden de veiligheid, duidelijkheid en gewoontes op te bouwen die daarvoor nodig zijn.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub, margin: "0 0 26px", maxWidth: "62ch" }}>
                Dat vraagt iets van de teamleden, van de leidinggevende en van de omstandigheden waarin het team werkt. Hieronder drie dingen waaraan je het in het dagelijks werk herkent.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "center" }}>
                <a
                  href="/teamontwikkeling#team-dat-blijft-leren"
                  onClick={(e) => { e.preventDefault(); trackEvent("home_lerend_team_click"); navigate("/teamontwikkeling#team-dat-blijft-leren"); }}
                  style={{ display: "inline-block", border: `1px solid ${PUB.donker}`, color: PUB.donker, padding: "13px 20px", borderRadius: 8, fontWeight: 700, fontSize: 14, textDecoration: "none", background: PUB.wit }}
                >
                  Lees hoe we teams ontwikkelen
                </a>
                <a
                  href="/kennis/growth-mindset-in-teams"
                  onClick={(e) => { e.preventDefault(); navigate("/kennis/growth-mindset-in-teams"); }}
                  style={{ color: PUB.teal, fontWeight: 700, fontSize: 14, textDecoration: "none", padding: "13px 0" }}
                >
                  Wat is een growth mindset in teams? →
                </a>
                <a
                  href="/high-performing-team"
                  onClick={(e) => { e.preventDefault(); navigate("/high-performing-team"); }}
                  style={{ color: PUB.teal, fontWeight: 700, fontSize: 14, textDecoration: "none", padding: "13px 0" }}
                >
                  Kenmerken van een high performing team →
                </a>
              </div>
            </Fade>
            <div style={{ display: "grid", gap: 14 }}>
              {[
                ["Feedback wordt ook gevraagd", "Collega's en de leidinggevende vragen zelf om feedback, en zeggen het als ze iets nog niet weten of kunnen."],
                ["Na een tegenvaller kijkt het team terug", "Zonder een schuldige te zoeken: wat doen we de volgende keer anders?"],
                ["Verbeteringen worden klein uitgeprobeerd", "Eén afspraak, een paar weken oefenen en samen evalueren. Zo blijft een verbetering ook staan als het druk wordt."],
              ].map(([titel, tekst], i) => (
                <Fade key={titel} delay={i * 0.06}>
                  <div style={{ background: PUB.wit, border: `1px solid ${PUB.lijn}`, borderLeft: `4px solid ${PUB.teal}`, borderRadius: 16, padding: isMobile ? "18px 18px" : "20px 22px" }}>
                    <div>
                      <h3 style={{ fontSize: 17, fontWeight: 800, color: PUB.donker, margin: "4px 0 6px", lineHeight: 1.35 }}>{titel}</h3>
                      <p style={{ fontSize: 14.5, lineHeight: 1.7, color: PUB.sub, margin: 0 }}>{tekst}</p>
                    </div>
                  </div>
                </Fade>
              ))}
            </div>
          </div>
        </section>

        <section id="wat-we-bieden" style={{ background: PUB.wit, padding: isMobile ? "44px 20px" : "58px 60px", borderBottom: `1px solid ${PUB.lijn}` }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <Fade>
              <div style={{ maxWidth: 820, marginBottom: 28 }}>
                <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, color: PUB.donker, marginBottom: 14 }}>Teamscan, workshops en coaching</h2>
                <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub, margin: 0 }}>
                  Vier manieren om met een team aan de slag te gaan, en een aanpak voor werk dat door AI verandert. Wat past, hangt af van wat er speelt.
                </p>
              </div>
            </Fade>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(4, 1fr)", gap: 18 }}>
              {aanbodItems.map(([titel, kernzin, tekst, kleur, href, cta], i) => (
                <Fade key={titel} delay={i * 0.06} style={{ height: "100%" }}>
                  <div style={{ height: "100%", border: `1px solid ${PUB.lijn}`, borderTop: `5px solid ${kleur}`, borderRadius: 18, padding: 24, background: PUB.wit, boxShadow: "none", boxSizing: "border-box" }}>
                    <div style={{ fontSize: 20, fontWeight: 900, color: PUB.donker, marginBottom: 10 }}>{titel}</div>
                    <div style={{ fontSize: 15, fontWeight: 800, color: PUB.tealDark, lineHeight: 1.55, marginBottom: 10 }}>{kernzin}</div>
                    <div style={{ fontSize: 14, lineHeight: 1.75, color: PUB.sub }}>{tekst}</div>
                    {href && <button type="button" onClick={() => navigate(href)} style={{ marginTop: 16, border: 0, background: "transparent", padding: 0, color: PUB.teal, fontSize: 13, fontWeight: 900, cursor: "pointer" }}>{cta} →</button>}
                  </div>
                </Fade>
              ))}
            </div>
            {/* November 2026: een kaart voor het aanbod Samenwerken met AI. Een
                test of deze vraag ons vindt; daarom een eigen meetpunt
                (home_ai_kaart_click). Over de volle breedte onder de vier
                kaarten, zodat het raster van vier intact blijft. */}
            <Fade delay={0.1}>
              <a
                href="/samenwerken-met-ai"
                onClick={(e) => { e.preventDefault(); trackEvent("home_ai_kaart_click"); navigate("/samenwerken-met-ai"); }}
                style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "minmax(0, 1fr) auto", gap: isMobile ? 14 : 32, alignItems: "center", marginTop: 18, border: `1px solid ${PUB.lijn}`, borderLeft: `5px solid ${PUB.teal}`, borderRadius: 18, padding: isMobile ? 22 : "26px 30px", background: PUB.licht, textDecoration: "none" }}
              >
                <div>
                  <div style={{ fontSize: 20, fontWeight: 900, color: PUB.donker, marginBottom: 8 }}>Samenwerken als AI het werk verandert</div>
                  <div style={{ fontSize: 14.5, lineHeight: 1.75, color: PUB.sub, maxWidth: "78ch" }}>
                    AI neemt taken over. Wie pakt het werk op als de uitkomst onduidelijk is? Wie beslist bij een uitzondering? Wij helpen teams om daar duidelijke afspraken over te maken, ze in het dagelijkse werk te testen en te zien wat ze opleveren.
                  </div>
                </div>
                <span style={{ color: PUB.teal, fontSize: 14, fontWeight: 900, whiteSpace: "nowrap" }}>Ontdek hoe we je team helpen →</span>
              </a>
            </Fade>
          </div>
        </section>

        {/* ── Wie wij zijn ──────────────────────────────────────────────
            Na het aanbod en vóór de teamscan: eerst zien wat we doen, dan
            waarom we het zo doen, dan pas het instrument.

            Een donker vlak tussen twee lichte secties. Geen kaarten, geen
            opsomming, een regelbreedte van 62 tekens en ruime regelafstand --
            dit is de pauze in de pagina, en het enige blok dat niets vraagt
            behalve doorlezen. De knop is daarom een omlijning en geen oranje
            vlak: oranje is in deze site de ene actie op het scherm. */}
        <section id="wie-wij-zijn" style={{ background: PUB.donker, padding: isMobile ? "64px 20px" : "112px 60px" }}>
          <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "minmax(0, 0.78fr) minmax(0, 1.22fr)", gap: isMobile ? 24 : 72, alignItems: "start" }}>
            <Fade>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: "0.005em", color: PUB.tealOpDonker, marginBottom: 14 }}>Waarom we dit doen</div>
                <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, letterSpacing: "-0.02em", color: PUB.wit, margin: 0 }}>
                  Waar we in geloven
                </h2>
              </div>
            </Fade>

            <Fade delay={0.08}>
              <div style={{ maxWidth: "62ch" }}>
                <p style={{ fontSize: isMobile ? 16 : 17.5, lineHeight: 1.85, color: "rgba(255,255,255,0.76)", margin: "0 0 22px" }}>
                  In veel teams blijft het belangrijkste onbesproken: wat mensen ervaren, wat ze van elkaar verwachten en waar het schuurt. Wij maken dat zichtbaar, zodat een team er in het gewone werk iets mee kan.
                </p>
                <p style={{ fontSize: isMobile ? 16 : 17.5, lineHeight: 1.85, color: "rgba(255,255,255,0.76)", margin: "0 0 22px" }}>
                  Mensen werken beter samen als ze zich gehoord voelen, hun kwaliteiten kunnen inzetten en samen verantwoordelijkheid dragen. Teams waarin dat lukt, werken met meer plezier en halen betere resultaten.
                </p>
                <p style={{ fontSize: isMobile ? 16 : 17.5, lineHeight: 1.85, color: "rgba(255,255,255,0.76)", margin: "0 0 34px" }}>
                  Daarom beginnen we bij wat mensen ervaren, en zijn we pas klaar als nieuwe afspraken terug te zien zijn in hoe het team werkt.
                </p>
                <a
                  href="/onze-aanpak"
                  onClick={(e) => { e.preventDefault(); navigate("/onze-aanpak"); }}
                  style={{ display: "inline-block", background: "rgba(255,255,255,0.06)", color: PUB.wit, border: "1px solid rgba(255,255,255,0.55)", padding: "14px 22px", borderRadius: 8, fontWeight: 600, fontSize: 14, textDecoration: "none" }}
                >
                  Ontdek onze aanpak
                </a>
              </div>
            </Fade>
          </div>
        </section>

        {/* Vier kansen, één tegelijk. Staat na "Wie wij zijn": daar vertellen
            we waar we in geloven, hier maken we het concreet aan vier dingen
            die we in teams tegenkomen -- en elke kans wijst door naar de
            pagina die er het diepst op ingaat. */}
        <KansenCarrousel isMobile={isMobile} />


        {/* ─────────────────────────────────────────────────────────────
            Hier komt het blok over Bozidar en Edmond.

            Het staat er nog niet, en met opzet niet met een voorlopige
            tekst erin. Op de hele publieke site staat op dit moment niets
            over de twee mensen achter dit bedrijf -- behalve Edmonds
            sprekersprofiel. Voor een consultancy waar de oprichters het
            product zijn is dat geen ontbrekend stukje content maar een gat
            in de propositie, en een verzonnen biografie maakt dat erger in
            plaats van beter.

            Nodig: een foto van allebei, per persoon drie tot vijf regels
            achtergrond, en één zin over wat ieder inbrengt. Daarna hoort
            hier een kort blok met een link naar /over-ons, en gaat het
            menu-item Over ons terug in OrganizedNavigation.jsx.
        ───────────────────────────────────────────────────────────────── */}

        <section id="eerste-stap" style={{ padding: isMobile ? "54px 20px" : "82px 60px", background: PUB.wit }}>
          <div style={{ maxWidth: 1120, margin: "0 auto" }}>
            <Fade>
              <div style={{ textAlign: "center", maxWidth: 760, margin: "0 auto 36px" }}>
                <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, color: PUB.donker, marginBottom: 14 }}>Wat gebeurt er als je contact opneemt?</h2>
                <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>Je wilt eerst begrijpen wat er speelt, voordat je iets in gang zet. Daarom beginnen we altijd met een verkennend gesprek waarin we samen kijken wat er nodig is en of dit bij jullie past.</p>
              </div>
            </Fade>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: 18 }}>
              {[["1", "Korte kennismaking", "We plannen een verkennend gesprek van ongeveer 30 minuten."], ["2", "Vraagstuk verkennen", "We bespreken wat zichtbaar is, wat onderliggend speelt en wat het team nodig heeft."], ["3", "Eerste richting", "Je ontvangt een heldere inschatting van een passende vervolgstap."]].map(([nr, titel, tekst]) => (
                <div key={nr} style={{ background: PUB.licht, border: `1px solid ${PUB.lijn}`, borderRadius: 18, padding: 26 }}>
                  <div style={{ color: PUB.teal, fontWeight: 900, fontSize: 28, marginBottom: 12 }}>{nr}</div>
                  <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 10 }}>{titel}</div>
                  <div style={{ fontSize: 14, lineHeight: 1.75, color: PUB.sub }}>{tekst}</div>
                </div>
              ))}
            </div>

            {/* De knop stond hier een sectie verderop, in een tealbalk met een
                eigen kop. Die kop stelde de vraag die de opening van de pagina
                al stelt, en de tekst eronder zei hetzelfde als stap 3. Nu staat
                de knop waar het antwoord staat. De regel eronder komt uit het
                venster zelf: dat hoort bij de knop en niet pas erachter. */}
            <Fade delay={0.12}>
              <div style={{ textAlign: "center", marginTop: isMobile ? 32 : 44 }}>
                <span onClick={openModal} style={{ ...ctaStyle, display: "inline-block" }}>Plan een vrijblijvende kennismaking</span>
                <p style={{ fontSize: 13, lineHeight: 1.6, color: PUB.sub, margin: "14px auto 0", maxWidth: 480 }}>
                  Binnen 1 werkdag reactie. Vrijblijvend, concreet en zonder verkoopdruk.
                </p>
              </div>
            </Fade>
          </div>
        </section>

        <BlogTeaser isMobile={isMobile} />

        <section id="contact" style={{ padding: isMobile ? "48px 20px" : "70px 60px", background: PUB.donker }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <div style={{ maxWidth: 560, marginBottom: 40 }}>
              <NieuwsbriefFormulier variant="footer" />
            </div>
            <div style={{ height: 3, display: "flex", marginBottom: 18 }}>
              {[PUB.groen, PUB.blauw, PUB.oranje, PUB.paars].map((c, i) => <div key={i} style={{ flex: 1, background: c }} />)}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 14, alignItems: "center" }}>
              <div>
                <div onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ fontSize: 22, fontWeight: 800, color: PUB.wit, marginBottom: 4, cursor: "pointer" }}>Mijn Teamkompas</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.45)" }}>Organisatie · groei · richting</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.62)", marginTop: 4 }}>Gevestigd in Rotterdam · actief in heel Nederland</div>
              </div>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", cursor: "pointer" }} onClick={() => window.open("/privacyverklaring_mijnteamkompas.pdf", "_blank")}>Privacyverklaring</span>
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", cursor: "pointer" }} onClick={() => window.open("/algemene_voorwaarden_mijnteamkompas.pdf", "_blank")}>Algemene voorwaarden</span>
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", cursor: "pointer" }} onClick={() => navigate("/insights-discovery-profiel")}>Insights Discovery</span>
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", cursor: "pointer" }} onClick={() => navigate("/klantenportaal")}>Klantenportaal</span>
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", cursor: "pointer" }} onClick={() => cookieBannerRef.current?.open()}>Cookie-instellingen</span>
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", cursor: "pointer" }} onClick={onLoginClick}>Beheer</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      <StickyLeadCta onClick={openModal} isMobile={isMobile} />
      <ContactModal isOpen={modalOpen} onClose={closeModal} bron="Homepage" interesse="Algemene vraag" />
      <CookieBanner ref={cookieBannerRef} />
    </>
  );
}



// ─────────────────────────────────────────────
// SCAN INVULLEN — resultaten naar Firestore
// ─────────────────────────────────────────────









function scoreColorByLabel(label) {
  if (label === "Excellentie") return ADM.green;
  if (label === "Kracht") return "#86efac";
  if (label === "Ontwikkelpunt") return ADM.orange;
  if (label === "Aandachtspunt") return ADM.red;
  return ADM.muted;
}


function interpretVerbeterenLerenScore(score) {
  return VERBETEREN_LEREN_INTERPRETATIE.find((r) => score >= r.min && score <= r.max) || null;
}

function getVerbeterenLerenDimensies(stellingen = VERBETEREN_LEREN_STELLINGEN) {
  const seen = new Map();
  stellingen.forEach((s) => {
    const key = `${s.dimensieCode}_${s.doelgroep}`;
    if (!seen.has(key)) {
      seen.set(key, { key, code: s.dimensieCode, naam: s.dimensie, doelgroep: s.doelgroep, vragen: [] });
    }
    seen.get(key).vragen.push(s);
  });
  return Array.from(seen.values());
}


function getEnergieMotivatieDimensies(stellingen = ENERGIE_MOTIVATIE_STELLINGEN) {
  const seen = new Map();
  stellingen.forEach((s) => {
    if (!seen.has(s.dimensieCode)) {
      seen.set(s.dimensieCode, { code: s.dimensieCode, naam: s.dimensie, deel: s.deel, vragen: [] });
    }
    seen.get(s.dimensieCode).vragen.push(s);
  });
  return Array.from(seen.values());
}

function interpretEnergieMotivatieScore(code, score) {
  const isTaakeisOfUitputting = code.startsWith("A") || code === "C2";

  if (score >= 3 && score <= 6) {
    return isTaakeisOfUitputting
      ? { label: "Laag", advies: "Gunstig: lage belasting of uitputting." }
      : { label: "Laag", advies: "Aandachtspunt: weinig ondersteuning of energie." };
  }
  if (score >= 7 && score <= 10) {
    return isTaakeisOfUitputting
      ? { label: "Matig", advies: "Lichte belasting: bewust blijven volgen." }
      : { label: "Matig", advies: "Ontwikkelzone: versterking gewenst." };
  }
  if (score >= 11 && score <= 13) {
    return isTaakeisOfUitputting
      ? { label: "Hoog", advies: "Aandachtspunt: hoge belasting, interventie overwegen." }
      : { label: "Hoog", advies: "Kracht: sterke hulpbron, borgen en benutten." };
  }
  if (score >= 14 && score <= 15) {
    return isTaakeisOfUitputting
      ? { label: "Zeer hoog", advies: "Urgent: direct actie vereist, risico op uitval." }
      : { label: "Zeer hoog", advies: "Excellent: uitmuntend niveau, inzetten als best practice." };
  }
  return null;
}


function getBelevingVeranderingDimensies(stellingen = BELEVING_VERANDERING_STELLINGEN) {
  const seen = new Map();
  stellingen.forEach((s) => {
    if (!seen.has(s.dimensieCode)) {
      seen.set(s.dimensieCode, { code: s.dimensieCode, naam: s.dimensie, vragen: [] });
    }
    seen.get(s.dimensieCode).vragen.push(s);
  });
  return Array.from(seen.values());
}

function interpretBelevingVeranderingScore(score) {
  if (score >= 3 && score <= 6) {
    return { label: "Rood — Stresszone", advies: "Het brein van medewerkers ervaart waarschijnlijk een dreigingsrespons op dit gebied. Direct aandacht vereist: maak het bespreekbaar en stel een concreet actieplan op." };
  }
  if (score >= 7 && score <= 10) {
    return { label: "Oranje — Ontwikkelzone", advies: "Er is ruimte voor verbetering. De basis is aanwezig, maar medewerkers ervaren nog onvoldoende de voordelen van breinvriendelijk leiderschap op dit punt." };
  }
  if (score >= 11 && score <= 13) {
    return { label: "Groen — Comfortzone", advies: "Het brein ervaart voldoende veiligheid en activatie op dit gebied. Borgen en bewust blijven inzetten." };
  }
  if (score >= 14 && score <= 15) {
    return { label: "Blauw — Excellentiezone", advies: "Optimaal breinvriendelijk leiderschap op dit vlak. Gebruik dit als voorbeeld en deel de werkwijze met andere leidinggevenden." };
  }
  return null;
}


function getGecombineerdeOnderdelen(lijst) {
  return Array.isArray(lijst?.verdiepingOnderdelen) ? lijst.verdiepingOnderdelen : [];
}

// ─────────────────────────────────────────────
// ADMIN: SCAN BEHEER — Firestore
// ─────────────────────────────────────────────

// ─────────────────────────────────────────────
// ADMIN: SCAN RESULTATEN (gap-analyse)
// ─────────────────────────────────────────────
// ─────────────────────────────────────────────
// CSV-EXPORT PER SCAN — volledige data per respondent
// ─────────────────────────────────────────────
function exporteerScanAlsCsv(lijst, antwoorden) {
  const stellingen = lijst.stellingen || DEFAULT_STELLINGEN;
  const nu = new Date();
  const datumLabel = nu.toLocaleDateString("nl-NL").replace(/\//g, "-");

  // Helper: bereken domeinscores per respondent op basis van schaalvragen
  const berekenRespondentScores = (respondent) => {
    const pijlerMap = {};
    stellingen.filter(s => s.type === "schaal").forEach(s => {
      const val = respondent.antwoorden?.[s.id];
      if (val === undefined || val === null || val === "") return;
      const num = parseFloat(val);
      if (Number.isNaN(num)) return;
      const pijler = s.pijler !== undefined ? s.pijler : (s.dimensieCode || "overig");
      if (!pijlerMap[pijler]) pijlerMap[pijler] = [];
      pijlerMap[pijler].push(num);
    });
    const avg = arr => arr && arr.length ? Math.round((arr.reduce((a,b)=>a+b,0) / arr.length) * 100) / 100 : null;
    const pijlerLabels = {
      0: "Veiligheid en leiderschap",
      1: "Beleving van verandering",
      2: "Energie en motivatie",
      3: "Verbeteren en leren",
      4: "Gedrag (centraal)",
    };
    const result = {};
    Object.keys(pijlerMap).forEach(k => {
      const label = pijlerLabels[k] !== undefined ? pijlerLabels[k] : `Dimensie ${k}`;
      result[label] = avg(pijlerMap[k]);
    });
    return result;
  };

  // Escape helper voor CSV-waarden
  const esc = (val) => {
    if (val === undefined || val === null) return "";
    const str = String(val);
    if (str.includes('"') || str.includes(",") || str.includes("\n") || str.includes(";")) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  // Haal alle unieke domeinlabels op over alle respondenten heen voor kolomkoppen
  const alleDomeinen = new Set();
  antwoorden.forEach(a => {
    const scores = berekenRespondentScores(a);
    Object.keys(scores).forEach(d => alleDomeinen.add(d));
  });
  const domeinKolommen = Array.from(alleDomeinen).sort();

  // Sorteer stellingen op id voor consistente kolomvolgorde
  const stellingenGesorteerd = [...stellingen].sort((a,b) => (a.id || 0) - (b.id || 0));

  // Bouw header
  const header = [
    "respondent_id",
    "klant",
    "vragenlijst_naam",
    "vragenlijst_id",
    "scan_type",
    "rol",
    "ingediend_op",
    ...domeinKolommen.map(d => `score_${d}`),
    ...stellingenGesorteerd.map(s => {
      const prefix = s.type === "open" ? "open" : "schaal";
      const dim = s.dimensie ? ` [${s.dimensie}]` : (s.pijler !== undefined ? ` [pijler_${s.pijler}]` : "");
      return `${prefix}_${s.id}${dim}: ${s.tekst || ""}`;
    }),
  ];

  // Bouw rijen
  const rijen = antwoorden.map(a => {
    const ts = a.ingediend_op?.seconds
      ? new Date(a.ingediend_op.seconds * 1000).toISOString()
      : (a.ingediend_op || "");
    const scores = berekenRespondentScores(a);
    return [
      a.id || "",
      lijst.klant || "",
      lijst.naam || "",
      lijst.id || "",
      lijst.type || "basisscan",
      a.rol || "",
      ts,
      ...domeinKolommen.map(d => scores[d] !== null && scores[d] !== undefined ? scores[d] : ""),
      ...stellingenGesorteerd.map(s => {
        const val = a.antwoorden?.[s.id];
        return val === undefined || val === null ? "" : val;
      }),
    ].map(esc).join(",");
  });

  const csv = [header.map(esc).join(","), ...rijen].join("\n");

  // UTF-8 BOM zodat Excel het correct opent met speciale tekens
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const klantSlug = (lijst.klant || "onbekend").toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]/g, "");
  const naamSlug = (lijst.naam || "scan").toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]/g, "");
  a.href = url;
  a.download = `scan-export-${klantSlug}-${naamSlug}-${datumLabel}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

function ScanResultaten({ lijst, antwoorden, onBack }) {
  const [open,    setOpen]    = useState(null);
  const [tabBlad, setTabBlad] = useState("gap");
  const [verdiepingMaken, setVerdiepingMaken] = useState(false);
  const [verdiepingInfo, setVerdiepingInfo] = useState(null);

  const teamleden  = antwoorden.filter(a=>a.rol==="Teamlid");
  const management = antwoorden.filter(a=>a.rol==="Leidinggevende");
  const stellingen = lijst.stellingen || DEFAULT_STELLINGEN;

  // CSV-export: volledige data per respondent — antwoorden + vragen + scores + metadata
  const downloadCsvPerScan = () => {
    exporteerScanAlsCsv(lijst, antwoorden);
  };

  const gemPijler = (pijlerIdx, subset) => {
    const ids  = stellingen.filter(s=>s.pijler===pijlerIdx && s.type==="schaal").map(s=>s.id);
    const vals = subset.flatMap(a=>ids.map(id=>a.antwoorden?.[id]).filter(Boolean));
    return vals.length ? (vals.reduce((a,b)=>a+parseFloat(b),0)/vals.length).toFixed(1) : null;
  };

  const scoreKleur = s => !s||isNaN(s) ? ADM.muted : parseFloat(s)>=4 ? ADM.green : parseFloat(s)>=3 ? ADM.orange : ADM.red;
  const gapKleur   = g => { const a=Math.abs(parseFloat(g)); return a>=1.5?ADM.red:a>=0.8?ADM.orange:ADM.green; };
  const gapLabel   = g => {
    const a=Math.abs(parseFloat(g)), r=parseFloat(g)>0?"Management scoort hoger":"Team scoort hoger";
    return a>=1.5?`Grote kloof — ${r}`:a>=0.8?`Merkbaar verschil — ${r}`:`Kleine kloof — ${r}`;
  };

  const tabStijl = (t) => ({
    padding:"10px 14px", fontSize:12, fontWeight:tabBlad===t?700:400, cursor:"pointer",
    border:"none", borderBottom:`3px solid ${tabBlad===t?ADM.teal:"transparent"}`,
    background:"transparent", color:tabBlad===t?ADM.teal:ADM.muted, whiteSpace:"nowrap",
  });

  const ScoresBalk = ({ subset, kleur }) => (
    <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:10,marginBottom:20}}>
      {PIJLERS.map((p,i)=>{
        const gem = gemPijler(i, subset);
        return (
          <div key={i} style={{background:ADM.navy,border:`1px solid ${ADM.border}`,borderRadius:12,padding:"14px 16px"}}>
            <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:8}}>
              <div style={{width:8,height:8,borderRadius:"50%",background:p.kleur,flexShrink:0}}/>
              <div style={{fontSize:11,color:ADM.text,fontWeight:600,lineHeight:1.3}}>{p.naam}</div>
            </div>
            <div style={{fontSize:26,fontWeight:700,color:kleur,marginBottom:6,lineHeight:1}}>{gem||"—"}</div>
            <div style={{height:5,background:"rgba(255,255,255,0.07)",borderRadius:3,overflow:"hidden"}}>
              <div style={{height:"100%",borderRadius:3,width:gem?`${(parseFloat(gem)/5)*100}%`:"0%",background:kleur}}/>
            </div>
          </div>
        );
      })}
    </div>
  );


  const maakVerdiependeScan = async () => {
    setVerdiepingMaken(true);
    try {
      const data = {
        naam: `${lijst.klant} — Verdieping veiligheid en leiderschap`,
        klant: lijst.klant,
        aangemaakt: new Date().toLocaleDateString("nl-NL",{day:"numeric",month:"short",year:"numeric"}),
        status: "Actief",
        type: "verdieping_veiligheid_leiderschap",
        parentVragenlijstId: lijst.id,
        stellingen: VEILIGHEID_LEIDERSCHAP_STELLINGEN,
      };
      const ref = await addDoc(collection(db, "vragenlijsten"), data);
      setVerdiepingInfo(prev => ({ ...(prev || {}), veiligheid: { id: ref.id, ...data } }));
    } catch (err) {
      console.error("Verdiepende scan aanmaken mislukt:", err);
    } finally {
      setVerdiepingMaken(false);
    }
  };

  const maakVerdiepingVerbeterenLeren = async () => {
    setVerdiepingMaken(true);
    try {
      const data = {
        naam: `${lijst.klant} — Verdieping verbeteren en leren`,
        klant: lijst.klant,
        aangemaakt: new Date().toLocaleDateString("nl-NL",{day:"numeric",month:"short",year:"numeric"}),
        status: "Actief",
        type: "verdieping_verbeteren_leren",
        parentVragenlijstId: lijst.id,
        stellingen: VERBETEREN_LEREN_STELLINGEN,
      };
      const ref = await addDoc(collection(db, "vragenlijsten"), data);
      setVerdiepingInfo(prev => ({ ...(prev || {}), verbeterenLeren: { id: ref.id, ...data } }));
    } catch (err) {
      console.error("Verdiepende scan verbeteren en leren aanmaken mislukt:", err);
    } finally {
      setVerdiepingMaken(false);
    }
  };

  const veiligheidScoreTeam = gemPijler(0, teamleden);
  const veiligheidScoreManagement = gemPijler(0, management);
  const verbeterenLerenScoreTeam = gemPijler(3, teamleden);
  const verbeterenLerenScoreManagement = gemPijler(3, management);

  const energieMotivatieScoreTeam = gemPijler(2, teamleden);
  const energieMotivatieScoreManagement = gemPijler(2, management);

  const belevingVeranderingScoreTeam = gemPijler(1, teamleden);
  const belevingVeranderingScoreManagement = gemPijler(1, management);

  const maakVerdiepingBelevingVerandering = async () => {
    setVerdiepingMaken(true);
    try {
      const data = {
        naam: `${lijst.klant} — Verdieping beleving van verandering`,
        klant: lijst.klant,
        aangemaakt: new Date().toLocaleDateString("nl-NL",{day:"numeric",month:"short",year:"numeric"}),
        status: "Actief",
        type: "verdieping_beleving_verandering",
        parentVragenlijstId: lijst.id,
        stellingen: BELEVING_VERANDERING_STELLINGEN,
      };
      const ref = await addDoc(collection(db, "vragenlijsten"), data);
      setVerdiepingInfo(prev => ({ ...(prev || {}), belevingVerandering: { id: ref.id, ...data } }));
    } catch (err) {
      console.error("Verdiepende scan beleving van verandering aanmaken mislukt:", err);
    } finally {
      setVerdiepingMaken(false);
    }
  };

  const maakVerdiepingEnergieMotivatie = async () => {
    setVerdiepingMaken(true);
    try {
      const data = {
        naam: `${lijst.klant} — Verdieping energie en motivatie`,
        klant: lijst.klant,
        aangemaakt: new Date().toLocaleDateString("nl-NL",{day:"numeric",month:"short",year:"numeric"}),
        status: "Actief",
        type: "verdieping_energie_motivatie",
        parentVragenlijstId: lijst.id,
        stellingen: ENERGIE_MOTIVATIE_STELLINGEN,
      };
      const ref = await addDoc(collection(db, "vragenlijsten"), data);
      setVerdiepingInfo(prev => ({ ...(prev || {}), energieMotivatie: { id: ref.id, ...data } }));
    } catch (err) {
      console.error("Verdiepende scan energie en motivatie aanmaken mislukt:", err);
    } finally {
      setVerdiepingMaken(false);
    }
  };

  const veiligheidAandacht =
    (veiligheidScoreTeam && parseFloat(veiligheidScoreTeam) < 3.5) ||
    (veiligheidScoreManagement && parseFloat(veiligheidScoreManagement) < 3.5) ||
    (!veiligheidScoreManagement && veiligheidScoreTeam && parseFloat(veiligheidScoreTeam) < 3.5);

  const verbeterenLerenAandacht =
    (verbeterenLerenScoreTeam && parseFloat(verbeterenLerenScoreTeam) < 3.5) ||
    (verbeterenLerenScoreManagement && parseFloat(verbeterenLerenScoreManagement) < 3.5) ||
    (!verbeterenLerenScoreManagement && verbeterenLerenScoreTeam && parseFloat(verbeterenLerenScoreTeam) < 3.5);

  const energieMotivatieAandacht =
    (energieMotivatieScoreTeam && parseFloat(energieMotivatieScoreTeam) < 3.5) ||
    (energieMotivatieScoreManagement && parseFloat(energieMotivatieScoreManagement) < 3.5) ||
    (!energieMotivatieScoreManagement && energieMotivatieScoreTeam && parseFloat(energieMotivatieScoreTeam) < 3.5);

  const belevingVeranderingAandacht =
    (belevingVeranderingScoreTeam && parseFloat(belevingVeranderingScoreTeam) < 3.5) ||
    (belevingVeranderingScoreManagement && parseFloat(belevingVeranderingScoreManagement) < 3.5) ||
    (!belevingVeranderingScoreManagement && belevingVeranderingScoreTeam && parseFloat(belevingVeranderingScoreTeam) < 3.5);

  const VerdieningIntro = () => {
    const aanbevolenOnderdelen = [
      veiligheidAandacht ? "veiligheid_leiderschap" : null,
      verbeterenLerenAandacht ? "verbeteren_leren" : null,
      energieMotivatieAandacht ? "energie_motivatie" : null,
      belevingVeranderingAandacht ? "beleving_verandering" : null,
    ].filter(Boolean);

    const heeftMeerdereAanbevolen = aanbevolenOnderdelen.length > 1;

    const maakGecombineerdeVerdieping = async () => {
      setVerdiepingMaken(true);
      try {
        const data = {
          naam: `${lijst.klant} — ${gecombineerdeVerdiepingTitel(aanbevolenOnderdelen)}`,
          klant: lijst.klant,
          aangemaakt: new Date().toLocaleDateString("nl-NL",{day:"numeric",month:"short",year:"numeric"}),
          status: "Actief",
          type: "verdieping_gecombineerd",
          parentVragenlijstId: lijst.id,
          verdiepingOnderdelen: aanbevolenOnderdelen,
          stellingen: flattenVerdiepingStellingen(aanbevolenOnderdelen),
        };
        const ref = await addDoc(collection(db, "vragenlijsten"), data);
        setVerdiepingInfo(prev => ({ ...(prev || {}), gecombineerd: { id: ref.id, ...data } }));
      } catch (err) {
        console.error("Gecombineerde verdiepende scan aanmaken mislukt:", err);
      } finally {
        setVerdiepingMaken(false);
      }
    };

    const verdiepingKaart = (config) => {
      const { key, titel, beschrijving, infoKey, maakFn, score, kleur } = config;
      const isAanbevolen = aanbevolenOnderdelen.includes(key);
      const info = verdiepingInfo?.[infoKey];
      return (
        <div style={{background:"rgba(255,255,255,0.04)",border:`1px solid ${isAanbevolen ? kleur+"55" : ADM.border}`,borderRadius:10,padding:"12px 14px",position:"relative"}}>
          {isAanbevolen && (
            <span style={{position:"absolute",top:10,right:10,fontSize:10,fontWeight:700,
              padding:"3px 8px",borderRadius:20,background:kleur+"22",color:kleur}}>
              Aanbevolen
            </span>
          )}
          <div style={{fontSize:14,fontWeight:700,color:ADM.white,marginBottom:4,paddingRight:90}}>{titel}</div>
          {score !== null && (
            <div style={{fontSize:11,color:isAanbevolen?"#f39c12":ADM.muted,marginBottom:6}}>
              Score: {parseFloat(score).toFixed(1)}{isAanbevolen ? " (vraagt extra aandacht)" : " (voldoende, optionele verdieping)"}
            </div>
          )}
          {score === null && (
            <div style={{fontSize:11,color:ADM.muted,marginBottom:6}}>Nog geen score beschikbaar</div>
          )}
          <div style={{fontSize:12,color:ADM.muted,lineHeight:1.6,marginBottom:10}}>{beschrijving}</div>
          {info ? (
            <button onClick={async()=>{ try { await navigator.clipboard.writeText(`${window.location.origin}/deelnemen/${info.id}`); } catch {} }}
              style={{background:ADM.teal,color:ADM.navyDeep,border:"none",borderRadius:8,padding:"9px 14px",fontWeight:700,fontSize:12,cursor:"pointer"}}>
              <Icoon naam="link" style={{marginRight:6}} />Kopieer deelnemerslink
            </button>
          ) : (
            <button onClick={maakFn} disabled={verdiepingMaken}
              style={{background:isAanbevolen?ADM.teal:"rgba(255,255,255,0.06)",
                color:isAanbevolen?ADM.navyDeep:ADM.white,
                border:isAanbevolen?"none":`1px solid ${ADM.border}`,
                borderRadius:8,padding:"9px 14px",fontWeight:700,fontSize:12,
                cursor:verdiepingMaken?"wait":"pointer"}}>
              {verdiepingMaken ? "Aanmaken..." : `Start verdiepende scan`}
            </button>
          )}
        </div>
      );
    };

    return (
      <div style={{background:"rgba(15,118,110,0.08)",border:`1px solid ${ADM.tealGlow}`,borderRadius:12,padding:"16px 18px",marginBottom:20}}>
        <div style={{fontSize:11,color:ADM.teal,fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:8}}>
          Vervolgonderzoek
        </div>
        <div style={{fontSize:15,fontWeight:700,color:ADM.white,marginBottom:8}}>
          Verdiepende scans
        </div>
        <div style={{fontSize:13,color:ADM.muted,lineHeight:1.65,marginBottom:14}}>
          {aanbevolenOnderdelen.length > 0
            ? `Op ${aanbevolenOnderdelen.length === 1 ? "één domein" : aanbevolenOnderdelen.length + " domeinen"} is een verdiepende scan aanbevolen. Je kunt ook op elk ander domein een verdieping inzetten.`
            : "Alle scores liggen boven de aandachtsdrempel. Je kunt alsnog op elk domein een verdiepende scan inzetten naar keuze."}
        </div>

        {heeftMeerdereAanbevolen && (
          <div style={{background:"rgba(255,255,255,0.05)",border:`1px solid ${ADM.teal}44`,borderRadius:10,padding:"12px 14px",marginBottom:12}}>
            <div style={{fontSize:13,fontWeight:700,color:ADM.white,marginBottom:6}}>
              Gecombineerde verdiepingsscan <span style={{fontSize:11,fontWeight:400,color:ADM.teal}}>Aanbevolen</span>
            </div>
            <div style={{fontSize:12,color:ADM.muted,lineHeight:1.6,marginBottom:10}}>
              Combineert alle aanbevolen domeinen in één link: {aanbevolenOnderdelen.map((k) => VERDIEPING_BLOKKEN[k]?.titel).filter(Boolean).join(" + ")}
            </div>
            {verdiepingInfo?.gecombineerd ? (
              <button onClick={async()=>{ try { await navigator.clipboard.writeText(`${window.location.origin}/deelnemen/${verdiepingInfo.gecombineerd.id}`); } catch {} }}
                style={{background:ADM.teal,color:ADM.navyDeep,border:"none",borderRadius:8,padding:"10px 14px",fontWeight:700,fontSize:13,cursor:"pointer"}}>
                <Icoon naam="link" style={{marginRight:6}} />Kopieer gecombineerde deelnemerslink
              </button>
            ) : (
              <button onClick={maakGecombineerdeVerdieping} disabled={verdiepingMaken}
                style={{background:ADM.teal,color:ADM.navyDeep,border:"none",borderRadius:8,padding:"10px 14px",fontWeight:700,fontSize:13,cursor:verdiepingMaken?"wait":"pointer"}}>
                {verdiepingMaken ? "Aanmaken..." : "Maak gecombineerde verdiepingslink"}
              </button>
            )}
          </div>
        )}

        <div style={{display:"grid",gridTemplateColumns:"1fr",gap:10}}>
          {verdiepingKaart({ key:"veiligheid_leiderschap", titel:"Veiligheid en leiderschap", beschrijving:"9 Secure Base Leadership-dimensies: beschikbaarheid, empathie, vertrouwen, uitdagen en meer.", infoKey:"veiligheid", maakFn:maakVerdiependeScan, score:veiligheidScoreTeam, kleur:"#5A8C3C" })}
          {verdiepingKaart({ key:"beleving_verandering",   titel:"Beleving van verandering", beschrijving:"Neuromanagement-verdieping op breinvriendelijk leiderschap en SCARF-dimensies.", infoKey:"belevingVerandering", maakFn:maakVerdiepingBelevingVerandering, score:belevingVeranderingScoreTeam, kleur:"#3A7DBF" })}
          {verdiepingKaart({ key:"energie_motivatie",      titel:"Energie en motivatie", beschrijving:"JD-R verdieping op taakeisen, hulpbronnen, bevlogenheid en uitputting.", infoKey:"energieMotivatie", maakFn:maakVerdiepingEnergieMotivatie, score:energieMotivatieScoreTeam, kleur:"#E8821A" })}
          {verdiepingKaart({ key:"verbeteren_leren",       titel:"Verbeteren en leren", beschrijving:"Lean- en Agile-volwassenheid vanuit twee perspectieven: leidinggevende en teamspiegel.", infoKey:"verbeterenLeren", maakFn:maakVerdiepingVerbeterenLeren, score:verbeterenLerenScoreTeam, kleur:"#6B4E9E" })}
        </div>
      </div>
    );
  };

  const DeelnemersLijst = ({ subset }) => (
    <div style={{background:ADM.navy,border:`1px solid ${ADM.border}`,borderRadius:12,overflow:"hidden"}}>
      {subset.map(a=>(
        <div key={a.id}>
          <div onClick={()=>setOpen(open===a.id?null:a.id)}
            style={{padding:"14px 20px",borderBottom:`1px solid rgba(255,255,255,0.04)`,cursor:"pointer",
              background:open===a.id?ADM.tealGlow:"transparent",
              display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <div>
              <div style={{fontWeight:600,color:ADM.white,fontSize:13}}>
                Deelnemer
                <span style={{fontSize:11,color:a.rol==="Leidinggevende"?"#a78bfa":ADM.muted,fontWeight:400,marginLeft:6}}>({a.rol})</span>
              </div>
            </div>
            <span style={{color:ADM.teal,fontSize:13}}>{open===a.id?"▲":"▼"}</span>
          </div>
          {open===a.id && (
            <div style={{padding:"16px 20px",background:"rgba(0,0,0,0.15)",borderBottom:`1px solid rgba(255,255,255,0.04)`}}>
              {stellingen.map(s=>(
                <div key={s.id} style={{marginBottom:12}}>
                  <div style={{fontSize:11,color:ADM.muted,marginBottom:5,display:"flex",alignItems:"center",gap:6}}>
                    <div style={{width:7,height:7,borderRadius:"50%",background:PIJLERS[s.pijler]?.kleur,flexShrink:0}}/>
                    {s.tekst}
                  </div>
                  {s.type==="schaal" ? (
                    <div style={{display:"flex",gap:5}}>
                      {[1,2,3,4,5].map(n=>(
                        <div key={n} style={{width:28,height:28,borderRadius:"50%",display:"flex",alignItems:"center",
                          justifyContent:"center",fontSize:12,fontWeight:700,
                          background:a.antwoorden?.[s.id]===n?ADM.teal:"rgba(255,255,255,0.05)",
                          color:a.antwoorden?.[s.id]===n?ADM.navyDeep:ADM.muted}}>{n}</div>
                      ))}
                    </div>
                  ) : (
                    <div style={{fontSize:13,color:ADM.text,lineHeight:1.6,background:"rgba(255,255,255,0.04)",padding:"10px 14px",borderRadius:8}}>
                      {a.antwoorden?.[s.id]||<em style={{color:ADM.muted}}>Geen antwoord</em>}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
      {subset.length === 0 && (
        <div style={{padding:24,color:ADM.muted,fontSize:13,textAlign:"center"}}>Nog geen deelnemers.</div>
      )}
    </div>
  );

  if (isGecombineerdeVerdieping(lijst)) {
    const onderdelen = getGecombineerdeOnderdelen(lijst);

    return (
      <div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,marginBottom:20,flexWrap:"wrap"}}>
          <button onClick={onBack} style={{background:"none",border:"none",color:ADM.teal,fontSize:13,cursor:"pointer",padding:0,fontWeight:600}}>
            ← Terug naar vragenlijsten
          </button>
          <button onClick={downloadCsvPerScan} disabled={antwoorden.length === 0}
            style={{background:antwoorden.length === 0 ? "rgba(255,255,255,0.03)" : "rgba(0,168,150,0.12)",
              color:antwoorden.length === 0 ? ADM.muted : ADM.teal,
              border:`1px solid ${antwoorden.length === 0 ? ADM.border : "rgba(0,168,150,0.3)"}`,
              borderRadius:8,padding:"8px 14px",fontSize:12,
              cursor:antwoorden.length === 0 ? "not-allowed" : "pointer",fontWeight:700}}
            title={antwoorden.length === 0 ? "Nog geen respondenten" : "Download volledige data als CSV"}>
            <Icoon naam="download" style={{marginRight:6}} />Download CSV
          </button>
        </div>

        <div style={{marginBottom:20}}>
          <div style={{fontWeight:700,color:ADM.white,fontSize:18,marginBottom:4}}>{lijst.naam}</div>
          <div style={{fontSize:13,color:ADM.muted,marginBottom:16}}>
            {antwoorden.length} deelnemer(s) · gecombineerde verdiepingsscan
          </div>
        </div>

        <div style={{background:"rgba(255,255,255,0.04)",border:`1px solid ${ADM.border}`,borderRadius:12,padding:"16px 18px",marginBottom:20}}>
          <div style={{fontSize:11,color:ADM.teal,fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:8}}>
            Gecombineerde scan
          </div>
          <div style={{fontSize:13,color:ADM.muted,lineHeight:1.7}}>
            Deze scan combineert meerdere verdiepende onderdelen in één deelnemerslink:
            <strong style={{color:ADM.white}}> {onderdelen.map((k) => VERDIEPING_BLOKKEN[k]?.titel).filter(Boolean).join(" + ")}</strong>.
            De inhoudelijke interpretatie gebeurt per onderdeel.
          </div>
        </div>

        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          {onderdelen.map((k) => (
            <div key={k} style={{background:ADM.navy,border:`1px solid ${ADM.border}`,borderRadius:12,padding:"16px 18px"}}>
              <div style={{fontSize:15,fontWeight:700,color:ADM.white,marginBottom:6}}>
                {VERDIEPING_BLOKKEN[k]?.titel}
              </div>
              <div style={{fontSize:13,color:ADM.muted,lineHeight:1.65}}>
                Gebruik dezelfde deelnemerslink om dit onderdeel mee te nemen. Open de resultaten later opnieuw om de scores en interpretatie per verdiepend onderdeel te bekijken.
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (isBelevingVeranderingVerdieping(lijst)) {
    const dimensies = getBelevingVeranderingDimensies(stellingen);

    const scoreGemiddelde = (vraagIds, subset) => {
      const vals = subset.flatMap(a => vraagIds.map(id => a.antwoorden?.[id]).filter(v => v !== undefined && v !== null));
      return vals.length ? (vals.reduce((a,b)=>a+parseFloat(b),0) / vals.length) : null;
    };

    const dimensieScores = dimensies.map((d) => {
      const ids = d.vragen.map(v => v.id);
      const gem = scoreGemiddelde(ids, antwoorden);
      const totaal = gem !== null ? Math.round(gem * 3) : null;
      const interpretatie = totaal !== null ? interpretBelevingVeranderingScore(totaal) : null;
      return { ...d, gem, totaal, interpretatie };
    });

    const kleurVanLabel = (label) => {
      if (label?.startsWith("Rood")) return ADM.red;
      if (label?.startsWith("Oranje")) return ADM.orange;
      if (label?.startsWith("Groen")) return ADM.green;
      if (label?.startsWith("Blauw")) return PUB.blauw;
      return ADM.muted;
    };

    return (
      <div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,marginBottom:20,flexWrap:"wrap"}}>
          <button onClick={onBack} style={{background:"none",border:"none",color:ADM.teal,fontSize:13,cursor:"pointer",padding:0,fontWeight:600}}>
            ← Terug naar vragenlijsten
          </button>
          <button onClick={downloadCsvPerScan} disabled={antwoorden.length === 0}
            style={{background:antwoorden.length === 0 ? "rgba(255,255,255,0.03)" : "rgba(0,168,150,0.12)",
              color:antwoorden.length === 0 ? ADM.muted : ADM.teal,
              border:`1px solid ${antwoorden.length === 0 ? ADM.border : "rgba(0,168,150,0.3)"}`,
              borderRadius:8,padding:"8px 14px",fontSize:12,
              cursor:antwoorden.length === 0 ? "not-allowed" : "pointer",fontWeight:700}}
            title={antwoorden.length === 0 ? "Nog geen respondenten" : "Download volledige data als CSV"}>
            <Icoon naam="download" style={{marginRight:6}} />Download CSV
          </button>
        </div>

        <div style={{marginBottom:20}}>
          <div style={{fontWeight:700,color:ADM.white,fontSize:18,marginBottom:4}}>{lijst.naam}</div>
          <div style={{fontSize:13,color:ADM.muted,marginBottom:16}}>
            {antwoorden.length} deelnemer(s) · neurowetenschappelijke verdieping op leiderschap en veranderbeleving
          </div>
        </div>

        <div style={{background:"rgba(255,255,255,0.04)",border:`1px solid ${ADM.border}`,borderRadius:12,padding:"16px 18px",marginBottom:20}}>
          <div style={{fontSize:11,color:ADM.teal,fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:8}}>
            Score-interpretatie
          </div>
          <div style={{fontSize:13,color:ADM.muted,lineHeight:1.7}}>
            Per dimensie worden drie vragen samengenomen tot een totaalscore van 3–15.
            3–6 = rood, 7–10 = oranje, 11–13 = groen, 14–15 = blauw.
          </div>
        </div>

        <div style={{display:"flex",flexDirection:"column",gap:12,marginBottom:24}}>
          {dimensieScores.map((d)=> {
            const kleur = kleurVanLabel(d.interpretatie?.label);
            return (
              <div key={d.code} style={{background:ADM.navy,border:`1px solid ${ADM.border}`,borderRadius:12,padding:"18px 20px"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,marginBottom:12,flexWrap:"wrap"}}>
                  <div>
                    <div style={{fontSize:11,color:ADM.muted,textTransform:"uppercase",letterSpacing:"1px",marginBottom:4}}>{d.code}</div>
                    <div style={{fontSize:15,fontWeight:700,color:ADM.white}}>{d.naam}</div>
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:10}}>
                    <div style={{fontSize:24,fontWeight:700,color:kleur}}>{d.totaal ?? "—"}</div>
                    {d.interpretatie && <span style={{fontSize:11,fontWeight:700,padding:"4px 10px",borderRadius:20,background:`${kleur}22`,color:kleur}}>{d.interpretatie.label}</span>}
                  </div>
                </div>
                <div style={{fontSize:12,color:ADM.muted,lineHeight:1.65,background:"rgba(255,255,255,0.04)",padding:"10px 12px",borderRadius:8}}>
                  <strong style={{color:ADM.white}}>Betekenis & aanbeveling:</strong> {d.interpretatie?.advies || "Nog onvoldoende data voor interpretatie."}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{background:ADM.navy,border:`1px solid ${ADM.border}`,borderRadius:12,padding:"18px 20px"}}>
          <div style={{fontSize:11,color:ADM.teal,fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:12}}>
            Reflectievragen
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {BELEVING_VERANDERING_REFLECTIEVRAGEN.map((vraag, i)=>(
              <div key={i} style={{fontSize:13,color:ADM.text,lineHeight:1.6,background:"rgba(255,255,255,0.04)",padding:"10px 12px",borderRadius:8}}>
                {i+1}. {vraag}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (isEnergieMotivatieVerdieping(lijst)) {
    const dimensies = getEnergieMotivatieDimensies(stellingen);

    const scoreGemiddelde = (vraagIds, subset) => {
      const vals = subset.flatMap(a => vraagIds.map(id => a.antwoorden?.[id]).filter(v => v !== undefined && v !== null));
      return vals.length ? (vals.reduce((a,b)=>a+parseFloat(b),0) / vals.length) : null;
    };

    const dimensieScores = dimensies.map((d) => {
      const ids = d.vragen.map(v => v.id);
      const gem = scoreGemiddelde(ids, antwoorden);
      const totaal = gem !== null ? Math.round(gem * 3) : null;
      const interpretatie = totaal !== null ? interpretEnergieMotivatieScore(d.code, totaal) : null;
      return { ...d, gem, totaal, interpretatie };
    });

    const somDeel = (prefix) => dimensieScores.filter(d => d.code.startsWith(prefix)).reduce((sum, d) => sum + (d.totaal || 0), 0);
    const somTaakeisen = somDeel("A");
    const somHulpbronnen = somDeel("B");
    const balans = somTaakeisen - somHulpbronnen;

    let balansLabel = "In balans";
    let balansUitleg = "Gezonde situatie: eisen en hulpbronnen zijn in evenwicht. Bewaken en onderhouden.";
    let balansKleur = ADM.green;
    if (balans < -20) {
      balansLabel = "Sterk negatief";
      balansUitleg = "Hulpbronnen domineren: zeer gunstig. Kans op bevlogenheid is hoog.";
      balansKleur = ADM.green;
    } else if (balans >= -20 && balans <= 0) {
      balansLabel = "In balans";
      balansUitleg = "Gezonde situatie: eisen en hulpbronnen zijn in evenwicht. Bewaken en onderhouden.";
      balansKleur = "#86efac";
    } else if (balans > 0 && balans <= 20) {
      balansLabel = "Lichte onbalans";
      balansUitleg = "Eisen beginnen hulpbronnen te overtreffen. Tijdig ingrijpen is raadzaam.";
      balansKleur = ADM.orange;
    } else if (balans > 20) {
      balansLabel = "Taakeisen domineren";
      balansUitleg = "Risicosituatie: hoog risico op uitputting en uitval. Direct aandacht vereist.";
      balansKleur = ADM.red;
    }

    return (
      <div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,marginBottom:20,flexWrap:"wrap"}}>
          <button onClick={onBack} style={{background:"none",border:"none",color:ADM.teal,fontSize:13,cursor:"pointer",padding:0,fontWeight:600}}>
            ← Terug naar vragenlijsten
          </button>
          <button onClick={downloadCsvPerScan} disabled={antwoorden.length === 0}
            style={{background:antwoorden.length === 0 ? "rgba(255,255,255,0.03)" : "rgba(0,168,150,0.12)",
              color:antwoorden.length === 0 ? ADM.muted : ADM.teal,
              border:`1px solid ${antwoorden.length === 0 ? ADM.border : "rgba(0,168,150,0.3)"}`,
              borderRadius:8,padding:"8px 14px",fontSize:12,
              cursor:antwoorden.length === 0 ? "not-allowed" : "pointer",fontWeight:700}}
            title={antwoorden.length === 0 ? "Nog geen respondenten" : "Download volledige data als CSV"}>
            <Icoon naam="download" style={{marginRight:6}} />Download CSV
          </button>
        </div>

        <div style={{marginBottom:20}}>
          <div style={{fontWeight:700,color:ADM.white,fontSize:18,marginBottom:4}}>{lijst.naam}</div>
          <div style={{fontSize:13,color:ADM.muted,marginBottom:16}}>
            {antwoorden.length} deelnemer(s) · JD-R verdieping op belasting, hulpbronnen en uitkomsten
          </div>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:20}}>
          <div style={{background:ADM.navy,border:`1px solid ${ADM.border}`,borderRadius:12,padding:"16px 18px"}}>
            <div style={{fontSize:11,color:ADM.muted,textTransform:"uppercase",letterSpacing:"1px",marginBottom:6}}>Totaal taakeisen</div>
            <div style={{fontSize:28,fontWeight:700,color:ADM.orange}}>{somTaakeisen}</div>
          </div>
          <div style={{background:ADM.navy,border:`1px solid ${ADM.border}`,borderRadius:12,padding:"16px 18px"}}>
            <div style={{fontSize:11,color:ADM.muted,textTransform:"uppercase",letterSpacing:"1px",marginBottom:6}}>Totaal hulpbronnen</div>
            <div style={{fontSize:28,fontWeight:700,color:ADM.green}}>{somHulpbronnen}</div>
          </div>
          <div style={{background:ADM.navy,border:`1px solid ${ADM.border}`,borderRadius:12,padding:"16px 18px"}}>
            <div style={{fontSize:11,color:ADM.muted,textTransform:"uppercase",letterSpacing:"1px",marginBottom:6}}>Balans A − B</div>
            <div style={{fontSize:28,fontWeight:700,color:balansKleur}}>{balans > 0 ? `+${balans}` : balans}</div>
          </div>
        </div>

        <div style={{background:"rgba(255,255,255,0.04)",border:`1px solid ${ADM.border}`,borderRadius:12,padding:"16px 18px",marginBottom:20}}>
          <div style={{fontSize:11,color:ADM.teal,fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:8}}>
            Balansanalyse
          </div>
          <div style={{fontSize:14,fontWeight:700,color:balansKleur,marginBottom:6}}>{balansLabel}</div>
          <div style={{fontSize:13,color:ADM.muted,lineHeight:1.7}}>{balansUitleg}</div>
        </div>

        <div style={{display:"flex",flexDirection:"column",gap:12,marginBottom:24}}>
          {dimensieScores.map((d)=> {
            const kleur =
              d.code.startsWith("A") || d.code === "C2"
                ? (d.totaal >= 14 ? ADM.red : d.totaal >= 11 ? ADM.orange : "#86efac")
                : (d.totaal >= 14 ? ADM.green : d.totaal >= 11 ? "#86efac" : d.totaal >= 7 ? ADM.orange : ADM.red);

            return (
              <div key={d.code} style={{background:ADM.navy,border:`1px solid ${ADM.border}`,borderRadius:12,padding:"18px 20px"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,marginBottom:12,flexWrap:"wrap"}}>
                  <div>
                    <div style={{fontSize:11,color:ADM.muted,textTransform:"uppercase",letterSpacing:"1px",marginBottom:4}}>{d.code} · {d.deel}</div>
                    <div style={{fontSize:15,fontWeight:700,color:ADM.white}}>{d.naam}</div>
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:10}}>
                    <div style={{fontSize:24,fontWeight:700,color:kleur}}>{d.totaal ?? "—"}</div>
                    {d.interpretatie && <span style={{fontSize:11,fontWeight:700,padding:"4px 10px",borderRadius:20,background:`${kleur}22`,color:kleur}}>{d.interpretatie.label}</span>}
                  </div>
                </div>
                <div style={{fontSize:12,color:ADM.muted,lineHeight:1.65,background:"rgba(255,255,255,0.04)",padding:"10px 12px",borderRadius:8}}>
                  <strong style={{color:ADM.white}}>Betekenis:</strong> {d.interpretatie?.advies || "Nog onvoldoende data voor interpretatie."}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{background:ADM.navy,border:`1px solid ${ADM.border}`,borderRadius:12,padding:"18px 20px"}}>
          <div style={{fontSize:11,color:ADM.teal,fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:12}}>
            Reflectievragen
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {ENERGIE_MOTIVATIE_REFLECTIEVRAGEN.map((vraag, i)=>(
              <div key={i} style={{fontSize:13,color:ADM.text,lineHeight:1.6,background:"rgba(255,255,255,0.04)",padding:"10px 12px",borderRadius:8}}>
                {i+1}. {vraag}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (isVerbeterenLerenVerdieping(lijst)) {
    const dimensies = getVerbeterenLerenDimensies(stellingen);
    const leidinggevendeAntwoorden = antwoorden.filter(a => a.rol === "Leidinggevende");
    const teamAntwoorden = antwoorden.filter(a => a.rol === "Teamlid");

    const scoreGemiddelde = (vraagIds, subset) => {
      const vals = subset.flatMap(a => vraagIds.map(id => a.antwoorden?.[id]).filter(v => v !== undefined && v !== null));
      return vals.length ? (vals.reduce((a,b)=>a+parseFloat(b),0) / vals.length) : null;
    };

    const dimensieGroepen = ["L1","L2","L3","L4","A1","A2","A3","A4"].map(code => {
      const leidinggevendeDim = dimensies.find(d => d.code === code && d.doelgroep === "Leidinggevende");
      const teamDim = dimensies.find(d => d.code === code && d.doelgroep === "Teamlid");
      const leidinggevendeGem = leidinggevendeDim ? scoreGemiddelde(leidinggevendeDim.vragen.map(v=>v.id), leidinggevendeAntwoorden) : null;
      const teamGem = teamDim ? scoreGemiddelde(teamDim.vragen.map(v=>v.id), teamAntwoorden) : null;
      const leidinggevendeTotaal = leidinggevendeGem !== null ? Math.round(leidinggevendeGem * 3) : null;
      const teamTotaal = teamGem !== null ? Math.round(teamGem * 3) : null;
      const verschil = leidinggevendeTotaal !== null && teamTotaal !== null ? leidinggevendeTotaal - teamTotaal : null;
      const interpretLeiding = leidinggevendeTotaal !== null ? interpretVerbeterenLerenScore(leidinggevendeTotaal) : null;
      const interpretTeam = teamTotaal !== null ? interpretVerbeterenLerenScore(teamTotaal) : null;
      return {
        code,
        naam: leidinggevendeDim?.naam || teamDim?.naam || code,
        leidinggevendeDim,
        teamDim,
        leidinggevendeTotaal,
        teamTotaal,
        verschil,
        interpretLeiding,
        interpretTeam,
      };
    });

    return (
      <div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,marginBottom:20,flexWrap:"wrap"}}>
          <button onClick={onBack} style={{background:"none",border:"none",color:ADM.teal,fontSize:13,cursor:"pointer",padding:0,fontWeight:600}}>
            ← Terug naar vragenlijsten
          </button>
          <button onClick={downloadCsvPerScan} disabled={antwoorden.length === 0}
            style={{background:antwoorden.length === 0 ? "rgba(255,255,255,0.03)" : "rgba(0,168,150,0.12)",
              color:antwoorden.length === 0 ? ADM.muted : ADM.teal,
              border:`1px solid ${antwoorden.length === 0 ? ADM.border : "rgba(0,168,150,0.3)"}`,
              borderRadius:8,padding:"8px 14px",fontSize:12,
              cursor:antwoorden.length === 0 ? "not-allowed" : "pointer",fontWeight:700}}
            title={antwoorden.length === 0 ? "Nog geen respondenten" : "Download volledige data als CSV"}>
            <Icoon naam="download" style={{marginRight:6}} />Download CSV
          </button>
        </div>

        <div style={{marginBottom:20}}>
          <div style={{fontWeight:700,color:ADM.white,fontSize:18,marginBottom:4}}>{lijst.naam}</div>
          <div style={{fontSize:13,color:ADM.muted,marginBottom:16}}>
            {antwoorden.length} deelnemer(s) · Lean- en Agile-volwassenheid vanuit leidinggevende en teamspiegel
          </div>
        </div>

        <div style={{background:"rgba(255,255,255,0.04)",border:`1px solid ${ADM.border}`,borderRadius:12,padding:"16px 18px",marginBottom:20}}>
          <div style={{fontSize:11,color:ADM.teal,fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:8}}>
            Score-interpretatie
          </div>
          <div style={{fontSize:13,color:ADM.muted,lineHeight:1.7}}>
            Per dimensie worden drie vragen samengenomen tot een totaalscore van 3–15.
            3–6 = beginner, 7–9 = lerend, 10–12 = ontwikkelend, 13–15 = volwassen.
            Een verschil groter dan 3 punten tussen leidinggevende en team is betekenisvol en verdient bespreking.
          </div>
        </div>

        <div style={{display:"flex",flexDirection:"column",gap:12,marginBottom:24}}>
          {dimensieGroepen.map((d)=> {
            const verschilBetekenisvol = d.verschil !== null && Math.abs(d.verschil) > 3;
            return (
              <div key={d.code} style={{background:ADM.navy,border:`1px solid ${ADM.border}`,borderRadius:12,padding:"18px 20px"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,marginBottom:12,flexWrap:"wrap"}}>
                  <div>
                    <div style={{fontSize:11,color:ADM.muted,textTransform:"uppercase",letterSpacing:"1px",marginBottom:4}}>{d.code}</div>
                    <div style={{fontSize:15,fontWeight:700,color:ADM.white}}>{d.naam}</div>
                  </div>
                  {verschilBetekenisvol && (
                    <span style={{fontSize:11,fontWeight:700,padding:"4px 10px",borderRadius:20,background:`${ADM.orange}22`,color:ADM.orange}}>
                      Verschil {d.verschil > 0 ? "+" : ""}{d.verschil}
                    </span>
                  )}
                </div>

                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
                  <div style={{background:"rgba(255,255,255,0.04)",borderRadius:10,padding:"12px 14px"}}>
                    <div style={{fontSize:11,color:ADM.muted,textTransform:"uppercase",letterSpacing:"1px",marginBottom:6}}>Leidinggevende</div>
                    <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
                      <div style={{fontSize:24,fontWeight:700,color:scoreColorByLabel(d.interpretLeiding?.label)}}>{d.leidinggevendeTotaal ?? "—"}</div>
                      {d.interpretLeiding && <span style={{fontSize:11,fontWeight:700,padding:"4px 10px",borderRadius:20,background:`${scoreColorByLabel(d.interpretLeiding.label)}22`,color:scoreColorByLabel(d.interpretLeiding.label)}}>{d.interpretLeiding.label}</span>}
                    </div>
                    <div style={{fontSize:12,color:ADM.muted,lineHeight:1.6}}>
                      {d.interpretLeiding?.advies || "Nog onvoldoende data voor interpretatie."}
                    </div>
                  </div>

                  <div style={{background:"rgba(255,255,255,0.04)",borderRadius:10,padding:"12px 14px"}}>
                    <div style={{fontSize:11,color:ADM.muted,textTransform:"uppercase",letterSpacing:"1px",marginBottom:6}}>Teamspiegel</div>
                    <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
                      <div style={{fontSize:24,fontWeight:700,color:scoreColorByLabel(d.interpretTeam?.label)}}>{d.teamTotaal ?? "—"}</div>
                      {d.interpretTeam && <span style={{fontSize:11,fontWeight:700,padding:"4px 10px",borderRadius:20,background:`${scoreColorByLabel(d.interpretTeam.label)}22`,color:scoreColorByLabel(d.interpretTeam.label)}}>{d.interpretTeam.label}</span>}
                    </div>
                    <div style={{fontSize:12,color:ADM.muted,lineHeight:1.6}}>
                      {d.interpretTeam?.advies || "Nog onvoldoende data voor interpretatie."}
                    </div>
                  </div>
                </div>

                {verschilBetekenisvol && (
                  <div style={{fontSize:12,color:ADM.orange,lineHeight:1.65,background:"rgba(243,156,18,0.08)",padding:"10px 12px",borderRadius:8}}>
                    Deze dimensie laat een betekenisvol verschil zien tussen zelfreflectie van de leidinggevende en de teamspiegel. Gebruik dit als gespreksthema.
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div style={{background:ADM.navy,border:`1px solid ${ADM.border}`,borderRadius:12,padding:"18px 20px"}}>
          <div style={{fontSize:11,color:ADM.teal,fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:12}}>
            Reflectievragen
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {VERBETEREN_LEREN_REFLECTIEVRAGEN.map((vraag, i)=>(
              <div key={i} style={{fontSize:13,color:ADM.text,lineHeight:1.6,background:"rgba(255,255,255,0.04)",padding:"10px 12px",borderRadius:8}}>
                {i+1}. {vraag}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (isVeiligheidLeiderschapVerdieping(lijst)) {
    const dimensies = getVeiligheidLeiderschapDimensies(stellingen);
    const scoreGemiddelde = (vraagIds, subset) => {
      const vals = subset.flatMap(a => vraagIds.map(id => a.antwoorden?.[id]).filter(v => v !== undefined && v !== null));
      return vals.length ? (vals.reduce((a,b)=>a+parseFloat(b),0) / vals.length) : null;
    };

    const dimensieScores = dimensies.map((d) => {
      const ids = d.vragen.map(v => v.id);
      const totaalGem = scoreGemiddelde(ids, antwoorden);
      const totaal = totaalGem !== null ? Math.round(totaalGem * 3) : null;
      const interpretatie = totaal !== null ? interpretVeiligheidLeiderschapScore(
    totaal,
    VEILIGHEID_LEIDERSCHAP_INTERPRETATIE
  )
: null;
      return { ...d, totaalGem, totaal, interpretatie };
    });

    return (
      <div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,marginBottom:20,flexWrap:"wrap"}}>
          <button onClick={onBack} style={{background:"none",border:"none",color:ADM.teal,fontSize:13,cursor:"pointer",padding:0,fontWeight:600}}>
            ← Terug naar vragenlijsten
          </button>
          <button onClick={downloadCsvPerScan} disabled={antwoorden.length === 0}
            style={{background:antwoorden.length === 0 ? "rgba(255,255,255,0.03)" : "rgba(0,168,150,0.12)",
              color:antwoorden.length === 0 ? ADM.muted : ADM.teal,
              border:`1px solid ${antwoorden.length === 0 ? ADM.border : "rgba(0,168,150,0.3)"}`,
              borderRadius:8,padding:"8px 14px",fontSize:12,
              cursor:antwoorden.length === 0 ? "not-allowed" : "pointer",fontWeight:700}}
            title={antwoorden.length === 0 ? "Nog geen respondenten" : "Download volledige data als CSV"}>
            <Icoon naam="download" style={{marginRight:6}} />Download CSV
          </button>
        </div>

        <div style={{marginBottom:20}}>
          <div style={{fontWeight:700,color:ADM.white,fontSize:18,marginBottom:4}}>{lijst.naam}</div>
          <div style={{fontSize:13,color:ADM.muted,marginBottom:16}}>
            {antwoorden.length} deelnemer(s) · verdiepende scan veiligheid en leiderschap
          </div>
        </div>

        <div style={{background:"rgba(255,255,255,0.04)",border:`1px solid ${ADM.border}`,borderRadius:12,padding:"16px 18px",marginBottom:20}}>
          <div style={{fontSize:11,color:ADM.teal,fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:8}}>
            Score-interpretatie
          </div>
          <div style={{fontSize:13,color:ADM.muted,lineHeight:1.7}}>
            Per dimensie worden drie vragen samengenomen tot een totaalscore van 3–15.
            3–6 = aandachtspunt, 7–10 = ontwikkelpunt, 11–13 = kracht, 14–15 = excellentie.
          </div>
        </div>

        <div style={{display:"flex",flexDirection:"column",gap:12,marginBottom:24}}>
          {dimensieScores.map((d)=> {
            const kleur = scoreColorByLabel(d.interpretatie?.label);
            return (
              <div key={d.code} style={{background:ADM.navy,border:`1px solid ${ADM.border}`,borderRadius:12,padding:"18px 20px"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,marginBottom:12,flexWrap:"wrap"}}>
                  <div>
                    <div style={{fontSize:11,color:ADM.muted,textTransform:"uppercase",letterSpacing:"1px",marginBottom:4}}>{d.code}</div>
                    <div style={{fontSize:15,fontWeight:700,color:ADM.white}}>{d.naam}</div>
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:10}}>
                    <div style={{fontSize:24,fontWeight:700,color:kleur}}>{d.totaal ?? "—"}</div>
                    {d.interpretatie && (
                      <span style={{fontSize:11,fontWeight:700,padding:"4px 10px",borderRadius:20,background:`${kleur}22`,color:kleur}}>
                        {d.interpretatie.label}
                      </span>
                    )}
                  </div>
                </div>

                <div style={{display:"grid",gridTemplateColumns:"1fr",gap:8,marginBottom:12}}>
                  {d.vragen.map(v => {
                    const avg = scoreGemiddelde([v.id], antwoorden);
                    return (
                      <div key={v.id} style={{display:"flex",alignItems:"center",gap:12}}>
                        <div style={{fontSize:12,color:ADM.text,flex:1,lineHeight:1.5}}>{v.tekst}</div>
                        <div style={{width:42,textAlign:"right",fontSize:13,fontWeight:700,color:avg !== null ? ADM.white : ADM.muted}}>
                          {avg !== null ? avg.toFixed(1) : "—"}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div style={{fontSize:12,color:ADM.muted,lineHeight:1.65,background:"rgba(255,255,255,0.04)",padding:"10px 12px",borderRadius:8}}>
                  <strong style={{color:ADM.white}}>Aanbeveling:</strong> {d.interpretatie?.advies || "Nog onvoldoende data voor interpretatie."}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{background:ADM.navy,border:`1px solid ${ADM.border}`,borderRadius:12,padding:"18px 20px"}}>
          <div style={{fontSize:11,color:ADM.teal,fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:12}}>
            Reflectievragen
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {VEILIGHEID_LEIDERSCHAP_REFLECTIEVRAGEN.map((vraag, i)=>(
              <div key={i} style={{fontSize:13,color:ADM.text,lineHeight:1.6,background:"rgba(255,255,255,0.04)",padding:"10px 12px",borderRadius:8}}>
                {i+1}. {vraag}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,marginBottom:20,flexWrap:"wrap"}}>
        <button onClick={onBack} style={{background:"none",border:"none",color:ADM.teal,fontSize:13,cursor:"pointer",padding:0,fontWeight:600}}>
          ← Terug naar vragenlijsten
        </button>
        <button onClick={downloadCsvPerScan} disabled={antwoorden.length === 0}
          style={{background:antwoorden.length === 0 ? "rgba(255,255,255,0.03)" : "rgba(0,168,150,0.12)",
            color:antwoorden.length === 0 ? ADM.muted : ADM.teal,
            border:`1px solid ${antwoorden.length === 0 ? ADM.border : "rgba(0,168,150,0.3)"}`,
            borderRadius:8,padding:"8px 14px",fontSize:12,
            cursor:antwoorden.length === 0 ? "not-allowed" : "pointer",fontWeight:700}}
          title={antwoorden.length === 0 ? "Nog geen respondenten" : "Download volledige data als CSV"}>
          <Icoon naam="download" style={{marginRight:6}} />Download CSV
        </button>
      </div>
      <div style={{marginBottom:20}}>
        <div style={{fontWeight:700,color:ADM.white,fontSize:18,marginBottom:4}}>{lijst.naam}</div>
        <div style={{fontSize:13,color:ADM.muted,marginBottom:16}}>
          {antwoorden.length} deelnemers · {teamleden.length} teamleden · {management.length} leidinggevenden · {lijst.klant}
        </div>
        {<VerdieningIntro />}
        <div style={{display:"flex",borderBottom:`1px solid ${ADM.border}`,overflowX:"auto"}}>
          {[["gap","Gap-analyse"],["team","Team"],["management","Management"],["individueel","Individueel"]].map(([v,l])=>(
            <button key={v} onClick={()=>setTabBlad(v)} style={tabStijl(v)}>{l}</button>
          ))}
        </div>
      </div>

      {tabBlad==="gap" && (
        <div>
          <div style={{fontSize:13,color:ADM.muted,lineHeight:1.7,marginBottom:20,
            background:"rgba(0,168,150,0.06)",padding:"12px 16px",borderRadius:10,
            borderLeft:`3px solid ${ADM.teal}`}}>
            De <strong style={{color:ADM.white}}>Gap-analyse</strong> toont het verschil tussen hoe het{" "}
            <strong style={{color:"#86efac"}}>team</strong> en het{" "}
            <strong style={{color:"#a78bfa"}}>management</strong> de situatie beleeft.
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:12,marginBottom:20}}>
            {PIJLERS.map((p,i)=>{
              const gT = parseFloat(gemPijler(i, teamleden));
              const gM = parseFloat(gemPijler(i, management));
              const gap = (!isNaN(gT)&&!isNaN(gM)) ? (gM-gT).toFixed(1) : null;
              return (
                <div key={i} style={{background:ADM.navy,border:`1px solid ${ADM.border}`,borderRadius:12,padding:"18px 20px"}}>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14,flexWrap:"wrap",gap:8}}>
                    <div style={{display:"flex",alignItems:"center",gap:8}}>
                      <div style={{width:10,height:10,borderRadius:"50%",background:p.kleur,flexShrink:0}}/>
                      <span style={{fontWeight:600,color:ADM.white,fontSize:14}}>{p.naam}</span>
                    </div>
                    {gap && <span style={{fontSize:11,fontWeight:600,padding:"3px 10px",borderRadius:20,
                      background:`${gapKleur(gap)}22`,color:gapKleur(gap)}}>
                      Gap: {parseFloat(gap)>0?"+":""}{gap}
                    </span>}
                  </div>
                  <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:12}}>
                    {[["Team","#86efac",gT],["Management","#a78bfa",gM]].map(([label,kleur,score])=>(
                      <div key={label} style={{display:"flex",alignItems:"center",gap:10}}>
                        <div style={{fontSize:11,color:kleur,fontWeight:600,width:100,flexShrink:0}}>{label}</div>
                        <div style={{flex:1,height:9,background:"rgba(255,255,255,0.06)",borderRadius:5,overflow:"hidden"}}>
                          <div style={{height:"100%",borderRadius:5,background:kleur,width:isNaN(score)?"0%":`${(score/5)*100}%`}}/>
                        </div>
                        <div style={{fontSize:13,fontWeight:700,color:kleur,width:28,textAlign:"right"}}>
                          {isNaN(score)?"—":score.toFixed(1)}
                        </div>
                      </div>
                    ))}
                  </div>
                  {gap && <div style={{fontSize:12,color:gapKleur(gap),background:`${gapKleur(gap)}11`,padding:"8px 12px",borderRadius:8}}>
                    {gapLabel(gap)}
                  </div>}
                </div>
              );
            })}
          </div>
        </div>
      )}
      {tabBlad==="team"        && <><ScoresBalk subset={teamleden}  kleur="#86efac"/><DeelnemersLijst subset={teamleden}/></>}
      {tabBlad==="management"  && <><ScoresBalk subset={management} kleur="#a78bfa"/><DeelnemersLijst subset={management}/></>}
      {tabBlad==="individueel" && <DeelnemersLijst subset={antwoorden}/>}
    </div>
  );
}

// ─────────────────────────────────────────────
// ADMIN: CONTACTAANVRAGEN — echte Firestore-data
// ─────────────────────────────────────────────
function PageContactaanvragen() {
  const [aanvragen, setAanvragen] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);
  const [interestFilter, setInterestFilter] = useState("all");

  useEffect(() => {
    const laadAanvragen = async () => {
      setLoading(true);
      try {
        const q = query(collection(db, "contactaanvragen"), orderBy("aangemaakt_op", "desc"));
        const snap = await getDocs(q);
        const rows = snap.docs.map((d) => {
          const data = d.data();
          const datum = data.aangemaakt_op?.toDate?.().toLocaleDateString("nl-NL", {
            day: "numeric", month: "short", year: "numeric",
          }) || "-";
          return {
            id: d.id,
            naam: data.naam || "",
            org: data.organisatie || "",
            email: data.email || "",
            tel: data.telefoon || "",
            bericht: data.bericht || "",
            interesse: data.interesse || "Algemene vraag",
            bron: data.bron || getCurrentPageInfo(data.pagina || ""),
            pagina: data.pagina || "-",
            gewensteStap: data.gewensteStap || data.gewenste_stap || data.gewensteVervolgactie || "Nog te bepalen",
            datum,
            status: data.status || "Nieuw",
            werkproces: data.werkproces || "",
            passend: typeof data.passend === "boolean" ? data.passend : null,
          };
        });
        setAanvragen(rows);
      } catch (err) {
        console.error("Fout bij laden contactaanvragen:", err);
      } finally {
        setLoading(false);
      }
    };
    laadAanvragen();
  }, []);

  const updateStatus = async (id, nieuweStatus) => {
    setUpdating(id);
    try {
      await updateDoc(doc(db, "contactaanvragen", id), { status: nieuweStatus });
      setAanvragen(prev => prev.map(a => a.id === id ? { ...a, status: nieuweStatus } : a));
      if (selected?.id === id) setSelected(prev => ({ ...prev, status: nieuweStatus }));
    } catch (err) {
      console.error("Status bijwerken mislukt:", err);
    } finally {
      setUpdating(null);
    }
  };

  // Een passende aanvraag via de AI-pagina beoordeelt een mens; zie
  // aiAanvraagOverzicht in contactMetadata.js.
  const zetPassend = async (id, waarde) => {
    setUpdating(id);
    try {
      await updateDoc(doc(db, "contactaanvragen", id), { passend: waarde });
      setAanvragen(prev => prev.map(a => a.id === id ? { ...a, passend: waarde } : a));
      if (selected?.id === id) setSelected(prev => ({ ...prev, passend: waarde }));
    } catch (err) {
      console.error("Beoordeling opslaan mislukt:", err);
    } finally {
      setUpdating(null);
    }
  };
  const aiOverzicht = aiAanvraagOverzicht(aanvragen);

  const statusColor = (s) =>
    s === "Nieuw" ? ADM.teal : s === "In behandeling" ? ADM.orange : s === "Verwerkt" ? ADM.green : ADM.muted;

  const statusBg = (s) =>
    s === "Nieuw" ? "rgba(0,168,150,0.12)"
    : s === "In behandeling" ? "rgba(243,156,18,0.12)"
    : s === "Verwerkt" ? "rgba(46,204,113,0.12)"
    : "rgba(255,255,255,0.05)";

  const interestBadgeStyle = (interesse) => {
    const config = getInterestConfig(interesse);
    return {
      background: `${config.color}22`,
      color: config.color,
      border: `1px solid ${config.color}55`,
    };
  };

  const filteredAanvragen = interestFilter === "all" ? aanvragen : aanvragen.filter(a => a.interesse === interestFilter);

  if (loading) return <div style={{ color: ADM.muted, padding: 20 }}>Laden...</div>;

  return (
    <div style={{ display: "grid", gridTemplateColumns: selected ? "1fr 400px" : "1fr", gap: 20 }}>
      <div>
        <div style={{ fontSize: 13, color: ADM.muted, marginBottom: 14 }}>
          {aanvragen.filter(a => a.status === "Nieuw").length} nieuwe aanvragen ·{" "}
          {aanvragen.filter(a => a.status === "In behandeling").length} in behandeling ·{" "}
          {aanvragen.length} totaal
        </div>
        {aiOverzicht.ai > 0 && (
          <div style={{ fontSize: 13, color: ADM.muted, marginTop: -6, marginBottom: 14 }}>
            Samenwerken met AI: {aiOverzicht.ai} aanvragen · {aiOverzicht.passend} passend · {aiOverzicht.nietPassend} niet passend · {aiOverzicht.teBeoordelen} nog te beoordelen
          </div>
        )}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
          {CONTACT_INTEREST_FILTERS.map((filter) => (
            <button key={filter.value} type="button" onClick={() => setInterestFilter(filter.value)}
              style={{ border: `1px solid ${interestFilter === filter.value ? ADM.teal : ADM.border}`, background: interestFilter === filter.value ? "rgba(0,168,150,0.14)" : "rgba(255,255,255,0.03)", color: interestFilter === filter.value ? ADM.teal : ADM.muted, borderRadius: 999, padding: "7px 12px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>
              {filter.label}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {filteredAanvragen.map((a) => (
            <div key={a.id}
              onClick={() => setSelected(selected?.id === a.id ? null : a)}
              style={{
                background: a.status === "Verwerkt" ? "rgba(255,255,255,0.02)" : ADM.navy,
                border: `1px solid ${selected?.id === a.id ? ADM.teal : ADM.border}`,
                borderRadius: 12, padding: "18px 22px", cursor: "pointer",
                opacity: a.status === "Verwerkt" ? 0.65 : 1,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                <div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginBottom: 8 }}>
                    <span style={{ fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20, ...interestBadgeStyle(a.interesse) }}><span aria-hidden="true" style={{ display: "inline-block", width: 7, height: 7, borderRadius: "50%", background: getInterestConfig(a.interesse).color, marginRight: 6, verticalAlign: "1px" }} />{a.interesse}</span>
                    <span style={{ fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 20, background: statusBg(a.status), color: statusColor(a.status) }}>{a.status}</span>
                  </div>
                  <div style={{ fontWeight: 600, color: ADM.white, fontSize: 15 }}>{a.naam}</div>
                  <div style={{ fontSize: 12, color: ADM.muted, marginTop: 2 }}>{a.org} · {a.datum}</div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 10, marginTop: 12 }}>
                    {[["Interesse", a.interesse], ["Bron", a.bron], ["Pagina", a.pagina], ["Vervolgstap", a.gewensteStap], ...(a.werkproces ? [["Werkproces", a.werkproces]] : [])].map(([label, value]) => (
                      <div key={label}>
                        <div style={{ fontSize: 10, color: ADM.muted, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 3 }}>{label}</div>
                        <div style={{ fontSize: 12, color: ADM.white }}>{value || "-"}</div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>
                {a.bericht}
              </div>
            </div>
          ))}
          {filteredAanvragen.length === 0 && (
            <div style={{ color: ADM.muted, fontSize: 14, padding: 20, textAlign: "center" }}>
              Nog geen contactaanvragen ontvangen.
            </div>
          )}
        </div>
      </div>

      {selected && (
        <div style={{ background: ADM.navy, border: `1px solid ${ADM.border}`, borderRadius: 12, padding: "24px", height: "fit-content" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div style={{ fontWeight: 700, color: ADM.white, fontSize: 16 }}>Detail</div>
            <span onClick={() => setSelected(null)} style={{ cursor: "pointer", color: ADM.muted, fontSize: 20 }}>×</span>
          </div>

          {/* Status badge */}
          <div style={{ marginBottom: 20 }}>
            <span style={{ fontSize: 11, fontWeight: 600, padding: "4px 12px", borderRadius: 20,
              background: statusBg(selected.status), color: statusColor(selected.status) }}>
              {selected.status}
            </span>
          </div>

          {[["Interesse", selected.interesse], ["Bron", selected.bron], ["Pagina", selected.pagina], ["Vervolgstap", selected.gewensteStap], ["Naam", selected.naam], ["Organisatie", selected.org], ["E-mail", selected.email], ["Telefoon", selected.tel || "-"]].map(([l, v]) => (
            <div key={l} style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 10, color: ADM.muted, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 4 }}>{l}</div>
              <div style={{ fontSize: 14, color: ADM.white }}>{v}</div>
            </div>
          ))}
          {selected.werkproces && (
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 10, color: ADM.muted, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 4 }}>Welk werkproces verandert</div>
              <div style={{ fontSize: 14, color: ADM.white }}>{selected.werkproces}</div>
            </div>
          )}
          {selected.interesse === AI_INTERESSE && (
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 10, color: ADM.muted, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 6 }}>Passende aanvraag?</div>
              <div style={{ fontSize: 12, color: ADM.muted, lineHeight: 1.6, marginBottom: 8 }}>Noemt een concreet veranderend werkproces en zoekt hulp bij taakverdeling, besluitvorming of samenwerking.</div>
              <div style={{ display: "flex", gap: 8 }}>
                {[[true, "Ja"], [false, "Nee"]].map(([waarde, label]) => (
                  <button key={label} type="button" disabled={updating === selected.id}
                    onClick={e => { e.stopPropagation(); zetPassend(selected.id, waarde); }}
                    style={{ flex: 1, borderRadius: 8, padding: "9px", fontWeight: 700, fontSize: 13, cursor: "pointer",
                      border: `1px solid ${selected.passend === waarde ? ADM.teal : ADM.border}`,
                      background: selected.passend === waarde ? "rgba(0,168,150,0.18)" : "rgba(255,255,255,0.03)",
                      color: selected.passend === waarde ? ADM.teal : ADM.white }}>
                    {label}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 10, color: ADM.muted, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 6 }}>Bericht</div>
            <div style={{ fontSize: 13, color: ADM.text, lineHeight: 1.7, background: "rgba(255,255,255,0.04)", padding: "12px 14px", borderRadius: 8 }}>
              {selected.bericht}
            </div>
          </div>

          {/* Acties */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <a href={`mailto:${selected.email}`}
              style={{ display: "block", width: "100%", background: ADM.teal, color: ADM.navyDeep,
                border: "none", borderRadius: 8, padding: "11px", fontWeight: 700, fontSize: 14,
                cursor: "pointer", textAlign: "center", textDecoration: "none", boxSizing: "border-box" }}>
              Reageer via e-mail
            </a>

            {selected.status !== "In behandeling" && selected.status !== "Verwerkt" && (
              <button
                onClick={e => { e.stopPropagation(); updateStatus(selected.id, "In behandeling"); }}
                disabled={updating === selected.id}
                style={{ width: "100%", background: "rgba(243,156,18,0.15)", color: ADM.orange,
                  border: `1px solid rgba(243,156,18,0.3)`, borderRadius: 8, padding: "11px",
                  fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
                <Icoon naam="lijst" style={{marginRight:6}} />Markeer als in behandeling
              </button>
            )}

            {selected.status !== "Verwerkt" && (
              <button
                onClick={e => { e.stopPropagation(); updateStatus(selected.id, "Verwerkt"); }}
                disabled={updating === selected.id}
                style={{ width: "100%", background: "rgba(46,204,113,0.15)", color: ADM.green,
                  border: `1px solid rgba(46,204,113,0.3)`, borderRadius: 8, padding: "11px",
                  fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
                {updating === selected.id ? "Opslaan..." : "✓ Markeer als verwerkt"}
              </button>
            )}

            {selected.status === "Verwerkt" && (
              <button
                onClick={e => { e.stopPropagation(); updateStatus(selected.id, "Nieuw"); }}
                disabled={updating === selected.id}
                style={{ width: "100%", background: "rgba(255,255,255,0.04)", color: ADM.muted,
                  border: `1px solid ${ADM.border}`, borderRadius: 8, padding: "11px",
                  fontWeight: 600, fontSize: 13, cursor: "pointer" }}>
                ↩ Zet terug naar nieuw
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function PageKlanten() {
  const isMobile = useIsMobile();
  const [loading, setLoading] = useState(true);
  const [klanten, setKlanten] = useState([]);
  const [vragenlijsten, setVragenlijsten] = useState([]);
  const [metingen, setMetingen] = useState([]);
  const [antwoorden, setAntwoorden] = useState([]);
  const [contactaanvragen, setContactaanvragen] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [showTrajectForm, setShowTrajectForm] = useState(false);
  const [showMetingForm, setShowMetingForm] = useState(false);
  const [opslaan, setOpslaan] = useState(false);
  const [opslaanTraject, setOpslaanTraject] = useState(false);
  const [opslaanMeting, setOpslaanMeting] = useState(false);
  const [verwijderenKlant, setVerwijderenKlant] = useState(false);
  const [verwijderenSamengesteld, setVerwijderenSamengesteld] = useState(false);
  const [bewerkModus, setBewerkModus] = useState(false);
  const [bewerkData, setBewerkData] = useState({});
  const [opslaan_bewerk, setOpslaanBewerk] = useState(false);
  const [selectedKlant, setSelectedKlant] = useState(null);
  const [selectedTrajectId, setSelectedTrajectId] = useState(null);
  const [selectedMetingId, setSelectedMetingId] = useState(null);
  const [gekopieerd, setGekopieerd] = useState(null);
  const [portalItem, setPortalItem] = useState({ titel: "", url: "", categorie: "Rapport", datum: "", doelgroep: "" });
  const [portalBewerkIndex, setPortalBewerkIndex] = useState(null);
  const [zoekterm, setZoekterm] = useState("");
  const [statusFilter, setStatusFilter] = useState("Alle statussen");
  const [sectorFilter, setSectorFilter] = useState("Alle sectoren");
  const [activeKlantTab, setActiveKlantTab] = useState("Overzicht");
  const [actieMenuOpen, setActieMenuOpen] = useState(false);

  useEffect(() => {
    setPortalBewerkIndex(null);
    setPortalItem({ titel: "", url: "", categorie: "Rapport", datum: "", doelgroep: "" });
    setActiveKlantTab("Overzicht");
    setActieMenuOpen(false);
  }, [selectedKlant?.id]);
  const [portalOpslaan, setPortalOpslaan] = useState(false);
  const [portalLinkBezig, setPortalLinkBezig] = useState(false);
  const [nieuw, setNieuw] = useState({ naam:"", sector:"", contact:"", email:"", status:"Actief" });
  const [nieuwTraject, setNieuwTraject] = useState({ naam:"", status:"Actief", scanType:"medewerkers" });
  const [nieuweMeting, setNieuweMeting] = useState({
    trajectId:"",
    trajectNaam:"",
    type:"T1 Meting",
    datum:"",
    respondenten:"",
    scores:{}
  });

  const pijlerNamenMeting = ["Veiligheid en leiderschap","Beleving van verandering","Energie en motivatie","Verbeteren en leren","Gedrag (centraal)"];

  const parseDateFlexible = (val) => {
    if (!val) return null;
    if (typeof val === "string") {
      const d1 = new Date(val);
      if (!Number.isNaN(d1.getTime())) return d1;
      const m = val.match(/^(\d{1,2})-(\d{1,2})-(\d{4})$/) || val.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
      if (m) {
        const d2 = new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]));
        if (!Number.isNaN(d2.getTime())) return d2;
      }
    }
    if (val?.seconds) return new Date(val.seconds * 1000);
    return null;
  };

  const fmtDate = (val) => {
    const d = parseDateFlexible(val);
    return d ? d.toLocaleDateString("nl-NL") : (typeof val === "string" ? val : "—");
  };

  const laadData = async () => {
    setLoading(true);

    const veiligeGetDocs = async (collectieNaam) => {
      try {
        return await getDocs(collection(db, collectieNaam));
      } catch (err) {
        console.error(`Firestore laden mislukt: ${collectieNaam}`, err);
        return { docs: [] };
      }
    };

    try {
      const [klantenSnap, vragenlijstenSnap, metingenSnap, antwoordenSnap, contactSnap] = await Promise.all([
        veiligeGetDocs("klanten"),
        veiligeGetDocs("vragenlijsten"),
        veiligeGetDocs("metingen"),
        veiligeGetDocs("antwoorden"),
        veiligeGetDocs("contactaanvragen"),
      ]);

      console.log("Firestore aantallen PageKlanten", {
        klanten: klantenSnap.docs.length,
        vragenlijsten: vragenlijstenSnap.docs.length,
        metingen: metingenSnap.docs.length,
        antwoorden: antwoordenSnap.docs.length,
        contactaanvragen: contactSnap.docs.length,
      });

      const klantenDb = klantenSnap.docs
        .map(d => ({ id: d.id, ...d.data() }))
        .filter(k => !k.verwijderd && k.status !== "Verwijderd");
      const vragenlijstenDb = vragenlijstenSnap.docs
        .map(d => ({ id: d.id, ...d.data() }))
        .filter(v => !v.verwijderd && v.status !== "Verwijderd");
      const metingenDb  = metingenSnap.docs.map(d => ({ id: d.id, ...d.data() }))
        .filter(m => !m.verwijderd && m.status !== "Verwijderd");
      const antwoordenDb = antwoordenSnap.docs.map(d => ({ id: d.id, ...d.data() }))
        .filter(a => !a.verwijderd);
      const contactDb = contactSnap.docs.map(d => ({ id: d.id, ...d.data() }))
        .filter(c => !c.verwijderd);

      const klantNamen = Array.from(new Set([
        ...klantenDb.map(k => k.naam).filter(Boolean),
        ...vragenlijstenDb.map(v => v.klant).filter(Boolean),
        ...metingenDb.map(m => m.klant).filter(Boolean),
        ...contactDb.map(c => c.organisatie || c.bedrijf || c.klant).filter(Boolean),
      ]));

      const opgebouwd = klantNamen.map((naam, idx) => {
        const basis = klantenDb.find(k => k.naam === naam) || {};
        const klantTrajecten = vragenlijstenDb.filter(v => v.klant === naam);
        const klantMetingen = metingenDb.filter(m => m.klant === naam);
        const klantContact = contactDb.filter(c => (c.organisatie || c.bedrijf || c.klant) === naam);
        const antwoordenCount = antwoordenDb.filter(a => klantTrajecten.some(v => v.id === a.vragenlijstId)).length;

        const gemTrajectScoreBron = antwoordenDb
          .filter(a => klantTrajecten.some(v => v.id === a.vragenlijstId))
          .map(a => {
            const vals = Object.values(a.antwoorden || {}).map(v => parseFloat(v)).filter(v => !Number.isNaN(v));
            return vals.length ? vals.reduce((s,v) => s + v, 0) / vals.length : null;
          })
          .filter(v => v !== null);

        const score = gemTrajectScoreBron.length
          ? (gemTrajectScoreBron.reduce((s,v) => s + v, 0) / gemTrajectScoreBron.length)
          : null;

        return {
          id: basis.id || `klant-${idx}`,
          naam,
          sector: basis.sector || "",
          contact: basis.contact || "",
          email: basis.email || "",
          portalToken: basis.portalToken || "",
          portalWelkom: basis.portalWelkom || "",
          portalMaterialen: Array.isArray(basis.portalMaterialen) ? basis.portalMaterialen : [],
          status: basis.status || (klantTrajecten.length ? "Actief" : "In gesprek"),
          score,
          fase: klantTrajecten.length ? `${klantTrajecten.length} traject(en)` : "Intake",
          startdatum: basis.startdatum || (klantTrajecten[0]?.aangemaakt || "—"),
          team: antwoordenCount,
          trajecten: klantTrajecten,
          metingen: klantMetingen,
          contactmomenten: klantContact,
        };
      }).sort((a,b) => a.naam.localeCompare(b.naam, "nl"));

      setKlanten(opgebouwd);
      setVragenlijsten(vragenlijstenDb);
      setMetingen(metingenDb);
      setAntwoorden(antwoordenDb);
      setContactaanvragen(contactDb);

      setSelectedKlant(prev => {
        if (!opgebouwd.length) return null;
        if (!prev) return opgebouwd[0];
        return opgebouwd.find(k => k.naam === prev.naam) || opgebouwd[0];
      });
    } catch (err) {
      console.error("Laden klanten mislukt:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { laadData(); }, []);

  const voegToe = async () => {
    if (!nieuw.naam || !nieuw.contact) return;
    setOpslaan(true);
    try {
      await addDoc(collection(db, "klanten"), {
        ...nieuw,
        startdatum: new Date().toLocaleDateString("nl-NL",{day:"numeric",month:"short",year:"numeric"}),
      });
      setNieuw({ naam:"", sector:"", contact:"", email:"", status:"Actief" });
      setShowForm(false);
      await laadData();
    } catch (err) {
      console.error("Opslaan klant mislukt:", err);
    } finally {
      setOpslaan(false);
    }
  };

  const verwijderKlantNaarPrullenbak = async () => {
    if (!selectedKlant || String(selectedKlant.id).startsWith("klant-")) return;
    setVerwijderenKlant(true);
    try {
      await addDoc(collection(db, "prullenbak"), {
        original_id: selectedKlant.id,
        bron_collectie: "klanten",
        naam: selectedKlant.naam || "",
        klant: selectedKlant.naam || "",
        type: "klant",
        status: selectedKlant.status || "",
        sector: selectedKlant.sector || "",
        contact: selectedKlant.contact || "",
        email: selectedKlant.email || "",
        verwijderd_op: serverTimestamp(),
        verwijderd_op_ms: Date.now(),
      });

      await updateDoc(doc(db, "klanten", selectedKlant.id), {
        status: "Verwijderd",
        verwijderd: true,
      });

      setSelectedKlant(null);
      await laadData();
    } catch (err) {
      console.error("Verwijderen klant mislukt:", err);
    } finally {
      setVerwijderenKlant(false);
    }
  };

  // Verwijder samengestelde klant: alle vragenlijsten, metingen en antwoorden met deze naam
  const verwijderSamengesteldeKlant = async () => {
    if (!selectedKlant) return;
    setVerwijderenSamengesteld(true);
    const naam = selectedKlant.naam;
    const nu   = Date.now();
    try {
      let aantalVerwijderd = 0;

      // Vragenlijsten
      const vlSnap = await getDocs(collection(db, "vragenlijsten"));
      const teVerwijderenVl = vlSnap.docs.filter(d => {
        const data = d.data();
        return data.klant === naam && !data.verwijderd && data.status !== "Verwijderd";
      });
      console.log(`[Verwijder] Vragenlijsten gevonden: ${teVerwijderenVl.length}`);
      for (const d of teVerwijderenVl) {
        await addDoc(collection(db, "prullenbak"), {
          original_id: d.id, bron_collectie: "vragenlijsten",
          naam: d.data().naam || "", klant: naam,
          type: d.data().type || "basisscan", status: d.data().status || "",
          aangemaakt: d.data().aangemaakt || "",
          verwijderd_op: serverTimestamp(), verwijderd_op_ms: nu,
        });
        await updateDoc(doc(db, "vragenlijsten", d.id), { verwijderd: true, status: "Verwijderd" });
        aantalVerwijderd++;
      }

      // Metingen (ook al verwijderd gemarkeerde — voor de zekerheid)
      const metSnap = await getDocs(collection(db, "metingen"));
      const teVerwijderenMet = metSnap.docs.filter(d => d.data().klant === naam);
      console.log(`[Verwijder] Metingen gevonden: ${teVerwijderenMet.length}`);
      for (const d of teVerwijderenMet) {
        if (!d.data().verwijderd) {
          await addDoc(collection(db, "prullenbak"), {
            original_id: d.id, bron_collectie: "metingen",
            naam: `${naam} — ${d.data().type || "Meting"}`, klant: naam,
            type: "meting", datum: d.data().datum || "",
            scores: d.data().scores || {},
            verwijderd_op: serverTimestamp(), verwijderd_op_ms: nu,
          });
        }
        await updateDoc(doc(db, "metingen", d.id), { verwijderd: true, status: "Verwijderd" });
        aantalVerwijderd++;
      }

      // Antwoorden
      const antSnap = await getDocs(collection(db, "antwoorden"));
      const vlIds   = new Set(teVerwijderenVl.map(d => d.id));
      // Zoek ook op alle vragenlijst-ids, ook al verwijderde
      const alleVlIds = new Set(vlSnap.docs.filter(d => d.data().klant === naam).map(d => d.id));
      const teVerwijderenAnt = antSnap.docs.filter(d => {
        const data = d.data();
        return data.klant === naam || alleVlIds.has(data.vragenlijstId);
      });
      console.log(`[Verwijder] Antwoorden gevonden: ${teVerwijderenAnt.length}`);
      for (const d of teVerwijderenAnt) {
        await updateDoc(doc(db, "antwoorden", d.id), { verwijderd: true });
        aantalVerwijderd++;
      }

      // Contactaanvragen
      const contactSnap = await getDocs(collection(db, "contactaanvragen"));
      const teVerwijderenContact = contactSnap.docs.filter(d => {
        const data = d.data();
        return (data.organisatie === naam || data.bedrijf === naam || data.klant === naam) && !data.verwijderd;
      });
      console.log(`[Verwijder] Contactaanvragen gevonden: ${teVerwijderenContact.length}`);
      for (const d of teVerwijderenContact) {
        await addDoc(collection(db, "prullenbak"), {
          original_id: d.id, bron_collectie: "contactaanvragen",
          naam: d.data().naam || naam, klant: naam,
          type: "contact",
          verwijderd_op: serverTimestamp(), verwijderd_op_ms: nu,
        });
        await updateDoc(doc(db, "contactaanvragen", d.id), { verwijderd: true });
        aantalVerwijderd++;
      }

      console.log(`[Verwijder] Totaal verwijderd: ${aantalVerwijderd} records voor klant "${naam}"`);
      setSelectedKlant(null);
      await laadData();
    } catch (err) {
      console.error("Verwijderen samengestelde klant mislukt:", err);
    } finally {
      setVerwijderenSamengesteld(false);
    }
  };

  const startBewerken = () => {
    setBewerkData({
      naam:    selectedKlant.naam    || "",
      sector:  selectedKlant.sector  || "",
      contact: selectedKlant.contact || "",
      email:   selectedKlant.email   || "",
      status:  selectedKlant.status  || "Actief",
    });
    setBewerkModus(true);
  };

  const slaWijzigingenOp = async () => {
    if (!selectedKlant || !isEchteKlantRecord) return;
    setOpslaanBewerk(true);
    try {
      await updateDoc(doc(db, "klanten", selectedKlant.id), {
        naam:    bewerkData.naam    || selectedKlant.naam,
        sector:  bewerkData.sector  || "",
        contact: bewerkData.contact || "",
        email:   bewerkData.email   || "",
        status:  bewerkData.status  || "Actief",
      });
      setBewerkModus(false);
      await laadData();
    } catch (err) {
      console.error("Opslaan wijzigingen mislukt:", err);
    } finally {
      setOpslaanBewerk(false);
    }
  };

  const startNieuwTraject = async () => {
    if (!selectedKlant || !nieuwTraject.naam) return;
    setOpslaanTraject(true);
    try {
      const mwTemplate  = getScanTemplate("medewerkers");
      const mgTemplate  = getScanTemplate("management");
      const aangemaakt  = new Date().toLocaleDateString("nl-NL",{day:"numeric",month:"short",year:"numeric"});
      const status      = nieuwTraject.status || "Actief";

      // Eerst managementscan aanmaken zodat we het id hebben
      const mgRef = await addDoc(collection(db, "vragenlijsten"), {
        naam:             nieuwTraject.naam,
        klant:            selectedKlant.naam,
        aangemaakt,
        status,
        type:             mgTemplate.type,
        doelgroep:        mgTemplate.doelgroep,
        introductietekst: mgTemplate.introductietekst,
        stellingen:       mgTemplate.stellingen,
        trajectRol:       "management",
      });

      // Dan medewerkerscan aanmaken met koppeling naar management-id
      const mwRef = await addDoc(collection(db, "vragenlijsten"), {
        naam:             nieuwTraject.naam,
        klant:            selectedKlant.naam,
        aangemaakt,
        status,
        type:             mwTemplate.type,
        doelgroep:        mwTemplate.doelgroep,
        introductietekst: mwTemplate.introductietekst,
        stellingen:       mwTemplate.stellingen,
        trajectRol:       "medewerkers",
        managementScanId: mgRef.id,
      });

      // Management-scan bijwerken met koppeling naar medewerkers-id
      await updateDoc(doc(db, "vragenlijsten", mgRef.id), {
        medewerkersScanId: mwRef.id,
      });

      setNieuwTraject({ naam:"", status:"Actief", scanType:"medewerkers" });
      setShowTrajectForm(false);
      await laadData();
    } catch (err) {
      console.error("Opslaan traject mislukt:", err);
    } finally {
      setOpslaanTraject(false);
    }
  };

  const kiesMetingTraject = (trajectId) => {
    const traject = (selectedKlant?.trajecten || []).find(t => t.id === trajectId);
    setNieuweMeting(prev => ({
      ...prev,
      trajectId,
      trajectNaam: traject?.naam || "",
    }));
  };

  const maakPortalToken = () => {
    const bytes = new Uint8Array(24);
    window.crypto.getRandomValues(bytes);
    return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  };

  const getPortalLink = (klant = selectedKlant) => klant?.portalToken ? `${window.location.origin}/klantenportaal/${klant.portalToken}` : "";

  const activeerOfKopieerPortalLink = async () => {
    if (!selectedKlant || !isEchteKlantRecord) return;
    setPortalLinkBezig(true);
    try {
      let token = selectedKlant.portalToken;
      if (!token) {
        token = maakPortalToken();
        await updateDoc(doc(db, "klanten", selectedKlant.id), {
          portalToken: token,
          portalTokenAangemaakt: serverTimestamp(),
        });
        await laadData();
      }
      const link = `${window.location.origin}/klantenportaal/${token}`;
      await navigator.clipboard.writeText(link);
      setGekopieerd("portal_link");
      setTimeout(() => setGekopieerd(null), 2000);
    } catch (err) {
      console.error("Klantportaal-link maken/kopiëren mislukt:", err);
    } finally {
      setPortalLinkBezig(false);
    }
  };

  const slaPortalItemOp = async () => {
    if (!selectedKlant || !isEchteKlantRecord) return;
    const titel = portalItem.titel.trim();
    if (!titel) return;
    setPortalOpslaan(true);
    try {
      const url = portalItem.url.trim();
      const bestaand = selectedKlant.portalMaterialen || [];
      const nieuwItem = {
        titel,
        type: url ? "document" : "notitie",
        url,
        categorie: url ? portalItem.categorie : "",
        datum: portalItem.datum || "",
        doelgroep: portalItem.doelgroep || "",
      };
      const nieuweLijst = portalBewerkIndex !== null
        ? bestaand.map((it, i) => (i === portalBewerkIndex ? { ...it, ...nieuwItem, bijgewerkt: new Date().toISOString() } : it))
        : [...bestaand, { ...nieuwItem, aangemaakt: new Date().toISOString() }];
      await updateDoc(doc(db, "klanten", selectedKlant.id), {
        portalWelkom: bewerkData.portalWelkom || selectedKlant.portalWelkom || "",
        portalMaterialen: nieuweLijst,
        portalBijgewerkt: serverTimestamp(),
      });
      setPortalBewerkIndex(null);
      setPortalItem({ titel: "", url: "", categorie: "Rapport", datum: "", doelgroep: "" });
      await laadData();
    } catch (err) {
      console.error("Klantportaal bijwerken mislukt:", err);
    } finally {
      setPortalOpslaan(false);
    }
  };

  const zetTrajectStatus = async (groep, nieuweStatus) => {
    const lijstenInGroep = [groep.mwT, groep.mgT].filter(Boolean);
    if (lijstenInGroep.length === 0) return;
    if (nieuweStatus === "Afgerond" && !window.confirm(`Traject "${groep.naam}" afronden? De rapportages verschijnen dan automatisch in het klantportaal.`)) return;
    try {
      await Promise.all(lijstenInGroep.map((l) => updateDoc(doc(db, "vragenlijsten", l.id), {
        status: nieuweStatus,
        statusGewijzigd: serverTimestamp(),
      })));

      if (nieuweStatus === "Afgerond") {
        // Rapportages genereren en publiceren naar het klantportaal
        for (const lijst of lijstenInGroep) {
          const resp = antwoorden.filter(a => a.vragenlijstId === lijst.id && !a.verwijderd);
          if (!resp.length) continue;
          const { html, scanLabel } = bouwBasisscanRapportHtml(lijst, resp);
          await setDoc(doc(db, "portalRapporten", lijst.id), {
            klantNaam: selectedKlant?.naam || lijst.klant || "",
            trajectId: lijst.id,
            trajectNaam: lijst.naam || "",
            rol: lijst.trajectRol || "",
            titel: `${scanLabel || "Rapportage"} — ${lijst.naam || ""}`,
            html,
            aangemaaktIso: new Date().toISOString(),
            aangemaakt: serverTimestamp(),
          });
        }
      } else {
        // Heropend: rapportages weer uit het portaal halen
        for (const lijst of lijstenInGroep) {
          await deleteDoc(doc(db, "portalRapporten", lijst.id)).catch(() => {});
        }
      }

      await laadData();
    } catch (err) {
      console.error("Trajectstatus wijzigen mislukt:", err);
    }
  };

  const verwijderPortalItem = async (index) => {
    if (!selectedKlant || !isEchteKlantRecord) return;
    const bestaand = selectedKlant.portalMaterialen || [];
    const item = bestaand[index];
    if (!item) return;
    if (!window.confirm(`"${item.titel}" verwijderen uit het klantportaal?`)) return;
    try {
      await updateDoc(doc(db, "klanten", selectedKlant.id), {
        portalMaterialen: bestaand.filter((_, i) => i !== index),
        portalBijgewerkt: serverTimestamp(),
      });
      await laadData();
    } catch (err) {
      console.error("Portaal-item verwijderen mislukt:", err);
    }
  };

  const voegMetingToe = async () => {
    if (!selectedKlant || !nieuweMeting.datum) return;
    setOpslaanMeting(true);
    try {
      await addDoc(collection(db, "metingen"), {
        klant: selectedKlant.naam,
        trajectId: nieuweMeting.trajectId || null,
        trajectNaam: nieuweMeting.trajectNaam || null,
        type: nieuweMeting.type || "T1 Meting",
        datum: nieuweMeting.datum,
        respondenten: parseInt(nieuweMeting.respondenten) || 0,
        scores: Object.fromEntries(
          pijlerNamenMeting.map(p => [p, nieuweMeting.scores[p] === undefined || nieuweMeting.scores[p] === "" ? null : parseFloat(nieuweMeting.scores[p])])
        ),
        status: "Compleet",
        aangemaakt_op: serverTimestamp(),
      });
      setNieuweMeting({ trajectId:"", trajectNaam:"", type:"T1 Meting", datum:"", respondenten:"", scores:{} });
      setShowMetingForm(false);
      await laadData();
    } catch (err) {
      console.error("Opslaan meting mislukt:", err);
    } finally {
      setOpslaanMeting(false);
    }
  };

  const downloadBasisRapport = (traj, resp) => {
    const { html } = bouwBasisscanRapportHtml(traj, resp);
    openRapportAlsPdf(html);
  };

  const openRapportageVoorTraject = (traj) => {
    const resp = antwoorden.filter(a => a.vragenlijstId === traj.id);
    if (!resp.length) return;
    if (isVeiligheidLeiderschapVerdieping(traj)) return genereerRapportVeiligheidLeiderschap(traj, resp);
    if (isVerbeterenLerenVerdieping(traj)) return genereerRapportVerbeterenLeren(traj, resp);
    if (isEnergieMotivatieVerdieping(traj)) return genereerRapportEnergieMotivatie(traj, resp);
    if (isBelevingVeranderingVerdieping(traj)) return genereerRapportBelevingVerandering(traj, resp);
    if (isGecombineerdeVerdieping(traj)) return genereerRapportGecombineerdeVerdieping(traj, resp);
    return downloadBasisRapport(traj, resp);
  };

  const openTraject = (trajId) => {
    setActiveKlantTab("Trajecten");
    setSelectedTrajectId(trajId);
    setSelectedMetingId(null);
  };

  const openMeting = (metingId) => {
    setActiveKlantTab("Metingen");
    setSelectedMetingId(metingId);
    setSelectedTrajectId(null);
  };

  const statusColor = s => s==="Actief" ? ADM.green : s==="In gesprek" ? ADM.orange : ADM.muted;
  const scoreColor = s => s >= 4 ? ADM.green : s >= 3 ? ADM.orange : ADM.red;
  const formatScore = (value) => (typeof value === "number" && !Number.isNaN(value) ? value.toFixed(1) : "—");
  const geselecteerdeTrajecten = selectedKlant?.trajecten || [];
  const geselecteerdeMetingen = selectedKlant?.metingen || [];
  const geselecteerdTraject = geselecteerdeTrajecten.find(t => t.id === selectedTrajectId) || null;
  const geselecteerdeMeting = geselecteerdeMetingen.find(m => m.id === selectedMetingId) || null;
  const rapportagesCount = geselecteerdeTrajecten.filter(v => antwoorden.some(a => a.vragenlijstId === v.id)).length;
  const isEchteKlantRecord = selectedKlant && !String(selectedKlant.id).startsWith("klant-");
  const klantTabs = ["Overzicht", "Trajecten", "Metingen", "Rapportages", "Klantportaal", "Tijdlijn"];
  const statusOpties = [...new Set(klanten.map(k => k.status).filter(Boolean))].sort((a,b) => a.localeCompare(b, "nl"));
  const sectorOpties = [...new Set(klanten.map(k => k.sector).filter(Boolean))].sort((a,b) => a.localeCompare(b, "nl"));
  const genormaliseerdeZoekterm = zoekterm.trim().toLocaleLowerCase("nl");
  const gefilterdeKlanten = klanten.filter(k => {
    const matchZoekterm = !genormaliseerdeZoekterm || [k.naam, k.sector, k.contact, k.email]
      .some(waarde => String(waarde || "").toLocaleLowerCase("nl").includes(genormaliseerdeZoekterm));
    return matchZoekterm
      && (statusFilter === "Alle statussen" || k.status === statusFilter)
      && (sectorFilter === "Alle sectoren" || k.sector === sectorFilter);
  });
  const beschikbareRapportages = geselecteerdeTrajecten.filter(v => antwoorden.some(a => a.vragenlijstId === v.id));
  const selecteerKlant = (klant) => {
    setSelectedKlant(klant);
    setSelectedTrajectId(null);
    setSelectedMetingId(null);
    setBewerkModus(false);
  };
  const activeerTabMetToets = (event, index) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const volgendeIndex = event.key === "Home" ? 0
      : event.key === "End" ? klantTabs.length - 1
      : (index + (event.key === "ArrowRight" ? 1 : -1) + klantTabs.length) % klantTabs.length;
    setActiveKlantTab(klantTabs[volgendeIndex]);
    event.currentTarget.parentElement?.querySelectorAll('[role="tab"]')[volgendeIndex]?.focus();
  };
  const metingGem = (scores) => {
    const vals = Object.values(scores || {}).filter(v => v !== null && v !== undefined && v !== "");
    return vals.length ? (vals.reduce((a,b)=>a+parseFloat(b),0)/vals.length).toFixed(1) : "—";
  };

  const tijdlijnItems = (klant) => {
    if (!klant) return [];
    const trajectItems = (klant.trajecten || []).map(t => ({
      id: `traject_${t.id}`,
      linkedId: t.id,
      linkedType: "traject",
      datum: fmtDate(t.aangemaakt),
      sortDate: parseDateFlexible(t.aangemaakt),
      type: "traject",
      icon: "TR",
      titel: t.naam,
      subtitel: `Traject gestart · status ${t.status || "Actief"}`,
    }));
    const scanItems = (klant.trajecten || []).flatMap(t => {
      const count = antwoorden.filter(a => a.vragenlijstId === t.id).length;
      return count > 0 ? [{
        id: `scan_${t.id}`,
        linkedId: t.id,
        linkedType: "rapportage",
        datum: fmtDate(t.aangemaakt),
        sortDate: parseDateFlexible(t.aangemaakt),
        type: "scan",
        icon: "SC",
        titel: t.naam,
        subtitel: `${count} ingevulde scan(s) ontvangen`,
      }] : [];
    });
    const metingItems = (klant.metingen || []).map(m => ({
      id: `meting_${m.id}`,
      linkedId: m.id,
      linkedType: "meting",
      datum: fmtDate(m.datum || m.aangemaakt_op),
      sortDate: parseDateFlexible(m.datum) || parseDateFlexible(m.aangemaakt_op),
      type: "meting",
      icon: "ME",
      titel: m.type || "Meting",
      subtitel: m.trajectNaam ? `Meting toegevoegd · ${m.trajectNaam}` : "Meting toegevoegd",
    }));
    const rapportItems = (klant.trajecten || []).flatMap(t => {
      const count = antwoorden.filter(a => a.vragenlijstId === t.id).length;
      return count > 0 ? [{
        id: `rapport_${t.id}`,
        linkedId: t.id,
        linkedType: "rapportage",
        datum: fmtDate(t.aangemaakt),
        sortDate: parseDateFlexible(t.aangemaakt),
        type: "rapportage",
        icon: "RA",
        titel: t.naam,
        subtitel: "Rapportage beschikbaar",
      }] : [];
    });
    const contactItems = (klant.contactmomenten || []).map(c => ({
      id: `contact_${c.id}`,
      linkedId: c.id,
      linkedType: "contact",
      datum: fmtDate(c.datum || c.createdAt),
      sortDate: parseDateFlexible(c.datum) || parseDateFlexible(c.createdAt),
      type: "contact",
      icon: "CO",
      titel: c.organisatie || klant.naam,
      subtitel: "Contactaanvraag ontvangen",
    }));

    return [...contactItems, ...trajectItems, ...scanItems, ...metingItems, ...rapportItems]
      .sort((a,b) => (b.sortDate?.getTime() || 0) - (a.sortDate?.getTime() || 0));
  };


  if (loading) return <div style={{color:ADM.muted,padding:20}}>Laden...</div>;

  return (
    <div className="admin-klanten">
      <div className="admin-klanten__toolbar">
        <div>
          <h2 className="admin-klanten__title">Klantenbeheer</h2>
          <p className="admin-klanten__subtitle">{klanten.length} {klanten.length === 1 ? "klant" : "klanten"} in totaal</p>
        </div>
        <button className="admin-klanten__button admin-klanten__button--primary" type="button" onClick={()=>setShowForm(!showForm)} aria-expanded={showForm}>
          <span aria-hidden="true">＋</span> Klant toevoegen
        </button>
      </div>

      {showForm && (
        <div style={{background:ADM.navy,border:`1px solid ${ADM.teal}`,borderRadius:12,padding:"22px",marginBottom:20}}>
          <div style={{fontWeight:600,color:ADM.white,marginBottom:16}}>Nieuwe klant toevoegen</div>
          <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"1fr 1fr",gap:12,marginBottom:16}}>
            {[["naam","Naam organisatie"],["sector","Sector"],["contact","Contactpersoon"],["email","E-mail"],["status","Status"]].map(([k,l])=>(
              <div key={k}>
                <div style={{fontSize:11,color:ADM.muted,textTransform:"uppercase",letterSpacing:"1px",marginBottom:5}}>{l}</div>
                <input aria-label={l} value={nieuw[k]} onChange={e=>setNieuw(n=>({...n,[k]:e.target.value}))}
                  style={{width:"100%",background:"rgba(255,255,255,0.05)",border:`1px solid ${ADM.border}`,borderRadius:8,padding:"9px 12px",color:ADM.white,fontSize:13,outline:"none",boxSizing:"border-box"}}/>
              </div>
            ))}
          </div>
          <div style={{display:"flex",gap:10}}>
            <button onClick={voegToe} disabled={opslaan}
              style={{background:ADM.teal,color:ADM.navyDeep,border:"none",borderRadius:8,padding:"9px 20px",fontWeight:700,fontSize:13,cursor:opslaan?"wait":"pointer"}}>
              {opslaan ? "Opslaan..." : "Opslaan"}
            </button>
            <button onClick={()=>setShowForm(false)}
              style={{background:"none",color:ADM.muted,border:`1px solid ${ADM.border}`,borderRadius:8,padding:"9px 20px",fontSize:13,cursor:"pointer"}}>
              Annuleer
            </button>
          </div>
        </div>
      )}

      <div className="admin-klanten__layout">
        <aside className="admin-klanten__master" aria-label="Klantenlijst">
          <div className="admin-klanten__master-head">
            <label className="admin-klanten__search-wrap">
              <span className="admin-klanten__search-mark" aria-hidden="true">⌕</span>
              <span className="kb-visueel-verborgen">Zoek klanten</span>
              <input className="admin-klanten__field admin-klanten__field--search" type="search" value={zoekterm} onChange={e=>setZoekterm(e.target.value)} placeholder="Zoek op naam of contact" />
            </label>
            <div className="admin-klanten__filters">
              <label style={{flex:1}}>
                <span className="kb-visueel-verborgen">Filter op status</span>
                <select className="admin-klanten__field" value={statusFilter} onChange={e=>setStatusFilter(e.target.value)}>
                  <option>Alle statussen</option>
                  {statusOpties.map(status => <option key={status}>{status}</option>)}
                </select>
              </label>
              <label style={{flex:1}}>
                <span className="kb-visueel-verborgen">Filter op sector</span>
                <select className="admin-klanten__field" value={sectorFilter} onChange={e=>setSectorFilter(e.target.value)}>
                  <option>Alle sectoren</option>
                  {sectorOpties.map(sector => <option key={sector}>{sector}</option>)}
                </select>
              </label>
            </div>
          </div>
          <div className="admin-klanten__list" aria-label={`${gefilterdeKlanten.length} klanten gevonden`}>
            {gefilterdeKlanten.map(k => (
              <button key={k.id} type="button" className="admin-klanten__card" aria-current={selectedKlant?.id===k.id ? "true" : undefined} onClick={()=>selecteerKlant(k)}>
                <span className="admin-klanten__card-top">
                  <span>
                    <span className="admin-klanten__card-name">{k.naam}</span>
                    <span className="admin-klanten__card-sector">{k.sector || "Sector onbekend"}</span>
                  </span>
                  <span className="admin-klanten__status" style={{background:`${statusColor(k.status)}22`,color:statusColor(k.status)}}>{k.status}</span>
                </span>
                <span className="admin-klanten__counts">
                  <span className="admin-klanten__count"><i className="admin-klanten__count-mark" aria-hidden="true" />{k.trajecten.length} trajecten</span>
                  <span className="admin-klanten__count"><i className="admin-klanten__count-mark" aria-hidden="true" />{k.metingen.length} metingen</span>
                  <span className="admin-klanten__count"><i className="admin-klanten__count-mark" aria-hidden="true" />{k.team || 0} antwoorden</span>
                </span>
              </button>
            ))}
            {gefilterdeKlanten.length === 0 && (
              <div className="admin-klanten__empty">
                {klanten.length === 0 ? "Nog geen klanten beschikbaar." : "Geen klanten gevonden. Pas je zoekopdracht of filters aan."}
              </div>
            )}
          </div>
        </aside>

        <section className="admin-klanten__detail" aria-label="Klantdetails">
          {!selectedKlant ? (
            <div className="admin-klanten__empty">Selecteer een klant om details te bekijken.</div>
          ) : (
            <>
              {/* ── Klantinfo header ── */}
              {bewerkModus ? (
                <div style={{padding:20,marginBottom:0}}>
                  <div style={{fontSize:11,color:ADM.teal,fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:12}}>
                    Klant bewerken
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"1fr 1fr",gap:10,marginBottom:12}}>
                    {[
                      ["naam",    "Naam organisatie"],
                      ["sector",  "Sector"],
                      ["contact", "Contactpersoon"],
                      ["email",   "E-mailadres"],
                      ["status",  "Status"],
                    ].map(([k, l]) => (
                      <div key={k}>
                        <div style={{fontSize:11,color:ADM.muted,textTransform:"uppercase",letterSpacing:"1px",marginBottom:5}}>{l}</div>
                        <input
                          aria-label={l}
                          value={bewerkData[k] || ""}
                          onChange={e => setBewerkData(d => ({...d, [k]: e.target.value}))}
                          style={{width:"100%",background:"rgba(255,255,255,0.05)",border:`1px solid ${ADM.teal}55`,
                            borderRadius:8,padding:"9px 12px",color:ADM.white,fontSize:13,outline:"none",boxSizing:"border-box"}}
                        />
                      </div>
                    ))}
                  </div>
                  <div style={{display:"flex",gap:10}}>
                    <button onClick={slaWijzigingenOp} disabled={opslaan_bewerk}
                      style={{background:ADM.teal,color:ADM.navyDeep,border:"none",borderRadius:8,
                        padding:"9px 18px",fontWeight:700,fontSize:13,cursor:opslaan_bewerk?"wait":"pointer"}}>
                      {opslaan_bewerk ? "Opslaan..." : "Opslaan"}
                    </button>
                    <button onClick={()=>setBewerkModus(false)}
                      style={{background:"none",color:ADM.muted,border:`1px solid ${ADM.border}`,
                        borderRadius:8,padding:"9px 18px",fontSize:13,cursor:"pointer"}}>
                      Annuleer
                    </button>
                  </div>
                </div>
              ) : (
                <header className="admin-klanten__header">
                  <div>
                    <h3 className="admin-klanten__heading">{selectedKlant.naam}</h3>
                    <div className="admin-klanten__meta">
                      <span>{selectedKlant.sector || "Sector onbekend"}</span>
                      <span>{selectedKlant.contact || "Geen contactpersoon"}</span>
                      {selectedKlant.email && <span>{selectedKlant.email}</span>}
                    </div>
                  </div>
                  <div className="admin-klanten__actions">
                    <span className="admin-klanten__status" style={{background:`${statusColor(selectedKlant?.status || "")}22`,color:statusColor(selectedKlant?.status || "")}}>
                      {selectedKlant.status}
                    </span>
                    <button type="button" className="admin-klanten__button admin-klanten__button--primary" onClick={()=>{setActiveKlantTab("Trajecten");setShowTrajectForm(true);}}>
                      <span aria-hidden="true">＋</span> Nieuw traject
                    </button>
                    <button type="button" className="admin-klanten__button" onClick={()=>{setActiveKlantTab("Metingen");setShowMetingForm(true);}}>
                      <span aria-hidden="true">＋</span> Nieuwe meting
                    </button>
                    {isEchteKlantRecord && (
                      <button type="button" className="admin-klanten__button"
                        onClick={startBewerken}
                      >
                        Bewerken
                      </button>
                    )}
                    {isEchteKlantRecord && (
                      <div style={{position:"relative"}}>
                        <button type="button" className="admin-klanten__button" aria-label="Meer klantacties" aria-haspopup="menu" aria-expanded={actieMenuOpen} onClick={()=>setActieMenuOpen(open=>!open)}>•••</button>
                        {actieMenuOpen && (
                          <div className="admin-klanten__menu" role="menu" onKeyDown={event=>{if(event.key==="Escape"){setActieMenuOpen(false);event.currentTarget.previousElementSibling?.focus();}}}>
                            <button type="button" role="menuitem" className="admin-klanten__button admin-klanten__button--danger" onClick={()=>{setActieMenuOpen(false);verwijderKlantNaarPrullenbak();}} disabled={verwijderenKlant}>
                              {verwijderenKlant ? "Verplaatsen..." : "Klant verwijderen"}
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </header>
              )}

              <div className="admin-klanten__tabs" role="tablist" aria-label="Klantdetails">
                {klantTabs.map((tab, index) => (
                  <button key={tab} id={`klant-tab-${index}`} type="button" role="tab" className="admin-klanten__tab" aria-selected={activeKlantTab === tab} aria-controls="klant-tabpaneel" tabIndex={activeKlantTab === tab ? 0 : -1} onClick={()=>setActiveKlantTab(tab)} onKeyDown={event=>activeerTabMetToets(event,index)}>
                    {tab}
                  </button>
                ))}
              </div>

              <div id="klant-tabpaneel" role="tabpanel" aria-labelledby={`klant-tab-${klantTabs.indexOf(activeKlantTab)}`} className="admin-klanten__panel">

              {isEchteKlantRecord && activeKlantTab === "Klantportaal" && (
                <div style={{background:"rgba(0,168,150,0.08)",border:`1px solid rgba(0,168,150,0.24)`,borderRadius:10,padding:"14px 14px",marginBottom:16}}>
                  <div style={{fontSize:11,color:ADM.teal,fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:8}}>Klantportaal</div>
                  <div style={{fontSize:12,color:ADM.muted,lineHeight:1.6,marginBottom:10}}>
                    Maak en kopieer een persoonlijke portaal-link. De link bevat een lange, willekeurige toegangscode en toont alleen gegevens van deze klant. Beheerders kunnen hetzelfde portaal via deze link controleren.
                  </div>
                  <div style={{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center",marginBottom:10}}>
                    <button onClick={activeerOfKopieerPortalLink} disabled={portalLinkBezig}
                      style={{background:ADM.teal,color:ADM.navyDeep,border:"none",borderRadius:8,padding:"9px 12px",fontWeight:800,fontSize:12,cursor:portalLinkBezig?"wait":"pointer"}}>
                      {portalLinkBezig ? "Bezig..." : gekopieerd==="portal_link" ? "✓ Link gekopieerd" : selectedKlant.portalToken ? "Kopieer portaal-link" : "Maak portaal-link"}
                    </button>
                    {selectedKlant.portalToken && <span style={{fontSize:11,color:ADM.muted,fontFamily:"monospace",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:360}}>{getPortalLink()}</span>}
                  </div>
                  <div style={{display:"grid",gap:8,marginBottom:8}}>
                    <input
                      aria-label="Titel of notitie voor klantportaal"
                      value={portalItem.titel}
                      onChange={e=>setPortalItem(p=>({...p, titel:e.target.value}))}
                      placeholder="Titel (bijv. Teamscan rapportage T1) of korte notitie"
                      style={{width:"100%",background:"rgba(255,255,255,0.05)",border:`1px solid ${ADM.border}`,borderRadius:8,padding:"10px 12px",color:ADM.white,fontSize:13,outline:"none",boxSizing:"border-box"}}
                    />
                    <input
                      aria-label="Documentlink voor klantportaal"
                      value={portalItem.url}
                      onChange={e=>setPortalItem(p=>({...p, url:e.target.value}))}
                      placeholder="Link naar document (OneDrive/SharePoint), leeg laten voor een notitie"
                      style={{width:"100%",background:"rgba(255,255,255,0.05)",border:`1px solid ${ADM.border}`,borderRadius:8,padding:"10px 12px",color:ADM.white,fontSize:13,outline:"none",boxSizing:"border-box"}}
                    />
                    <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"1fr 1fr 1fr",gap:8}}>
                      <select
                        aria-label="Categorie portaalitem"
                        value={portalItem.categorie}
                        onChange={e=>setPortalItem(p=>({...p, categorie:e.target.value}))}
                        style={{width:"100%",background:"rgba(255,255,255,0.05)",border:`1px solid ${ADM.border}`,borderRadius:8,padding:"10px 12px",color:ADM.white,fontSize:13,outline:"none",boxSizing:"border-box"}}>
                        {["Rapport","Verslag","Presentatie","Overig"].map(c => <option key={c} value={c} style={{color:"#0D1B2A"}}>{c}</option>)}
                      </select>
                      <select
                        aria-label="Doelgroep portaalitem"
                        value={portalItem.doelgroep}
                        onChange={e=>setPortalItem(p=>({...p, doelgroep:e.target.value}))}
                        style={{width:"100%",background:"rgba(255,255,255,0.05)",border:`1px solid ${ADM.border}`,borderRadius:8,padding:"10px 12px",color:ADM.white,fontSize:13,outline:"none",boxSizing:"border-box"}}>
                        <option value="" style={{color:"#0D1B2A"}}>Voor wie? (optioneel)</option>
                        {["Hele team","Medewerkers","Leidinggevende"].map(dg => <option key={dg} value={dg} style={{color:"#0D1B2A"}}>{dg}</option>)}
                      </select>
                      <input
                        aria-label="Datum portaalitem"
                        type="date"
                        value={portalItem.datum}
                        onChange={e=>setPortalItem(p=>({...p, datum:e.target.value}))}
                        style={{width:"100%",background:"rgba(255,255,255,0.05)",border:`1px solid ${ADM.border}`,borderRadius:8,padding:"9px 12px",color:ADM.white,fontSize:13,outline:"none",boxSizing:"border-box"}}
                      />
                    </div>
                  </div>
                  <div style={{display:"flex",justifyContent:"space-between",gap:10,alignItems:"center",marginBottom:10,flexWrap:"wrap"}}>
                    <div style={{fontSize:11,color:ADM.muted}}>{(selectedKlant.portalMaterialen || []).length} item(s) zichtbaar in dit klantportaal.</div>
                    <div style={{display:"flex",gap:8}}>
                      {portalBewerkIndex !== null && (
                        <button onClick={()=>{setPortalBewerkIndex(null);setPortalItem({ titel:"", url:"", categorie:"Rapport", datum:"", doelgroep:"" });}}
                          style={{background:"none",color:ADM.muted,border:`1px solid ${ADM.border}`,borderRadius:8,padding:"8px 12px",fontSize:12,cursor:"pointer"}}>
                          Annuleren
                        </button>
                      )}
                      <button onClick={slaPortalItemOp} disabled={portalOpslaan || !portalItem.titel.trim()}
                        style={{background:portalBewerkIndex!==null?ADM.teal:"rgba(255,255,255,0.06)",color:portalBewerkIndex!==null?ADM.navyDeep:ADM.white,border:`1px solid ${portalBewerkIndex!==null?ADM.teal:ADM.border}`,borderRadius:8,padding:"8px 12px",fontWeight:700,fontSize:12,cursor:portalOpslaan?"wait":"pointer",opacity:!portalItem.titel.trim()?0.5:1}}>
                        {portalOpslaan ? "Opslaan..." : portalBewerkIndex !== null ? "Wijzigingen opslaan" : "Toevoegen aan portaal"}
                      </button>
                    </div>
                  </div>
                  {(selectedKlant.portalMaterialen || []).length > 0 && (
                    <div style={{display:"grid",gap:6}}>
                      {(selectedKlant.portalMaterialen || []).map((item, index) => (
                        <div key={`${item.titel}-${index}`} style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,border:`1px solid ${ADM.border}`,borderRadius:8,padding:"8px 12px",flexWrap:"wrap"}}>
                          <div style={{minWidth:0}}>
                            <span style={{fontSize:13,fontWeight:700,color:ADM.white}}>{item.titel}</span>
                            <span style={{fontSize:11,color:ADM.muted,marginLeft:8}}>
                              {[item.url ? (item.categorie || "Document") : "Notitie", item.doelgroep, item.datum].filter(Boolean).join(" · ")}
                            </span>
                          </div>
                          <div style={{display:"flex",gap:6,flexShrink:0}}>
                            {item.url && <a href={item.url} target="_blank" rel="noopener noreferrer" style={{fontSize:11,color:ADM.teal,fontWeight:700,textDecoration:"none",border:`1px solid ${ADM.border}`,borderRadius:6,padding:"5px 9px"}}>Openen</a>}
                            <button onClick={()=>{setPortalBewerkIndex(index);setPortalItem({ titel:item.titel||"", url:item.url||"", categorie:item.categorie||"Rapport", datum:item.datum||"", doelgroep:item.doelgroep||"" });}}
                              style={{background:portalBewerkIndex===index?"rgba(15,118,110,0.18)":"transparent",color:ADM.teal,border:"1px solid rgba(15,118,110,0.4)",borderRadius:6,padding:"5px 9px",fontSize:11,fontWeight:700,cursor:"pointer"}}>
                              {portalBewerkIndex===index?"Bezig...":"Bewerken"}
                            </button>
                            <button onClick={()=>verwijderPortalItem(index)}
                              style={{background:"transparent",color:ADM.red,border:"1px solid rgba(231,76,60,0.4)",borderRadius:6,padding:"5px 9px",fontSize:11,fontWeight:700,cursor:"pointer"}}>
                              Verwijderen
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {!isEchteKlantRecord && activeKlantTab === "Klantportaal" && (
                <div className="admin-klanten__empty">Maak eerst een volledig klantrecord aan om het klantportaal te beheren.</div>
              )}

              {activeKlantTab === "Trajecten" && showTrajectForm && (
                <div style={{background:"rgba(255,255,255,0.03)",border:`1px solid ${ADM.border}`,borderRadius:10,padding:"16px 16px",marginBottom:16}}>
                  <div style={{fontSize:11,color:ADM.teal,fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:10}}>Nieuw traject</div>
                  <div style={{display:"grid",gridTemplateColumns:isMobile ? "1fr" : "1fr 160px",gap:10,marginBottom:10}}>
                    <input
                      aria-label="Naam van het traject"
                      value={nieuwTraject.naam}
                      onChange={e=>setNieuwTraject(n=>({...n, naam:e.target.value}))}
                      placeholder="Naam van het traject"
                      style={{width:"100%",background:"rgba(255,255,255,0.05)",border:`1px solid ${ADM.border}`,borderRadius:8,padding:"10px 12px",color:ADM.white,fontSize:13,outline:"none",boxSizing:"border-box"}}
                    />
                    <input
                      aria-label="Status van het traject"
                      value={nieuwTraject.status}
                      onChange={e=>setNieuwTraject(n=>({...n, status:e.target.value}))}
                      placeholder="Status"
                      style={{width:"100%",background:"rgba(255,255,255,0.05)",border:`1px solid ${ADM.border}`,borderRadius:8,padding:"10px 12px",color:ADM.white,fontSize:13,outline:"none",boxSizing:"border-box"}}
                    />
                  </div>
                  <div style={{fontSize:12,color:ADM.muted,marginBottom:10,lineHeight:1.6}}>
                    Er worden automatisch twee vragenlijsten aangemaakt: één voor medewerkers en één voor de manager, elk met de juiste vragen.
                  </div>
                  <div style={{display:"flex",gap:10}}>
                    <button onClick={startNieuwTraject} disabled={opslaanTraject}
                      style={{background:ADM.teal,color:ADM.navyDeep,border:"none",borderRadius:8,padding:"9px 16px",fontWeight:700,fontSize:13,cursor:opslaanTraject?"wait":"pointer"}}>
                      {opslaanTraject ? "Opslaan..." : "Traject opslaan"}
                    </button>
                    <button onClick={()=>setShowTrajectForm(false)}
                      style={{background:"none",color:ADM.muted,border:`1px solid ${ADM.border}`,borderRadius:8,padding:"9px 16px",fontSize:13,cursor:"pointer"}}>
                      Sluiten
                    </button>
                  </div>
                </div>
              )}

              {activeKlantTab === "Metingen" && showMetingForm && (
                <div style={{background:"rgba(255,255,255,0.03)",border:`1px solid ${ADM.border}`,borderRadius:10,padding:"16px 16px",marginBottom:16}}>
                  <div style={{fontSize:11,color:ADM.teal,fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:10}}>Nieuwe meting</div>
                  <div style={{display:"grid",gridTemplateColumns:isMobile ? "1fr" : "1fr 1fr 1fr",gap:10,marginBottom:10}}>
                    <select
                      aria-label="Traject voor de meting"
                      value={nieuweMeting.trajectId}
                      onChange={e=>kiesMetingTraject(e.target.value)}
                      style={{width:"100%",background:"rgba(255,255,255,0.05)",border:`1px solid ${ADM.border}`,borderRadius:8,padding:"10px 12px",color:ADM.white,fontSize:13,outline:"none",boxSizing:"border-box"}}
                    >
                      <option value="" style={{color:"#111"}}>Geen traject geselecteerd</option>
                      {geselecteerdeTrajecten.map(t => (
                        <option key={t.id} value={t.id} style={{color:"#111"}}>{t.naam}</option>
                      ))}
                    </select>
                    <input
                      aria-label="Type meting"
                      value={nieuweMeting.type}
                      onChange={e=>setNieuweMeting(n=>({...n, type:e.target.value}))}
                      placeholder="Type meting"
                      style={{width:"100%",background:"rgba(255,255,255,0.05)",border:`1px solid ${ADM.border}`,borderRadius:8,padding:"10px 12px",color:ADM.white,fontSize:13,outline:"none",boxSizing:"border-box"}}
                    />
                    <input
                      aria-label="Datum van de meting"
                      value={nieuweMeting.datum}
                      onChange={e=>setNieuweMeting(n=>({...n, datum:e.target.value}))}
                      placeholder="Datum"
                      style={{width:"100%",background:"rgba(255,255,255,0.05)",border:`1px solid ${ADM.border}`,borderRadius:8,padding:"10px 12px",color:ADM.white,fontSize:13,outline:"none",boxSizing:"border-box"}}
                    />
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:isMobile ? "1fr" : "repeat(2,1fr)",gap:10,marginBottom:12}}>
                    {pijlerNamenMeting.map(p=>(
                      <div key={p} style={{display:"flex",alignItems:"center",gap:10}}>
                        <div style={{fontSize:12,color:ADM.text,flex:1}}>{p}</div>
                        <input
                          aria-label={`Score voor ${p}`}
                          type="number" min="1" max="5" step="0.1"
                          value={nieuweMeting.scores[p] || ""}
                          onChange={e=>setNieuweMeting(n=>({...n,scores:{...n.scores,[p]:e.target.value}}))}
                          style={{width:64,background:"rgba(255,255,255,0.05)",border:`1px solid ${ADM.border}`,borderRadius:8,padding:"8px 10px",color:ADM.white,fontSize:13,outline:"none",textAlign:"center"}}
                        />
                      </div>
                    ))}
                  </div>
                  <div style={{display:"flex",gap:10}}>
                    <button onClick={voegMetingToe} disabled={opslaanMeting}
                      style={{background:ADM.teal,color:ADM.navyDeep,border:"none",borderRadius:8,padding:"9px 16px",fontWeight:700,fontSize:13,cursor:opslaanMeting?"wait":"pointer"}}>
                      {opslaanMeting ? "Opslaan..." : "Meting opslaan"}
                    </button>
                    <button onClick={()=>setShowMetingForm(false)}
                      style={{background:"none",color:ADM.muted,border:`1px solid ${ADM.border}`,borderRadius:8,padding:"9px 16px",fontSize:13,cursor:"pointer"}}>
                      Sluiten
                    </button>
                  </div>
                </div>
              )}

              {!isEchteKlantRecord && activeKlantTab === "Overzicht" && (
                <div style={{marginBottom:14,background:"rgba(231,76,60,0.06)",border:`1px solid rgba(231,76,60,0.2)`,borderRadius:10,padding:"12px 14px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,flexWrap:"wrap"}}>
                  <div style={{fontSize:12,color:ADM.muted,lineHeight:1.6,flex:1}}>
                    Deze klant bestaat alleen in gekoppelde scans of metingen; er is geen los klantrecord.
                    Gebruik de knop om alle bijbehorende data te verwijderen.
                  </div>
                  <button
                    onClick={verwijderSamengesteldeKlant}
                    disabled={verwijderenSamengesteld}
                    style={{background:"rgba(231,76,60,0.12)",color:ADM.red,border:`1px solid rgba(231,76,60,0.3)`,
                      borderRadius:8,padding:"8px 14px",fontSize:12,fontWeight:700,
                      cursor:verwijderenSamengesteld?"wait":"pointer",whiteSpace:"nowrap",flexShrink:0}}>
                    {verwijderenSamengesteld ? "Verwijderen..." : "Alles verwijderen"}
                  </button>
                </div>
              )}

              {activeKlantTab === "Overzicht" && <>
              <div style={{display:"grid",gridTemplateColumns:isMobile ? "1fr 1fr" : "repeat(4,1fr)",gap:12,marginBottom:14}}>
                {[
                  ["Trajecten", geselecteerdeTrajecten.length, "#3A7DBF"],
                  ["Metingen", geselecteerdeMetingen.length, "#E8821A"],
                  ["Rapportages", rapportagesCount, "#6B4E9E"],
                  ["Gem. score", formatScore(selectedKlant?.score), "#5A8C3C"],
                ].map(([label, value, color], i) => (
                  <div key={i} style={{background:`${color}18`,border:`1px solid ${color}33`,borderRadius:10,padding:"14px 14px"}}>
                    <div style={{fontSize:11,color:color,fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:8}}>{label}</div>
                    <div style={{fontSize:26,fontWeight:700,color:color}}>{value}</div>
                  </div>
                ))}
              </div>

              <div className="admin-klanten__overview-grid">
                <div className="admin-klanten__overview-card">
                  <div className="admin-klanten__overview-label">Contactpersoon</div>
                  <div className="admin-klanten__overview-value">{selectedKlant.contact || "Niet ingevuld"}</div>
                </div>
                <div className="admin-klanten__overview-card">
                  <div className="admin-klanten__overview-label">E-mailadres</div>
                  <div className="admin-klanten__overview-value">{selectedKlant.email || "Niet ingevuld"}</div>
                </div>
                <div className="admin-klanten__overview-card">
                  <div className="admin-klanten__overview-label">Startdatum</div>
                  <div className="admin-klanten__overview-value">{fmtDate(selectedKlant.startdatum)}</div>
                </div>
                <div className="admin-klanten__overview-card">
                  <div className="admin-klanten__overview-label">Laatste activiteit</div>
                  <div className="admin-klanten__overview-value">{tijdlijnItems(selectedKlant)[0]?.subtitel || "Nog geen activiteit"}</div>
                </div>
              </div>
              </>}

              <div style={{display:"grid",gridTemplateColumns:"1fr",gap:16,marginBottom:16}}>
                {activeKlantTab === "Trajecten" && <div>
                  <div style={{fontSize:11,color:ADM.teal,fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:10}}>
                    Trajecten
                  </div>
                  <div style={{display:"flex",flexDirection:"column",gap:10}}>
                    {geselecteerdeTrajecten.length === 0 ? (
                      <div style={{fontSize:13,color:ADM.muted}}>Nog geen trajecten gekoppeld.</div>
                    ) : (() => {
                      // Groepeer trajecten per naam: medewerkers + management bij elkaar
                      const groepen = [];
                      const gezien = new Set();
                      geselecteerdeTrajecten.forEach(t => {
                        if (gezien.has(t.id)) return;
                        gezien.add(t.id);
                        const mwT = t.trajectRol === "medewerkers" ? t
                          : geselecteerdeTrajecten.find(x => x.id === t.medewerkersScanId) || null;
                        const mgT = t.trajectRol === "management" ? t
                          : geselecteerdeTrajecten.find(x => x.id === t.managementScanId) || null;
                        if (mwT) gezien.add(mwT.id);
                        if (mgT) gezien.add(mgT.id);
                        // Fallback voor oude trajecten zonder trajectRol
                        const naam = t.naam;
                        groepen.push({ naam, mwT: mwT || t, mgT });
                      });

                      return groepen.map((g, gi) => {
                        const mwId = g.mwT?.id;
                        const mgId = g.mgT?.id;
                        const mwAntwoorden = mwId ? antwoorden.filter(a => a.vragenlijstId === mwId && a.rol === "Teamlid") : [];
                        const mgAntwoorden = mgId ? antwoorden.filter(a => a.vragenlijstId === mgId && a.rol === "Leidinggevende") : [];
                        // voor rapport: combineer alle antwoorden van beide scans
                        const alleAntwoorden = [
                          ...(mwId ? antwoorden.filter(a => a.vragenlijstId === mwId) : []),
                          ...(mgId ? antwoorden.filter(a => a.vragenlijstId === mgId) : []),
                        ];
                        const baseUrl = window.location.origin;
                        const medewerkersLink = mwId ? `${baseUrl}/deelnemen/${mwId}` : null;
                        const managerLink     = mgId ? `${baseUrl}/deelnemen/${mgId}` : null;
                        const kopieerId_mw = `mw_${mwId}`;
                        const kopieerId_mg = `mg_${mgId}`;
                        const trajectRef = g.mwT || g.mgT;
                        const trajectStatus = trajectRef?.status || "Actief";
                        const isAfgerond = trajectStatus.toLowerCase() === "afgerond";

                        return (
                          <div key={gi} style={{background:"rgba(255,255,255,0.03)",border:`1px solid ${ADM.border}`,borderRadius:10,padding:"12px 14px",opacity:isAfgerond?0.75:1}}>
                            {/* Header */}
                            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,flexWrap:"wrap",marginBottom:10}}>
                              <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",minWidth:0}}>
                                <div style={{fontSize:14,fontWeight:700,color:ADM.white}}>{g.naam}</div>
                                <span style={{fontSize:10,fontWeight:800,textTransform:"uppercase",letterSpacing:"1px",
                                  color:isAfgerond?ADM.green:ADM.orange,
                                  background:isAfgerond?"rgba(46,204,113,0.12)":"rgba(243,156,18,0.12)",
                                  border:`1px solid ${isAfgerond?"rgba(46,204,113,0.3)":"rgba(243,156,18,0.3)"}`,
                                  borderRadius:999,padding:"3px 8px"}}>
                                  {isAfgerond ? "Afgerond" : trajectStatus}
                                </span>
                              </div>
                              <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                                {trajectRef && (
                                  <button
                                    onClick={() => zetTrajectStatus(g, isAfgerond ? "Actief" : "Afgerond")}
                                    style={{background:isAfgerond?"rgba(255,255,255,0.06)":"rgba(46,204,113,0.12)",color:isAfgerond?ADM.white:ADM.green,border:`1px solid ${isAfgerond?ADM.border:"rgba(46,204,113,0.3)"}`,borderRadius:8,padding:"6px 10px",fontSize:12,fontWeight:700,cursor:"pointer"}}
                                  >
                                    {isAfgerond ? "Heropenen" : "✓ Afronden"}
                                  </button>
                                )}
                                {trajectRef && (
                                  <button
                                    onClick={() => openTraject(trajectRef.id)}
                                    style={{background:"rgba(255,255,255,0.06)",color:ADM.white,border:`1px solid ${ADM.border}`,borderRadius:8,padding:"6px 10px",fontSize:12,fontWeight:700,cursor:"pointer"}}
                                  >
                                    Open
                                  </button>
                                )}
                                {alleAntwoorden.length > 0 && trajectRef && (
                                  <button
                                    onClick={() => openRapportageVoorTraject(trajectRef)}
                                    style={{background:"rgba(15,118,110,0.12)",color:ADM.teal,border:`1px solid rgba(15,118,110,0.26)`,borderRadius:8,padding:"6px 10px",fontSize:12,fontWeight:700,cursor:"pointer"}}
                                  >
                                    <Icoon naam="document" style={{marginRight:6}} />Rapport
                                  </button>
                                )}
                              </div>
                            </div>

                            {/* Responsstatus */}
                            <div style={{display:"flex",gap:12,marginBottom:10,flexWrap:"wrap"}}>
                              <div style={{display:"flex",alignItems:"center",gap:6}}>
                                <div style={{width:8,height:8,borderRadius:"50%",background:mwAntwoorden.length>=5?ADM.green:mwAntwoorden.length>0?ADM.orange:ADM.border,flexShrink:0}}/>
                                <span style={{fontSize:12,color:ADM.muted}}>
                                  Medewerkers: <strong style={{color:ADM.white}}>{mwAntwoorden.length}</strong>
                                  {mwAntwoorden.length<5 && <span style={{color:ADM.orange}}> (min. 5)</span>}
                                </span>
                              </div>
                              <div style={{display:"flex",alignItems:"center",gap:6}}>
                                <div style={{width:8,height:8,borderRadius:"50%",background:mgAntwoorden.length>=1?ADM.green:ADM.border,flexShrink:0}}/>
                                <span style={{fontSize:12,color:ADM.muted}}>
                                  Manager: <strong style={{color:ADM.white}}>{mgAntwoorden.length}</strong>
                                  {mgAntwoorden.length===0 && <span style={{color:ADM.orange}}> (nog niet ingevuld)</span>}
                                </span>
                              </div>
                            </div>

                            {/* Scanlinks */}
                            <div style={{display:"flex",flexDirection:"column",gap:6}}>
                              {medewerkersLink && (
                                <div style={{background:"rgba(90,140,60,0.08)",border:"1px solid rgba(90,140,60,0.22)",borderRadius:8,padding:"8px 10px"}}>
                                  <div style={{fontSize:10,color:"#5A8C3C",fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:4}}>
                                    Link medewerkers
                                  </div>
                                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                                    <div style={{fontSize:11,color:ADM.muted,flex:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontFamily:"monospace"}}>
                                      {medewerkersLink}
                                    </div>
                                    <button
                                      onClick={async()=>{try{await navigator.clipboard.writeText(medewerkersLink);setGekopieerd(kopieerId_mw);setTimeout(()=>setGekopieerd(null),2000);}catch{}}}
                                      style={{background:gekopieerd===kopieerId_mw?"rgba(46,204,113,0.2)":"rgba(255,255,255,0.08)",color:gekopieerd===kopieerId_mw?ADM.green:ADM.white,border:`1px solid ${gekopieerd===kopieerId_mw?"rgba(46,204,113,0.4)":ADM.border}`,borderRadius:6,padding:"5px 10px",fontSize:11,fontWeight:700,cursor:"pointer",whiteSpace:"nowrap",flexShrink:0}}
                                    >
                                      {gekopieerd===kopieerId_mw?"✓ Gekopieerd":"Kopieer"}
                                    </button>
                                  </div>
                                </div>
                              )}
                              {managerLink && (
                                <div style={{background:"rgba(107,78,158,0.08)",border:"1px solid rgba(107,78,158,0.22)",borderRadius:8,padding:"8px 10px"}}>
                                  <div style={{fontSize:10,color:"#6B4E9E",fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:4}}>
                                    Link manager
                                  </div>
                                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                                    <div style={{fontSize:11,color:ADM.muted,flex:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontFamily:"monospace"}}>
                                      {managerLink}
                                    </div>
                                    <button
                                      onClick={async()=>{try{await navigator.clipboard.writeText(managerLink);setGekopieerd(kopieerId_mg);setTimeout(()=>setGekopieerd(null),2000);}catch{}}}
                                      style={{background:gekopieerd===kopieerId_mg?"rgba(46,204,113,0.2)":"rgba(255,255,255,0.08)",color:gekopieerd===kopieerId_mg?ADM.green:ADM.white,border:`1px solid ${gekopieerd===kopieerId_mg?"rgba(46,204,113,0.4)":ADM.border}`,borderRadius:6,padding:"5px 10px",fontSize:11,fontWeight:700,cursor:"pointer",whiteSpace:"nowrap",flexShrink:0}}
                                    >
                                      {gekopieerd===kopieerId_mg?"✓ Gekopieerd":"Kopieer"}
                                    </button>
                                  </div>
                                </div>
                              )}
                              {!mgId && (
                                <div style={{fontSize:11,color:ADM.muted,fontStyle:"italic"}}>
                                  Oud traject: manager-link niet beschikbaar. Maak een nieuw traject aan voor aparte links.
                                </div>
                              )}
                            </div>

                            {/* ── Verdiepende scans ── */}
                            {(() => {
                              const refId = mwId || (trajectRef?.id);
                              if (!refId) return null;

                              // Bestaande verdiepingen voor dit traject
                              const bestaandeVerdiepingen = vragenlijsten.filter(v =>
                                v.parentVragenlijstId === mwId ||
                                v.parentVragenlijstId === mgId
                              );

                              const VERDIEP_CONFIG = [
                                { key:"veiligheid_leiderschap", type:"verdieping_veiligheid_leiderschap", label:"Veiligheid en leiderschap", kleur:"#5A8C3C", stellingen: VEILIGHEID_LEIDERSCHAP_STELLINGEN },
                                { key:"beleving_verandering",   type:"verdieping_beleving_verandering",   label:"Beleving van verandering", kleur:"#3A7DBF", stellingen: BELEVING_VERANDERING_STELLINGEN },
                                { key:"energie_motivatie",      type:"verdieping_energie_motivatie",      label:"Energie en motivatie",      kleur:"#E8821A", stellingen: ENERGIE_MOTIVATIE_STELLINGEN },
                                { key:"verbeteren_leren",       type:"verdieping_verbeteren_leren",       label:"Verbeteren en leren",       kleur:"#6B4E9E", stellingen: VERBETEREN_LEREN_STELLINGEN },
                              ];

                              const maakVerdieping = async (config) => {
                                try {
                                  const ref = await addDoc(collection(db, "vragenlijsten"), {
                                    naam: `${selectedKlant.naam} — Verdieping ${config.label}`,
                                    klant: selectedKlant.naam,
                                    aangemaakt: new Date().toLocaleDateString("nl-NL",{day:"numeric",month:"short",year:"numeric"}),
                                    status: "Actief",
                                    type: config.type,
                                    parentVragenlijstId: refId,
                                    stellingen: config.stellingen,
                                  });
                                  await laadData();
                                } catch (err) {
                                  console.error("Verdiepende scan aanmaken mislukt:", err);
                                }
                              };

                              return (
                                <div style={{marginTop:10,paddingTop:10,borderTop:`1px solid ${ADM.border}`}}>
                                  <div style={{fontSize:10,color:ADM.teal,fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:8}}>
                                    Verdiepende scans
                                  </div>
                                  <div style={{display:"flex",flexDirection:"column",gap:6}}>
                                    {VERDIEP_CONFIG.map(config => {
                                      const bestaand = bestaandeVerdiepingen.find(v => v.type === config.type);
                                      const vResp = bestaand ? antwoorden.filter(a => a.vragenlijstId === bestaand.id).length : 0;
                                      return (
                                        <div key={config.key} style={{display:"flex",alignItems:"center",gap:10,justifyContent:"space-between",flexWrap:"wrap"}}>
                                          <div style={{display:"flex",alignItems:"center",gap:8,flex:1,minWidth:0}}>
                                            <div style={{width:6,height:6,borderRadius:"50%",background:config.kleur,flexShrink:0}}/>
                                            <span style={{fontSize:12,color:bestaand?ADM.white:ADM.muted}}>{config.label}</span>
                                            {bestaand && <span style={{fontSize:11,color:ADM.muted}}>· {vResp} respondent{vResp!==1?"en":""}</span>}
                                          </div>
                                          {bestaand ? (
                                            <button
                                              onClick={async()=>{try{await navigator.clipboard.writeText(`${window.location.origin}/deelnemen/${bestaand.id}`);}catch{}}}
                                              style={{background:`${config.kleur}18`,color:config.kleur,border:`1px solid ${config.kleur}33`,borderRadius:6,padding:"4px 10px",fontSize:11,fontWeight:700,cursor:"pointer",whiteSpace:"nowrap"}}
                                            >
                                              Kopieer link
                                            </button>
                                          ) : (
                                            <button
                                              onClick={()=>maakVerdieping(config)}
                                              style={{background:"rgba(255,255,255,0.05)",color:ADM.muted,border:`1px solid ${ADM.border}`,borderRadius:6,padding:"4px 10px",fontSize:11,fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"}}
                                            >
                                              + Inzetten
                                            </button>
                                          )}
                                        </div>
                                      );
                                    })}
                                  </div>
                                </div>
                              );
                            })()}
                          </div>
                        );
                      });
                    })()}
                  </div>
                </div>}

                {activeKlantTab === "Metingen" && <div>
                  <div style={{fontSize:11,color:ADM.teal,fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:10}}>
                    Metingen
                  </div>
                  <div style={{display:"flex",flexDirection:"column",gap:10}}>
                    {geselecteerdeMetingen.length === 0 ? (
                      <div style={{fontSize:13,color:ADM.muted}}>Nog geen metingen gekoppeld.</div>
                    ) : geselecteerdeMetingen
                      .slice()
                      .sort((a,b) => (b.aangemaakt_op?.seconds || 0) - (a.aangemaakt_op?.seconds || 0))
                      .map(m => (
                        <div key={m.id} style={{background:"rgba(255,255,255,0.03)",border:`1px solid ${selectedMetingId===m.id?ADM.teal:ADM.border}`,borderRadius:10,overflow:"hidden"}}>
                          <div style={{padding:"12px 14px",display:"flex",justifyContent:"space-between",alignItems:"center",gap:10}}>
                            <div>
                              <div style={{fontSize:14,fontWeight:700,color:ADM.white,marginBottom:4}}>{m.type || "Meting"}</div>
                              <div style={{fontSize:12,color:ADM.muted,lineHeight:1.6}}>
                                {m.datum || "—"}{m.trajectNaam ? ` · ${m.trajectNaam}` : ""}
                              </div>
                            </div>
                            <div style={{display:"flex",alignItems:"center",gap:8}}>
                              <div style={{fontSize:20,fontWeight:700,color:metingGem(m.scores)!=="—" ? scoreColor(parseFloat(metingGem(m.scores))) : ADM.muted}}>
                                {metingGem(m.scores)}
                              </div>
                              <button
                                onClick={() => setSelectedMetingId(selectedMetingId===m.id ? null : m.id)}
                                style={{background:"rgba(255,255,255,0.06)",color:ADM.white,border:`1px solid ${ADM.border}`,borderRadius:8,padding:"6px 10px",fontSize:12,fontWeight:700,cursor:"pointer"}}
                              >
                                {selectedMetingId===m.id ? "Sluiten" : "Open meting"}
                              </button>
                            </div>
                          </div>
                          {selectedMetingId===m.id && (
                            <div style={{borderTop:`1px solid ${ADM.border}`,padding:"12px 14px"}}>
                              <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"1fr 1fr",gap:8}}>
                                {pijlerNamenMeting.map(p => (
                                  <div key={p} style={{background:"rgba(255,255,255,0.03)",borderRadius:8,padding:"10px 12px",display:"flex",justifyContent:"space-between",gap:10}}>
                                    <span style={{fontSize:12,color:ADM.text}}>{p}</span>
                                    <span style={{fontSize:12,fontWeight:700,color:(m.scores?.[p]||0)>0?scoreColor(m.scores?.[p]):ADM.muted}}>
                                      {m.scores?.[p]??("—")}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                  </div>
                </div>}
              </div>

              {((activeKlantTab === "Trajecten" && geselecteerdTraject) || (activeKlantTab === "Metingen" && geselecteerdeMeting)) && (
                <div style={{background:"rgba(255,255,255,0.03)",border:`1px solid ${ADM.border}`,borderRadius:10,padding:"16px 16px",marginBottom:16}}>
                  {geselecteerdTraject && (
                    <>
                      <div style={{fontSize:11,color:ADM.teal,fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:10}}>Geopend traject</div>
                      <div style={{fontSize:16,fontWeight:700,color:ADM.white,marginBottom:6}}>{geselecteerdTraject.naam}</div>
                      <div style={{fontSize:13,color:ADM.muted,lineHeight:1.7}}>
                        Status: {geselecteerdTraject.status || "Actief"} · Type: {geselecteerdTraject.type || "basisscan"} · Aangemaakt: {geselecteerdTraject.aangemaakt || "—"}
                      </div>
                    </>
                  )}
                  {geselecteerdeMeting && (
                    <>
                      <div style={{fontSize:11,color:ADM.teal,fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:10}}>Geopende meting</div>
                      <div style={{fontSize:16,fontWeight:700,color:ADM.white,marginBottom:6}}>{geselecteerdeMeting.type || "Meting"}</div>
                      <div style={{fontSize:13,color:ADM.muted,lineHeight:1.7,marginBottom:10}}>
                        Datum: {geselecteerdeMeting.datum || "—"}{geselecteerdeMeting.trajectNaam ? ` · ${geselecteerdeMeting.trajectNaam}` : ""}
                      </div>
                      <div style={{display:"grid",gridTemplateColumns:isMobile ? "1fr" : "1fr 1fr",gap:10}}>
                        {pijlerNamenMeting.map(p => (
                          <div key={p} style={{background:"rgba(255,255,255,0.03)",borderRadius:8,padding:"10px 12px",display:"flex",justifyContent:"space-between",gap:10}}>
                            <span style={{fontSize:12,color:ADM.text}}>{p}</span>
                            <span style={{fontSize:12,fontWeight:700,color:(geselecteerdeMeting.scores?.[p] || 0) > 0 ? scoreColor(geselecteerdeMeting.scores?.[p]) : ADM.muted}}>
                              {geselecteerdeMeting.scores?.[p] ?? "—"}
                            </span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}

              {activeKlantTab === "Rapportages" && (
                <div>
                  <h4 className="admin-klanten__section-title">Beschikbare rapportages</h4>
                  <div className="admin-klanten__report-list">
                    {beschikbareRapportages.length === 0 ? (
                      <div style={{fontSize:13,color:ADM.muted}}>Er zijn nog geen rapportages met ingevulde scans beschikbaar.</div>
                    ) : beschikbareRapportages.map(traject => {
                      const aantalAntwoorden = antwoorden.filter(a => a.vragenlijstId === traject.id).length;
                      return (
                        <div key={traject.id} className="admin-klanten__report">
                          <div>
                            <div style={{fontSize:14,fontWeight:700,color:ADM.white}}>{traject.naam}</div>
                            <div style={{fontSize:12,color:ADM.muted,marginTop:4}}>{aantalAntwoorden} {aantalAntwoorden === 1 ? "antwoord" : "antwoorden"} · {traject.type || "Basisscan"}</div>
                          </div>
                          <button type="button" className="admin-klanten__button" onClick={()=>openRapportageVoorTraject(traject)}>Open rapportage</button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeKlantTab === "Tijdlijn" && <div>
                <h4 className="admin-klanten__section-title">Alle activiteit</h4>
                <div style={{display:"flex",flexDirection:"column",gap:10}}>
                  {tijdlijnItems(selectedKlant).length === 0 ? (
                    <div style={{fontSize:13,color:ADM.muted}}>Nog geen gebeurtenissen beschikbaar.</div>
                  ) : tijdlijnItems(selectedKlant).map((item, i) => (
                    <div key={item.id || i} style={{display:"flex",gap:12,alignItems:"flex-start",background:"rgba(255,255,255,0.03)",borderRadius:10,padding:"12px 14px"}}>
                      <div className="admin-klanten__timeline-mark" aria-hidden="true">{item.icon}</div>
                      <div style={{flex:1,minWidth:0}}>
                        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,flexWrap:"wrap"}}>
                          <div style={{fontSize:14,fontWeight:700,color:ADM.white}}>{item.titel}</div>
                          <div style={{fontSize:12,color:ADM.muted}}>{item.datum}</div>
                        </div>
                        <div style={{fontSize:12,color:ADM.muted,lineHeight:1.6,marginTop:2,marginBottom:8}}>
                          {item.subtitel}
                        </div>
                        <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                          {item.linkedType === "traject" && (
                            <button onClick={() => openTraject(item.linkedId)}
                              style={{background:"rgba(255,255,255,0.06)",color:ADM.white,border:`1px solid ${ADM.border}`,borderRadius:8,padding:"6px 10px",fontSize:12,fontWeight:700,cursor:"pointer"}}>
                              Open traject
                            </button>
                          )}
                          {item.linkedType === "meting" && (
                            <button onClick={() => openMeting(item.linkedId)}
                              style={{background:"rgba(255,255,255,0.06)",color:ADM.white,border:`1px solid ${ADM.border}`,borderRadius:8,padding:"6px 10px",fontSize:12,fontWeight:700,cursor:"pointer"}}>
                              Open meting
                            </button>
                          )}
                          {item.linkedType === "rapportage" && (
                            <button onClick={() => {
                              const t = geselecteerdeTrajecten.find(x => x.id === item.linkedId);
                              if (t) openRapportageVoorTraject(t);
                            }}
                              style={{background:"rgba(15,118,110,0.12)",color:ADM.teal,border:`1px solid rgba(15,118,110,0.26)`,borderRadius:8,padding:"6px 10px",fontSize:12,fontWeight:700,cursor:"pointer"}}>
                              Open rapportage
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>}
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}

function PageMetingen() {
  const pijlerNamen = ["Veiligheid en leiderschap","Beleving van verandering","Energie en motivatie","Verbeteren en leren","Gedrag (centraal)"];
  const [metingen, setMetingen] = useState([]);
  const [vragenlijsten, setVragenlijsten] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [opslaan, setOpslaan] = useState(false);
  const [selected, setSelected] = useState(null);
  const [teVerwijderen, setTeVerwijderen] = useState(null);
  const [verwijderen, setVerwijderen] = useState(false);
  const [nieuw, setNieuw] = useState({
    klant: "",
    trajectId: "",
    trajectNaam: "",
    type: "T1 Meting",
    datum: "",
    respondenten: "",
    scores: {},
  });

  const scoreColor = s => s >= 4 ? ADM.green : s >= 3 ? ADM.orange : ADM.red;
  const gemScore = scores => {
    const vals = Object.values(scores || {}).filter(v => v !== null && v !== undefined && v !== "");
    return vals.length ? (vals.reduce((a,b)=>a+parseFloat(b),0)/vals.length).toFixed(1) : "—";
  };

  const laadData = async () => {
    setLoading(true);
    try {
      const [metingenSnap, vragenlijstenSnap] = await Promise.all([
        getDocs(collection(db, "metingen")),
        getDocs(collection(db, "vragenlijsten")),
      ]);

      const trajecten = vragenlijstenSnap.docs
        .map(d => ({ id: d.id, ...d.data() }))
        .filter(v => !v.verwijderd && v.status !== "Verwijderd")
        .sort((a,b) => (a.naam || "").localeCompare(b.naam || "", "nl"));

      const rows = metingenSnap.docs.map(d => {
        const data = d.data();
        return {
          id: d.id,
          klant: data.klant || "",
          trajectId: data.trajectId || "",
          trajectNaam: data.trajectNaam || "",
          type: data.type || "Meting",
          datum: data.datum || "",
          respondenten: data.respondenten || 0,
          scores: data.scores || {},
          status: data.status || "Compleet",
          aangemaakt_op: data.aangemaakt_op || null,
        };
      }).sort((a,b) => {
        const ad = a.aangemaakt_op?.seconds || 0;
        const bd = b.aangemaakt_op?.seconds || 0;
        return bd - ad;
      });

      setVragenlijsten(trajecten);
      setMetingen(rows);
    } catch (err) {
      console.error("Laden metingen mislukt:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { laadData(); }, []);

  const kiesTraject = (trajectId) => {
    const traject = vragenlijsten.find(v => v.id === trajectId);
    setNieuw(n => ({
      ...n,
      trajectId,
      trajectNaam: traject?.naam || "",
      klant: traject?.klant || n.klant,
    }));
  };

  const slaOp = async () => {
    if (!nieuw.klant || !nieuw.datum) return;
    setOpslaan(true);
    try {
      const payload = {
        klant: nieuw.klant,
        trajectId: nieuw.trajectId || null,
        trajectNaam: nieuw.trajectNaam || null,
        type: nieuw.type || "Meting",
        datum: nieuw.datum,
        respondenten: parseInt(nieuw.respondenten) || 0,
        scores: Object.fromEntries(
          pijlerNamen.map(p => [p, nieuw.scores[p] === undefined || nieuw.scores[p] === "" ? null : parseFloat(nieuw.scores[p])])
        ),
        status: "Compleet",
        aangemaakt_op: serverTimestamp(),
      };
      const ref = await addDoc(collection(db, "metingen"), payload);
      setMetingen(prev => [{ id: ref.id, ...payload }, ...prev]);
      setNieuw({ klant:"", trajectId:"", trajectNaam:"", type:"T1 Meting", datum:"", respondenten:"", scores:{} });
      setShowForm(false);
    } catch (err) {
      console.error("Opslaan meting mislukt:", err);
    } finally {
      setOpslaan(false);
    }
  };

  const verwijderMeting = async () => {
    if (!teVerwijderen) return;
    setVerwijderen(true);
    try {
      await addDoc(collection(db, "prullenbak"), {
        original_id: teVerwijderen.id,
        bron_collectie: "metingen",
        naam: `${teVerwijderen.klant || ""} — ${teVerwijderen.type || "Meting"}`,
        klant: teVerwijderen.klant || "",
        type: "meting",
        trajectId: teVerwijderen.trajectId || null,
        trajectNaam: teVerwijderen.trajectNaam || null,
        datum: teVerwijderen.datum || "",
        respondenten: teVerwijderen.respondenten || 0,
        scores: teVerwijderen.scores || {},
        status: teVerwijderen.status || "",
        verwijderd_op: serverTimestamp(),
        verwijderd_op_ms: Date.now(),
      });
      await updateDoc(doc(db, "metingen", teVerwijderen.id), {
        verwijderd: true,
        status: "Verwijderd",
      });
      setMetingen(prev => prev.filter(m => m.id !== teVerwijderen.id));
      if (selected?.id === teVerwijderen.id) setSelected(null);
      setTeVerwijderen(null);
    } catch (err) {
      console.error("Verwijderen meting mislukt:", err);
    } finally {
      setVerwijderen(false);
    }
  };

  if (loading) return <div style={{color:ADM.muted,padding:20}}>Laden...</div>;

  return (
    <div>
      {/* BEVESTIGINGSDIALOOG VERWIJDEREN */}
      {teVerwijderen && (
        <div style={{position:"fixed",inset:0,zIndex:1000,background:"rgba(13,27,42,0.85)",
          backdropFilter:"blur(6px)",display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
          <div style={{background:ADM.navy,border:`1px solid ${ADM.border}`,borderRadius:16,
            padding:"32px",maxWidth:420,width:"100%",boxShadow:"0 40px 100px rgba(0,0,0,0.6)"}}>
            <div style={{fontSize:32,marginBottom:16,textAlign:"center",color:ADM.orange}}><Icoon naam="prullenbak" /></div>
            <div style={{fontSize:17,fontWeight:700,color:ADM.white,marginBottom:8,textAlign:"center"}}>
              Meting verwijderen?
            </div>
            <div style={{fontSize:13,color:ADM.muted,lineHeight:1.65,marginBottom:16,textAlign:"center"}}>
              <strong style={{color:ADM.white}}>{teVerwijderen.klant} — {teVerwijderen.type}</strong>
              <br/>
              <span style={{fontSize:12}}><Icoon naam="kalender" style={{marginRight:4}} />{teVerwijderen.datum}</span>
            </div>
            <div style={{fontSize:12,color:ADM.orange,background:"rgba(243,156,18,0.1)",
              padding:"10px 14px",borderRadius:8,marginBottom:20,textAlign:"center"}}>
              De meting wordt naar de prullenbak verplaatst en kan daar worden hersteld.
            </div>
            <div style={{display:"flex",gap:10}}>
              <button onClick={()=>setTeVerwijderen(null)}
                style={{flex:1,background:"none",color:ADM.muted,border:`1px solid ${ADM.border}`,
                  borderRadius:8,padding:"11px",fontSize:13,cursor:"pointer"}}>
                Annuleer
              </button>
              <button onClick={verwijderMeting} disabled={verwijderen}
                style={{flex:1,background:ADM.red,color:"#ffffff",border:"none",
                  borderRadius:8,padding:"11px",fontWeight:700,fontSize:13,
                  cursor:verwijderen?"wait":"pointer"}}>
                {verwijderen ? "Verwijderen..." : "Ja, verwijder"}
              </button>
            </div>
          </div>
        </div>
      )}

      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
        <div style={{fontSize:13,color:ADM.muted}}>{metingen.length} meting(en) · {vragenlijsten.length} traject(en) beschikbaar</div>
        <button onClick={()=>setShowForm(!showForm)}
          style={{background:ADM.teal,color:ADM.navyDeep,border:"none",borderRadius:8,padding:"9px 18px",fontWeight:700,fontSize:13,cursor:"pointer"}}>
          + Nieuwe meting
        </button>
      </div>

      {showForm && (
        <div style={{background:ADM.navy,border:`1px solid ${ADM.teal}`,borderRadius:12,padding:"24px",marginBottom:20}}>
          <div style={{fontWeight:600,color:ADM.white,marginBottom:16}}>Nieuwe meting invoeren</div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:16}}>
            <div>
              <div style={{fontSize:11,color:ADM.muted,textTransform:"uppercase",letterSpacing:"1px",marginBottom:5}}>Koppel aan traject</div>
              <select
                value={nieuw.trajectId}
                onChange={e=>kiesTraject(e.target.value)}
                style={{width:"100%",background:"rgba(255,255,255,0.05)",border:`1px solid ${ADM.border}`,borderRadius:8,padding:"10px 12px",color:ADM.white,fontSize:13,outline:"none",boxSizing:"border-box"}}
              >
                <option value="" style={{color:"#111"}}>Geen traject geselecteerd</option>
                {vragenlijsten.map(v => (
                  <option key={v.id} value={v.id} style={{color:"#111"}}>
                    {v.naam} — {v.klant}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div style={{fontSize:11,color:ADM.muted,textTransform:"uppercase",letterSpacing:"1px",marginBottom:5}}>Klant</div>
              <input
                value={nieuw.klant}
                onChange={e=>setNieuw(n=>({...n, klant:e.target.value}))}
                style={{width:"100%",background:"rgba(255,255,255,0.05)",border:`1px solid ${ADM.border}`,borderRadius:8,padding:"9px 12px",color:ADM.white,fontSize:13,outline:"none",boxSizing:"border-box"}}
              />
            </div>

            {[["type","Type meting"],["datum","Datum"],["respondenten","Respondenten"]].map(([k,l])=>(
              <div key={k}>
                <div style={{fontSize:11,color:ADM.muted,textTransform:"uppercase",letterSpacing:"1px",marginBottom:5}}>{l}</div>
                <input value={nieuw[k]} onChange={e=>setNieuw(n=>({...n,[k]:e.target.value}))}
                  style={{width:"100%",background:"rgba(255,255,255,0.05)",border:`1px solid ${ADM.border}`,borderRadius:8,padding:"9px 12px",color:ADM.white,fontSize:13,outline:"none",boxSizing:"border-box"}}/>
              </div>
            ))}
          </div>

          {nieuw.trajectNaam && (
            <div style={{fontSize:12,color:ADM.teal,marginBottom:16,background:"rgba(15,118,110,0.10)",padding:"10px 12px",borderRadius:8}}>
              Gekoppeld traject: <strong>{nieuw.trajectNaam}</strong>
            </div>
          )}

          <div style={{marginBottom:16}}>
            <div style={{fontSize:11,color:ADM.muted,textTransform:"uppercase",letterSpacing:"1px",marginBottom:10}}>Scores per pijler</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              {pijlerNamen.map(p=>(
                <div key={p} style={{display:"flex",alignItems:"center",gap:10}}>
                  <div style={{fontSize:12,color:ADM.text,flex:1}}>{p}</div>
                  <input
                    type="number"
                    min="1"
                    max="5"
                    step="0.1"
                    value={nieuw.scores[p] || ""}
                    onChange={e=>setNieuw(n=>({...n,scores:{...n.scores,[p]:e.target.value}}))}
                    style={{width:64,background:"rgba(255,255,255,0.05)",border:`1px solid ${ADM.border}`,borderRadius:8,padding:"8px 10px",color:ADM.white,fontSize:13,outline:"none",textAlign:"center"}}
                  />
                </div>
              ))}
            </div>
          </div>

          <div style={{marginBottom:16}}>
            <div style={{fontSize:11,color:ADM.muted,textTransform:"uppercase",letterSpacing:"1px",marginBottom:5}}>Type scan</div>
            <select
              value={nieuw.scanType || "algemeen"}
              onChange={e=>setNieuw(n=>({...n, scanType:e.target.value}))}
              style={{width:"100%",background:"rgba(255,255,255,0.05)",border:`1px solid ${ADM.border}`,borderRadius:8,padding:"10px 12px",color:ADM.white,fontSize:13,outline:"none",boxSizing:"border-box"}}
            >
              <option value="medewerkers" style={{color:"#111"}}>Medewerkersscan</option>
              <option value="management" style={{color:"#111"}}>Managementscan</option>
            </select>
            <div style={{fontSize:12,color:ADM.muted,lineHeight:1.6,marginTop:8}}>
              Kies hier of je de medewerkersscan of de managementscan wilt versturen.
            </div>
          </div>

          <div style={{display:"flex",gap:10}}>
            <button onClick={slaOp} disabled={opslaan}
              style={{background:ADM.teal,color:ADM.navyDeep,border:"none",borderRadius:8,padding:"9px 20px",fontWeight:700,fontSize:13,cursor:opslaan?"wait":"pointer"}}>
              {opslaan ? "Opslaan..." : "Opslaan"}
            </button>
            <button onClick={()=>setShowForm(false)}
              style={{background:"none",color:ADM.muted,border:`1px solid ${ADM.border}`,borderRadius:8,padding:"9px 20px",fontSize:13,cursor:"pointer"}}>
              Annuleer
            </button>
          </div>
        </div>
      )}

      <div style={{display:"flex",flexDirection:"column",gap:14}}>
        {metingen.map(m=>(
          <div key={m.id} style={{background:ADM.navy,border:`1px solid ${selected?.id===m.id?ADM.teal:ADM.border}`,borderRadius:12,overflow:"hidden"}}>
            <div style={{padding:"18px 22px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:12}}>
              <div style={{flex:1,minWidth:0,cursor:"pointer"}} onClick={()=>setSelected(selected?.id===m.id?null:m)}>
                <div style={{fontWeight:600,color:ADM.white,fontSize:15}}>{m.klant} — {m.type}</div>
                <div style={{fontSize:12,color:ADM.muted,marginTop:3}}>
                  <Icoon naam="kalender" style={{marginRight:4}} />{m.datum} · {m.respondenten} respondenten{m.trajectNaam ? ` · gekoppeld aan ${m.trajectNaam}` : ""}
                </div>
              </div>
              <div style={{display:"flex",alignItems:"center",gap:10,flexShrink:0}}>
                <div style={{fontSize:24,fontWeight:700,color:gemScore(m.scores)!=="—" ? scoreColor(parseFloat(gemScore(m.scores))) : ADM.muted}}>
                  {gemScore(m.scores)}
                </div>
                <button
                  onClick={(e)=>{ e.stopPropagation(); setTeVerwijderen(m); }}
                  title="Verwijder meting"
                  style={{background:"rgba(231,76,60,0.10)",color:ADM.red,border:`1px solid rgba(231,76,60,0.24)`,
                    borderRadius:7,padding:"6px 10px",fontSize:12,fontWeight:700,cursor:"pointer",flexShrink:0}}>
                  <Icoon naam="prullenbak" titel="Verwijderen" />
                </button>
                <span style={{fontSize:12,color:ADM.teal,cursor:"pointer"}} onClick={()=>setSelected(selected?.id===m.id?null:m)}>
                  {selected?.id===m.id?"▲":"▼"}
                </span>
              </div>
            </div>
            {selected?.id===m.id && (
              <div style={{borderTop:`1px solid ${ADM.border}`,padding:"16px 22px"}}>
                {m.trajectNaam && (
                  <div style={{fontSize:12,color:ADM.teal,marginBottom:12,background:"rgba(15,118,110,0.10)",padding:"10px 12px",borderRadius:8}}>
                    Trajectkoppeling: <strong>{m.trajectNaam}</strong>
                  </div>
                )}
                {pijlerNamen.map(p=>(
                  <div key={p} style={{display:"flex",alignItems:"center",gap:12,marginBottom:10}}>
                    <div style={{fontSize:13,color:ADM.text,width:220,flexShrink:0}}>{p}</div>
                    <div style={{flex:1,height:8,background:"rgba(255,255,255,0.07)",borderRadius:4,overflow:"hidden"}}>
                      <div style={{height:"100%",borderRadius:4,width:`${(((m.scores||{})[p]||0)/5)*100}%`,background:((m.scores||{})[p]||0)>0?scoreColor((m.scores||{})[p]):ADM.border}}/>
                    </div>
                    <div style={{fontSize:14,fontWeight:700,color:((m.scores||{})[p]||0)>0?scoreColor((m.scores||{})[p]):ADM.muted,width:30,textAlign:"right"}}>
                      {((m.scores||{})[p] ?? "—")}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
        {metingen.length === 0 && (
          <div style={{color:ADM.muted,fontSize:14,padding:20,textAlign:"center",lineHeight:1.7}}>
            Nog geen metingen opgeslagen. Na een eerste ingevulde scan wordt automatisch een T0-meting aangemaakt. Je kunt daarnaast ook handmatig een nieuw meetmoment toevoegen.
          </div>
        )}
      </div>
    </div>
  );
}


const BASISSCAN_DOMEIN_UITLEG = {
  "Veiligheid en leiderschap": "Meet of teamleden zich durven uitspreken, fouten bespreekbaar kunnen maken en zich gesteund voelen door de leidinggevende.",
  "Beleving van verandering": "Meet hoe het team veranderingen ervaart: is er duidelijkheid over het waarom, voelt het team zich meegenomen en is er vertrouwen in de richting?",
  "Energie en motivatie": "Meet waar het team energie van krijgt en wat energie kost: werkplezier, motivatie, werkdruk en de balans daartussen.",
  "Verbeteren en leren": "Meet of het team leert van fouten, ruimte ervaart om te experimenteren en verbeteringen ook echt vasthoudt.",
};

// Gedeelde rapportbouwer voor de basisscan: gebruikt door de Rapportages-tab,
// de Klanten-tab en het automatisch publiceren naar het klantportaal.
function bouwBasisscanRapportHtml(lijst, resp) {
  const pijlerKleuren = ["#5A8C3C", "#3A7DBF", "#E8821A", "#6B4E9E"];
  const pijlerNamen   = ["Veiligheid en leiderschap", "Beleving van verandering", "Energie en motivatie", "Verbeteren en leren"];
  const stellingen  = lijst.stellingen || DEFAULT_STELLINGEN;
  const teamleden   = resp.filter(a => a.rol === "Teamlid");
  const management  = resp.filter(a => a.rol === "Leidinggevende");

  const gemVoor = (pi, subset) => {
    const ids = stellingen.filter(s => s.pijler === pi && s.type === "schaal").map(s => s.id);
    const vals = subset.flatMap(a => ids.map(id => a.antwoorden?.[id]).filter(v => v !== undefined && v !== null && v !== ""));
    return vals.length ? vals.reduce((s, v) => s + parseFloat(v), 0) / vals.length : null;
  };
  const scoreKleurHex = s => !s || isNaN(s) ? "#aaa" : s >= 4 ? "#2ecc71" : s >= 3 ? "#f39c12" : "#e74c3c";

  const scores = pijlerNamen.map((naam, i) => {
    const totaal = gemVoor(i, resp);
    const team   = gemVoor(i, teamleden);
    const mgmt   = gemVoor(i, management);
    const gap    = (team !== null && mgmt !== null) ? (mgmt - team) : null;
    return { naam, kleur: pijlerKleuren[i], totaal, team, mgmt, gap };
  });

  const openAntwoorden = pijlerNamen.map((naam, pi) => {
    const openStellingen = stellingen.filter(s => s.pijler === pi && s.type === "open");
    const antw = openStellingen.flatMap(s =>
      resp.map(a => a.antwoorden?.[s.id]).filter(v => v && v.trim().length > 3)
    );
    return { naam, kleur: pijlerKleuren[pi], vraag: openStellingen[0]?.tekst || "", antwoorden: antw };
  });

  const scanLabel = lijst.trajectRol === "medewerkers" ? "Medewerkersscan"
    : lijst.trajectRol === "management" ? "Managerscan" : "";
  const rolSlug = lijst.trajectRol === "medewerkers" ? "medewerkers"
    : lijst.trajectRol === "management" ? "manager" : "";

  const now   = new Date();
  const datum = now.toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" });
  const slug  = t => String(t || "").toLowerCase().replace(/\s+/g, "-");
  const bestandsnaam = ["rapportage", rolSlug, slug(lijst.klant), slug(lijst.naam)].filter(Boolean).join("-");

  const scoreRij = (label, score, kleur) => score !== null ? `
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:6px;">
      <div style="font-size:12px;color:${kleur};font-weight:600;width:130px;flex-shrink:0;">${label}</div>
      <div style="flex:1;height:10px;background:#f0f0f0;border-radius:5px;overflow:hidden;">
        <div style="height:100%;border-radius:5px;background:${kleur};width:${(score/5)*100}%;"></div>
      </div>
      <div style="font-size:14px;font-weight:700;color:${kleur};width:32px;text-align:right;">${score.toFixed(1)}</div>
    </div>` : "";

  const html = `<!DOCTYPE html>
<html lang="nl">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <title>${bestandsnaam}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Segoe UI', Arial, sans-serif; background: #f7f9fc; color: #1a1a2e; }
    .header { background: #0D1B2A; color: white; padding: 40px 60px; position: relative; overflow: hidden; }
    .header-bar { display: flex; height: 6px; margin-bottom: 32px; }
    .header-bar div { flex: 1; }
    .header h1 { font-size: 28px; font-weight: 700; margin-bottom: 6px; }
    .header p  { font-size: 14px; color: rgba(255,255,255,0.6); }
    .header .meta { display: flex; gap: 32px; margin-top: 20px; flex-wrap: wrap; }
    .header .meta-item { font-size: 12px; color: rgba(255,255,255,0.5); text-transform: uppercase; letter-spacing: 1px; }
    .header .meta-item span { display: block; font-size: 15px; color: white; font-weight: 600; margin-top: 2px; text-transform: none; letter-spacing: 0; }
    .content { max-width: 900px; margin: 0 auto; padding: 40px 40px; }
    .section { background: white; border-radius: 12px; padding: 28px; margin-bottom: 24px; box-shadow: 0 2px 12px rgba(0,0,0,0.06); }
    .section-title { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; color: #00A896; margin-bottom: 18px; }
    .pijler-card { border-radius: 10px; padding: 22px; margin-bottom: 16px; border: 1px solid #eee; }
    .pijler-naam { font-size: 16px; font-weight: 700; margin-bottom: 14px; }
    .gap-badge { display: inline-block; font-size: 11px; font-weight: 700; padding: 3px 10px; border-radius: 20px; margin-left: 10px; }
    .open-item { background: #f7f9fc; border-radius: 8px; padding: 12px 16px; margin-bottom: 8px; font-size: 13px; line-height: 1.6; color: #444; border-left: 3px solid; }
    .samenvatting-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .sum-card { border-radius: 10px; padding: 20px; text-align: center; }
    .sum-score { font-size: 36px; font-weight: 700; margin: 8px 0 4px; }
    .sum-label { font-size: 12px; opacity: 0.75; }
    .footer { text-align: center; padding: 32px; color: #aaa; font-size: 12px; }
    @media print { body { background: white; } .content { padding: 20px; } }
  </style>
</head>
<body>
  <div class="header">
    <div class="header-bar">
      <div style="background:#5A8C3C;"></div>
      <div style="background:#3A7DBF;"></div>
      <div style="background:#E8821A;"></div>
      <div style="background:#6B4E9E;"></div>
    </div>
    <div style="font-size:11px;color:#00A896;font-weight:700;letter-spacing:2px;text-transform:uppercase;margin-bottom:10px;">
      Het Teamkompas — Rapportage${scanLabel ? ` ${scanLabel.toLowerCase()}` : ""}
    </div>
    <h1>${lijst.naam}</h1>
    <p>${lijst.klant}${scanLabel ? ` · ${scanLabel}` : ""}</p>
    <div class="meta">
      <div class="meta-item">Datum<span>${datum}</span></div>
      ${scanLabel ? `<div class="meta-item">Scantype<span>${scanLabel}</span></div>` : ""}
      <div class="meta-item">Respondenten<span>${resp.length}</span></div>
      <div class="meta-item">Teamleden<span>${teamleden.length}</span></div>
      <div class="meta-item">Leidinggevenden<span>${management.length}</span></div>
    </div>
  </div>

  <div class="content">

    <!-- SAMENVATTING -->
    <div class="section">
      <div class="section-title">Samenvatting per domein</div>
      <div class="samenvatting-grid">
        ${scores.map(s => `
        <div class="sum-card" style="background:${s.kleur}18;border:1px solid ${s.kleur}33;">
          <div style="font-size:11px;font-weight:700;color:${s.kleur};letter-spacing:1px;text-transform:uppercase;">${s.naam}</div>
          <div style="font-size:11.5px;color:#5b6775;line-height:1.55;margin-top:6px;text-align:left;">${BASISSCAN_DOMEIN_UITLEG[s.naam] || ""}</div>
          <div class="sum-score" style="color:${s.totaal ? scoreKleurHex(s.totaal) : '#aaa'};">${s.totaal ? s.totaal.toFixed(1) : "—"}</div>
          <div class="sum-label" style="color:${s.kleur};">Gemiddeld (schaal 1–5)</div>
        </div>`).join("")}
      </div>
    </div>

    <!-- GAP ANALYSE -->
    ${teamleden.length > 0 && management.length > 0 ? `
    <div class="section">
      <div class="section-title">Gap-analyse: team vs. leidinggevenden</div>
      ${scores.map(s => {
        const gap = s.gap;
        const gapKleur = gap === null ? "#aaa" : Math.abs(gap) >= 1.5 ? "#e74c3c" : Math.abs(gap) >= 0.8 ? "#f39c12" : "#2ecc71";
        const gapLabel = gap === null ? "" : Math.abs(gap) >= 1.5 ? "Grote kloof" : Math.abs(gap) >= 0.8 ? "Merkbaar verschil" : "Kleine kloof";
        return `
        <div class="pijler-card">
          <div class="pijler-naam" style="color:${s.kleur};">
            ${s.naam}
            ${gap !== null ? `<span class="gap-badge" style="background:${gapKleur}22;color:${gapKleur};">
              ${gap > 0 ? "+" : ""}${gap.toFixed(1)} — ${gapLabel}
            </span>` : ""}
          </div>
          ${scoreRij("Team", s.team, "#5A8C3C")}
          ${scoreRij("Leidinggevenden", s.mgmt, "#6B4E9E")}
        </div>`;
      }).join("")}
    </div>` : ""}

    <!-- OPEN ANTWOORDEN -->
    <div class="section">
      <div class="section-title">Open antwoorden per domein</div>
      ${openAntwoorden.map(p => p.antwoorden.length > 0 ? `
      <div style="margin-bottom:24px;">
        <div style="font-size:14px;font-weight:700;color:${p.kleur};margin-bottom:6px;">${p.naam}</div>
        <div style="font-size:12px;color:#888;margin-bottom:10px;font-style:italic;">${p.vraag}</div>
        ${p.antwoorden.map(a => `
        <div class="open-item" style="border-color:${p.kleur};">${a}</div>`).join("")}
      </div>` : "").join("")}
      ${openAntwoorden.every(p => p.antwoorden.length === 0) ?
        `<div style="color:#aaa;font-size:13px;">Nog geen open antwoorden beschikbaar.</div>` : ""}
    </div>

    <div class="section" style="background:#0D1B2A;color:white;">
      <div style="font-size:11px;color:#00A896;font-weight:700;letter-spacing:2px;text-transform:uppercase;margin-bottom:10px;">Over deze rapportage</div>
      <p style="font-size:13px;line-height:1.7;color:rgba(255,255,255,0.65);">
        Deze rapportage is gegenereerd op basis van de ingevulde teamscans via Het Teamkompas.
        Bij het invullen zijn geen namen en e-mailadressen vastgelegd; antwoorden zijn samengevoegd op teamniveau. Scores zijn gebaseerd op een schaal van 1 tot 5.
        Een score van 4 of hoger duidt op een sterke positie; tussen 3 en 4 is er ruimte voor verbetering;
        onder de 3 verdient het domein prioritaire aandacht.
      </p>
    </div>

    <!-- BIJLAGE: DE GESTELDE VRAGEN -->
    <div class="section" style="page-break-before: always;">
      <div class="section-title">Bijlage — De gestelde vragen</div>
      <p style="font-size:13px;color:#6B7A8D;line-height:1.7;margin-bottom:20px;">
        Hieronder staan per domein de stellingen zoals ze in deze scan zijn voorgelegd.
        Elke stelling is beantwoord op een schaal van 1 (helemaal oneens) tot 5 (helemaal eens).
        Vragen gemarkeerd met <em>(open vraag)</em> zijn met eigen woorden beantwoord; die antwoorden staan eerder in dit rapport.
      </p>
      ${pijlerNamen.map((naam, pi) => {
        const schaal = stellingen.filter(s => s.pijler === pi && s.type === "schaal");
        const open   = stellingen.filter(s => s.pijler === pi && s.type === "open");
        if (!schaal.length && !open.length) return "";
        return `
        <div style="margin-bottom:24px;">
          <div style="font-size:14px;font-weight:700;color:${pijlerKleuren[pi]};margin-bottom:4px;">${naam}</div>
          <div style="font-size:12px;color:#6B7A8D;line-height:1.6;margin-bottom:8px;">${BASISSCAN_DOMEIN_UITLEG[naam] || ""}</div>
          <ol style="margin:0;padding-left:22px;">
            ${schaal.map(s => `<li style="font-size:12.5px;color:#444;line-height:1.7;margin-bottom:4px;">${s.tekst}</li>`).join("")}
            ${open.map(s => `<li style="font-size:12.5px;color:#444;line-height:1.7;margin-bottom:4px;"><em>${s.tekst}</em> <span style="color:#999;">(open vraag)</span></li>`).join("")}
          </ol>
        </div>`;
      }).join("")}
      ${(() => {
        const rest = stellingen.filter(s => s.pijler > 3);
        if (!rest.length) return "";
        const restSchaal = rest.filter(s => s.type === "schaal");
        const restOpen   = rest.filter(s => s.type === "open");
        return `
        <div style="margin-bottom:8px;">
          <div style="font-size:14px;font-weight:700;color:#0F766E;margin-bottom:4px;">Samenwerking, communicatie en richting</div>
          <div style="font-size:12px;color:#6B7A8D;line-height:1.6;margin-bottom:8px;">Meet hoe teamleden samenwerken, of het onderlinge gesprek open is, en of het team de koers kent en zich daarbij betrokken voelt.</div>
          <ol style="margin:0;padding-left:22px;">
            ${restSchaal.map(s => `<li style="font-size:12.5px;color:#444;line-height:1.7;margin-bottom:4px;">${s.tekst}</li>`).join("")}
            ${restOpen.map(s => `<li style="font-size:12.5px;color:#444;line-height:1.7;margin-bottom:4px;"><em>${s.tekst}</em> <span style="color:#999;">(open vraag)</span></li>`).join("")}
          </ol>
        </div>`;
      })()}
    </div>

  </div>
  <div class="footer">
    © ${now.getFullYear()} Het Teamkompas · mijnteamkompas.nl · Vertrouwelijk — alleen voor intern gebruik
  </div>
</body>
</html>`;

  return { html, bestandsnaam, scanLabel };
}

// Opent een rapport in een nieuw venster en start automatisch de printdialoog,
// zodat de gebruiker het direct als PDF kan opslaan (bestandsnaam = documenttitel).
function openRapportAlsPdf(html) {
  const printHtml = html.replace("</body>", `<script>window.addEventListener('load',function(){setTimeout(function(){window.print();},600);});</` + `script></body>`);
  const blob = new Blob([printHtml], { type: "text/html;charset=utf-8" });
  const url  = URL.createObjectURL(blob);
  window.open(url, "_blank");
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

function downloadHtmlRapport(filename, html) {
  const pdfNaam = filename.replace(/\.html$/i, ".pdf");

  const printHtml = html.replace(
    "</body>",
    `
      <script>
        window.addEventListener("load", function () {
          document.title = ${JSON.stringify(pdfNaam)};
          setTimeout(function () {
            window.print();
          }, 500);
        });
      </script>
    </body>`
  );

  const blob = new Blob([printHtml], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  window.open(url, "_blank", "noopener,noreferrer");
}

function standaardRapportHeader({ titel, klant, instrument, respondenten, datum }) {
  return `
  <div class="header">
    <div class="header-bar">
      <div style="background:#5A8C3C;"></div>
      <div style="background:#3A7DBF;"></div>
      <div style="background:#E8821A;"></div>
      <div style="background:#6B4E9E;"></div>
    </div>
    <div style="font-size:11px;color:#0F766E;font-weight:700;letter-spacing:2px;text-transform:uppercase;margin-bottom:10px;">Mijn Teamkompas — Rapportage</div>
    <h1>${titel}</h1>
    <p>${klant}</p>
    <div style="display:flex;gap:32px;margin-top:20px;flex-wrap:wrap;">
      <div><div class="label" style="color:rgba(255,255,255,0.5)">Datum</div><div style="font-size:15px;font-weight:600">${datum}</div></div>
      <div><div class="label" style="color:rgba(255,255,255,0.5)">Respondenten</div><div style="font-size:15px;font-weight:600">${respondenten}</div></div>
      <div><div class="label" style="color:rgba(255,255,255,0.5)">Instrument</div><div style="font-size:15px;font-weight:600">${instrument}</div></div>
    </div>
  </div>`;
}

function standaardRapportCss() {
  return `
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Segoe UI',Arial,sans-serif;background:#f7f9fc;color:#1a1a2e}
.header{background:#0D1B2A;color:white;padding:40px 60px}
.header-bar{display:flex;height:6px;margin-bottom:28px}
.header-bar div{flex:1}
.header h1{font-size:28px;font-weight:700;margin-bottom:6px}
.header p{font-size:14px;color:rgba(255,255,255,0.6)}
.content{max-width:920px;margin:0 auto;padding:40px}
.section{background:white;border-radius:12px;padding:28px;margin-bottom:24px;box-shadow:0 2px 12px rgba(0,0,0,0.06)}
.section-title{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:#0F766E;margin-bottom:18px}
.card{border:1px solid #e8edf3;border-radius:10px;padding:18px 20px;margin-bottom:12px}
.kpi-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.kpi{border-radius:10px;padding:18px;text-align:center}
.kpi .value{font-size:34px;font-weight:700;line-height:1;margin-top:8px}
.label{font-size:11px;text-transform:uppercase;letter-spacing:1px;opacity:.75}
.badge{display:inline-block;font-size:11px;font-weight:700;padding:4px 10px;border-radius:20px}
.footer{text-align:center;padding:32px;color:#aaa;font-size:12px}
.split{display:grid;grid-template-columns:1fr 1fr;gap:14px}
@media print { body{background:white} .content{padding:20px} }
</style>`;
}

function scoreGemiddeldeVoorIds(antwoorden, ids) {
  const vals = antwoorden.flatMap(a => ids.map(id => a.antwoorden?.[id]).filter(v => v !== undefined && v !== null));
  return vals.length ? (vals.reduce((x,y)=>x+parseFloat(y),0) / vals.length) : null;
}

function kleurVoorSecureBase(label) {
  if (label === "Excellentie") return "#2ecc71";
  if (label === "Kracht") return "#86efac";
  if (label === "Ontwikkelpunt") return "#f39c12";
  if (label === "Aandachtspunt") return "#e74c3c";
  return "#6B7A8D";
}

function kleurVoorVerbeterenLeren(label) {
  if (label === "Volwassen") return "#2ecc71";
  if (label === "Ontwikkelend") return "#86efac";
  if (label === "Lerend") return "#f39c12";
  if (label === "Beginner") return "#e74c3c";
  return "#6B7A8D";
}

function kleurVoorBeleving(label) {
  if (label?.startsWith("Blauw")) return "#3A7DBF";
  if (label?.startsWith("Groen")) return "#2ecc71";
  if (label?.startsWith("Oranje")) return "#f39c12";
  if (label?.startsWith("Rood")) return "#e74c3c";
  return "#6B7A8D";
}

function genereerRapportVeiligheidLeiderschap(lijst, antwoorden) {
  const stellingen = lijst.stellingen || VEILIGHEID_LEIDERSCHAP_STELLINGEN;
  const dimensies = getVeiligheidLeiderschapDimensies(stellingen).map((d) => {
    const totaalGem = scoreGemiddeldeVoorIds(antwoorden, d.vragen.map(v => v.id));
    const totaal = totaalGem !== null ? Math.round(totaalGem * 3) : null;
    const interpretatie = totaal !== null ? interpretVeiligheidLeiderschapScore(totaal) : null;
    return { ...d, totaal, interpretatie };
  });

  const now = new Date();
  const datum = now.toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" });
  const gemiddelde = dimensies.filter(d=>d.totaal!==null).reduce((s,d)=>s+d.totaal,0) / Math.max(1, dimensies.filter(d=>d.totaal!==null).length);

  const html = `<!DOCTYPE html><html lang="nl"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>Rapportage — ${lijst.naam}</title>${standaardRapportCss()}</head><body>
  ${standaardRapportHeader({ titel: lijst.naam, klant: lijst.klant, instrument: "Veiligheid en leiderschap", respondenten: antwoorden.length, datum })}
  <div class="content">
    <div class="section">
      <div class="section-title">Samenvatting</div>
      <div class="kpi-grid">
        <div class="kpi" style="background:rgba(15,118,110,0.10);border:1px solid rgba(15,118,110,0.22)">
          <div class="label">Dimensies</div><div class="value" style="color:#0F766E">${dimensies.length}</div>
        </div>
        <div class="kpi" style="background:rgba(58,125,191,0.10);border:1px solid rgba(58,125,191,0.22)">
          <div class="label">Gem. dimensiescore</div><div class="value" style="color:#3A7DBF">${isFinite(gemiddelde)?gemiddelde.toFixed(1):"—"}</div>
        </div>
        <div class="kpi" style="background:rgba(46,204,113,0.10);border:1px solid rgba(46,204,113,0.22)">
          <div class="label">Respondenten</div><div class="value" style="color:#2ecc71">${antwoorden.length}</div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="section-title">Dimensiescores</div>
      ${dimensies.map((d) => {
        const kleur = kleurVoorSecureBase(d.interpretatie?.label);
        return `<div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:10px;">
            <div><div class="label" style="margin-bottom:4px">${d.code}</div><div style="font-size:16px;font-weight:700;color:#0D1B2A">${d.naam}</div></div>
            <div style="display:flex;align-items:center;gap:10px;"><div style="font-size:26px;font-weight:700;color:${kleur}">${d.totaal ?? "—"}</div>${d.interpretatie ? `<span class="badge" style="background:${kleur}18;color:${kleur}">${d.interpretatie.label}</span>` : ""}</div>
          </div>
          <div style="font-size:12px;line-height:1.65;color:#5b6775;background:#f7f9fc;padding:10px 12px;border-radius:8px;"><strong style="color:#1a1a2e">Aanbeveling:</strong> ${d.interpretatie?.advies || "Nog onvoldoende data voor interpretatie."}</div>
        </div>`;
      }).join("")}
    </div>

    <div class="section">
      <div class="section-title">Reflectievragen</div>
      ${VEILIGHEID_LEIDERSCHAP_REFLECTIEVRAGEN.map((q, i) => `<div style="background:#f7f9fc;border-radius:8px;padding:12px 14px;margin-bottom:10px;font-size:13px;line-height:1.65;color:#394150;">${i+1}. ${q}</div>`).join("")}
    </div>
  </div>
  <div class="footer">© ${now.getFullYear()} Mijn Teamkompas · mijnteamkompas.nl · Vertrouwelijk — alleen voor intern gebruik</div></body></html>`;

  downloadHtmlRapport(`rapportage-veiligheid-en-leiderschap-${lijst.klant.toLowerCase().replace(/\s+/g, "-")}.html`, html);
}

function genereerRapportVerbeterenLeren(lijst, antwoorden) {
  const stellingen = lijst.stellingen || VERBETEREN_LEREN_STELLINGEN;
  const leidinggevendeAntwoorden = antwoorden.filter(a => a.rol === "Leidinggevende");
  const teamAntwoorden = antwoorden.filter(a => a.rol === "Teamlid");
  const dimensies = getVerbeterenLerenDimensies(stellingen);

  const codes = ["L1","L2","L3","L4","A1","A2","A3","A4"];
  const groepen = codes.map((code) => {
    const lDim = dimensies.find(d => d.code === code && d.doelgroep === "Leidinggevende");
    const tDim = dimensies.find(d => d.code === code && d.doelgroep === "Teamlid");
    const lTotaal = lDim ? Math.round((scoreGemiddeldeVoorIds(leidinggevendeAntwoorden, lDim.vragen.map(v=>v.id)) || 0) * 3) : null
    const tTotaal = tDim ? Math.round((scoreGemiddeldeVoorIds(teamAntwoorden, tDim.vragen.map(v=>v.id)) || 0) * 3) : null
    return {
      code,
      naam: lDim?.naam || tDim?.naam || code,
      leidinggevende: lTotaal,
      team: tTotaal,
      interpretLeiding: lTotaal ? interpretVerbeterenLerenScore(lTotaal) : null,
      interpretTeam: tTotaal ? interpretVerbeterenLerenScore(tTotaal) : null,
      verschil: lTotaal !== null && tTotaal !== null ? lTotaal - tTotaal : null,
    };
  });

  const now = new Date();
  const datum = now.toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" });

  const html = `<!DOCTYPE html><html lang="nl"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>Rapportage — ${lijst.naam}</title>${standaardRapportCss()}</head><body>
  ${standaardRapportHeader({ titel: lijst.naam, klant: lijst.klant, instrument: "Verbeteren en leren", respondenten: antwoorden.length, datum })}
  <div class="content">
    <div class="section">
      <div class="section-title">Vergelijking leidinggevende en team</div>
      ${groepen.map((g) => {
        const kleurL = kleurVoorVerbeterenLeren(g.interpretLeiding?.label);
        const kleurT = kleurVoorVerbeterenLeren(g.interpretTeam?.label);
        const verschilKleur = g.verschil !== null && Math.abs(g.verschil) > 3 ? "#f39c12" : "#86efac";
        return `<div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px;">
            <div><div class="label" style="margin-bottom:4px">${g.code}</div><div style="font-size:16px;font-weight:700;color:#0D1B2A">${g.naam}</div></div>
            ${g.verschil !== null ? `<span class="badge" style="background:${verschilKleur}18;color:${verschilKleur}">Verschil ${g.verschil>0?"+":""}${g.verschil}</span>` : ""}
          </div>
          <div class="split">
            <div style="background:#f7f9fc;border-radius:10px;padding:12px 14px;">
              <div class="label" style="margin-bottom:6px">Leidinggevende</div>
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;"><div style="font-size:24px;font-weight:700;color:${kleurL}">${g.leidinggevende ?? "—"}</div>${g.interpretLeiding ? `<span class="badge" style="background:${kleurL}18;color:${kleurL}">${g.interpretLeiding.label}</span>` : ""}</div>
              <div style="font-size:12px;line-height:1.6;color:#5b6775">${g.interpretLeiding?.advies || "Nog onvoldoende data."}</div>
            </div>
            <div style="background:#f7f9fc;border-radius:10px;padding:12px 14px;">
              <div class="label" style="margin-bottom:6px">Teamspiegel</div>
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;"><div style="font-size:24px;font-weight:700;color:${kleurT}">${g.team ?? "—"}</div>${g.interpretTeam ? `<span class="badge" style="background:${kleurT}18;color:${kleurT}">${g.interpretTeam.label}</span>` : ""}</div>
              <div style="font-size:12px;line-height:1.6;color:#5b6775">${g.interpretTeam?.advies || "Nog onvoldoende data."}</div>
            </div>
          </div>
        </div>`;
      }).join("")}
    </div>

    <div class="section">
      <div class="section-title">Reflectievragen</div>
      ${VERBETEREN_LEREN_REFLECTIEVRAGEN.map((q, i) => `<div style="background:#f7f9fc;border-radius:8px;padding:12px 14px;margin-bottom:10px;font-size:13px;line-height:1.65;color:#394150;">${i+1}. ${q}</div>`).join("")}
    </div>
  </div>
  <div class="footer">© ${now.getFullYear()} Mijn Teamkompas · mijnteamkompas.nl · Vertrouwelijk — alleen voor intern gebruik</div></body></html>`;

  downloadHtmlRapport(`rapportage-verbeteren-en-leren-${lijst.klant.toLowerCase().replace(/\s+/g, "-")}.html`, html);
}

function genereerRapportBelevingVerandering(lijst, antwoorden) {
  const stellingen = lijst.stellingen || BELEVING_VERANDERING_STELLINGEN;
  const dimensies = getBelevingVeranderingDimensies(stellingen).map((d) => {
    const totaal = Math.round((scoreGemiddeldeVoorIds(antwoorden, d.vragen.map(v=>v.id)) || 0) * 3);
    const interpretatie = interpretBelevingVeranderingScore(totaal);
    return { ...d, totaal, interpretatie };
  });

  const now = new Date();
  const datum = now.toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" });

  const html = `<!DOCTYPE html><html lang="nl"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>Rapportage — ${lijst.naam}</title>${standaardRapportCss()}</head><body>
  ${standaardRapportHeader({ titel: lijst.naam, klant: lijst.klant, instrument: "Beleving van verandering", respondenten: antwoorden.length, datum })}
  <div class="content">
    <div class="section">
      <div class="section-title">Dimensies van breinvriendelijk leiderschap</div>
      ${dimensies.map((d) => {
        const kleur = kleurVoorBeleving(d.interpretatie?.label);
        return `<div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:10px;">
            <div><div class="label" style="margin-bottom:4px">${d.code}</div><div style="font-size:16px;font-weight:700;color:#0D1B2A">${d.naam}</div></div>
            <div style="display:flex;align-items:center;gap:10px;"><div style="font-size:26px;font-weight:700;color:${kleur}">${d.totaal}</div><span class="badge" style="background:${kleur}18;color:${kleur}">${d.interpretatie?.label || ""}</span></div>
          </div>
          <div style="font-size:12px;line-height:1.65;color:#5b6775;background:#f7f9fc;padding:10px 12px;border-radius:8px;"><strong style="color:#1a1a2e">Betekenis & aanbeveling:</strong> ${d.interpretatie?.advies || "Nog onvoldoende data voor interpretatie."}</div>
        </div>`;
      }).join("")}
    </div>

    <div class="section">
      <div class="section-title">Reflectievragen</div>
      ${BELEVING_VERANDERING_REFLECTIEVRAGEN.map((q, i) => `<div style="background:#f7f9fc;border-radius:8px;padding:12px 14px;margin-bottom:10px;font-size:13px;line-height:1.65;color:#394150;">${i+1}. ${q}</div>`).join("")}
    </div>
  </div>
  <div class="footer">© ${now.getFullYear()} Mijn Teamkompas · mijnteamkompas.nl · Vertrouwelijk — alleen voor intern gebruik</div></body></html>`;

  downloadHtmlRapport(`rapportage-beleving-van-verandering-${lijst.klant.toLowerCase().replace(/\s+/g, "-")}.html`, html);
}


function genereerRapportEnergieMotivatie(lijst, antwoorden) {
  const stellingen = lijst.stellingen || ENERGIE_MOTIVATIE_STELLINGEN;
  const dimensiesMap = new Map();

  stellingen.forEach((s) => {
    if (!dimensiesMap.has(s.dimensieCode)) {
      dimensiesMap.set(s.dimensieCode, {
        code: s.dimensieCode,
        naam: s.dimensie,
        deel: s.deel,
        ids: [],
      });
    }
    dimensiesMap.get(s.dimensieCode).ids.push(s.id);
  });

  const dimensies = Array.from(dimensiesMap.values());

  const gemiddeldeVoorIds = (ids) => {
    const vals = antwoorden.flatMap(a => ids.map(id => a.antwoorden?.[id]).filter(v => v !== undefined && v !== null));
    return vals.length ? (vals.reduce((x,y)=>x+parseFloat(y),0) / vals.length) : null;
  };

  const scoreData = dimensies.map((d) => {
    const gem = gemiddeldeVoorIds(d.ids);
    const totaal = gem !== null ? Math.round(gem * 3) : null;
    const interpretatie = totaal !== null ? interpretEnergieMotivatieScore(d.code, totaal) : null;
    return { ...d, gem, totaal, interpretatie };
  });

  const somDeel = (prefix) => scoreData.filter(d => d.code.startsWith(prefix)).reduce((sum, d) => sum + (d.totaal || 0), 0);
  const totaalTaakeisen = somDeel("A");
  const totaalHulpbronnen = somDeel("B");
  const balans = totaalTaakeisen - totaalHulpbronnen;

  let balansTitel = "In balans";
  let balansTekst = "Gezonde situatie: eisen en hulpbronnen zijn in evenwicht. Bewaken en onderhouden.";
  let balansKleur = "#2ecc71";
  if (balans < -20) {
    balansTitel = "Sterk negatief";
    balansTekst = "Hulpbronnen domineren. Zeer gunstig: medewerkers hebben ruime buffers om eisen op te vangen. Kans op bevlogenheid is hoog.";
    balansKleur = "#2ecc71";
  } else if (balans >= -20 && balans <= 0) {
    balansTitel = "In balans";
    balansTekst = "Gezonde situatie: eisen en hulpbronnen zijn in evenwicht. Bewaken en onderhouden.";
    balansKleur = "#86efac";
  } else if (balans > 0 && balans <= 20) {
    balansTitel = "Lichte onbalans";
    balansTekst = "Eisen beginnen hulpbronnen te overtreffen. Tijdig ingrijpen is raadzaam.";
    balansKleur = "#f39c12";
  } else if (balans > 20) {
    balansTitel = "Taakeisen domineren";
    balansTekst = "Risicosituatie: hoog risico op uitputting en uitval. Direct aandacht vereist voor vermindering van eisen of versterking van hulpbronnen.";
    balansKleur = "#e74c3c";
  }

  const kleurVoorDimensie = (d) => {
    const score = d.totaal || 0;
    const negatiefGedraaid = d.code.startsWith("A") || d.code === "C2";
    if (negatiefGedraaid) {
      if (score >= 14) return "#e74c3c";
      if (score >= 11) return "#f39c12";
      return "#2ecc71";
    }
    if (score >= 14) return "#2ecc71";
    if (score >= 11) return "#86efac";
    if (score >= 7) return "#f39c12";
    return "#e74c3c";
  };

  const groepen = [
    { titel: "Deel A — Taakeisen", key: "Taakeisen", intro: "Hoge score = hoge belasting" },
    { titel: "Deel B — Hulpbronnen", key: "Hulpbronnen", intro: "Hoge score = sterke hulpbron" },
    { titel: "Deel C — Uitkomstmaten", key: "Uitkomstmaten", intro: "Bevlogenheid hoog = positief, uitputting hoog = zorgelijk" },
  ];

  const now = new Date();
  const datum = now.toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" });

  const html = `<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>Rapportage — ${lijst.naam}</title>
${standaardRapportCss()}
</head>
<body>
  ${standaardRapportHeader({ titel: lijst.naam, klant: lijst.klant, instrument: "Energie en motivatie", respondenten: antwoorden.length, datum })}
  <div class="content">
    <div class="section">
      <div class="section-title">Balansanalyse</div>
      <div class="kpi-grid">
        <div class="kpi" style="background:rgba(243,156,18,0.10);border:1px solid rgba(243,156,18,0.22)">
          <div class="label">Totaal taakeisen</div>
          <div class="value" style="color:#f39c12">${totaalTaakeisen}</div>
        </div>
        <div class="kpi" style="background:rgba(46,204,113,0.10);border:1px solid rgba(46,204,113,0.22)">
          <div class="label">Totaal hulpbronnen</div>
          <div class="value" style="color:#2ecc71">${totaalHulpbronnen}</div>
        </div>
        <div class="kpi" style="background:${balansKleur}18;border:1px solid ${balansKleur}33">
          <div class="label">Balans A − B</div>
          <div class="value" style="color:${balansKleur}">${balans > 0 ? "+" + balans : balans}</div>
        </div>
      </div>
      <div style="margin-top:18px;padding:14px 16px;border-radius:10px;background:${balansKleur}14;border-left:4px solid ${balansKleur}">
        <div style="font-size:14px;font-weight:700;color:${balansKleur};margin-bottom:6px">${balansTitel}</div>
        <div style="font-size:13px;line-height:1.7;color:#4a5568">${balansTekst}</div>
      </div>
    </div>

    ${groepen.map((groep) => {
      const dims = scoreData.filter(d => d.deel === groep.key);
      return `
      <div class="section">
        <div class="section-title">${groep.titel}</div>
        <div style="font-size:13px;color:#6B7A8D;line-height:1.7;margin-bottom:16px;">${groep.intro}</div>
        ${dims.map((d) => {
          const kleur = kleurVoorDimensie(d);
          return `
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:10px;">
              <div>
                <div class="label" style="margin-bottom:4px">${d.code}</div>
                <div style="font-size:16px;font-weight:700;color:#0D1B2A">${d.naam}</div>
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <div style="font-size:26px;font-weight:700;color:${kleur}">${d.totaal ?? "—"}</div>
                ${d.interpretatie ? `<span class="badge" style="background:${kleur}18;color:${kleur}">${d.interpretatie.label}</span>` : ""}
              </div>
            </div>
            <div style="font-size:12px;line-height:1.65;color:#5b6775;background:#f7f9fc;padding:10px 12px;border-radius:8px;">
              <strong style="color:#1a1a2e">Betekenis:</strong> ${d.interpretatie?.advies || "Nog onvoldoende data voor interpretatie."}
            </div>
          </div>`;
        }).join("")}
      </div>`;
    }).join("")}

    <div class="section">
      <div class="section-title">Reflectievragen voor het gesprek</div>
      ${ENERGIE_MOTIVATIE_REFLECTIEVRAGEN.map((q, i) => `
        <div style="background:#f7f9fc;border-radius:8px;padding:12px 14px;margin-bottom:10px;font-size:13px;line-height:1.65;color:#394150;">
          ${i+1}. ${q}
        </div>
      `).join("")}
    </div>
  </div>

  <div class="footer">© ${now.getFullYear()} Mijn Teamkompas · mijnteamkompas.nl · Vertrouwelijk — alleen voor intern gebruik</div>
</body>
</html>`;

  downloadHtmlRapport(`rapportage-energie-en-motivatie-${lijst.klant.toLowerCase().replace(/\\s+/g, "-")}.html`, html);
}


function genereerRapportGecombineerdeVerdieping(lijst, antwoorden) {
  const onderdelen = getGecombineerdeOnderdelen(lijst);
  const mapping = {
    veiligheid_leiderschap: "Veiligheid en leiderschap",
    verbeteren_leren: "Verbeteren en leren",
    energie_motivatie: "Energie en motivatie",
    beleving_verandering: "Beleving van verandering",
  };
  const now = new Date();
  const datum = now.toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" });

  const sectionVeiligheid = () => {
    if (!onderdelen.includes("veiligheid_leiderschap")) return "";
    const dimensies = getVeiligheidLeiderschapDimensies(VEILIGHEID_LEIDERSCHAP_STELLINGEN).map((d) => {
      const totaalGem = scoreGemiddeldeVoorIds(antwoorden, d.vragen.map(v => v.id));
      const totaal = totaalGem !== null ? Math.round(totaalGem * 3) : null;
      const interpretatie = totaal !== null ? interpretVeiligheidLeiderschapScore(totaal) : null;
      return { ...d, totaal, interpretatie };
    });

    return `
    <div class="section">
      <div class="section-title">Veiligheid en leiderschap</div>
      ${dimensies.map((d) => {
        const kleur = kleurVoorSecureBase(d.interpretatie?.label);
        return `<div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:10px;">
            <div><div class="label" style="margin-bottom:4px">${d.code}</div><div style="font-size:16px;font-weight:700;color:#0D1B2A">${d.naam}</div></div>
            <div style="display:flex;align-items:center;gap:10px;"><div style="font-size:26px;font-weight:700;color:${kleur}">${d.totaal ?? "—"}</div>${d.interpretatie ? `<span class="badge" style="background:${kleur}18;color:${kleur}">${d.interpretatie.label}</span>` : ""}</div>
          </div>
          <div style="font-size:12px;line-height:1.65;color:#5b6775;background:#f7f9fc;padding:10px 12px;border-radius:8px;"><strong style="color:#1a1a2e">Aanbeveling:</strong> ${d.interpretatie?.advies || "Nog onvoldoende data voor interpretatie."}</div>
        </div>`;
      }).join("")}
    </div>`;
  };

  const sectionVerbeterenLeren = () => {
    if (!onderdelen.includes("verbeteren_leren")) return "";
    const dimensies = getVerbeterenLerenDimensies(VERBETEREN_LEREN_STELLINGEN);
    const leidinggevendeAntwoorden = antwoorden.filter(a => a.rol === "Leidinggevende");
    const teamAntwoorden = antwoorden.filter(a => a.rol === "Teamlid");
    const codes = ["L1","L2","L3","L4","A1","A2","A3","A4"];

    const groepen = codes.map((code) => {
      const lDim = dimensies.find(d => d.code === code && d.doelgroep === "Leidinggevende");
      const tDim = dimensies.find(d => d.code === code && d.doelgroep === "Teamlid");
      const lGem = lDim ? scoreGemiddeldeVoorIds(leidinggevendeAntwoorden, lDim.vragen.map(v=>v.id)) : null;
      const tGem = tDim ? scoreGemiddeldeVoorIds(teamAntwoorden, tDim.vragen.map(v=>v.id)) : null;
      const leidinggevende = lGem !== null ? Math.round(lGem * 3) : null;
      const team = tGem !== null ? Math.round(tGem * 3) : null;
      return {
        code,
        naam: lDim?.naam || tDim?.naam || code,
        leidinggevende,
        team,
        interpretLeiding: leidinggevende !== null ? interpretVerbeterenLerenScore(leidinggevende) : null,
        interpretTeam: team !== null ? interpretVerbeterenLerenScore(team) : null,
        verschil: leidinggevende !== null && team !== null ? leidinggevende - team : null,
      };
    });

    return `
    <div class="section">
      <div class="section-title">Verbeteren en leren</div>
      ${groepen.map((g) => {
        const kleurL = kleurVoorVerbeterenLeren(g.interpretLeiding?.label);
        const kleurT = kleurVoorVerbeterenLeren(g.interpretTeam?.label);
        const verschilKleur = g.verschil !== null && Math.abs(g.verschil) > 3 ? "#f39c12" : "#86efac";
        return `<div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px;">
            <div><div class="label" style="margin-bottom:4px">${g.code}</div><div style="font-size:16px;font-weight:700;color:#0D1B2A">${g.naam}</div></div>
            ${g.verschil !== null ? `<span class="badge" style="background:${verschilKleur}18;color:${verschilKleur}">Verschil ${g.verschil>0?"+":""}${g.verschil}</span>` : ""}
          </div>
          <div class="split">
            <div style="background:#f7f9fc;border-radius:10px;padding:12px 14px;">
              <div class="label" style="margin-bottom:6px">Leidinggevende</div>
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;"><div style="font-size:24px;font-weight:700;color:${kleurL}">${g.leidinggevende ?? "—"}</div>${g.interpretLeiding ? `<span class="badge" style="background:${kleurL}18;color:${kleurL}">${g.interpretLeiding.label}</span>` : ""}</div>
              <div style="font-size:12px;line-height:1.6;color:#5b6775">${g.interpretLeiding?.advies || "Nog onvoldoende data."}</div>
            </div>
            <div style="background:#f7f9fc;border-radius:10px;padding:12px 14px;">
              <div class="label" style="margin-bottom:6px">Teamspiegel</div>
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;"><div style="font-size:24px;font-weight:700;color:${kleurT}">${g.team ?? "—"}</div>${g.interpretTeam ? `<span class="badge" style="background:${kleurT}18;color:${kleurT}">${g.interpretTeam.label}</span>` : ""}</div>
              <div style="font-size:12px;line-height:1.6;color:#5b6775">${g.interpretTeam?.advies || "Nog onvoldoende data."}</div>
            </div>
          </div>
        </div>`;
      }).join("")}
    </div>`;
  };

  const scoreDataEnergie = (() => {
    if (!onderdelen.includes("energie_motivatie")) return [];
    const dimensiesMap = new Map();
    ENERGIE_MOTIVATIE_STELLINGEN.forEach((s) => {
      if (!dimensiesMap.has(s.dimensieCode)) {
        dimensiesMap.set(s.dimensieCode, { code: s.dimensieCode, naam: s.dimensie, deel: s.deel, ids: [] });
      }
      dimensiesMap.get(s.dimensieCode).ids.push(s.id);
    });
    return Array.from(dimensiesMap.values()).map((d) => {
      const gem = scoreGemiddeldeVoorIds(antwoorden, d.ids);
      const totaal = gem !== null ? Math.round(gem * 3) : null;
      const interpretatie = totaal !== null ? interpretEnergieMotivatieScore(d.code, totaal) : null;
      return { ...d, totaal, interpretatie };
    });
  })();

  const sectionEnergie = () => {
    if (!onderdelen.includes("energie_motivatie")) return "";
    const somDeel = (prefix) => scoreDataEnergie.filter(d => d.code.startsWith(prefix)).reduce((sum, d) => sum + (d.totaal || 0), 0);
    const totaalTaakeisen = somDeel("A");
    const totaalHulpbronnen = somDeel("B");
    const balans = totaalTaakeisen - totaalHulpbronnen;

    let balansTitel = "In balans";
    let balansTekst = "Gezonde situatie: eisen en hulpbronnen zijn in evenwicht. Bewaken en onderhouden.";
    let balansKleur = "#2ecc71";
    if (balans < -20) {
      balansTitel = "Sterk negatief";
      balansTekst = "Hulpbronnen domineren. Zeer gunstig: medewerkers hebben ruime buffers om eisen op te vangen. Kans op bevlogenheid is hoog.";
      balansKleur = "#2ecc71";
    } else if (balans >= -20 && balans <= 0) {
      balansTitel = "In balans";
      balansTekst = "Gezonde situatie: eisen en hulpbronnen zijn in evenwicht. Bewaken en onderhouden.";
      balansKleur = "#86efac";
    } else if (balans > 0 && balans <= 20) {
      balansTitel = "Lichte onbalans";
      balansTekst = "Eisen beginnen hulpbronnen te overtreffen. Tijdig ingrijpen is raadzaam.";
      balansKleur = "#f39c12";
    } else if (balans > 20) {
      balansTitel = "Taakeisen domineren";
      balansTekst = "Risicosituatie: hoog risico op uitputting en uitval. Direct aandacht vereist.";
      balansKleur = "#e74c3c";
    }

    const kleurVoorDimensie = (d) => {
      const score = d.totaal || 0;
      const negatiefGedraaid = d.code.startsWith("A") || d.code === "C2";
      if (negatiefGedraaid) {
        if (score >= 14) return "#e74c3c";
        if (score >= 11) return "#f39c12";
        return "#2ecc71";
      }
      if (score >= 14) return "#2ecc71";
      if (score >= 11) return "#86efac";
      if (score >= 7) return "#f39c12";
      return "#e74c3c";
    };

    const groepen = [
      { titel: "Deel A — Taakeisen", key: "Taakeisen" },
      { titel: "Deel B — Hulpbronnen", key: "Hulpbronnen" },
      { titel: "Deel C — Uitkomstmaten", key: "Uitkomstmaten" },
    ];

    return `
    <div class="section">
      <div class="section-title">Energie en motivatie</div>
      <div class="kpi-grid" style="margin-bottom:18px">
        <div class="kpi" style="background:rgba(243,156,18,0.10);border:1px solid rgba(243,156,18,0.22)">
          <div class="label">Totaal taakeisen</div><div class="value" style="color:#f39c12">${totaalTaakeisen}</div>
        </div>
        <div class="kpi" style="background:rgba(46,204,113,0.10);border:1px solid rgba(46,204,113,0.22)">
          <div class="label">Totaal hulpbronnen</div><div class="value" style="color:#2ecc71">${totaalHulpbronnen}</div>
        </div>
        <div class="kpi" style="background:${balansKleur}18;border:1px solid ${balansKleur}33">
          <div class="label">Balans A − B</div><div class="value" style="color:${balansKleur}">${balans > 0 ? "+" + balans : balans}</div>
        </div>
      </div>
      <div style="margin-bottom:18px;padding:14px 16px;border-radius:10px;background:${balansKleur}14;border-left:4px solid ${balansKleur}">
        <div style="font-size:14px;font-weight:700;color:${balansKleur};margin-bottom:6px">${balansTitel}</div>
        <div style="font-size:13px;line-height:1.7;color:#4a5568">${balansTekst}</div>
      </div>
      ${groepen.map((groep) => {
        const dims = scoreDataEnergie.filter(d => d.deel === groep.key);
        return `
        <div style="margin-top:14px">
          <div class="label" style="margin-bottom:10px;color:#0F766E">${groep.titel}</div>
          ${dims.map((d) => {
            const kleur = kleurVoorDimensie(d);
            return `<div class="card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:10px;">
                <div><div class="label" style="margin-bottom:4px">${d.code}</div><div style="font-size:16px;font-weight:700;color:#0D1B2A">${d.naam}</div></div>
                <div style="display:flex;align-items:center;gap:10px;"><div style="font-size:26px;font-weight:700;color:${kleur}">${d.totaal ?? "—"}</div>${d.interpretatie ? `<span class="badge" style="background:${kleur}18;color:${kleur}">${d.interpretatie.label}</span>` : ""}</div>
              </div>
              <div style="font-size:12px;line-height:1.65;color:#5b6775;background:#f7f9fc;padding:10px 12px;border-radius:8px;"><strong style="color:#1a1a2e">Betekenis:</strong> ${d.interpretatie?.advies || "Nog onvoldoende data voor interpretatie."}</div>
            </div>`;
          }).join("")}
        </div>`;
      }).join("")}
    </div>`;
  };

  const sectionBeleving = () => {
    if (!onderdelen.includes("beleving_verandering")) return "";
    const dimensies = getBelevingVeranderingDimensies(BELEVING_VERANDERING_STELLINGEN).map((d) => {
      const gem = scoreGemiddeldeVoorIds(antwoorden, d.vragen.map(v=>v.id));
      const totaal = gem !== null ? Math.round(gem * 3) : null;
      const interpretatie = totaal !== null ? interpretBelevingVeranderingScore(totaal) : null;
      return { ...d, totaal, interpretatie };
    });

    return `
    <div class="section">
      <div class="section-title">Beleving van verandering</div>
      ${dimensies.map((d) => {
        const kleur = kleurVoorBeleving(d.interpretatie?.label);
        return `<div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:10px;">
            <div><div class="label" style="margin-bottom:4px">${d.code}</div><div style="font-size:16px;font-weight:700;color:#0D1B2A">${d.naam}</div></div>
            <div style="display:flex;align-items:center;gap:10px;"><div style="font-size:26px;font-weight:700;color:${kleur}">${d.totaal ?? "—"}</div>${d.interpretatie ? `<span class="badge" style="background:${kleur}18;color:${kleur}">${d.interpretatie.label}</span>` : ""}</div>
          </div>
          <div style="font-size:12px;line-height:1.65;color:#5b6775;background:#f7f9fc;padding:10px 12px;border-radius:8px;"><strong style="color:#1a1a2e">Betekenis & aanbeveling:</strong> ${d.interpretatie?.advies || "Nog onvoldoende data voor interpretatie."}</div>
        </div>`;
      }).join("")}
    </div>`;
  };

  const html = `<!DOCTYPE html><html lang="nl"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>Rapportage — ${lijst.naam}</title>${standaardRapportCss()}</head><body>
  ${standaardRapportHeader({ titel: lijst.naam, klant: lijst.klant, instrument: "Gecombineerde verdiepingsscan", respondenten: antwoorden.length, datum })}
  <div class="content">
    <div class="section">
      <div class="section-title">Onderdelen in deze verdiepingsscan</div>
      ${onderdelen.map((k) => `<div class="card"><div style="font-size:16px;font-weight:700;color:#0D1B2A;margin-bottom:6px">${mapping[k] || k}</div><div style="font-size:13px;line-height:1.65;color:#5b6775">Dit onderdeel is opgenomen in deze gecombineerde rapportage en wordt hieronder inhoudelijk uitgewerkt.</div></div>`).join("")}
    </div>

    ${sectionVeiligheid()}
    ${sectionVerbeterenLeren()}
    ${sectionEnergie()}
    ${sectionBeleving()}
  </div>
  <div class="footer">© ${now.getFullYear()} Mijn Teamkompas · mijnteamkompas.nl · Vertrouwelijk — alleen voor intern gebruik</div></body></html>`;

  downloadHtmlRapport(`rapportage-gecombineerde-verdieping-${lijst.klant.toLowerCase().replace(/\s+/g, "-")}.html`, html);
}


function PageRapportages() {
  const [lijsten,    setLijsten]    = useState([]);
  const [antwoorden, setAntwoorden] = useState([]);
  const [metingen,   setMetingen]   = useState([]);
  const [aanvragen,  setAanvragen]  = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [genererend, setGenererend] = useState(null);
  const [rapportError, setRapportError] = useState("");
  const [verwijderenId, setVerwijderenId] = useState(null);
  const [adviesLoadingId, setAdviesLoadingId] = useState(null);
  const [adviesMelding, setAdviesMelding] = useState("");
  const [adviesFout, setAdviesFout] = useState("");
  const [adviesrapporten, setAdviesrapporten] = useState([]);
  const [geselecteerdAdviesrapportId, setGeselecteerdAdviesrapportId] = useState(null);

  useEffect(() => {
    const laadData = async () => {
      setLoading(true);
      try {
        const [vlSnap, antSnap, metSnap, aanvraagSnap, adviesSnap] = await Promise.all([
          getDocs(collection(db, "vragenlijsten")),
          getDocs(collection(db, "antwoorden")),
          getDocs(collection(db, "metingen")).catch(() => ({ docs: [] })),
          getDocs(collection(db, "teamscanSelfserviceAanvragen")).catch(() => ({ docs: [] })),
          getDocs(collection(db, "adviesrapporten")).catch(() => ({ docs: [] })),
        ]);
        setLijsten(
          vlSnap.docs
            .map(d => ({ id: d.id, ...d.data() }))
            .filter(item => !item.verwijderd && item.status !== "Verwijderd")
        );
        setAntwoorden(antSnap.docs.map(d => ({ id: d.id, ...d.data() })).filter(a => !a.verwijderd));
        setMetingen(metSnap.docs.map(d => ({ id: d.id, ...d.data() })).filter(item => !item.verwijderd && item.status !== "Verwijderd"));
        setAanvragen(aanvraagSnap.docs.map(d => ({ id: d.id, ...d.data() })).filter(item => !item.verwijderd && item.status !== "Verwijderd"));
        setAdviesrapporten(
          adviesSnap.docs
            .map(d => ({ id: d.id, ...d.data() }))
            .filter(item => !item.verwijderd && item.status !== "Verwijderd")
            .sort((a, b) => {
              const aTime = a.generatedAt?.toMillis ? a.generatedAt.toMillis() : 0;
              const bTime = b.generatedAt?.toMillis ? b.generatedAt.toMillis() : 0;
              return bTime - aTime;
            })
        );
      } catch (err) {
        console.error("Laden mislukt:", err);
      } finally {
        setLoading(false);
      }
    };
    laadData();
  }, []);

  const antwoordenVoor = (id) => antwoorden.filter(a => a.vragenlijstId === id);


  const labelVoorVragenlijstType = (lijst) => {
    if (!lijst) return "Onbekend";
    if (lijst.trajectRol === "medewerkers") return "Medewerkersscan";
    if (lijst.trajectRol === "management") return "Managerscan";
    if (String(lijst.type || "").startsWith("verdieping_")) return "Verdiepende scan";
    return lijst.type || lijst.doelgroep || "Losse scan";
  };

  const directeMetingIdVoor = (lijst) => lijst?.metingId || lijst?.measurementId || lijst?.meting_id || null;
  const directeAanvraagIdVoor = (lijst) => lijst?.aanvraagId || lijst?.selfserviceAanvraagId || lijst?.teamscanAanvraagId || lijst?.aanvraag_id || null;

  const vindMetingVoorVragenlijst = (lijst) => {
    if (!lijst) return null;
    const directeId = directeMetingIdVoor(lijst);
    if (directeId) return metingen.find(m => m.id === directeId) || { id: directeId, statusLabel: "direct veld, document niet geladen" };

    return metingen.find(m =>
      (m.trajectId && m.trajectId === lijst.id) ||
      (m.vragenlijstId && m.vragenlijstId === lijst.id) ||
      (m.trajectNaam && m.trajectNaam === lijst.naam && m.klant === lijst.klant)
    ) || null;
  };

  const vindAanvraagVoorVragenlijst = (lijst) => {
    if (!lijst) return null;
    const directeId = directeAanvraagIdVoor(lijst);
    if (directeId) return aanvragen.find(a => a.id === directeId) || { id: directeId, statusLabel: "direct veld, document niet geladen" };

    const mogelijkeMatch = aanvragen.find(a => {
      const bedrijf = a.bedrijf || a.organisatie || a.klant || "";
      const afdeling = a.afdeling || a.team || a.teamNaam || "";
      return bedrijf && lijst.klant && bedrijf === lijst.klant && (!afdeling || afdeling === lijst.naam);
    });

    return mogelijkeMatch ? { ...mogelijkeMatch, statusLabel: "mogelijke match" } : null;
  };

  const bouwDatacontroleRijen = () => {
    const gepaard = new Set();
    const rijen = [];

    lijsten.forEach(lijst => {
      if (gepaard.has(lijst.id)) return;
      gepaard.add(lijst.id);

      if (lijst.trajectRol === "medewerkers" && lijst.managementScanId) {
        const mgLijst = lijsten.find(l => l.id === lijst.managementScanId);
        if (mgLijst) {
          gepaard.add(mgLijst.id);
          const mwResp = antwoordenVoor(lijst.id);
          const mgResp = antwoordenVoor(mgLijst.id);
          const meting = vindMetingVoorVragenlijst(lijst) || vindMetingVoorVragenlijst(mgLijst);
          const aanvraag = vindAanvraagVoorVragenlijst(lijst) || vindAanvraagVoorVragenlijst(mgLijst);
          rijen.push({
            id: `paar_${lijst.id}_${mgLijst.id}`,
            naam: lijst.naam || mgLijst.naam || "Naamloos rapport",
            klant: lijst.klant || mgLijst.klant || "Onbekend",
            type: "Medewerkers + management",
            vragenlijstIds: `${lijst.id} + ${mgLijst.id}`,
            vragenlijstIdsArray: [lijst.id, mgLijst.id],
            aantalAntwoorden: mwResp.length + mgResp.length,
            metingId: meting?.id || "Nog niet gekoppeld",
            aanvraagId: aanvraag?.id ? `${aanvraag.id}${aanvraag.statusLabel ? ` (${aanvraag.statusLabel})` : ""}` : "Nog niet gekoppeld",
            status: meting?.id ? "Meting gevonden" : "Koppeling controleren",
          });
          return;
        }
      }

      if (lijst.trajectRol === "management" && lijst.medewerkersScanId) {
        const mwLijst = lijsten.find(l => l.id === lijst.medewerkersScanId);
        if (mwLijst) {
          gepaard.add(mwLijst.id);
          const mwResp = antwoordenVoor(mwLijst.id);
          const mgResp = antwoordenVoor(lijst.id);
          const meting = vindMetingVoorVragenlijst(mwLijst) || vindMetingVoorVragenlijst(lijst);
          const aanvraag = vindAanvraagVoorVragenlijst(mwLijst) || vindAanvraagVoorVragenlijst(lijst);
          rijen.push({
            id: `paar_${mwLijst.id}_${lijst.id}`,
            naam: mwLijst.naam || lijst.naam || "Naamloos rapport",
            klant: mwLijst.klant || lijst.klant || "Onbekend",
            type: "Medewerkers + management",
            vragenlijstIds: `${mwLijst.id} + ${lijst.id}`,
            vragenlijstIdsArray: [mwLijst.id, lijst.id],
            aantalAntwoorden: mwResp.length + mgResp.length,
            metingId: meting?.id || "Nog niet gekoppeld",
            aanvraagId: aanvraag?.id ? `${aanvraag.id}${aanvraag.statusLabel ? ` (${aanvraag.statusLabel})` : ""}` : "Nog niet gekoppeld",
            status: meting?.id ? "Meting gevonden" : "Koppeling controleren",
          });
          return;
        }
      }

      const meting = vindMetingVoorVragenlijst(lijst);
      const aanvraag = vindAanvraagVoorVragenlijst(lijst);
      rijen.push({
        id: `enkel_${lijst.id}`,
        naam: lijst.naam || "Naamloze scan",
        klant: lijst.klant || "Onbekend",
        type: labelVoorVragenlijstType(lijst),
        vragenlijstIds: lijst.id,
        vragenlijstIdsArray: [lijst.id],
        aantalAntwoorden: antwoordenVoor(lijst.id).length,
        metingId: meting?.id || "Nog niet gekoppeld",
        aanvraagId: aanvraag?.id ? `${aanvraag.id}${aanvraag.statusLabel ? ` (${aanvraag.statusLabel})` : ""}` : "Nog niet gekoppeld",
        status: meting?.id ? "Meting gevonden" : "Koppeling controleren",
      });
    });

    return rijen;
  };

  const bepaalTeamwielIdVoorRapportage = (rapportage) => {
    const tekst = `${rapportage?.klant || ""} ${rapportage?.naam || ""}`.toLowerCase();

    // Voor nu is er één handmatige koppeling:
    // teamwiel Evides HR Beleid en Business hoort bij de HR-rapportage, niet bij Evides infra.
    if (
      tekst.includes("evides") &&
      tekst.includes("hr") &&
      (tekst.includes("beleid") || tekst.includes("business"))
    ) {
      return "evides-hr-teamwiel-2026-01";
    }

    return "";
  };

  const genereerConceptadviesVoorRapportage = async (rapportage) => {
    try {
      setAdviesLoadingId(rapportage.id);
      setAdviesMelding("");
      setAdviesFout("");

      const vragenlijstIds = rapportage.vragenlijstIdsArray || [];

      if (!Array.isArray(vragenlijstIds) || vragenlijstIds.length < 2) {
        throw new Error("Deze rapportage heeft nog geen twee gekoppelde vragenlijsten.");
      }

      const functions = getFunctions(undefined, "us-central1");
      const generateTeamAdvice = httpsCallable(functions, "generateTeamAdvice");
      const teamwielId = bepaalTeamwielIdVoorRapportage(rapportage);

      const result = await generateTeamAdvice({
        vragenlijstIds,
        rapportageNaam: rapportage.naam || "Rapportage",
        klantNaam: rapportage.klant || "",
        ...(teamwielId ? { teamwielId } : {}),
      });

      const data = result.data || {};

      setAdviesMelding(
        data.message
          ? `${data.message}${data.hasTeamwiel ? " Teamwielinzichten zijn meegenomen." : ""}`
          : `Conceptadvies is gegenereerd voor ${rapportage.naam || "de rapportage"}${data.hasTeamwiel ? " met teamwielinzichten" : ""}.`
      );

      const adviesSnap = await getDocs(collection(db, "adviesrapporten"));
      setAdviesrapporten(
        adviesSnap.docs
          .map(d => ({ id: d.id, ...d.data() }))
          .filter(item => !item.verwijderd && item.status !== "Verwijderd")
          .sort((a, b) => {
            const aTime = a.generatedAt?.toMillis ? a.generatedAt.toMillis() : 0;
            const bTime = b.generatedAt?.toMillis ? b.generatedAt.toMillis() : 0;
            return bTime - aTime;
          })
      );
    } catch (error) {
      console.error("Fout bij genereren conceptadvies:", error);
      setAdviesFout(
        error.message ||
          "Er ging iets mis bij het genereren van het conceptadvies."
      );
    } finally {
      setAdviesLoadingId(null);
    }
  };

  const formatAdviesDatum = (value) => {
    if (!value) return "Onbekend";
    try {
      const date = value.toDate ? value.toDate() : new Date(value);
      return date.toLocaleString("nl-NL", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch (error) {
      return "Onbekend";
    }
  };

  const korteTekst = (tekst, max = 260) => {
    if (!tekst) return "Nog geen samenvatting beschikbaar.";
    return tekst.length > max ? `${tekst.slice(0, max)}...` : tekst;
  };

  const geselecteerdAdviesrapport =
    adviesrapporten.find((rapport) => rapport.id === geselecteerdAdviesrapportId) || null;

  const domeinScoreItems = (rapport) =>
    Object.values(rapport?.domainScores || {}).filter(Boolean);

  const heeftTeamwiel = (rapport) =>
    Boolean(rapport?.dataQuality?.hasTeamwiel || rapport?.teamwielInsights?.beschikbaar || rapport?.teamwielId);

  const teamwielKleurItems = (rapport, veld) =>
    Object.entries(rapport?.teamwielInsights?.[veld] || {}).map(([kleur, waarde]) => ({ kleur, waarde }));


  const aiInhoudVoor = (rapport) =>
    rapport?.aiAdvice?.inhoud && typeof rapport.aiAdvice.inhoud === "object"
      ? rapport.aiAdvice.inhoud
      : null;

  const heeftAiAdvies = (rapport) =>
    Boolean(rapport?.aiAdvice?.beschikbaar && aiInhoudVoor(rapport));

  const aiTekstVoor = (rapport, veld, fallback = "") => {
    const inhoud = aiInhoudVoor(rapport);
    const waarde = inhoud?.[veld];
    return typeof waarde === "string" && waarde.trim() ? waarde.trim() : fallback;
  };

  const aiVervolgstappenVoor = (rapport) => {
    const inhoud = aiInhoudVoor(rapport);
    if (Array.isArray(inhoud?.vervolgstappen) && inhoud.vervolgstappen.length > 0) {
      return inhoud.vervolgstappen.filter(Boolean);
    }
    return Array.isArray(rapport?.recommendedNextSteps) ? rapport.recommendedNextSteps : [];
  };

  const aiTeamsessieOpbouwVoor = (rapport) => {
    const inhoud = aiInhoudVoor(rapport);
    return Array.isArray(inhoud?.voorstelTeamsessie?.opbouw)
      ? inhoud.voorstelTeamsessie.opbouw.filter(Boolean)
      : [];
  };

  const teamwielMomentopnameTekst = (rapport) => {
    if (!heeftTeamwiel(rapport)) return "";

    const aantal = Number(rapport?.teamwielInsights?.aantalTeamleden || 0);
    const antwoordAantal = Number(rapport?.dataQuality?.answerCount || 0);
    const bron = rapport?.teamwielInsights?.bron || "teamwieldata";

    const aantalTekst = aantal ? ` op basis van ${aantal} teamleden` : "";

    const verschilTekst =
      aantal && antwoordAantal && aantal !== antwoordAantal
        ? ` Let op: de teamscan is gebaseerd op ${antwoordAantal} antwoorden. Het Insights Discovery-teamwiel is gebaseerd op ${aantal} teamleden. Daardoor kunnen beide aantallen bewust van elkaar verschillen.`
        : "";

    return `Dit teamwiel is als momentopname opgeslagen in dit adviesrapport${aantalTekst}.${verschilTekst} Als collega’s later alsnog hun Insights Discovery-vragenlijst invullen, werk dan het teamwiel-document bij en genereer daarna een nieuw adviesrapport. De bestaande rapporten blijven als historische versie bewaard. Bron: ${bron}.`;
  };

  const scoreKleur = (score) => {
    if (score === null || score === undefined) return ADM.muted;
    if (score >= 4.2) return ADM.green;
    if (score >= 3.5) return ADM.teal;
    if (score >= 2.8) return ADM.orange;
    return ADM.red;
  };

  const gemPijler = (pijlerIdx, subset, stellingen) => {
    const ids  = stellingen.filter(s => s.pijler === pijlerIdx && s.type === "schaal").map(s => s.id);
    const vals = subset.flatMap(a => ids.map(id => a.antwoorden?.[id]).filter(v => v !== undefined && v !== null));
    return vals.length ? (vals.reduce((a, b) => a + parseFloat(b), 0) / vals.length) : null;
  };

  const scoreKleurHex = (s) => {
    if (!s || isNaN(s)) return "#6B7A8D";
    if (parseFloat(s) >= 4) return "#2ecc71";
    if (parseFloat(s) >= 3) return "#f39c12";
    return "#e74c3c";
  };

  const pijlerKleuren = ["#5A8C3C", "#3A7DBF", "#E8821A", "#6B4E9E"];
  const pijlerNamen   = ["Veiligheid en leiderschap", "Beleving van verandering", "Energie en motivatie", "Verbeteren en leren"];


  const verplaatsNaarPrullenbak = async (lijst) => {
    setRapportError("");
    setVerwijderenId(lijst.id);
    try {
      const trashPayload = {
        original_id: lijst.id,
        bron_collectie: "vragenlijsten",
        naam: lijst.naam || "",
        klant: lijst.klant || "",
        type: lijst.type || "basisscan",
        status: lijst.status || "",
        aangemaakt: lijst.aangemaakt || "",
        parentVragenlijstId: lijst.parentVragenlijstId || null,
        verdiepingOnderdelen: lijst.verdiepingOnderdelen || [],
        verwijderd_op: serverTimestamp(),
        verwijderd_op_ms: Date.now(),
      };

      await addDoc(collection(db, "prullenbak"), trashPayload);

      await updateDoc(doc(db, "vragenlijsten", lijst.id), {
        status: "Verwijderd",
        verwijderd: true
      });

      setLijsten(prev => prev.filter(x => x.id !== lijst.id));
    } catch (err) {
      console.error("Naar prullenbak verplaatsen mislukt:", err);
      setRapportError("Het verwijderen is mislukt. Probeer het opnieuw.");
    } finally {
      setVerwijderenId(null);
    }
  };

  // ─── TOTAALRAPPORTAGE: medewerkers + management gecombineerd ──────────────
  const genereerTotaalrapport = async (mwLijst, mgLijst, verdiepingen = []) => {
    setRapportError("");
    setGenererend(`totaal_${mwLijst.id}`);

    // Altijd verse data ophalen op moment van genereren
    let mwResp, mgResp;
    try {
      const antSnap = await getDocs(collection(db, "antwoorden"));
      const alleAntwoorden = antSnap.docs.map(d => ({ id: d.id, ...d.data() })).filter(a => !a.verwijderd);
      mwResp = alleAntwoorden.filter(a => a.vragenlijstId === mwLijst.id);
      mgResp = alleAntwoorden.filter(a => a.vragenlijstId === mgLijst.id);
      // Update ook de lokale state zodat de responstellingen kloppen
      setAntwoorden(alleAntwoorden);
    } catch (err) {
      console.error("Antwoorden ophalen mislukt:", err);
      setGenererend(null);
      return;
    }

    const mwStellingen = mwLijst.stellingen || MEDEWERKERSSCAN_STELLINGEN;
    const mgStellingen = mgLijst.stellingen || MANAGEMENTSCAN_STELLINGEN;

    const now   = new Date();
    const datum = now.toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" });

    const DOMEINEN = [
      { naam: "Veiligheid en leiderschap", kleur: "#5A8C3C", pijler: 0, mwIds: null, mgIds: null,
        omschrijving: "Meet of teamleden zich durven uitspreken, fouten bespreekbaar kunnen maken en zich gesteund voelen door de leidinggevende." },
      { naam: "Beleving van verandering", kleur: "#3A7DBF", pijler: 1, mwIds: null, mgIds: null,
        omschrijving: "Meet hoe het team veranderingen ervaart: is er duidelijkheid over het waarom, voelt het team zich meegenomen en is er vertrouwen in de richting?" },
      { naam: "Energie en motivatie",      kleur: "#E8821A", pijler: 2, mwIds: null, mgIds: null,
        omschrijving: "Meet waar het team energie van krijgt en wat energie kost: werkplezier, motivatie, werkdruk en de balans daartussen." },
      { naam: "Verbeteren en leren",       kleur: "#6B4E9E", pijler: 3, mwIds: null, mgIds: null,
        omschrijving: "Meet of het team leert van fouten, ruimte ervaart om te experimenteren en verbeteringen ook echt vasthoudt." },
      // Pijler 4 opgesplitst in twee domeinen
      { naam: "Samenwerking en communicatie", kleur: "#0F766E", pijler: 4,
        mwIds: [1001,1002,1003,1004], mgIds: [2001,2002,2003,2004],
        omschrijving: "Meet hoe teamleden samenwerken en elkaar helpen, en of het onderlinge gesprek open en direct is." },
      { naam: "Richting en betrokkenheid",    kleur: "#8B5CF6", pijler: 4,
        mwIds: [1027,1028], mgIds: [2027,2028],
        omschrijving: "Meet of het team de koers kent, zich daarbij betrokken voelt en weet welke bijdrage van ieder wordt verwacht." },
    ];

    // Score per pijler berekenen op basis van de juiste vragenlijst
    const gemPijlerLijst = (pijler, resp, stellingen, explicieteIds = null) => {
      const ids = explicieteIds
        ? explicieteIds
        : stellingen.filter(s => s.pijler === pijler && s.type === "schaal").map(s => s.id);
      const vals = resp.flatMap(a => ids.map(id => a.antwoorden?.[id]).filter(v => v !== undefined && v !== null && v !== ""));
      return vals.length ? vals.reduce((s, v) => s + parseFloat(v), 0) / vals.length : null;
    };

    const scores = DOMEINEN.map(d => {
      const mw   = gemPijlerLijst(d.pijler, mwResp, mwStellingen, d.mwIds);
      const mg   = gemPijlerLijst(d.pijler, mgResp, mgStellingen, d.mgIds);
      const gap  = mw !== null && mg !== null ? mg - mw : null;
      return { ...d, mw, mg, gap };
    });

    // Open antwoorden per domein — medewerkers en manager apart
    // Expliciete open vraag-id mapping per domein
    const openIdsMap = {
      "Samenwerking en communicatie": { mw: [1005], mg: [2005] },
      "Richting en betrokkenheid":    { mw: [1029], mg: [2029, 2030] },
    };

    const openPerDomein = DOMEINEN.map(d => {
      const explicieteIds = openIdsMap[d.naam];
      let mwOpen, mgOpen;
      if (explicieteIds) {
        mwOpen = mwStellingen.filter(s => explicieteIds.mw.includes(s.id));
        mgOpen = mgStellingen.filter(s => explicieteIds.mg.includes(s.id));
      } else {
        mwOpen = mwStellingen.filter(s => s.pijler === d.pijler && s.type === "open");
        mgOpen = mgStellingen.filter(s => s.pijler === d.pijler && s.type === "open");
      }
      const mwAntw = mwOpen.flatMap(s => mwResp.map(a => a.antwoorden?.[s.id]).filter(v => v?.trim().length > 3));
      const mgAntw = mgOpen.flatMap(s => mgResp.map(a => a.antwoorden?.[s.id]).filter(v => v?.trim().length > 3));
      return { ...d, mwVraag: mwOpen[0]?.tekst || "", mgVraag: mgOpen[0]?.tekst || "", mwAntw, mgAntw };
    });

    const scoreKleur = s => !s || isNaN(s) ? "#aaa" : s >= 4 ? "#2ecc71" : s >= 3 ? "#f39c12" : "#e74c3c";

    const gapKleur = gap => {
      if (gap === null) return "#aaa";
      const abs = Math.abs(gap);
      return abs >= 1.0 ? "#e74c3c" : abs >= 0.5 ? "#f39c12" : "#2ecc71";
    };
    const gapLabel = gap => {
      if (gap === null) return "";
      const abs = Math.abs(gap);
      const richting = gap > 0 ? "Manager ziet het positiever" : "Medewerkers zien het positiever";
      if (abs >= 1.0) return `Grote kloof · ${richting}`;
      if (abs >= 0.5) return `Merkbaar verschil · ${richting}`;
      return "Kleine kloof";
    };

    const balk = (score, kleur, breedte = 200) =>
      score !== null
        ? `<div style="display:flex;align-items:center;gap:10px;">
            <div style="width:${breedte}px;height:10px;background:#f0f0f0;border-radius:5px;overflow:hidden;flex-shrink:0;">
              <div style="height:100%;border-radius:5px;background:${kleur};width:${(score/5)*100}%;"></div>
            </div>
            <div style="font-size:15px;font-weight:700;color:${kleur};min-width:30px;">${score.toFixed(1)}</div>
           </div>`
        : `<span style="color:#aaa;font-size:13px;">Geen data</span>`;

    const html = `<!DOCTYPE html>
<html lang="nl">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <title>Totaalrapportage — ${mwLijst.naam}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Segoe UI', Arial, sans-serif; background: #f4f7f9; color: #1a1a2e; }

    .header { background: #0D1B2A; color: white; padding: 44px 60px 36px; }
    .header-bar { display: flex; height: 6px; margin-bottom: 28px; border-radius: 3px; overflow: hidden; }
    .header-bar div { flex: 1; }
    .koplabel { font-size: 11px; color: #0F766E; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 10px; }
    .header h1 { font-size: 30px; font-weight: 700; margin-bottom: 6px; }
    .header .sub { font-size: 14px; color: rgba(255,255,255,0.55); margin-bottom: 24px; }
    .meta { display: flex; gap: 32px; flex-wrap: wrap; }
    .meta-item { font-size: 11px; color: rgba(255,255,255,0.45); text-transform: uppercase; letter-spacing: 1px; }
    .meta-item span { display: block; font-size: 15px; color: white; font-weight: 600; margin-top: 3px; text-transform: none; letter-spacing: 0; }

    .content { max-width: 940px; margin: 0 auto; padding: 40px; }

    .section { background: white; border-radius: 14px; padding: 28px 32px; margin-bottom: 24px; box-shadow: 0 2px 14px rgba(0,0,0,0.06); }
    .section-label { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; color: #0F766E; margin-bottom: 20px; }

    /* Samenvatting kompas-grid */
    .kompas-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    .kompas-card { border-radius: 10px; padding: 20px 22px; }
    .kompas-naam { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 6px; }
    .kompas-oms { font-size: 12px; color: #5b6775; line-height: 1.55; margin-bottom: 12px; }
    .bijlage-domein { margin-bottom: 26px; }
    .bijlage-groep { margin-bottom: 14px; }
    .bijlage-lijst { margin: 6px 0 0; padding-left: 22px; }
    .bijlage-lijst li { font-size: 12.5px; color: #444; line-height: 1.7; margin-bottom: 4px; }
    .kompas-row { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
    .kompas-rolabel { font-size: 12px; font-weight: 600; width: 110px; flex-shrink: 0; }

    /* Gap tabel */
    .gap-tabel { width: 100%; border-collapse: collapse; }
    .gap-tabel th { font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #6B7A8D; font-weight: 700; padding: 0 16px 12px; text-align: left; border-bottom: 2px solid #eee; }
    .gap-tabel th.center { text-align: center; }
    .gap-tabel td { padding: 16px; border-bottom: 1px solid #f0f0f0; vertical-align: middle; }
    .gap-tabel tr:last-child td { border-bottom: none; }
    .domein-dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; margin-right: 8px; flex-shrink: 0; }
    .gap-pill { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 700; padding: 5px 12px; border-radius: 20px; white-space: nowrap; }
    .gap-arrow { font-size: 16px; }

    /* Open antwoorden */
    .open-blok { margin-bottom: 28px; }
    .open-domein { font-size: 14px; font-weight: 700; margin-bottom: 12px; }
    .open-groep { margin-bottom: 16px; }
    .open-roltitel { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #6B7A8D; margin-bottom: 8px; }
    .open-vraag { font-size: 12px; color: #888; font-style: italic; margin-bottom: 8px; }
    .open-item { background: #f7f9fc; border-radius: 8px; padding: 11px 15px; margin-bottom: 6px; font-size: 13px; line-height: 1.65; color: #444; border-left: 3px solid; }

    .toelichting { background: #0D1B2A; color: white; border-radius: 14px; padding: 24px 32px; margin-bottom: 24px; }
    .footer { text-align: center; padding: 32px; color: #aaa; font-size: 12px; }
    @media print { body { background: white; } .content { padding: 20px; } }
  </style>
</head>
<body>

<div class="header">
  <div class="header-bar">
    <div style="background:#5A8C3C;"></div>
    <div style="background:#3A7DBF;"></div>
    <div style="background:#E8821A;"></div>
    <div style="background:#6B4E9E;"></div>
  </div>
  <div class="koplabel">Het Teamkompas — Totaalrapportage</div>
  <h1>${mwLijst.naam}</h1>
  <div class="sub">${mwLijst.klant}</div>
  <div class="meta">
    <div class="meta-item">Datum<span>${datum}</span></div>
    <div class="meta-item">Medewerkers<span>${mwResp.length} respondenten</span></div>
    <div class="meta-item">Leidinggevende<span>${mgResp.length} respondent${mgResp.length !== 1 ? "en" : ""}</span></div>
    <div class="meta-item">Domeinen<span>4 domeinen gemeten</span></div>
  </div>
</div>

<div class="content">

  <!-- ═══ SECTIE 1: SCORES PER DOMEIN ═══ -->
  <div class="section">
    <div class="section-label">Scores per domein</div>
    <div class="kompas-grid">
      ${scores.map(s => `
      <div class="kompas-card" style="background:${s.kleur}0f;border:1px solid ${s.kleur}28;">
        <div class="kompas-naam" style="color:${s.kleur};">${s.naam}</div>
        <div class="kompas-oms">${s.omschrijving || ""}</div>
        <div class="kompas-row">
          <div class="kompas-rolabel" style="color:#5A8C3C;">Medewerkers</div>
          ${balk(s.mw, scoreKleur(s.mw), 160)}
        </div>
        <div class="kompas-row">
          <div class="kompas-rolabel" style="color:#6B4E9E;">Manager</div>
          ${balk(s.mg, scoreKleur(s.mg), 160)}
        </div>
      </div>`).join("")}
    </div>
  </div>

  <!-- ═══ SECTIE 2: GAP-ANALYSE ═══ -->
  <div class="section">
    <div class="section-label">Gap-analyse — verschil manager vs. medewerkers</div>
    <p style="font-size:13px;color:#6B7A8D;line-height:1.7;margin-bottom:20px;">
      Een positieve gap betekent dat de manager het domein hoger beoordeelt dan medewerkers.
      Een negatieve gap betekent dat medewerkers positiever zijn dan de manager.
      Een gap ≥ 0.5 verdient aandacht; ≥ 1.0 is een significante kloof.
    </p>
    <table class="gap-tabel">
      <thead>
        <tr>
          <th>Domein</th>
          <th class="center">Medewerkers</th>
          <th class="center">Manager</th>
          <th class="center">Gap</th>
          <th>Signaal</th>
        </tr>
      </thead>
      <tbody>
        ${scores.map(s => {
          const gc = gapKleur(s.gap);
          const gl = gapLabel(s.gap);
          const gapTekst = s.gap !== null ? `${s.gap > 0 ? "+" : ""}${s.gap.toFixed(2)}` : "—";
          return `<tr>
            <td><span class="domein-dot" style="background:${s.kleur};"></span><strong style="color:${s.kleur};">${s.naam}</strong></td>
            <td style="text-align:center;font-size:18px;font-weight:700;color:${scoreKleur(s.mw)};">${s.mw !== null ? s.mw.toFixed(1) : "—"}</td>
            <td style="text-align:center;font-size:18px;font-weight:700;color:${scoreKleur(s.mg)};">${s.mg !== null ? s.mg.toFixed(1) : "—"}</td>
            <td style="text-align:center;">
              <span class="gap-pill" style="background:${gc}18;color:${gc};">
                <span class="gap-arrow">${s.gap !== null && s.gap > 0 ? "▲" : s.gap !== null && s.gap < 0 ? "▼" : "●"}</span>
                ${gapTekst}
              </span>
            </td>
            <td style="font-size:12px;color:#5b6775;line-height:1.5;">${gl}</td>
          </tr>`;
        }).join("")}
      </tbody>
    </table>
  </div>

  <!-- ═══ SECTIE 3: OPEN ANTWOORDEN ═══ -->
  <div class="section">
    <div class="section-label">Open antwoorden per domein</div>
    ${openPerDomein.map(d => {
      const heeftData = d.mwAntw.length > 0 || d.mgAntw.length > 0;
      if (!heeftData) return "";
      return `
      <div class="open-blok">
        <div class="open-domein" style="color:${d.kleur};">${d.naam}</div>
        ${d.mwAntw.length > 0 ? `
        <div class="open-groep">
          <div class="open-roltitel">Medewerkers</div>
          ${d.mwVraag ? `<div class="open-vraag">${d.mwVraag}</div>` : ""}
          ${d.mwAntw.map(a => `<div class="open-item" style="border-color:${d.kleur};">${a}</div>`).join("")}
        </div>` : ""}
        ${d.mgAntw.length > 0 ? `
        <div class="open-groep">
          <div class="open-roltitel">Manager</div>
          ${d.mgVraag ? `<div class="open-vraag">${d.mgVraag}</div>` : ""}
          ${d.mgAntw.map(a => `<div class="open-item" style="border-color:${d.kleur};opacity:0.85;">${a}</div>`).join("")}
        </div>` : ""}
      </div>`;
    }).join("")}
    ${openPerDomein.every(d => d.mwAntw.length === 0 && d.mgAntw.length === 0)
      ? `<p style="color:#aaa;font-size:13px;">Nog geen open antwoorden beschikbaar.</p>`
      : ""}
  </div>

  <!-- ═══ TOELICHTING ═══ -->
  <div class="toelichting">
    <div style="font-size:11px;color:#0F766E;font-weight:700;letter-spacing:2px;text-transform:uppercase;margin-bottom:10px;">Over deze rapportage</div>
    <p style="font-size:13px;line-height:1.7;color:rgba(255,255,255,0.65);">
      Deze totaalrapportage combineert de medewerkersscan en de managementscan van Het Teamkompas.
      Scores lopen van 1 tot 5. Een score ≥ 4 duidt op een sterke positie; 3–4 vraagt aandacht; onder 3 is prioritaire actie gewenst.
      De gap-analyse toont het verschil in perceptie tussen de leidinggevende en het team per domein.
      Bij het invullen zijn geen namen en e-mailadressen vastgelegd; antwoorden zijn samengevoegd op teamniveau.
    </p>
  </div>

  ${verdiepingen.length > 0 ? `
  <!-- ═══ VERDIEPINGSRESULTATEN ═══ -->
  <div class="section">
    <div class="section-label">Verdiepende scans — aanvullende inzichten</div>
    <p style="font-size:13px;color:#6B7A8D;line-height:1.7;margin-bottom:20px;">
      Onderstaande verdiepende scans zijn aanvullend ingezet op de domeinen die extra aandacht vroegen.
      De resultaten zijn hieronder per scan samengevat.
    </p>
    ${verdiepingen.map(v => {
      const vResp = antwoordenVoor(v.id);
      const isJDR = v.type === "verdieping_energie_motivatie";
      const vLabel = {
        verdieping_veiligheid_leiderschap: "Veiligheid en leiderschap — Secure Base",
        verdieping_beleving_verandering:   "Beleving van verandering — SCARF",
        verdieping_energie_motivatie:      "Energie en motivatie — JD-R model",
        verdieping_verbeteren_leren:       "Verbeteren en leren — Lean/Agile",
        verdieping_gecombineerd:           "Gecombineerde verdieping",
      }[v.type] || v.naam;
      const vKleur = {
        verdieping_veiligheid_leiderschap: "#5A8C3C",
        verdieping_beleving_verandering:   "#3A7DBF",
        verdieping_energie_motivatie:      "#E8821A",
        verdieping_verbeteren_leren:       "#6B4E9E",
        verdieping_gecombineerd:           "#0F766E",
      }[v.type] || "#0F766E";
      return `
      <div style="border-radius:12px;padding:20px 24px;margin-bottom:14px;border:1px solid ${vKleur}30;background:${vKleur}08;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px;flex-wrap:wrap;">
          <div>
            <div style="font-size:11px;color:${vKleur};font-weight:700;text-transform:uppercase;letter-spacing:1px;margin-bottom:4px;">Verdiepende scan</div>
            <div style="font-size:16px;font-weight:700;color:#0D1B2A;">${vLabel}</div>
          </div>
          <div style="font-size:12px;color:#6B7A8D;">${vResp.length} respondent${vResp.length !== 1 ? "en" : ""} · ${v.aangemaakt || ""}</div>
        </div>
        ${isJDR ? `<div style="font-size:11px;color:#6B7A8D;font-style:italic;margin-bottom:10px;">Let op. Taakeisen & Uitputting: lager = gunstiger. Hulpbronnen & Bevlogenheid: hoger = gunstiger.</div>` : ""}
        ${vResp.length === 0
          ? `<p style="font-size:13px;color:#aaa;">Nog geen respondenten. Resultaten beschikbaar zodra de scan ingevuld is.</p>`
          : (() => {
              const dimMap = new Map();
              (v.stellingen || []).filter(s => s.type === "schaal").forEach(s => {
                const key = s.dimensieCode || s.dimensie || `pijler_${s.pijler}`;
                const naam = s.dimensie || key;
                const code = s.dimensieCode || "";
                if (!dimMap.has(key)) dimMap.set(key, { naam, code, ids: [] });
                dimMap.get(key).ids.push(s.id);
              });
              const dims = Array.from(dimMap.values()).slice(0, 12);
              return dims.map(d => {
                const vals = vResp.flatMap(a => d.ids.map(id => a.antwoorden?.[id]).filter(v => v !== undefined && v !== null && v !== ""));
                const gem  = vals.length ? vals.reduce((s,v) => s + parseFloat(v), 0) / vals.length : null;
                // JD-R: taakeisen (A) en uitputting (C2) zijn omgekeerd — laag is goed
                const isOmgekeerd = isJDR && (d.code.startsWith("A") || d.code === "C2");
                const kleur = gem === null ? "#aaa"
                  : isOmgekeerd
                    ? (gem <= 2 ? "#2ecc71" : gem <= 3 ? "#f39c12" : "#e74c3c")
                    : (gem >= 4 ? "#2ecc71" : gem >= 3 ? "#f39c12" : "#e74c3c");
                const label = isOmgekeerd ? (gem <= 2 ? "Laag ✓" : gem <= 3 ? "Matig" : "Hoog") : "";
                return `<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
                  <div style="font-size:12px;color:#5b6775;width:220px;flex-shrink:0;">${d.naam}${isOmgekeerd ? " ↓" : ""}</div>
                  <div style="flex:1;height:8px;background:#f0f0f0;border-radius:4px;overflow:hidden;">
                    <div style="height:100%;border-radius:4px;background:${kleur};width:${gem ? (gem/5)*100 : 0}%;"></div>
                  </div>
                  <div style="font-size:13px;font-weight:700;color:${kleur};min-width:28px;">${gem ? gem.toFixed(1) : "—"}</div>
                </div>`;
              }).join("");
            })()
        }
      </div>`;
    }).join("")}
  </div>` : ""}

  <!-- ═══ BIJLAGE: DE GESTELDE VRAGEN ═══ -->
  <div class="section" style="page-break-before: always;">
    <div class="section-label">Bijlage — De gestelde vragen</div>
    <p style="font-size:13px;color:#6B7A8D;line-height:1.7;margin-bottom:20px;">
      Hieronder staan per domein de stellingen zoals ze aan het team en de leidinggevende zijn voorgelegd.
      Elke stelling is beantwoord op een schaal van 1 (helemaal oneens) tot 5 (helemaal eens).
      Vragen gemarkeerd met <em>(open vraag)</em> zijn met eigen woorden beantwoord; die antwoorden staan eerder in dit rapport.
    </p>
    ${DOMEINEN.map(d => {
      const mwS = d.mwIds
        ? mwStellingen.filter(s => d.mwIds.includes(s.id))
        : mwStellingen.filter(s => s.pijler === d.pijler && s.type === "schaal");
      const mgS = d.mgIds
        ? mgStellingen.filter(s => d.mgIds.includes(s.id))
        : mgStellingen.filter(s => s.pijler === d.pijler && s.type === "schaal");
      const openIds = openIdsMap[d.naam];
      const mwO = openIds
        ? mwStellingen.filter(s => openIds.mw.includes(s.id))
        : mwStellingen.filter(s => s.pijler === d.pijler && s.type === "open");
      const mgO = openIds
        ? mgStellingen.filter(s => openIds.mg.includes(s.id))
        : mgStellingen.filter(s => s.pijler === d.pijler && s.type === "open");
      if (!mwS.length && !mgS.length && !mwO.length && !mgO.length) return "";
      return `
      <div class="bijlage-domein">
        <div class="open-domein" style="color:${d.kleur};">${d.naam}</div>
        <div style="font-size:12px;color:#6B7A8D;line-height:1.6;margin-bottom:10px;">${d.omschrijving || ""}</div>
        ${(mwS.length || mwO.length) ? `
        <div class="bijlage-groep">
          <div class="open-roltitel">Vragen aan medewerkers</div>
          <ol class="bijlage-lijst">
            ${mwS.map(s => `<li>${s.tekst}</li>`).join("")}
            ${mwO.map(s => `<li><em>${s.tekst}</em> <span style="color:#999;">(open vraag)</span></li>`).join("")}
          </ol>
        </div>` : ""}
        ${(mgS.length || mgO.length) ? `
        <div class="bijlage-groep">
          <div class="open-roltitel">Vragen aan de leidinggevende</div>
          <ol class="bijlage-lijst">
            ${mgS.map(s => `<li>${s.tekst}</li>`).join("")}
            ${mgO.map(s => `<li><em>${s.tekst}</em> <span style="color:#999;">(open vraag)</span></li>`).join("")}
          </ol>
        </div>` : ""}
      </div>`;
    }).join("")}
  </div>

</div>
<div class="footer">
  © ${now.getFullYear()} Het Teamkompas · mijnteamkompas.nl · Vertrouwelijk — alleen voor intern gebruik
</div>
</body>
</html>`;

    openRapportAlsPdf(html);
    setGenererend(null);
  };

  // ─── ADVIESRAPPORT: uitgebreid consultancy rapport ────────────────────────
  const genereerAdviesrapport = async (mwLijst, mgLijst, verdiepingen = []) => {
    setRapportError("");
    setGenererend(`advies_${mwLijst.id}`);

    // Altijd verse data ophalen op moment van genereren
    let mwResp, mgResp;
    try {
      const antSnap = await getDocs(collection(db, "antwoorden"));
      const alleAntwoorden = antSnap.docs.map(d => ({ id: d.id, ...d.data() })).filter(a => !a.verwijderd);
      mwResp = alleAntwoorden.filter(a => a.vragenlijstId === mwLijst.id);
      mgResp = alleAntwoorden.filter(a => a.vragenlijstId === mgLijst.id);
      setAntwoorden(alleAntwoorden);
    } catch (err) {
      console.error("Antwoorden ophalen mislukt:", err);
      setGenererend(null);
      return;
    }

    const mwStellingen = mwLijst.stellingen || MEDEWERKERSSCAN_STELLINGEN;
    const mgStellingen = mgLijst.stellingen || MANAGEMENTSCAN_STELLINGEN;

    const now   = new Date();
    const datum = now.toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" });

    const DOMEINEN = [
      {
        naam: "Veiligheid en leiderschap", kleur: "#5A8C3C", lichtKleur: "#f0f6ec", pijler: 0,
        icon: "schild",
        theorie: "Psychologische veiligheid is een sterke voorwaarde voor goed samenwerkende teams. Amy Edmondson (Harvard) liet zien dat teams waarin mensen fouten durven benoemen meer van die fouten leren, en het onderzoek van Google naar effectieve teams (Project Aristotle) vond het de belangrijkste factor van de vijf die het onderzocht. Het gaat niet om harmonie, maar om de bereidheid risico te nemen in interpersoonlijke situaties: een mening geven, een idee opperen, een zorg uitspreken. Wanneer deze veiligheid ontbreekt, trekken mensen zich terug in zelfbescherming. Initiatief droogt op. Innovatie stokt. De leidinggevende speelt hierin een cruciale rol: psychologische veiligheid wordt niet geïnstalleerd via een workshop, maar dagelijks opgebouwd of afgebroken door klein gedrag: hoe gereageerd wordt op een vraag, hoe omgegaan wordt met een fout, of ruimte werkelijk genomen mag worden.",
        gapDuiding: "De gap tussen uw waarneming en de beleving van het team wijst op een blinde vlek in het leiderschap. U ervaart de sfeer als opener dan medewerkers die doen. Dit is een veelvoorkomend patroon: leidinggevenden zien de deur als open; medewerkers ervaren drempels die voor de leidinggevende onzichtbaar zijn. Deze drempels zijn zelden bedoeld, maar altijd voelbaar.",
        geenGapDuiding: "De scores laten weinig verschil zien tussen uw perspectief en dat van het team. Dat is een goed teken van wederzijds begrip op dit domein.",
        acties_manager: [
          { titel: "Kwetsbaarheid als instrument", tekst: "Deel bewust eigen twijfels of fouten in teamoverleggen. Niet als show, maar als signaal: hier mag dat. Wanneer de leidinggevende zelf kwetsbaar is, daalt de drempel voor anderen significant." },
          { titel: "Reageer actief beloningend op tegenstemmen", tekst: "Wanneer iemand een afwijkende mening inbrengt, bedank expliciet: 'Fijn dat je dat zegt, dat hadden we anders gemist.' Dit gedrag, consistent herhaald, herprogrammeert de teamcultuur." },
          { titel: "Introduceer een vaste 'afwijkende mening' ronde", tekst: "Sluit vergaderingen af met de vraag: 'Wat hebben we vandaag niet gezegd dat we wel hadden moeten zeggen?' Dit maakt het structureel veilig om het oneens te zijn." },
          { titel: "Voer individuele check-ins in", tekst: "Plan maandelijks een korte 1-op-1 (15-20 min) zonder agenda. Niet over werk, maar over hoe het gáát. Dit is de meest directe investering in psychologische veiligheid." },
        ],
        acties_team: [
          { titel: "Oefen met kleine risico's", tekst: "Begin met kleine momenten van openheid: een vraag stellen die je normaliter niet stelt, een idee opperen waarvan je twijfelt. Veiligheid groeit door gebruik." },
          { titel: "Bespreek wat veiligheid in dit team betekent", tekst: "Maak dit onderwerp expliciet als team. Wat zijn situaties waarin iedereen zich vrij voelt? Wat zijn patronen die mensen doen zwijgen? Bewustwording is de eerste stap." },
          { titel: "Erken en waardeer bijdragen van anderen", tekst: "Wanneer een collega iets inbrengt dat lastig is, steun dat zichtbaar. Een team dat zijn eigen veiligheid bewaakt is weerbaarder dan een team dat dat van de manager verwacht." },
        ],
      },
      {
        naam: "Beleving van verandering", kleur: "#3A7DBF", lichtKleur: "#edf4fb", pijler: 1,
        icon: "verversen",
        theorie: "Mensen zijn van nature geen tegenstanders van verandering; ze zijn tegenstanders van onduidelijkheid, verlies van controle en het gevoel niet gehoord te worden. De neurowetenschapper David Rock beschrijft dit met het SCARF-model: Status, Certainty, Autonomy, Relatedness en Fairness zijn vijf domeinen die het brein actief monitort op dreiging. Verandering raakt al deze domeinen tegelijk. Zonder bewuste begeleiding activeert verandering een dreigingsrespons: het brein gaat in overlevingsmodus. Wat leidinggevenden daarin overschatten is de kracht van uitleggen. Begrijpen is niet hetzelfde als accepteren. Mensen hebben ruimte nodig om hun eigen betekenis te geven aan verandering, inclusief de weerstand en het verlies.",
        gapDuiding: "Dit is de grootste kloof in uw scan. U ervaart de veranderingen als helder en begrijpelijk; het team ervaart onduidelijkheid, onvoldoende tempo, en onvoldoende ruimte voor emoties en zorgen. Dit verschil is kenmerkend voor leidinggevenden die verandering inhoudelijk goed begeleiden maar de menselijke dimensie onderschatten. De boodschap is overgebracht; de betekenis is nog niet geland.",
        geenGapDuiding: "Team en manager beleven verandering op vergelijkbare wijze. Dit duidt op gezonde communicatie rondom verandertrajecten.",
        acties_manager: [
          { titel: "Onderscheid uitleggen van betekenis geven", tekst: "Informeer niet alleen over wát er verandert en waaróm; creëer ook ruimte voor wat dit met mensen doet. Plan een 'veranderconversatie' los van de informatiestroom: geen presentatie, maar een open gesprek over beleving." },
          { titel: "Maak de reisroute zichtbaar", tekst: "Teken samen met het team de verandering als een reis: waar staan we nu, wat zijn de volgende stappen, wanneer kunnen mensen invloed uitoefenen? Visualiseer dit en hang het op. Duidelijkheid reduceert angst." },
          { titel: "Erken het verlies expliciet", tekst: "Elke verandering betekent ook iets loslaten. Benoem dit: 'Ik begrijp dat dit vraagt dat jullie iets gewends loslaten. Dat is niet niks.' Dit klinkt klein, maar heeft groot effect op acceptatie." },
          { titel: "Betrek het team vroeg en substantieel", tekst: "Consulteer medewerkers niet na de beslissing, maar bij het bepalen van de aanpak. Autonomie in het hoe vergroot de acceptatie van het wat, zelfs als de richting vastligt." },
        ],
        acties_team: [
          { titel: "Benoem concreet wat onduidelijk is", tekst: "Formuleer de specifieke vragen die leven: niet 'dit voelt onzeker', maar 'ik weet niet wat dit betekent voor mijn takenpakket over zes maanden.' Concrete vragen kunnen beantwoord worden; vage zorgen niet." },
          { titel: "Onderscheid bezwaar van vraag", tekst: "Weerstand tegen verandering is vaak een vraag in vermomming. Oefen als team om bezwaren om te zetten in vragen: 'Wat heb ik nodig om dit te omarmen?' opent een gesprek dat 'dit werkt toch nooit' sluit." },
          { titel: "Deel ervaringen uit eerdere veranderingen", tekst: "Welke veranderingen hebben in dit team wél goed gewerkt? Wat maakte dat zo? Dit activeren van positieve veranderervaringen helpt het team zijn eigen verandervermogen te herkennen." },
        ],
      },
      {
        naam: "Energie en motivatie", kleur: "#E8821A", lichtKleur: "#fef5ec", pijler: 2,
        icon: "energie",
        theorie: "Het Job Demands-Resources model (Bakker & Demerouti) toont aan dat bevlogenheid ontstaat op het snijvlak van betekenisvol werk en voldoende hulpbronnen om dat werk te doen. Wanneer taakeisen structureel de beschikbare hulpbronnen overtreffen, ontstaat uitputting. Wanneer hulpbronnen taakeisen overtreffen zonder voldoende uitdaging, ontstaat verveling. De zone van bevlogenheid is smal en vereist actief onderhoud. Motivatie is geen vaste eigenschap van een medewerker; het is de uitkomst van de relatie tussen de persoon, het werk, de context en het leiderschap. Leidinggevenden die motivatieproblemen individualiseren ('hij heeft geen drive') missen de systeemvraag: welke context produceren wij die dit gedrag oproept?",
        gapDuiding: "De gap op dit domein is kleiner dan op verandering en verbeteren, maar significant. U ziet meer energie en voldoening dan medewerkers rapporteren. Dit kan wijzen op een selectieve zichtbaarheid: u ziet de positieve momenten, medewerkers dragen ook de onderstroom van dagelijkse frustraties die niet altijd de weg naar boven vinden.",
        geenGapDuiding: "De energiebeleving wordt door beide partijen vergelijkbaar ingeschat. Dit is een gezonde basis voor verdere ontwikkeling.",
        acties_manager: [
          { titel: "Breng structurele energievreters in kaart", tekst: "Organiseer een 'energieaudit': vraag het team wat energie geeft en wat structureel energie kost. Niet als klaagmoment, maar als probleemanalyse. Focus vervolgens op het wegnemen van de grootste energielek, ook als dat systeem- of organisatievragen oproept." },
          { titel: "Geef betekenis terug aan het werk", tekst: "Verbind het dagelijkse werk expliciet aan de grotere impact: voor de klant, voor de organisatie, voor de samenleving. Mensen willen weten waarom hun bijdrage ertoe doet. Dit gesprek voeren, met regelmaat en oprechtheid, is een van de krachtigste motivatie-interventies." },
          { titel: "Differentieer in motivatiebehoeften", tekst: "Niet iedereen is gemotiveerd door hetzelfde. Voer individuele gesprekken over wat dit werk voor iemand betekenisvol maakt. Pas ondersteuning en uitdaging daarop aan. Dit vereist meer dan een functioneringsgesprek per jaar." },
          { titel: "Bescherm herstelruimte actief", tekst: "Herstel is geen luxe maar een prestatievereiste. Zorg dat pauzes genomen worden, overwerk de uitzondering blijft en vakantie volledig is. Dit begint bij het eigen gedrag van de leidinggevende." },
        ],
        acties_team: [
          { titel: "Signaleer energievreters vroeg en concreet", tekst: "Wacht niet tot uitputting. Benoem bij de leidinggevende of in teamoverleg wanneer iets structureel energie kost, met concrete voorbeelden. Vroege signalering maakt oplossingen mogelijk die later niet meer beschikbaar zijn." },
          { titel: "Investeer in onderlinge hulpbronnen", tekst: "Energie is besmettelijk. Zoek actief de collega's die je energie geven en investeer in die contacten. Help elkaar bij taken die de ander energie kosten maar jou relatief weinig. Wederzijdse hulpbronnen versterken het team als geheel." },
          { titel: "Definieer je eigen energiebronnen", tekst: "Wat maakt dat je 's ochtends met zin aan het werk begint? Zorg dat je werk minstens een deel van die bronnen bevat. Als dat niet het geval is, maak dat bespreekbaar, niet als klacht, maar als concrete vraag om herpositionering." },
        ],
      },
      {
        naam: "Verbeteren en leren", kleur: "#6B4E9E", lichtKleur: "#f3f0f9", pijler: 3,
        icon: "trend",
        theorie: "Organisaties die leren zijn niet organisaties die trainingen organiseren; het zijn organisaties waar leren ingebed is in de dagelijkse praktijk. Chris Argyris onderscheidde single-loop leren (problemen oplossen binnen bestaande aannames) van double-loop leren (het bevragen van de aannames zelf). De meeste teams zijn vaardig in het eerste, maar schieten tekort in het tweede. Eigenaarschap over verbetering, het gevoel dat ik invloed heb op hoe mijn werk beter kan, is de kern van een leercultuur. Wanneer medewerkers verbeterideeën inbrengen die niet worden opgepakt, of wanneer verbeteren als extra taak voelt bovenop de reguliere werkdruk, trekt dit eigenaarschap zich terug. Het resultaat is een team dat uitvoert maar niet evolueert.",
        gapDuiding: "Dit domein laat een van de grootste gaps zien. U ervaart een cultuur van verbeteren en leren; het team ervaart dat verbeterideeën niet landen en dat verbeteren als last voelt. Dit is een kritisch signaal: de infrastructuur van leren is mogelijk aanwezig, maar de cultuur nog niet. Ideeën worden wellicht ontvangen maar niet merkbaar opgepakt, wat het inbrengen ervan geleidelijk ontmoedigt.",
        geenGapDuiding: "De leercultuur wordt door beide partijen vergelijkbaar beleefd. Er is een gezonde basis voor verdere verdieping.",
        acties_manager: [
          { titel: "Sluit de feedbackloop structureel", tekst: "Elke keer dat een verbeteridee wordt ingebracht en niets mee gedaan wordt zonder uitleg, sterft een stuk eigenaarschap. Introduceer een zichtbaar systeem: idee → reactie binnen zeven dagen → besluit met onderbouwing. Maak dit transparant." },
          { titel: "Maak van fouten leermateriaal", tekst: "Voer maandelijks een 'leermoment' in: bespreek één ding dat niet goed ging en wat we er als team van leren. Zonder schuldvraag. Dit normaliseert falen als onderdeel van verbeteren." },
          { titel: "Experimenteerruimte als beleid", tekst: "Reserveer bewust tijd en ruimte voor kleine experimenten: een anders ingerichte werkprocedure, een nieuw hulpmiddel, een andere aanpak van een terugkerend probleem. Klein beginnen, snel leren, breed delen." },
          { titel: "Erken en vier verbeterinitiatieven", tekst: "Wanneer een medewerker een verbetering doorvoert, maak dit zichtbaar in het team. Niet als loftuiting, maar als signaal: dit is hoe we hier werken. Gedrag dat gezien en gewaardeerd wordt, herhaalt zich." },
        ],
        acties_team: [
          { titel: "Breng verbeterideeën gestructureerd in", tekst: "Een idee dat goed geframed is, maakt meer kans. Beschrijf het probleem, de voorgestelde oplossing, de verwachte impact en wat je nodig hebt. Dit vergroot de kans op opvolging en laat zien dat je verder denkt dan klagen." },
          { titel: "Eigenaardschap begint bij jezelf", tekst: "Wacht niet op toestemming voor kleine verbeteringen binnen je eigen werkplek of werkwijze. Begin klein, doe het, deel het. Dit bouwt een reputatie op als iemand die actief bijdraagt aan verbetering." },
          { titel: "Leer van elkaar, niet alleen van trainingen", tekst: "Plan informele kennisdeling: 'Wat heb jij deze week geleerd?' als vaste afsluiter van een teamoverleg. Dit versterkt het collectieve leren zonder extra belasting." },
        ],
      },
      {
        naam: "Samenwerking en communicatie", kleur: "#0F766E", lichtKleur: "#f0faf9", pijler: 4,
        icon: "verbinding",
        mwIds: [1001,1002,1003,1004], mgIds: [2001,2002,2003,2004],
        mwOpenIds: [1005], mgOpenIds: [2005],
        theorie: "Effectieve samenwerking vraagt meer dan goede intenties; het vraagt bewuste afstemming op communicatiestijl, verwachtingen en de manier waarop mensen met misverstanden omgaan. Verschillen in werkstijl en communicatie zijn onvermijdelijk in elk divers team. De vraag is niet hóf die verschillen er zijn, maar of het team ze ziet als bron van kracht of als bron van wrijving. Teams die leren elkaars communicatiestijl te lezen en zich bewust aanpassen, zijn veerkrachtiger, innovatiever en prettiger om in te werken.",
        gapDuiding: "Er is een verschil in hoe de manager en het team de samenwerking en communicatie ervaren. Dit kan duiden op blinde vlekken aan managementkant over wat er werkelijk speelt in de onderlinge dynamiek, of op patronen die medewerkers als normaal zijn gaan beschouwen maar die de leidinggevende nog niet heeft opgemerkt.",
        geenGapDuiding: "Manager en team beoordelen de samenwerking en communicatie vergelijkbaar. Er is een gedeeld beeld van hoe de onderlinge afstemming verloopt.",
        acties_manager: [
          { titel: "Maak communicatiestijlen bespreekbaar", tekst: "Investeer in een gesprek over hoe mensen van nature communiceren. Niet als beoordeling, maar als wederzijds begrip. Dit verlaagt de drempel om stijlverschillen te benoemen als die tot wrijving leiden." },
          { titel: "Normaliseer het corrigeren van misverstanden", tekst: "Wanneer een misverstand ontstaat, maak het bespreekbaar zonder de schuldvraag. Introduceer een teamafspraak: 'Als het niet klopt wat ik hoor, zeg het dan.' Dit maakt het veilig om te corrigeren." },
        ],
        acties_team: [
          { titel: "Vraag door in plaats van aanvullen", tekst: "Wanneer iets onduidelijk is, vraag dan expliciet wat bedoeld wordt voordat je conclusies trekt. Dit voorkomt misverstanden die stilzwijgend escaleren." },
          { titel: "Benoem stijlverschillen als kracht", tekst: "Oefen in het benoemen wat een collega goed doet op een manier die jij anders aanpakt. Dit verschuift het frame van 'anders is lastig' naar 'anders is aanvullend'." },
        ],
      },
      {
        naam: "Richting en betrokkenheid", kleur: "#8B5CF6", lichtKleur: "#f5f3ff", pijler: 4,
        icon: "kompas",
        mwIds: [1027,1028], mgIds: [2027,2028],
        mwOpenIds: [1029], mgOpenIds: [2029, 2030],
        theorie: "Betrokkenheid bij de richting van een team is geen vanzelfsprekendheid; het ontstaat wanneer mensen het gevoel hebben dat ze er daadwerkelijk toe doen. Dat vraagt van de leidinggevende meer dan transparantie over plannen: het vraagt dat medewerkers zichzelf herkennen in de koers. Richting bepalen is geen eenrichtingsverkeer. De meest duurzame beweging ontstaat wanneer de leidinggevende zicht heeft op de menselijke uitdagingen in het team én wanneer medewerkers vertrouwen hebben dat hun inbreng ook echt iets verandert.",
        gapDuiding: "Er zit een verschil in hoe betrokken medewerkers zich voelen bij de richting van het team en hoe de manager dit inschat. Dit kan betekenen dat de leidinggevende meer zicht heeft op de koers dan het team ervaart, of dat medewerkers minder vertrouwen hebben dat hun inbreng echt wordt opgepakt dan de leidinggevende denkt.",
        geenGapDuiding: "De betrokkenheid bij richting en de verwachtingen daarover worden door beide partijen vergelijkbaar beleefd. Er is een gezonde basis van gedeeld perspectief op de koers van het team.",
        acties_manager: [
          { titel: "Maak de eerste stap concreet en zichtbaar", tekst: "Vraag het team expliciet: 'Wat is voor jullie de meest voelbare eerste stap?' en koppel dit terug als actie. Het nakomen van deze afspraak is de meest effectieve manier om vertrouwen op te bouwen." },
          { titel: "Benoem waar de hefboom zit", tekst: "Deel uw eigen beeld van waar de grootste winst te behalen is, en vraag het team daarna om reactie. Dit opent een gesprek over richting in plaats van een presentatie erover." },
        ],
        acties_team: [
          { titel: "Formuleer uw eerste stap als voorstel", tekst: "Schrijf individueel op wat voor jou de meest waardevolle eerste stap zou zijn. Deel dit in het team. Concrete voorstellen zijn krachtiger dan algemene wensen." },
          { titel: "Spreek uit wat vertrouwen geeft of ontbreekt", tekst: "Benoem als team wat nodig is om meer vertrouwen te hebben dat verbeteringen ook echt worden opgepakt. Dit maakt verwachtingen bespreekbaar." },
        ],
      },
    ];

    const gemPijlerLijst = (pijler, resp, stellingen, explicieteIds = null) => {
      const ids = explicieteIds
        ? explicieteIds
        : stellingen.filter(s => s.pijler === pijler && s.type === "schaal").map(s => s.id);
      const vals = resp.flatMap(a => ids.map(id => a.antwoorden?.[id]).filter(v => v !== undefined && v !== null && v !== ""));
      return vals.length ? vals.reduce((s, v) => s + parseFloat(v), 0) / vals.length : null;
    };

    const scores = DOMEINEN.map(d => {
      const mw  = gemPijlerLijst(d.pijler, mwResp, mwStellingen, d.mwIds || null);
      const mg  = gemPijlerLijst(d.pijler, mgResp, mgStellingen, d.mgIds || null);
      const gap = mw !== null && mg !== null ? mg - mw : null;
      return { ...d, mw, mg, gap };
    });

    // Open antwoorden — met expliciete id-mapping voor samenwerking en richting
    const openPerDomein = DOMEINEN.map(d => {
      let mwOpen, mgOpen;
      if (d.mwOpenIds) {
        mwOpen = mwStellingen.filter(s => d.mwOpenIds.includes(s.id));
        mgOpen = mgStellingen.filter(s => d.mgOpenIds.includes(s.id));
      } else {
        mwOpen = mwStellingen.filter(s => s.pijler === d.pijler && s.type === "open");
        mgOpen = mgStellingen.filter(s => s.pijler === d.pijler && s.type === "open");
      }
      const mwAntw = mwOpen.flatMap(s => mwResp.map(a => a.antwoorden?.[s.id]).filter(v => v?.trim().length > 3));
      const mgAntw = mgOpen.flatMap(s => mgResp.map(a => a.antwoorden?.[s.id]).filter(v => v?.trim().length > 3));
      // Voor richting: meerdere open vragen per label
      const mwVragen = mwOpen.map(s => s.tekst).filter(Boolean);
      const mgVragen = mgOpen.map(s => s.tekst).filter(Boolean);
      return { ...d, mwVraag: mwOpen[0]?.tekst || "", mgVraag: mgOpen[0]?.tekst || "", mwVragen, mgVragen, mwAntw, mgAntw };
    });

    const scoreKleur  = s => !s || isNaN(s) ? "#999" : s >= 4 ? "#2ecc71" : s >= 3 ? "#f39c12" : "#e74c3c";
    const scoreLabel  = s => !s || isNaN(s) ? "—" : s >= 4 ? "Sterk" : s >= 3 ? "Aandacht nodig" : "Prioriteit";
    const gapKleur    = gap => gap === null ? "#999" : Math.abs(gap) >= 1.0 ? "#e74c3c" : Math.abs(gap) >= 0.5 ? "#f39c12" : "#2ecc71";
    const prioriteit  = scores.slice().sort((a,b) => (b.gap||0) - (a.gap||0));

    const minScore    = scores.reduce((min, s) => s.mw !== null && s.mw < (min?.mw ?? 99) ? s : min, null);
    const maxGap      = scores.reduce((max, s) => s.gap !== null && s.gap > (max?.gap ?? -99) ? s : max, null);

    const balk = (score, kleur, breedte = 180) => score !== null
      ? `<div style="display:flex;align-items:center;gap:10px;">
          <div style="width:${breedte}px;height:8px;background:#eee;border-radius:4px;overflow:hidden;flex-shrink:0;">
            <div style="height:100%;border-radius:4px;background:${kleur};width:${(score/5)*100}%;"></div>
          </div>
          <span style="font-size:15px;font-weight:700;color:${kleur};">${score.toFixed(1)}</span>
         </div>`
      : `<span style="color:#aaa;font-size:13px;">—</span>`;

    const html = `<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>Adviesrapport — ${mwLijst.naam}</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Inter', 'Segoe UI', sans-serif; background: #f4f6f9; color: #1a1a2e; font-size: 14px; line-height: 1.6; }

  /* ── Cover ── */
  .cover { background: #0D1B2A; min-height: 100vh; display: flex; flex-direction: column; padding: 0; page-break-after: always; position: relative; overflow: hidden; }
  .cover-accent { height: 6px; display: flex; }
  .cover-accent div { flex: 1; }
  .cover-body { flex: 1; display: flex; flex-direction: column; justify-content: space-between; padding: 80px 80px 60px; }
  .cover-tag { font-size: 11px; color: #0F766E; font-weight: 700; letter-spacing: 3px; text-transform: uppercase; margin-bottom: 48px; }
  .cover-title { font-size: 52px; font-weight: 800; color: #ffffff; line-height: 1.1; margin-bottom: 20px; max-width: 700px; }
  .cover-subtitle { font-size: 20px; color: rgba(255,255,255,0.5); font-weight: 300; margin-bottom: 60px; }
  .cover-meta-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0; border-top: 1px solid rgba(255,255,255,0.08); padding-top: 32px; }
  .cover-meta-item { padding-right: 32px; }
  .cover-meta-label { font-size: 10px; color: rgba(255,255,255,0.45); text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 6px; }
  .cover-meta-value { font-size: 16px; font-weight: 600; color: #ffffff; }
  .cover-deco { position: absolute; right: -80px; top: 50%; transform: translateY(-50%); width: 500px; height: 500px; border-radius: 50%; background: rgba(15,118,110,0.06); border: 1px solid rgba(15,118,110,0.08); }
  .cover-deco2 { position: absolute; right: 40px; top: 50%; transform: translateY(-50%); width: 340px; height: 340px; border-radius: 50%; background: rgba(15,118,110,0.05); border: 1px solid rgba(15,118,110,0.07); }

  /* ── Layout ── */
  .content { max-width: 980px; margin: 0 auto; padding: 60px 40px; }
  .page-break { page-break-before: always; }

  /* ── Secties ── */
  .chapter { margin-bottom: 64px; }
  .chapter-label { font-size: 10px; color: #0F766E; font-weight: 700; letter-spacing: 3px; text-transform: uppercase; margin-bottom: 8px; }
  .chapter-title { font-size: 28px; font-weight: 800; color: #0D1B2A; margin-bottom: 6px; line-height: 1.2; }
  .chapter-sub { font-size: 15px; color: #6B7A8D; margin-bottom: 32px; font-weight: 400; }
  .divider { height: 1px; background: #eaecf0; margin: 40px 0; }

  /* ── Leidende inzichten ── */
  .insight-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 32px; }
  .insight-card { border-radius: 12px; padding: 24px; }
  .insight-label { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 10px; }
  .insight-value { font-size: 40px; font-weight: 800; line-height: 1; margin-bottom: 6px; }
  .insight-desc { font-size: 12px; color: #6B7A8D; line-height: 1.5; }

  /* ── Samenvatting scorekaarten ── */
  .score-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 40px; }
  .score-card { background: white; border-radius: 14px; padding: 28px; box-shadow: 0 2px 16px rgba(0,0,0,0.05); border-left: 4px solid; }
  .score-card-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; }
  .score-card-naam { font-size: 13px; font-weight: 700; }
  .score-card-icon { font-size: 20px; }
  .score-rij { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
  .score-rolabel { font-size: 11px; font-weight: 600; width: 100px; flex-shrink: 0; color: #6B7A8D; }
  .score-pill { font-size: 10px; font-weight: 700; padding: 3px 8px; border-radius: 20px; }
  .gap-indicator { display: flex; align-items: center; gap: 8px; margin-top: 14px; padding-top: 14px; border-top: 1px solid #f0f0f0; }
  .gap-badge { font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 20px; }

  /* ── Gap tabel ── */
  .gap-table { width: 100%; border-collapse: collapse; }
  .gap-table th { font-size: 10px; text-transform: uppercase; letter-spacing: 1px; color: #9aa3af; font-weight: 700; padding: 0 20px 14px; text-align: left; border-bottom: 2px solid #f0f0f0; }
  .gap-table th.c { text-align: center; }
  .gap-table td { padding: 18px 20px; border-bottom: 1px solid #f8f9fa; vertical-align: middle; font-size: 13px; }
  .gap-table tr:last-child td { border-bottom: none; }
  .dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; margin-right: 8px; vertical-align: middle; }
  .gap-pil { display: inline-flex; align-items: center; gap: 5px; font-size: 12px; font-weight: 700; padding: 5px 12px; border-radius: 20px; }

  /* ── Domeinsectie ── */
  .domein-section { background: white; border-radius: 16px; padding: 40px; margin-bottom: 32px; box-shadow: 0 2px 20px rgba(0,0,0,0.05); page-break-inside: avoid; }
  .domein-header { display: flex; align-items: flex-start; gap: 20px; margin-bottom: 28px; }
  .domein-icon { width: 52px; height: 52px; border-radius: 14px; display: flex; align-items: center; justify-content: center; font-size: 22px; flex-shrink: 0; }
  .domein-titels { flex: 1; }
  .domein-naam { font-size: 20px; font-weight: 800; margin-bottom: 4px; }
  .domein-scores-inline { display: flex; gap: 20px; align-items: center; flex-wrap: wrap; }
  .score-inline { display: flex; align-items: center; gap: 6px; }
  .score-inline-label { font-size: 11px; color: #6B7A8D; font-weight: 600; }
  .score-inline-val { font-size: 18px; font-weight: 800; }

  .theorie-blok { background: #f8f9fb; border-radius: 10px; padding: 20px 24px; margin-bottom: 24px; border-left: 3px solid #dde1e9; }
  .theorie-label { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; color: #9aa3af; margin-bottom: 10px; }
  .theorie-tekst { font-size: 13px; color: #3d4555; line-height: 1.75; }

  .gap-duiding { border-radius: 10px; padding: 18px 22px; margin-bottom: 24px; }
  .gap-duiding-label { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 8px; }
  .gap-duiding-tekst { font-size: 13px; line-height: 1.75; }

  .open-sectie { margin-bottom: 24px; }
  .open-label { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; color: #9aa3af; margin-bottom: 12px; }
  .open-item { background: #f8f9fb; border-radius: 8px; padding: 12px 16px; margin-bottom: 8px; font-size: 13px; line-height: 1.65; color: #444; border-left: 3px solid; }

  .acties-blok { margin-bottom: 0; }
  .acties-label { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; color: #9aa3af; margin-bottom: 14px; }
  .acties-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .actie-kaart { border-radius: 10px; padding: 18px 20px; border: 1px solid #eee; }
  .actie-titel { font-size: 13px; font-weight: 700; color: #0D1B2A; margin-bottom: 6px; }
  .actie-tekst { font-size: 12px; color: #5b6775; line-height: 1.65; }
  .acties-roltitel { font-size: 12px; font-weight: 700; color: #0D1B2A; margin: 16px 0 10px; display: flex; align-items: center; gap: 6px; }

  /* ── Conclusie ── */
  .conclusie-box { background: #0D1B2A; color: white; border-radius: 16px; padding: 40px 44px; margin-bottom: 32px; }
  .conclusie-label { font-size: 10px; color: #0F766E; font-weight: 700; letter-spacing: 3px; text-transform: uppercase; margin-bottom: 16px; }
  .conclusie-title { font-size: 22px; font-weight: 700; margin-bottom: 16px; }
  .conclusie-tekst { font-size: 13px; color: rgba(255,255,255,0.7); line-height: 1.8; }
  .prioriteit-rij { display: flex; align-items: center; gap: 14px; padding: 14px 0; border-bottom: 1px solid rgba(255,255,255,0.07); }
  .prioriteit-rij:last-child { border-bottom: none; }
  .prioriteit-nr { width: 28px; height: 28px; border-radius: 50%; background: rgba(15,118,110,0.25); color: #0F766E; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .prioriteit-naam { font-size: 14px; font-weight: 600; color: white; flex: 1; }
  .prioriteit-gap { font-size: 12px; color: rgba(255,255,255,0.45); }

  .vervolgstap-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; margin-top: 32px; }
  .vervolgstap-kaart { background: white; border-radius: 12px; padding: 22px; box-shadow: 0 2px 12px rgba(0,0,0,0.05); }
  .vervolgstap-nr { font-size: 32px; font-weight: 800; color: #eee; margin-bottom: 8px; }
  .vervolgstap-titel { font-size: 13px; font-weight: 700; color: #0D1B2A; margin-bottom: 6px; }
  .vervolgstap-tekst { font-size: 12px; color: #6B7A8D; line-height: 1.6; }

  .footer { text-align: center; padding: 40px 20px; color: #b0b8c4; font-size: 11px; border-top: 1px solid #eaecf0; margin-top: 40px; }

  @media print {
    body { background: white; }
    .content { padding: 30px 20px; }
    .cover { min-height: unset; padding-bottom: 40px; }
    .page-break { page-break-before: always; }
    .domein-section { page-break-inside: avoid; box-shadow: none; border: 1px solid #eee; }
  }
</style>
</head>
<body>

<!-- ════════════════════════════════════════
     COVER
════════════════════════════════════════ -->
<div class="cover">
  <div class="cover-accent">
    <div style="background:#5A8C3C;"></div>
    <div style="background:#3A7DBF;"></div>
    <div style="background:#E8821A;"></div>
    <div style="background:#6B4E9E;"></div>
  </div>
  <div class="cover-deco"></div>
  <div class="cover-deco2"></div>
  <div class="cover-body">
    <div>
      <div class="cover-tag">Het Teamkompas · Adviesrapport</div>
      <div class="cover-title">Teamanalyse &amp;<br/>Ontwikkeladvies</div>
      <div class="cover-subtitle">${mwLijst.naam} · ${mwLijst.klant}</div>
    </div>
    <div class="cover-meta-grid">
      <div class="cover-meta-item">
        <div class="cover-meta-label">Opgesteld op</div>
        <div class="cover-meta-value">${datum}</div>
      </div>
      <div class="cover-meta-item">
        <div class="cover-meta-label">Medewerkers</div>
        <div class="cover-meta-value">${mwResp.length} respondenten</div>
      </div>
      <div class="cover-meta-item">
        <div class="cover-meta-label">Leidinggevende</div>
        <div class="cover-meta-value">${mgResp.length} respondent${mgResp.length !== 1 ? "en" : ""}</div>
      </div>
      <div class="cover-meta-item">
        <div class="cover-meta-label">Instrument</div>
        <div class="cover-meta-value">Het Teamkompas</div>
      </div>
    </div>
  </div>
</div>

<!-- ════════════════════════════════════════
     INHOUD
════════════════════════════════════════ -->
<div class="content">

  <!-- ── Inleiding ── -->
  <div class="chapter">
    <div class="chapter-label">01 · Inleiding</div>
    <div class="chapter-title">Wat dit rapport u vertelt</div>
    <div class="chapter-sub">En hoe u er het meeste uit haalt</div>

    <p style="font-size:14px;color:#3d4555;line-height:1.85;margin-bottom:20px;">
      Voor u ligt het adviesrapport op basis van de Teamscan van Het Teamkompas. Dit rapport combineert de resultaten van de medewerkerscan en de managementscan tot één geïntegreerd beeld van hoe uw team functioneert, en waar de grootste kansen liggen voor ontwikkeling.
    </p>
    <p style="font-size:14px;color:#3d4555;line-height:1.85;margin-bottom:20px;">
      Het rapport is opgebouwd langs vier domeinen: <strong>Veiligheid &amp; Leiderschap</strong>, <strong>Beleving van verandering</strong>, <strong>Energie &amp; Motivatie</strong> en <strong>Verbeteren &amp; Leren</strong>. Deze domeinen vormen samen het fundament van een goed functionerend team. Ze zijn niet los van elkaar te zien: veiligheid beïnvloedt energie, energie beïnvloedt het vermogen tot verandering, en verandering vraagt om een cultuur van leren.
    </p>
    <p style="font-size:14px;color:#3d4555;line-height:1.85;">
      Bijzonder aan dit rapport is de <strong>perceptiegap</strong>: het verschil tussen hoe de leidinggevende het team ervaart en hoe het team zichzelf ervaart. Waar deze gap groot is, ligt niet een schuldvraag maar een ontwikkelkans. De adviezen in dit rapport zijn direct toepasbaar, zonder grote reorganisaties of extra budgetten.
    </p>
  </div>

  <div class="divider"></div>

  <!-- ── Leidende inzichten ── -->
  <div class="chapter">
    <div class="chapter-label">02 · Leidende inzichten</div>
    <div class="chapter-title">Wat direct opvalt</div>
    <div class="chapter-sub">De drie meest bepalende signalen uit de data</div>

    <div class="insight-grid">
      <div class="insight-card" style="background:${minScore?.lichtKleur||'#f0f6ec'};border:1px solid ${minScore?.kleur||'#5A8C3C'}22;">
        <div class="insight-label" style="color:${minScore?.kleur||'#5A8C3C'};">Domein met laagste teamscore</div>
        <div class="insight-value" style="color:${minScore?.kleur||'#5A8C3C'};">${minScore?.mw?.toFixed(1) || "—"}</div>
        <div style="font-size:14px;font-weight:600;color:#0D1B2A;margin-bottom:4px;">${minScore?.naam || "—"}</div>
        <div class="insight-desc">Dit domein verdient prioritaire aandacht vanuit het perspectief van het team.</div>
      </div>
      <div class="insight-card" style="background:${maxGap?.lichtKleur||'#edf4fb'};border:1px solid ${maxGap?.kleur||'#3A7DBF'}22;">
        <div class="insight-label" style="color:${maxGap?.kleur||'#3A7DBF'};">Grootste perceptiegap</div>
        <div class="insight-value" style="color:${maxGap?.kleur||'#3A7DBF'};">+${maxGap?.gap?.toFixed(2) || "—"}</div>
        <div style="font-size:14px;font-weight:600;color:#0D1B2A;margin-bottom:4px;">${maxGap?.naam || "—"}</div>
        <div class="insight-desc">Hier is het verschil in perceptie tussen leidinggevende en team het grootst.</div>
      </div>
    </div>

    <div style="background:white;border-radius:14px;padding:32px;box-shadow:0 2px 16px rgba(0,0,0,0.05);margin-bottom:0;">
      <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:#9aa3af;margin-bottom:20px;">Domeinoverzicht — scores op schaal 1–5</div>
      <table class="gap-table">
        <thead>
          <tr>
            <th>Domein</th>
            <th class="c">Team</th>
            <th class="c">Manager</th>
            <th class="c">Gap</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${scores.map(s => {
            const gc = gapKleur(s.gap);
            return `<tr>
              <td><span class="dot" style="background:${s.kleur};"></span><strong style="color:${s.kleur};">${s.naam}</strong></td>
              <td style="text-align:center;font-size:18px;font-weight:800;color:${scoreKleur(s.mw)};">${s.mw?.toFixed(1) || "—"}</td>
              <td style="text-align:center;font-size:18px;font-weight:800;color:${scoreKleur(s.mg)};">${s.mg?.toFixed(1) || "—"}</td>
              <td style="text-align:center;"><span class="gap-pil" style="background:${gc}15;color:${gc};">${s.gap !== null ? (s.gap > 0 ? "▲ +" : "▼ ") + s.gap.toFixed(2) : "—"}</span></td>
              <td><span class="score-pill" style="background:${scoreKleur(s.mw)}15;color:${scoreKleur(s.mw)};">${scoreLabel(s.mw)}</span></td>
            </tr>`;
          }).join("")}
        </tbody>
      </table>
    </div>
  </div>

  <div class="divider page-break"></div>

  <!-- ── Per domein ── -->
  <div class="chapter">
    <div class="chapter-label">03 · Domeinanalyse</div>
    <div class="chapter-title">Diepteanalyse per domein</div>
    <div class="chapter-sub">Theorie, data, perceptie en concrete adviezen</div>

    ${scores.map((s, idx) => {
      const open = openPerDomein[idx];
      const heeftOpen = open.mwAntw.length > 0 || open.mgAntw.length > 0;
      const gapAbs = s.gap !== null ? Math.abs(s.gap) : 0;
      const gapTekst = s.gap !== null
        ? `${s.gap > 0 ? "+" : ""}${s.gap.toFixed(2)} — ${gapAbs >= 1.0 ? "Grote kloof" : gapAbs >= 0.5 ? "Merkbaar verschil" : "Kleine kloof"}`
        : "Geen gap-data";
      const gc = gapKleur(s.gap);
      const duidingTekst = gapAbs >= 0.5 ? s.gapDuiding : s.geenGapDuiding;

      return `
      <div class="domein-section" ${idx > 0 ? 'style="margin-top:32px;"' : ''}>

        <div class="domein-header">
          <div class="domein-icon" style="background:${s.lichtKleur};">${icoonSvg(s.icon, { grootte: 20, kleur: s.kleur })}</div>
          <div class="domein-titels">
            <div class="domein-naam" style="color:${s.kleur};">${s.naam}</div>
            <div class="domein-scores-inline">
              <div class="score-inline">
                <span class="score-inline-label">Team</span>
                <span class="score-inline-val" style="color:${scoreKleur(s.mw)};">${s.mw?.toFixed(1) || "—"}</span>
              </div>
              <div style="width:1px;height:20px;background:#eee;"></div>
              <div class="score-inline">
                <span class="score-inline-label">Manager</span>
                <span class="score-inline-val" style="color:${scoreKleur(s.mg)};">${s.mg?.toFixed(1) || "—"}</span>
              </div>
              <div style="width:1px;height:20px;background:#eee;"></div>
              <span class="gap-pil" style="background:${gc}15;color:${gc};">${s.gap !== null ? (s.gap > 0 ? "▲ +" : "▼ ") + s.gap.toFixed(2) : "—"} gap</span>
            </div>
          </div>
        </div>

        <div class="theorie-blok">
          <div class="theorie-label">Theoretische achtergrond</div>
          <div class="theorie-tekst">${s.theorie}</div>
        </div>

        <div class="gap-duiding" style="background:${gc}0d;border:1px solid ${gc}22;">
          <div class="gap-duiding-label" style="color:${gc};">Wat de data zegt</div>
          <div class="gap-duiding-tekst" style="color:#3d4555;">${duidingTekst}</div>
        </div>

        ${heeftOpen ? `
        <div class="open-sectie">
          <div class="open-label">Wat mensen zelf zeggen</div>
          ${open.mwAntw.length > 0 ? `
          <div style="font-size:11px;color:#6B7A8D;font-weight:600;margin-bottom:8px;">MEDEWERKERS</div>
          ${open.mwVragen && open.mwVragen.length > 1
            ? open.mwVragen.map((vraag, vi) => {
                const vragAntw = (open.mwOpenIds || []).length > 1
                  ? mwResp.map(a => a.antwoorden?.[(mwStellingen.filter(s => s.type==="open" && open.mwOpenIds?.includes(s.id))[vi] || {}).id]).filter(v => v?.trim().length > 3)
                  : open.mwAntw;
                return vragAntw.length > 0 ? `<div style="font-size:11px;color:#9aa3af;font-style:italic;margin-bottom:6px;margin-top:8px;">${vraag}</div>${vragAntw.map(a => `<div class="open-item" style="border-color:${s.kleur};">${a}</div>`).join("")}` : "";
              }).join("")
            : (open.mwVraag ? `<div style="font-size:11px;color:#9aa3af;font-style:italic;margin-bottom:6px;">${open.mwVraag}</div>` : "") +
              open.mwAntw.map(a => `<div class="open-item" style="border-color:${s.kleur};">${a}</div>`).join("")
          }` : ""}
          ${open.mgAntw.length > 0 ? `
          <div style="font-size:11px;color:#6B7A8D;font-weight:600;margin-bottom:8px;margin-top:12px;">MANAGER</div>
          ${open.mgVragen && open.mgVragen.length > 1
            ? open.mgVragen.map((vraag, vi) => {
                const stelling = mgStellingen.filter(s => s.type==="open" && (open.mgOpenIds||[]).includes(s.id))[vi];
                const vragAntw = stelling ? mgResp.map(a => a.antwoorden?.[stelling.id]).filter(v => v?.trim().length > 3) : [];
                return vragAntw.length > 0 ? `<div style="font-size:11px;color:#9aa3af;font-style:italic;margin-bottom:6px;margin-top:8px;">${vraag}</div>${vragAntw.map(a => `<div class="open-item" style="border-color:${s.kleur};opacity:0.85;">${a}</div>`).join("")}` : "";
              }).join("")
            : (open.mgVraag ? `<div style="font-size:11px;color:#9aa3af;font-style:italic;margin-bottom:6px;">${open.mgVraag}</div>` : "") +
              open.mgAntw.map(a => `<div class="open-item" style="border-color:${s.kleur};opacity:0.85;">${a}</div>`).join("")
          }` : ""}
        </div>` : ""}

        <div class="acties-blok">
          <div class="acties-label">Concrete adviezen</div>
          <div class="acties-roltitel" style="color:${s.kleur};">Voor de leidinggevende</div>
          <div class="acties-grid">
            ${s.acties_manager.map(a => `
            <div class="actie-kaart" style="border-color:${s.kleur}22;background:${s.lichtKleur};">
              <div class="actie-titel">${a.titel}</div>
              <div class="actie-tekst">${a.tekst}</div>
            </div>`).join("")}
          </div>
          <div class="acties-roltitel">Voor het team</div>
          <div class="acties-grid">
            ${s.acties_team.map(a => `
            <div class="actie-kaart">
              <div class="actie-titel">${a.titel}</div>
              <div class="actie-tekst">${a.tekst}</div>
            </div>`).join("")}
          </div>
        </div>

      </div>`;
    }).join("")}
  </div>

  <div class="divider page-break"></div>

  ${verdiepingen.length > 0 ? `
  <!-- ── Verdiepende scans ── -->
  <div class="chapter">
    <div class="chapter-label">04 · Verdiepende scans</div>
    <div class="chapter-title">Aanvullende inzichten per domein</div>
    <div class="chapter-sub">Resultaten van de ingezette verdiepende meting${verdiepingen.length > 1 ? "en" : ""}</div>

    ${verdiepingen.map(v => {
      const vResp = antwoordenVoor(v.id);
      const isJDR = v.type === "verdieping_energie_motivatie";
      const vLabelMap = {
        verdieping_veiligheid_leiderschap: { label: "Veiligheid en leiderschap", sub: "Gebaseerd op de 9 kenmerken van Secure Base Leadership (Kohlrieser, Goldsworthy & Cooke)", kleur: "#5A8C3C", licht: "#f0f6ec" },
        verdieping_beleving_verandering:   { label: "Beleving van verandering", sub: "Gebaseerd op het SCARF-model (Rock, 2008): neurowetenschappelijke inzichten over breinvriendelijk leiderschap", kleur: "#3A7DBF", licht: "#edf4fb" },
        verdieping_energie_motivatie:      { label: "Energie en motivatie", sub: "Gebaseerd op het JD-R model (Bakker & Demerouti): taakeisen (laag = gunstig), hulpbronnen & bevlogenheid (hoog = gunstig), uitputting (laag = gunstig)", kleur: "#E8821A", licht: "#fef5ec" },
        verdieping_verbeteren_leren:       { label: "Verbeteren en leren", sub: "Gebaseerd op Lean- en Agile-principes: zelfreflectie leidinggevende en teamspiegel", kleur: "#6B4E9E", licht: "#f3f0f9" },
        verdieping_gecombineerd:           { label: "Gecombineerde verdieping", sub: "Meerdere domeinen in één verdiepende meting gecombineerd", kleur: "#0F766E", licht: "#f0faf9" },
      };
      const meta = vLabelMap[v.type] || { label: v.naam, sub: "", kleur: "#0F766E", licht: "#f4f7f9" };

      const dimMap = new Map();
      (v.stellingen || []).filter(s => s.type === "schaal").forEach(s => {
        const key  = s.dimensieCode || s.dimensie || `pijler_${s.pijler}`;
        const naam = s.dimensie || key;
        const code = s.dimensieCode || "";
        if (!dimMap.has(key)) dimMap.set(key, { naam, code, ids: [] });
        dimMap.get(key).ids.push(s.id);
      });

      const dims = Array.from(dimMap.values());
      const dimScores = dims.map(d => {
        const vals = vResp.flatMap(a => d.ids.map(id => a.antwoorden?.[id]).filter(v => v !== undefined && v !== null && v !== ""));
        const gem  = vals.length ? vals.reduce((s,v) => s + parseFloat(v), 0) / vals.length : null;
        // JD-R: taakeisen (A) en uitputting (C2) zijn omgekeerd — laag is goed
        const isOmgekeerd = isJDR && (d.code.startsWith("A") || d.code === "C2");
        // Omreken naar "positieve richting" voor vergelijking sterkste/zwakste
        const gemPositief = gem !== null ? (isOmgekeerd ? 6 - gem : gem) : null;
        return { ...d, gem, isOmgekeerd, gemPositief };
      });

      // Sterkste = hoogste positieve score; zwakste = laagste positieve score
      const gesorteerd = dimScores.filter(d => d.gemPositief !== null).sort((a,b) => b.gemPositief - a.gemPositief);
      const sterkst = gesorteerd[0];
      const zwakst  = gesorteerd[gesorteerd.length - 1];

      return `
      <div class="domein-section" style="margin-bottom:24px;">
        <div class="domein-header">
          <div class="domein-icon" style="background:${meta.licht};">${icoonSvg("zoeken", { grootte: 20 })}</div>
          <div class="domein-titels">
            <div class="domein-naam" style="color:${meta.kleur};">${meta.label} — Verdieping</div>
            <div style="font-size:12px;color:#6B7A8D;margin-top:4px;">${meta.sub}</div>
          </div>
        </div>

        <div style="display:flex;gap:16px;margin-bottom:20px;flex-wrap:wrap;">
          <div style="background:#f8f9fb;border-radius:10px;padding:14px 18px;flex:1;min-width:140px;">
            <div style="font-size:10px;color:#9aa3af;font-weight:700;text-transform:uppercase;letter-spacing:1px;margin-bottom:4px;">Respondenten</div>
            <div style="font-size:24px;font-weight:800;color:${meta.kleur};">${vResp.length}</div>
          </div>
          <div style="background:#f8f9fb;border-radius:10px;padding:14px 18px;flex:1;min-width:140px;">
            <div style="font-size:10px;color:#9aa3af;font-weight:700;text-transform:uppercase;letter-spacing:1px;margin-bottom:4px;">Dimensies gemeten</div>
            <div style="font-size:24px;font-weight:800;color:${meta.kleur};">${dims.length}</div>
          </div>
          ${sterkst ? `<div style="background:${meta.licht};border-radius:10px;padding:14px 18px;flex:2;min-width:200px;border:1px solid ${meta.kleur}22;">
            <div style="font-size:10px;color:${meta.kleur};font-weight:700;text-transform:uppercase;letter-spacing:1px;margin-bottom:4px;">Sterkste dimensie${sterkst.isOmgekeerd ? " (laag = goed)" : ""}</div>
            <div style="font-size:14px;font-weight:700;color:#0D1B2A;">${sterkst.naam} — <span style="color:#2ecc71;">${sterkst.gem?.toFixed(1)}</span></div>
          </div>` : ""}
          ${zwakst && zwakst !== sterkst ? `<div style="background:#fff8f7;border-radius:10px;padding:14px 18px;flex:2;min-width:200px;border:1px solid #e74c3c22;">
            <div style="font-size:10px;color:#e74c3c;font-weight:700;text-transform:uppercase;letter-spacing:1px;margin-bottom:4px;">Aandachtsdimensie${zwakst.isOmgekeerd ? " (hoog = belasting)" : ""}</div>
            <div style="font-size:14px;font-weight:700;color:#0D1B2A;">${zwakst.naam} — <span style="color:#e74c3c;">${zwakst.gem?.toFixed(1)}</span></div>
          </div>` : ""}
        </div>

        ${isJDR ? `<div style="background:#fff8f0;border-radius:8px;padding:10px 14px;margin-bottom:16px;font-size:12px;color:#9a6800;border-left:3px solid #E8821A;">
          <strong>Leeswijzer JD-R model:</strong> Taakeisen (A1–A5) en Uitputting (C2): een <em>lage</em> score is gunstig; deze zijn gemarkeerd met ↓.
          Hulpbronnen (B1–B5) en Bevlogenheid (C1): een <em>hoge</em> score is gunstig.
        </div>` : ""}

        ${vResp.length === 0
          ? `<div style="background:#f8f9fb;border-radius:10px;padding:18px 22px;color:#aaa;font-size:13px;">Nog geen respondenten. Resultaten worden hier getoond zodra de verdiepende scan ingevuld is.</div>`
          : `<div>
              <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:#9aa3af;margin-bottom:14px;">Scores per dimensie</div>
              ${dimScores.map(d => {
                // Kleur op basis van richting: omgekeerde dimensies kleuren rood bij hoge score
                const kleur = d.gem === null ? "#aaa"
                  : d.isOmgekeerd
                    ? (d.gem <= 2 ? "#2ecc71" : d.gem <= 3.5 ? "#f39c12" : "#e74c3c")
                    : (d.gem >= 4 ? "#2ecc71" : d.gem >= 3 ? "#f39c12" : "#e74c3c");
                const richtingLabel = d.isOmgekeerd ? " ↓" : "";
                return `<div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
                  <div style="font-size:12px;color:#3d4555;width:220px;flex-shrink:0;line-height:1.3;">${d.naam}${richtingLabel}</div>
                  <div style="flex:1;height:10px;background:#eee;border-radius:5px;overflow:hidden;">
                    <div style="height:100%;border-radius:5px;background:${kleur};width:${d.gem ? (d.gem/5)*100 : 0}%;"></div>
                  </div>
                  <div style="font-size:15px;font-weight:700;color:${kleur};min-width:32px;text-align:right;">${d.gem ? d.gem.toFixed(1) : "—"}</div>
                </div>`;
              }).join("")}
            </div>`
        }
      </div>`;
    }).join("")}
  </div>

  <div class="divider page-break"></div>
  ` : ""}

  <!-- ── Conclusie & vervolgstappen ── -->
  <div class="chapter">
    <div class="chapter-label">${verdiepingen.length > 0 ? "05" : "04"} · Conclusie</div>
    <div class="chapter-title">Prioriteiten en vervolgstappen</div>
    <div class="chapter-sub">Waar te beginnen en hoe verder</div>

    <div class="conclusie-box">
      <div class="conclusie-label">Prioritering op basis van gap</div>
      <div class="conclusie-title">Aanbevolen volgorde van aanpak</div>
      <div class="conclusie-tekst" style="margin-bottom:24px;">
        Onderstaande prioritering is gebaseerd op de combinatie van teamscores en perceptiegaps.
        Domeinen met een lage teamscore én een grote gap vragen om de meeste aandacht,
        omdat ze zowel een prestatiekloof als een bewustzijnskloof vertegenwoordigen.
      </div>
      ${prioriteit.map((s, i) => `
      <div class="prioriteit-rij">
        <div class="prioriteit-nr">${i+1}</div>
        <div>
          <div class="prioriteit-naam">${s.naam}</div>
          <div class="prioriteit-gap">Teamscore ${s.mw?.toFixed(1)||"—"} · Gap ${s.gap !== null ? (s.gap>0?"+":"")+s.gap.toFixed(2) : "—"} · ${Math.abs(s.gap||0)>=1.0?"Grote kloof":Math.abs(s.gap||0)>=0.5?"Merkbaar verschil":"Kleine kloof"}</div>
        </div>
      </div>`).join("")}
    </div>

    <div class="vervolgstap-grid">
      <div class="vervolgstap-kaart">
        <div class="vervolgstap-nr">01</div>
        <div class="vervolgstap-titel">Bespreek dit rapport</div>
        <div class="vervolgstap-tekst">Plan een teamgesprek om de resultaten te bespreken. Niet als presentatie, maar als gesprek. Vraag: "Herkent u dit? Wat verrast u?" Maak de data van iedereen.</div>
      </div>
      <div class="vervolgstap-kaart">
        <div class="vervolgstap-nr">02</div>
        <div class="vervolgstap-titel">Kies één prioriteit</div>
        <div class="vervolgstap-tekst">Begin bij het domein met de grootste gap én de laagste teamscore. Formuleer samen drie concrete acties en wijs een eigenaar aan per actie. Doe minder, maar doe het goed.</div>
      </div>
      <div class="vervolgstap-kaart">
        <div class="vervolgstap-nr">03</div>
        <div class="vervolgstap-titel">Meet over 90 dagen</div>
        <div class="vervolgstap-tekst">Herhaal de scan over drie maanden. Niet als controle, maar als kompas. Kleine verschuivingen zijn betekenisvol. Vier wat beter gaat; dat bekrachtigt de beweging.</div>
      </div>
    </div>
  </div>

</div>

<div class="footer">
  © ${now.getFullYear()} Het Teamkompas · mijnteamkompas.nl · Vertrouwelijk — uitsluitend bestemd voor de leidinggevende van ${mwLijst.klant}
</div>

</body>
</html>`;

    downloadHtmlRapport(
      `adviesrapport-${mwLijst.klant.toLowerCase().replace(/\s+/g, "-")}-${mwLijst.naam.toLowerCase().replace(/\s+/g, "-")}.html`,
      html
    );
    setGenererend(null);
  };

  const genereerRapport = (lijst) => {
    setRapportError("");
    setGenererend(lijst.id);
    const resp       = antwoordenVoor(lijst.id);

    if (isVeiligheidLeiderschapVerdieping(lijst)) {
      try {
        genereerRapportVeiligheidLeiderschap(lijst, resp);
      } finally {
        setGenererend(null);
      }
      return;
    }

    if (isVerbeterenLerenVerdieping(lijst)) {
      try {
        genereerRapportVerbeterenLeren(lijst, resp);
      } finally {
        setGenererend(null);
      }
      return;
    }

    if (isBelevingVeranderingVerdieping(lijst)) {
      try {
        genereerRapportBelevingVerandering(lijst, resp);
      } finally {
        setGenererend(null);
      }
      return;
    }

    if (isGecombineerdeVerdieping(lijst)) {
      try {
        genereerRapportGecombineerdeVerdieping(lijst, resp);
      } finally {
        setGenererend(null);
      }
      return;
    }

    if (isEnergieMotivatieVerdieping(lijst)) {
      try {
        genereerRapportEnergieMotivatie(lijst, resp);
      } finally {
        setGenererend(null);
      }
      return;
    }

    const { html } = bouwBasisscanRapportHtml(lijst, resp);
    openRapportAlsPdf(html);
    setGenererend(null);
  };

  const datacontroleRijen = bouwDatacontroleRijen();

  if (loading) return <div style={{color:ADM.muted,padding:20}}>Laden...</div>;

  return (
    <div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:8,gap:12,flexWrap:"wrap"}}>
        <div style={{fontSize:13,color:ADM.muted}}>
          {lijsten.length} scan(s) beschikbaar · {antwoorden.length} antwoorden geladen
        </div>
        <button
          onClick={async () => {
            setLoading(true);
            try {
              const [vlSnap, antSnap, metSnap, aanvraagSnap, adviesSnap] = await Promise.all([
                getDocs(collection(db, "vragenlijsten")),
                getDocs(collection(db, "antwoorden")),
                getDocs(collection(db, "metingen")).catch(() => ({ docs: [] })),
                getDocs(collection(db, "teamscanSelfserviceAanvragen")).catch(() => ({ docs: [] })),
                getDocs(collection(db, "adviesrapporten")).catch(() => ({ docs: [] })),
              ]);
              setLijsten(vlSnap.docs.map(d => ({ id: d.id, ...d.data() })).filter(item => !item.verwijderd && item.status !== "Verwijderd"));
              setAntwoorden(antSnap.docs.map(d => ({ id: d.id, ...d.data() })).filter(a => !a.verwijderd));
              setMetingen(metSnap.docs.map(d => ({ id: d.id, ...d.data() })).filter(item => !item.verwijderd && item.status !== "Verwijderd"));
              setAanvragen(aanvraagSnap.docs.map(d => ({ id: d.id, ...d.data() })).filter(item => !item.verwijderd && item.status !== "Verwijderd"));
              setAdviesrapporten(
                adviesSnap.docs
                  .map(d => ({ id: d.id, ...d.data() }))
                  .filter(item => !item.verwijderd && item.status !== "Verwijderd")
                  .sort((a, b) => {
                    const aTime = a.generatedAt?.toMillis ? a.generatedAt.toMillis() : 0;
                    const bTime = b.generatedAt?.toMillis ? b.generatedAt.toMillis() : 0;
                    return bTime - aTime;
                  })
              );
            } catch (err) { console.error(err); }
            finally { setLoading(false); }
          }}
          style={{display:"flex",alignItems:"center",gap:6,background:ADM.tealGlow,color:ADM.teal,
            border:"1px solid rgba(15,118,110,0.3)",borderRadius:8,padding:"7px 14px",
            fontSize:12,fontWeight:700,cursor:"pointer"}}>
          ↻ Vernieuwen
        </button>
      </div>
      <div style={{fontSize:12,color:ADM.muted,marginBottom:20,lineHeight:1.6,
        background:"rgba(0,168,150,0.06)",padding:"12px 16px",borderRadius:10,
        borderLeft:`3px solid ${ADM.teal}`}}>
        Klik op <strong style={{color:ADM.white}}>Genereer rapport</strong> om een HTML-rapportage te downloaden. 
        Open het bestand in je browser en gebruik <strong style={{color:ADM.white}}>Ctrl+P / Cmd+P</strong> om het als PDF op te slaan.
      </div>



      <section
        style={{
          background: ADM.navy,
          border: `1px solid ${ADM.border}`,
          borderRadius: 14,
          padding: "22px 24px",
          marginBottom: 20,
        }}
      >
        <div style={{ fontSize: 11, color: ADM.teal, fontWeight: 800, letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 8 }}>
          Datacontrole
        </div>
        <h2 style={{ margin: "0 0 10px", color: ADM.white, fontSize: 22, lineHeight: 1.2 }}>
          Koppeling per rapportage
        </h2>
        <p style={{ margin: "0 0 16px", color: ADM.muted, fontSize: 13, lineHeight: 1.7, maxWidth: 860 }}>
          Controleer hier of elke rapportage gekoppeld is aan de juiste vragenlijst, meting en eventuele selfservice-aanvraag. Dit blok schrijft geen data weg en is bedoeld om te voorkomen dat adviesrapporten straks onder de verkeerde meting worden opgeslagen.
        </p>

        {adviesMelding && (
          <div
            style={{
              marginBottom: "16px",
              padding: "12px 14px",
              borderRadius: 10,
              background: "rgba(20, 184, 166, 0.12)",
              border: `1px solid ${ADM.teal}33`,
              color: ADM.teal,
              fontSize: 12,
              fontWeight: 800,
              lineHeight: 1.5,
            }}
          >
            {adviesMelding}
          </div>
        )}

        {adviesFout && (
          <div
            style={{
              marginBottom: "16px",
              padding: "12px 14px",
              borderRadius: 10,
              background: "rgba(231,76,60,0.10)",
              border: `1px solid ${ADM.red}33`,
              color: ADM.red,
              fontSize: 12,
              fontWeight: 800,
              lineHeight: 1.5,
            }}
          >
            {adviesFout}
          </div>
        )}

        <div style={{ overflowX: "auto", border: `1px solid ${ADM.border}`, borderRadius: 10 }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 900 }}>
            <thead>
              <tr style={{ background: "rgba(255,255,255,0.04)" }}>
                {["Rapportage", "Type", "Vragenlijst-id", "Antwoorden", "Meting-id", "Aanvraag-id", "Status", "Advies"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "10px 12px", color: ADM.muted, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", borderBottom: `1px solid ${ADM.border}` }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {datacontroleRijen.map((rij) => (
                <tr key={rij.id}>
                  <td style={{ padding: "11px 12px", borderBottom: `1px solid ${ADM.border}`, color: ADM.white, fontSize: 13, fontWeight: 700 }}>
                    {rij.naam}
                    <div style={{ color: ADM.muted, fontSize: 11, fontWeight: 500, marginTop: 3 }}>{rij.klant}</div>
                  </td>
                  <td style={{ padding: "11px 12px", borderBottom: `1px solid ${ADM.border}`, color: ADM.muted, fontSize: 12 }}>{rij.type}</td>
                  <td style={{ padding: "11px 12px", borderBottom: `1px solid ${ADM.border}`, color: ADM.muted, fontSize: 11, fontFamily: "monospace", maxWidth: 240, overflow: "hidden", textOverflow: "ellipsis" }}>{rij.vragenlijstIds}</td>
                  <td style={{ padding: "11px 12px", borderBottom: `1px solid ${ADM.border}`, color: ADM.white, fontSize: 13, fontWeight: 700 }}>{rij.aantalAntwoorden}</td>
                  <td style={{ padding: "11px 12px", borderBottom: `1px solid ${ADM.border}`, color: rij.metingId === "Nog niet gekoppeld" ? ADM.orange : ADM.teal, fontSize: 11, fontFamily: "monospace" }}>{rij.metingId}</td>
                  <td style={{ padding: "11px 12px", borderBottom: `1px solid ${ADM.border}`, color: rij.aanvraagId === "Nog niet gekoppeld" ? ADM.orange : ADM.teal, fontSize: 11, fontFamily: "monospace" }}>{rij.aanvraagId}</td>
                  <td style={{ padding: "11px 12px", borderBottom: `1px solid ${ADM.border}` }}>
                    <span style={{ fontSize: 11, fontWeight: 800, padding: "4px 8px", borderRadius: 999, background: rij.status === "Meting gevonden" ? "rgba(46,204,113,0.12)" : "rgba(243,156,18,0.12)", color: rij.status === "Meting gevonden" ? ADM.green : ADM.orange }}>
                      {rij.status}
                    </span>
                  </td>
                  <td style={{ padding: "11px 12px", borderBottom: `1px solid ${ADM.border}` }}>
                    {Array.isArray(rij.vragenlijstIdsArray) && rij.vragenlijstIdsArray.length >= 2 ? (
                      <button
                        type="button"
                        onClick={() => genereerConceptadviesVoorRapportage(rij)}
                        disabled={adviesLoadingId === rij.id}
                        style={{
                          border: "0",
                          borderRadius: 999,
                          padding: "8px 11px",
                          background: adviesLoadingId === rij.id ? "#64748B" : ADM.teal,
                          color: "#0F172A",
                          fontSize: 11,
                          fontWeight: 900,
                          cursor: adviesLoadingId === rij.id ? "not-allowed" : "pointer",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {adviesLoadingId === rij.id ? "Bezig..." : "Genereer advies"}
                      </button>
                    ) : (
                      <span style={{ color: ADM.orange, fontSize: 11, fontWeight: 800 }}>
                        Eerst koppelen
                      </span>
                    )}
                  </td>
                </tr>
              ))}
              {datacontroleRijen.length === 0 && (
                <tr>
                  <td colSpan={8} style={{ padding: "16px 12px", color: ADM.muted, fontSize: 13, textAlign: "center" }}>
                    Nog geen rapportages beschikbaar voor datacontrole.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section
        style={{
          background: ADM.navy,
          border: `1px solid ${ADM.border}`,
          borderRadius: 14,
          padding: "22px 24px",
          marginBottom: 20,
        }}
      >
        <div style={{ fontSize: 11, color: ADM.teal, fontWeight: 800, letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 8 }}>
          Gegenereerde adviesrapporten
        </div>
        <h2 style={{ margin: "0 0 10px", color: ADM.white, fontSize: 22, lineHeight: 1.2 }}>
          Conceptadviezen
        </h2>
        <p style={{ margin: "0 0 16px", color: ADM.muted, fontSize: 13, lineHeight: 1.7, maxWidth: 860 }}>
          Hier zie je de conceptadviezen die automatisch zijn gegenereerd op basis van gecombineerde medewerkers- en managementdata. Dit blok leest alleen bestaande adviesrapporten en past geen data aan.
        </p>

        {adviesrapporten.length === 0 ? (
          <div style={{
            padding: "16px",
            borderRadius: 10,
            background: "rgba(255,255,255,0.04)",
            border: `1px solid ${ADM.border}`,
            color: ADM.muted,
            fontSize: 13,
          }}>
            Er zijn nog geen gegenereerde adviesrapporten gevonden. Gebruik de knop <strong style={{ color: ADM.white }}>Genereer advies</strong> in de datacontrole om het eerste conceptadvies aan te maken.
          </div>
        ) : (
          <div style={{ display: "grid", gap: 14 }}>
            {adviesrapporten.map((rapport) => (
              <article
                key={rapport.id}
                style={{
                  border: `1px solid ${ADM.border}`,
                  borderRadius: 12,
                  padding: "18px",
                  background: "rgba(255,255,255,0.035)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", gap: 14, flexWrap: "wrap", marginBottom: 12 }}>
                  <div>
                    <div style={{ color: ADM.white, fontWeight: 900, fontSize: 16, marginBottom: 4 }}>
                      {rapport.rapportageNaam || "Conceptadvies zonder rapportagenaam"}
                    </div>
                    <div style={{ color: ADM.muted, fontSize: 12 }}>
                      {rapport.klantNaam || "Onbekende klant"} · {formatAdviesDatum(rapport.generatedAt)}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                    <span style={{
                      alignSelf: "flex-start",
                      fontSize: 11,
                      fontWeight: 900,
                      padding: "5px 9px",
                      borderRadius: 999,
                      background: "rgba(20,184,166,0.12)",
                      color: ADM.teal,
                      border: `1px solid ${ADM.teal}33`,
                    }}>
                      {rapport.status || "concept"}
                    </span>
                    {heeftTeamwiel(rapport) && (
                      <span style={{
                        alignSelf: "flex-start",
                        fontSize: 11,
                        fontWeight: 900,
                        padding: "5px 9px",
                        borderRadius: 999,
                        background: "rgba(245,158,11,0.14)",
                        color: ADM.orange,
                        border: `1px solid ${ADM.orange}33`,
                      }}>
                        Teamwiel gekoppeld
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => setGeselecteerdAdviesrapportId(rapport.id)}
                      style={{
                        border: `1px solid ${ADM.teal}55`,
                        borderRadius: 999,
                        padding: "7px 11px",
                        background:
                          geselecteerdAdviesrapportId === rapport.id
                            ? ADM.teal
                            : "rgba(20,184,166,0.10)",
                        color:
                          geselecteerdAdviesrapportId === rapport.id
                            ? "#0F172A"
                            : ADM.teal,
                        fontSize: 11,
                        fontWeight: 900,
                        cursor: "pointer",
                        whiteSpace: "nowrap",
                      }}
                    >
                      Bekijk adviesrapport
                    </button>
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 10, marginBottom: 14 }}>
                  <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: 12 }}>
                    <div style={{ color: ADM.muted, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 5 }}>Antwoorden</div>
                    <div style={{ color: ADM.white, fontWeight: 900, fontSize: 18 }}>{rapport.dataQuality?.answerCount ?? 0}</div>
                  </div>
                  <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: 12 }}>
                    <div style={{ color: ADM.muted, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 5 }}>Sterkste domein</div>
                    <div style={{ color: ADM.green, fontWeight: 800, fontSize: 13 }}>{rapport.highestDomain?.label || "Nog niet bekend"}</div>
                  </div>
                  <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: 12 }}>
                    <div style={{ color: ADM.muted, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 5 }}>Aandachtspunt</div>
                    <div style={{ color: ADM.orange, fontWeight: 800, fontSize: 13 }}>{rapport.lowestDomain?.label || "Nog niet bekend"}</div>
                  </div>
                  <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: 12 }}>
                    <div style={{ color: ADM.muted, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 5 }}>Bron</div>
                    <div style={{ color: ADM.muted, fontWeight: 700, fontSize: 11, wordBreak: "break-all" }}>{rapport.source || "onbekend"}</div>
                  </div>
                  <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: 12 }}>
                    <div style={{ color: ADM.muted, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 5 }}>Teamwiel</div>
                    <div style={{ color: heeftTeamwiel(rapport) ? ADM.orange : ADM.muted, fontWeight: 800, fontSize: 13 }}>
                      {heeftTeamwiel(rapport) ? "Meegenomen" : "Niet gekoppeld"}
                    </div>
                  </div>
                </div>

                <div style={{ color: ADM.muted, fontSize: 13, lineHeight: 1.7, marginBottom: 14 }}>
                  {korteTekst(aiTekstVoor(rapport, "kernobservatie", rapport.executiveSummary))}
                </div>

                {Array.isArray(rapport.recommendedNextSteps) && rapport.recommendedNextSteps.length > 0 && (
                  <div style={{ borderTop: `1px solid ${ADM.border}`, paddingTop: 12 }}>
                    <div style={{ color: ADM.white, fontSize: 12, fontWeight: 900, marginBottom: 8 }}>
                      Aanbevolen vervolgstappen
                    </div>
                    <ol style={{ margin: 0, paddingLeft: 18, color: ADM.muted, fontSize: 12, lineHeight: 1.7 }}>
                      {rapport.recommendedNextSteps.slice(0, 5).map((stap, index) => (
                        <li key={index}>{stap}</li>
                      ))}
                    </ol>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </section>

      {geselecteerdAdviesrapport && (
        <>
          <style>{`
            .adviesrapport-print-area,
            .adviesrapport-print-area * {
              font-family: Arial, Helvetica, sans-serif !important;
              font-variant-ligatures: none !important;
              font-feature-settings: "liga" 0, "clig" 0, "calt" 0 !important;
              text-rendering: optimizeLegibility;
            }

            @media print {
              body * {
                visibility: hidden !important;
              }

              .adviesrapport-print-area,
              .adviesrapport-print-area * {
                visibility: visible !important;
              }

              .adviesrapport-print-area {
                position: absolute !important;
                left: 0 !important;
                top: 0 !important;
                width: 100% !important;
                margin: 0 !important;
                padding: 28px !important;
                border: 0 !important;
                border-radius: 0 !important;
                background: #FFFFFF !important;
                color: #0F172A !important;
                box-shadow: none !important;
              }

              .adviesrapport-print-controls {
                display: none !important;
              }

              @page {
                size: A4;
                margin: 16mm;
              }
            }
          `}</style>
          <section
            className="adviesrapport-print-area"
            style={{
              background: "#F8FAFC",
              border: `1px solid ${ADM.border}`,
              borderRadius: 16,
              padding: "24px",
              marginBottom: 22,
              color: "#0F172A",
            }}
          >
          <div style={{ display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap", marginBottom: 18 }}>
            <div>
              <div style={{ fontSize: 11, color: "#0F766E", fontWeight: 900, letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 8 }}>
                Detailweergave adviesrapport
              </div>
              <h2 style={{ margin: 0, fontSize: 26, lineHeight: 1.2, color: "#0F172A" }}>
                {geselecteerdAdviesrapport.rapportageNaam || "Conceptadvies"}
              </h2>
              <p style={{ margin: "8px 0 0", color: "#475569", fontSize: 14, lineHeight: 1.6 }}>
                {geselecteerdAdviesrapport.klantNaam || "Onbekende klant"} · {formatAdviesDatum(geselecteerdAdviesrapport.generatedAt)} · {geselecteerdAdviesrapport.status || "concept"}
              </p>
            </div>
            <div className="adviesrapport-print-controls" style={{ display: "flex", gap: 10, alignItems: "flex-start", flexWrap: "wrap" }}>
              <button
                type="button"
                onClick={() => window.print()}
                style={{
                  border: "0",
                  borderRadius: 999,
                  padding: "9px 14px",
                  background: "#14B8A6",
                  color: "#0F172A",
                  fontSize: 12,
                  fontWeight: 900,
                  cursor: "pointer",
                }}
              >
                Download als pdf
              </button>
              <button
                type="button"
                onClick={() => setGeselecteerdAdviesrapportId(null)}
                style={{
                  border: "1px solid #CBD5E1",
                  borderRadius: 999,
                  padding: "8px 12px",
                  background: "#FFFFFF",
                  color: "#334155",
                  fontSize: 12,
                  fontWeight: 900,
                  cursor: "pointer",
                }}
              >
                Sluit detail
              </button>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12, marginBottom: 20 }}>
            <div style={{ background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 12, padding: 14 }}>
              <div style={{ color: "#64748B", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>Antwoorden</div>
              <div style={{ color: "#0F172A", fontWeight: 900, fontSize: 22 }}>{geselecteerdAdviesrapport.dataQuality?.answerCount ?? 0}</div>
            </div>
            <div style={{ background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 12, padding: 14 }}>
              <div style={{ color: "#64748B", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>Sterkste domein</div>
              <div style={{ color: "#15803D", fontWeight: 900, fontSize: 14 }}>{geselecteerdAdviesrapport.highestDomain?.label || "Nog niet bekend"}</div>
            </div>
            <div style={{ background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 12, padding: 14 }}>
              <div style={{ color: "#64748B", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>Belangrijkste aandachtspunt</div>
              <div style={{ color: "#C2410C", fontWeight: 900, fontSize: 14 }}>{geselecteerdAdviesrapport.lowestDomain?.label || "Nog niet bekend"}</div>
            </div>
          </div>

          <div style={{ background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 14, padding: 18, marginBottom: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", alignItems: "center", marginBottom: 8 }}>
              <h3 style={{ margin: 0, color: "#0F172A", fontSize: 18 }}>Kernobservatie</h3>
              {heeftAiAdvies(geselecteerdAdviesrapport) && (
                <span style={{ borderRadius: 999, padding: "5px 9px", background: "rgba(20,184,166,0.12)", color: "#0F766E", fontSize: 11, fontWeight: 900 }}>
                  {geselecteerdAdviesrapport.aiAdvice?.bron === "regelmotor" ? "Maatwerkadvies uit de regelmotor" : "Maatwerkadvies (oud, met AI)"}
                </span>
              )}
            </div>
            <p style={{ margin: 0, color: "#334155", fontSize: 14, lineHeight: 1.75 }}>
              {aiTekstVoor(geselecteerdAdviesrapport, "kernobservatie", geselecteerdAdviesrapport.executiveSummary || "Nog geen samenvatting beschikbaar.")}
            </p>
            {geselecteerdAdviesrapport.aiAdvice?.fallback && (
              <p style={{ margin: "10px 0 0", color: "#C2410C", fontSize: 12, lineHeight: 1.6, fontWeight: 800 }}>
                Let op: dit is een ouder rapport met standaardteksten, omdat het taalmodel destijds niet beschikbaar was. Genereer het advies opnieuw voor een volledig maatwerkadvies uit de regelmotor.
              </p>
            )}
          </div>

          {heeftAiAdvies(geselecteerdAdviesrapport) && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14, marginBottom: 16 }}>
              <div style={{ background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 14, padding: 18 }}>
                <h3 style={{ margin: "0 0 8px", color: "#0F172A", fontSize: 17 }}>Belangrijkste patroon</h3>
                <p style={{ margin: 0, color: "#334155", fontSize: 14, lineHeight: 1.7 }}>
                  {aiTekstVoor(geselecteerdAdviesrapport, "belangrijkstePatroon", "Nog geen patroonduiding beschikbaar.")}
                </p>
              </div>
              <div style={{ background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 14, padding: 18 }}>
                <h3 style={{ margin: "0 0 8px", color: "#0F172A", fontSize: 17 }}>Perceptiegap</h3>
                <p style={{ margin: 0, color: "#334155", fontSize: 14, lineHeight: 1.7 }}>
                  {aiTekstVoor(geselecteerdAdviesrapport, "perceptiegap", "Nog geen afzonderlijke duiding van de perceptiegap beschikbaar.")}
                </p>
              </div>
              <div style={{ background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 14, padding: 18 }}>
                <h3 style={{ margin: "0 0 8px", color: "#0F172A", fontSize: 17 }}>Risico als niets verandert</h3>
                <p style={{ margin: 0, color: "#334155", fontSize: 14, lineHeight: 1.7 }}>
                  {aiTekstVoor(geselecteerdAdviesrapport, "risicoAlsNietsVerandert", "Nog geen risicoduiding beschikbaar.")}
                </p>
              </div>
            </div>
          )}

          {heeftTeamwiel(geselecteerdAdviesrapport) && (
            <div style={{ background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 14, padding: 18, marginBottom: 16 }}>
              <h3 style={{ margin: "0 0 8px", color: "#0F172A", fontSize: 18 }}>Teamwielinzichten</h3>
              <p style={{ margin: "0 0 14px", color: "#334155", fontSize: 14, lineHeight: 1.75 }}>
                {aiTekstVoor(geselecteerdAdviesrapport, "teamwielDuiding", geselecteerdAdviesrapport.teamwielSummary || geselecteerdAdviesrapport.reportSections?.teamwielInterpretation || "Er is teamwieldata gekoppeld aan dit adviesrapport.")}
              </p>
              <div style={{ margin: "0 0 14px", border: "1px solid #BAE6FD", background: "#F0F9FF", color: "#075985", borderRadius: 12, padding: "11px 13px", fontSize: 12, lineHeight: 1.6, fontWeight: 700 }}>
                {teamwielMomentopnameTekst(geselecteerdAdviesrapport)}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12, marginBottom: 14 }}>
                <div style={{ border: "1px solid #E2E8F0", borderRadius: 12, padding: 14, background: "#F8FAFC" }}>
                  <div style={{ color: "#64748B", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Dominante voorkeuren</div>
                  <div style={{ color: "#0F172A", fontWeight: 900, fontSize: 14 }}>
                    {(geselecteerdAdviesrapport.teamwielInsights?.dominanteVoorkeuren || []).join(" en ") || "Nog niet bekend"}
                  </div>
                </div>
                <div style={{ border: "1px solid #E2E8F0", borderRadius: 12, padding: 14, background: "#F8FAFC" }}>
                  <div style={{ color: "#64748B", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Minder dominante voorkeuren</div>
                  <div style={{ color: "#0F172A", fontWeight: 900, fontSize: 14 }}>
                    {(geselecteerdAdviesrapport.teamwielInsights?.ondervertegenwoordigdeVoorkeuren || []).join(" en ") || "Nog niet bekend"}
                  </div>
                </div>
                <div style={{ border: "1px solid #E2E8F0", borderRadius: 12, padding: 14, background: "#F8FAFC" }}>
                  <div style={{ color: "#64748B", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Aantal teamleden</div>
                  <div style={{ color: "#0F172A", fontWeight: 900, fontSize: 18 }}>
                    {geselecteerdAdviesrapport.teamwielInsights?.aantalTeamleden ?? "-"}
                  </div>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12, marginBottom: 14 }}>
                <div style={{ border: "1px solid #E2E8F0", borderRadius: 12, padding: 14, background: "#F8FAFC" }}>
                  <div style={{ color: "#64748B", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Kleurgemiddelden</div>
                  {teamwielKleurItems(geselecteerdAdviesrapport, "kleurGemiddelden").map((item) => (
                    <div key={item.kleur} style={{ display: "flex", justifyContent: "space-between", gap: 12, color: "#334155", fontSize: 13, lineHeight: 1.8 }}>
                      <span style={{ textTransform: "capitalize" }}>{item.kleur}</span>
                      <strong>{item.waarde}</strong>
                    </div>
                  ))}
                </div>
                <div style={{ border: "1px solid #E2E8F0", borderRadius: 12, padding: 14, background: "#F8FAFC" }}>
                  <div style={{ color: "#64748B", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Kleurverdeling</div>
                  {teamwielKleurItems(geselecteerdAdviesrapport, "kleurVerdeling").map((item) => (
                    <div key={item.kleur} style={{ display: "flex", justifyContent: "space-between", gap: 12, color: "#334155", fontSize: 13, lineHeight: 1.8 }}>
                      <span style={{ textTransform: "capitalize" }}>{item.kleur}</span>
                      <strong>{item.waarde}</strong>
                    </div>
                  ))}
                </div>
              </div>

              {Array.isArray(geselecteerdAdviesrapport.teamwielInsights?.teamwielDuiding) && geselecteerdAdviesrapport.teamwielInsights.teamwielDuiding.length > 0 && (
                <div
                  style={{
                    marginBottom: 12,
                    overflow: "visible",
                  }}
                >
                  <div style={{ color: "#0F172A", fontWeight: 900, fontSize: 14, marginBottom: 8 }}>Duiding van het voorkeursgedrag</div>
                  <ul
                    style={{
                      margin: "10px 0 0",
                      paddingLeft: 22,
                      color: "#334155",
                      fontSize: 13,
                      lineHeight: 1.75,
                      overflow: "visible",
                      whiteSpace: "normal",
                      wordBreak: "normal",
                    }}
                  >
                    {geselecteerdAdviesrapport.teamwielInsights.teamwielDuiding.map((regel, index) => {
                      const volledigeRegel =
                        typeof regel === "string" &&
                        regel.startsWith("Blauw en groen zijn minder dominant aanwezig") &&
                        !regel.includes("georganiseerd")
                          ? "Blauw en groen zijn minder dominant aanwezig, waardoor vertraging, zorgvuldige analyse, borging en relationele afstemming bewust georganiseerd moeten worden."
                          : regel;

                      return (
                        <li
                          key={index}
                          style={{
                            marginBottom: 8,
                            whiteSpace: "normal",
                            overflow: "visible",
                            textOverflow: "unset",
                            display: "list-item",
                          }}
                        >
                          {volledigeRegel}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          )}

          <div style={{ background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 14, padding: 18, marginBottom: 16 }}>
            <h3 style={{ margin: "0 0 14px", color: "#0F172A", fontSize: 18 }}>Domeinscores</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
              {domeinScoreItems(geselecteerdAdviesrapport).map((domein) => (
                <div key={domein.label} style={{ border: "1px solid #E2E8F0", borderRadius: 12, padding: 14, background: "#F8FAFC" }}>
                  <div style={{ color: "#0F172A", fontWeight: 900, fontSize: 14, marginBottom: 8 }}>{domein.label}</div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 8 }}>
                    <span style={{ color: scoreKleur(domein.score), fontWeight: 950, fontSize: 24 }}>
                      {domein.score ?? "-"}
                    </span>
                    <span style={{ color: "#64748B", fontSize: 12 }}>{domein.status || "geen status"}</span>
                  </div>
                  <p style={{ margin: 0, color: "#475569", fontSize: 13, lineHeight: 1.6 }}>
                    {domein.advice || "Nog geen domeinadvies beschikbaar."}
                  </p>
                </div>
              ))}
              {domeinScoreItems(geselecteerdAdviesrapport).length === 0 && (
                <div style={{ color: "#64748B", fontSize: 13 }}>Nog geen domeinscores beschikbaar.</div>
              )}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14, marginBottom: 16 }}>
            <div style={{ background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 14, padding: 18 }}>
              <h3 style={{ margin: "0 0 8px", color: "#0F172A", fontSize: 17 }}>Advies voor de leidinggevende</h3>
              <p style={{ margin: 0, color: "#334155", fontSize: 14, lineHeight: 1.7 }}>
                {aiTekstVoor(geselecteerdAdviesrapport, "adviesVoorLeidinggevende", geselecteerdAdviesrapport.reportSections?.leadershipAdvice || "Nog geen leiderschapsadvies beschikbaar.")}
              </p>
            </div>
            <div style={{ background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 14, padding: 18 }}>
              <h3 style={{ margin: "0 0 8px", color: "#0F172A", fontSize: 17 }}>Advies voor het team</h3>
              <p style={{ margin: 0, color: "#334155", fontSize: 14, lineHeight: 1.7 }}>
                {aiTekstVoor(geselecteerdAdviesrapport, "adviesVoorTeam", geselecteerdAdviesrapport.reportSections?.teamAdvice || "Nog geen teamadvies beschikbaar.")}
              </p>
            </div>
          </div>

          {aiVervolgstappenVoor(geselecteerdAdviesrapport).length > 0 && (
            <div style={{ background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 14, padding: 18, marginBottom: 16 }}>
              <h3 style={{ margin: "0 0 10px", color: "#0F172A", fontSize: 18 }}>Aanbevolen vervolgstappen</h3>
              <ol style={{ margin: 0, paddingLeft: 20, color: "#334155", fontSize: 14, lineHeight: 1.8 }}>
                {aiVervolgstappenVoor(geselecteerdAdviesrapport).map((stap, index) => (
                  <li key={index}>{stap}</li>
                ))}
              </ol>
            </div>
          )}

          {heeftAiAdvies(geselecteerdAdviesrapport) && geselecteerdAdviesrapport.aiAdvice?.inhoud?.voorstelTeamsessie && (
            <div style={{ background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 14, padding: 18, marginBottom: 16 }}>
              <h3 style={{ margin: "0 0 10px", color: "#0F172A", fontSize: 18 }}>Voorstel teamsessie</h3>
              <p style={{ margin: "0 0 10px", color: "#334155", fontSize: 14, lineHeight: 1.7 }}>
                <strong>Doel:</strong> {geselecteerdAdviesrapport.aiAdvice.inhoud.voorstelTeamsessie.doel || "Nog geen doel geformuleerd."}
              </p>
              <p style={{ margin: "0 0 14px", color: "#334155", fontSize: 14, lineHeight: 1.7 }}>
                <strong>Duur:</strong> {geselecteerdAdviesrapport.aiAdvice.inhoud.voorstelTeamsessie.duur || "Nog niet bepaald."}
              </p>
              {aiTeamsessieOpbouwVoor(geselecteerdAdviesrapport).length > 0 && (
                <div style={{ display: "grid", gap: 10 }}>
                  {aiTeamsessieOpbouwVoor(geselecteerdAdviesrapport).map((onderdeel, index) => (
                    <div key={index} style={{ border: "1px solid #E2E8F0", borderRadius: 12, padding: 14, background: "#F8FAFC" }}>
                      <div style={{ color: "#0F172A", fontWeight: 900, fontSize: 14, marginBottom: 6 }}>
                        {onderdeel.onderdeel || `Onderdeel ${index + 1}`} · {onderdeel.tijd || "tijd nog te bepalen"}
                      </div>
                      <div style={{ color: "#475569", fontSize: 13, lineHeight: 1.6 }}>
                        <strong>Werkvorm:</strong> {onderdeel.werkvorm || "Nog niet ingevuld"}<br />
                        <strong>Doel:</strong> {onderdeel.doel || "Nog niet ingevuld"}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {heeftAiAdvies(geselecteerdAdviesrapport) && aiTekstVoor(geselecteerdAdviesrapport, "toonEnGebruik") && (
            <div style={{ background: "#FFF7ED", border: "1px solid #FED7AA", borderRadius: 14, padding: 18 }}>
              <h3 style={{ margin: "0 0 8px", color: "#9A3412", fontSize: 17 }}>Gebruik van dit advies</h3>
              <p style={{ margin: 0, color: "#7C2D12", fontSize: 14, lineHeight: 1.7 }}>
                {aiTekstVoor(geselecteerdAdviesrapport, "toonEnGebruik")}
              </p>
            </div>
          )}
          </section>
        </>
      )}

      {rapportError && (
        <div style={{fontSize:12,color:ADM.red,marginBottom:20,lineHeight:1.6,
          background:"rgba(231,76,60,0.10)",padding:"12px 16px",borderRadius:10,
          borderLeft:`3px solid ${ADM.red}`}}>
          {rapportError}
        </div>
      )}

      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        {(() => {
          // Groepeer gekoppelde medewerkers+management paren
          const gepaard = new Set();
          const groepen = [];

          lijsten.forEach(lijst => {
            if (gepaard.has(lijst.id)) return;
            gepaard.add(lijst.id);

            if (lijst.trajectRol === "medewerkers" && lijst.managementScanId) {
              const mgLijst = lijsten.find(l => l.id === lijst.managementScanId);
              if (mgLijst) {
                gepaard.add(mgLijst.id);
                groepen.push({ type: "paar", mw: lijst, mg: mgLijst });
                return;
              }
            }
            if (lijst.trajectRol === "management" && lijst.medewerkersScanId) {
              const mwLijst = lijsten.find(l => l.id === lijst.medewerkersScanId);
              if (mwLijst) {
                gepaard.add(mwLijst.id);
                groepen.push({ type: "paar", mw: mwLijst, mg: lijst });
                return;
              }
            }
            // Losstaande of oude vragenlijsten
            groepen.push({ type: "enkel", lijst });
          });

          return groepen.map((groep, gi) => {
            if (groep.type === "paar") {
              const { mw, mg } = groep;
              const mwResp = antwoordenVoor(mw.id);
              const mgResp = antwoordenVoor(mg.id);
              const isBezig = genererend === `totaal_${mw.id}`;
              const heeftData = mwResp.length >= 1 && mgResp.length >= 1;
              const heeftMwData = mwResp.length >= 1;
              const heeftMgData = mgResp.length >= 1;

              // Verdiepende scans gekoppeld aan dit traject-paar
              const verdiepingen = lijsten.filter(l =>
                l.parentVragenlijstId === mw.id ||
                l.parentVragenlijstId === mg.id
              );
              const verdiepingTypes = {
                verdieping_veiligheid_leiderschap: { label: "Veiligheid en leiderschap", kleur: "#5A8C3C" },
                verdieping_beleving_verandering:   { label: "Beleving van verandering", kleur: "#3A7DBF" },
                verdieping_energie_motivatie:      { label: "Energie en motivatie",       kleur: "#E8821A" },
                verdieping_verbeteren_leren:       { label: "Verbeteren en leren",        kleur: "#6B4E9E" },
                verdieping_gecombineerd:           { label: "Gecombineerde verdieping",  kleur: "#0F766E" },
              };

              return (
                <div key={gi} style={{background:ADM.navy,border:`1px solid ${ADM.teal}33`,borderRadius:12,padding:"20px 24px"}}>
                  <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:12,flexWrap:"wrap"}}>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4,flexWrap:"wrap"}}>
                        <div style={{fontWeight:700,color:ADM.white,fontSize:15}}>{mw.naam}</div>
                        <span style={{fontSize:10,fontWeight:700,padding:"3px 8px",borderRadius:20,background:"rgba(15,118,110,0.15)",color:ADM.teal}}>TEAMSCAN PAAR</span>
                      </div>
                      <div style={{fontSize:12,color:ADM.muted,marginBottom:14}}>
                        <Icoon naam="gebouw" style={{marginRight:4}} />{mw.klant} · <Icoon naam="kalender" style={{marginRight:4}} />{mw.aangemaakt}
                      </div>

                      {/* Responsstatus */}
                      <div style={{display:"flex",gap:16,marginBottom:14,flexWrap:"wrap"}}>
                        <span style={{fontSize:12,color:ADM.muted,display:"flex",alignItems:"center",gap:6}}>
                          <span style={{width:7,height:7,borderRadius:"50%",background:mwResp.length>=5?ADM.green:mwResp.length>0?ADM.orange:"#444",display:"inline-block",flexShrink:0}}/>
                          <Icoon naam="team" style={{marginRight:4}} />Medewerkers: <strong style={{color:ADM.white}}>{mwResp.length}</strong>
                          {mwResp.length < 5 && <span style={{color:ADM.orange}}> (min. 5)</span>}
                        </span>
                        <span style={{fontSize:12,color:ADM.muted,display:"flex",alignItems:"center",gap:6}}>
                          <span style={{width:7,height:7,borderRadius:"50%",background:mgResp.length>=1?ADM.green:"#444",display:"inline-block",flexShrink:0}}/>
                          <Icoon naam="leidinggevende" style={{marginRight:4}} />Manager: <strong style={{color:ADM.white}}>{mgResp.length}</strong>
                          {mgResp.length === 0 && <span style={{color:ADM.orange}}> (nog niet ingevuld)</span>}
                        </span>
                      </div>

                      {/* Verdiepende scans */}
                      {verdiepingen.length > 0 && (
                        <div style={{marginBottom:14}}>
                          <div style={{fontSize:10,color:ADM.muted,textTransform:"uppercase",letterSpacing:"1px",fontWeight:700,marginBottom:8}}>
                            Verdiepende scans ({verdiepingen.length})
                          </div>
                          <div style={{display:"flex",flexDirection:"column",gap:6}}>
                            {verdiepingen.map(v => {
                              const vResp = antwoordenVoor(v.id);
                              const meta  = verdiepingTypes[v.type] || { label: v.naam, kleur: "#0F766E" };
                              const isVBezig = genererend === v.id;
                              return (
                                <div key={v.id} style={{background:`${meta.kleur}0c`,border:`1px solid ${meta.kleur}28`,borderRadius:8,padding:"10px 12px",display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}>
                                  <div style={{flex:1,minWidth:0}}>
                                    <span style={{fontSize:12,fontWeight:700,color:meta.kleur}}>{meta.label}</span>
                                    <span style={{fontSize:11,color:ADM.muted,marginLeft:8}}>
                                      {vResp.length} respondent{vResp.length !== 1 ? "en" : ""}
                                      {vResp.length === 0 && <span style={{color:ADM.orange}}> · wacht op invulling</span>}
                                    </span>
                                  </div>
                                  {vResp.length >= 1 && (
                                    <button onClick={()=>genereerRapport(v)} disabled={isVBezig}
                                      style={{background:`${meta.kleur}18`,color:meta.kleur,border:`1px solid ${meta.kleur}33`,
                                        borderRadius:6,padding:"5px 10px",fontSize:11,fontWeight:700,cursor:"pointer",whiteSpace:"nowrap"}}>
                                      {isVBezig ? "Bezig..." : "Verdiepingsrapport"}
                                    </button>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Hoofdknoppen */}
                      <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                        {heeftData ? (
                          <>
                            <button onClick={()=>genereerTotaalrapport(mw, mg, verdiepingen)} disabled={isBezig}
                              style={{background:isBezig?"rgba(0,168,150,0.3)":ADM.teal,color:ADM.navyDeep,
                                border:"none",borderRadius:6,padding:"9px 18px",fontSize:12,
                                cursor:isBezig?"wait":"pointer",fontWeight:700}}>
                              {isBezig ? "Genereren..." : `Totaalrapportage${verdiepingen.length>0?" + verdieping":""}`}
                            </button>
                            <button onClick={()=>genereerAdviesrapport(mw, mg, verdiepingen)} disabled={genererend===`advies_${mw.id}`}
                              style={{background:genererend===`advies_${mw.id}`?"rgba(107,78,158,0.3)":"rgba(107,78,158,0.15)",
                                color:"#6B4E9E",border:"1px solid rgba(107,78,158,0.35)",borderRadius:6,padding:"9px 18px",
                                fontSize:12,cursor:genererend===`advies_${mw.id}`?"wait":"pointer",fontWeight:700}}>
                              {genererend===`advies_${mw.id}` ? "Genereren..." : `Adviesrapport${verdiepingen.length>0?" + verdieping":""}`}
                            </button>
                          </>
                        ) : (
                          <span style={{fontSize:12,color:ADM.muted,fontStyle:"italic",alignSelf:"center"}}>
                            {!heeftMwData && !heeftMgData ? "Nog geen data" : !heeftMwData ? "Wacht op medewerkers" : "Wacht op manager"}
                          </span>
                        )}
                        {heeftMwData && (
                          <button onClick={()=>genereerRapport(mw)} disabled={genererend===mw.id}
                            style={{background:"rgba(90,140,60,0.12)",color:"#5A8C3C",
                              border:"1px solid rgba(90,140,60,0.3)",borderRadius:6,padding:"9px 14px",
                              fontSize:12,cursor:"pointer",fontWeight:600}}>
                            <Icoon naam="document" style={{marginRight:4}} />Medewerkers
                          </button>
                        )}
                        {heeftMgData && (
                          <button onClick={()=>genereerRapport(mg)} disabled={genererend===mg.id}
                            style={{background:"rgba(107,78,158,0.12)",color:"#6B4E9E",
                              border:"1px solid rgba(107,78,158,0.3)",borderRadius:6,padding:"9px 14px",
                              fontSize:12,cursor:"pointer",fontWeight:600}}>
                            <Icoon naam="document" style={{marginRight:4}} />Manager
                          </button>
                        )}
                        <button onClick={()=>verplaatsNaarPrullenbak(mw)}
                          style={{background:"rgba(231,76,60,0.10)",color:ADM.red,
                            border:`1px solid rgba(231,76,60,0.24)`,borderRadius:6,
                            padding:"9px 12px",fontSize:12,cursor:"pointer",fontWeight:700}}>
                          <Icoon naam="prullenbak" titel="Verwijderen" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            // Enkelvoudige (oude) vragenlijst
            const { lijst } = groep;
            const resp    = antwoordenVoor(lijst.id);
            const isBezig = genererend === lijst.id;
            const heeftData = resp.length >= 1;
            return (
              <div key={gi} style={{background:ADM.navy,border:`1px solid ${ADM.border}`,borderRadius:12,padding:"20px 24px"}}>
                <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:12,flexWrap:"wrap"}}>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontWeight:600,color:ADM.white,fontSize:15,marginBottom:4}}>{lijst.naam}</div>
                    <div style={{fontSize:12,color:ADM.muted,marginBottom:12}}>
                      <Icoon naam="gebouw" style={{marginRight:4}} />{lijst.klant} · <Icoon naam="kalender" style={{marginRight:4}} />{lijst.aangemaakt} · {resp.length} respondenten
                    </div>
                    <div style={{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}}>
                      {heeftData ? (
                        <button onClick={()=>genereerRapport(lijst)} disabled={isBezig}
                          style={{background:isBezig?"rgba(0,168,150,0.3)":ADM.teal,color:ADM.navyDeep,
                            border:"none",borderRadius:6,padding:"8px 16px",fontSize:12,
                            cursor:isBezig?"wait":"pointer",fontWeight:700}}>
                          {isBezig ? "Genereren..." : "Genereer rapport"}
                        </button>
                      ) : (
                        <span style={{fontSize:12,color:ADM.muted,fontStyle:"italic"}}>
                          Nog geen respondenten
                        </span>
                      )}
                      <button onClick={()=>verplaatsNaarPrullenbak(lijst)} disabled={verwijderenId===lijst.id}
                        style={{background:"rgba(231,76,60,0.10)",color:ADM.red,
                          border:`1px solid rgba(231,76,60,0.24)`,borderRadius:6,
                          padding:"8px 14px",fontSize:12,cursor:"pointer",fontWeight:700}}>
                        {verwijderenId===lijst.id ? "Verplaatsen..." : <><Icoon naam="prullenbak" style={{marginRight:4}} />Verwijderen</>}
                      </button>
                    </div>
                  </div>
                  <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:6,flexShrink:0}}>
                    <span style={{fontSize:11,fontWeight:600,padding:"4px 12px",borderRadius:20,
                      background:"rgba(0,168,150,0.12)",color:ADM.teal}}>{lijst.status}</span>
                  </div>
                </div>
              </div>
            );
          });
        })()}
        {lijsten.length === 0 && (
          <div style={{color:ADM.muted,fontSize:14,padding:20,textAlign:"center"}}>
            Nog geen scans beschikbaar om een rapport van te genereren.
          </div>
        )}
      </div>
    </div>
  );
}


function PagePrullenbak() {
  const [trashItems, setTrashItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [verwijderenId, setVerwijderenId] = useState(null);
  const [herstellenId, setHerstellenId] = useState(null);

  const laadPrullenbak = async () => {
    setLoading(true);
    try {
      const snap = await getDocs(collection(db, "prullenbak"));
      const rows = snap.docs.map(d => ({ id: d.id, ...d.data() }))
        .sort((a,b) => {
          const ad = a.verwijderd_op?.seconds || a.verwijderd_op_ms || 0;
          const bd = b.verwijderd_op?.seconds || b.verwijderd_op_ms || 0;
          return bd - ad;
        });
      setTrashItems(rows);
    } catch (err) {
      console.error("Laden prullenbak mislukt:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { laadPrullenbak(); }, []);


  const herstellen = async (item) => {
    setHerstellenId(item.id);
    try {
      if (item.bron_collectie && item.original_id) {
        await updateDoc(doc(db, item.bron_collectie, item.original_id), {
          status: item.status || "Actief",
          verwijderd: false,
        });
      }
      await deleteDoc(doc(db, "prullenbak", item.id));
      setTrashItems(prev => prev.filter(x => x.id !== item.id));
    } catch (err) {
      console.error("Herstellen mislukt:", err);
    } finally {
      setHerstellenId(null);
    }
  };

  const definitiefVerwijderen = async (item) => {
    setVerwijderenId(item.id);
    try {
      if (item.bron_collectie && item.original_id) {
        try {
          await deleteDoc(doc(db, item.bron_collectie, item.original_id));
        } catch (err) {
          console.warn("Origineel item was al verwijderd of niet bereikbaar:", err);
        }
      }
      await deleteDoc(doc(db, "prullenbak", item.id));
      setTrashItems(prev => prev.filter(x => x.id !== item.id));
    } catch (err) {
      console.error("Definitief verwijderen mislukt:", err);
    } finally {
      setVerwijderenId(null);
    }
  };


  if (loading) return <div style={{color:ADM.muted,padding:20}}>Laden...</div>;

  return (
    <div>
      <div style={{fontSize:13,color:ADM.muted,marginBottom:20}}>
        {trashItems.length} item(s) in de prullenbak
      </div>

      {trashItems.length === 0 ? (
        <div style={{background:ADM.navy,border:`1px solid ${ADM.border}`,borderRadius:12,padding:"24px",color:ADM.muted,textAlign:"center"}}>
          De prullenbak is leeg.
        </div>
      ) : (
        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          {trashItems.map((item) => (
            <div key={item.id} style={{background:ADM.navy,border:`1px solid ${ADM.border}`,borderRadius:12,padding:"18px 20px"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:12,flexWrap:"wrap"}}>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:4}}>
                    <div style={{fontWeight:700,color:ADM.white,fontSize:15}}>{item.naam || "Onbekend item"}</div>
                    <span style={{fontSize:10,fontWeight:700,padding:"3px 8px",borderRadius:20,background:"rgba(231,76,60,0.14)",color:ADM.red}}>
                      PRULLENBAK
                    </span>
                  </div>
                  <div style={{fontSize:12,color:ADM.muted,lineHeight:1.6}}>
                    Type: {item.type || "Onbekend"} · Klant: {item.klant || "—"}{item.doelgroep ? ` · Doelgroep: ${item.doelgroep === "Teamlid" ? "medewerkers" : "management / leidinggevenden"}` : ""} · Bron: {item.bron_collectie || "—"}
                  </div>
                </div>

                <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                  <button
                    onClick={() => herstellen(item)}
                    disabled={herstellenId === item.id}
                    style={{background:"rgba(15,118,110,0.12)",color:ADM.teal,border:`1px solid rgba(15,118,110,0.28)`,
                      borderRadius:8,padding:"10px 14px",fontWeight:700,fontSize:13,cursor:herstellenId===item.id?"wait":"pointer"}}
                  >
                    {herstellenId === item.id ? "Herstellen..." : <><Icoon naam="verversen" style={{marginRight:4}} />Herstellen</>}
                  </button>

                  <button
                    onClick={() => definitiefVerwijderen(item)}
                    disabled={verwijderenId === item.id}
                    style={{background:"rgba(231,76,60,0.12)",color:ADM.red,border:`1px solid rgba(231,76,60,0.28)`,
                      borderRadius:8,padding:"10px 14px",fontWeight:700,fontSize:13,cursor:verwijderenId===item.id?"wait":"pointer"}}
                  >
                    {verwijderenId === item.id ? "Verwijderen..." : "Definitief verwijderen"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// DASHBOARD HOME
// ─────────────────────────────────────────────
function DashboardHome() {
  const isMobile = useIsMobile();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [stats, setStats] = useState({
    actieveKlanten: 0,
    teamsActief: 0,
    respondenten: 0,
    gemiddeldeTeamscore: null,
  });
  const [activiteiten, setActiviteiten] = useState([]);
  const [metingenTotaal, setMetingenTotaal] = useState(0);

  const laadDashboard = async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    try {
      const [klantenSnap, vragenlijstenSnap, antwoordenSnap, trashSnap, contactSnap, metingenSnap] = await Promise.all([
        getDocs(collection(db, "klanten")).catch(() => ({ docs: [] })),
        getDocs(collection(db, "vragenlijsten")).catch(() => ({ docs: [] })),
        getDocs(collection(db, "antwoorden")).catch(() => ({ docs: [] })),
        getDocs(collection(db, "prullenbak")).catch(() => ({ docs: [] })),
        getDocs(collection(db, "contactaanvragen")).catch(() => ({ docs: [] })),
        getDocs(collection(db, "metingen")).catch(() => ({ docs: [] })),
      ]);

      const klanten = klantenSnap.docs.map(d => ({ id: d.id, ...d.data() }));
      const vragenlijsten = vragenlijstenSnap.docs
        .map(d => ({ id: d.id, ...d.data() }))
        .filter(v => !v.verwijderd && v.status !== "Verwijderd");
      const antwoorden = antwoordenSnap.docs.map(d => ({ id: d.id, ...d.data() }));
      const trash = trashSnap.docs.map(d => ({ id: d.id, ...d.data() }));
      const contacten = contactSnap.docs.map(d => ({ id: d.id, ...d.data() }));
      const metingen = metingenSnap.docs
        .map(d => ({ id: d.id, ...d.data() }))
        .filter(m => !m.verwijderd && m.status !== "Verwijderd");

      const uniekeKlanten = new Set(
        [
          ...klanten.map(k => k.naam || k.klantnaam || "").filter(Boolean),
          ...vragenlijsten.map(v => v.klant || "").filter(Boolean),
        ]
      );

      const actieveVragenlijsten = vragenlijsten.filter(v => (v.status || "").toLowerCase() !== "afgerond");
      const teamsActief = actieveVragenlijsten.length;
      const respondenten = antwoorden.length;

      const gemiddelden = antwoorden
        .map(a => {
          const vals = Object.values(a.antwoorden || {})
            .map(v => parseFloat(v))
            .filter(v => !Number.isNaN(v));
          return vals.length ? vals.reduce((s, v) => s + v, 0) / vals.length : null;
        })
        .filter(v => v !== null);

      const gemiddeldeTeamscore = gemiddelden.length
        ? gemiddelden.reduce((s, v) => s + v, 0) / gemiddelden.length
        : null;

      const activiteitenRuw = [
        ...actieveVragenlijsten.slice(0, 6).map(v => ({
          type: "scan",
          titel: v.naam || "Nieuwe scan",
          subtitel: v.klant || "Onbekende klant",
          datum: v.aangemaakt || "",
          icon: "bewerken",
        })),
        ...contacten.slice(0, 4).map(c => ({
          type: "contact",
          titel: c.organisatie || c.naam || "Nieuwe contactaanvraag",
          subtitel: "Contactaanvraag ontvangen",
          datum: c.datum || c.createdAt || "",
          icon: "inbox",
        })),
        ...metingen.slice(0, 4).map(m => ({
          type: "meting",
          titel: `${m.klant || "Onbekende klant"} — ${m.type || "Meting"}`,
          subtitel: m.trajectNaam ? `Nieuwe meting opgeslagen · ${m.trajectNaam}` : "Nieuwe meting opgeslagen",
          datum: m.datum || "",
          icon: "lijst",
        })),
        ...trash.slice(0, 4).map(t => ({
          type: "trash",
          titel: t.naam || "Verwijderd item",
          subtitel: "Verplaatst naar prullenbak",
          datum: t.verwijderd_op?.seconds
            ? new Date(t.verwijderd_op.seconds * 1000).toLocaleDateString("nl-NL")
            : "",
          icon: "prullenbak",
        })),
      ].slice(0, 8);

      setStats({
        actieveKlanten: uniekeKlanten.size,
        teamsActief,
        respondenten,
        gemiddeldeTeamscore,
      });
      setMetingenTotaal(metingen.length);
      setActiviteiten(activiteitenRuw);
    } catch (err) {
      console.error("Dashboard laden mislukt:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => { laadDashboard(); }, []);

  const statCards = [
    {
      label: "Actieve klanten",
      value: stats.actieveKlanten,
      sub: "Unieke organisaties in trajecten",
      color: "#5A8C3C",
      bg: "rgba(90,140,60,0.10)",
      border: "rgba(90,140,60,0.22)",
    },
    {
      label: "Teams actief",
      value: stats.teamsActief,
      sub: "Open scans en trajecten",
      color: "#3A7DBF",
      bg: "rgba(58,125,191,0.10)",
      border: "rgba(58,125,191,0.22)",
    },
    {
      label: "Respondenten",
      value: stats.respondenten,
      sub: "Totaal aantal inzendingen",
      color: "#E8821A",
      bg: "rgba(232,130,26,0.10)",
      border: "rgba(232,130,26,0.22)",
    },
    {
      label: "Gem. teamscore",
      value: stats.gemiddeldeTeamscore !== null ? stats.gemiddeldeTeamscore.toFixed(1) : "—",
      sub: "Gemiddeld over alle antwoorden",
      color: "#6B4E9E",
      bg: "rgba(107,78,158,0.10)",
      border: "rgba(107,78,158,0.22)",
    },
  ];

  if (loading) {
    return <div style={{padding:"12px 2px",color:ADM.muted}}>Dashboard laden...</div>;
  }

  return (
    <div style={{display:"grid",gap:24}}>
      <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:16,flexWrap:"wrap"}}>
        <div>
          <div style={{fontSize:28,fontWeight:700,color:ADM.white,marginBottom:8}}>Dashboard</div>
          <div style={{fontSize:14,color:ADM.muted,lineHeight:1.7,maxWidth:820}}>
            Live overzicht van klanten, trajecten, respondenten en recente activiteit vanuit de beheeromgeving.
          </div>
        </div>
        <button
          onClick={()=>laadDashboard(true)}
          disabled={refreshing}
          style={{
            display:"flex",alignItems:"center",gap:8,
            background:refreshing?"rgba(15,118,110,0.15)":ADM.tealGlow,
            color:refreshing?ADM.muted:ADM.teal,
            border:`1px solid ${refreshing?"rgba(255,255,255,0.07)":"rgba(15,118,110,0.3)"}`,
            borderRadius:10,padding:"10px 18px",fontSize:13,fontWeight:700,
            cursor:refreshing?"not-allowed":"pointer",
            transition:"all 0.2s",flexShrink:0,
          }}
        >
          <span style={{
            display:"inline-block",
            animation:refreshing?"spin 1s linear infinite":"none",
            fontSize:15,
          }}>↻</span>
          {refreshing ? "Vernieuwen..." : "Vernieuwen"}
        </button>
      </div>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>

      <div style={{display:"grid",gridTemplateColumns:isMobile ? "1fr" : "repeat(4,1fr)",gap:16}}>
        {statCards.map((card, i) => (
          <div key={i} style={{background:card.bg,border:`1px solid ${card.border}`,borderRadius:14,padding:"20px 18px"}}>
            <div style={{fontSize:11,fontWeight:700,letterSpacing:"1px",textTransform:"uppercase",color:card.color,marginBottom:10}}>
              {card.label}
            </div>
            <div style={{fontSize:34,fontWeight:700,color:card.color,lineHeight:1,marginBottom:8}}>
              {card.value}
            </div>
            <div style={{fontSize:12,color:ADM.muted,lineHeight:1.6}}>
              {card.sub}
            </div>
          </div>
        ))}
      </div>

      <div style={{display:"grid",gridTemplateColumns:isMobile ? "1fr" : "1.2fr 0.8fr",gap:18}}>
        <div style={{background:ADM.navy,border:`1px solid ${ADM.border}`,borderRadius:14,padding:"22px 20px"}}>
          <div style={{fontSize:11,color:ADM.teal,fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:14}}>
            Recente activiteit
          </div>
          {activiteiten.length === 0 ? (
            <div style={{fontSize:13,color:ADM.muted}}>Nog geen recente activiteit gevonden.</div>
          ) : (
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              {activiteiten.map((item, i) => (
                <div key={i} style={{display:"flex",gap:12,alignItems:"flex-start",background:"rgba(255,255,255,0.03)",borderRadius:10,padding:"12px 14px"}}>
                  <div style={{fontSize:18,lineHeight:1}}><Icoon naam={item.icon} /></div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontSize:14,fontWeight:700,color:ADM.white,marginBottom:2}}>{item.titel}</div>
                    <div style={{fontSize:12,color:ADM.muted,lineHeight:1.5}}>
                      {item.subtitel}{item.datum ? ` · ${item.datum}` : ""}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={{background:ADM.navy,border:`1px solid ${ADM.border}`,borderRadius:14,padding:"22px 20px"}}>
          <div style={{fontSize:11,color:ADM.teal,fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",marginBottom:14}}>
            Verbonden modules
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {[
              ["Scans", `${stats.teamsActief} actief`],
              ["Metingen", `${metingenTotaal} opgeslagen meetmoment(en)`],
              ["Rapportages", "Gebaseerd op vragenlijsten en antwoorden"],
              ["Prullenbak", "Zacht verwijderde items"],
              ["Contactaanvragen", "Nieuwe leads en intake"],
              ["Teamscan aanvragen", "Selfservice aanvragen vanuit de website"],
            ].map(([titel, sub], i) => (
              <div key={i} style={{background:"rgba(255,255,255,0.03)",borderRadius:10,padding:"12px 14px"}}>
                <div style={{fontSize:14,fontWeight:700,color:ADM.white,marginBottom:3}}>{titel}</div>
                <div style={{fontSize:12,color:ADM.muted,lineHeight:1.5}}>{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// ADMIN DASHBOARD SHELL
// ─────────────────────────────────────────────
// ─────────────────────────────────────────────
// INSTELLINGEN — Data-export en beheer
// ─────────────────────────────────────────────
function PageInstellingen() {
  const [exportBezig, setExportBezig] = useState(false);
  const [exportStatus, setExportStatus] = useState(null); // null | "ok" | "fout"
  const [exportInfo, setExportInfo] = useState(null);
  const isMobile = useIsMobile();

  const exporteerAlleData = async () => {
    setExportBezig(true);
    setExportStatus(null);
    setExportInfo(null);
    try {
      const [
        klantenSnap, vlSnap, antSnap, metSnap,
        contactSnap, prullenbakSnap,
      ] = await Promise.all([
        getDocs(collection(db, "klanten")),
        getDocs(collection(db, "vragenlijsten")),
        getDocs(collection(db, "antwoorden")),
        getDocs(collection(db, "metingen")),
        getDocs(collection(db, "contactaanvragen")),
        getDocs(collection(db, "prullenbak")),
      ]);

      const ts = (val) => {
        if (!val) return null;
        if (val?.seconds) return new Date(val.seconds * 1000).toISOString();
        return val;
      };

      const klanten      = klantenSnap.docs.map(d => ({ _id: d.id, ...d.data() }));
      const vragenlijsten= vlSnap.docs.map(d => ({ _id: d.id, ...d.data() }));
      const antwoorden   = antSnap.docs.map(d => {
        const data = d.data();
        return {
          _id: d.id,
          vragenlijstId: data.vragenlijstId || "",
          klant: data.klant || "",
          rol: data.rol || "",
          ingediend_op: ts(data.ingediend_op),
          antwoorden: data.antwoorden || {},
          verwijderd: data.verwijderd || false,
        };
      });
      const metingen     = metSnap.docs.map(d => {
        const data = d.data();
        return { _id: d.id, ...data, aangemaakt_op: ts(data.aangemaakt_op) };
      });
      const contacten    = contactSnap.docs.map(d => ({ _id: d.id, ...d.data() }));
      const prullenbak   = prullenbakSnap.docs.map(d => {
        const data = d.data();
        return { _id: d.id, ...data, verwijderd_op: ts(data.verwijderd_op) };
      });

      const exportData = {
        _meta: {
          geexporteerd_op: new Date().toISOString(),
          versie: "1.0",
          omschrijving: "Het Teamkompas — volledige data-export",
          collecties: {
            klanten: klanten.length,
            vragenlijsten: vragenlijsten.length,
            antwoorden: antwoorden.length,
            metingen: metingen.length,
            contactaanvragen: contacten.length,
            prullenbak: prullenbak.length,
          },
        },
        klanten,
        vragenlijsten,
        antwoorden,
        metingen,
        contactaanvragen: contacten,
        prullenbak,
      };

      const json = JSON.stringify(exportData, null, 2);
      const blob = new Blob([json], { type: "application/json;charset=utf-8" });
      const url  = URL.createObjectURL(blob);
      const a    = document.createElement("a");
      const datum = new Date().toISOString().slice(0, 10);
      a.href     = url;
      a.download = `teamkompas-export-${datum}.json`;
      a.click();
      URL.revokeObjectURL(url);

      setExportInfo(exportData._meta.collecties);
      setExportStatus("ok");
    } catch (err) {
      console.error("Export mislukt:", err);
      setExportStatus("fout");
    } finally {
      setExportBezig(false);
    }
  };

  const exporteerAntwoordenCsv = async () => {
    setExportBezig(true);
    setExportStatus(null);
    try {
      const [vlSnap, antSnap] = await Promise.all([
        getDocs(collection(db, "vragenlijsten")),
        getDocs(collection(db, "antwoorden")),
      ]);

      const vl = {};
      vlSnap.docs.forEach(d => { vl[d.id] = d.data(); });

      const antwoorden = antSnap.docs
        .map(d => ({ _id: d.id, ...d.data() }))
        .filter(a => !a.verwijderd);

      if (antwoorden.length === 0) {
        setExportStatus("fout");
        setExportBezig(false);
        return;
      }

      // Verzamel alle unieke vraag-ids
      const alleVraagIds = new Set();
      antwoorden.forEach(a => Object.keys(a.antwoorden || {}).forEach(id => alleVraagIds.add(id)));
      const vraagIds = Array.from(alleVraagIds).sort((a,b) => Number(a)-Number(b));

      // Header
      const header = [
        "respondent_id", "klant", "vragenlijst_naam", "rol",
        "ingediend_op", ...vraagIds.map(id => `vraag_${id}`)
      ];

      const rijen = antwoorden.map(a => {
        const ts = a.ingediend_op?.seconds
          ? new Date(a.ingediend_op.seconds * 1000).toISOString()
          : (a.ingediend_op || "");
        const vlData = vl[a.vragenlijstId] || {};
        return [
          a._id,
          `"${(a.klant || "").replace(/"/g, '""')}"`,
          `"${(vlData.naam || "").replace(/"/g, '""')}"`,
          a.rol || "",
          ts,
          ...vraagIds.map(id => {
            const val = (a.antwoorden || {})[id];
            if (val === undefined || val === null) return "";
            if (typeof val === "string") return `"${val.replace(/"/g, '""')}"`;
            return val;
          }),
        ].join(",");
      });

      const csv  = [header.join(","), ...rijen].join("\n");
      const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" });
      const url  = URL.createObjectURL(blob);
      const a    = document.createElement("a");
      const datum = new Date().toISOString().slice(0, 10);
      a.href     = url;
      a.download = `teamkompas-antwoorden-${datum}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      setExportStatus("ok");
      setExportInfo({ antwoorden: antwoorden.length });
    } catch (err) {
      console.error("CSV export mislukt:", err);
      setExportStatus("fout");
    } finally {
      setExportBezig(false);
    }
  };

  return (
    <div style={{maxWidth:720}}>
      <div style={{fontSize:13,color:ADM.muted,marginBottom:28,lineHeight:1.7}}>
        Exporteer alle data uit Firestore als back-up. De exports bevatten alle klanten,
        trajecten, antwoorden, metingen en contactaanvragen, ook verwijderde items in de prullenbak.
      </div>

      {/* Status melding */}
      {exportStatus === "ok" && (
        <div style={{background:"rgba(46,204,113,0.10)",border:"1px solid rgba(46,204,113,0.3)",
          borderRadius:10,padding:"12px 16px",marginBottom:20,fontSize:13,color:ADM.green}}>
          ✓ Export geslaagd. Het bestand is gedownload.
          {exportInfo && (
            <div style={{marginTop:8,fontSize:12,color:ADM.muted,lineHeight:1.7}}>
              {Object.entries(exportInfo).map(([k,v]) => (
                <span key={k} style={{marginRight:16}}><strong style={{color:ADM.white}}>{v}</strong> {k}</span>
              ))}
            </div>
          )}
        </div>
      )}
      {exportStatus === "fout" && (
        <div style={{background:"rgba(231,76,60,0.10)",border:"1px solid rgba(231,76,60,0.3)",
          borderRadius:10,padding:"12px 16px",marginBottom:20,fontSize:13,color:ADM.red}}>
          ✗ Export mislukt. Controleer de verbinding en probeer opnieuw.
        </div>
      )}

      {/* Export kaarten */}
      <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"1fr 1fr",gap:16,marginBottom:32}}>

        {/* Volledige JSON export */}
        <div style={{background:ADM.navy,border:`1px solid ${ADM.border}`,borderRadius:14,padding:"24px"}}>
          <div style={{fontSize:22,marginBottom:12,color:ADM.teal}}><Icoon naam="pakket" /></div>
          <div style={{fontSize:15,fontWeight:700,color:ADM.white,marginBottom:8}}>
            Volledige back-up
          </div>
          <div style={{fontSize:12,color:ADM.muted,lineHeight:1.7,marginBottom:20}}>
            Alle collecties in één JSON-bestand. Bevat klanten, vragenlijsten, alle antwoorden
            (inclusief open vragen), metingen, contactaanvragen en prullenbak.
            Geschikt als volledige veiligheidskopie.
          </div>
          <div style={{fontSize:11,color:ADM.muted,marginBottom:16,padding:"8px 12px",
            background:"rgba(255,255,255,0.04)",borderRadius:8}}>
            <Icoon naam="document" style={{marginRight:4}} />Formaat: <strong style={{color:ADM.white}}>JSON</strong> · Leesbaar in elke teksteditor of importeerbaar in een nieuw systeem
          </div>
          <button
            onClick={exporteerAlleData}
            disabled={exportBezig}
            style={{width:"100%",background:exportBezig?"rgba(0,168,150,0.3)":ADM.teal,
              color:ADM.navyDeep,border:"none",borderRadius:8,padding:"11px",
              fontWeight:700,fontSize:13,cursor:exportBezig?"wait":"pointer"}}>
            {exportBezig ? "Exporteren..." : <><Icoon naam="download" style={{marginRight:6}} />Download JSON back-up</>}
          </button>
        </div>

        {/* Antwoorden CSV export */}
        <div style={{background:ADM.navy,border:`1px solid ${ADM.border}`,borderRadius:14,padding:"24px"}}>
          <div style={{fontSize:22,marginBottom:12,color:ADM.teal}}><Icoon naam="grafiek" /></div>
          <div style={{fontSize:15,fontWeight:700,color:ADM.white,marginBottom:8}}>
            Antwoorden als spreadsheet
          </div>
          <div style={{fontSize:12,color:ADM.muted,lineHeight:1.7,marginBottom:20}}>
            Alle scanantwoorden per respondent in één CSV-bestand. Elke rij is één
            respondent, elke kolom één vraag. Direct te openen in Excel of Google Sheets
            voor eigen analyse.
          </div>
          <div style={{fontSize:11,color:ADM.muted,marginBottom:16,padding:"8px 12px",
            background:"rgba(255,255,255,0.04)",borderRadius:8}}>
            <Icoon naam="document" style={{marginRight:4}} />Formaat: <strong style={{color:ADM.white}}>CSV</strong> · Direct te openen in Excel, Google Sheets of SPSS
          </div>
          <button
            onClick={exporteerAntwoordenCsv}
            disabled={exportBezig}
            style={{width:"100%",background:exportBezig?"rgba(107,78,158,0.3)":"rgba(107,78,158,0.15)",
              color:"#6B4E9E",border:"1px solid rgba(107,78,158,0.35)",borderRadius:8,padding:"11px",
              fontWeight:700,fontSize:13,cursor:exportBezig?"wait":"pointer"}}>
            {exportBezig ? "Exporteren..." : <><Icoon naam="download" style={{marginRight:6}} />Download CSV antwoorden</>}
          </button>
        </div>
      </div>

      {/* Uitleg */}
      <div style={{background:ADM.navy,border:`1px solid ${ADM.border}`,borderRadius:14,padding:"24px"}}>
        <div style={{fontSize:11,color:ADM.teal,fontWeight:700,textTransform:"uppercase",
          letterSpacing:"1px",marginBottom:14}}>Wat zit er in de export?</div>
        <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"1fr 1fr",gap:12}}>
          {[
            ["Klanten",         "Naam, sector, contactpersoon, e-mail en status van alle klantrecords."],
            ["Vragenlijsten",    "Alle trajecten inclusief de volledige vragenset per traject."],
            ["Antwoorden",      "Alle ingevulde scanantwoorden per respondent, inclusief open vragen en rol (medewerker/manager)."],
            ["Metingen",        "Alle meetmomenten met scores per domein en respondentenaantal."],
            ["Contactaanvragen","Alle binnengekomen contactformulieren van de website."],
            ["Teamscan aanvragen","Alle selfservice-aanvragen vanuit de digitale teamscan-funnel."],
            ["Prullenbak",      "Eerder verwijderde items, volledigheidshalve meegenomen in de JSON back-up."],
          ].map(([titel, tekst]) => (
            <div key={titel} style={{background:"rgba(255,255,255,0.03)",borderRadius:8,padding:"12px 14px"}}>
              <div style={{fontSize:13,fontWeight:700,color:ADM.white,marginBottom:4}}>{titel}</div>
              <div style={{fontSize:12,color:ADM.muted,lineHeight:1.6}}>{tekst}</div>
            </div>
          ))}
        </div>
        <div style={{marginTop:16,fontSize:12,color:ADM.muted,lineHeight:1.7,
          borderTop:`1px solid ${ADM.border}`,paddingTop:14}}>
          <Icoon naam="waarschuwing" style={{marginRight:6}} />De export bevat persoonsgegevens. Sla het bestand op een beveiligde locatie op
          en deel het niet onbeveiligd. In lijn met de AVG-verklaring van Het Teamkompas.
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// ADMIN: REFLECTIEKAART LEADS
// ─────────────────────────────────────────────
function PageReflectieLeads() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [zoekterm, setZoekterm] = useState("");
  const [sortKey, setSortKey] = useState("aangemeldOp");
  const [sortDir, setSortDir] = useState("desc");
  const [filterStatus, setFilterStatus] = useState("alle");
  const [selected, setSelected] = useState(null);
  const [notitieText, setNotitieText] = useState("");
  const [notitieOpgeslagen, setNotitieOpgeslagen] = useState(false);

  const STATUSSEN = ["nieuw","interessant","opvolgen","kennismaking gepland","klant geworden","niet relevant","uitgeschreven"];

  useEffect(() => {
    const laad = async () => {
      try {
        const snap = await getDocs(collection(db, "reflectiekaartLeads"));
        const data = snap.docs.map(d => ({ id: d.id, ...d.data() }));
        setLeads(data);
      } catch (e) {
        console.error("Fout laden reflectiekaartLeads:", e);
      } finally {
        setLoading(false);
      }
    };
    laad();
  }, []);

  const gefilterd = leads
    .filter(l => {
      const naam = `${l.voornaam || ""} ${l.achternaam || ""}`.toLowerCase();
      const q = zoekterm.toLowerCase();
      const matchZoek = !q || naam.includes(q) || (l.organisatie||"").toLowerCase().includes(q) || (l.email||"").toLowerCase().includes(q);
      const matchStatus = filterStatus === "alle" || (l.status || "nieuw") === filterStatus;
      return matchZoek && matchStatus;
    })
    .sort((a, b) => {
      let va = a[sortKey] ?? "";
      let vb = b[sortKey] ?? "";
      if (sortKey === "aangemeldOp") {
        va = a.aangemeldOp?.seconds ?? 0;
        vb = b.aangemeldOp?.seconds ?? 0;
      }
      if (va < vb) return sortDir === "asc" ? -1 : 1;
      if (va > vb) return sortDir === "asc" ? 1 : -1;
      return 0;
    });

  const wisselSort = (key) => {
    if (sortKey === key) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("asc"); }
  };

  const updateStatus = async (id, newStatus) => {
    try {
      const ref = doc(db, "reflectiekaartLeads", id);
      await updateDoc(ref, { status: newStatus });
      setLeads(ls => ls.map(l => l.id === id ? { ...l, status: newStatus } : l));
      if (selected?.id === id) setSelected(s => ({ ...s, status: newStatus }));
    } catch (e) { console.error(e); }
  };

  const slaNotitieOp = async () => {
    if (!selected) return;
    try {
      const ref = doc(db, "reflectiekaartLeads", selected.id);
      await updateDoc(ref, { notities: notitieText });
      setLeads(ls => ls.map(l => l.id === selected.id ? { ...l, notities: notitieText } : l));
      setNotitieOpgeslagen(true);
      setTimeout(() => setNotitieOpgeslagen(false), 2000);
    } catch (e) { console.error(e); }
  };

  const verwijderLead = async (id) => {
    if (!window.confirm("Weet je zeker dat je dit lead wilt verwijderen? Dit kan niet ongedaan worden gemaakt.")) return;
    try {
      await deleteDoc(doc(db, "reflectiekaartLeads", id));
      setLeads(ls => ls.filter(l => l.id !== id));
      if (selected?.id === id) setSelected(null);
    } catch (e) { console.error(e); }
  };

  const openDetail = (lead) => {
    setSelected(lead);
    setNotitieText(lead.notities || "");
    setNotitieOpgeslagen(false);
  };

  const exporteerCsv = () => {
    const header = ["Voornaam","Achternaam","E-mail","Organisatie","Functie","Thema","Status","Bronpagina","UTM source","UTM medium","UTM campaign","Aangemeld op","Notities"];
    const rijen = gefilterd.map(l => [
      l.voornaam, l.achternaam, l.email, l.organisatie, l.functie, l.thema,
      l.status, l.bronPagina, l.utm_source, l.utm_medium, l.utm_campaign,
      l.aangemeldOp ? new Date(l.aangemeldOp.seconds * 1000).toLocaleDateString("nl-NL") : "",
      (l.notities || "").replace(/\n/g, " "),
    ]);
    const csv = [header, ...rijen].map(r => r.map(c => `"${(c||"").toString().replace(/"/g,'""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "reflectiekaart-leads.csv"; a.click();
    URL.revokeObjectURL(url);
  };

  // Stats
  const totaal = leads.length;
  const dezeMaand = leads.filter(l => {
    if (!l.aangemeldOp?.seconds) return false;
    const d = new Date(l.aangemeldOp.seconds * 1000);
    const nu = new Date();
    return d.getMonth() === nu.getMonth() && d.getFullYear() === nu.getFullYear();
  }).length;
  const opvolgenAantal = leads.filter(l => l.status === "opvolgen").length;
  const nieuwAantal = leads.filter(l => (l.status || "nieuw") === "nieuw").length;
  const themaTelling = leads.reduce((acc, l) => { if (l.thema) acc[l.thema] = (acc[l.thema]||0)+1; return acc; }, {});
  const topThema = Object.entries(themaTelling).sort((a,b)=>b[1]-a[1])[0]?.[0] || "-";

  const statusKleur = {
    "nieuw":               ADM.teal,
    "interessant":         "#8b5cf6",
    "opvolgen":            "#f59e0b",
    "kennismaking gepland":"#3b82f6",
    "klant geworden":      "#22c55e",
    "niet relevant":       ADM.muted,
    "uitgeschreven":       ADM.muted,
  };

  const fmt = (ts) => ts?.seconds ? new Date(ts.seconds*1000).toLocaleDateString("nl-NL") : "-";

  return (
    <div style={{ padding: "32px 28px", maxWidth: 1200 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: ADM.white, margin: 0 }}>Reflectiekaart leads</h1>
          <p style={{ fontSize: 13, color: ADM.muted, margin: "4px 0 0" }}>Aanvragen via het gratis reflectiekaart-formulier</p>
        </div>
        <button onClick={exporteerCsv} style={{ background: "rgba(0,168,150,0.15)", color: ADM.teal, border: `1px solid ${ADM.teal}`, borderRadius: 8, padding: "9px 18px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
          ↓ Exporteer CSV
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
        {[
          { label: "Totaal", waarde: totaal },
          { label: "Deze maand", waarde: dezeMaand },
          { label: "Nieuw", waarde: nieuwAantal, highlight: true },
          { label: "Opvolgen", waarde: opvolgenAantal },
        ].map(({ label, waarde, highlight }) => (
          <div key={label} style={{ background: ADM.navy, border: `1px solid ${highlight && waarde > 0 ? ADM.teal : ADM.border}`, borderRadius: 12, padding: "18px 20px" }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: highlight && waarde > 0 ? ADM.teal : ADM.white }}>{waarde}</div>
            <div style={{ fontSize: 12, color: ADM.muted, marginTop: 2 }}>{label}</div>
          </div>
        ))}
      </div>

      {topThema !== "-" && (
        <div style={{ background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.3)", borderRadius: 10, padding: "12px 18px", marginBottom: 20, fontSize: 13, color: ADM.muted }}>
          Meest gekozen thema: <strong style={{ color: ADM.white }}>{topThema}</strong>
        </div>
      )}

      {/* Zoek + filter */}
      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
        <input
          placeholder="Zoek op naam, organisatie of e-mail..."
          value={zoekterm}
          onChange={e => setZoekterm(e.target.value)}
          style={{ flex: 1, minWidth: 220, background: ADM.navy, border: `1px solid ${ADM.border}`, borderRadius: 8, padding: "9px 14px", color: ADM.white, fontSize: 13, outline: "none" }}
        />
        <select
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value)}
          style={{ background: ADM.navy, border: `1px solid ${ADM.border}`, borderRadius: 8, padding: "9px 14px", color: ADM.white, fontSize: 13, outline: "none" }}
        >
          <option value="alle">Alle statussen</option>
          {STATUSSEN.map(s => <option key={s} value={s} style={{ textTransform: "capitalize" }}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
        </select>
      </div>

      {loading && <div style={{ color: ADM.muted, fontSize: 14 }}>Laden...</div>}

      {!loading && gefilterd.length === 0 && (
        <div style={{ color: ADM.muted, fontSize: 14, padding: "24px 0" }}>Geen leads gevonden.</div>
      )}

      {/* Tabel */}
      {!loading && gefilterd.length > 0 && (
        <div style={{ background: ADM.navy, border: `1px solid ${ADM.border}`, borderRadius: 12, overflow: "hidden" }}>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: ADM.navyDeep }}>
                  {[
                    ["naam", "Naam"],
                    ["organisatie", "Organisatie"],
                    ["functie", "Functie"],
                    ["thema", "Thema"],
                    ["bronPagina", "Bron"],
                    ["aangemeldOp", "Datum"],
                    ["status", "Status"],
                  ].map(([key, label]) => (
                    <th key={key} onClick={() => wisselSort(key)} style={{ textAlign: "left", padding: "12px 16px", color: ADM.muted, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap", userSelect: "none" }}>
                      {label} {sortKey === key ? (sortDir === "asc" ? "↑" : "↓") : ""}
                    </th>
                  ))}
                  <th style={{ padding: "12px 16px", color: ADM.muted, fontWeight: 700 }}></th>
                </tr>
              </thead>
              <tbody>
                {gefilterd.map((lead, i) => (
                  <tr key={lead.id} onClick={() => openDetail(lead)} style={{ borderTop: `1px solid ${ADM.border}`, cursor: "pointer", background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.02)" }}>
                    <td style={{ padding: "12px 16px", color: ADM.white, fontWeight: 600, whiteSpace: "nowrap" }}>
                      {lead.voornaam} {lead.achternaam}
                      <div style={{ fontSize: 11, color: ADM.muted, fontWeight: 400 }}>{lead.email}</div>
                    </td>
                    <td style={{ padding: "12px 16px", color: ADM.text }}>{lead.organisatie || "-"}</td>
                    <td style={{ padding: "12px 16px", color: ADM.text }}>{lead.functie || "-"}</td>
                    <td style={{ padding: "12px 16px", color: ADM.text, maxWidth: 160 }}>
                      <span style={{ background: "rgba(139,92,246,0.15)", color: "#c4b5fd", borderRadius: 6, padding: "2px 8px", fontSize: 11 }}>
                        {lead.thema || "niet opgegeven"}
                      </span>
                    </td>
                    <td style={{ padding: "12px 16px", color: ADM.muted, fontSize: 12 }}>{lead.bronPagina || "-"}</td>
                    <td style={{ padding: "12px 16px", color: ADM.muted, fontSize: 12, whiteSpace: "nowrap" }}>{fmt(lead.aangemeldOp)}</td>
                    <td style={{ padding: "12px 16px" }}>
                      <select
                        value={lead.status || "nieuw"}
                        onClick={e => e.stopPropagation()}
                        onChange={e => { e.stopPropagation(); updateStatus(lead.id, e.target.value); }}
                        style={{
                          background: "rgba(0,0,0,0.2)",
                          border: `1px solid ${statusKleur[lead.status||"nieuw"] || ADM.border}`,
                          color: statusKleur[lead.status||"nieuw"] || ADM.white,
                          borderRadius: 6, padding: "4px 10px", fontSize: 12, cursor: "pointer", outline: "none",
                        }}
                      >
                        {STATUSSEN.map(s => <option key={s} value={s} style={{ color: "#fff", background: "#1A2E4A" }}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                      </select>
                    </td>
                    <td style={{ padding: "12px 16px" }} onClick={e => e.stopPropagation()}>
                      <button
                        onClick={() => verwijderLead(lead.id)}
                        title="Verwijder lead"
                        style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", color: "#f87171", borderRadius: 6, padding: "4px 10px", fontSize: 13, cursor: "pointer" }}
                       aria-label="Verwijderen"><Icoon naam="prullenbak" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Detail-panel */}
      {selected && (
        <div onClick={() => setSelected(null)} style={{ position: "fixed", inset: 0, background: "rgba(13,27,42,0.85)", backdropFilter: "blur(4px)", zIndex: 500, display: "flex", alignItems: "center", justifyContent: "flex-end" }}>
          <div onClick={e => e.stopPropagation()} style={{ width: 440, maxWidth: "100vw", height: "100vh", background: ADM.navy, borderLeft: `1px solid ${ADM.border}`, overflowY: "auto", padding: "28px 24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
              <div>
                <div style={{ fontSize: 18, fontWeight: 800, color: ADM.white }}>{selected.voornaam} {selected.achternaam}</div>
                <div style={{ fontSize: 13, color: ADM.muted }}>{selected.email}</div>
              </div>
              <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", color: ADM.muted, fontSize: 22, cursor: "pointer" }}>×</button>
            </div>

            {[
              ["Organisatie", selected.organisatie],
              ["Functie", selected.functie],
              ["Thema", selected.thema || "niet opgegeven"],
              ["Bronpagina", selected.bronPagina],
              ["Datum", fmt(selected.aangemeldOp)],
              ["UTM source", selected.utm_source || "-"],
              ["UTM medium", selected.utm_medium || "-"],
              ["UTM campaign", selected.utm_campaign || "-"],
            ].map(([k, v]) => (
              <div key={k} style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 10, color: ADM.muted, textTransform: "uppercase", letterSpacing: "1px", fontWeight: 700, marginBottom: 3 }}>{k}</div>
                <div style={{ fontSize: 14, color: ADM.white }}>{v || "-"}</div>
              </div>
            ))}

            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 10, color: ADM.muted, textTransform: "uppercase", letterSpacing: "1px", fontWeight: 700, marginBottom: 6 }}>Status</div>
              <select
                value={selected.status || "nieuw"}
                onChange={e => updateStatus(selected.id, e.target.value)}
                style={{ background: ADM.navyDeep, border: `1px solid ${ADM.border}`, color: ADM.white, borderRadius: 8, padding: "8px 12px", fontSize: 13, outline: "none", width: "100%" }}
              >
                {STATUSSEN.map(s => <option key={s} value={s} style={{ color: "#fff", background: "#0D1B2A" }}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
              </select>
            </div>

            <div>
              <div style={{ fontSize: 10, color: ADM.muted, textTransform: "uppercase", letterSpacing: "1px", fontWeight: 700, marginBottom: 6 }}>Notities</div>
              <textarea
                value={notitieText}
                onChange={e => { setNotitieText(e.target.value); setNotitieOpgeslagen(false); }}
                rows={5}
                placeholder="Voeg notities toe over dit lead..."
                style={{ width: "100%", background: ADM.navyDeep, border: `1px solid ${ADM.border}`, borderRadius: 8, padding: "10px 12px", color: ADM.white, fontSize: 13, outline: "none", resize: "vertical", boxSizing: "border-box" }}
              />
              <button
                onClick={slaNotitieOp}
                style={{ marginTop: 8, background: ADM.teal, color: "#fff", border: "none", borderRadius: 8, padding: "8px 18px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}
              >
                {notitieOpgeslagen ? "Opgeslagen ✓" : "Sla notitie op"}
              </button>
            </div>

            <div style={{ marginTop: 32, paddingTop: 20, borderTop: `1px solid ${ADM.border}` }}>
              <button
                onClick={() => verwijderLead(selected.id)}
                style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.4)", color: "#f87171", borderRadius: 8, padding: "8px 18px", fontSize: 13, fontWeight: 700, cursor: "pointer", width: "100%" }}
              >
                <Icoon naam="prullenbak" style={{marginRight:4}} />Verwijder lead
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PageNieuwsbrief() {
  const [aanmeldingen, setAanmeldingen] = useState([]);
  const [loading, setLoading] = useState(true);
  const [zoek, setZoek] = useState("");

  useEffect(() => {
    const laad = async () => {
      try {
        const snap = await getDocs(collection(db, "nieuwsbriefAanmeldingen"));
        const items = snap.docs.map(d => ({ id: d.id, ...d.data() }));
        items.sort((a, b) => {
          const ta = a.aangemeld_op?.seconds || 0;
          const tb = b.aangemeld_op?.seconds || 0;
          return tb - ta;
        });
        setAanmeldingen(items);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    laad();
  }, []);

  const gefilterd = aanmeldingen.filter(a =>
    !zoek || a.email?.toLowerCase().includes(zoek.toLowerCase())
  );

  const exportCsv = () => {
    const rows = [
      ["E-mail", "Bron", "Aangemeld op"],
      ...gefilterd.map(a => [
        a.email || "",
        a.bron || "",
        a.aangemeld_op?.seconds
          ? new Date(a.aangemeld_op.seconds * 1000).toLocaleString("nl-NL")
          : "",
      ]),
    ];
    const csv = rows.map(r => r.map(c => `"${c}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `nieuwsbrief-aanmeldingen-${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ padding: "32px 28px", maxWidth: 860, margin: "0 auto" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 24 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>Nieuwsbrief aanmeldingen</h2>
          <p style={{ margin: "4px 0 0", fontSize: 13, color: "#8fa3bb" }}>
            {aanmeldingen.length} aanmeld{aanmeldingen.length === 1 ? "ing" : "ingen"} in totaal
          </p>
        </div>
        <button
          onClick={exportCsv}
          style={{ background: "#0F766E", color: "#fff", border: "none", borderRadius: 8, padding: "9px 16px", fontWeight: 700, fontSize: 13, cursor: "pointer" }}
        >
          ↓ Exporteer CSV
        </button>
      </div>

      <input
        placeholder="Zoek op e-mailadres..."
        value={zoek}
        onChange={e => setZoek(e.target.value)}
        style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: "1px solid #2d3f52", background: "#162433", color: "#fff", fontSize: 14, marginBottom: 20, boxSizing: "border-box" }}
      />

      {loading ? (
        <p style={{ color: "#8fa3bb" }}>Laden...</p>
      ) : gefilterd.length === 0 ? (
        <p style={{ color: "#8fa3bb" }}>Geen aanmeldingen gevonden.</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ borderBottom: "1px solid #2d3f52" }}>
              {["E-mail", "Bron", "Aangemeld op"].map(h => (
                <th key={h} style={{ textAlign: "left", padding: "8px 12px", color: "#8fa3bb", fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.06em" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {gefilterd.map((a, i) => (
              <tr key={a.id} style={{ borderBottom: "1px solid #1e2f3f", background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.02)" }}>
                <td style={{ padding: "10px 12px", color: "#e2e8f0" }}>{a.email}</td>
                <td style={{ padding: "10px 12px", color: "#8fa3bb" }}>{a.bron || "—"}</td>
                <td style={{ padding: "10px 12px", color: "#8fa3bb" }}>
                  {a.aangemeld_op?.seconds
                    ? new Date(a.aangemeld_op.seconds * 1000).toLocaleString("nl-NL")
                    : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

function AdminDashboard({ onLogout }) {
  const [activeNav, setActiveNav] = useState("Dashboard");
  const isMobile = useIsMobile();

  const [nieuwAanvragenCount, setNieuwAanvragenCount] = useState(0);
  const [nieuwTeamscanCount, setNieuwTeamscanCount] = useState(0);
  const [nieuwReflectieCount, setNieuwReflectieCount] = useState(0);

  useEffect(() => {
    const laadNieuwAantal = async () => {
      try {
        const [contactSnap, teamscanSnap, reflectieSnap] = await Promise.all([
          getDocs(collection(db, "contactaanvragen")).catch(() => ({ docs: [] })),
          getDocs(collection(db, "teamscanSelfserviceAanvragen")).catch(() => ({ docs: [] })),
          getDocs(collection(db, "reflectiekaartLeads")).catch(() => ({ docs: [] })),
        ]);

        const contactCount = contactSnap.docs.filter(d => (d.data().status || "Nieuw") === "Nieuw").length;
        const teamscanCount = teamscanSnap.docs.filter(d => (d.data().status || "nieuw").toLowerCase() === "nieuw").length;
        const reflectieCount = reflectieSnap.docs.filter(d => (d.data().status || "nieuw") === "nieuw").length;

        setNieuwAanvragenCount(contactCount);
        setNieuwTeamscanCount(teamscanCount);
        setNieuwReflectieCount(reflectieCount);
      } catch (err) {
        console.error("Fout bij laden aantal aanvragen:", err);
      }
    };

    laadNieuwAantal();
  }, []);

  const navItems = [
    { label:"Dashboard",          icon:"grafiek", section:"Overzicht" },
    { label:"Contactaanvragen",   icon:"inbox", badge: nieuwAanvragenCount > 0 ? String(nieuwAanvragenCount) : null, section:null },
    { label:"Teamscan aanvragen", icon:"kompas", badge: nieuwTeamscanCount > 0 ? String(nieuwTeamscanCount) : null, section:null },
    { label:"Gratis teamscan",    icon:"meter", section:null },
    { label:"Reflectiekaart leads", icon:"persoon", badge: nieuwReflectieCount > 0 ? String(nieuwReflectieCount) : null, section:null },
    { label:"Nieuwsbrief",        icon:"mail", section:null },
    { label:"Klanten",            icon:"gebouw", section:null },
    { label:"Appgebruik",         icon:"team", section:"Samenwerkomgeving" },
    { label:"Scans",              icon:"bewerken", section:"Trajecten" },
    { label:"Metingen",           icon:"lijst", section:null },
    { label:"Rapportages",        icon:"trend", section:null },
    { label:"Prullenbak",         icon:"prullenbak", section:null },
    { label:"Instellingen",       icon:"instellingen",  section:"Systeem" },
  ];

  const renderPage = () => {
    if (activeNav === "Contactaanvragen")     return <PageContactaanvragen />;
    if (activeNav === "Teamscan aanvragen")   return <FunnelDashboard />;
    if (activeNav === "Gratis teamscan")      return <PageGratisTeamscan />;
    if (activeNav === "Appgebruik")           return <PageAppgebruik />;
    if (activeNav === "Reflectiekaart leads") return <PageReflectieLeads />;
    if (activeNav === "Nieuwsbrief")          return <PageNieuwsbrief />;
    if (activeNav === "Klanten")              return <PageKlanten />;
    if (activeNav === "Scans")                return <PageScans
      ScanResultaten={ScanResultaten}
      exporteerScanAlsCsv={exporteerScanAlsCsv}
    />;
    if (activeNav === "Metingen")             return <PageMetingen />;
    if (activeNav === "Rapportages")          return <PageRapportages />;
    if (activeNav === "Prullenbak")           return <PagePrullenbak />;
    if (activeNav === "Instellingen")         return <PageInstellingen />;
    return <DashboardHome />;
  };

  const handleLogout = async () => {
    try { await signOut(auth); } catch {}
    onLogout();
  };

  return (
    <div style={{fontFamily:"'Roboto', sans-serif",display:"flex",minHeight:"100vh",background:ADM.navyDeep,color:ADM.text}}>
      <aside style={{width:260,minHeight:"100vh",background:ADM.navy,
        borderRight:`1px solid ${ADM.border}`,display:isMobile?"none":"flex",flexDirection:"column",
        position:"fixed",top:0,left:0,bottom:0,zIndex:100}}>
        <div style={{padding:"28px 24px 20px",borderBottom:`1px solid ${ADM.border}`}}>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <div style={{width:38,height:38,borderRadius:"50%",background:ADM.teal,
              display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,
              boxShadow:"0 0 20px rgba(0,168,150,0.4)",flexShrink:0,color:"#fff"}}><Icoon naam="kompas" /></div>
            <div>
              <div style={{fontSize:14,color:ADM.white,fontWeight:600}}>Mijn Teamkompas</div>
              <div style={{fontSize:10,color:ADM.muted,textTransform:"uppercase",letterSpacing:"1.5px"}}>Beheeromgeving</div>
            </div>
          </div>
        </div>
        <nav style={{flex:1,padding:"16px 0",overflowY:"auto"}}>
          {navItems.map(({label,icon,badge,section},i) => (
            <div key={i}>
              {section && <div style={{fontSize:10,textTransform:"uppercase",letterSpacing:"1.8px",color:ADM.muted,padding:"16px 24px 8px"}}>{section}</div>}
              <div onClick={()=>setActiveNav(label)}
                style={{display:"flex",alignItems:"center",gap:12,padding:"11px 24px",cursor:"pointer",
                  color:activeNav===label ? ADM.teal : ADM.muted,
                  background:activeNav===label ? ADM.tealGlow : "transparent",
                  borderLeft:`3px solid ${activeNav===label ? ADM.teal : "transparent"}`,
                  fontSize:14.5,transition:"all 0.2s"}}>
                <span style={{fontSize:16,width:20,textAlign:"center",flexShrink:0}}><Icoon naam={icon} /></span>
                {label}
                {badge && <span style={{marginLeft:"auto",background:ADM.teal,color:ADM.navyDeep,fontSize:10,fontWeight:700,padding:"2px 7px",borderRadius:20}}>{badge}</span>}
              </div>
            </div>
          ))}
        </nav>
        <div style={{padding:"16px 24px",borderTop:`1px solid ${ADM.border}`,display:"flex",alignItems:"center",gap:12}}>
          <div style={{width:36,height:36,borderRadius:"50%",flexShrink:0,
            background:`linear-gradient(135deg, ${ADM.teal}, ${ADM.navyLight})`,
            display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:700,color:"white"}}>BV</div>
          <div style={{flex:1,minWidth:0}}>
            <div style={{fontSize:13,fontWeight:600,color:ADM.white}}>Beheerder</div>
            <div style={{fontSize:11,color:ADM.muted}}>Admin</div>
          </div>
          <div onClick={handleLogout} title="Uitloggen" style={{cursor:"pointer",color:ADM.muted,fontSize:16,padding:"4px"}}>↩</div>
        </div>
      </aside>

      <main style={{marginLeft:isMobile?0:260,flex:1,display:"flex",flexDirection:"column",paddingBottom:isMobile?64:0}}>
        <div style={{background:"rgba(13,27,42,0.9)",backdropFilter:"blur(12px)",
          borderBottom:`1px solid ${ADM.border}`,padding:isMobile?"0 16px":"0 32px",height:64,
          display:"flex",alignItems:"center",justifyContent:"space-between",position:"sticky",top:0,zIndex:50}}>
          <div style={{fontSize:18,fontWeight:600,color:ADM.white}}>{activeNav}</div>
        </div>
        <div style={{padding:isMobile?16:32,flex:1}}>
          {renderPage()}
        </div>
      </main>

      {isMobile && (
        <div style={{position:"fixed",bottom:0,left:0,right:0,zIndex:200,
          background:ADM.navy,borderTop:`1px solid ${ADM.border}`,
          display:"flex",justifyContent:"space-around",padding:"8px 0"}}>
          {[["grafiek","Dashboard"],["inbox","Contactaanvragen"],["kompas","Teamscan aanvragen"],["bewerken","Scans"],["lijst","Metingen"],["trend","Rapportages"],["prullenbak","Prullenbak"]].map(([icon,label])=>(
            <div key={label} onClick={()=>setActiveNav(label)}
              style={{display:"flex",flexDirection:"column",alignItems:"center",gap:3,padding:"6px 8px",cursor:"pointer",
                color:activeNav===label?ADM.teal:ADM.muted,
                borderTop:`2px solid ${activeNav===label?ADM.teal:"transparent"}`,minWidth:52}}>
              <span style={{fontSize:18}}><Icoon naam={icon} /></span>
              <span style={{fontSize:9,fontWeight:activeNav===label?700:400,whiteSpace:"nowrap"}}>
                {label==="Contactaanvragen"?"Aanvragen":label==="Teamscan aanvragen"?"Teamscan":label==="Rapportages"?"Rapporten":label==="Prullenbak"?"Prullenbak":label}
              </span>
            </div>
          ))}
          <div onClick={handleLogout} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:3,padding:"6px 8px",cursor:"pointer",color:ADM.muted,minWidth:40}}>
            <span style={{fontSize:18}}>↩</span>
            <span style={{fontSize:9}}>Uit</span>
          </div>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// ROOT — ROUTING met Firebase Auth state
// ─────────────────────────────────────────────
function InsightsKnowledgeCta() {
  return (
    <section style={{ background: PUB.licht, padding: "0 24px 72px" }}>
      <div style={{ maxWidth: 960, margin: "0 auto", background: PUB.wit, border: `1px solid ${PUB.lijn}`, borderRadius: 24, padding: 28, boxShadow: "none", display: "flex", gap: 18, alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" }}>
        <p style={{ margin: 0, color: PUB.sub, fontSize: 16, lineHeight: 1.65, flex: "1 1 360px" }}>Bekijk hoe dit thema samenhangt met de andere fundamenten van teamontwikkeling, zoals kijken naar onderstroom, begrijpen van gedrag, verbinden, bewegen en borgen.</p>
        <a href="/kennis/kenniskaart-teamontwikkeling" style={{ background: PUB.teal, color: PUB.wit, padding: "14px 22px", borderRadius: 8, textDecoration: "none", fontWeight: 800, boxShadow: "0 14px 32px rgba(15,118,110,0.20)" }}>Bekijk de kenniskaart</a>
      </div>
    </section>
  );
}

function TeamontwikkelingSeoLandingspagina({ onLoginClick = () => {} }) {
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = () => setModalOpen(true);
  // De knop in de menubalk opent dit venster in plaats van weg te navigeren
  // naar /verkennen. Zie src/lib/kennismaking.js.
  useKennismaking(openModal);
  const closeModal = () => setModalOpen(false);

  const ctaStyle = {
    background: PUB.oranje,
    color: PUB.donker,
    padding: "14px 22px",
    borderRadius: 8,
    fontWeight: 800,
    fontSize: 14,
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 14px 32px rgba(232,130,26,0.28)",
  };

  const signalen = [
    "Dezelfde discussie komt in elk overleg terug, zonder besluit.",
    "Feedback wordt uitgesteld tot een irritatie groot is geworden.",
    "Verbeterafspraken worden gemaakt, maar niemand komt erop terug.",
    "Rollen en verwachtingen zijn onduidelijk of worden verschillend uitgelegd.",
    "Eigenaarschap blijft hangen bij een kleine groep, of bij de leidinggevende.",
    "Veranderingen zijn logisch op papier, maar komen beperkt in beweging.",
  ];

  // Namen en volgorde gelijk aan de teamscan (TeamscanDigitaal.jsx) en het
  // rapport. Hier stond "Verandering en betekenis"; dat is hetzelfde domein.
  const domeinen = [
    ["Veiligheid en leiderschap", "Durven mensen zich uit te spreken en geeft leiderschap genoeg richting, steun en begrenzing?"],
    ["Beleving van verandering", "Hoe komt verandering binnen en waar ontstaat verlies van grip, duidelijkheid of vertrouwen?"],
    ["Energie en motivatie", "Waar krijgt het team energie van en waar lopen motivatie, aandacht en initiatief weg?"],
    ["Verbeteren en leren", "Worden verbeterideeën zichtbaar, besproken en vertaald naar nieuw gedrag in het dagelijks werk?"],
  ];

  const aanpak = [
    // Zelfde drietal als op de homepage: luisteren, meten, bewegen.
    ["1", "Luisteren", "In een verkennend gesprek of intake halen we op wat het team ervaart, ook wat niet hardop wordt gezegd."],
    ["2", "Meten", "Met de teamscan maken we patronen zichtbaar en vertalen we ze samen naar een gedeeld beeld van wat er echt speelt."],
    ["3", "Bewegen", "Via een teamdag, teamcoaching of leiderschapsbegeleiding maken we de stap naar concreet gedrag."],
  ];

  const faqs = [
    [
      "Wanneer is teamontwikkeling zinvol?",
      "Wanneer samenwerking meer energie kost dan nodig is, eigenaarschap achterblijft of gesprekken over veiligheid, richting en gedrag te veel aan de oppervlakte blijven.",
    ],
    [
      "Waar begint een traject bij Mijn Teamkompas mee?",
      "We beginnen met het scherp maken van de teamvraag. Dat kan via een verkennend gesprek, intake of teamscan, zodat de vervolgstap aansluit op wat er echt speelt.",
    ],
    [
      "Is teamontwikkeling hetzelfde als een teamdag?",
      "Nee. Een teamdag kan onderdeel zijn van teamontwikkeling, maar we koppelen die aan analyse, dialoog en borging in dagelijks gedrag.",
    ],
    [
      "Wat bedoelen jullie met een growth mindset?",
      "De gedeelde overtuiging dat mensen en teams hun vaardigheden en samenwerking kunnen ontwikkelen door feedback, oefening, passende ondersteuning en leren van ervaringen. Het is een richting om in te groeien, geen etiket voor mensen.",
    ],
    [
      "Hoe lang duurt teamontwikkeling?",
      "Dat hangt af van de vraag. Soms is een teamdag met opvolging genoeg. Voor teams die een vaste manier van samen leren willen opbouwen, is er het traject Samen leren en verbeteren van zes maanden. Inhoud en intensiteit stemmen we af op de situatie van het team.",
    ],
  ];

  return (
    <>
      <div style={{ fontFamily: "'Roboto', sans-serif", color: PUB.donker, overflowX: "hidden", paddingTop: 64, background: PUB.wit }}>

        <section style={{ background: PUB.donker, minHeight: isMobile ? "auto" : "78vh", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.05fr .95fr", alignItems: "center", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle,rgba(255,255,255,0.035) 1px,transparent 1px)", backgroundSize: "30px 30px" }} />
          <Strepen />
          <div style={{ padding: isMobile ? "54px 24px 34px" : "74px 58px 74px 72px", position: "relative", zIndex: 2 }}>
            {/* Zelfde geval als op de homepage: PUB.teal is gekozen voor tekst
                op wit en haalt op navy 3,2:1, onder de norm van 4,5 -- en in
                hoofdletters met ruime spatiering lees je zo'n regel woord voor
                woord. Normale schrijfwijze, 15 pixels, en de teal-variant die
                op donker wel contrast heeft (8:1). */}
            <div style={{ fontSize: isMobile ? 14 : 15, fontWeight: 600, letterSpacing: "0.005em", color: PUB.tealOpDonker, marginBottom: 16 }}>Teamontwikkeling, teamcoaching en samenwerking</div>
            <h1 style={{ fontSize: isMobile ? 34 : 56, fontWeight: 800, lineHeight: 1.05, color: PUB.wit, marginBottom: 20, letterSpacing: "-0.03em" }}>
              Teamontwikkeling die begint bij wat er echt speelt.
            </h1>
            <p style={{ fontSize: isMobile ? 16 : 18, lineHeight: 1.75, color: "rgba(255,255,255,0.74)", maxWidth: 660, marginBottom: 16 }}>
              Wij helpen teams beter samenwerken én het vermogen ontwikkelen om samen te blijven leren en verbeteren. We beginnen bij wat er nu schuurt en werken toe naar gewoontes waarmee het team de volgende vraag zelf beter aanpakt.
            </p>
            {/* Oranje staat in deze site voor de ene handeling op het scherm.
                Hier stond die kleur op "Bekijk de teamscan voor teams" -- dat
                is navigatie -- terwijl de kennismaking eronder een tekstlink
                was. Omgedraaid, zodat deze pagina hetzelfde doet als
                /teamcoaching en /teamdag. */}
            <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: 12, marginTop: 30 }}>
              <span style={ctaStyle} onClick={openModal}>Plan een vrijblijvende kennismaking</span>
              <span
                onClick={() => navigate("/teamscan")}
                style={{ display: "inline-block", background: "rgba(255,255,255,0.06)", color: "#fff", border: "1px solid rgba(255,255,255,0.55)", padding: "14px 22px", borderRadius: 8, fontWeight: 600, fontSize: 14, cursor: "pointer", textAlign: "center" }}
              >
                Bekijk de teamscan voor teams
              </span>
            </div>

            {/* Deze regel stond op 13 pixels in wit van 50 procent. Dat haalt
                5,2:1 en is daarmee niet te donker volgens de norm, maar op die
                maat lees je hem niet -- hij zegt voor wie deze pagina bedoeld
                is en dat hoort geen kleine lettertjes te zijn. Nu 15 pixels en
                78 procent (10,9:1). */}
            <p style={{ marginTop: 20, marginBottom: 0, color: "rgba(255,255,255,0.76)", fontSize: 15, lineHeight: 1.7, maxWidth: 600 }}>
              Voor leidinggevenden, HR en teams die willen werken aan vertrouwen, eigenaarschap, feedback en verbeteringen die blijven staan.
            </p>

          </div>
          <div style={{ minHeight: isMobile ? 310 : "78vh", position: "relative", zIndex: 1 }}>
            <img src="/blog/images/verandering-omarmen.jpg" alt="Team in gesprek tijdens een begeleide sessie over samenwerking" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: "brightness(1.10) contrast(0.95) saturate(1.05)" }} />
            <div style={{ position: "absolute", inset: 0, background: isMobile ? "linear-gradient(to top, rgba(13,27,42,0.88), rgba(13,27,42,0.12))" : "linear-gradient(to right, rgba(13,27,42,0.92) 0%, rgba(13,27,42,0.46) 9%, rgba(13,27,42,0.14) 26%, rgba(13,27,42,0.04) 60%, rgba(13,27,42,0) 100%)" }} />
          </div>
        </section>

        <section style={{ background: PUB.licht, padding: isMobile ? "52px 20px" : "78px 60px" }}>
          <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : ".9fr 1.1fr", gap: 38, alignItems: "start" }}>
            <Fade>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Herkenbare signalen</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, color: PUB.donker, marginBottom: 16 }}>Wanneer teamontwikkeling nodig is.</h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub, marginBottom: 22 }}>
                Teams lopen zelden vast op één incident. Vaak ontstaat er langzaam een patroon: gesprekken blijven aan de oppervlakte, initiatief neemt af of verandering voelt onduidelijk. Dan helpt het om eerst samen scherp te krijgen wat er onder de oppervlakte speelt.
              </p>
              {/* De witte tekst overschreef de donkere tekst van ctaStyle en kwam
                  daarmee op 2,75:1 op oranje uit. Zonder die overschrijving is
                  het 6,33. */}
              <span style={ctaStyle} onClick={() => navigate("/teamscan")}>Onderzoek jullie teambeeld</span>
            </Fade>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 14 }}>
              {signalen.map((tekst, i) => (
                <Fade key={tekst} delay={i * 0.04}>
                  <div style={{ background: PUB.wit, border: `1px solid ${PUB.lijn}`, borderRadius: 16, padding: 20, boxShadow: "none", minHeight: 126 }}>
                    <div style={{ width: 30, height: 30, borderRadius: "50%", background: PUB.tealGlow, color: PUB.teal, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 850, marginBottom: 12 }}>{i + 1}</div>
                    <div style={{ fontSize: 14, lineHeight: 1.7, color: PUB.donker }}>{tekst}</div>
                  </div>
                </Fade>
              ))}
            </div>
          </div>
        </section>

        <LerendTeamSectie isMobile={isMobile} />
        <OefenVoorbeelden isMobile={isMobile} />

        <section style={{ background: PUB.wit, padding: isMobile ? "54px 20px" : "82px 60px" }}>
          <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 40, alignItems: "center" }}>
            <Fade>
              <img src="/blog/images/dagstart.jpg" alt="Team dat staand bij post-its de vraag achter de vraag onderzoekt" style={{ width: "100%", height: isMobile ? 280 : 440, objectFit: "cover", borderRadius: 20, boxShadow: "none" }} />
            </Fade>
            <Fade delay={0.08}>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>De aanpak van Mijn Teamkompas</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, color: PUB.donker, marginBottom: 16 }}>Eerst begrijpen, dan begeleiden.</h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub, marginBottom: 26 }}>
                Effectieve teamontwikkeling begint niet bij een standaardprogramma, maar bij een gedeeld beeld van de werkelijkheid. Daarom combineert Mijn Teamkompas teamscan, analyse, gedragsinzichten en begeleiding tot een aanpak die past bij het team.
              </p>
              <div style={{ display: "grid", gap: 14 }}>
                {aanpak.map(([nr, titel, tekst]) => (
                  <div key={titel} style={{ display: "grid", gridTemplateColumns: "42px 1fr", gap: 14, alignItems: "start" }}>
                    <div style={{ width: 42, height: 42, borderRadius: "50%", background: PUB.teal, color: PUB.wit, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 850 }}>{nr}</div>
                    <div>
                      <div style={{ fontSize: 17, fontWeight: 850, color: PUB.donker, marginBottom: 5 }}>{titel}</div>
                      <div style={{ fontSize: 14, lineHeight: 1.7, color: PUB.sub }}>{tekst}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Fade>
          </div>
        </section>

        <BijdragePerOnderdeel isMobile={isMobile} />

        <section style={{ background: PUB.donker, padding: isMobile ? "54px 20px" : "82px 60px", position: "relative", overflow: "hidden" }}>
          <Strepen />
          <div style={{ maxWidth: 1180, margin: "0 auto", position: "relative", zIndex: 1 }}>
            <Fade>
              <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: "0.005em", color: PUB.tealOpDonker, marginBottom: 12 }}>Vier ontwikkeldomeinen</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, color: PUB.wit, marginBottom: 14, maxWidth: 820 }}>Teamontwikkeling wordt concreet als je weet waar je naar kijkt.</h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: "rgba(255,255,255,0.68)", maxWidth: 820, marginBottom: 32 }}>
                Mijn Teamkompas kijkt naar vier domeinen die samen bepalen hoe een team functioneert, leert en verandert. Gedrag en communicatie vormen daarbij de verbindende laag.
              </p>
            </Fade>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(4, 1fr)", gap: 16 }}>
              {domeinen.map(([titel, tekst], i) => (
                <Fade key={titel} delay={i * 0.05}>
                  <div style={{ height: "100%", background: "rgba(255,255,255,0.055)", border: "1px solid rgba(255,255,255,0.10)", borderRadius: 18, padding: 22, display: "flex", flexDirection: "column" }}>
                    <div style={{ fontSize: 13, fontWeight: 850, color: PUB.tealOpDonker, marginBottom: 10 }}>0{i + 1}</div>
                    <div style={{ fontSize: 18, fontWeight: 850, color: PUB.wit, marginBottom: 10 }}>{titel}</div>
                    <div style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(255,255,255,0.66)", flex: 1 }}>{tekst}</div>
                    {titel === "Veiligheid en leiderschap" && (
                      <a href="/psychologische-veiligheid" style={{ display: "inline-block", marginTop: 14, fontSize: 13, fontWeight: 700, color: PUB.tealOpDonker, textDecoration: "none" }}>
                        Meer over psychologische veiligheid →
                      </a>
                    )}
                  </div>
                </Fade>
              ))}
            </div>
          </div>
        </section>

        <TrajectSamenLeren isMobile={isMobile} onGesprek={openModal} />
        <VoortgangVolgen isMobile={isMobile} />




        <section style={{ background: PUB.licht, padding: isMobile ? "54px 20px" : "78px 60px" }}>
          <div style={{ maxWidth: 980, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : ".8fr 1.2fr", gap: 34, alignItems: "start" }}>
            <Fade>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Veelgestelde vragen</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, color: PUB.donker, marginBottom: 14 }}>Praktische vragen over teamontwikkeling.</h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>Kort antwoord op vragen die vaak leven bij leidinggevenden, HR en teams die een eerste stap willen zetten.</p>
            </Fade>
            <div style={{ display: "grid", gap: 12 }}>
              {faqs.map(([vraag, antwoord]) => (
                <details key={vraag} style={{ background: PUB.wit, border: `1px solid ${PUB.lijn}`, borderRadius: 16, padding: "18px 20px", boxShadow: "none" }}>
                  <summary style={{ cursor: "pointer", fontSize: 17, fontWeight: 850, color: PUB.donker }}>{vraag}</summary>
                  <p style={{ margin: "12px 0 0", fontSize: 15, lineHeight: 1.75, color: PUB.sub }}>{antwoord}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── Reflectiekaart leadblok ──────────────────────────────────── */}
        <section style={{ padding: isMobile ? "52px 20px" : "80px 60px", background: PUB.licht }}>
          <div style={{ maxWidth: 1040, margin: "0 auto" }}>
            <Fade>
              <ReflectiekaartFormulier bronPagina="Teamontwikkeling" variant="block" />
            </Fade>
          </div>
        </section>


        <section style={{ background: PUB.wit, padding: isMobile ? "50px 20px" : "72px 60px", borderTop: `1px solid ${PUB.lijn}` }}>
          <div style={{ maxWidth: 960, margin: "0 auto", textAlign: "center" }}>
            <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Volgende stap</div>
            <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, color: PUB.donker, marginBottom: 16 }}>Wil je weten wat jouw team nodig heeft?</h2>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub, maxWidth: 720, margin: "0 auto 28px" }}>
              Bekijk wat de teamscan voor teams meet, of plan een verkennend gesprek. Dan bepalen we samen welke stap past bij jullie teamvraag.
            </p>
            <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: 12, justifyContent: "center" }}>
              <span style={ctaStyle} onClick={() => navigate("/teamscan")}>Bekijk de teamscan voor teams</span>
              <span style={{ ...ctaStyle, background: PUB.donker, color: PUB.wit, boxShadow: "none" }} onClick={openModal}>Plan een vrijblijvende kennismaking</span>
            </div>
          </div>
        </section>
      </div>
      <StickyLeadCta onClick={openModal} isMobile={isMobile} />
      <ContactModal isOpen={modalOpen} onClose={closeModal} bron="Teamontwikkeling pagina" interesse="Teamontwikkeling" />
    </>
  );
}

function TeamcoachingPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const isMobile = useIsMobile();
  const openModal = () => setModalOpen(true);
  // De knop in de menubalk opent dit venster in plaats van weg te navigeren
  // naar /verkennen. Zie src/lib/kennismaking.js.
  useKennismaking(openModal);
  const closeModal = () => setModalOpen(false);

  const ctaStyle = {
    background: PUB.oranje,
    color: PUB.donker,
    padding: "14px 22px",
    borderRadius: 8,
    fontWeight: 700,
    fontSize: 14,
    cursor: "pointer",
    textDecoration: "none",
    display: "inline-block",
    boxShadow: "0 12px 28px rgba(232,130,26,0.28)",
    border: "none",
  };

  const ghostStyle = {
    background: PUB.wit,
    color: PUB.donker,
    padding: "14px 22px",
    borderRadius: 8,
    fontWeight: 700,
    fontSize: 14,
    cursor: "pointer",
    textDecoration: "none",
    display: "inline-block",
    border: `1px solid ${PUB.lijn}`,
  };

  const signalen = [
    "De samenwerking loopt niet slecht, maar kost meer energie dan nodig is.",
    "Het team spreekt elkaar nog onvoldoende aan op gedrag, afspraken of verwachtingen.",
    "Er zijn terugkerende patronen in communicatie, besluitvorming of eigenaarschap.",
    "De leidinggevende wil het team verder brengen, maar zoekt taal, structuur en begeleiding.",
  ];

  const aanpak = [
    ["1", "Teamvraag scherp maken", "We starten met de vraag achter de vraag: wat vraagt dit team nu echt van zichzelf en van de leidinggevende?"],
    ["2", "Inzicht ophalen", "We gebruiken intake, teamscan of bestaande inzichten om zichtbaar te maken waar samenwerking helpt of schuurt."],
    ["3", "Gedrag bespreekbaar maken", "We begeleiden gesprekken over communicatie, feedback, rolverdeling, vertrouwen en eigenaarschap."],
    ["4", "Oefenen in de praktijk", "Teamcoaching werkt pas als inzichten worden vertaald naar kleine gedragskeuzes in het dagelijks werk."],
    ["5", "Borgen en opvolgen", "We helpen het team ritme, afspraken en vervolgstappen vast te houden na de eerste interventie."],
  ];

  const themaCards = [
    ["Samenwerking verbeteren", "Teamleden leren scherper benoemen wat zij van elkaar nodig hebben om beter samen te werken."],
    ["Psychologische veiligheid", "We maken bespreekbaar wat mensen nodig hebben om zich uit te spreken, vragen te stellen en feedback te geven."],
    ["Eigenaarschap en motivatie", "We kijken waar verantwoordelijkheid blijft liggen en hoe het team meer beweging kan creëren."],
    ["Communicatie en feedback", "We oefenen met taal die duidelijk is zonder onnodig hard te worden en eerlijk zonder onveilig te worden."],
  ];

  const insights = [
    "Teamcoaching met Insights Discovery-profielen.",
    "Communicatie en voorkeursgedrag zichtbaar maken.",
    "Samenwerking onder druk beter begrijpen.",
    "Verschillen in tempo, stijl en besluitvorming bespreekbaar maken.",
  ];

  return (
    <>
      <Helmet>
        <title>{SEO_PAGINAS.teamcoaching.title}</title>
        <meta name="description" content={SEO_PAGINAS.teamcoaching.description} />
        <link rel="canonical" href="https://www.mijnteamkompas.nl/teamcoaching" />
        <meta property="og:title" content={SEO_PAGINAS.teamcoaching.title} />
        <meta property="og:description" content={SEO_PAGINAS.teamcoaching.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.mijnteamkompas.nl/teamcoaching" />
      </Helmet>

      <div style={{ fontFamily: "'Roboto', sans-serif", color: PUB.donker, background: PUB.wit }}>

        <section
          style={{
            background: PUB.donker,
            minHeight: isMobile ? "auto" : "74vh",
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1.05fr .95fr",
            alignItems: "center",
            overflow: "hidden",
            paddingTop: 64,
          }}
        >
          <div style={{ padding: isMobile ? "54px 22px 34px" : "72px 58px 72px 72px", position: "relative", zIndex: 2 }}>
            {/* PUB.teal is gekozen voor tekst op wit en haalt op deze navy
                3,2:1, onder de norm van 4,5. Dezelfde ingreep als op de
                homepage en de Insights-pagina: de teal voor donkere vlakken
                (8:1), normale schrijfwijze, en een maat waarop je hem leest. */}
            <div style={{ fontSize: isMobile ? 14 : 15, fontWeight: 600, letterSpacing: "0.005em", color: PUB.tealOpDonker, marginBottom: 14 }}>
              Teamcoaching
            </div>
            <h1 style={{ fontSize: isMobile ? 36 : 56, fontWeight: 800, lineHeight: 1.05, color: PUB.wit, margin: "0 0 20px", letterSpacing: "-0.03em" }}>
              Teamcoaching voor teams die beter willen samenwerken.
            </h1>
            <p style={{ fontSize: isMobile ? 16 : 18, lineHeight: 1.75, color: "rgba(255,255,255,0.76)", maxWidth: 700, marginBottom: 26 }}>
              Mijn Teamkompas begeleidt teams die willen groeien in samenwerking, communicatie, eigenaarschap en psychologische veiligheid. Niet met losse inspiratie, maar met gerichte teamcoaching die zichtbaar maakt wat er speelt en wat het team anders kan doen.
            </p>
            <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: 12, flexWrap: "wrap", alignItems: isMobile ? "stretch" : "center" }}>
              <button type="button" onClick={openModal} style={ctaStyle}>
                Plan een vrijblijvende kennismaking
              </button>
              <a href="/teamscan" style={{ ...ghostStyle, background: "rgba(255,255,255,0.08)", color: PUB.wit, border: "1px solid rgba(255,255,255,0.22)" }}>
                Bekijk de teamscan voor teams
              </a>
            </div>
          </div>

          <div style={{ minHeight: isMobile ? 320 : "74vh", position: "relative" }}>
            {/* De man links zat in het donker, en dat lag niet aan de foto.
                Er gebeurden twee dingen tegelijk: het beeld stond op 90 procent
                dekking, en daar lag een waas overheen die aan de linkerkant op
                96 procent navy begon. Precies waar hij zit werd dus bijna alles
                weggepoetst.

                De waas is er nog, maar alleen om de naad met de tekstkolom te
                dempen: sterk aan de rand en binnen een zesde van de breedte
                grotendeels weg. Daarbij een lichte correctie op het beeld zelf.
                Meer helderheid met iets minder contrast tilt de schaduwen op
                zonder de lichte plekken uit te blazen -- dat is wat "egaler en
                warmer belicht" in de praktijk betekent zonder nieuwe foto. */}
            {/* November 2026: eigen foto. Hier stond dezelfde foto als op
                /individuele-coaching (een gesprek met twee mensen); teamcoaching
                gaat over het hele team. Deze foto is zelf al licht, dus de
                helderheidscorrectie van de vorige foto is eraf. */}
            <img
              src="/blog/images/werkdruk-team-overleg.jpg"
              alt="Team in gesprek aan tafel tijdens een overleg over de samenwerking"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block", objectPosition: "65% center" }}
            />
            <div style={{ position: "absolute", inset: 0, background: isMobile ? "linear-gradient(to bottom, rgba(13,27,42,0.45) 0%, rgba(13,27,42,0) 30%)" : "linear-gradient(to right, rgba(13,27,42,0.92) 0%, rgba(13,27,42,0.46) 9%, rgba(13,27,42,0.14) 26%, rgba(13,27,42,0.04) 60%, rgba(13,27,42,0) 100%)" }} />
          </div>
        </section>

        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.licht }}>
          <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : ".9fr 1.1fr", gap: 42, alignItems: "start" }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>
                Wanneer teamcoaching helpt
              </div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Teamcoaching helpt wanneer het team niet harder, maar anders moet leren samenwerken.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                Veel teams hebben voldoende kennis en inzet. Toch blijft ontwikkeling soms hangen omdat gesprekken niet scherp genoeg worden gevoerd, afspraken niet worden nageleefd of verschillen in gedrag en communicatie onbesproken blijven.
              </p>
            </div>

            <div style={{ display: "grid", gap: 14 }}>
              {signalen.map((item, index) => (
                <div key={item} style={{ background: PUB.wit, border: `1px solid ${PUB.lijn}`, borderRadius: 16, padding: 20, boxShadow: "none" }}>
                  <div style={{ fontSize: 13, fontWeight: 900, color: PUB.teal, marginBottom: 6 }}>Signaal {index + 1}</div>
                  <div style={{ fontSize: 15, lineHeight: 1.7, color: PUB.donker }}>{item}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.wit }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <div style={{ maxWidth: 840, marginBottom: 34 }}>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>
                Onze aanpak voor teamcoaching
              </div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Van inzicht naar gedrag in het dagelijks werk.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                Teamcoaching is geen eenmalige reflectie, maar een begeleid proces waarin het team leert kijken naar patronen, keuzes en gedrag. De teamscan helpt om de juiste thema’s scherp te maken.
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(5, 1fr)", gap: 14 }}>
              {aanpak.map(([nr, titel, tekst]) => (
                <div key={nr} style={{ background: PUB.licht, border: `1px solid ${PUB.lijn}`, borderRadius: 18, padding: 22 }}>
                  <div style={{ width: 36, height: 36, borderRadius: "50%", background: PUB.teal, color: PUB.wit, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, marginBottom: 14 }}>
                    {nr}
                  </div>
                  <h3 style={{ fontSize: 18, margin: "0 0 8px", color: PUB.donker }}>{titel}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.7, color: PUB.sub, margin: 0 }}>{tekst}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.licht }}>
          <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 42, alignItems: "center" }}>
            <img
              src="/blog/images/relationele-intelligentie.jpg"
              alt="Twee collega's in gesprek over hoe ze op elkaar reageren"
              style={{ width: "100%", borderRadius: 22, objectFit: "cover", minHeight: isMobile ? 280 : 460, boxShadow: "none" }}
            />
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>
                Teamcoaching met Insights Discovery
              </div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Gedragsprofielen helpen om communicatie concreet te maken.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                Wanneer passend gebruiken we Insights Discovery-profielen binnen de teamcoaching. Daarmee ontstaat een herkenbare taal voor voorkeuren, communicatie, samenwerking onder druk en verschillen in tempo of besluitvorming.
              </p>
              <div style={{ display: "grid", gap: 12, marginTop: 20 }}>
                {insights.map((item) => (
                  <div key={item} style={{ display: "flex", gap: 12, alignItems: "flex-start", background: PUB.wit, border: `1px solid ${PUB.lijn}`, borderRadius: 14, padding: 14 }}>
                    <div style={{ width: 9, height: 9, borderRadius: "50%", background: PUB.teal, marginTop: 7, flexShrink: 0 }} />
                    <div style={{ fontSize: 14, lineHeight: 1.65, color: PUB.donker }}>{item}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.wit }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <div style={{ maxWidth: 840, marginBottom: 34 }}>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>
                Thema’s in teamcoaching
              </div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                De inhoud volgt de ontwikkelvraag van het team.
              </h2>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(4, 1fr)", gap: 16 }}>
              {themaCards.map(([titel, tekst]) => (
                <div key={titel} style={{ background: PUB.licht, border: `1px solid ${PUB.lijn}`, borderRadius: 18, padding: 22, display: "flex", flexDirection: "column" }}>
                  <h3 style={{ fontSize: 18, margin: "0 0 8px", color: PUB.donker }}>{titel}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.7, color: PUB.sub, margin: 0, flex: 1 }}>{tekst}</p>
                  {titel === "Psychologische veiligheid" && (
                    <a href="/psychologische-veiligheid" style={{ display: "inline-block", marginTop: 14, fontSize: 13, fontWeight: 700, color: PUB.teal, textDecoration: "none" }}>
                      Meer lezen →
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <LerendTeamBijdrage isMobile={isMobile} tekst={"Bij teamcoaching oefent het team in het echte werk en kijkt het samen terug op wat er gebeurde: een overleg dat vastliep, een gesprek dat werd uitgesteld, een patroon dat terugkomt. Zo wordt reflecteren een gewoonte die het team ook zonder coach kan voortzetten."} />

        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.donker, color: PUB.wit, textAlign: "center" }}>
          <div style={{ maxWidth: 820, margin: "0 auto" }}>
            <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: "0.005em", color: PUB.tealOpDonker, marginBottom: 12 }}>
              Klaar om samenwerking concreet te verbeteren?
            </div>
            <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px", color: PUB.wit }}>
              Begin met een scherp beeld van wat er in het team speelt.
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: "rgba(255,255,255,0.68)", marginBottom: 26 }}>
              Plan een verkennend gesprek of start laagdrempelig met de teamscan. Dan bepalen we samen of teamcoaching, een teamdag of een andere interventie passend is.
            </p>
            <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <button type="button" onClick={openModal} style={ctaStyle}>
                Plan een vrijblijvende kennismaking
              </button>
              <a href="/teamscan" style={{ ...ghostStyle, background: "rgba(255,255,255,0.08)", color: PUB.wit, border: "1px solid rgba(255,255,255,0.22)" }}>
                Bekijk de teamscan voor teams
              </a>
            </div>
          </div>
        </section>
      </div>

      <StickyLeadCta onClick={openModal} isMobile={isMobile} />
      <ContactModal isOpen={modalOpen} onClose={closeModal} bron="Teamcoaching pagina" interesse="Teamcoaching" />
    </>
  );
}

function PsychologischeVeiligheidPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const isMobile = useIsMobile();
  const openModal = () => setModalOpen(true);
  // De knop in de menubalk opent dit venster in plaats van weg te navigeren
  // naar /verkennen. Zie src/lib/kennismaking.js.
  useKennismaking(openModal);
  const closeModal = () => setModalOpen(false);

  const ctaStyle = {
    background: PUB.oranje,
    color: PUB.donker,
    padding: "14px 22px",
    borderRadius: 8,
    fontWeight: 700,
    fontSize: 14,
    cursor: "pointer",
    textDecoration: "none",
    display: "inline-block",
    boxShadow: "0 12px 28px rgba(232,130,26,0.28)",
    border: "none",
  };

  const ghostStyle = {
    background: "rgba(255,255,255,0.08)",
    color: PUB.wit,
    padding: "14px 22px",
    borderRadius: 8,
    fontWeight: 700,
    fontSize: 14,
    cursor: "pointer",
    textDecoration: "none",
    display: "inline-block",
    border: "1px solid rgba(255,255,255,0.22)",
  };

  const signalen = [
    "Mensen zeggen ja in de vergadering, maar denken nee. De bezwaren komen achteraf, in de wandelgangen of helemaal niet.",
    "Fouten worden vermeden of weggestopt. Niemand wil de rekening betalen, dus blijft het stil totdat het te laat is.",
    "Vragen stellen voelt riskant. Wie zich kwetsbaar opstelt, riskeert gezichtsverlies. Dus vraagt niemand meer iets.",
    "De leidinggevende wil openheid, maar ziet dat mensen zich toch inhouden. Vertrouwen is er in theorie, maar in de praktijk niet.",
    "In overleggen spreekt altijd dezelfde groep. De rest luistert, knikt en houdt de echte mening voor zich.",
    "Feedback geven is iets wat mensen liever omzeilen of indirect doen. Direct en eerlijk een spiegel voorhouden voelt te risicovol.",
  ];

  const vergroten = [
    ["Reageer goed op slecht nieuws", "Hoe je reageert als iemand een fout of probleem meldt, bepaalt of het de volgende keer weer wordt gemeld. Bedank eerst, vraag wat er nodig is, en bewaar de analyse voor later."],
    ["Vraag er expliciet om", "\"Zijn er nog vragen?\" levert weinig op. Vraag concreet: \"Wat zie ik over het hoofd?\" of \"Wie ziet een risico dat we nog niet hebben besproken?\" En wacht het antwoord af."],
    ["Laat zien wat jij niet weet", "Een leidinggevende die zegt \"Ik weet het ook niet zeker\" of \"Daar zat ik naast\" maakt het voor anderen normaal om hetzelfde te doen."],
    ["Benoem het werk als iets om van te leren", "Zeg vooraf dat een nieuwe aanpak een proef is, en dat je juist wilt horen wat niet werkt. Dan is een signaal geen kritiek, maar informatie."],
    ["Geef de stillere stemmen ruimte", "Laat in een overleg eerst iedereen kort iets opschrijven voordat er wordt gesproken, of vraag degene die nog niets zei. Zo hoor je meer dan de mening van wie het eerst praat."],
    ["Spreek gedrag aan, niet de persoon", "Veiligheid betekent niet dat alles goed is. Wie iemand aanspreekt op wat er gebeurde en wat het effect was, houdt de norm scherp zonder iemand te beschadigen."],
  ];

  const waaromNietGenoeg = [
    {
      titel: "Een workshop lost het niet op",
      tekst: "Eén sessie over veiligheid geeft bewustzijn, maar verandert geen patroon. Gedrag wordt gevormd door dagelijkse micro-momenten: hoe reageert de leidinggevende op een fout? Wat gebeurt er als iemand het oneens is? Die patronen veranderen langzaam en alleen door consistent ander gedrag.",
    },
    {
      titel: "Begrip is niet hetzelfde als vertrouwen",
      tekst: "Teams die uitleggen krijgen waarom veiligheid belangrijk is, begrijpen het, maar vertrouwen elkaar daarom nog niet meer. Vertrouwen bouw je op door het te ervaren, niet door erover te praten.",
    },
    {
      titel: "De leidinggevende ziet de drempel niet",
      tekst: "Leidinggevenden die psychologische veiligheid willen bevorderen, zien de deur als open. Teamleden ervaren drempels die voor de leidinggevende onzichtbaar zijn. Dat verschil in beleving is precies wat we meten en bespreekbaar maken.",
    },
    {
      titel: "Veiligheid is geen project",
      tekst: "Psychologische veiligheid is geen eenmalig resultaat dat je behaalt. Het is een kwaliteit die dagelijks wordt opgebouwd of afgebroken, door klein gedrag, reacties op kwetsbaarheid en de manier waarop fouten worden besproken.",
    },
  ];

  const hoeZichtbaar = [
    ["1", "Meten via de teamscan", "We brengen in kaart hoe veiligheid en leiderschap werkelijk worden beleefd door teamleden én de leidinggevende. De perceptiekloof tussen beiden is vaak de meest waardevolle informatie."],
    ["2", "Patronen duiden", "We laten zien welke situaties veiligheid wegnemen en welke gedragingen, ook onbedoeld, bijdragen aan onveiligheid of terughoudendheid in het team."],
    ["3", "Gesprek faciliteren", "We begeleiden het gesprek op een manier die zelf ook veilig is: gericht op patronen en gedrag in plaats van op personen of schuld, en met duidelijke afspraken over wat er met de uitkomsten gebeurt."],
    ["4", "Gedrag verankeren", "We vertalen inzichten naar concrete, kleine gedragsafspraken die het team de volgende dag al kan toepassen. Niet als regels, maar als nieuwe gewoontes."],
  ];

  const rolTeamscan = [
    {
      titel: "Iedereen heeft een stem",
      tekst: "Bij het invullen wordt geen naam en geen e-mailadres vastgelegd en de terugkoppeling gebeurt op teamniveau. Dat maakt het makkelijker om eerlijk te zijn over wat er speelt, ook als dat ongemakkelijk is.",
    },
    {
      titel: "Perceptiekloof zichtbaar maken",
      tekst: "De scan vergelijkt hoe de leidinggevende de veiligheid ervaart met hoe teamleden dat doen. Die kloof is geen verwijt, maar informatie die het gesprek mogelijk maakt.",
    },
    {
      titel: "Concreet genoeg om over te praten",
      tekst: "In plaats van 'voelt het veilig?' meten we of mensen fouten durven benoemen, vragen durven stellen en feedback durven geven. Dat maakt de uitkomst direct bespreekbaar.",
    },
  ];

  const vanInzichtNaarGedrag = [
    ["Patroon benoemen", "We benoemen samen wat er in het team gebeurt, niet wie het doet, maar welke situaties steeds terugkomen en welk gedrag die in stand houdt."],
    ["Gedragsafspraken maken", "We vertalen inzicht naar iets concreets: welk gedrag willen we meer zien, van wie, in welke situaties? Klein en haalbaar."],
    ["Leidinggevende als modeller", "Veiligheid begint bij de leidinggevende die zelf kwetsbaar durft te zijn, fouten erkent en actief ruimte geeft aan afwijkende meningen."],
    ["Terugkijken en bijstellen", "We bouwen een moment in om te bespreken wat anders is geworden en wat nog steeds schuurt. Zo wordt leren een gewoonte in plaats van een incident."],
  ];

  const voorWelkeTeams = [
    ["Teams met terugkerende spanning", "Teams waar dezelfde discussies steeds opnieuw gevoerd worden, waar niemand het échte gesprek wil openen."],
    ["Teams in verandering", "Teams die te maken hebben met een reorganisatie, nieuwe leidinggevende of nieuwe werkwijze, waarbij onzekerheid en terughoudendheid toenemen."],
    ["Teams met hoge werkdruk", "Teams waar de druk zo hoog is dat fouten vermijden veiliger voelt dan fouten bespreken, en waar leren daardoor stagneert."],
    ["Nieuwe of samengestelde teams", "Teams die nog geen gedeelde taal of vertrouwen hebben opgebouwd en daarin een vliegende start willen maken."],
    ["Teams die al goed draaien", "Teams die bewust willen investeren in de kwaliteit van hun samenwerking, niet omdat het slecht gaat, maar omdat ze het duurzaam goed willen houden."],
    ["Leidinggevenden die twijfelen", "Leidinggevenden die merken dat mensen zich inhouden of dat openheid eenzijdig is, en willen begrijpen wat hun eigen rol daarin is."],
  ];

  const faqs = [
    ["Wat is psychologische veiligheid precies?", "Psychologische veiligheid is de overtuiging dat je geen straf of vernedering riskeert als je een vraag stelt, een fout toegeeft, een idee deelt of je zorgen uitspreekt. Het gaat om de bereidheid om in het team een risico te nemen met wat je zegt, niet om harmonie of aardigheid. Het begrip komt van Amy Edmondson (Harvard Business School); het onderzoek van Google naar effectieve teams vond het als belangrijkste factor."],
    ["Hoe vergroot je psychologische veiligheid in een team?", "Begin bij de reactie van de leidinggevende: bedank wie een fout of probleem meldt, vraag concreet naar tegengeluid, laat zien wat je zelf niet weet, benoem nieuw werk als een proef, geef de stillere stemmen ruimte en spreek gedrag aan in plaats van de persoon. Kleine, herhaalde momenten maken meer verschil dan een eenmalige workshop."],
    ["Wat is het verschil tussen psychologische en sociale veiligheid?", "Sociale veiligheid is bescherming tegen ongewenst gedrag zoals pesten, intimidatie en uitsluiting. Psychologische veiligheid gaat verder: durven mensen vragen te stellen, fouten te benoemen en het oneens te zijn? Een team kan sociaal veilig zijn en toch psychologisch onveilig."],
    ["Is psychologische veiligheid hetzelfde als vriendelijkheid of gezelligheid?", "Nee. Een team kan prettig omgaan met elkaar en toch onveilig zijn als niemand durft te zeggen wat ze echt denken. Psychologische veiligheid gaat over de bereidheid om eerlijk te zijn, ook als dat lastig is. Het is eerder een kwaliteit van gesprek dan van sfeer."],
    ["Hoe lang duurt het om psychologische veiligheid in teams te verbeteren?", "Er is geen vaste tijdlijn. Kleine gedragsveranderingen zijn soms al snel merkbaar. Een duurzame cultuurverandering vraagt consistentie over langere tijd. Wij werken niet met eenmalige interventies, maar met een aanpak die borging meeneemt."],
    ["Kunnen we beginnen zonder teamscan?", "Ja, dat is mogelijk. We kunnen ook starten met een verkennend gesprek of intake om te bepalen wat past. De teamscan biedt wel een duidelijker vertrekpunt omdat het de perceptiekloof tussen leidinggevende en team zichtbaar maakt."],
    ["Werkt dit ook bij een team dat weerstand heeft?", "Ja, maar dan is het des te belangrijker om de aanpak goed te ontwerpen. We beginnen met een scan waarbij geen naam wordt vastgelegd en richten het gesprek op patronen, niet op personen. Dat verlaagt de drempel ook voor teams die sceptisch zijn."],
    ["Wat is het verschil met teambuilding?", "Teambuilding richt zich op verbinding en plezier. Dat heeft waarde, maar verandert zelden structurele patronen in veiligheid, feedback of aanspreekbaarheid. Onze aanpak richt zich op concreet gedrag en de mechanismes achter veiligheid, niet op een leuke dag samen."],
    ["Wat is het verschil met een vertrouwenspersoon of klachtenbeleid?", "Een vertrouwenspersoon en een klachtenbeleid zijn belangrijk voor individuele situaties. Psychologische veiligheid gaat over de collectieve dynamiek in het team: durft iedereen dagelijks bij te dragen, ideeën te delen en elkaar aan te spreken? Dat is een teameigenschap, geen individuele kwestie."],
    ["Hoe merkt een leidinggevende dat psychologische veiligheid verbetert?", "Meetbare signalen zijn: meer vragen in overleggen, meer initiatief buiten vaste kaders, eerder benoemen van fouten of twijfels en feedback die direct en constructief wordt gegeven. De teamscan maakt dit kwantificeerbaar: zo zie je over tijd of het veilig teamklimaat daadwerkelijk is verbeterd."],
  ];

  const domeinen = [
    { naam: "Veiligheid en leiderschap", kleur: PUB.groen, uitleg: "Het kerndomein. We meten of mensen zich durven uit te spreken, fouten bespreekbaar kunnen maken en elkaar kunnen aanspreken. Psychologische veiligheid is hier direct zichtbaar." },
    { naam: "Energie en motivatie", kleur: PUB.teal, uitleg: "Onveiligheid kost energie. Wanneer mensen voortdurend op hun woorden letten of zich moeten indekken, neemt belasting toe en motivatie af." },
    { naam: "Beleving van verandering", kleur: PUB.blauw, uitleg: "Verandering vraagt vertrouwen. Psychologisch veilige teams stellen eerder vragen, benoemen twijfels en dragen bij aan verandering die klopt." },
    { naam: "Verbeteren en leren", kleur: "#7C3AED", uitleg: "Leren vereist het durven bespreken van fouten. In veilige teams wordt geëxperimenteerd, worden lessen gedeeld en worden verbeteringen vastgehouden." },
  ];

  // December 2026: het schema volgt alle vragen op de pagina.
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "headline": "Psychologische veiligheid in teams: wat het is en hoe je het verbetert",
        "url": "https://www.mijnteamkompas.nl/psychologische-veiligheid",
        "image": "https://www.mijnteamkompas.nl/blog/images/psychologische-veiligheid.jpg",
        "dateModified": "2026-12-09",
        "author": { "@type": "Organization", "name": "Mijn Teamkompas" },
        "publisher": { "@type": "Organization", "name": "Mijn Teamkompas", "url": "https://www.mijnteamkompas.nl" },
      },
      {
        "@type": "Service",
        "name": "Psychologische veiligheid in teams verbeteren",
        "description": "Mijn Teamkompas meet met een teamscan hoe veilig teamleden zich voelen en vertaalt dat in begeleide gesprekken naar concrete gedragsafspraken, die het team daarna in het eigen werk oefent.",
        "provider": { "@type": "ProfessionalService", "name": "Mijn Teamkompas", "url": "https://www.mijnteamkompas.nl", "email": "info@mijnteamkompas.nl", "address": { "@type": "PostalAddress", "addressLocality": "Rotterdam", "addressCountry": "NL" }, "areaServed": "NL" },
        "serviceType": "Teamcoaching, teamscan, psychologische veiligheid",
        "url": "https://www.mijnteamkompas.nl/psychologische-veiligheid",
      },
      {
        "@type": "FAQPage",
        "mainEntity": faqs.map(([vraag, antwoord]) => ({ "@type": "Question", "name": vraag, "acceptedAnswer": { "@type": "Answer", "text": antwoord } })),
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mijnteamkompas.nl/" },
          { "@type": "ListItem", "position": 2, "name": "Psychologische veiligheid in teams", "item": "https://www.mijnteamkompas.nl/psychologische-veiligheid" },
        ],
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>Psychologische veiligheid in teams verbeteren | Mijn Teamkompas</title>
        <meta
          name="description"
          content="Psychologische veiligheid in teams verbeteren. Mijn Teamkompas meet het veilig teamklimaat, begeleidt het gesprek en verankert nieuw gedrag met teamscan en teamcoaching."
        />
        <link rel="canonical" href="https://www.mijnteamkompas.nl/psychologische-veiligheid" />
        <meta property="og:title" content="Psychologische veiligheid in teams verbeteren | Mijn Teamkompas" />
        <meta property="og:description" content="Mijn Teamkompas helpt teams een veilig teamklimaat te ontwikkelen: van meten naar open communicatie, van inzicht naar aanspreekcultuur. Met teamscan en teamcoaching." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.mijnteamkompas.nl/psychologische-veiligheid" />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      <div style={{ fontFamily: "'Roboto', sans-serif", color: PUB.donker, background: PUB.wit }}>

        {/* 1. Hero */}
        <section style={{ background: PUB.donker, minHeight: isMobile ? "auto" : "68vh", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.1fr .9fr", alignItems: "center", overflow: "hidden", paddingTop: 64 }}>
          <div style={{ padding: isMobile ? "54px 22px 34px" : "72px 58px 72px 72px", position: "relative", zIndex: 2 }}>
            <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: "0.005em", color: PUB.tealOpDonker, marginBottom: 14 }}>
              Kennis · veiligheid en leiderschap
            </div>
            {/* December 2026. Search Console: 692 vertoningen op positie 74,
                vooral voor "psychologische veiligheid", "... in teams" en
                "... team". De pagina opende met ons aanbod; nu eerst het
                antwoord op de vraag wat het is, dan wat je zelf kunt doen, en
                daarna pas wat wij doen. */}
            <h1 style={{ fontSize: isMobile ? 34 : 52, fontWeight: 800, lineHeight: 1.05, color: PUB.wit, margin: "0 0 20px", letterSpacing: "-0.03em" }}>
              Psychologische veiligheid in teams: wat het is en hoe je het verbetert
            </h1>
            <p style={{ fontSize: isMobile ? 16 : 18, lineHeight: 1.75, color: "rgba(255,255,255,0.86)", maxWidth: 680, marginBottom: 14 }}>
              Psychologische veiligheid is het gedeelde vertrouwen in een team dat je een vraag kunt stellen, een fout kunt toegeven of het oneens kunt zijn, zonder dat dat je wordt aangerekend.
            </p>
            <p style={{ fontSize: isMobile ? 16 : 18, lineHeight: 1.75, color: "rgba(255,255,255,0.76)", maxWidth: 680, marginBottom: 14 }}>
              Veel teams begrijpen het belang ervan. Toch blijven dezelfde patronen bestaan: mensen houden zich in, fouten worden laat besproken en het echte gesprek wordt nooit gevoerd.
            </p>
            <p style={{ fontSize: isMobile ? 16 : 18, lineHeight: 1.75, color: "rgba(255,255,255,0.76)", maxWidth: 680, marginBottom: 26 }}>
              Mijn Teamkompas helpt teams psychologische veiligheid concreet te verbeteren. Met een teamscan die meet wat er speelt, begeleide gesprekken die open communicatie op gang brengen en gedragsafspraken die blijven hangen.
            </p>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.56)", margin: "0 0 22px" }}>Bijgewerkt in december 2026</p>
            <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: 12, flexWrap: "wrap", alignItems: isMobile ? "stretch" : "center" }}>
              <button type="button" onClick={openModal} style={ctaStyle}>Plan een vrijblijvende kennismaking</button>
              <a href="/teamscan" style={ghostStyle}>Bekijk de teamscan voor teams</a>
            </div>
          </div>
          <div style={{ minHeight: isMobile ? 260 : "68vh", position: "relative" }}>
            <img src="/blog/images/psychologische-veiligheid.jpg" alt="Team dat bij een flip-over bespreekt wat hen drijft" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: "brightness(1.10) contrast(0.95) saturate(1.05)" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(13,27,42,0.92) 0%, rgba(13,27,42,0.46) 9%, rgba(13,27,42,0.14) 26%, rgba(13,27,42,0.04) 60%, rgba(13,27,42,0) 100%)" }} />
          </div>
        </section>

        {/* 2. Wat is psychologische veiligheid */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.wit }}>
          <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 56, alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Wat is het?</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Wat is psychologische veiligheid?
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub, marginBottom: 18 }}>
                Psychologische veiligheid is de overtuiging dat je geen straf of vernedering riskeert als je een vraag stelt, een fout toegeeft, een idee oppert of je zorgen deelt. Het is iets anders dan aardig zijn of een prettige sfeer: het gaat om de bereidheid om in het team een risico te nemen met wat je zegt.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub, marginBottom: 18 }}>
                Het begrip komt van Amy Edmondson (Harvard Business School), die liet zien dat teams waarin dit vertrouwen er is, meer leren van fouten. Het onderzoek van Google naar effectieve teams (Project Aristotle) vond psychologische veiligheid als de belangrijkste factor van de vijf die het onderzocht. Over het verschil met sociale veiligheid lees je verderop meer.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                Psychologische veiligheid is geen gevoel. Het is zichtbaar gedrag: wordt er gevraagd als iemand iets niet begrijpt? Worden fouten besproken of verstopt? Durft iemand het oneens te zijn met de leidinggevende? En durft het team elkaar echt aanspreken in plaats van om de hete brij heen te lopen? Dat laatste noemen we aanspreekcultuur, en die groeit alleen in een omgeving waar vertrouwen en open communicatie de norm zijn.
              </p>
            </div>
            <div style={{ background: PUB.licht, borderRadius: 22, padding: isMobile ? 24 : 36, border: `1px solid ${PUB.lijn}` }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: PUB.donker, marginBottom: 20 }}>Psychologische veiligheid is aanwezig als mensen:</div>
              {[
                "Fouten durven benoemen zonder angst voor consequenties",
                "Vragen durven stellen ook als ze zichzelf daarmee kwetsbaar maken",
                "Ideeën opperen ook als ze de minderheid zijn",
                "Het oneens durven zijn met de leidinggevende",
                "Om hulp vragen zonder dat dit als zwakte wordt gezien",
                "Feedback geven en ontvangen zonder defensiviteit",
              ].map((item) => (
                <div key={item} style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 14 }}>
                  <div style={{ width: 20, height: 20, borderRadius: "50%", background: PUB.teal, color: PUB.wit, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 900, flexShrink: 0, marginTop: 1 }}>✓</div>
                  <div style={{ fontSize: 14, lineHeight: 1.65, color: PUB.donker }}>{item}</div>
                </div>
              ))}
            </div>
          </div>
          {/* December 2026: het schema van Amy Edmondson maakt zichtbaar
              waarom veiligheid iets anders is dan aardig zijn. */}
          <div style={{ maxWidth: 1180, margin: "36px auto 0" }}>
            <h3 style={{ fontSize: isMobile ? 22 : 26, fontWeight: 800, margin: "0 0 6px", color: PUB.donker }}>Veiligheid en een hoge lat horen bij elkaar</h3>
            <VeiligheidMatrix />
          </div>
        </section>

        {/* 3. Waaraan merk je dat het ontbreekt */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.licht }}>
          <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : ".9fr 1.1fr", gap: 48, alignItems: "start" }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Wanneer het ontbreekt</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Psychologische onveiligheid is zelden luid. Het is stil.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub, marginBottom: 16 }}>
                Niet de ruzie of het conflict maakt een team onveilig. Het is de afwezigheid van eerlijkheid: de zin die niet wordt afgemaakt, de vraag die niemand durft te stellen. Dat is de onderstroom die samenwerking langzaam uitholt.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                Herken je een van deze signalen? Dan is er waarschijnlijk meer aan de hand dan zichtbaar is op de oppervlakte.
              </p>
              <img className="tk-wpb-foto-breed" style={{ marginTop: 24 }} src="/blog/images/teamstilte.jpg" alt="Een stil teamoverleg met op het bord de vraag: alles goed?" loading="lazy" />
            </div>
            <div style={{ display: "grid", gap: 14 }}>
              {signalen.map((s, i) => (
                <div key={i} style={{ background: PUB.wit, border: `1px solid ${PUB.lijn}`, borderLeft: `4px solid ${PUB.teal}`, borderRadius: 16, padding: 20, boxShadow: "none" }}>
                  <div style={{ fontSize: 15, lineHeight: 1.7, color: PUB.donker }}>{s}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3b. Zelf vergroten. December 2026: het antwoord op "hoe vergroot
            je psychologische veiligheid" stond alleen als ons aanbod. Dit
            blok geeft eerst wat een leidinggevende zelf kan doen, met daarna
            het verschil met sociale veiligheid, waar ook op wordt gezocht. */}
        <section id="psychologische-veiligheid-vergroten" style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.wit }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <div style={{ maxWidth: 820, marginBottom: 32 }}>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Zelf aan de slag</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Psychologische veiligheid vergroten: wat je als leidinggevende kunt doen
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                Een team kijkt vooral naar hoe de leidinggevende reageert op een vraag, een fout of een tegengeluid. Daar begint het. Dit zijn zes dingen die je morgen kunt doen.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: 16 }}>
              {vergroten.map(([titel, tekst]) => (
                <div key={titel} style={{ background: PUB.licht, border: `1px solid ${PUB.lijn}`, borderTop: `4px solid ${PUB.teal}`, borderRadius: 18, padding: 22 }}>
                  <h3 style={{ fontSize: 17, margin: "0 0 8px", color: PUB.donker, fontWeight: 700 }}>{titel}</h3>
                  <p style={{ fontSize: 14.5, lineHeight: 1.7, color: PUB.sub, margin: 0 }}>{tekst}</p>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 30, maxWidth: 820 }}>
              <h3 style={{ fontSize: 22, fontWeight: 800, margin: "0 0 10px", color: PUB.donker }}>Het verschil met sociale veiligheid</h3>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub, margin: 0 }}>
                Sociale veiligheid gaat over bescherming tegen ongewenst gedrag zoals pesten, intimidatie en uitsluiting: de ondergrens. Psychologische veiligheid gaat een stap verder: durven mensen bij te dragen, vragen te stellen en het oneens te zijn? Een team kan sociaal veilig zijn en toch psychologisch onveilig, als niemand wordt gepest maar ook niemand iets zegt. <a href="/sociale-veiligheid" style={{ color: PUB.teal, fontWeight: 700 }}>Lees meer over sociale veiligheid op het werk</a>.
              </p>
              <VeiligheidLagen />
            </div>
          </div>
        </section>

        {/* 4. Waarom goede bedoelingen niet genoeg zijn */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.licht }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <div style={{ maxWidth: 820, marginBottom: 36 }}>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Waarom goede bedoelingen niet genoeg zijn</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                De meeste leidinggevenden willen openheid. Toch blijft het stil.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                Psychologische veiligheid staat hoog op de agenda van veel teams. Toch verandert er weinig. Dat komt niet door gebrek aan intentie, maar doordat de aanpak vaak niet aansluit bij hoe patronen echt veranderen.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)", gap: 18 }}>
              {waaromNietGenoeg.map(({ titel, tekst }) => (
                <div key={titel} style={{ background: PUB.licht, border: `1px solid ${PUB.lijn}`, borderRadius: 18, padding: 26 }}>
                  <h3 style={{ fontSize: 17, margin: "0 0 10px", color: PUB.donker, fontWeight: 700 }}>{titel}</h3>
                  <p style={{ fontSize: 15, lineHeight: 1.75, color: PUB.sub, margin: 0 }}>{tekst}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Aanbod, november 2026. Op de vraag "welk bureau helpt teams met
            psychologische veiligheid" noemde een AI-assistent bureaus waarvan
            het aanbod in één zin te zeggen is. Deze pagina legde vooral uit wat
            psychologische veiligheid is; dit blok zegt wat wij doen, voor wie,
            hoe het verloopt en wat het oplevert. De vetgedrukte zin is bewust
            zo geschreven dat hij los te citeren is. Geen prijs, geen vast
            aantal sessies: dat is maatwerk. */}
        <section id="aanbod" style={{ padding: isMobile ? "52px 22px" : "82px 60px", background: PUB.wit, scrollMarginTop: 80 }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <Fade>
              <div style={{ maxWidth: 860 }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: PUB.teal, marginBottom: 12 }}>Ons aanbod</div>
                <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>Psychologische veiligheid in je team vergroten: zo begeleiden we het</h2>
                <p style={{ fontSize: 17, lineHeight: 1.75, color: PUB.donker, margin: "0 0 28px" }}>
                  <strong>Mijn Teamkompas meet met een teamscan hoe veilig teamleden zich voelen en vertaalt dat in begeleide gesprekken naar concrete gedragsafspraken, die het team daarna in het eigen werk oefent.</strong>
                </p>
              </div>
            </Fade>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: 16 }}>
              <Fade style={{ height: "100%" }}>
                <div style={{ background: PUB.wit, border: `1px solid ${PUB.lijn}`, borderRadius: 16, padding: 22, height: "100%", boxSizing: "border-box" }}>
                  <h3 style={{ fontSize: 18, fontWeight: 800, margin: "0 0 10px" }}>Voor wie</h3>
                  <p style={{ fontSize: 15, lineHeight: 1.7, color: PUB.sub, margin: 0 }}>Teams waar mensen zich inhouden, fouten laat worden besproken of feedback uitblijft. En leidinggevenden die willen weten wat hun eigen rol daarin is.</p>
                </div>
              </Fade>
              <Fade delay={0.05} style={{ height: "100%" }}>
                <div style={{ background: PUB.wit, border: `1px solid ${PUB.lijn}`, borderRadius: 16, padding: 22, height: "100%", boxSizing: "border-box" }}>
                  <h3 style={{ fontSize: 18, fontWeight: 800, margin: "0 0 10px" }}>Hoe het verloopt</h3>
                  <ol style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 8, fontSize: 15, lineHeight: 1.6, color: PUB.sub }}>
                    <li>Kennismaking en intake met de leidinggevende</li>
                    <li>Teamscan: zonder naam ingevuld, teruggekoppeld op teamniveau</li>
                    <li>Begeleid teamgesprek of teamdag over de uitkomsten</li>
                    <li>Oefenen in het eigen werk, met een terugblik na 30, 60 en 90 dagen</li>
                  </ol>
                </div>
              </Fade>
              <Fade delay={0.1} style={{ height: "100%" }}>
                <div style={{ background: PUB.wit, border: `1px solid ${PUB.lijn}`, borderRadius: 16, padding: 22, height: "100%", boxSizing: "border-box" }}>
                  <h3 style={{ fontSize: 18, fontWeight: 800, margin: "0 0 10px" }}>Wat het oplevert</h3>
                  <p style={{ fontSize: 15, lineHeight: 1.7, color: PUB.sub, margin: 0 }}>Een gedeeld beeld van hoe veilig het team zich voelt, inclusief het verschil tussen leidinggevende en team. Twee of drie concrete gedragsafspraken. En een vast moment om samen terug te kijken.</p>
                </div>
              </Fade>
            </div>
            <Fade delay={0.12}>
              <div style={{ marginTop: 26, display: "flex", flexDirection: isMobile ? "column" : "row", gap: 18, alignItems: isMobile ? "stretch" : "center" }}>
                <button type="button" onClick={openModal} style={ctaStyle}>Bespreek jullie situatie</button>
                <p style={{ fontSize: 14.5, lineHeight: 1.65, color: PUB.sub, margin: 0, maxWidth: 640 }}>
                  Vorm en duur stemmen we af op het team: van één teamdag met opvolging tot het traject <a href="/teamontwikkeling#samen-leren-en-verbeteren" style={{ color: PUB.teal, fontWeight: 700 }}>Samen leren en verbeteren</a> van zes maanden. Vanuit Rotterdam, in heel Nederland.
                </p>
              </div>
            </Fade>
          </div>
        </section>

        {/* 5. Hoe Mijn Teamkompas het zichtbaar maakt */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.licht }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <div style={{ maxWidth: 820, marginBottom: 36 }}>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Hoe wij het aanpakken</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Van meten naar gesprek, en van gesprek naar gedrag.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub, marginBottom: 16 }}>
                Wij werken met een aanpak die begint bij data, doorgaat met duiding en eindigt bij nieuw gedrag, zichtbaar in het dagelijks werk van het team.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                Onze aanpak is gebaseerd op drie stappen: luisteren naar wat er speelt, meten via de teamscan en bewegen via begeleide gesprekken en teamdagen. Die combinatie maakt het mogelijk om psychologische veiligheid in teams structureel te verbeteren, niet als eenmalig project maar als duurzame kwaliteit van samenwerking.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(4, 1fr)", gap: 16 }}>
              {hoeZichtbaar.map(([nr, titel, tekst]) => (
                <div key={nr} style={{ background: PUB.wit, border: `1px solid ${PUB.lijn}`, borderRadius: 18, padding: 24, boxShadow: "none" }}>
                  <div style={{ width: 38, height: 38, borderRadius: "50%", background: PUB.teal, color: PUB.wit, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 16, marginBottom: 16 }}>{nr}</div>
                  <h3 style={{ fontSize: 17, margin: "0 0 8px", color: PUB.donker, fontWeight: 700 }}>{titel}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.7, color: PUB.sub, margin: 0 }}>{tekst}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Opbrengsten */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.wit }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <div style={{ maxWidth: 820, marginBottom: 36 }}>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Wat het oplevert</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Waarom teams en organisaties investeren in een veilig teamklimaat.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                Psychologische veiligheid is geen zachte waarde. Het heeft directe invloed op prestaties, leren en betrokkenheid. Organisaties die hierin investeren, zien het terug in teamontwikkeling, kwaliteit van beslissingen en het dagelijks functioneren van hun mensen.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: 16 }}>
              {[
                ["Betere beslissingen", "Als iedereen durft bij te dragen, komen meer perspectieven op tafel. Dat leidt tot scherpere afwegingen en minder blinde vlekken."],
                ["Sneller leren van fouten", "Teams met een veilig teamklimaat bespreken fouten openlijk en leren er sneller van. Dat verkort de tijd van fout naar verbetering aanzienlijk."],
                ["Meer eigenaarschap", "Mensen die zich veilig voelen, nemen meer initiatief. Ze wachten niet op instructies, maar handelen vanuit betrokkenheid en verantwoordelijkheid."],
                ["Stevige aanspreekcultuur", "Open communicatie en psychologische veiligheid zorgen samen voor een cultuur waarin mensen elkaar aanspreken op gedrag, niet op personen."],
                ["Minder verloop en uitval", "Psychologische onveiligheid is een van de grootste verborgen oorzaken van stress en uitval. Een veiliger team is ook een gezonder team."],
                ["Duurzame samenwerking", "Vertrouwen dat is opgebouwd op basis van eerlijkheid en helderheid is weerbaarder dan vertrouwen gebaseerd op aardigheid. Dat maakt samenwerking duurzaam."],
              ].map(([titel, tekst]) => (
                <div key={titel} style={{ background: PUB.licht, border: `1px solid ${PUB.lijn}`, borderRadius: 18, padding: 24 }}>
                  <h3 style={{ fontSize: 16, margin: "0 0 8px", color: PUB.donker, fontWeight: 700 }}>{titel}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.7, color: PUB.sub, margin: 0 }}>{tekst}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Rol van de teamscan */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.licht }}>
          <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 48, alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>De rol van de teamscan</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                De teamscan geeft iedereen een stem, zonder iemand voor de groep te zetten.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub, marginBottom: 16 }}>
                Praten over psychologische veiligheid kan in zichzelf onveilig aanvoelen. De teamscan verlaagt die drempel: bij het invullen wordt geen naam of e-mailadres vastgelegd en de terugkoppeling gebeurt op teamniveau, zodat het gesprek over patronen gaat en niet over personen.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub, marginBottom: 24 }}>
                De scan vergelijkt ook hoe de leidinggevende de veiligheid ervaart met hoe teamleden dat doen. Die perceptiekloof is vaak het meest waardevolle startpunt voor teamontwikkeling.
              </p>
              <a href="/teamscan" style={{ color: PUB.teal, fontWeight: 700, fontSize: 15, textDecoration: "none" }}>Bekijk hoe de online teamscan werkt →</a>
            </div>
            <div style={{ display: "grid", gap: 16 }}>
              {rolTeamscan.map(({ titel, tekst }) => (
                <div key={titel} style={{ background: PUB.licht, border: `1px solid ${PUB.lijn}`, borderRadius: 16, padding: 22 }}>
                  <h3 style={{ fontSize: 16, margin: "0 0 8px", color: PUB.donker, fontWeight: 700 }}>{titel}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.7, color: PUB.sub, margin: 0 }}>{tekst}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Van inzicht naar gedrag */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.wit }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <div style={{ maxWidth: 820, marginBottom: 36 }}>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Van inzicht naar gedrag</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Inzicht is pas waardevol als het leidt tot ander gedrag.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                Na de teamscan begeleiden we het team en de leidinggevende bij het vertalen van uitkomsten naar concrete afspraken. Niet als inspiratie, maar als werkbare stappen die het team de volgende dag al kan toepassen. De teamdag is hierin een krachtig moment: een veilige setting om patronen bespreekbaar te maken, nieuw gedrag te oefenen en echte afspraken te maken over open communicatie en aanspreekcultuur.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(4, 1fr)", gap: 16 }}>
              {vanInzichtNaarGedrag.map(([titel, tekst]) => (
                <div key={titel} style={{ background: PUB.wit, border: `1px solid ${PUB.lijn}`, borderRadius: 18, padding: 22, boxShadow: "none" }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: PUB.teal, marginBottom: 14 }} />
                  <h3 style={{ fontSize: 16, margin: "0 0 8px", color: PUB.donker, fontWeight: 700 }}>{titel}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.7, color: PUB.sub, margin: 0 }}>{tekst}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Vier domeinen */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.licht }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <div style={{ maxWidth: 820, marginBottom: 36 }}>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Vier domeinen</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Veiligheid raakt alle vier domeinen van samenwerking.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                Psychologische veiligheid is de basis van het eerste domein, maar heeft directe invloed op alle vier. Wie onveiligheid aanpakt, versterkt tegelijk energie, veranderingsvermogen en lerend vermogen.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(4, 1fr)", gap: 16 }}>
              {domeinen.map(({ naam, kleur, uitleg }) => (
                <div key={naam} style={{ background: PUB.licht, border: `1px solid ${PUB.lijn}`, borderRadius: 18, padding: 22, borderTop: `4px solid ${kleur}` }}>
                  <h3 style={{ fontSize: 16, margin: "0 0 10px", color: PUB.donker, fontWeight: 700 }}>{naam}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.7, color: PUB.sub, margin: 0 }}>{uitleg}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Voor welke teams */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.wit }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <div style={{ maxWidth: 820, marginBottom: 36 }}>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Voor welke teams</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Psychologische veiligheid is relevant voor elk team, maar elke situatie vraagt een andere ingang.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                We werken met teams in zakelijke dienstverlening, gemeenten, onderwijs en industrie. Wat al deze teams gemeen hebben: de bereidheid om het gesprek te voeren dat tot nu toe niet gevoerd werd.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: 16 }}>
              {voorWelkeTeams.map(([titel, tekst]) => (
                <div key={titel} style={{ background: PUB.wit, border: `1px solid ${PUB.lijn}`, borderRadius: 18, padding: 22, boxShadow: "none" }}>
                  <h3 style={{ fontSize: 16, margin: "0 0 8px", color: PUB.donker, fontWeight: 700 }}>{titel}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.7, color: PUB.sub, margin: 0 }}>{tekst}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 10. FAQ */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.licht }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Veelgestelde vragen</div>
            <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 32px" }}>
              Veelgestelde vragen over psychologische veiligheid in teams
            </h2>
            <div style={{ display: "grid", gap: 10 }}>
              {faqs.map(([vraag, antwoord], i) => (
                <div key={i} style={{ border: `1px solid ${PUB.lijn}`, borderRadius: 16, overflow: "hidden" }}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    style={{ width: "100%", background: openFaq === i ? PUB.licht : PUB.wit, border: "none", padding: "18px 22px", textAlign: "left", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, cursor: "pointer", fontFamily: "inherit" }}
                  >
                    <span style={{ fontSize: 16, fontWeight: 700, color: PUB.donker, lineHeight: 1.4 }}>{vraag}</span>
                    <span style={{ fontSize: 20, color: PUB.teal, fontWeight: 700, flexShrink: 0, transform: openFaq === i ? "rotate(45deg)" : "none", transition: "transform 0.2s" }}>+</span>
                  </button>
                  {openFaq === i && (
                    <div style={{ padding: "6px 22px 20px", background: PUB.licht }}>
                      <p style={{ fontSize: 15, lineHeight: 1.8, color: PUB.sub, margin: 0 }}>{antwoord}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Reflectiekaart leadblok ──────────────────────────────────── */}
        <section style={{ padding: isMobile ? "52px 22px" : "80px 60px", background: PUB.wit }}>
          <div style={{ maxWidth: 1040, margin: "0 auto" }}>
            <Fade>
              <ReflectiekaartFormulier bronPagina="Psychologische veiligheid" variant="block" />
            </Fade>
          </div>
        </section>

        {/* 11. CTA */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.donker, color: PUB.wit, textAlign: "center" }}>
          <div style={{ maxWidth: 780, margin: "0 auto" }}>
            <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: "0.005em", color: PUB.tealOpDonker, marginBottom: 12 }}>
              Psychologische veiligheid verbeteren
            </div>
            <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px", color: PUB.wit }}>
              Wil je weten waar jouw team staat?
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: "rgba(255,255,255,0.68)", marginBottom: 28 }}>
              Begin met een teamscan of plan een verkennend gesprek. Dan kijken we samen welke aanpak past bij wat er in jouw team speelt.
            </p>
            <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: 12, justifyContent: "center", flexWrap: "wrap", alignItems: "center" }}>
              <button type="button" onClick={openModal} style={ctaStyle}>Plan een vrijblijvende kennismaking</button>
              <a href="/teamscan" style={ghostStyle}>Bekijk de teamscan voor teams</a>
              <a href="/onze-aanpak" style={{ color: "rgba(255,255,255,0.76)", fontWeight: 700, fontSize: 14, textDecoration: "none" }}>Meer over onze aanpak →</a>
            </div>
          </div>
        </section>
      </div>

      <StickyLeadCta onClick={openModal} isMobile={isMobile} />
      <ContactModal isOpen={modalOpen} onClose={closeModal} bron="Psychologische veiligheid pagina" interesse="Teamontwikkeling" />
    </>
  );
}

function SocialeVeiligheidPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const isMobile = useIsMobile();
  const openModal = () => setModalOpen(true);
  // De knop in de menubalk opent dit venster in plaats van weg te navigeren
  // naar /verkennen. Zie src/lib/kennismaking.js.
  useKennismaking(openModal);
  const closeModal = () => setModalOpen(false);

  const ctaStyle = {
    background: PUB.oranje,
    color: PUB.donker,
    padding: "14px 22px",
    borderRadius: 8,
    fontWeight: 700,
    fontSize: 14,
    cursor: "pointer",
    textDecoration: "none",
    display: "inline-block",
    boxShadow: "0 12px 28px rgba(232,130,26,0.28)",
    border: "none",
  };

  const ghostStyle = {
    background: "rgba(255,255,255,0.08)",
    color: PUB.wit,
    padding: "14px 22px",
    borderRadius: 8,
    fontWeight: 700,
    fontSize: 14,
    cursor: "pointer",
    textDecoration: "none",
    display: "inline-block",
    border: "1px solid rgba(255,255,255,0.22)",
  };

  const signalen = [
    "Grapjes met een scherp randje gaan steeds over dezelfde persoon. Wie er iets van zegt, kan zogenaamd niet tegen een geintje.",
    "Er zijn subgroepen ontstaan. Informatie, gezelligheid en steun bereiken sommige collega's wel en anderen structureel niet.",
    "Bepaalde collega's worden vermeden. Mensen plannen om iemand heen, of melden zich af als een specifieke collega aanwezig is.",
    "Ongewenste opmerkingen worden weggelachen of genegeerd. Iedereen voelt het ongemak, niemand benoemt het.",
    "Signalen en meldingen verdwijnen. Wie iets aankaart, merkt dat er niets mee gebeurt en houdt het de volgende keer voor zich.",
    "Er is verzuim of vertrek zonder duidelijk verhaal. Pas in het exitgesprek, of daarna, blijkt wat er werkelijk speelde.",
  ];

  const verschilBlokken = [
    {
      titel: "Sociale veiligheid is de ondergrens",
      tekst: "Sociale veiligheid betekent dat mensen op hun werk gevrijwaard zijn van pesten, intimidatie, discriminatie, uitsluiting en ander ongewenst gedrag. Het is de basis: niemand hoort zich onveilig te voelen door hoe collega's of leidinggevenden zich gedragen. In Nederland is dit ook een wettelijke verplichting van de werkgever.",
    },
    {
      titel: "Psychologische veiligheid is de bovengrens",
      tekst: "Psychologische veiligheid gaat een stap verder: durven mensen bij te dragen, fouten te benoemen, vragen te stellen en het oneens te zijn? Dat is de kwaliteit die teams laat leren en presteren. Zonder sociale veiligheid als fundament komt een team daar nooit aan toe.",
    },
    {
      titel: "Een gedragscode is niet genoeg",
      tekst: "Veel organisaties hebben een gedragscode, een vertrouwenspersoon en een meldprocedure. Belangrijk, maar papier verandert geen dagelijkse omgang. Sociale veiligheid wordt gemaakt of gebroken in kleine momenten: de grap die wel of niet wordt gecorrigeerd, de collega die wel of niet wordt betrokken.",
    },
    {
      titel: "De leidinggevende bepaalt de norm",
      tekst: "Wat de leidinggevende toelaat, wordt de norm. Wie wegkijkt bij een kleinerende opmerking, maakt die opmerking normaal. Wie ingrijpt, ook als het ongemakkelijk is, laat zien waar de grens ligt. Teams kijken hierin scherper naar gedrag dan naar woorden.",
    },
  ];

  const verbeteren = [
    ["Grijp in op het moment zelf", "Een kleinerende opmerking die niemand benoemt, wordt normaal. Zeg rustig dat het niet de bedoeling is, ook als het als grap bedoeld was. Wie dat als leidinggevende voordoet, maakt het voor anderen makkelijker."],
    ["Maak omgangsafspraken concreet", "\"Respectvol met elkaar omgaan\" zegt weinig. Spreek met het team af wat dat in gedrag betekent: hoe je elkaar aanspreekt, wat niet kan in grappen, en wat je doet als iemand een grens over gaat."],
    ["Let op wie erbuiten valt", "Uitsluiting zit vaak in kleine dingen: wie de informatie krijgt, wie wordt gevraagd voor overleg, wie mee gaat lunchen. Kijk een paar weken bewust naar wie structureel ontbreekt."],
    ["Spreek de stille collega apart", "Wie zich onveilig voelt, zegt dat zelden in de groep. Een kort gesprek onder vier ogen, met de vraag hoe het werken in het team gaat, levert vaak meer op dan een rondje in het overleg."],
    ["Laat zien wat er met een melding gebeurt", "Mensen melden alleen als ze zien dat het iets uitmaakt. Koppel terug dat een signaal is opgepakt, ook als je niet alles kunt vertellen. En zorg dat iedereen weet wie de vertrouwenspersoon is."],
    ["Bespreek patronen, niet personen", "In de groep gaat het gesprek over wat er gebeurt en wat het met mensen doet, niet over wie de schuldige is. Wat over één persoon gaat, bespreek je met die persoon."],
  ];

  const aanpak = [
    ["1", "Meten via de teamscan", "We brengen in kaart hoe veilig het team zich werkelijk voelt, ook op de aspecten waar mensen niet hardop over praten. Bij het invullen wordt geen naam vastgelegd en de terugkoppeling gebeurt op teamniveau. Het verschil tussen de beleving van teamleden en die van de leidinggevende is vaak de belangrijkste informatie."],
    ["2", "Patronen duiden", "We laten zien welke situaties en gedragingen onveiligheid in stand houden. Niet om schuldigen aan te wijzen, maar om zichtbaar te maken wat er werkelijk gebeurt in de dagelijkse omgang."],
    ["3", "Gesprek faciliteren", "We begeleiden het gesprek op een manier die zelf veilig is: gericht op gedrag en patronen in plaats van op personen. Zo kan het team bespreken wat tot nu toe onbespreekbaar was."],
    ["4", "Afspraken verankeren", "We vertalen het gesprek naar concrete afspraken over omgangsvormen en over wat het team doet als een grens wordt overschreden. Met een vast moment om terug te kijken of het ook echt anders gaat."],
  ];

  const domeinen = [
    { naam: "Veiligheid en leiderschap", kleur: PUB.groen, uitleg: "Het kerndomein. Sociale veiligheid begint bij leiderschap dat grenzen bewaakt en zelf het goede voorbeeld geeft in hoe mensen met elkaar omgaan." },
    { naam: "Energie en motivatie", kleur: PUB.teal, uitleg: "Sociale onveiligheid vreet energie. Wie zich moet wapenen tegen opmerkingen of uitsluiting, heeft weinig ruimte over voor het werk zelf." },
    { naam: "Beleving van verandering", kleur: PUB.blauw, uitleg: "Verandering vraagt vertrouwen in elkaar. In een team waar mensen zich onveilig voelen, wordt elke verandering eerst als bedreiging gewogen." },
    { naam: "Verbeteren en leren", kleur: "#7C3AED", uitleg: "Leren vraagt dat mensen zich durven laten zien. In een sociaal onveilig team houdt iedereen zijn hoofd omlaag, en stopt de ontwikkeling." },
  ];

  const faqs = [
    ["Wat zijn voorbeelden van sociale onveiligheid op het werk?", "Grapjes die steeds ten koste gaan van dezelfde persoon, collega's die structureel worden buitengesloten van informatie of overleg, kleinerende of seksueel getinte opmerkingen, schreeuwen of dreigen, en roddelen over iemand. Ook als niemand er iets van zegt of het wordt weggelachen, is het sociale onveiligheid."],
    ["Hoe kun je sociale veiligheid in een team verbeteren?", "Grijp in op het moment zelf als een grens wordt overschreden, maak samen concreet welk gedrag wel en niet kan, let op wie structureel buiten de groep valt, spreek stille collega's apart, laat zien wat er met meldingen gebeurt en bespreek in de groep patronen in plaats van personen. Bij een concreet incident is eerst de vertrouwenspersoon of de formele meldroute aan zet."],
    ["Wat is sociale veiligheid precies?", "Sociale veiligheid betekent dat medewerkers op hun werk beschermd zijn tegen ongewenst gedrag: pesten, (seksuele) intimidatie, agressie, discriminatie en uitsluiting. Het gaat om de basisvraag of mensen zich veilig voelen bij hoe collega's en leidinggevenden met hen omgaan. In de Arbowet valt dit onder psychosociale arbeidsbelasting, waar werkgevers beleid op moeten voeren."],
    ["Wat is het verschil tussen sociale veiligheid en psychologische veiligheid?", "Sociale veiligheid is de ondergrens: vrij zijn van ongewenst gedrag. Psychologische veiligheid is de bovengrens: durven bijdragen, fouten benoemen en het oneens zijn. Een team kan sociaal veilig zijn en toch psychologisch onveilig, bijvoorbeeld als niemand wordt gepest maar ook niemand zich uitspreekt. Andersom kan het niet: zonder sociale veiligheid is psychologische veiligheid onbereikbaar."],
    ["Is sociale veiligheid niet vooral een zaak van HR en de vertrouwenspersoon?", "Een vertrouwenspersoon en een meldprocedure zijn onmisbaar voor individuele situaties. Maar sociale veiligheid wordt dagelijks gemaakt in het team zelf: in hoe mensen elkaar aanspreken, wie wordt betrokken en wat wordt toegelaten. Dat teamniveau is waar wij mee werken, aanvullend op wat HR organiseert."],
    ["Wat zegt de wet over sociale veiligheid?", "De Arbowet verplicht werkgevers om beleid te voeren tegen psychosociale arbeidsbelasting, waaronder pesten, intimidatie, agressie en discriminatie. Werkgevers moeten risico's inventariseren en maatregelen nemen. Een teamscan kan onderdeel zijn van die inventarisatie, maar onze focus ligt op wat er daarna gebeurt: het gesprek en het gedrag in het team."],
    ["Hoe maak je sociale onveiligheid bespreekbaar zonder mensen te beschadigen?", "Door te beginnen met een scan waarbij geen naam of e-mailadres wordt vastgelegd, zodat patronen zichtbaar worden op teamniveau. En door het gesprek te richten op situaties en gedrag in plaats van op schuld. Onze begeleiding is erop gericht dat het gesprek zelf veilig verloopt, ook voor degenen om wie het gaat."],
    ["Wat als het ongewenste gedrag van de leidinggevende zelf komt?", "Dat komt voor, en dan is een teamtraject alleen niet de oplossing. De teamscan maakt het verschil tussen de beleving van het team en die van de leidinggevende zichtbaar, en dat kan een eerlijk startpunt zijn. Soms adviseren we daarnaast een individueel traject of betrekken we de opdrachtgever boven de leidinggevende."],
    ["Kan de teamscan sociale veiligheid meten?", "De teamscan meet concreet hoe veilig teamleden zich voelen in het team en bij de leidinggevende, zonder dat er een naam aan de antwoorden hangt. De scan vervangt geen formeel onderzoek naar grensoverschrijdend gedrag, maar maakt wel zichtbaar of er signalen zijn en waar het gesprek moet beginnen."],
    ["Werkt dit ook als er al een incident is geweest?", "Ja, maar de volgorde luistert dan nauw. Eerst moet de formele kant goed zijn afgehandeld. Daarna helpt een begeleid traject het team om het vertrouwen te herstellen en nieuwe omgangsvormen op te bouwen. Juist na een incident is zorgvuldige begeleiding belangrijk."],
  ];

  // December 2026: het schema volgt nu alle vragen op de pagina, in plaats
  // van een losse, deels afwijkende kopie van vier ervan.
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "headline": "Sociale veiligheid op het werk: betekenis, voorbeelden en aanpak",
        "url": "https://www.mijnteamkompas.nl/sociale-veiligheid",
        "image": "https://www.mijnteamkompas.nl/blog/images/sociale-veiligheid-afdeling.jpg",
        "dateModified": "2026-12-09",
        "author": { "@type": "Organization", "name": "Mijn Teamkompas" },
        "publisher": { "@type": "Organization", "name": "Mijn Teamkompas", "url": "https://www.mijnteamkompas.nl" },
      },
      {
        "@type": "Service",
        "name": "Sociale veiligheid in teams verbeteren",
        "description": "Mijn Teamkompas meet sociale veiligheid via een teamscan, maakt ongewenst gedrag en uitsluiting bespreekbaar en verankert veilige omgangsvormen in het team.",
        "provider": { "@type": "LocalBusiness", "name": "Mijn Teamkompas", "url": "https://www.mijnteamkompas.nl", "email": "info@mijnteamkompas.nl", "areaServed": "NL" },
        "serviceType": "Teamcoaching, teamscan, sociale veiligheid",
        "url": "https://www.mijnteamkompas.nl/sociale-veiligheid",
      },
      {
        "@type": "FAQPage",
        "mainEntity": faqs.map(([vraag, antwoord]) => ({ "@type": "Question", "name": vraag, "acceptedAnswer": { "@type": "Answer", "text": antwoord } })),
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mijnteamkompas.nl/" },
          { "@type": "ListItem", "position": 2, "name": "Sociale veiligheid", "item": "https://www.mijnteamkompas.nl/sociale-veiligheid" },
        ],
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{SEO_PAGINAS.socialeVeiligheid.title}</title>
        <meta name="description" content={SEO_PAGINAS.socialeVeiligheid.description} />
        <link rel="canonical" href="https://www.mijnteamkompas.nl/sociale-veiligheid" />
        <meta property="og:title" content={SEO_PAGINAS.socialeVeiligheid.title} />
        <meta property="og:description" content={SEO_PAGINAS.socialeVeiligheid.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.mijnteamkompas.nl/sociale-veiligheid" />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      <div style={{ fontFamily: "'Roboto', sans-serif", color: PUB.donker, background: PUB.wit }}>

        {/* 1. Hero */}
        <section style={{ background: PUB.donker, minHeight: isMobile ? "auto" : "68vh", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.1fr .9fr", alignItems: "center", overflow: "hidden", paddingTop: 64 }}>
          <div style={{ padding: isMobile ? "54px 22px 34px" : "72px 58px 72px 72px", position: "relative", zIndex: 2 }}>
            <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: "0.005em", color: PUB.tealOpDonker, marginBottom: 14 }}>
              Kennis · veiligheid en leiderschap
            </div>
            {/* December 2026. Search Console: "sociale veiligheid" (654
                vertoningen), "wat is sociale veiligheid", "definitie",
                "betekenis" en "op het werk". De kop volgt nu de paginatitel,
                en de definitie staat in de eerste zin. */}
            <h1 style={{ fontSize: isMobile ? 34 : 52, fontWeight: 800, lineHeight: 1.05, color: PUB.wit, margin: "0 0 20px", letterSpacing: "-0.03em" }}>
              Sociale veiligheid op het werk: betekenis, voorbeelden en aanpak
            </h1>
            <p style={{ fontSize: isMobile ? 16 : 18, lineHeight: 1.75, color: "rgba(255,255,255,0.86)", maxWidth: 680, marginBottom: 14 }}>
              Sociale veiligheid betekent dat je op je werk beschermd bent tegen ongewenst gedrag van collega's en leidinggevenden: pesten, intimidatie, agressie, discriminatie en uitsluiting. Het is de ondergrens waarop iedereen in een team moet kunnen rekenen.
            </p>
            <p style={{ fontSize: isMobile ? 16 : 18, lineHeight: 1.75, color: "rgba(255,255,255,0.76)", maxWidth: 680, marginBottom: 14 }}>
              Sociale onveiligheid is zelden zichtbaar in de vergadering, maar wel voelbaar in het team. Mensen wapenen zich, vermijden elkaar en houden hun hoofd omlaag.
            </p>
            <p style={{ fontSize: isMobile ? 16 : 18, lineHeight: 1.75, color: "rgba(255,255,255,0.76)", maxWidth: 680, marginBottom: 26 }}>
              Mijn Teamkompas helpt teams sociale veiligheid te versterken. Met een online teamscan die zichtbaar maakt wat er speelt, een begeleid gesprek dat zelf veilig verloopt en concrete afspraken over hoe het team met elkaar omgaat.
            </p>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.56)", margin: "0 0 22px" }}>Bijgewerkt in december 2026</p>
            <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: 12, flexWrap: "wrap", alignItems: isMobile ? "stretch" : "center" }}>
              <button type="button" onClick={openModal} style={ctaStyle}>Plan een vrijblijvende kennismaking</button>
              <a href="/teamscan" style={ghostStyle}>Bekijk de teamscan voor teams</a>
            </div>
          </div>
          <div style={{ minHeight: isMobile ? 260 : "68vh", position: "relative" }}>
            <img src="/blog/images/sociale-veiligheid-afdeling.jpg" alt="Team in gesprek over sociale veiligheid en omgangsvormen op de afdeling" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: "brightness(1.10) contrast(0.95) saturate(1.05)" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(13,27,42,0.92) 0%, rgba(13,27,42,0.46) 9%, rgba(13,27,42,0.14) 26%, rgba(13,27,42,0.04) 60%, rgba(13,27,42,0) 100%)" }} />
          </div>
        </section>

        {/* 2. Wat is sociale veiligheid */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.wit }}>
          <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 56, alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Wat is het?</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Wat is sociale veiligheid? De ondergrens van samenwerking.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub, marginBottom: 18 }}>
                Sociale veiligheid betekent dat mensen op hun werk gevrijwaard zijn van ongewenst gedrag: pesten, intimidatie, agressie, discriminatie en uitsluiting. Het gaat om de vraag of je je veilig voelt bij hoe collega's en leidinggevenden met je omgaan.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub, marginBottom: 18 }}>
                Daarmee is het iets anders dan psychologische veiligheid, al worden de begrippen vaak door elkaar gebruikt. Sociale veiligheid is de ondergrens: niemand wordt beschadigd. Psychologische veiligheid is de bovengrens: iedereen durft bij te dragen. Een team heeft beide nodig, en de volgorde ligt vast. Zonder ondergrens geen bovengrens.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub, marginBottom: 24 }}>
                Sociale veiligheid is bovendien geen vrijblijvende ambitie. De Arbowet verplicht werkgevers om beleid te voeren tegen deze vormen van psychosociale arbeidsbelasting. Maar beleid op papier maakt een team nog niet veilig. Dat gebeurt in de dagelijkse omgang.
              </p>
              <a href="/psychologische-veiligheid" style={{ color: PUB.teal, fontWeight: 700, fontSize: 15, textDecoration: "none" }}>Lees ook: psychologische veiligheid in teams →</a>
            </div>
            <div style={{ background: PUB.licht, borderRadius: 22, padding: isMobile ? 24 : 36, border: `1px solid ${PUB.lijn}` }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: PUB.donker, marginBottom: 20 }}>Sociale veiligheid is aanwezig als:</div>
              {[
                "Grappen niet steeds ten koste gaan van dezelfde persoon",
                "Niemand structureel wordt buitengesloten van overleg, informatie of gezelligheid",
                "Verschillen in achtergrond, mening of stijl niet leiden tot uitsluiting",
                "Ongewenst gedrag wordt benoemd en gestopt, ook als het ongemakkelijk is",
                "Iets melden veilig is en zichtbaar opvolging krijgt",
                "De leidinggevende ingrijpt wanneer een grens wordt overschreden",
              ].map((item) => (
                <div key={item} style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 14 }}>
                  <div style={{ width: 20, height: 20, borderRadius: "50%", background: PUB.teal, color: PUB.wit, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 900, flexShrink: 0, marginTop: 1 }}>✓</div>
                  <div style={{ fontSize: 14, lineHeight: 1.65, color: PUB.donker }}>{item}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Signalen */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.licht }}>
          <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : ".9fr 1.1fr", gap: 48, alignItems: "start" }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Wanneer het ontbreekt</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Voorbeelden van sociale onveiligheid op het werk
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub, marginBottom: 16 }}>
                Grensoverschrijdend gedrag begint zelden groot. Het begint met een grap waar niemand iets van zegt, een collega die net niet wordt uitgenodigd, een opmerking die wordt weggelachen. Omdat elk moment op zichzelf klein lijkt, went het team eraan.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                Herken je een van deze signalen? Dan is het tijd om te onderzoeken wat er werkelijk speelt.
              </p>
            </div>
            <div style={{ display: "grid", gap: 14 }}>
              {signalen.map((s, i) => (
                <div key={i} style={{ background: PUB.wit, border: `1px solid ${PUB.lijn}`, borderLeft: `4px solid ${PUB.teal}`, borderRadius: 16, padding: 20, boxShadow: "none" }}>
                  <div style={{ fontSize: 15, lineHeight: 1.7, color: PUB.donker }}>{s}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Ondergrens en bovengrens */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.wit }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <div style={{ maxWidth: 820, marginBottom: 36 }}>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Ondergrens en bovengrens</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Het verschil tussen sociale en psychologische veiligheid
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                Wie de twee begrippen door elkaar haalt, voert al snel het verkeerde gesprek. Een team dat last heeft van pesten of uitsluiting is niet geholpen met een sessie over je uitspreken. En een team waar niemand zich uitspreekt, heeft niet per se een probleem met ongewenst gedrag. Daarom beginnen we altijd met de vraag: over welke laag gaat het hier?
              </p>
              <VeiligheidLagen />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)", gap: 18 }}>
              {verschilBlokken.map(({ titel, tekst }) => (
                <div key={titel} style={{ background: PUB.licht, border: `1px solid ${PUB.lijn}`, borderRadius: 18, padding: 26 }}>
                  <h3 style={{ fontSize: 17, margin: "0 0 10px", color: PUB.donker, fontWeight: 700 }}>{titel}</h3>
                  <p style={{ fontSize: 15, lineHeight: 1.75, color: PUB.sub, margin: 0 }}>{tekst}</p>
                </div>
              ))}
            </div>
            {/* November 2026: deze pagina beantwoordt wat sociale veiligheid
                is; het artikel gaat over wat een leidinggevende op de afdeling
                doet. Zo concurreren ze niet meer om dezelfde zoekvraag. */}
            <p style={{ fontSize: 15, lineHeight: 1.75, color: PUB.sub, margin: "26px 0 0", maxWidth: 820 }}>
              Wat dit vraagt van jou als leidinggevende, lees je in het artikel{" "}
              <a href="/blog/sociale-veiligheid-is-de-basis-van-een-afdeling" style={{ color: PUB.teal, fontWeight: 700 }}>sociale veiligheid op je afdeling: wat je als leidinggevende doet</a>.
            </p>
          </div>
        </section>

        {/* 4b. Sociale veiligheid verbeteren. December 2026: voor wie zoekt
            op "sociale veiligheid verbeteren" stond hier alleen onze eigen
            aanpak. Dit blok geeft eerst wat een team en leidinggevende zelf
            kunnen doen, zonder ons. */}
        <section id="sociale-veiligheid-verbeteren" style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.licht }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <div style={{ maxWidth: 820, marginBottom: 32 }}>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Zelf aan de slag</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Sociale veiligheid verbeteren: wat je zelf kunt doen
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                Een veilig team ontstaat in de dagelijkse omgang. Dit zijn zes dingen die een leidinggevende en een team morgen al kunnen doen.
              </p>
            </div>
            <img className="tk-wpb-foto-breed" src="/blog/images/wat-je-doet-met-een-bezwaar.jpg" alt="Een team aan tafel in gesprek, waarbij een collega een punt inbrengt." loading="lazy" />
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: 16 }}>
              {verbeteren.map(([titel, tekst]) => (
                <div key={titel} style={{ background: PUB.wit, border: `1px solid ${PUB.lijn}`, borderTop: `4px solid ${PUB.teal}`, borderRadius: 18, padding: 22 }}>
                  <h3 style={{ fontSize: 17, margin: "0 0 8px", color: PUB.donker, fontWeight: 700 }}>{titel}</h3>
                  <p style={{ fontSize: 14.5, lineHeight: 1.7, color: PUB.sub, margin: 0 }}>{tekst}</p>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 15, lineHeight: 1.75, color: PUB.sub, margin: "24px 0 0", maxWidth: 820 }}>
              Gaat het om een concreet incident of om grensoverschrijdend gedrag van één persoon? Dan hoort dat eerst bij de vertrouwenspersoon of de formele meldroute van de organisatie. Wat hierboven staat gaat over de omgang in het team als geheel.
            </p>
          </div>
        </section>

        {/* 5. Aanpak */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.wit }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <div style={{ maxWidth: 820, marginBottom: 36 }}>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Hoe wij het aanpakken</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Van signalen naar een gesprek dat zelf veilig is.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                Praten over sociale veiligheid is spannend, omdat het al snel over personen lijkt te gaan. Onze aanpak is er daarom op gericht dat het gesprek zelf veilig verloopt: gericht op patronen en met duidelijke afspraken over wat er met de uitkomsten gebeurt.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(4, 1fr)", gap: 16 }}>
              {aanpak.map(([nr, titel, tekst]) => (
                <div key={nr} style={{ background: PUB.wit, border: `1px solid ${PUB.lijn}`, borderRadius: 18, padding: 24, boxShadow: "none" }}>
                  <div style={{ width: 38, height: 38, borderRadius: "50%", background: PUB.teal, color: PUB.wit, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 16, marginBottom: 16 }}>{nr}</div>
                  <h3 style={{ fontSize: 17, margin: "0 0 8px", color: PUB.donker, fontWeight: 700 }}>{titel}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.7, color: PUB.sub, margin: 0 }}>{tekst}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Vier domeinen */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.licht }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <div style={{ maxWidth: 820, marginBottom: 36 }}>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Vier domeinen</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Sociale veiligheid raakt alle vier domeinen van samenwerking.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                In het Teamkompas is veiligheid de basis van het eerste domein, maar de gevolgen van sociale onveiligheid zijn in alle vier zichtbaar. Wie de basis herstelt, ziet het team op elk domein terugveren.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(4, 1fr)", gap: 16 }}>
              {domeinen.map(({ naam, kleur, uitleg }) => (
                <div key={naam} style={{ background: PUB.licht, border: `1px solid ${PUB.lijn}`, borderRadius: 18, padding: 22, borderTop: `4px solid ${kleur}` }}>
                  <h3 style={{ fontSize: 16, margin: "0 0 10px", color: PUB.donker, fontWeight: 700 }}>{naam}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.7, color: PUB.sub, margin: 0 }}>{uitleg}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. FAQ */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.wit }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Veelgestelde vragen</div>
            <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 32px" }}>
              Veelgestelde vragen over sociale veiligheid in teams
            </h2>
            <div style={{ display: "grid", gap: 10 }}>
              {faqs.map(([vraag, antwoord], i) => (
                <div key={i} style={{ border: `1px solid ${PUB.lijn}`, borderRadius: 16, overflow: "hidden" }}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    style={{ width: "100%", background: openFaq === i ? PUB.wit : PUB.licht, border: "none", padding: "18px 22px", textAlign: "left", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, cursor: "pointer", fontFamily: "inherit" }}
                  >
                    <span style={{ fontSize: 16, fontWeight: 700, color: PUB.donker, lineHeight: 1.4 }}>{vraag}</span>
                    <span style={{ fontSize: 20, color: PUB.teal, fontWeight: 700, flexShrink: 0, transform: openFaq === i ? "rotate(45deg)" : "none", transition: "transform 0.2s" }}>+</span>
                  </button>
                  {openFaq === i && (
                    <div style={{ padding: "6px 22px 20px", background: PUB.wit }}>
                      <p style={{ fontSize: 15, lineHeight: 1.8, color: PUB.sub, margin: 0 }}>{antwoord}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Reflectiekaart leadblok */}
        <section style={{ padding: isMobile ? "52px 22px" : "80px 60px", background: PUB.licht }}>
          <div style={{ maxWidth: 1040, margin: "0 auto" }}>
            <Fade>
              <ReflectiekaartFormulier bronPagina="Sociale veiligheid" variant="block" />
            </Fade>
          </div>
        </section>

        {/* CTA */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.donker, color: PUB.wit, textAlign: "center" }}>
          <div style={{ maxWidth: 780, margin: "0 auto" }}>
            <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: "0.005em", color: PUB.tealOpDonker, marginBottom: 12 }}>
              Sociale veiligheid versterken
            </div>
            <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px", color: PUB.wit }}>
              Wil je weten hoe veilig jouw team zich werkelijk voelt?
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: "rgba(255,255,255,0.68)", marginBottom: 28 }}>
              Begin met de online teamscan of plan een verkennend gesprek. Dan kijken we samen wat er speelt en welke aanpak daarbij past.
            </p>
            <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: 12, justifyContent: "center", flexWrap: "wrap", alignItems: "center" }}>
              <button type="button" onClick={openModal} style={ctaStyle}>Plan een vrijblijvende kennismaking</button>
              <a href="/teamscan" style={ghostStyle}>Bekijk de teamscan voor teams</a>
              <a href="/psychologische-veiligheid" style={{ color: "rgba(255,255,255,0.76)", fontWeight: 700, fontSize: 14, textDecoration: "none" }}>Meer over psychologische veiligheid →</a>
            </div>
          </div>
        </section>
      </div>

      <StickyLeadCta onClick={openModal} isMobile={isMobile} />
      <ContactModal isOpen={modalOpen} onClose={closeModal} bron="Sociale veiligheid pagina" interesse="Teamontwikkeling" />
    </>
  );
}

function BovenOnderstroomPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const isMobile = useIsMobile();
  const openModal = () => setModalOpen(true);
  // De knop in de menubalk opent dit venster in plaats van weg te navigeren
  // naar /verkennen. Zie src/lib/kennismaking.js.
  useKennismaking(openModal);
  const closeModal = () => setModalOpen(false);

  const ctaStyle = {
    background: PUB.oranje,
    color: PUB.donker,
    padding: "14px 22px",
    borderRadius: 8,
    fontWeight: 700,
    fontSize: 14,
    cursor: "pointer",
    textDecoration: "none",
    display: "inline-block",
    boxShadow: "0 12px 28px rgba(232,130,26,0.28)",
    border: "none",
  };

  const ghostStyle = {
    background: "rgba(255,255,255,0.08)",
    color: PUB.wit,
    padding: "14px 22px",
    borderRadius: 8,
    fontWeight: 700,
    fontSize: 14,
    cursor: "pointer",
    textDecoration: "none",
    display: "inline-block",
    border: "1px solid rgba(255,255,255,0.22)",
  };

  const bovenstroomItems = ["Doelstellingen en KPI's", "Processen en systemen", "Rollen en verantwoordelijkheden", "Planningen en projectplannen", "Werkafspraken", "Overlegstructuren"];
  const onderstroomItems = ["Vertrouwen en onzekerheid", "Motivatie en energie", "Emoties en eerdere ervaringen", "Irritaties en loyaliteit", "Onuitgesproken verwachtingen", "Onderlinge verhoudingen en groepsdynamiek"];

  const signalen = [
    "Er worden goede besluiten genomen, maar niemand voert ze echt uit. Twee maanden later staat hetzelfde punt weer op de agenda.",
    "Teamleden zeggen tijdens het overleg weinig, maar praten er daarna uitgebreid over. Het echte gesprek vindt plaats bij de koffieautomaat.",
    "De samenwerking voelt stroef zonder dat iemand kan uitleggen waarom. Iedereen doet aardig, maar het voelt niet goed.",
    "Een verandering lijkt logisch en iedereen stemt in, maar draagvlak blijft uit. Mensen bewegen niet mee.",
    "Cynische humor en steeds dezelfde discussies. Grapjes over het management, discussies die nooit tot een besluit leiden.",
    "Uitspraken als 'er hangt iets in het team' of 'ik kan mijn vinger er niet op leggen'. Iedereen voelt het, niemand benoemt het.",
  ];

  const waaromBovenstroom = [
    {
      titel: "De bovenstroom voelt veilig",
      tekst: "Een nieuw proces maken, een werkgroep starten, een projectplan schrijven: het geeft het gevoel dat er iets gebeurt. Het is concreet, zichtbaar en niemand hoeft zich kwetsbaar op te stellen. Praten over vertrouwen of irritaties is spannender dan praten over een planning.",
    },
    {
      titel: "Nieuwe afspraken lossen oude patronen niet op",
      tekst: "Als de onderlinge dynamiek hetzelfde blijft, verandert gedrag nauwelijks. Het team krijgt een nieuwe overlegstructuur, maar de stiltes verhuizen gewoon mee naar het nieuwe overleg. De afspraak was niet het probleem.",
    },
    {
      titel: "De onderstroom is ook de kracht van het team",
      tekst: "De onderstroom is niet alleen de plek van irritaties en onzekerheid. Daar zitten ook vertrouwen, betrokkenheid, plezier, loyaliteit en verbinding. Teams die hun onderstroom leren zien, ontdekken vaak meer energie dan ze verwachtten.",
    },
    {
      titel: "Beide lagen hebben elkaar nodig",
      tekst: "De bovenstroom zorgt voor richting, de onderstroom voor verbinding. Zonder duidelijke afspraken ontstaat chaos, zonder aandacht voor wat er onder de oppervlakte speelt, ontstaat stilstand. Duurzame samenwerking vraagt balans tussen beide.",
    },
  ];

  const aanpak = [
    ["1", "Meten via de teamscan", "De teamscan maakt zichtbaar wat er in de onderstroom speelt: hoe veilig voelt het team zich, waar zit energie en waar lekt die weg? Er wordt geen naam vastgelegd en de terugkoppeling gebeurt op teamniveau, waardoor bespreekbaar wordt wat tot nu toe alleen voelbaar was."],
    ["2", "Patronen duiden", "We laten zien welke patronen er onder de oppervlakte spelen en hoe die het dagelijkse gedrag sturen. Niet wie het doet, maar wat er steeds opnieuw gebeurt."],
    ["3", "Onderstroom bespreekbaar maken", "Tijdens teamdagen en begeleiding onderzoeken we nieuwsgierig wat er speelt, zonder mensen te confronteren. Met reflectievragen, teamdialogen en waar passend Insights Discovery."],
    ["4", "Afspraken die gedragen worden", "Pas daarna maken we nieuwe afspraken in de bovenstroom. Want afspraken werken pas echt wanneer mensen zich eraan willen verbinden."],
  ];

  const fundament = [
    {
      titel: "Brein en samenwerking",
      tekst: "Waarom ons brein reageert zoals het reageert, en waarom veiligheid daarin de sleutel is.",
      link: "/brein-en-samenwerking",
      label: "Lees over brein en samenwerking →",
    },
    {
      titel: "Psychologische veiligheid",
      tekst: "Durven mensen zich uitspreken, fouten benoemen en het oneens zijn? De bovengrens van teamveiligheid.",
      link: "/psychologische-veiligheid",
      label: "Lees over psychologische veiligheid →",
    },
    {
      titel: "Sociale veiligheid",
      tekst: "Gaan mensen respectvol met elkaar om, zonder pesten, uitsluiting of intimidatie? De ondergrens die elk team nodig heeft.",
      link: "/sociale-veiligheid",
      label: "Lees over sociale veiligheid →",
    },
    {
      titel: "Boven- en onderstroom",
      tekst: "Begrijpen waarom teams soms toch vastlopen, ook als de afspraken kloppen. Het denkmodel achter onze aanpak.",
      link: null,
      label: "Je bent op deze pagina",
    },
    {
      titel: "Kleine experimenten",
      tekst: "Hoe teams inzichten omzetten in concreet gedrag: stap voor stap leren in plaats van grote plannen.",
      link: "/kleine-experimenten",
      label: "Lees over kleine experimenten →",
    },
  ];

  const faqs = [
    ["Wat is de onderstroom van een team precies?", "De onderstroom is alles wat het gedrag in een team beïnvloedt maar niet direct zichtbaar is: vertrouwen, onzekerheid, motivatie, emoties, eerdere ervaringen, loyaliteit, onuitgesproken verwachtingen en onderlinge verhoudingen. Deze factoren bepalen vaak sterker hoe mensen samenwerken dan de afspraken die op papier staan."],
    ["Is de onderstroom altijd negatief?", "Nee. De onderstroom bevat ook de kracht van een team: vertrouwen, betrokkenheid, plezier, motivatie, loyaliteit en verbinding. Wanneer die zichtbaar worden gemaakt, ontstaat vaak veel meer energie in een team. De onderstroom is geen probleem dat opgelost moet worden, maar een laag die aandacht verdient."],
    ["Hoe herken je dat er iets in de onderstroom speelt?", "Aan gedrag: stiltes tijdens vergaderingen, veel gesprekken na het overleg, besluiten die niet worden uitgevoerd, terughoudendheid, defensief reageren, eilandvorming, cynische humor of steeds dezelfde discussies. En aan uitspraken als 'er hangt iets' of 'we zeggen nooit waar het echt over gaat'."],
    ["Kun je de onderstroom meten?", "Deels. De teamscan maakt zichtbaar hoe teamleden veiligheid, energie, verandering en samenwerking ervaren, ook op punten waar in het team niet hardop over gesproken wordt. Er hangt geen naam aan de antwoorden en de terugkoppeling gebeurt op teamniveau. De cijfers zijn geen eindpunt maar een startpunt: ze maken bespreekbaar wat eerst alleen voelbaar was."],
    ["Wat is het verschil met psychologische veiligheid?", "Psychologische veiligheid is een van de belangrijkste onderdelen van de onderstroom: durven mensen zich uitspreken? Boven- en onderstroom is het bredere denkmodel: het verklaart waarom teams kunnen vastlopen terwijl de plannen en afspraken op orde zijn. De begrippen horen bij elkaar, maar zijn niet hetzelfde."],
    ["Hoe maak je de onderstroom bespreekbaar zonder dat het zweverig of confronterend wordt?", "Door te beginnen bij concreet gedrag en bij input waar geen naam aan hangt, en door nieuwsgierig te onderzoeken in plaats van te confronteren. We gebruiken reflectievragen, teamdialogen, de teamscan en waar passend Insights Discovery. Het gesprek gaat over patronen en situaties, niet over schuld."],
  ];

  return (
    <>
      <Helmet>
        <title>Boven- en onderstroom in teams | Mijn Teamkompas</title>
        <meta
          name="description"
          content="Waarom lopen teams vast terwijl de plannen kloppen? Over de bovenstroom en onderstroom in teams, en hoe je bespreekbaar maakt wat onder de oppervlakte speelt."
        />
        <link rel="canonical" href="https://www.mijnteamkompas.nl/boven-en-onderstroom" />
        <meta property="og:title" content="Boven- en onderstroom in teams | Mijn Teamkompas" />
        <meta property="og:description" content="Veel organisaties investeren alleen in de bovenstroom: processen, afspraken en KPI's. De meeste problemen ontstaan in de onderstroom. Mijn Teamkompas maakt beide lagen bespreekbaar." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.mijnteamkompas.nl/boven-en-onderstroom" />
        <meta property="og:image" content="https://www.mijnteamkompas.nl/bovenstroom-onderstroom-ijsberg.jpg" />
        <script type="application/ld+json">{`
          {
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Service",
                "name": "Boven- en onderstroom in teams bespreekbaar maken",
                "description": "Mijn Teamkompas helpt teams begrijpen waarom samenwerking vastloopt terwijl de afspraken kloppen: door de onderstroom zichtbaar en bespreekbaar te maken met teamscan, teamdialogen en begeleiding.",
                "provider": {
                  "@type": "LocalBusiness",
                  "name": "Mijn Teamkompas",
                  "url": "https://www.mijnteamkompas.nl",
                  "email": "info@mijnteamkompas.nl",
                  "areaServed": "NL"
                },
                "serviceType": "Teamcoaching, teamscan, teamontwikkeling",
                "url": "https://www.mijnteamkompas.nl/boven-en-onderstroom"
              },
              {
                "@type": "FAQPage",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "Wat is de onderstroom van een team precies?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "De onderstroom is alles wat het gedrag in een team beïnvloedt maar niet direct zichtbaar is: vertrouwen, onzekerheid, motivatie, emoties, eerdere ervaringen, loyaliteit, onuitgesproken verwachtingen en onderlinge verhoudingen."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Is de onderstroom altijd negatief?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Nee. De onderstroom bevat ook de kracht van een team: vertrouwen, betrokkenheid, plezier, motivatie, loyaliteit en verbinding. Wanneer die zichtbaar worden gemaakt, ontstaat vaak veel meer energie in een team."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Kun je de onderstroom meten?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Deels. De teamscan maakt zichtbaar hoe teamleden veiligheid, energie, verandering en samenwerking ervaren, zonder dat er een naam aan de antwoorden hangt. De cijfers zijn een startpunt: ze maken bespreekbaar wat eerst alleen voelbaar was."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Hoe herken je dat er iets in de onderstroom speelt?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Aan gedrag: stiltes tijdens vergaderingen, veel gesprekken na het overleg, besluiten die niet worden uitgevoerd, eilandvorming, cynische humor of steeds dezelfde discussies."
                    }
                  }
                ]
              },
              {
                "@type": "BreadcrumbList",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://www.mijnteamkompas.nl/"
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "Boven- en onderstroom in teams",
                    "item": "https://www.mijnteamkompas.nl/boven-en-onderstroom"
                  }
                ]
              }
            ]
          }
        `}</script>
      </Helmet>

      <div style={{ fontFamily: "'Roboto', sans-serif", color: PUB.donker, background: PUB.wit }}>

        {/* 1. Hero */}
        <section style={{ background: PUB.donker, minHeight: isMobile ? "auto" : "68vh", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.1fr .9fr", alignItems: "center", overflow: "hidden", paddingTop: 64 }}>
          <div style={{ padding: isMobile ? "54px 22px 34px" : "72px 58px 72px 72px", position: "relative", zIndex: 2 }}>
            <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: "0.005em", color: PUB.tealOpDonker, marginBottom: 14 }}>
              Boven- en onderstroom in teams
            </div>
            <h1 style={{ fontSize: isMobile ? 34 : 52, fontWeight: 800, lineHeight: 1.05, color: PUB.wit, margin: "0 0 20px", letterSpacing: "-0.03em" }}>
              De plannen kloppen. Waarom loopt het team dan toch vast?
            </h1>
            <p style={{ fontSize: isMobile ? 16 : 18, lineHeight: 1.75, color: "rgba(255,255,255,0.76)", maxWidth: 680, marginBottom: 14 }}>
              Goede besluiten die niemand uitvoert. Overleggen waar het stil blijft, terwijl het gesprek daarna bij de koffieautomaat losbarst. Samenwerking die stroef voelt zonder dat iemand kan uitleggen waarom.
            </p>
            <p style={{ fontSize: isMobile ? 16 : 18, lineHeight: 1.75, color: "rgba(255,255,255,0.76)", maxWidth: 680, marginBottom: 26 }}>
              Dan ligt de oorzaak zelden in de bovenstroom van plannen, processen en afspraken. Dan speelt er iets in de onderstroom. Mijn Teamkompas maakt beide lagen zichtbaar en bespreekbaar.
            </p>
            <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: 12, flexWrap: "wrap", alignItems: isMobile ? "stretch" : "center" }}>
              <button type="button" onClick={openModal} style={ctaStyle}>Plan een vrijblijvende kennismaking</button>
              <a href="/teamscan" style={ghostStyle}>Bekijk de teamscan voor teams</a>
            </div>
          </div>
          <div style={{ minHeight: isMobile ? 260 : "68vh", position: "relative" }}>
            <img src="/teamkompas-vier-domeinen.jpg" alt="Team onderzoekt samen wat er onder de oppervlakte van de samenwerking speelt" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: 0.85 }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(13,27,42,0.94), rgba(13,27,42,0.08))" }} />
          </div>
        </section>

        {/* 2. Twee lagen */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.wit }}>
          <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 56, alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Twee lagen</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Elke samenwerking heeft een bovenstroom en een onderstroom.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub, marginBottom: 18 }}>
                De bovenstroom is alles wat zichtbaar, bespreekbaar en meetbaar is: doelstellingen, processen, rollen, planningen, werkafspraken en overlegstructuren. Daar gaat dagelijks veel aandacht naartoe, en terecht. Zonder duidelijke afspraken ontstaat chaos.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub, marginBottom: 18 }}>
                Maar duidelijke afspraken alleen zorgen nog niet voor goede samenwerking. Onder de oppervlakte spelen vertrouwen, onzekerheid, motivatie, emoties, eerdere ervaringen en onderlinge verhoudingen. Die factoren bepalen vaak sterker hoe mensen samenwerken dan wat er op papier staat.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                Net als bij een ijsberg bevindt het grootste gedeelte zich onder water. Je ziet het niet direct, maar het bepaalt wel de koers.
              </p>
            </div>
            <div style={{ display: "grid", gap: 18 }}>
              <div style={{ background: PUB.licht, borderRadius: 22, padding: isMobile ? 22 : 30, border: `1px solid ${PUB.lijn}`, borderTop: `4px solid ${PUB.groen}` }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: PUB.donker, marginBottom: 14 }}>In de bovenstroom: zichtbaar en meetbaar</div>
                {bovenstroomItems.map((item) => (
                  <div key={item} style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 10 }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: PUB.groen, flexShrink: 0, marginTop: 7 }} />
                    <div style={{ fontSize: 14, lineHeight: 1.6, color: PUB.donker }}>{item}</div>
                  </div>
                ))}
              </div>
              <div style={{ background: PUB.licht, borderRadius: 22, padding: isMobile ? 22 : 30, border: `1px solid ${PUB.lijn}`, borderTop: "4px solid #6B4E9E" }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: PUB.donker, marginBottom: 14 }}>In de onderstroom: minder zichtbaar, wel bepalend</div>
                {onderstroomItems.map((item) => (
                  <div key={item} style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 10 }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#6B4E9E", flexShrink: 0, marginTop: 7 }} />
                    <div style={{ fontSize: 14, lineHeight: 1.6, color: PUB.donker }}>{item}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Infographic */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.licht }}>
          <div style={{ maxWidth: 1040, margin: "0 auto", textAlign: "center" }}>
            <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Het ijsbergmodel</div>
            <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 28px" }}>
              Wat zichtbaar is, is zelden het hele verhaal.
            </h2>
            <img
              src="/bovenstroom-onderstroom-ijsberg.jpg"
              alt="Infographic van het ijsbergmodel: de bovenstroom met strategie, structuur, processen en afspraken boven water, en de onderstroom met vertrouwen, psychologische veiligheid, emoties, motivatie en groepsdynamiek onder water"
              onClick={() => setLightboxOpen(true)}
              style={{ width: "100%", height: "auto", borderRadius: 22, border: `1px solid ${PUB.lijn}`, boxShadow: "none", display: "block", cursor: "zoom-in" }}
            />
            <div style={{ fontSize: 13, color: PUB.sub, marginTop: 10 }}>
              {isMobile ? "Tik op de afbeelding om te vergroten" : "Klik op de afbeelding om te vergroten"}
            </div>
            <p style={{ fontSize: isMobile ? 16 : 18, lineHeight: 1.7, color: PUB.donker, fontWeight: 700, maxWidth: 720, margin: "28px auto 0" }}>
              Teams veranderen niet door betere afspraken alleen, maar door aandacht voor wat onder de oppervlakte speelt.
            </p>
          </div>
        </section>

        {/* 4. Signalen */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.wit }}>
          <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : ".9fr 1.1fr", gap: 48, alignItems: "start" }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Signalen</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Zo merk je dat er iets in de onderstroom speelt.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub, marginBottom: 16 }}>
                Mensen nemen dagelijks duizenden beslissingen, en maar een klein deel daarvan gebeurt bewust. Een team kan tijdens een overleg volledig instemmen met een besluit, terwijl meerdere collega's zich zorgen maken. Niemand zegt iets. Na afloop ontstaan de gesprekken bij de koffieautomaat.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                De signalen hieronder zijn zelden het echte probleem. Het zijn aanwijzingen van iets dat dieper ligt.
              </p>
            </div>
            <div style={{ display: "grid", gap: 14 }}>
              {signalen.map((s, i) => (
                <div key={i} style={{ background: PUB.licht, border: `1px solid ${PUB.lijn}`, borderRadius: 16, padding: 20 }}>
                  <div style={{ fontSize: 13, fontWeight: 900, color: PUB.teal, marginBottom: 6 }}>Signaal {i + 1}</div>
                  <div style={{ fontSize: 15, lineHeight: 1.7, color: PUB.donker }}>{s}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Waarom vooral de bovenstroom aandacht krijgt */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.licht }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <div style={{ maxWidth: 820, marginBottom: 36 }}>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Waarom de bovenstroom altijd wint</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Organisaties pakken het liefst aan wat zichtbaar is.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                Als samenwerking stroef loopt, is de reflex bijna altijd een oplossing in de bovenstroom: een nieuw proces, een extra overleg, een aangescherpt plan. Begrijpelijk, want dat is concreet. Maar wie alleen daar blijft, ziet dezelfde patronen steeds terugkomen.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)", gap: 18 }}>
              {waaromBovenstroom.map(({ titel, tekst }) => (
                <div key={titel} style={{ background: PUB.wit, border: `1px solid ${PUB.lijn}`, borderRadius: 18, padding: 26, boxShadow: "none" }}>
                  <h3 style={{ fontSize: 17, margin: "0 0 10px", color: PUB.donker, fontWeight: 700 }}>{titel}</h3>
                  <p style={{ fontSize: 15, lineHeight: 1.75, color: PUB.sub, margin: 0 }}>{tekst}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Aanpak */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.wit }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <div style={{ maxWidth: 820, marginBottom: 36 }}>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Hoe wij hiermee werken</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Eerst begrijpen wat er speelt, dan pas nieuwe afspraken.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                Tijdens teamdagen, begeleiding en teamontwikkeling maken we de onderstroom op een veilige manier bespreekbaar. Niet door mensen te confronteren, maar door nieuwsgierig te onderzoeken wat er speelt. Zo ontstaat inzicht in patronen die vaak al jaren aanwezig zijn.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(4, 1fr)", gap: 16 }}>
              {aanpak.map(([nr, titel, tekst]) => (
                <div key={nr} style={{ background: PUB.licht, border: `1px solid ${PUB.lijn}`, borderRadius: 18, padding: 24 }}>
                  <div style={{ width: 38, height: 38, borderRadius: "50%", background: PUB.teal, color: PUB.wit, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 16, marginBottom: 16 }}>{nr}</div>
                  <h3 style={{ fontSize: 17, margin: "0 0 8px", color: PUB.donker, fontWeight: 700 }}>{titel}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.7, color: PUB.sub, margin: 0 }}>{tekst}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Kennisfundament */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.licht }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <div style={{ maxWidth: 820, marginBottom: 36 }}>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Vijf lagen, één fundament</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Brein, veiligheid en onderstroom horen bij elkaar.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                Ons brein verklaart waarom mensen reageren zoals ze reageren. Sociale veiligheid is de ondergrens: respectvol met elkaar omgaan. Psychologische veiligheid is de bovengrens: durven uitspreken. De onderstroom is de laag waarin dit alles zichtbaar wordt. En via kleine experimenten zet een team die inzichten om in concreet gedrag. Samen vormen ze het fundament van hoe wij naar teams kijken.
              </p>
              <a href="/kennis/kenniskaart-teamontwikkeling" style={{ color: PUB.teal, fontWeight: 700, fontSize: 15, textDecoration: "none", display: "inline-block", marginTop: 14 }}>Bekijk de kenniskaart voor teamontwikkeling →</a>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
              {fundament.map(({ titel, tekst, link, label }) => (
                <div key={titel} style={{ background: PUB.wit, border: `1px solid ${PUB.lijn}`, borderRadius: 18, padding: 24, boxShadow: "none" }}>
                  <h3 style={{ fontSize: 17, margin: "0 0 10px", color: PUB.donker, fontWeight: 700 }}>{titel}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.7, color: PUB.sub, margin: "0 0 14px" }}>{tekst}</p>
                  {link ? (
                    <a href={link} style={{ color: PUB.teal, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>{label}</a>
                  ) : (
                    <span style={{ color: PUB.sub, fontWeight: 700, fontSize: 14 }}>{label}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. FAQ */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.wit }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Veelgestelde vragen</div>
            <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 32px" }}>
              Veelgestelde vragen over boven- en onderstroom
            </h2>
            <div style={{ display: "grid", gap: 10 }}>
              {faqs.map(([vraag, antwoord], i) => (
                <div key={i} style={{ border: `1px solid ${PUB.lijn}`, borderRadius: 16, overflow: "hidden" }}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    style={{ width: "100%", background: openFaq === i ? PUB.licht : PUB.wit, border: "none", padding: "18px 22px", textAlign: "left", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, cursor: "pointer", fontFamily: "inherit" }}
                  >
                    <span style={{ fontSize: 16, fontWeight: 700, color: PUB.donker, lineHeight: 1.4 }}>{vraag}</span>
                    <span style={{ fontSize: 20, color: PUB.teal, fontWeight: 700, flexShrink: 0, transform: openFaq === i ? "rotate(45deg)" : "none", transition: "transform 0.2s" }}>+</span>
                  </button>
                  {openFaq === i && (
                    <div style={{ padding: "6px 22px 20px", background: PUB.licht }}>
                      <p style={{ fontSize: 15, lineHeight: 1.8, color: PUB.sub, margin: 0 }}>{antwoord}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Reflectiekaart leadblok */}
        <section style={{ padding: isMobile ? "52px 22px" : "80px 60px", background: PUB.licht }}>
          <div style={{ maxWidth: 1040, margin: "0 auto" }}>
            <Fade>
              <ReflectiekaartFormulier bronPagina="Boven- en onderstroom" variant="block" />
            </Fade>
          </div>
        </section>

        {/* CTA */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.donker, color: PUB.wit, textAlign: "center" }}>
          <div style={{ maxWidth: 780, margin: "0 auto" }}>
            <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: "0.005em", color: PUB.tealOpDonker, marginBottom: 12 }}>
              De onderstroom bespreekbaar maken
            </div>
            <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px", color: PUB.wit }}>
              Benieuwd wat er in jouw team onder de oppervlakte speelt?
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: "rgba(255,255,255,0.68)", marginBottom: 28 }}>
              Begin met een teamscan of plan een verkennend gesprek. Dan kijken we samen naar beide lagen: wat er gebeurt, en waarom het gebeurt.
            </p>
            <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: 12, justifyContent: "center", flexWrap: "wrap", alignItems: "center" }}>
              <button type="button" onClick={openModal} style={ctaStyle}>Plan een vrijblijvende kennismaking</button>
              <a href="/teamscan" style={ghostStyle}>Bekijk de teamscan voor teams</a>
              <a href="/onze-aanpak" style={{ color: "rgba(255,255,255,0.76)", fontWeight: 700, fontSize: 14, textDecoration: "none" }}>Meer over onze aanpak →</a>
            </div>
          </div>
        </section>
      </div>

      {lightboxOpen && (
        <div
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-label="Vergrote weergave van het ijsbergmodel"
          style={{ position: "fixed", inset: 0, zIndex: 10000, background: "rgba(13,27,42,0.97)", overflow: "auto", WebkitOverflowScrolling: "touch", cursor: "zoom-out" }}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Sluiten"
            style={{ position: "fixed", top: 16, right: 16, zIndex: 10001, width: 44, height: 44, borderRadius: "50%", border: "none", background: "rgba(255,255,255,0.14)", color: PUB.wit, fontSize: 24, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            ×
          </button>
          <img
            src="/bovenstroom-onderstroom-ijsberg.jpg"
            alt="Infographic van het ijsbergmodel, vergroot weergegeven"
            style={{ width: isMobile ? "280%" : "94%", maxWidth: isMobile ? "none" : 1500, height: "auto", display: "block", margin: isMobile ? "70px 0 30px" : "70px auto 40px" }}
          />
          {isMobile && (
            <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 13, textAlign: "center", padding: "0 22px 34px" }}>
              Scroll opzij en omlaag om alles te bekijken. Tik op het kruisje om te sluiten.
            </div>
          )}
        </div>
      )}

      <StickyLeadCta onClick={openModal} isMobile={isMobile} />
      <ContactModal isOpen={modalOpen} onClose={closeModal} bron="Boven- en onderstroom pagina" interesse="Teamontwikkeling" />
    </>
  );
}

function BreinEnSamenwerkingPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const isMobile = useIsMobile();
  const openModal = () => setModalOpen(true);
  // De knop in de menubalk opent dit venster in plaats van weg te navigeren
  // naar /verkennen. Zie src/lib/kennismaking.js.
  useKennismaking(openModal);
  const closeModal = () => setModalOpen(false);

  const ctaStyle = {
    background: PUB.oranje,
    color: PUB.donker,
    padding: "14px 22px",
    borderRadius: 8,
    fontWeight: 700,
    fontSize: 14,
    cursor: "pointer",
    textDecoration: "none",
    display: "inline-block",
    boxShadow: "0 12px 28px rgba(232,130,26,0.28)",
    border: "none",
  };

  const ghostStyle = {
    background: "rgba(255,255,255,0.08)",
    color: PUB.wit,
    padding: "14px 22px",
    borderRadius: 8,
    fontWeight: 700,
    fontSize: 14,
    cursor: "pointer",
    textDecoration: "none",
    display: "inline-block",
    border: "1px solid rgba(255,255,255,0.22)",
  };

  const breinBlokken = [
    {
      titel: "Het snelle brein",
      tekst: "Werkt razendsnel en grotendeels onbewust. Het scant elke situatie voortdurend op veiligheid: ben ik veilig, hoor ik erbij, kan ik deze persoon vertrouwen, loop ik risico? Pas als het antwoord geruststellend is, komt er ruimte voor de rest.",
    },
    {
      titel: "Het denkende brein",
      tekst: "Hier ontstaan creativiteit, samenwerking, nieuwsgierigheid, reflectie en goede besluiten. Maar dit deel krijgt pas de regie wanneer het snelle brein voldoende veiligheid ervaart. Voelt een situatie onveilig, dan neemt het snelle brein het over.",
    },
    {
      titel: "Waarom mensen verschillend reageren",
      tekst: "Ons brein vergelijkt elke situatie met eerdere ervaringen. Waar de één een open vraag hoort, hoort de ander kritiek. Waar de één verandering ziet, ervaart de ander verlies. Dezelfde vergadering, twee totaal verschillende ervaringen.",
    },
    {
      titel: "Gedrag is zelden onwil",
      tekst: "Sociale pijn, zoals genegeerd worden of kritiek krijgen, activeert grotendeels dezelfde systemen in het brein als fysieke pijn. Defensief gedrag, stilte of felheid is daarom vaak een automatische beschermingsreactie, geen karakterfout.",
    },
  ];

  const scarf = [
    { letter: "S", naam: "Status", vraag: "Voel ik mij gewaardeerd?", kleur: PUB.groen },
    { letter: "C", naam: "Zekerheid", vraag: "Weet ik waar ik aan toe ben?", kleur: PUB.blauw },
    { letter: "A", naam: "Autonomie", vraag: "Heb ik invloed op mijn werk?", kleur: PUB.oranje },
    { letter: "R", naam: "Verbondenheid", vraag: "Hoor ik erbij?", kleur: PUB.paars },
    { letter: "F", naam: "Rechtvaardigheid", vraag: "Word ik eerlijk behandeld?", kleur: PUB.teal },
  ];

  const fundament = [
    {
      titel: "Brein en samenwerking",
      tekst: "Waarom ons brein reageert zoals het reageert, en waarom veiligheid daarin de sleutel is.",
      link: null,
      label: "Je bent op deze pagina",
    },
    {
      titel: "Psychologische veiligheid",
      tekst: "Wat mensen nodig hebben om zich uit te spreken, fouten te delen en eerlijk te zijn.",
      link: "/psychologische-veiligheid",
      label: "Lees verder →",
    },
    {
      titel: "Sociale veiligheid",
      tekst: "Welke normen en omgangsvormen nodig zijn als basis waarop veiligheid kan groeien.",
      link: "/sociale-veiligheid",
      label: "Lees verder →",
    },
    {
      titel: "Boven- en onderstroom",
      tekst: "Wat er gebeurt wanneer gevoelens en behoeften wel of niet besproken worden.",
      link: "/boven-en-onderstroom",
      label: "Lees verder →",
    },
    {
      titel: "Kleine experimenten",
      tekst: "Hoe teams inzichten omzetten in concreet gedrag: stap voor stap leren als team.",
      link: "/kleine-experimenten",
      label: "Lees verder →",
    },
  ];

  const faqs = [
    ["Wat is neuromanagement?", "Neuromanagement past inzichten uit de neurowetenschap en gedragswetenschap toe op leidinggeven en samenwerken. Het helpt begrijpen waarom mensen reageren zoals ze reageren: ons brein beoordeelt elke sociale situatie eerst op veiligheid, en pas daarna komt er ruimte voor luisteren, nadenken en samenwerken."],
    ["Is dit wetenschappelijk onderbouwd?", "De kern is goed onderbouwd: sociale pijn en fysieke pijn delen deels dezelfde hersensystemen, en onder dreiging schakelt het brein over op snelle, beschermende reacties. Het SCARF-model van neurowetenschapper David Rock vat vijf sociale behoeften samen die hierin steeds terugkomen. Wij gebruiken deze modellen als praktisch hulpmiddel om gedrag te begrijpen, niet als exacte kaart van het brein."],
    ["Waarom reageren collega's zo verschillend op dezelfde situatie?", "Ons brein vergelijkt elke situatie met eerdere ervaringen. Wie ooit werd afgerekend op een fout, hoort in een kritische vraag iets anders dan wie altijd ruimte kreeg om te leren. Dezelfde opmerking kan daardoor bij de één nieuwsgierigheid oproepen en bij de ander een verdedigingsreactie."],
    ["Wat heeft dit met psychologische veiligheid te maken?", "Alles. Psychologische veiligheid is de toestand waarin het snelle brein tot rust komt en het denkende brein ruimte krijgt. Pas dan stellen mensen vragen, delen ze fouten en geven ze eerlijke feedback. Zonder die veiligheid blijft het brein in de beschermstand staan, hoe goed de afspraken op papier ook zijn."],
    ["Kun je hier als team iets aan veranderen?", "Ja. Het brein verandert niet, maar de omstandigheden wel. Teams kunnen leren herkennen wanneer het snelle brein de regie neemt, bij zichzelf en bij elkaar, en kunnen afspraken maken die de vijf sociale behoeften beschermen: duidelijkheid geven, invloed laten, eerlijk verdelen, waarderen en verbinden."],
    ["Gebruiken jullie dit in teamdagen en begeleiding?", "Ja. We gebruiken deze inzichten om gedrag te duiden zonder te oordelen: niet 'waarom doet iemand zo moeilijk?', maar 'wat maakt dat iemand zich zo voelt?'. In verdiepende scans werken we onder meer met het SCARF-model om de beleving van verandering concreet te maken."],
  ];

  return (
    <>
      <Helmet>
        <title>Waarom ons brein samenwerken soms moeilijk maakt | Mijn Teamkompas</title>
        <meta
          name="description"
          content="Wat gebeurt er in ons brein tijdens samenwerking? Over neuromanagement, het SCARF-model en waarom veiligheid de basis is van elk goed functionerend team."
        />
        <link rel="canonical" href="https://www.mijnteamkompas.nl/brein-en-samenwerking" />
        <meta property="og:title" content="Waarom ons brein samenwerken soms moeilijk maakt | Mijn Teamkompas" />
        <meta property="og:description" content="Ons brein beoordeelt elke situatie eerst op veiligheid, en pas daarna luisteren we. Over neuromanagement, sociale pijn en de vijf behoeften van het SCARF-model." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.mijnteamkompas.nl/brein-en-samenwerking" />
        <meta property="og:image" content="https://www.mijnteamkompas.nl/brein-en-samenwerking.jpg" />
        <script type="application/ld+json">{`
          {
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Service",
                "name": "Neuromanagement en samenwerking in teams",
                "description": "Mijn Teamkompas gebruikt inzichten uit neuromanagement en gedragswetenschap om teams te helpen begrijpen waar gedrag vandaan komt, met teamscan, teamdagen en begeleiding.",
                "provider": {
                  "@type": "LocalBusiness",
                  "name": "Mijn Teamkompas",
                  "url": "https://www.mijnteamkompas.nl",
                  "email": "info@mijnteamkompas.nl",
                  "areaServed": "NL"
                },
                "serviceType": "Teamcoaching, teamscan, neuromanagement",
                "url": "https://www.mijnteamkompas.nl/brein-en-samenwerking"
              },
              {
                "@type": "FAQPage",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "Wat is neuromanagement?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Neuromanagement past inzichten uit de neurowetenschap en gedragswetenschap toe op leidinggeven en samenwerken. Ons brein beoordeelt elke sociale situatie eerst op veiligheid; pas daarna komt er ruimte voor luisteren, nadenken en samenwerken."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Wat is het SCARF-model?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Het SCARF-model van neurowetenschapper David Rock beschrijft vijf sociale behoeften die ons brein voortdurend beoordeelt: status, zekerheid, autonomie, verbondenheid en rechtvaardigheid. Wordt een van deze behoeften bedreigd, dan ontstaat sneller spanning of defensief gedrag."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Wat heeft het brein met psychologische veiligheid te maken?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Psychologische veiligheid is de toestand waarin het snelle, beschermende deel van het brein tot rust komt en het denkende brein ruimte krijgt. Pas dan stellen mensen vragen, delen ze fouten en geven ze eerlijke feedback."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Waarom reageren collega's zo verschillend op dezelfde situatie?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Ons brein vergelijkt elke situatie met eerdere ervaringen. Dezelfde opmerking kan daardoor bij de één nieuwsgierigheid oproepen en bij de ander een verdedigingsreactie."
                    }
                  }
                ]
              },
              {
                "@type": "BreadcrumbList",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://www.mijnteamkompas.nl/"
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "Waarom ons brein samenwerken soms moeilijk maakt",
                    "item": "https://www.mijnteamkompas.nl/brein-en-samenwerking"
                  }
                ]
              }
            ]
          }
        `}</script>
      </Helmet>

      <div style={{ fontFamily: "'Roboto', sans-serif", color: PUB.donker, background: PUB.wit }}>

        {/* 1. Hero */}
        <section style={{ background: PUB.donker, minHeight: isMobile ? "auto" : "68vh", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.1fr .9fr", alignItems: "center", overflow: "hidden", paddingTop: 64 }}>
          <div style={{ padding: isMobile ? "54px 22px 34px" : "72px 58px 72px 72px", position: "relative", zIndex: 2 }}>
            <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: "0.005em", color: PUB.tealOpDonker, marginBottom: 14 }}>
              Brein en samenwerking
            </div>
            <h1 style={{ fontSize: isMobile ? 34 : 52, fontWeight: 800, lineHeight: 1.05, color: PUB.wit, margin: "0 0 20px", letterSpacing: "-0.03em" }}>
              Waarom ons brein samenwerken soms moeilijk maakt.
            </h1>
            <p style={{ fontSize: isMobile ? 16 : 18, lineHeight: 1.75, color: "rgba(255,255,255,0.76)", maxWidth: 680, marginBottom: 14 }}>
              Je stelt een vraag in het overleg en het blijft stil. Een collega reageert onverwacht fel op een opmerking die zo niet bedoeld was. Een logische verandering stuit toch op weerstand. Vaak denken we dan dat het om communicatie gaat.
            </p>
            <p style={{ fontSize: isMobile ? 16 : 18, lineHeight: 1.75, color: "rgba(255,255,255,0.76)", maxWidth: 680, marginBottom: 26 }}>
              Maar communicatie begint niet bij woorden. Ons brein bepaalt binnen een fractie van een seconde of een situatie veilig voelt. Pas daarna luisteren we, denken we na en reageren we. Dat verklaart waarom samenwerken soms ingewikkelder is dan het lijkt.
            </p>
            <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: 12, flexWrap: "wrap", alignItems: isMobile ? "stretch" : "center" }}>
              <button type="button" onClick={openModal} style={ctaStyle}>Plan een vrijblijvende kennismaking</button>
              <a href="/teamscan" style={ghostStyle}>Bekijk de teamscan voor teams</a>
            </div>
          </div>
          <div style={{ minHeight: isMobile ? 260 : "68vh", position: "relative" }}>
            <img src="/brein-en-samenwerking.jpg" alt="Team in gesprek over hoe het brein samenwerking beinvloedt" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: 0.85 }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(13,27,42,0.94), rgba(13,27,42,0.08))" }} />
          </div>
        </section>

        {/* 2. Gebouwd om te overleven */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.wit }}>
          <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 56, alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Hoe ons brein werkt</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Ons brein is niet gebouwd om samen te werken. Het is gebouwd om te overleven.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub, marginBottom: 18 }}>
                Duizenden jaren geleden betekende buitengesloten worden vaak letterlijk levensgevaar. Daarom reageert ons brein vandaag nog steeds sterk op sociale situaties. Kritiek krijgen, genegeerd worden, geen invloed ervaren of onzeker zijn over je positie: het activeert grotendeels dezelfde systemen als fysieke pijn.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                Dat gebeurt automatisch. Niet omdat iemand zwak is, maar omdat ons brein zo werkt. Wie dat begrijpt, kijkt anders naar een stil overleg, een felle reactie of hardnekkige weerstand tegen verandering. Dit vakgebied wordt ook wel neuromanagement genoemd.
              </p>
            </div>
            <div style={{ background: PUB.licht, borderRadius: 22, padding: isMobile ? 24 : 36, border: `1px solid ${PUB.lijn}` }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: PUB.donker, marginBottom: 20 }}>Het snelle brein scant voortdurend:</div>
              {[
                "Ben ik hier veilig?",
                "Hoor ik erbij?",
                "Kan ik deze mensen vertrouwen?",
                "Loop ik risico als ik iets zeg?",
                "Word ik gewaardeerd om wat ik doe?",
                "Moet ik mezelf beschermen?",
              ].map((item) => (
                <div key={item} style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 14 }}>
                  <div style={{ width: 20, height: 20, borderRadius: "50%", background: PUB.teal, color: PUB.wit, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 900, flexShrink: 0, marginTop: 1 }}>?</div>
                  <div style={{ fontSize: 14, lineHeight: 1.65, color: PUB.donker }}>{item}</div>
                </div>
              ))}
              <div style={{ fontSize: 13, lineHeight: 1.6, color: PUB.sub, marginTop: 6 }}>
                Dit gebeurt grotendeels onbewust, nog vóór er één woord is gezegd.
              </div>
            </div>
          </div>
        </section>

        {/* 3. Twee systemen */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.licht }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <div style={{ maxWidth: 820, marginBottom: 36 }}>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Twee systemen</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Eerst veiligheid, dan pas denken.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                Het brein is complexer dan twee onderdelen, maar het onderscheid tussen een snel, beschermend systeem en een langzamer, denkend systeem helpt om teamgedrag te begrijpen. Wat wij dagelijks in teams zien, is dit samenspel in de praktijk.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)", gap: 18 }}>
              {breinBlokken.map(({ titel, tekst }) => (
                <div key={titel} style={{ background: PUB.wit, border: `1px solid ${PUB.lijn}`, borderRadius: 18, padding: 26, boxShadow: "none" }}>
                  <h3 style={{ fontSize: 17, margin: "0 0 10px", color: PUB.donker, fontWeight: 700 }}>{titel}</h3>
                  <p style={{ fontSize: 15, lineHeight: 1.75, color: PUB.sub, margin: 0 }}>{tekst}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. SCARF */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.wit }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <div style={{ maxWidth: 820, marginBottom: 36 }}>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Het SCARF-model</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                De vijf sociale behoeften van ons brein.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                Neurowetenschapper David Rock beschreef vijf sociale behoeften die ons brein voortdurend beoordeelt. Wordt aan deze behoeften voldaan, dan ervaren mensen veiligheid. Wordt er één bedreigd, dan ontstaat sneller spanning of defensief gedrag. Wij gebruiken dit model in onze begeleiding om gedrag te begrijpen zonder direct te oordelen.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(5, 1fr)", gap: 16 }}>
              {scarf.map(({ letter, naam, vraag, kleur }) => (
                <div key={naam} style={{ background: PUB.licht, border: `1px solid ${PUB.lijn}`, borderRadius: 18, padding: 22, borderTop: `4px solid ${kleur}` }}>
                  <div style={{ width: 38, height: 38, borderRadius: "50%", background: kleur, color: PUB.wit, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 16, marginBottom: 14 }}>{letter}</div>
                  <h3 style={{ fontSize: 16, margin: "0 0 6px", color: PUB.donker, fontWeight: 700 }}>{naam}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.6, color: PUB.sub, margin: 0 }}>{vraag}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Wat betekent dit voor teams */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.licht }}>
          <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 56, alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Wat betekent dit voor teams?</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Van oordelen naar begrijpen.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub, marginBottom: 18 }}>
                Wanneer je begrijpt hoe het brein werkt, kijk je anders naar gedrag. Je vraagt minder snel "waarom doet iemand zo moeilijk?" en vaker "wat maakt dat iemand zich zo voelt?". Dat kleine verschil verandert vaak het hele gesprek.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub, marginBottom: 18 }}>
                Voelen mensen zich veilig, dan stellen ze vragen, geven ze feedback, delen ze fouten en leren ze sneller. Ontbreekt die veiligheid, dan zeggen mensen minder, houden ze ideeën voor zichzelf, gaan ze harder controleren of trekken ze zich terug. Aan de buitenkant lijkt alles rustig, terwijl onder de oppervlakte irritaties en aannames groeien.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                Daarom combineren wij inzichten uit de gedragswetenschap en het neuromanagement met onze aanpak rond veiligheid en de onderstroom. Niet als losse theorieën, maar als één samenhangend fundament. Want pas wanneer je begrijpt waar gedrag vandaan komt, kun je het samen veranderen.
              </p>
            </div>
            <div style={{ background: PUB.donker, borderRadius: 22, padding: isMobile ? 24 : 36 }}>
              <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: "0.005em", color: PUB.tealOpDonker, marginBottom: 16 }}>Herkenbaar in de praktijk</div>
              {[
                ["Het blijft stil na een open vraag", "Het snelle brein weegt af: is antwoorden hier riskant? Stilte is vaak bescherming, geen desinteresse."],
                ["Een felle reactie op een neutrale opmerking", "Een bedreigde sociale behoefte (status, zekerheid, rechtvaardigheid) kan een reactie triggeren die groter is dan de aanleiding."],
                ["Weerstand tegen een logische verandering", "Verandering raakt zekerheid en autonomie. Het brein ervaart eerst het verlies, pas later de logica."],
                ["Na het overleg barst het gesprek los", "Bij de koffieautomaat voelt het brein zich veilig genoeg om te zeggen wat in de vergadering te riskant voelde."],
              ].map(([kop, tekst]) => (
                <div key={kop} style={{ marginBottom: 18 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: PUB.wit, marginBottom: 4 }}>{kop}</div>
                  <div style={{ fontSize: 13, lineHeight: 1.65, color: "rgba(255,255,255,0.65)" }}>{tekst}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Kennisfundament */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.wit }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <div style={{ maxWidth: 820, marginBottom: 36 }}>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Vijf lagen, één fundament</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Zo hangt alles samen.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                Het brein verklaart waarom mensen reageren zoals ze reageren. Psychologische veiligheid beschrijft wat mensen nodig hebben om zich uit te spreken. Sociale veiligheid legt de normen die daarvoor nodig zijn. De boven- en onderstroom laat zien wat er gebeurt als gevoelens en behoeften wel of niet besproken worden. En via kleine experimenten zet een team die inzichten om in concreet gedrag.
              </p>
              <a href="/kennis/kenniskaart-teamontwikkeling" style={{ color: PUB.teal, fontWeight: 700, fontSize: 15, textDecoration: "none", display: "inline-block", marginTop: 14 }}>Bekijk de kenniskaart voor teamontwikkeling →</a>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
              {fundament.map(({ titel, tekst, link, label }) => (
                <div key={titel} style={{ background: PUB.licht, border: `1px solid ${PUB.lijn}`, borderRadius: 18, padding: 24 }}>
                  <h3 style={{ fontSize: 16, margin: "0 0 10px", color: PUB.donker, fontWeight: 700 }}>{titel}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.7, color: PUB.sub, margin: "0 0 14px" }}>{tekst}</p>
                  {link ? (
                    <a href={link} style={{ color: PUB.teal, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>{label}</a>
                  ) : (
                    <span style={{ color: PUB.sub, fontWeight: 700, fontSize: 14 }}>{label}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. FAQ */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.licht }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Veelgestelde vragen</div>
            <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 32px" }}>
              Veelgestelde vragen over brein en samenwerking
            </h2>
            <div style={{ display: "grid", gap: 10 }}>
              {faqs.map(([vraag, antwoord], i) => (
                <div key={i} style={{ border: `1px solid ${PUB.lijn}`, borderRadius: 16, overflow: "hidden" }}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    style={{ width: "100%", background: openFaq === i ? PUB.wit : PUB.licht, border: "none", padding: "18px 22px", textAlign: "left", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, cursor: "pointer", fontFamily: "inherit" }}
                  >
                    <span style={{ fontSize: 16, fontWeight: 700, color: PUB.donker, lineHeight: 1.4 }}>{vraag}</span>
                    <span style={{ fontSize: 20, color: PUB.teal, fontWeight: 700, flexShrink: 0, transform: openFaq === i ? "rotate(45deg)" : "none", transition: "transform 0.2s" }}>+</span>
                  </button>
                  {openFaq === i && (
                    <div style={{ padding: "6px 22px 20px", background: PUB.wit }}>
                      <p style={{ fontSize: 15, lineHeight: 1.8, color: PUB.sub, margin: 0 }}>{antwoord}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Reflectiekaart leadblok */}
        <section style={{ padding: isMobile ? "52px 22px" : "80px 60px", background: PUB.wit }}>
          <div style={{ maxWidth: 1040, margin: "0 auto" }}>
            <Fade>
              <ReflectiekaartFormulier bronPagina="Brein en samenwerking" variant="block" />
            </Fade>
          </div>
        </section>

        {/* CTA */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.donker, color: PUB.wit, textAlign: "center" }}>
          <div style={{ maxWidth: 780, margin: "0 auto" }}>
            <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: "0.005em", color: PUB.tealOpDonker, marginBottom: 12 }}>
              Gedrag begrijpen in jouw team
            </div>
            <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px", color: PUB.wit }}>
              Benieuwd wat er in jouw team onder het gedrag zit?
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: "rgba(255,255,255,0.68)", marginBottom: 28 }}>
              Begin met een teamscan of plan een verkennend gesprek. Dan kijken we samen wat het gedrag in jouw team vertelt, en wat het nodig heeft.
            </p>
            <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: 12, justifyContent: "center", flexWrap: "wrap", alignItems: "center" }}>
              <button type="button" onClick={openModal} style={ctaStyle}>Plan een vrijblijvende kennismaking</button>
              <a href="/teamscan" style={ghostStyle}>Bekijk de teamscan voor teams</a>
              <a href="/psychologische-veiligheid" style={{ color: "rgba(255,255,255,0.76)", fontWeight: 700, fontSize: 14, textDecoration: "none" }}>Meer over psychologische veiligheid →</a>
            </div>
          </div>
        </section>
      </div>

      <StickyLeadCta onClick={openModal} isMobile={isMobile} />
      <ContactModal isOpen={modalOpen} onClose={closeModal} bron="Neuromanagement pagina" interesse="Teamontwikkeling" />
    </>
  );
}

function KleineExperimentenPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const isMobile = useIsMobile();
  const openModal = () => setModalOpen(true);
  // De knop in de menubalk opent dit venster in plaats van weg te navigeren
  // naar /verkennen. Zie src/lib/kennismaking.js.
  useKennismaking(openModal);
  const closeModal = () => setModalOpen(false);

  const ctaStyle = {
    background: PUB.oranje,
    color: PUB.donker,
    padding: "14px 22px",
    borderRadius: 8,
    fontWeight: 700,
    fontSize: 14,
    cursor: "pointer",
    textDecoration: "none",
    display: "inline-block",
    boxShadow: "0 12px 28px rgba(232,130,26,0.28)",
    border: "none",
  };

  const ghostStyle = {
    background: "rgba(255,255,255,0.08)",
    color: PUB.wit,
    padding: "14px 22px",
    borderRadius: 8,
    fontWeight: 700,
    fontSize: 14,
    cursor: "pointer",
    textDecoration: "none",
    display: "inline-block",
    border: "1px solid rgba(255,255,255,0.22)",
  };

  const voorbeelden = [
    "We beginnen drie weken lang iedere vergadering met een korte check-in.",
    "We spreken elkaar deze week binnen 24 uur aan als iets ons stoort.",
    "We lopen één dag mee met een collega van wie we het werk niet goed kennen.",
    "Iedereen stelt deze week één nieuwsgierige vraag extra voordat hij een mening geeft.",
    "We sluiten iedere vergadering af met één leerpunt: wat deden we vandaag goed, wat kan beter?",
    "We evalueren na drie weken samen: wat heeft dit opgeleverd en wat proberen we hierna?",
  ];

  const voorwaarden = [
    {
      titel: "Psychologische veiligheid is het fundament",
      tekst: "Experimenteren betekent proberen, en proberen betekent dat iets mag mislukken. Wie bang is om afgerekend te worden, neemt geen risico en voert geen experiment uit. Zonder veiligheid geen leren.",
      link: "/psychologische-veiligheid",
      label: "Lees over psychologische veiligheid →",
    },
    {
      titel: "Sociale veiligheid maakt leren mogelijk",
      tekst: "Leren vraagt meer dan durven zeggen wat je vindt. Het vraagt ook het vertrouwen dat collega's je intenties niet in twijfel trekken. In veilige teams klinkt eerder: ik zat ernaast, kun jij mij helpen?",
      link: "/sociale-veiligheid",
      label: "Lees over sociale veiligheid →",
    },
    {
      titel: "De onderstroom bepaalt het succes",
      tekst: "Veel teams experimenteren alleen in de bovenstroom: nieuwe afspraken, nieuwe formats. Maar als onder water niets verandert, verdwijnen die afspraken vanzelf. Krachtige experimenten raken ook de vraag: waarom durven we dit eigenlijk niet?",
      link: "/boven-en-onderstroom",
      label: "Lees over boven- en onderstroom →",
    },
    {
      titel: "Het brein leert door ervaren",
      tekst: "Ons brein leert niet door lezen, maar door doen. Iedere positieve ervaring bouwt vertrouwen op, en dat vertrouwen maakt de volgende stap makkelijker. Zo ontstaat gedragsverandering: niet in één keer, maar stap voor stap.",
      link: "/brein-en-samenwerking",
      label: "Lees over brein en samenwerking →",
    },
  ];

  const cyclus = [
    ["1", "Veiligheid", "Mensen durven eerlijk te zijn over wat er speelt."],
    ["2", "Inzicht", "De onderstroom wordt zichtbaar, vaak via de teamscan."],
    ["3", "Begrip", "Het team begrijpt hoe het brein reageert op verandering."],
    ["4", "Experimenteren", "Een kleine, veilige verandering wordt uitgeprobeerd."],
    ["5", "Reflecteren", "Het team kijkt samen terug: wat zagen we gebeuren?"],
    ["6", "Aanpassen", "Nieuwe inzichten worden direct toegepast in de volgende ronde."],
    ["7", "Groei", "Nieuw gedrag wordt langzaam de nieuwe gewoonte."],
  ];

  const reflectievragen = [
    "Wanneer hebben wij voor het laatst bewust iets uitgeprobeerd?",
    "Welke kleine verandering zouden wij morgen al kunnen testen?",
    "Wat houdt ons tegen om te experimenteren?",
    "Hoe reageren wij wanneer een experiment mislukt?",
    "Leren wij als team net zo veel van wat niet werkt als van wat wel werkt?",
    "Welk klein experiment zou onze samenwerking deze week al kunnen verbeteren?",
  ];

  const fundament = [
    { titel: "Brein en samenwerking", tekst: "Waarom mensen reageren zoals ze reageren.", link: "/brein-en-samenwerking", label: "Lees verder →" },
    { titel: "Psychologische veiligheid", tekst: "Wat mensen nodig hebben om zich uit te spreken.", link: "/psychologische-veiligheid", label: "Lees verder →" },
    { titel: "Sociale veiligheid", tekst: "Welke normen en omgangsvormen daarvoor nodig zijn.", link: "/sociale-veiligheid", label: "Lees verder →" },
    { titel: "Boven- en onderstroom", tekst: "Wat er speelt boven én onder de oppervlakte.", link: "/boven-en-onderstroom", label: "Lees verder →" },
    { titel: "Kleine experimenten", tekst: "Hoe teams inzichten omzetten in concreet gedrag.", link: null, label: "Je bent op deze pagina" },
  ];

  const faqs = [
    ["Wat is een teamexperiment precies?", "Een experiment is een kleine, veilige verandering waarmee je als team iets wilt leren. Geen project, geen reorganisatie en geen nieuw beleid, maar bijvoorbeeld drie weken lang elk overleg afsluiten met één leerpunt. Klein genoeg om morgen te starten, concreet genoeg om iets van te leren."],
    ["Wat is het verschil met een pilot of project?", "Een project stuurt op een vooraf bepaald resultaat en voelt al snel als een definitieve keuze. Een experiment stuurt op leren: het is tijdelijk, klein en expliciet bedoeld om te ontdekken wat werkt. Daardoor roept het minder weerstand op en meer nieuwsgierigheid."],
    ["Wat als een experiment mislukt?", "Een experiment dat niet oplevert wat je hoopte, is geen mislukking maar informatie: de afspraak was te vaag, de timing klopte niet of de behoefte lag anders. Het gaat pas mis als een team er niets van leert. Daarom hoort bij elk experiment een moment van samen terugkijken."],
    ["Wat is een growth mindset?", "Psycholoog Carol Dweck ontdekte dat mensen verschillend naar ontwikkeling kijken. Bij een fixed mindset staan eigenschappen vast: 'zo zijn wij nu eenmaal', 'dat hebben we al geprobeerd'. Bij een growth mindset zijn vaardigheden te ontwikkelen en levert elke fout informatie op. Teams met een growth mindset zien experimenteren niet als risico, maar als manier van leren."],
    ["Is dit hetzelfde als Lean of Agile werken?", "We gebruiken hetzelfde uitgangspunt als Lean en Agile: je hoeft niet alles vooraf te weten, je leert door te doen. Maar wij passen het toe op samenwerking en gedrag in plaats van op processen en producten. Geen borden en ceremonies, wel kleine stappen, reflectie en continu verbeteren."],
    ["Hoe begint een team hiermee?", "Meestal met veiligheid en inzicht: via de teamscan wordt zichtbaar wat er speelt, ook onder de oppervlakte. Daarna kiest het team zelf één klein experiment, voert het enkele weken uit en kijkt samen terug. Wij begeleiden dat ritme tijdens teamdagen en teamcoaching, totdat het team het zelf kan."],
  ];

  return (
    <>
      <Helmet>
        <title>Kleine experimenten: stap voor stap groeien als team | Mijn Teamkompas</title>
        <meta
          name="description"
          content="Grote veranderingen beginnen klein. Hoe teams leren via kleine experimenten, met inzichten uit Lean, Agile, neuromanagement en de growth mindset."
        />
        <link rel="canonical" href="https://www.mijnteamkompas.nl/kleine-experimenten" />
        <meta property="og:title" content="Kleine experimenten: stap voor stap groeien als team | Mijn Teamkompas" />
        <meta property="og:description" content="Verandertrajecten lopen zelden vast op onwil, maar op te grote stappen. Over leren als team via kleine, veilige experimenten en een growth mindset." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.mijnteamkompas.nl/kleine-experimenten" />
        <meta property="og:image" content="https://www.mijnteamkompas.nl/kleine-experimenten.jpg" />
        <script type="application/ld+json">{`
          {
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Service",
                "name": "Leren als team via kleine experimenten",
                "description": "Mijn Teamkompas helpt teams duurzaam veranderen via kleine, veilige experimenten: van inzicht via de teamscan naar nieuw gedrag, met reflectie en continue verbetering.",
                "provider": {
                  "@type": "LocalBusiness",
                  "name": "Mijn Teamkompas",
                  "url": "https://www.mijnteamkompas.nl",
                  "email": "info@mijnteamkompas.nl",
                  "areaServed": "NL"
                },
                "serviceType": "Teamcoaching, teamscan, teamontwikkeling",
                "url": "https://www.mijnteamkompas.nl/kleine-experimenten"
              },
              {
                "@type": "FAQPage",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "Wat is een teamexperiment precies?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Een experiment is een kleine, veilige verandering waarmee je als team iets wilt leren. Geen project of reorganisatie, maar bijvoorbeeld drie weken lang elk overleg afsluiten met één leerpunt."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Wat als een experiment mislukt?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Een experiment dat niet oplevert wat je hoopte, is geen mislukking maar informatie. Het gaat pas mis als een team er niets van leert. Daarom hoort bij elk experiment een moment van samen terugkijken."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Wat is een growth mindset?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Bij een growth mindset zijn vaardigheden te ontwikkelen en levert elke fout informatie op. Teams met een growth mindset zien experimenteren niet als risico, maar als manier van leren."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Is dit hetzelfde als Lean of Agile werken?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Het uitgangspunt is hetzelfde: je leert door te doen. Mijn Teamkompas past dit toe op samenwerking en gedrag in plaats van op processen en producten."
                    }
                  }
                ]
              },
              {
                "@type": "BreadcrumbList",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://www.mijnteamkompas.nl/"
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "Kleine experimenten: stap voor stap groeien als team",
                    "item": "https://www.mijnteamkompas.nl/kleine-experimenten"
                  }
                ]
              }
            ]
          }
        `}</script>
      </Helmet>

      <div style={{ fontFamily: "'Roboto', sans-serif", color: PUB.donker, background: PUB.wit }}>

        {/* 1. Hero */}
        <section style={{ background: PUB.donker, minHeight: isMobile ? "auto" : "68vh", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.1fr .9fr", alignItems: "center", overflow: "hidden", paddingTop: 64 }}>
          <div style={{ padding: isMobile ? "54px 22px 34px" : "72px 58px 72px 72px", position: "relative", zIndex: 2 }}>
            <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: "0.005em", color: PUB.tealOpDonker, marginBottom: 14 }}>
              Kleine experimenten
            </div>
            <h1 style={{ fontSize: isMobile ? 34 : 52, fontWeight: 800, lineHeight: 1.05, color: PUB.wit, margin: "0 0 20px", letterSpacing: "-0.03em" }}>
              Grote veranderingen beginnen klein.
            </h1>
            <p style={{ fontSize: isMobile ? 16 : 18, lineHeight: 1.75, color: "rgba(255,255,255,0.76)", maxWidth: 680, marginBottom: 14 }}>
              Iedereen wil dat samenwerking beter wordt: dat collega's elkaar makkelijker aanspreken, dat vergaderingen energie geven, dat problemen sneller worden opgelost. Toch lopen veel verandertrajecten vast. Zelden door onwil, veel vaker omdat de verandering te groot wordt gemaakt.
            </p>
            <p style={{ fontSize: isMobile ? 16 : 18, lineHeight: 1.75, color: "rgba(255,255,255,0.76)", maxWidth: 680, marginBottom: 26 }}>
              Mijn Teamkompas helpt teams veranderen via kleine, veilige experimenten: uitproberen, terugkijken, leren en bijstellen. Zo ontstaat een lerend team. Geen team dat alles perfect doet, maar een team dat steeds beter wordt.
            </p>
            <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: 12, flexWrap: "wrap", alignItems: isMobile ? "stretch" : "center" }}>
              <button type="button" onClick={openModal} style={ctaStyle}>Plan een vrijblijvende kennismaking</button>
              <a href="/teamscan" style={ghostStyle}>Bekijk de teamscan voor teams</a>
            </div>
          </div>
          <div style={{ minHeight: isMobile ? 260 : "68vh", position: "relative" }}>
            <img src="/kleine-experimenten.jpg" alt="Team dat samen een klein experiment uitprobeert en ervan leert" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: 0.85 }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(13,27,42,0.94), rgba(13,27,42,0.08))" }} />
          </div>
        </section>

        {/* 2. Waarom groot mislukt */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.wit }}>
          <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 56, alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Waarom groot vaak mislukt</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Hoe groter de verandering, hoe groter de weerstand.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub, marginBottom: 18 }}>
                Teams maken plannen, schrijven acties op en organiseren werkgroepen. Enkele weken later is vrijwel alles weer zoals het was. Dat ligt zelden aan motivatie. Ons brein is gebouwd om energie te besparen: verandering kost energie, nieuwe gewoontes vragen aandacht, en onzekerheid voelt als mogelijk gevaar.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub, marginBottom: 24 }}>
                Daarom werken kleine stappen vaak beter dan grote plannen. Lean en Agile zijn wereldwijd bekend geworden om precies dit uitgangspunt: je hoeft niet alles vooraf te weten, je leert door te doen. Iets kleins proberen, kijken wat er gebeurt, leren en bijstellen. Niet perfect, wel steeds beter.
              </p>
              <a href="/brein-en-samenwerking" style={{ color: PUB.teal, fontWeight: 700, fontSize: 15, textDecoration: "none" }}>Lees ook: waarom ons brein samenwerken soms moeilijk maakt →</a>
            </div>
            <div style={{ background: PUB.licht, borderRadius: 22, padding: isMobile ? 24 : 36, border: `1px solid ${PUB.lijn}` }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: PUB.donker, marginBottom: 20 }}>Elke verandering roept in ons brein onbewust vragen op:</div>
              {[
                "Is dit wel veilig?",
                "Gaat dit mis?",
                "Wat betekent dit voor mij?",
                "Kan ik dit wel?",
                "Wat verlies ik als dit doorgaat?",
              ].map((item) => (
                <div key={item} style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 14 }}>
                  <div style={{ width: 20, height: 20, borderRadius: "50%", background: PUB.teal, color: PUB.wit, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 900, flexShrink: 0, marginTop: 1 }}>?</div>
                  <div style={{ fontSize: 14, lineHeight: 1.65, color: PUB.donker }}>{item}</div>
                </div>
              ))}
              <div style={{ fontSize: 13, lineHeight: 1.6, color: PUB.sub, marginTop: 6 }}>
                Een klein experiment houdt deze vragen klein, en daarmee ook de weerstand.
              </div>
            </div>
          </div>
        </section>

        {/* 3. Wat is een experiment */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.licht }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <div style={{ maxWidth: 820, marginBottom: 36 }}>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Wat is een experiment?</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Geen project. Geen reorganisatie. Een kleine, veilige verandering waarmee je iets wilt leren.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                Een goed experiment is klein genoeg om morgen te starten, tijdelijk genoeg om veilig te voelen en concreet genoeg om iets van te leren. Kleine acties, grote inzichten. Een paar voorbeelden:
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: 16 }}>
              {voorbeelden.map((v, i) => (
                <div key={i} style={{ background: PUB.wit, border: `1px solid ${PUB.lijn}`, borderRadius: 18, padding: 22, boxShadow: "none" }}>
                  <div style={{ fontSize: 13, fontWeight: 900, color: PUB.teal, marginBottom: 8 }}>Experiment {i + 1}</div>
                  <p style={{ fontSize: 15, lineHeight: 1.7, color: PUB.donker, margin: 0 }}>{v}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Voorwaarden */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.wit }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <div style={{ maxWidth: 820, marginBottom: 36 }}>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Wanneer werkt het?</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Experimenteren werkt alleen als het veilig voelt.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                Hier komen de andere lagen van ons kennisfundament samen. Een experiment zonder veiligheid wordt niet uitgevoerd, en een experiment dat de onderstroom negeert, verdwijnt vanzelf weer.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)", gap: 18 }}>
              {voorwaarden.map(({ titel, tekst, link, label }) => (
                <div key={titel} style={{ background: PUB.licht, border: `1px solid ${PUB.lijn}`, borderRadius: 18, padding: 26 }}>
                  <h3 style={{ fontSize: 17, margin: "0 0 10px", color: PUB.donker, fontWeight: 700 }}>{titel}</h3>
                  <p style={{ fontSize: 15, lineHeight: 1.75, color: PUB.sub, margin: "0 0 14px" }}>{tekst}</p>
                  <a href={link} style={{ color: PUB.teal, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>{label}</a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Mindset */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.licht }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <div style={{ maxWidth: 820, marginBottom: 36 }}>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Van fixed naar growth mindset</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Hoe een team naar fouten kijkt, bepaalt hoe snel het leert.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                Psycholoog Carol Dweck ontdekte dat mensen grofweg op twee manieren naar ontwikkeling kijken. Dat verschil hoor je terug in hoe teams over verandering praten.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)", gap: 18 }}>
              <div style={{ background: PUB.wit, border: `1px solid ${PUB.lijn}`, borderRadius: 18, padding: 26, borderTop: "4px solid #B4372F" }}>
                <h3 style={{ fontSize: 17, margin: "0 0 10px", color: PUB.donker, fontWeight: 700 }}>Fixed mindset</h3>
                <p style={{ fontSize: 15, lineHeight: 1.75, color: PUB.sub, margin: "0 0 12px" }}>
                  Eigenschappen staan grotendeels vast. Fouten voelen als falen, feedback als kritiek en verandering als bedreiging. Je hoort dan uitspraken als:
                </p>
                {["Zo zijn wij nu eenmaal.", "Dat gaat hier nooit werken.", "Ik ben daar niet goed in.", "Dat hebben we al geprobeerd."].map((u) => (
                  <div key={u} style={{ fontSize: 14, lineHeight: 1.6, color: PUB.donker, fontStyle: "italic", marginBottom: 6 }}>"{u}"</div>
                ))}
              </div>
              <div style={{ background: PUB.wit, border: `1px solid ${PUB.lijn}`, borderRadius: 18, padding: 26, borderTop: `4px solid ${PUB.groen}` }}>
                <h3 style={{ fontSize: 17, margin: "0 0 10px", color: PUB.donker, fontWeight: 700 }}>Growth mindset</h3>
                <p style={{ fontSize: 15, lineHeight: 1.75, color: PUB.sub, margin: "0 0 12px" }}>
                  Mensen kunnen groeien, vaardigheden zijn te ontwikkelen en iedere fout levert informatie op. Experimenten zijn dan geen risico meer, maar een manier van leren:
                </p>
                {["Wat kunnen we hiervan leren?", "Zullen we iets anders proberen?", "Dit werkte niet, en dat is nuttige informatie.", "Wat vraagt dit van ons als team?"].map((u) => (
                  <div key={u} style={{ fontSize: 14, lineHeight: 1.6, color: PUB.donker, fontStyle: "italic", marginBottom: 6 }}>"{u}"</div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. De Teamkompas-cyclus */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.wit }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <div style={{ maxWidth: 820, marginBottom: 36 }}>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Hoe teams groeien</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                De cyclus achter onze hele aanpak.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                Wij geloven niet in grote veranderprogramma's, maar in kleine bewegingen die samen een groot verschil maken. Deze cyclus herhaalt zich: elk experiment maakt het volgende makkelijker, en stap voor stap wordt leren de gewoonte.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(150px, 1fr))", gap: 14 }}>
              {cyclus.map(([nr, titel, tekst]) => (
                <div key={nr} style={{ background: PUB.licht, border: `1px solid ${PUB.lijn}`, borderRadius: 18, padding: 20 }}>
                  <div style={{ width: 34, height: 34, borderRadius: "50%", background: PUB.teal, color: PUB.wit, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 14, marginBottom: 12 }}>{nr}</div>
                  <h3 style={{ fontSize: 15, margin: "0 0 6px", color: PUB.donker, fontWeight: 700 }}>{titel}</h3>
                  <p style={{ fontSize: 13, lineHeight: 1.6, color: PUB.sub, margin: 0 }}>{tekst}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Reflectievragen */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.licht }}>
          <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 48, alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Zelf aan de slag</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Reflectievragen voor jouw team.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub, marginBottom: 16 }}>
                Deze vragen zijn een goed startpunt voor het eerstvolgende teamoverleg. Kies er één en neem er tien minuten voor. Grote kans dat daar het eerste experiment uit voortkomt.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                Liever eerst zien waar het team staat? De teamscan maakt zichtbaar hoe het team veiligheid, energie en samenwerking ervaart, en waar een klein experiment het meeste verschil maakt.
              </p>
            </div>
            <div style={{ background: PUB.donker, borderRadius: 22, padding: isMobile ? 24 : 36 }}>
              {reflectievragen.map((v, i) => (
                <div key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start", marginBottom: i === reflectievragen.length - 1 ? 0 : 16 }}>
                  <div style={{ width: 26, height: 26, borderRadius: "50%", background: "rgba(15,118,110,0.35)", color: PUB.wit, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, flexShrink: 0 }}>{i + 1}</div>
                  <div style={{ fontSize: 15, lineHeight: 1.65, color: "rgba(255,255,255,0.85)" }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Kennisfundament */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.wit }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <div style={{ maxWidth: 820, marginBottom: 36 }}>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Vijf lagen, één fundament</div>
              <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>
                Zo hangt alles samen.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>
                Het brein verklaart waarom mensen reageren zoals ze reageren. Psychologische veiligheid beschrijft wat mensen nodig hebben om zich uit te spreken. Sociale veiligheid legt de normen die daarvoor nodig zijn. De boven- en onderstroom laat zien wat er gebeurt als gevoelens wel of niet besproken worden. En kleine experimenten zetten al die inzichten om in concreet gedrag.
              </p>
              <a href="/kennis/kenniskaart-teamontwikkeling" style={{ color: PUB.teal, fontWeight: 700, fontSize: 15, textDecoration: "none", display: "inline-block", marginTop: 14 }}>Bekijk de kenniskaart voor teamontwikkeling →</a>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
              {fundament.map(({ titel, tekst, link, label }) => (
                <div key={titel} style={{ background: PUB.licht, border: `1px solid ${PUB.lijn}`, borderRadius: 18, padding: 22 }}>
                  <h3 style={{ fontSize: 16, margin: "0 0 8px", color: PUB.donker, fontWeight: 700 }}>{titel}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.65, color: PUB.sub, margin: "0 0 12px" }}>{tekst}</p>
                  {link ? (
                    <a href={link} style={{ color: PUB.teal, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>{label}</a>
                  ) : (
                    <span style={{ color: PUB.sub, fontWeight: 700, fontSize: 14 }}>{label}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. FAQ */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.licht }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Veelgestelde vragen</div>
            <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 32px" }}>
              Veelgestelde vragen over kleine experimenten
            </h2>
            <div style={{ display: "grid", gap: 10 }}>
              {faqs.map(([vraag, antwoord], i) => (
                <div key={i} style={{ border: `1px solid ${PUB.lijn}`, borderRadius: 16, overflow: "hidden" }}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    style={{ width: "100%", background: openFaq === i ? PUB.wit : PUB.licht, border: "none", padding: "18px 22px", textAlign: "left", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, cursor: "pointer", fontFamily: "inherit" }}
                  >
                    <span style={{ fontSize: 16, fontWeight: 700, color: PUB.donker, lineHeight: 1.4 }}>{vraag}</span>
                    <span style={{ fontSize: 20, color: PUB.teal, fontWeight: 700, flexShrink: 0, transform: openFaq === i ? "rotate(45deg)" : "none", transition: "transform 0.2s" }}>+</span>
                  </button>
                  {openFaq === i && (
                    <div style={{ padding: "6px 22px 20px", background: PUB.wit }}>
                      <p style={{ fontSize: 15, lineHeight: 1.8, color: PUB.sub, margin: 0 }}>{antwoord}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Reflectiekaart leadblok */}
        <section style={{ padding: isMobile ? "52px 22px" : "80px 60px", background: PUB.wit }}>
          <div style={{ maxWidth: 1040, margin: "0 auto" }}>
            <Fade>
              <ReflectiekaartFormulier bronPagina="Kleine experimenten" variant="block" />
            </Fade>
          </div>
        </section>

        {/* CTA */}
        <section style={{ padding: isMobile ? "52px 22px" : "86px 60px", background: PUB.donker, color: PUB.wit, textAlign: "center" }}>
          <div style={{ maxWidth: 780, margin: "0 auto" }}>
            <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: "0.005em", color: PUB.tealOpDonker, marginBottom: 12 }}>
              Stap voor stap groeien
            </div>
            <h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px", color: PUB.wit }}>
              Welk klein experiment past bij jouw team?
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: "rgba(255,255,255,0.68)", marginBottom: 28 }}>
              Begin met een teamscan of plan een verkennend gesprek. Dan kijken we samen waar jouw team staat en welk eerste experiment het meeste verschil maakt.
            </p>
            <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: 12, justifyContent: "center", flexWrap: "wrap", alignItems: "center" }}>
              <button type="button" onClick={openModal} style={ctaStyle}>Plan een vrijblijvende kennismaking</button>
              <a href="/teamscan" style={ghostStyle}>Bekijk de teamscan voor teams</a>
              <a href="/onze-aanpak" style={{ color: "rgba(255,255,255,0.76)", fontWeight: 700, fontSize: 14, textDecoration: "none" }}>Meer over onze aanpak →</a>
            </div>
          </div>
        </section>
      </div>

      <ContactModal isOpen={modalOpen} onClose={closeModal} bron="Kleine experimenten pagina" interesse="Workshop" />
    </>
  );
}

function TeamdagPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const isMobile = useIsMobile();
  const openModal = () => setModalOpen(true);
  // De knop in de menubalk opent dit venster in plaats van weg te navigeren
  // naar /verkennen. Zie src/lib/kennismaking.js.
  useKennismaking(openModal);
  const closeModal = () => setModalOpen(false);

  const primaryCta = {
    background: PUB.oranje,
    color: PUB.donker,
    padding: "14px 22px",
    borderRadius: 8,
    fontWeight: 800,
    fontSize: 15,
    cursor: "pointer",
    textDecoration: "none",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: 48,
    boxShadow: "0 12px 28px rgba(232,130,26,0.28)",
    border: "none",
  };

  const secondaryCta = {
    background: "rgba(255,255,255,0.08)",
    color: PUB.wit,
    padding: "14px 22px",
    borderRadius: 10,
    fontWeight: 800,
    fontSize: 15,
    cursor: "pointer",
    textDecoration: "none",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: 48,
    border: "1px solid rgba(255,255,255,0.22)",
  };

  const sectionStyle = (background = PUB.wit) => ({
    padding: isMobile ? "54px 22px" : "88px 60px",
    background,
  });

  const aanleiding = [
    "Collega's werken langs elkaar heen of maken andere keuzes dan verwacht.",
    "Rollen, verantwoordelijkheden en verwachtingen zijn niet scherp genoeg.",
    "Feedback blijft voorzichtig, terwijl irritaties of zorgen wel voelbaar zijn.",
    "Verandering zorgt voor spanning, onduidelijkheid of verlies van teamenergie.",
    "Sterke professionals vormen nog geen geheel of een nieuw team wil goed starten.",
    "Gesprekken blijven aan de oppervlakte en de onderstroom krijgt weinig taal.",
  ];

  const opbrengsten = [
    "meer inzicht in terugkerende patronen in samenwerking en communicatie",
    "duidelijkere verwachtingen over rollen, besluitvorming en eigenaarschap",
    "een veiliger gesprek over wat zichtbaar en minder zichtbaar speelt",
    "sterkere verbinding zonder lastige onderwerpen glad te strijken",
    "concrete afspraken en kleine experimenten waarmee het team direct verder kan",
    "een aanpak voor opvolging, zodat de teamdag niet los blijft staan van het werk",
  ];

  const organiseerStappen = [
    ["1", "Bepaal wat er na de teamdag anders moet zijn", "Maak de bedoeling concreet. Gaat het om vertrouwen, rolhelderheid, communicatie, eigenaarschap of omgaan met verandering? Een scherpe vraag voorkomt een vol programma zonder richting."],
    ["2", "Luister vooraf naar verschillende perspectieven", "Spreek niet alleen met de leidinggevende. Vraag teamleden wat zij merken in de praktijk, waar energie zit en wat steeds terugkomt. Dat maakt de dag herkenbaar en eerlijker."],
    ["3", "Combineer analyse met ontmoeting", "Een goede teamdag heeft ruimte voor cijfers, observaties en verhalen. De teamscan kan patronen zichtbaar maken; ontmoeting zorgt dat mensen betekenis geven aan die uitkomsten."],
    ["4", "Maak ook de onderstroom bespreekbaar", "Bespreek niet alleen processen en afspraken. Onderzoek voorzichtig welke spanning, zorgen, overtuigingen of gewoontes invloed hebben op het gedrag in het team.", "/boven-en-onderstroom", "Lees hoe boven- en onderstroom samenwerken"],
    ["5", "Vertaal inzichten naar klein en concreet gedrag", "Kies liever twee haalbare experimenten dan tien grote voornemens. Beschrijf wie wat anders gaat doen, wanneer het zichtbaar is en hoe het team elkaar helpt herinneren.", "/kleine-experimenten", "Lees meer over kleine experimenten"],
    ["6", "Organiseer opvolging na de teamdag", "Plan meteen een kort vervolg: wat leren we, wat werkt, wat vraagt bijsturing? Borging ontstaat door ritme, eigenaarschap en bespreekbare voortgang.", "/kennis/impact-van-een-teamdag", "Lees hoe je afspraken na een teamdag borgt"],
  ];

  const programma = [
    ["Opening en gezamenlijke bedoeling", "Waarom zijn we hier en wat moet deze dag opleveren?"],
    ["Check-in", "Kort landen, perspectieven ophalen en veiligheid voor het gesprek maken."],
    ["Inzichten uit intake of teamscan", "Patronen zichtbaar maken zonder te oordelen of te simplificeren."],
    ["Samenwerking onderzoeken", "Kijken naar communicatie, rollen, besluitvorming en terugkerende gewoontes."],
    ["Passende werkvorm", "Een oefening of dialoogvorm die aansluit bij de ontwikkelvraag van het team."],
    ["Boven- en onderstroom", "Bespreken wat gezegd wordt én wat merkbaar meespeelt onder de oppervlakte."],
    ["Keuzes en experimenten", "Kleine gedragsafspraken formuleren die direct in het werk getest worden."],
    ["Opvolging afspreken", "Eigenaarschap, ritme en momenten voor terugkijken vastleggen."],
  ];

  const themas = [
    ["Psychologische veiligheid", "/psychologische-veiligheid"],
    ["Sociale veiligheid", "/sociale-veiligheid"],
    ["Samenwerken en communicatie", "/teamontwikkeling"],
    ["Eigenaarschap", "/teamontwikkeling"],
    ["Rollen en verwachtingen", "/teamontwikkeling"],
    ["Feedback", "/teamcoaching"],
    ["Leiderschap", "/teamcoaching"],
    ["Teamenergie", "/teamscan"],
    ["Omgaan met verandering", "/brein-en-samenwerking"],
    ["Insights Discovery", "/insights-discovery-profiel"],
    ["Boven- en onderstroom", "/boven-en-onderstroom"],
    ["Kleine experimenten", "/kleine-experimenten"],
  ];

  const aanpak = [
    ["Luisteren", "We begrijpen wat er binnen het team speelt door intake, observatie en gesprekken met verschillende perspectieven."],
    ["Meten", "We maken patronen zichtbaar met de teamscan of andere passende werkvormen, zodat het gesprek minder op aannames leunt."],
    ["Bewegen", "We vertalen inzichten naar haalbare experimenten, concrete afspraken en een ritme voor opvolging."],
  ];

  const faqs = [
    ["Wat kost het organiseren van een teamdag?", "De prijs is op aanvraag, omdat de voorbereiding, begeleiding en eventuele teamscan of Insights Discovery-profielen per team verschillen. In een kennismaking bepalen we wat passend is."],
    ["Hoe lang duurt een teamdag?", "Dat kan een halve of hele dag zijn. De keuze hangt af van de vraag, de grootte van het team en hoeveel verdieping en opvolging nodig is."],
    ["Wat is een goed programma voor een teamdag?", "Een goed programma begint met een duidelijke bedoeling, combineert analyse met ontmoeting, maakt patronen bespreekbaar en eindigt met kleine concrete afspraken voor het dagelijks werk."],
    ["Kunnen jullie de teamdag op onze eigen locatie begeleiden?", "Ja, dat kan meestal op jullie eigen locatie of op een externe locatie. We stemmen af welke omgeving helpt om rustig en open te werken."],
    ["Hoe zorgen we dat de teamdag blijvend effect heeft?", "Door vooraf scherp te luisteren, tijdens de dag concrete experimenten te kiezen en na afloop opvolging te organiseren. Zo blijft het gesprek verbonden met de praktijk."],
    ["Is een teamscan noodzakelijk?", "Niet altijd. Een teamscan helpt als je patronen en verschillende perspectieven zichtbaar wilt maken. Soms volstaan intakegesprekken of een kortere voorbereiding."],
    ["Is de aanpak ook geschikt voor een managementteam?", "Ja. Juist managementteams hebben baat bij heldere verwachtingen, expliciete besluitvorming, psychologische veiligheid en gesprekken over boven- en onderstroom."],
    ["Hoeveel voorbereiding vraagt een teamdag?", "Reken op een intake met de opdrachtgever en vaak enkele aanvullende gesprekken of een teamscan. De voorbereiding blijft praktisch, maar is belangrijk voor maatwerk."],
  ];

  const faqJson = faqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } }));

  return (
    <>
      <Helmet>
        <title>{SEO_PAGINAS.teamdag.title}</title>
        <meta name="description" content={SEO_PAGINAS.teamdag.description} />
        <link rel="canonical" href="https://www.mijnteamkompas.nl/teamdag" />
        <meta property="og:title" content={SEO_PAGINAS.teamdag.title} />
        <meta property="og:description" content={SEO_PAGINAS.teamdag.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.mijnteamkompas.nl/teamdag" />
        <meta property="og:image" content="https://www.mijnteamkompas.nl/teamkompas-samen-richting.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={SEO_PAGINAS.teamdag.title} />
        <meta name="twitter:description" content={SEO_PAGINAS.teamdag.description} />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: "Teamdag organiseren en begeleiden",
              serviceType: "Teamdag, teamontwikkeling, teambegeleiding",
              description: "Mijn Teamkompas begeleidt teamdagen die verder gaan dan een leuke dag: van intake en teamscan naar gesprekken over boven- en onderstroom, concrete afspraken en opvolging.",
              url: "https://www.mijnteamkompas.nl/teamdag",
              areaServed: "NL",
              provider: {
                "@type": "LocalBusiness",
                name: "Mijn Teamkompas",
                url: "https://www.mijnteamkompas.nl",
                email: "info@mijnteamkompas.nl",
              },
            },
            { "@type": "FAQPage", mainEntity: faqJson },
            { "@type": "BreadcrumbList", itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.mijnteamkompas.nl/" },
              { "@type": "ListItem", position: 2, name: "Teamdag", item: "https://www.mijnteamkompas.nl/teamdag" },
            ] },
          ],
        })}</script>
      </Helmet>

      <main style={{ fontFamily: "'Roboto', sans-serif", color: PUB.donker, background: PUB.wit }}>
        <section style={{ background: PUB.donker, minHeight: isMobile ? "auto" : "76vh", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.05fr .95fr", alignItems: "center", overflow: "hidden", paddingTop: 64 }}>
          <div style={{ padding: isMobile ? "54px 22px 34px" : "72px 58px 72px 72px", position: "relative", zIndex: 2 }}>
            <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: "0.005em", color: PUB.tealOpDonker, marginBottom: 14 }}>Teamdag organiseren</div>
            <h1 style={{ fontSize: isMobile ? 36 : 56, fontWeight: 800, lineHeight: 1.05, color: PUB.wit, margin: "0 0 20px", letterSpacing: "-0.03em" }}>Teamdag organiseren die echt iets in beweging brengt</h1>
            <p style={{ fontSize: isMobile ? 16 : 18, lineHeight: 1.75, color: "rgba(255,255,255,0.74)", maxWidth: 700, marginBottom: 26 }}>Veel teamdagen zijn prettig en geven tijdelijk energie. Toch verandert er weinig als de bedoeling niet scherp is, het echte gesprek uitblijft en opvolging ontbreekt. Mijn Teamkompas helpt teams een teamdag organiseren die patronen zichtbaar maakt en beweging creëert in het dagelijks werk.</p>
            <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: 12, flexWrap: "wrap", alignItems: isMobile ? "stretch" : "center" }}>
              <button type="button" onClick={openModal} style={primaryCta}>Plan een vrijblijvende kennismaking</button>
              <a href="#aanpak" style={secondaryCta}>Bekijk onze aanpak</a>
            </div>
          </div>
          <div style={{ minHeight: isMobile ? 320 : "76vh", position: "relative" }}>
            <img src="/teamkompas-samen-richting.jpg" alt="Team dat tijdens een begeleide teamdag samen richting geeft aan betere samenwerking" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", objectPosition: "45% 72%", filter: "brightness(1.10) contrast(0.95) saturate(1.05)" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(13,27,42,0.92) 0%, rgba(13,27,42,0.46) 9%, rgba(13,27,42,0.14) 26%, rgba(13,27,42,0.04) 60%, rgba(13,27,42,0) 100%)" }} />
          </div>
        </section>

        <section style={sectionStyle(PUB.licht)}>
          <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : ".85fr 1.15fr", gap: 42 }}>
            <div><div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Herkenbare aanleiding</div><h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>Wanneer is het tijd voor een teamdag?</h2><p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>Een inhoudelijke teamdag is zinvol wanneer je merkt dat dezelfde gesprekken terugkomen, samenwerking stroef loopt of een team een nieuwe fase ingaat. De dag helpt dan om te vertragen, scherper te kijken en samen keuzes te maken.</p></div>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 14 }}>{aanleiding.map((item) => <div key={item} style={{ background: PUB.wit, border: `1px solid ${PUB.lijn}`, borderRadius: 16, padding: 20, boxShadow: "none", lineHeight: 1.65 }}>{item}</div>)}</div>
          </div>
        </section>

        <section style={sectionStyle()}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}><div style={{ maxWidth: 820, marginBottom: 30 }}><div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Opbrengst</div><h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>Wat levert een goede teamdag op?</h2><p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>Een goede teamdag belooft geen wonderen. Wel kan de dag een helder kantelpunt zijn: het team ziet beter wat er speelt, spreekt verwachtingen uit en kiest gedrag dat in de praktijk te volgen is.</p></div><div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: 14 }}>{opbrengsten.map((item) => <article key={item} style={{ background: PUB.licht, border: `1px solid ${PUB.lijn}`, borderRadius: 18, padding: 22 }}><h3 style={{ fontSize: 17, margin: 0, lineHeight: 1.45 }}>{item}</h3></article>)}</div></div>
        </section>

        <section style={sectionStyle(PUB.licht)}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}><div style={{ maxWidth: 850, marginBottom: 34 }}><div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Praktische stappen</div><h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>Zo kun je een goede teamdag organiseren</h2><p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>Ook als je de dag zelf voorbereidt, helpt deze volgorde om van inspiratie naar resultaat te komen.</p><div style={{ marginTop: 18, padding: "18px 22px", background: PUB.wit, border: `1px solid ${PUB.lijn}`, borderRadius: 16 }}><strong style={{ display: "block", fontSize: 17, marginBottom: 6 }}>Liever meteen een concrete opzet?</strong><p style={{ fontSize: 15, lineHeight: 1.75, color: PUB.sub, margin: "0 0 12px" }}>Beantwoord acht korte vragen over jouw team, de aanleiding en de beschikbare tijd. Je krijgt een programma met tijden, werkvormen, voorbereiding en borging. Zonder AI, op basis van vaste beslisregels.</p><a href="/teamdag-generator" style={{ display: "inline-block", background: PUB.teal, color: PUB.wit, padding: "12px 20px", borderRadius: 10, fontWeight: 800, fontSize: 15, textDecoration: "none" }}>Stel je teamdag samen →</a></div></div><div style={{ display: "grid", gap: 14 }}>{organiseerStappen.map(([nr, titel, tekst, href, linkLabel]) => <article key={nr} style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "64px 1fr", gap: 18, background: PUB.wit, border: `1px solid ${PUB.lijn}`, borderRadius: 18, padding: 22 }}><div style={{ width: 44, height: 44, borderRadius: "50%", background: PUB.teal, color: PUB.wit, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900 }}>{nr}</div><div><h3 style={{ fontSize: 20, margin: "0 0 8px" }}>{titel}</h3><p style={{ fontSize: 15, lineHeight: 1.75, color: PUB.sub, margin: 0 }}>{tekst}</p>{href && <a href={href} style={{ display: "inline-block", marginTop: 10, color: PUB.teal, fontWeight: 800, fontSize: 14, textDecoration: "none" }}>{linkLabel} →</a>}</div></article>)}</div></div>
        </section>

        <section style={sectionStyle()}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}><div style={{ maxWidth: 850, marginBottom: 34 }}><div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Voorbeeldprogramma</div><h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>Voorbeeld van een inhoudelijke teamdag</h2><p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>Het definitieve programma wordt altijd afgestemd op het team, de vraag en de context. Deze opbouw laat zien hoe inhoud, ontmoeting en borging elkaar kunnen versterken.</p></div><div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(4, 1fr)", gap: 14 }}>{programma.map(([titel, tekst], index) => <article key={titel} style={{ background: PUB.licht, border: `1px solid ${PUB.lijn}`, borderRadius: 18, padding: 22 }}><div style={{ fontSize: 13, color: PUB.teal, fontWeight: 900, marginBottom: 8 }}>Stap {index + 1}</div><h3 style={{ fontSize: 18, margin: "0 0 8px" }}>{titel}</h3><p style={{ fontSize: 14, lineHeight: 1.7, color: PUB.sub, margin: 0 }}>{tekst}</p></article>)}</div></div>
        </section>

        <section style={sectionStyle(PUB.licht)}>
          <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : ".9fr 1.1fr", gap: 38 }}><div><h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>Mogelijke thema's voor jullie teamdag</h2><p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>De thema's hangen af van wat er speelt. Waar relevant verbinden we de teamdag met bestaande kennis, de teamscan of Insights Discovery.</p></div><div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>{themas.map(([label, href]) => <a key={label} href={href} style={{ color: PUB.donker, background: PUB.wit, border: `1px solid ${PUB.lijn}`, borderRadius: 999, padding: "10px 14px", textDecoration: "none", fontWeight: 800, fontSize: 14 }}>{label}</a>)}</div></div>
        </section>

        <section id="aanpak" style={sectionStyle()}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}><div style={{ maxWidth: 850, marginBottom: 34 }}><div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Onze aanpak</div><h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>Luisteren – Meten – Bewegen</h2><p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>Een teamdag die meer oplevert dan een leuke dag begint bij begrijpen wat er speelt en eindigt met gedrag dat het team kan oefenen.</p></div><div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: 16 }}>{aanpak.map(([titel, tekst]) => <article key={titel} style={{ background: PUB.licht, border: `1px solid ${PUB.lijn}`, borderRadius: 20, padding: 24 }}><h3 style={{ fontSize: 22, margin: "0 0 10px" }}>{titel}</h3><p style={{ fontSize: 15, lineHeight: 1.75, color: PUB.sub, margin: 0 }}>{tekst}</p></article>)}</div><div style={{ marginTop: 28 }}><button type="button" onClick={openModal} style={primaryCta}>Plan een vrijblijvende kennismaking</button></div></div>
        </section>

        <section style={sectionStyle(PUB.licht)}>
          <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 38 }}><div><h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px" }}>Waarom begeleiding door Mijn Teamkompas?</h2><p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>We werken niet met een standaardprogramma. De begeleiding combineert analyse, gesprek en toepasbare werkvormen, met aandacht voor de inhoud én de onderlinge dynamiek. Er is ruimte voor wat zichtbaar speelt en voor wat mensen minder makkelijk uitspreken.</p><p style={{ fontSize: 16, lineHeight: 1.8, color: PUB.sub }}>De nadruk ligt op beweging na de teamdag: kleine experimenten, duidelijke afspraken en een vervolg dat past bij jullie ritme.</p></div><div style={{ background: PUB.wit, border: `1px solid ${PUB.lijn}`, borderRadius: 22, padding: 28, boxShadow: "0 18px 46px rgba(13,27,42,.08)" }}><h3 style={{ marginTop: 0 }}>Praktische informatie</h3><p style={{ lineHeight: 1.75, color: PUB.sub }}>Geschikt voor teams die samenwerking, veiligheid, eigenaarschap of communicatie willen versterken. Een teamdag kan meestal op jullie eigen locatie of op een externe locatie plaatsvinden, als halve of hele dag. De voorbereiding bestaat uit een intake en waar passend aanvullende gesprekken of een teamscan. Het programma is maatwerk; prijs is op aanvraag.</p><p style={{ lineHeight: 1.75, color: PUB.sub, marginBottom: 0 }}>Twijfel je of een teamdag, teamscan of teamcoaching past? In een vrijblijvende kennismaking verkennen we dat samen.</p></div></div>
        </section>

        <LerendTeamBijdrage isMobile={isMobile} tekst={"Een goede teamdag eindigt niet met een lijst inzichten, maar met een gezamenlijk ontwikkeldoel, een paar concrete afspraken en één of twee kleine experimenten. Na een paar weken kijkt het team samen terug: wat werkte, wat houden we vast en wat passen we aan?"} />

        <section style={sectionStyle()}>
          <div style={{ maxWidth: 980, margin: "0 auto" }}><div style={{ marginBottom: 28 }}><div style={{ fontSize: 15, fontWeight: 700, letterSpacing: "0.02em", color: PUB.teal, marginBottom: 12 }}>Veelgestelde vragen</div><h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: 0 }}>FAQ over een teamdag organiseren</h2></div><div style={{ display: "grid", gap: 14 }}>{faqs.map(([vraag, antwoord]) => <details key={vraag} style={{ background: PUB.licht, border: `1px solid ${PUB.lijn}`, borderRadius: 16, padding: "18px 20px" }}><summary style={{ cursor: "pointer", fontWeight: 900, fontSize: 17 }}>{vraag}</summary><p style={{ color: PUB.sub, lineHeight: 1.75, marginBottom: 0 }}>{antwoord}</p></details>)}</div></div>
        </section>

        <section style={{ padding: isMobile ? "58px 22px" : "88px 60px", background: PUB.donker, color: PUB.wit, textAlign: "center" }}>
          <div style={{ maxWidth: 820, margin: "0 auto" }}><div style={{ fontSize: 15, fontWeight: 600, letterSpacing: "0.005em", color: PUB.tealOpDonker, marginBottom: 12 }}>Kennismaken</div><h2 style={{ fontSize: isMobile ? 30 : 42, fontWeight: 800, lineHeight: 1.12, margin: "0 0 16px", color: PUB.wit }}>Welke beweging heeft jullie team nodig?</h2><p style={{ fontSize: 16, lineHeight: 1.8, color: "rgba(255,255,255,0.76)", marginBottom: 30 }}>Bespreek jullie situatie vrijblijvend. Je hoeft nog geen vast programma te kiezen; we kijken eerst wat er speelt en welke vorm logisch is.</p><button type="button" onClick={openModal} style={primaryCta}>Plan een vrijblijvende kennismaking</button></div>
        </section>
      </main>

      <StickyLeadCta onClick={openModal} isMobile={isMobile} />
      <ContactModal isOpen={modalOpen} onClose={closeModal} bron="Teamdag pagina" interesse="Teamdag" />
    </>
  );
}

export default function App() {
  // Nodig voor de terugknop op /beheer: daar is het inlogscherm een eigen
  // adres, en dan is een toestandswissel niet genoeg om de site te zien.
  const naar = useNavigate();

  // Wat het adres al zegt, weten we voor de eerste weergave. Dat in een effect
  // zetten betekent één weergave met het verkeerde scherm erin.
  const startScan = scanUitAdres(window.location.pathname, window.location.search);
  const [view, setView] = useState(startScan ? "scan" : "public");
  const [scanId] = useState(startScan);

  // Aanmeldstatus beslist hier maar één ding: of het beheerdashboard
  // verschijnt. Een bezoeker op de homepage heeft er niets aan -- en toch stond
  // die te wachten tot Firebase antwoordde. Kwam dat antwoord niet, dan bleef
  // de drukst bezochte pagina van de site op "Laden..." staan, zonder fout in
  // de console en zonder dat iemand het merkte behalve de bezoeker.
  //
  // Dat antwoord kan uitblijven: Firebase bewaart de aanmeldstatus in de opslag
  // van de browser, en Safari kan die blokkeren. Een blokkeerder kan het
  // verzoek tegenhouden. Offline komt er sowieso niets terug.
  //
  // Dus wacht alleen het beheer, en ook dat niet langer dan een paar tellen.
  const [authReady, setAuthReady] = useState(() => !isBeheerpad(window.location.pathname));

  useEffect(() => {
    const noodrem = setTimeout(() => setAuthReady(true), 4000);
    const unsub = onAuthStateChanged(auth, async (user) => {
      clearTimeout(noodrem);
      if (user) {
        const pad = window.location.pathname;
        const isAdminPath = pad.startsWith("/beheer") || pad.startsWith("/admin");
        const allowed = ADMIN_EMAILS.includes(user.email || "");

        if (!allowed) {
          // Gebruikers van de samenwerkomgeving onder /app zijn geen beheerders.
          // Hier wordt nooit uitgelogd: de aanmeldstatus is van de browser en
          // niet van dit tabblad, dus een openstaande beheerpagina zou anders
          // iemand midden in de app uit zijn sessie gooien. Het beheer blijft
          // afgeschermd doordat het dashboard alleen verschijnt bij view
          // "admin", en die zetten we hieronder uitsluitend voor beheerders.
          if (isAdminPath) setView("login");
          setAuthReady(true);
          return;
        }

        setView((v) => (v === "login" || isAdminPath ? "admin" : v));
      }

      setAuthReady(true);
    });

    return () => { clearTimeout(noodrem); unsub(); };
  }, []);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,300;0,400;0,500;0,700;1,400;1,700&display=swap";
    document.head.appendChild(link);

    const style = document.createElement("style");
    style.textContent = `
      *, body {
        font-family: 'Roboto', sans-serif !important;
        box-sizing: border-box;
      }
      body {
        margin: 0;
      }
      button, input, textarea, select {
        font: inherit;
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(link);
      document.head.removeChild(style);
    };
  }, []);

  const homeElement = (
    <HelmetProvider>
      {(() => {
        if (!authReady) {
          return (
            <div
              style={{
                minHeight: "100vh",
                background: "#0D1B2A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div style={{ textAlign: "center", color: "#8fa3bb" }}>
                <div style={{ fontSize: 32, marginBottom: 12, color: "var(--tk-color-teal)" }}><Icoon naam="kompas" /></div>
                <div style={{ fontSize: 15 }}>Laden...</div>
              </div>
            </div>
          );
        }

        if (view === "scan") {
          return <ScanInvullen scanId={scanId} />;
        }

        if (view === "login") {
          return <LoginScreen onLogin={() => setView("admin")} onBack={() => setView("public")} />;
        }

        if (view === "admin") {
          return <AdminDashboard onLogout={() => setView("public")} />;
        }

        return <PublicSite onLoginClick={() => setView("login")} />;
      })()}
    </HelmetProvider>
  );


  const beheerElement = (
    <HelmetProvider>
      {(() => {
        if (!authReady) {
          return (
            <div style={{ minHeight: "100vh", background: "#0D1B2A", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ textAlign: "center", color: "#8fa3bb" }}>
                <div style={{ fontSize: 32, marginBottom: 12, color: "var(--tk-color-teal)" }}><Icoon naam="kompas" /></div>
                <div style={{ fontSize: 15 }}>Laden...</div>
              </div>
            </div>
          );
        }

        if (view === "admin") {
          return <AdminDashboard onLogout={() => setView("public")} />;
        }

        // Hier is het inlogscherm een eigen adres in plaats van een toestand
        // van de homepage. setView alleen laat de bezoeker op /beheer staan,
        // en dan gebeurt er zichtbaar niets.
        return (
          <LoginScreen
            onLogin={() => setView("admin")}
            onBack={() => { setView("public"); naar("/"); }}
          />
        );
      })()}
    </HelmetProvider>
  );

  return (
    <HelmetProvider>
      {/* Eén opvangnet voor alle apart geladen schermen. Wie op de homepage of
          een artikel landt, haalt die bestanden nooit op; wie doorklikt naar de
          teamscan, de kennisbank of het beheer krijgt ze op dat moment. */}
      <Suspense fallback={<Laadscherm />}>
      <Routes>
        <Route path="/" element={homeElement} />
        <Route path="/deelnemen/:deelnameId" element={homeElement} />
        <Route path="/onze-aanpak" element={<><SeoHead page="onzeAanpak" /><OnzeAanpak /></>} />
        <Route path="/verkennen" element={<><SeoHead page="verkennen" /><Verkennen /></>} />
        <Route path="/teamscan" element={<><SeoHead page="teamscan" /><TeamscanDigitaal /><RelatedArticles title="Verdiep je in dit onderwerp" paths={["/teamscan"]} /></>} />
        <Route path="/gratis-teamscan" element={<GratisTeamscan />} />
        <Route path="/gratis-teamscan/rapport/:token" element={<GratisTeamscanReport />} />
        <Route path="/teamontwikkeling" element={<><SeoHead page="teamontwikkeling" /><TeamontwikkelingSeoLandingspagina onLoginClick={() => setView("login")} /><RelatedArticles title="Verdiep je in dit onderwerp" paths={["/teamontwikkeling"]} /></>} />
        <Route path="/insights-discovery-profiel" element={<InsightsDiscoveryProfiel />} />
        <Route path="/admin/funnel" element={<><SeoHead page="beheer" />{beheerElement}</>} />
        <Route path="/teamcoaching" element={<><SeoHead page="teamcoaching" /><TeamcoachingPage /><RelatedArticles title="Verdiep je in dit onderwerp" paths={["/teamcoaching"]} /></>} />
        <Route path="/teamdag" element={<><TeamdagPage /><RelatedArticles title="Verdiep je in dit onderwerp" paths={["/teamdag"]} /></>} />
        <Route path="/psychologische-veiligheid" element={<><PsychologischeVeiligheidPage /><InsightsKnowledgeCta /></>} />
        <Route path="/sociale-veiligheid" element={<><SocialeVeiligheidPage /><InsightsKnowledgeCta /></>} />
        <Route path="/boven-en-onderstroom" element={<><BovenOnderstroomPage /><InsightsKnowledgeCta /></>} />
        <Route path="/brein-en-samenwerking" element={<><BreinEnSamenwerkingPage /><InsightsKnowledgeCta /></>} />
        <Route path="/kleine-experimenten" element={<><KleineExperimentenPage /><InsightsKnowledgeCta /></>} />
        <Route path="/kennis/kenniskaart-teamontwikkeling" element={<KenniskaartTeamontwikkeling />} />
        <Route path="/kennis/teamenergie" element={<><Teamenergie /><RelatedArticles paths={["/kennis/teamenergie"]} /></>} />
        <Route path="/kennis/werk-prive-balans" element={<><WerkPriveBalans /><RelatedArticles paths={["/kennis/werk-prive-balans"]} /></>} />
        <Route path="/samenwerken-met-ai" element={<><SamenwerkenMetAi /><RelatedArticles title="Verdiep je in dit onderwerp" paths={["/samenwerken-met-ai"]} /></>} />
        <Route path="/high-performing-team" element={<><HighPerformingTeam /><RelatedArticles paths={["/teamontwikkeling", "/psychologische-veiligheid"]} /></>} />
        <Route path="/kennis/growth-mindset-in-teams" element={<><GrowthMindsetInTeams /><RelatedArticles paths={["/kennis/growth-mindset-in-teams", "/kleine-experimenten"]} /></>} />
        <Route path="/kennis/bevlogenheid-in-het-werk" element={<><BevlogenheidInHetWerk /><RelatedArticles paths={["/kennis/bevlogenheid-in-het-werk"]} /></>} />
        <Route path="/individuele-coaching" element={<><IndividueleCoaching /><RelatedArticles title="Verdiep je in dit onderwerp" paths={["/teamcoaching"]} /></>} />
        <Route path="/sprekers" element={<Sprekers />} />
        <Route path="/sprekers/edmond-lam" element={<SprekerEdmondLam />} />
        <Route path="/kennis/teamcultuur" element={<><Teamcultuur /><RelatedArticles paths={["/kennis/teamcultuur"]} /></>} />
        <Route path="/kennis/eigenaarschap-in-teams" element={<><EigenaarschapInTeams /><RelatedArticles paths={["/kennis/eigenaarschap-in-teams"]} /></>} />
        <Route path="/kennis/verandermanagement" element={<><Verandermanagement /><RelatedArticles paths={["/kennis/verandermanagement"]} /></>} />
        <Route path="/kennis/impact-van-een-teamdag" element={<ImpactVanEenTeamdag />} />
        <Route path="/beheer" element={<><SeoHead page="beheer" />{beheerElement}</>} />
        <Route path="/klantenportaal" element={<><SeoHead page="klantenportaal" /><Klantenportaal /></>} />
        <Route path="/klantenportaal/:portalToken" element={<><SeoHead page="klantenportaal" /><Klantenportaal /></>} />
        <Route path="/gespreksvoorbereider" element={<Gespreksvoorbereider />} />
        <Route path="/teamdag-generator" element={<TeamdagGenerator />} />
        <Route
          path="/app/*"
          element={
            <Suspense fallback={<Laadscherm />}>
              <AppRoutes />
            </Suspense>
          }
        />
        <Route path="/kennisbank" element={<Kennisbank />} />
        <Route path="/kennisbank/:type/:slug" element={<KennisbankItem />} />
        <Route path="/inspiratie" element={<Blog />} />
        <Route path="/blog" element={<Navigate to="/inspiratie" replace />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
      </Routes>
      </Suspense>
    </HelmetProvider>
  );
}
