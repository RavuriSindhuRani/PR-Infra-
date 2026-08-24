import React, { useEffect, useState } from "react";
import "./App.css";
import {
  HIGHLIGHTS,
  WHY,
  AMENITIES,
  LOCATION_CARDS,
  VIDEO_CARDS,
  INFRA_CARDS,
  PROJECTS,
} from "./data/content.js";



// Scroll-reveal: wraps children in a div that gets "in-view" once it enters the viewport.
function Reveal({ as: Tag = "div", className = "", stagger = false, ...rest }) {
  const [node, setNode] = useState(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!node) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [node]);

  const cls = `reveal${stagger ? " reveal-stagger" : ""}${inView ? " in-view" : ""}${className ? " " + className : ""}`;
  return <Tag ref={setNode} className={cls} {...rest} />;
}

// Themed placeholder photography — clearly labelled "Illustrative" throughout the page,
// standing in until real Veda's Valley site photography is available.
const PHOTO = {
  heroLifestyle: "https://picsum.photos/seed/vv-family-plot/900/700",
  layout: "https://picsum.photos/seed/vv-plot-layout/700/560",
  land: "https://picsum.photos/seed/vv-open-land/700/900",
  development: "https://picsum.photos/seed/vv-road-development/700/560",
  lifestyle: "https://picsum.photos/seed/vv-community-life/700/900",
  routeMap: "https://picsum.photos/seed/vv-route-map/700/560",
  architecture: "https://picsum.photos/seed/vv-home-architecture/700/560",
  aerialDev: "https://picsum.photos/seed/vv-aerial-fly/900/560",
  modernArch: "https://picsum.photos/seed/vv-modern-arch/900/560",
  communityLife: "https://picsum.photos/seed/vv-lifestyle-2/900/560",
  roadInfra: "https://picsum.photos/seed/vv-roads-infra/900/560",
  greenCommunity: "https://picsum.photos/seed/vv-green-park/900/560",
  infraRoads: "https://picsum.photos/seed/vv-bt-roads/700/720",
  infraGreen: "https://picsum.photos/seed/vv-avenue-plantation/700/720",
  infraUtil: "https://picsum.photos/seed/vv-drainage-lighting/700/720",
  infraCommunity: "https://picsum.photos/seed/vv-families/700/720",
  visionDev: "https://picsum.photos/seed/vv-vision-development/700/900",
  locYadadri: "https://picsum.photos/seed/vv-yadadri-gutta/500/400",
  locAleru: "https://picsum.photos/seed/vv-aleru-station/500/400",
  locNH163: "https://picsum.photos/seed/vv-nh163-highway/500/400",
  locKolanpaka: "https://picsum.photos/seed/vv-kolanpaka-temple/500/400",
  locJeedikal: "https://picsum.photos/seed/vv-jeedikal-temple/500/400",
  locHyderabad: "https://picsum.photos/seed/vv-hyderabad-city/500/400",
  locITHub: "https://picsum.photos/seed/vv-it-hub-infosys/500/400",
};

const MARQUEE_PHOTOS = [
  "https://picsum.photos/seed/pr-masterplan/480/320",
  "https://picsum.photos/seed/pr-land-survey/480/320",
  "https://picsum.photos/seed/pr-road-formation/480/320",
  "https://picsum.photos/seed/pr-drainage-utility/480/320",
  "https://picsum.photos/seed/pr-avenue-plantation/480/320",
  "https://picsum.photos/seed/pr-entrance-arch/480/320",
  "https://picsum.photos/seed/pr-site-walkthrough/480/320",
  "https://picsum.photos/seed/pr-clubhouse-pool/480/320",
  "https://picsum.photos/seed/pr-water-harvest/480/320",
  "https://picsum.photos/seed/pr-street-lighting/480/320",
];

// Business WhatsApp number that lead details are sent to (E.164, no + or spaces)
const WHATSAPP_NUMBER = "918520842200";
const BROCHURE_FILE = "/vedas-valley-brochure.pdf";
const BROCHURE_FILENAME = "Vedas-Valley-Brochure.pdf";

