import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Header";
import Hero from "./Hero";
import Logo from "./Logo";
import { useScrollTo } from "./useScrollTo";
import type { ScrollTarget } from "./useScrollTo";
import { lazy, Suspense } from "react";
import LenisScroller from "./LenisScroller";
const About = lazy(() => import("./About"));
const Work = lazy(() => import("./Work"));
const ProductionLogo = lazy(() => import("./ProductionLogo"));
const ShortsPromotion = lazy(() => import("./ShortsPromotion"));
const Contact = lazy(() => import("./Contact"));
const Footer = lazy(() => import("./Footer"));
const Munai = lazy(() => import("./Munai"));
const Host = lazy(() => import("./Host"));
const Director = lazy(() => import("./Director"));
const CreativeProducer = lazy(() => import("./CreativeProducer"));
const Accelerator = lazy(() => import("./Accelerator"));
const Originals = lazy(() => import("./Originals"));
const CinemaChannels = lazy(() => import("./Cinemachannels"));
const NowPromoting = lazy(() => import("./NowPromoting"));
import SectionDivider from "./Sectiondivider";
import CinemaNavigator from "./RotaryNavigator";

/* Below-the-fold sections: each loads on its own (no single page-wide loading gate),
   and only after the hero has painted, so they don't compete with it for bandwidth. */
function Deferred({ show, children }: { show: boolean; children: ReactNode }) {
  const placeholder = <div style={{ minHeight: "60vh", background: "#05080e" }} />;
  if (!show) return placeholder;
  return <Suspense fallback={placeholder}>{children}</Suspense>;
}

/* Mobile spacing: tightens the stacked section padding and divider gaps on phones.
   Spacing only (padding / margin / min-height): no colours, type or layout changes.
   `html body` prefix outranks each component's own single-class rules. */
