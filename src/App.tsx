import { useState, useEffect } from "react";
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
const InkbloodAndShadows = lazy(() => import("./Inkbloodandshadows"));
const CinemaChannels = lazy(() => import("./Cinemachannels"));
const NowPromoting = lazy(() => import("./NowPromoting"));
import SectionDivider from "./Sectiondivider";
import CinemaNavigator from "./RotaryNavigator";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const { scrollToSection, homeRef, aboutRef, workRef, contactRef, promotionsRef } = useScrollTo();
  const refs = { homeRef, aboutRef, workRef, contactRef, promotionsRef };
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

              {/* ══ ABOUT ══ */}
              <SectionDivider variant="timecode" label="CUT TO — ABOUT" index={1} />
              <section id="about" ref={aboutRef}>
                <About />
              </section>

              {/* ══ CINEMA CHANNELS — VJ + Open Pannaa + RJ unified ══ */}
              <SectionDivider variant="filmstrip" label="CINEMA CHANNELS" />
              <section id="channels">
                <CinemaChannels />
              </section>

              {/* ══ HOST ══ */}
              <SectionDivider variant="scanline" label="HOST" />
              <section id="host">
                <Host />
              </section>

              {/* ══ DIRECTOR ══ */}
              <SectionDivider variant="scanline" label="DIRECTOR" index={5} />
              <section id="director">
                <Director />
              </section>

              {/* ══ CREATIVE PRODUCER ══ */}
              <SectionDivider variant="marquee" label="CINEMAPAYYAN • CREATIVE PRODUCER" />
              <section id="producer" ref={promotionsRef}>
                <CreativeProducer />
              </section>

              {/* ══ ACCELERATOR ══ */}
              <SectionDivider variant="timecode" label="THE ACCELERATOR" index={7} />
              <section id="accelerator">
                <Accelerator />
              </section>

              {/* ══ INKBLOOD & SHADOWS ══ */}
              <SectionDivider variant="reel" label="INKBLOOD & SHADOWS" />
              <section id="inkblood">
                <InkbloodAndShadows />
              </section>

              {/* ══ SHORTS PROMOTION ══ */}
              <SectionDivider variant="scanline" label="SHORTS PROMOTION" index={11} />
              <section id="shorts">
                <ShortsPromotion />
              </section>

              {/* ══ NOW PROMOTING ══ */}
              <SectionDivider variant="timecode" label="NOW PROMOTING" index={12} />
              <section id="now-promoting">
                <NowPromoting />
              </section>

              {/* ══ FINISHED PROJECTS ══ */}
              <SectionDivider variant="filmstrip" label="FINISHED PROJECTS" />
              <section id="work" ref={workRef}>
                <Work />
              </section>

              {/* ══ TIE-UP PARTNERS ══ */}
              <SectionDivider variant="slash" label="TIE-UP PARTNERS" index={9} />
              <section id="partners">
                <ProductionLogo />
              </section>

              {/* ══ CONTACT ══ */}
              <SectionDivider variant="timecode" label="BOOK A SESSION" index={13} />
              <section id="contact" ref={contactRef}>
                <Contact />
              </section>

              {/* ══ FOOTER ══ */}
              <SectionDivider variant="slash" label="FIN" index={14} />
              <Footer />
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