export default function VedasValleyApp() {
  const [scrolled, setScrolled] = useState(false);
  const [lightbox, setLightbox] = useState(null); // {title, tag, status, note, img}
  const [activeProject, setActiveProject] = useState(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileNavOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileNavOpen]);

  const closeMobileNav = () => setMobileNavOpen(false);

  // Download-brochure gate: collect name + WhatsApp number, forward the lead to
  // WhatsApp, then release the actual PDF download.
  const [brochureOpen, setBrochureOpen] = useState(false);
  const [brochureStep, setBrochureStep] = useState("form"); // "form" | "success"
  const [brochureForm, setBrochureForm] = useState({ name: "", phone: "" });
  const [brochureError, setBrochureError] = useState("");

  const openBrochureModal = () => {
    setBrochureStep("form");
    setBrochureError("");
    setBrochureOpen(true);
  };
  const closeBrochureModal = () => {
    setBrochureOpen(false);
    setBrochureForm({ name: "", phone: "" });
    setBrochureError("");
    setBrochureStep("form");
  };

  const triggerBrochureDownload = () => {
    const link = document.createElement("a");
    link.href = BROCHURE_FILE;
    link.download = BROCHURE_FILENAME;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleBrochureSubmit = (e) => {
    e.preventDefault();
    const name = brochureForm.name.trim();
    const phoneDigits = brochureForm.phone.replace(/\D/g, "");

    if (!name) {
      setBrochureError("Please enter your name.");
      return;
    }
    if (phoneDigits.length < 10) {
      setBrochureError("Please enter a valid 10-digit phone number.");
      return;
    }
    setBrochureError("");

    // Compose the lead details and send them to the business WhatsApp number.
    const message =
      `New Brochure Download Request — Veda's Valley%0A` +
      `Name: ${encodeURIComponent(name)}%0A` +
      `Phone: ${encodeURIComponent(phoneDigits)}`;
    const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    window.open(waLink, "_blank", "noopener,noreferrer");

    // Release the brochure download for the visitor.
    triggerBrochureDownload();

    setBrochureStep("success");
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openLightbox = (title, note, img) => setLightbox({ title, note, img });
  const openProject = (p, img) => {
    setActiveProject(p);
    setLightbox({ title: p.title, tag: p.tag, status: p.status, note: p.note, img });
  };
  const closeLightbox = () => {
    setLightbox(null);
    setActiveProject(null);
  };

  const sendEnquiry = (e) => {
    e.preventDefault();
    alert(
      "Thank you! Your enquiry has been noted. Our team will call you shortly on the number provided. For an immediate response, call 85208 42200."
    );
    e.target.reset();
  };

  return (
    <div className="vv-root">
      {/* NAV */}
      <header className={`vv-header${scrolled ? " scrolled" : ""}${mobileNavOpen ? " nav-open" : ""}`}>
        <div className="vv-logo">
          <div className="vv-logo-mark">
            <span className="vv-logo-pr">PR</span>
            <span className="vv-logo-bar"></span>
            <span className="vv-logo-name">
              <b>Infra Developers</b>
            </span>
          </div>
          <span>Our Effort · Your Comfort</span>
        </div>
        <nav className="vv-nav">
          <ul>
            <li><a href="#project">Home</a></li>
            <li><a href="#location">Location</a></li>
            <li><a href="#amenities">Amenities</a></li>
            <li><a href="#gallery">Gallery</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#enquire">Enquire</a></li>
          </ul>
        </nav>
        <div className="vv-header-actions">
          <button type="button" className="btn btn-outline" onClick={openBrochureModal}>
            Download Brochure
          </button>
          <a href="#enquire" className="btn btn-maroon">Enquire Now</a>
        </div>
        <button
          type="button"
          className={`vv-burger${mobileNavOpen ? " active" : ""}`}
          aria-label={mobileNavOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileNavOpen}
          onClick={() => setMobileNavOpen((v) => !v)}
        >
          <span></span><span></span><span></span>
        </button>
      </header>

      {/* MOBILE NAV DRAWER */}
      <div className={`vv-mobile-nav${mobileNavOpen ? " open" : ""}`} onClick={(e) => e.target === e.currentTarget && closeMobileNav()}>
        <nav className="vv-mobile-nav-panel">
          <ul>
            <li><a href="#project" onClick={closeMobileNav}>Home</a></li>
            <li><a href="#location" onClick={closeMobileNav}>Location</a></li>
            <li><a href="#amenities" onClick={closeMobileNav}>Amenities</a></li>
            <li><a href="#gallery" onClick={closeMobileNav}>Gallery</a></li>
            <li><a href="#projects" onClick={closeMobileNav}>Projects</a></li>
            <li><a href="#enquire" onClick={closeMobileNav}>Enquire</a></li>
          </ul>
          <div className="vv-mobile-nav-actions">
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => { closeMobileNav(); openBrochureModal(); }}
            >
              Download Brochure
            </button>
            <a href="#enquire" className="btn btn-maroon" onClick={closeMobileNav}>Enquire Now</a>
          </div>
        </nav>
      </div>

      {/* HERO */}
      <section className="hero">
        <div className="hero-scene">
          <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#EAF4FC" />
                <stop offset="45%" stopColor="#D3E6F7" />
                <stop offset="100%" stopColor="#F7FBFE" />
              </linearGradient>
              <linearGradient id="grassGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#CFE0F2" />
                <stop offset="100%" stopColor="#8FB3DC" />
              </linearGradient>
            </defs>
            <rect className="sky" x="-100" y="0" width="1640" height="900" fill="url(#skyGrad)" />
            <g className="cloud" opacity="0.75">
              <ellipse cx="260" cy="140" rx="90" ry="26" fill="#fff" />
              <ellipse cx="950" cy="90" rx="120" ry="30" fill="#fff" />
            </g>
            <rect x="-100" y="430" width="1640" height="470" fill="url(#grassGrad)" />
            <path d="M-100 460 Q 300 380 700 450 T 1540 430 V 500 H -100 Z" fill="#1B4B91" opacity="0.14" />
            <path
              d="M-100 900 C 300 640 500 620 760 500 C 1000 400 1300 380 1540 300 L 1540 340 C 1300 420 1020 440 780 540 C 520 650 320 680 -100 940 Z"
              fill="#6E97C7"
            />
            <path
              d="M-100 900 C 300 640 500 620 760 500 C 1000 400 1300 380 1540 300"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="4"
              strokeDasharray="26 22"
              opacity="0.85"
            />
            <g className="car">
              <rect x="0" y="0" width="34" height="16" rx="4" fill="#7C1F2C" transform="translate(600,470) rotate(-18)" />
            </g>
            <g opacity="0.9">
              <rect x="40" y="560" width="70" height="46" fill="#DCE7F3" stroke="#1B4B91" strokeWidth="1.5" />
              <rect x="120" y="560" width="70" height="46" fill="#DCE7F3" stroke="#1B4B91" strokeWidth="1.5" />
              <rect x="40" y="616" width="70" height="46" fill="#DCE7F3" stroke="#1B4B91" strokeWidth="1.5" />
              <rect x="120" y="616" width="70" height="46" fill="#DCE7F3" stroke="#1B4B91" strokeWidth="1.5" />
              <rect x="40" y="672" width="70" height="46" fill="#DCE7F3" stroke="#1B4B91" strokeWidth="1.5" />
              <rect x="120" y="672" width="70" height="46" fill="#DCE7F3" stroke="#1B4B91" strokeWidth="1.5" />
            </g>
            <g>
              <g transform="translate(1000,560)">
                <rect width="60" height="40" fill="#FFFFFF" />
                <polygon points="0,0 30,-24 60,0" fill="#7C1F2C" />
                <rect x="24" y="16" width="12" height="24" fill="#5E141F" />
              </g>
              <g transform="translate(1080,580)">
                <rect width="60" height="40" fill="#EAF3FA" />
                <polygon points="0,0 30,-24 60,0" fill="#0B2545" />
                <rect x="24" y="16" width="12" height="24" fill="#1c3a63" />
              </g>
              <g transform="translate(1160,600)">
                <rect width="60" height="40" fill="#FFFFFF" />
                <polygon points="0,0 30,-24 60,0" fill="#7C1F2C" />
                <rect x="24" y="16" width="12" height="24" fill="#5E141F" />
              </g>
            </g>
            <g stroke="#0B2545" strokeWidth="3" opacity="0.8">
              <line x1="700" y1="470" x2="700" y2="430" />
              <circle cx="700" cy="426" r="5" fill="#FFFFFF" stroke="none" />
              <line x1="900" y1="420" x2="900" y2="380" />
              <circle cx="900" cy="376" r="5" fill="#FFFFFF" stroke="none" />
            </g>
            <g fill="#9EC2E8">
              <circle cx="220" cy="520" r="20" />
              <rect x="216" y="536" width="8" height="18" fill="#1B4B91" />
              <circle cx="1300" cy="480" r="24" />
              <rect x="1295" y="500" width="8" height="20" fill="#1B4B91" />
              <circle cx="1360" cy="500" r="18" />
              <rect x="1356" y="514" width="6" height="16" fill="#1B4B91" />
            </g>
          </svg>
        </div>
        <div className="hero-overlay"></div>
        <div className="hero-content wrap">
          <div className="hero-badge">Illustrative Visual — representative of Veda's Valley concept</div>
          <div className="eyebrow">PR Infra Developers</div>
          <h1>Our Effort…<br />Your Comfort…</h1>
          <div className="tag">Veda's Valley — Premium Residential Plots at Ammanabole</div>
          <p className="hero-sub">
            DTCP approved layout on NH-163, Hyderabad–Warangal Highway. 100% Vaastu, clear title, spot
            registration — plots designed for the life you're building toward.
          </p>
          <div className="hero-btns">
            <a href="#project" className="btn btn-maroon">Explore Veda's Valley</a>
            <a href="#projects" className="btn btn-outline">View Projects</a>
            <button type="button" className="btn btn-outline" onClick={openBrochureModal}>
              📄 Download Brochure
            </button>
          </div>
        </div>
        <div className="scroll-cue"><span>Scroll</span><div className="line"></div></div>
      </section>

      {/* TRUST STRIP */}
      <div className="trust-strip">
        <div className="wrap">
          <div className="trust-item"><span className="dot"></span>DTCP Approved — T.L.P. No. 202/2022/H</div>
          <div className="trust-item"><span className="dot"></span>RERA Approved Layout</div>
          <div className="trust-item"><span className="dot"></span>Clear Title</div>
          <div className="trust-item"><span className="dot"></span>Spot Registration</div>
        </div>
      </div>

      {/* PROJECT INTRO */}
      <section className="pad" id="project">
        <div className="wrap">
          <Reveal className="head-block center">
            <div className="eyebrow">Veda's Valley</div>
            <h2>A layout planned from the land up</h2>
            <p>
              Veda's Valley sits at Ammanabole village, Motakondur Mandal, Yadadri Bhuvanagiri district — a
              DTCP approved residential plot development across survey numbers 208, 209, 210, 231, 233 & 234,
              minutes from NH-163.
            </p>
          </Reveal>
          <Reveal className="journey" stagger>
            <span>Land</span><span>Development</span><span>Infrastructure</span>
            <span>Lifestyle</span><span>Location</span><span>Investment</span>
          </Reveal>
        </div>
      </section>

      {/* AERIAL */}
      <section className="aerial">
        <svg viewBox="0 0 1440 640" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          <defs>
            <linearGradient id="fieldGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7FA06E" />
              <stop offset="100%" stopColor="#1B4B91" />
            </linearGradient>
          </defs>
          <rect width="1440" height="640" fill="url(#fieldGrad)" />
          <g stroke="#F1EAE0" strokeWidth="2.4" opacity="0.85">
            <line x1="0" y1="160" x2="1440" y2="160" />
            <line x1="0" y1="320" x2="1440" y2="320" />
            <line x1="0" y1="480" x2="1440" y2="480" />
            <line x1="240" y1="0" x2="240" y2="640" />
            <line x1="480" y1="0" x2="480" y2="640" />
            <line x1="720" y1="0" x2="720" y2="640" />
            <line x1="960" y1="0" x2="960" y2="640" />
            <line x1="1200" y1="0" x2="1200" y2="640" />
          </g>
          <g fill="#DCE7F3" opacity="0.9">
            <rect x="20" y="20" width="180" height="110" /><rect x="260" y="20" width="180" height="110" /><rect x="500" y="20" width="180" height="110" />
            <rect x="20" y="180" width="180" height="110" /><rect x="260" y="180" width="180" height="110" />
            <rect x="740" y="180" width="180" height="110" /><rect x="980" y="180" width="180" height="110" />
            <rect x="20" y="340" width="180" height="110" /><rect x="500" y="340" width="180" height="110" /><rect x="1220" y="340" width="180" height="110" />
          </g>
          <circle cx="1180" cy="120" r="70" fill="#3E6B45" />
        </svg>
        <div className="aerial-overlay"></div>
        <div className="illus-tag">Illustrative Aerial Visual</div>
        <div className="aerial-content wrap">
          <h2>A community designed for tomorrow</h2>
          <Reveal className="aerial-stats" stagger>
            <div><div className="num">33'– 110'</div><div className="lab">Wide BT Roads</div></div>
            <div><div className="num">389</div><div className="lab">Numbered Plots</div></div>
            <div><div className="num">150 / 200 / 300</div><div className="lab">Sq. Yd. Sizes</div></div>
            <div><div className="num">100%</div><div className="lab">Vaastu Compliant</div></div>
          </Reveal>
        </div>
      </section>

      {/* WHY */}
      <section className="pad why-bg" id="why">
        <div className="wrap">
          <Reveal className="head-block">
            <div className="eyebrow">Why Veda's Valley</div>
            <h2>Built on the fundamentals that matter</h2>
          </Reveal>
          <Reveal className="why-grid" stagger>
            {WHY.map(([n, title, desc]) => (
              <div className="why-card" key={n}>
                <span className="n">{n}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* INFRASTRUCTURE */}
      <section className="pad">
        <div className="wrap">
          <Reveal className="head-block">
            <div className="eyebrow">Infrastructure</div>
            <h2>What's actually being built on site</h2>
          </Reveal>
          <Reveal className="infra-grid" stagger>
            {INFRA_CARDS.map(([title, desc, note], i) => (
              <div
                className="infra-card"
                key={title}
                onClick={() => openLightbox(title, note)}
              >
                <div className="illus-tag">Illustrative</div>
                <div className="bg">
                  <img
                    src={[PHOTO.infraRoads, PHOTO.infraGreen, PHOTO.infraUtil, PHOTO.infraCommunity][i % 4]}
                    alt={title}
                    loading="lazy"
                  />
                </div>
                <div className="grad"></div>
                <div><h3>{title}</h3><p>{desc}</p></div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* LOCATION MAP */}
      <section className="pad" id="location">
        <div className="wrap">
          <Reveal className="head-block">
            <div className="eyebrow">Connectivity</div>
            <h2>Everywhere that matters, close by</h2>
          </Reveal>
          <div className="loc-flex">
            <svg viewBox="0 0 560 480" style={{ width: "100%", border: "1px solid var(--line)", borderRadius: 4, background: "#fff" }}>
              <rect width="560" height="480" fill="#FBFAF7" />
              <path d="M20 380 C 150 340 250 260 340 200 C 420 150 480 120 540 90" stroke="#7C1F2C" strokeWidth="5" fill="none" />
              <text x="270" y="235" fontSize="11" fill="#7C1F2C">NH-163 · Hyderabad–Warangal Highway</text>
              <g fontSize="10" fill="#0B2545">
                <circle cx="20" cy="380" r="6" fill="#0B2545" /><text x="30" y="384">Hyderabad</text>
                <circle cx="150" cy="330" r="5" fill="#1B4B91" /><text x="160" y="334">Uppal 'X' Road</text>
                <circle cx="340" cy="200" r="5" fill="#1B4B91" /><text x="350" y="204">Ghatkesar Junction</text>
                <circle cx="400" cy="175" r="6" fill="#7C1F2C" /><text x="410" y="179" fontWeight="600">Veda's Valley (Ammanabole)</text>
                <circle cx="430" cy="150" r="4" fill="#0B2545" /><text x="440" y="154">Aleru Rly. Stn.</text>
                <circle cx="450" cy="120" r="4" fill="#0B2545" /><text x="460" y="124">Raigiri</text>
                <circle cx="470" cy="95" r="4" fill="#0B2545" /><text x="480" y="99">Yadadri Gutta</text>
                <circle cx="500" cy="70" r="4" fill="#0B2545" /><text x="440" y="60">Kolanpaka Jain Temple</text>
                <circle cx="230" cy="255" r="4" fill="#0B2545" /><text x="150" y="270">Infosys / IT Hub</text>
                <circle cx="200" cy="290" r="4" fill="#0B2545" /><text x="120" y="305">AIMS Medical University</text>
                <circle cx="440" cy="230" r="4" fill="#0B2545" /><text x="450" y="245">Jeedikal Temple</text>
                <circle cx="380" cy="260" r="4" fill="#0B2545" /><text x="300" y="280">Surendrapuri</text>
                <circle cx="540" cy="90" r="5" fill="#4A4F58" /><text x="490" y="80">Bibi Nagar Rly Hub</text>
              </g>
              <text x="20" y="460" fontSize="9" fill="#999">Schematic route diagram — not to scale. Reference: PR Infra Developers brochure route map.</text>
            </svg>
            <ul className="highlight-list">
              {HIGHLIGHTS.map((h) => <li key={h}>{h}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* LOCATION CAROUSEL */}
      <section className="pad" style={{ background: "var(--cream-deep)", paddingTop: 0 }}>
        <div className="wrap">
          <Reveal className="head-block" style={{ marginBottom: 30 }}>
            <div className="eyebrow">Around Veda's Valley</div>
            <h2 style={{ fontSize: "1.9rem" }}>A neighbourhood with real landmarks</h2>
          </Reveal>
          <Reveal className="carousel" stagger>
            {LOCATION_CARDS.map((c) => (
              <div className="loc-card" key={c.name}>
                <div className="visual">
                  <img
                    src={
                      {
                        "Yadadri Gutta": PHOTO.locYadadri,
                        "Aleru": PHOTO.locAleru,
                        "NH-163": PHOTO.locNH163,
                        "Kolanpaka Jain Temple": PHOTO.locKolanpaka,
                        "Jeedikal Temple": PHOTO.locJeedikal,
                        "Hyderabad": PHOTO.locHyderabad,
                        "IT Hub / Infosys": PHOTO.locITHub,
                      }[c.name] || PHOTO.locHyderabad
                    }
                    alt={c.name}
                    loading="lazy"
                  />
                  <div className="illus-tag" style={{ fontSize: "0.58rem", padding: "4px 8px" }}>Illustrative</div>
                </div>
                <div className="body"><h4>{c.name}</h4><p>{c.desc}</p></div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* AMENITIES */}
      <section className="pad" id="amenities">
        <div className="wrap">
          <Reveal className="head-block center">
            <div className="eyebrow">Amenities</div>
            <h2>Everyday life, built in</h2>
          </Reveal>
          <Reveal className="amenity-grid" stagger>
            {AMENITIES.map((a) => (
              <div className="amenity-card" key={a}>
                <svg viewBox="0 0 40 40" style={{ width: 38, height: 38, margin: "0 auto 14px" }}>
                  <circle cx="20" cy="20" r="16" fill="none" stroke="#7C1F2C" strokeWidth="2" />
                </svg>
                <h4>{a}</h4>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* GALLERY */}
      <section className="pad" id="gallery" style={{ background: "var(--cream-deep)" }}>
        <div className="wrap">
          <Reveal className="head-block">
            <div className="eyebrow">Gallery</div>
            <h2>Project, layout, location, lifestyle</h2>
          </Reveal>
          <Reveal className="gallery" stagger>
            <div
              className="gallery-item"
              onClick={() =>
                openLightbox(
                  "Approved Layout",
                  "This is the official DTCP-approved layout diagram from the PR brochure (T.L.P. No. 202/2022/H). See the full brochure for exact plot numbers and dimensions.",
                  "/vedas-valley-layout-plan.jpg"
                )
              }
            >
              <div className="actual-tag">Actual Layout Reference</div>
              <div className="gg"></div><div className="label">Approved Layout</div>
              <img src="/vedas-valley-layout-plan.jpg" alt="DTCP approved layout plan — Veda's Valley" loading="lazy" />
            </div>
            <div className="gallery-item" onClick={() => openLightbox("Land & Site", "Illustrative visual of the open site before development. Actual site photography to be added.")}>
              <div className="illus-tag" style={{ fontSize: "0.6rem" }}>Illustrative</div>
              <div className="gg"></div><div className="label">Land / Site</div>
              <img src={PHOTO.land} alt="Open land / site" loading="lazy" />
            </div>
            <div className="gallery-item" onClick={() => openLightbox("Development in Progress", "Illustrative visual of infrastructure development. Actual construction photography to be added.")}>
              <div className="illus-tag" style={{ fontSize: "0.6rem" }}>Illustrative</div>
              <div className="gg"></div><div className="label">Development</div>
              <img src={PHOTO.development} alt="Development in progress" loading="lazy" />
            </div>
            <div className="gallery-item" onClick={() => openLightbox("Lifestyle", "Illustrative lifestyle visual representing life within the community.")}>
              <div className="illus-tag" style={{ fontSize: "0.6rem" }}>Illustrative</div>
              <div className="gg"></div><div className="label">Lifestyle</div>
              <img src={PHOTO.lifestyle} alt="Community lifestyle" loading="lazy" />
            </div>
            <div
              className="gallery-item"
              onClick={() =>
                openLightbox(
                  "Route Map",
                  "This is the actual location route map from the PR brochure, showing NH-163, Aleru, Yadadri Gutta and surrounding landmarks.",
                  "/vedas-valley-route-map.jpg"
                )
              }
            >
              <div className="actual-tag">Actual Route Reference</div>
              <div className="gg"></div><div className="label">Location Map</div>
              <img src="/vedas-valley-route-map.jpg" alt="Route map to Veda's Valley from Hyderabad" loading="lazy" />
            </div>
            <div className="gallery-item" onClick={() => openLightbox("Architecture", "Illustrative visual of home architecture styles envisioned for the community.")}>
              <div className="illus-tag" style={{ fontSize: "0.6rem" }}>Illustrative</div>
              <div className="gg"></div><div className="label">Architecture</div>
              <img src={PHOTO.architecture} alt="Home architecture" loading="lazy" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROJECTS MARQUEE — "how we build", all stages/projects kept running */}
      <section className="pad marquee-section" id="projects">
        <div className="wrap">
          <Reveal className="head-block center">
            <div className="eyebrow">How We Build</div>
            <h2>Every stage of Veda's Valley, in one running showcase</h2>
            <p>A continuous look at the project — land, roads, utilities, landscaping and community spaces — photo and video, all in one place.</p>
          </Reveal>
        </div>
        <div className="marquee-wrap">
          <div className="marquee-track">
            {[...PROJECTS, ...PROJECTS].map((p, i) => (
              <div
                className="marquee-card"
                key={`${p.title}-${i}`}
                onClick={() => openProject(p, MARQUEE_PHOTOS[i % MARQUEE_PHOTOS.length])}
              >
                <img src={MARQUEE_PHOTOS[i % MARQUEE_PHOTOS.length]} alt={p.title} loading="lazy" />
                <div className="grad"></div>
                <div className="illus-tag" style={{ fontSize: "0.58rem", padding: "4px 8px" }}>Illustrative</div>
                <div
                  className="status-pill"
                  style={{
                    color: p.status === "completed" ? "#1B4B91" : "#7C1F2C",
                    background: p.status === "completed" ? "rgba(27,75,145,0.18)" : "rgba(124,31,44,0.18)",
                  }}
                >
                  {p.status === "completed" ? "Completed" : "Running"}
                </div>
                {p.type === "video" && <div className="mini-play"></div>}
                <div className="mc-cap">
                  <span className="mc-tag">{p.tag}</span>
                  <h4>{p.title}</h4>
                  <span className="mc-more">See more about this project →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VIDEO CAROUSEL */}
      <section className="pad">
        <div className="wrap">
          <Reveal className="head-block">
            <div className="eyebrow">Experience the Vision</div>
            <h2>Watch the story of Veda's Valley</h2>
          </Reveal>
          <Reveal className="vcarousel" stagger>
            {VIDEO_CARDS.map(([title, note], i) => (
              <div className="vcard" key={title} onClick={() => openLightbox(title, note)}>
                <div className="illus-tag" style={{ fontSize: "0.6rem" }}>Illustrative</div>
                <img
                  src={[PHOTO.aerialDev, PHOTO.modernArch, PHOTO.communityLife, PHOTO.roadInfra, PHOTO.greenCommunity][i % 5]}
                  alt={title}
                  loading="lazy"
                />
                <div className="grad"></div>
                <div className="mini-play"></div>
                <div className="cap"><h4>{title}</h4></div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="cta" id="enquire">
        <div className="wrap">
          <div className="eyebrow" style={{ color: "#fff" }}>Get in touch</div>
          <h2>Let's find your plot at Veda's Valley</h2>
          <p>ఈ రోజు పెట్టుబడి – రేపటి రాబడి.</p>
          <form className="cta-form" onSubmit={sendEnquiry}>
            <input type="text" placeholder="Your name" required />
            <input type="tel" placeholder="Phone number" required />
            <button type="submit" className="btn btn-maroon">Send Enquiry</button>
          </form>
          <div className="contact-buttons">
            <a href="tel:8520842200" className="contact-btn">
              <span className="contact-btn-ic">📞</span> Call Now
            </a>
            <a href="https://wa.me/918520842200" target="_blank" rel="noreferrer" className="contact-btn">
              <span className="contact-btn-ic">💬</span> WhatsApp
            </a>
            <a href="mailto:prinfraadevelopers@gmail.com" className="contact-btn">
              <span className="contact-btn-ic">✉️</span> Email
            </a>
            <button type="button" className="contact-btn" onClick={openBrochureModal}>
              <span className="contact-btn-ic">📄</span> Download Brochure
            </button>
          </div>
          <p style={{ marginTop: 24, fontFamily: "Inter", fontStyle: "normal", fontSize: "0.85rem", opacity: 0.85 }}>
            Or call <b>A. Pandu (CMD)</b> directly on <b>85208 42200</b>
          </p>

          <div className="cta-map-panel">
            <div className="cta-map-embed">
              <iframe
                title="Veda's Valley — Ammanabole Location"
                src="https://www.google.com/maps?q=Ammanabole+Village,+Motakondur+Mandal,+Yadadri+Bhuvanagiri,+Telangana&output=embed"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
            <div className="cta-map-scroll">
              <div className="cta-map-scroll-track">
                {[...LOCATION_CARDS, ...LOCATION_CARDS].map((c, i) => (
                  <div className="cta-map-scroll-item" key={`${c.name}-${i}`}>
                    <b>{c.name}</b>
                    <span>{c.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="vv-footer">
        <div className="wrap">
          <div className="foot-grid">
            <div>
              <h5>PR Infra Developers</h5>
              <p>P.No. 24, Sarada Complex, Co-Op Bank Colony,<br />Nagole Petrol Bunk Back Side, Bandlaguda Road,<br />Nagole, Hyderabad – 500068</p>
            </div>
            <div>
              <h5>Contact</h5>
              <a href="tel:8520842200">85208 42200 — A. Pandu (CMD)</a>
              <a href="mailto:prinfraadevelopers@gmail.com">prinfraadevelopers@gmail.com</a>
            </div>
            <div>
              <h5>Project</h5>
              <p>Veda's Valley<br />Ammanabole Vill, Motakondur Mdl,<br />Yadadri Bhuvanagiri Dist.</p>
              <p style={{ marginTop: 8 }}>T.L.P. No. 202/2022/H</p>
            </div>
            <div>
              <h5>Explore</h5>
              <a href="#projects">Our Projects</a>
              <a href="#location">Location</a>
              <a href="#amenities">Amenities</a>
              <a href="#gallery">Gallery</a>
            </div>
          </div>
          <div className="foot-bottom">
            <span>© 2026 PR Infra Developers. All rights reserved.</span>
            <span>DTCP Approved · RERA Approved Layout</span>
          </div>
        </div>
      </footer>

      {/* LIGHTBOX / PROJECT DETAIL */}
      <div className={`lightbox${lightbox ? " open" : ""}`} onClick={(e) => e.target.classList.contains("lightbox") && closeLightbox()}>
        <div className="lightbox-close" onClick={closeLightbox}>&times;</div>
        <div className="lightbox-inner">
          <div className="lightbox-media">
            {lightbox?.img && (
              <img src={lightbox.img} alt={lightbox?.title} loading="lazy" style={{ width: "100%", borderRadius: 4, marginBottom: 16 }} />
            )}
            <div className="lightbox-note">
              {activeProject && (
                <div
                  className="status-pill"
                  style={{
                    display: "inline-block",
                    marginBottom: 8,
                    color: lightbox.status === "completed" ? "#1B4B91" : "#7C1F2C",
                    background: lightbox.status === "completed" ? "rgba(27,75,145,0.18)" : "rgba(124,31,44,0.18)",
                  }}
                >
                  {lightbox.status === "completed" ? "Completed" : "Running"}
                </div>
              )}
              {lightbox?.tag && <span className="mc-tag" style={{ display: "block", marginBottom: 4 }}>{lightbox.tag}</span>}
              <b>{lightbox?.title}</b>
              <span>{lightbox?.note}</span>
              {activeProject && (
                <a href="#enquire" className="btn btn-maroon" style={{ marginTop: 16, display: "inline-block", padding: "10px 18px", fontSize: "0.72rem" }} onClick={closeLightbox}>
                  Enquire About This Project
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* DOWNLOAD BROCHURE MODAL */}
      <div
        className={`brochure-modal${brochureOpen ? " open" : ""}`}
        onClick={(e) => e.target.classList.contains("brochure-modal") && closeBrochureModal()}
      >
        <div className="brochure-modal-inner">
          <div className="brochure-modal-close" onClick={closeBrochureModal}>&times;</div>

          {brochureStep === "form" ? (
            <>
              <div className="eyebrow">Veda's Valley</div>
              <h3>Get the Brochure</h3>
              <p className="brochure-modal-sub">
                Share your details and we'll send your enquiry straight to our WhatsApp —
                your download will start right away.
              </p>
              <form className="brochure-form" onSubmit={handleBrochureSubmit}>
                <input
                  type="text"
                  placeholder="Your name"
                  value={brochureForm.name}
                  onChange={(e) => setBrochureForm((f) => ({ ...f, name: e.target.value }))}
                  required
                />
                <input
                  type="tel"
                  placeholder="WhatsApp / phone number"
                  value={brochureForm.phone}
                  onChange={(e) => setBrochureForm((f) => ({ ...f, phone: e.target.value }))}
                  required
                />
                {brochureError && <div className="brochure-form-error">{brochureError}</div>}
                <button type="submit" className="btn btn-maroon">
                  Send &amp; Download Brochure
                </button>
              </form>
              <p className="brochure-modal-note">
                By continuing, a WhatsApp chat with PR Infra Developers will open with your
                details, and the brochure PDF will download to your device.
              </p>
            </>
          ) : (
            <div className="brochure-success">
              <div className="brochure-success-icon">✓</div>
              <h3>Thank you, {brochureForm.name.trim().split(" ")[0] || "there"}!</h3>
              <p>
                Your brochure download has started. We've also opened WhatsApp with your
                details so our team can follow up on the right plot for you.
              </p>
              <div className="brochure-success-actions">
                <button type="button" className="btn btn-outline" onClick={triggerBrochureDownload}>
                  Download again
                </button>
                <button type="button" className="btn btn-maroon" onClick={closeBrochureModal}>
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