const MOBILE_SPACING_CSS = `
@media (max-width: 768px) {
  html body .cp-ab-section,
  html body .cc-section,
  html body .hst-section,
  html body .dir-section,
  html body .cpcp-section,
  html body .ibs-comic-section,
  html body .ibs-sh-section,
  html body .cp-work-section,
  html body .cp-prod-section,
  html body .cp-bk-section { padding-top: 36px; padding-bottom: 40px; }
  html body .cp-sp-section { padding-top: 36px; }
  html body .cp-slide-panel { padding-bottom: 32px; }

  html body .cp-ab-section,
  html body .cp-work-section,
  html body .cp-bk-section { min-height: 0; }

  html body .cc-panel { min-height: 0; }
  html body .cpcp-cards-grid { margin-top: 28px; }

  html body .acc-wrapper { padding-bottom: 36px; }
  html body .acc-hero-parallax { padding-top: 44px; padding-bottom: 40px; min-height: 0; }
  html body .acc-mission-hub { padding-top: 24px; padding-bottom: 32px; margin-bottom: 24px; }
  html body .acc-legacy-reel { padding-top: 44px; padding-bottom: 44px; }
  html body .acc-reel-title { margin-bottom: 28px; }

  html body .ibs-iv-block { margin-bottom: 48px; }
  html body .cp-work-shadow .ibs-sh-section { padding-top: 56px; padding-bottom: 0; }

  html body .cp-ft-footer { padding-top: 48px; }
}
`;

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [showRest, setShowRest] = useState<boolean>(false);

  // Start loading the rest of the page once the hero is on screen and the browser is idle
  useEffect(() => {
    let idle: number | undefined;
    let timer: number | undefined;
    const go = () => setShowRest(true);
    const raf = requestAnimationFrame(() => {
      if (typeof window.requestIdleCallback === "function") idle = window.requestIdleCallback(go, { timeout: 800 });
      else timer = window.setTimeout(go, 200);
    });
    return () => {
      cancelAnimationFrame(raf);
      if (idle !== undefined) window.cancelIdleCallback(idle);
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, []);
  const { scrollToSection, homeRef, aboutRef, workRef, contactRef, promotionsRef, productionsRef, originalsRef } = useScrollTo();
  const refs = { homeRef, aboutRef, workRef, contactRef, promotionsRef, productionsRef, originalsRef };
  const repoBasename = "/";

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "auto";
  }, [isMenuOpen]);

  const handleScrollRequest = (target: ScrollTarget): void => {
    setIsMenuOpen(false);
    scrollToSection(target);
  };

  return (
    <LenisScroller>
      <style>{MOBILE_SPACING_CSS}</style>
      <Router basename={repoBasename}>
      <style>{`
        .fci-heading-block {
          background: #000;
          padding: 72px clamp(20px, 6%, 60px) 64px;
          display: flex; flex-direction: column;
          align-items: center; text-align: center;
          position: relative;
        }
        .fci-heading-block::before {
          content: '';
          position: absolute; top: 0; left: 8%; right: 8%;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(253,224,71,0.12) 50%, transparent);
        }
        .fci-name-display {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(2.8rem, 7.5vw, 7rem);
          font-weight: 400; letter-spacing: clamp(4px, 1vw, 10px);
          color: #fff; line-height: 0.92; margin: 0 0 16px;
        }
        .fci-roles-row {
          display: flex; align-items: center;
          flex-wrap: wrap; justify-content: center;
        }
        .fci-role {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(0.9rem, 2.2vw, 1.5rem);
          letter-spacing: clamp(3px, 0.6vw, 6px);
          color: rgba(255,255,255,0.4); text-transform: uppercase; white-space: nowrap;
        }
        .fci-role-dot {
          color: #fde047; margin: 0 clamp(8px, 1.2vw, 16px);
          opacity: 0.55; font-size: 1.1rem;
        }
        .fci-sub-item {
          font-family: 'Inter', sans-serif;
          font-size: clamp(0.48rem, 1.2vw, 0.6rem);
          font-weight: 400; letter-spacing: 4px;
          color: rgba(255,255,255,0.25); text-transform: uppercase; white-space: nowrap;
        }
        .fci-sub-sep {
          color: rgba(50,197,244,0.4);
          margin: 0 clamp(6px, 1vw, 14px); font-size: 0.5rem;
        }
        .fci-heading-rule {
          width: clamp(80px, 20%, 180px); height: 1px;
          background: linear-gradient(90deg, transparent, rgba(253,224,71,0.35), rgba(50,197,244,0.2), transparent);
          margin-top: 22px;
        }

        @media (max-width: 600px) {
          .fci-heading-block { padding: 52px 16px 48px; }
        }
      `}</style>

      <CinemaNavigator refs={refs} />

      <Suspense fallback={<div style={{ minHeight: "100vh", background: "#05080e" }} />}>
        <Routes>
        <Route
          path="/"
          element={
            <>
              {/* ══ HOME / HERO ══ */}
              <div className="App" id="home" ref={homeRef}>
                <Header
                  onScrollRequest={handleScrollRequest}
                  refs={refs}
                  isMenuOpen={isMenuOpen}
                  setIsMenuOpen={setIsMenuOpen}
                />
                <Logo />
                <Hero onScrollRequest={handleScrollRequest} />
              </div>

              {/* ════════════ ACT I — THE FACE: Abishek on screen ════════════ */}
              <SectionDivider variant="timecode" label="ACT I — THE FACE" index={1} />
              <section id="about" ref={aboutRef}>
                <Deferred show={showRest}><About /></Deferred>
              </section>

              <SectionDivider variant="filmstrip" label="CINEMA CHANNELS" />
              <section id="channels">
                <Deferred show={showRest}><CinemaChannels /></Deferred>
              </section>

              <SectionDivider variant="scanline" label="HOST" index={3} />
              <section id="host">
                <Deferred show={showRest}><Host /></Deferred>
              </section>

              {/* ════════════ ACT II — PRODUCTIONS: making films ════════════ */}
              <div ref={productionsRef}><SectionDivider variant="timecode" label="ACT II — PRODUCTIONS" index={4} /></div>
              <section id="director">
                <Deferred show={showRest}><Director /></Deferred>
              </section>

              <SectionDivider variant="marquee" label="CINEMAPAYYAN • CREATIVE PRODUCER" />
              <section id="producer">
                <Deferred show={showRest}><CreativeProducer /></Deferred>
              </section>

              {/* ════════════ ACT III — PROMOTIONS: the agency ════════════ */}
              <div ref={promotionsRef}><SectionDivider variant="timecode" label="ACT III — PROMOTIONS" index={6} /></div>
              <section id="accelerator">
                <Deferred show={showRest}><Accelerator /></Deferred>
              </section>

              <SectionDivider variant="scanline" label="NOW PROMOTING" index={7} />
              <section id="now-promoting">
                <Deferred show={showRest}><NowPromoting /></Deferred>
              </section>

              <SectionDivider variant="filmstrip" label="FINISHED PROJECTS" />
              <section id="work" ref={workRef}>
                <Deferred show={showRest}><Work /></Deferred>
              </section>

              <SectionDivider variant="scanline" label="SHORTS PROMOTION" index={9} />
              <section id="shorts">
                <Deferred show={showRest}><ShortsPromotion /></Deferred>
              </section>

              <SectionDivider variant="slash" label="TIE-UP PARTNERS" index={10} />
              <section id="partners">
                <Deferred show={showRest}><ProductionLogo /></Deferred>
              </section>

              {/* ════════════ ACT IV — ORIGINALS: Cinemapayyan's own IPs ════════════ */}
              <div ref={originalsRef}><SectionDivider variant="timecode" label="ACT IV — ORIGINALS" index={11} /></div>
              <section id="originals">
                <Deferred show={showRest}><Originals /></Deferred>
              </section>

              {/* ════════════ FINALE ════════════ */}
              <SectionDivider variant="slash" label="BOOK A SESSION" index={12} />
              <section id="contact" ref={contactRef}>
                <Deferred show={showRest}><Contact /></Deferred>
              </section>

              {/* ══ FOOTER ══ */}
              <SectionDivider variant="slash" label="FIN" index={13} />
              <Deferred show={showRest}><Footer /></Deferred>
            </>
          }
        />

        <Route path="/munai" element={<Munai />} />
      </Routes>
      </Suspense>
    </Router>
    </LenisScroller>
  );
}

export default App;