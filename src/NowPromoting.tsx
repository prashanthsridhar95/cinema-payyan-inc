import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Images } from "./assets/assets";
import { IBS_CSS } from "./inkbloodStyles";
import { APPA_KUTTY_REEL } from "./promoData";
import injiVellamPreview from "./assets/InjiVellamPreview.mp4"; // first 10s of the special, muted
import ivThumb from "./assets/InjiVellamThumb.webp"; // YouTube thumbnail, re-encoded (231 KB → 63 KB)
import appaKuttyPreview from "./assets/AppaKuttyPreview.mp4"; // first 10s of the reel, letterbox cropped, muted
import akPoster from "./assets/AppaKuttyPoster.webp"; // clean frame from the reel (no baked-in play icon)

const INJI_VELLAM_YT_ID = "JBbqC0X4_wY";
const INJI_VELLAM_YT_URL = `https://www.youtube.com/watch?v=${INJI_VELLAM_YT_ID}`;

const NP_CSS = `
  .np-section-title { margin-bottom: 0; }
  .np-intro {
    font-family: 'Inter', sans-serif; font-size: clamp(0.8rem, 1.2vw, 0.95rem);
    font-weight: 300; color: rgba(255,255,255,0.5); line-height: 1.8;
    max-width: 560px; margin: 22px auto 0;
  }
  .np-feature-title { font-size: clamp(2.4rem, 6vw, 4.6rem); }
  .np-feature:last-child { margin-bottom: 0; }
  .np-cover-link { display: block; position: relative; }
  .np-cover-wrap { aspect-ratio: 640/268 !important; }
  .np-grid-wide { grid-template-columns: 1.3fr 1fr !important; }
  @media (max-width: 900px) { .np-grid-wide { grid-template-columns: 1fr !important; } }
  .np-cover-wrap .ibs-bts-img { object-position: center; display: block; }
  .np-cover-link:hover .ibs-iv-scan { transform: scaleX(1); }
  .np-status {
    position: absolute; bottom: 14px; right: 14px; z-index: 11;
    font-family: 'Bebas Neue', sans-serif; font-size: 0.85rem; letter-spacing: 3px;
    color: #000; background: #32c5f4; padding: 4px 10px;
  }
  .np-cover-col { width: 100%; }
`;

const NowPromoting: React.FC = () => {
  const [ivPlaying, setIvPlaying] = useState(false);
  // Hover preview — same as the other video cards: muted loop plays on hover, pauses on leave
  const ivVideoRef = useRef<HTMLVideoElement>(null);
  const onIvEnter = () => { const v = ivVideoRef.current; if (v) { v.muted = true; v.play().catch(() => {}); } };
  const onIvLeave = () => { ivVideoRef.current?.pause(); };
  const akVideoRef = useRef<HTMLVideoElement>(null);
  const onAkEnter = () => { const v = akVideoRef.current; if (v) { v.muted = true; v.play().catch(() => {}); } };
  const onAkLeave = () => { akVideoRef.current?.pause(); };

  return (
    <>
      <style>{IBS_CSS}</style>
      <style>{NP_CSS}</style>

      <section className="ibs-comic-section">
        <div className="ibs-comic-ambient" />
        <div className="ibs-comic-cool-accent" />

        <div className="ibs-comic-inner">

          <header className="ibs-comic-header" style={{ marginBottom: "clamp(64px, 9vw, 100px)" }}>
            <div className="ibs-comic-pre">
              <div className="ibs-comic-pre-line" />
              <span className="ibs-comic-pre-text">CINEMAPAYYAN · PROMOTIONAL PARTNER</span>
              <div className="ibs-comic-pre-line" />
            </div>
            <motion.h2
              className="ibs-comic-title np-section-title"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              NOW <span className="ibs-comic-title-yellow">PROMOTING</span>
            </motion.h2>
            <p className="np-intro">The campaigns on our desk right now — one on its way to theatres, one already in them.</p>
          </header>

        {/* ════ 01 — INJI VELLAM (upcoming) ════ */}
        <div className="ibs-iv-block np-feature">
          <header className="ibs-comic-header">
            <div className="ibs-comic-pre">
              <div className="ibs-comic-pre-line" />
              <span className="ibs-comic-pre-text">01 — UPCOMING · JAN 2027</span>
              <div className="ibs-comic-pre-line" />
            </div>
            <motion.h2
              className="ibs-comic-title np-feature-title"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              INJI VELLAM <span className="ibs-comic-title-cyan">MUSICAL</span>{" "}
              <span className="ibs-comic-title-yellow">SPECIAL</span>
            </motion.h2>
            <div className="ibs-comic-rule" />
          </header>

          {/* Promo video */}
          <div className="ibs-bts-wrap">
            <div className="ibs-bts-container">
              {!ivPlaying && (
                <div className="ibs-bts-badge">
                  <div className="ibs-bts-badge-dot" />
                  <span>THE SPECIAL</span>
                </div>
              )}
              <div className="ibs-bts-img-wrap ibs-iv-video" onMouseEnter={onIvEnter} onMouseLeave={onIvLeave}>
                {ivPlaying ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${INJI_VELLAM_YT_ID}?autoplay=1&rel=0&playsinline=1`}
                    title="Konjam Inji, Konjam Vellam, Naraya Music — Alexander Babu"
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                  />
                ) : (
                  <button
                    type="button"
                    className="ibs-iv-play"
                    onClick={() => setIvPlaying(true)}
                    aria-label="Play the Inji Vellam musical special"
                  >
                    <video
                      ref={ivVideoRef}
                      src={injiVellamPreview}
                      poster={ivThumb}
                      className="ibs-bts-img"
                      muted
                      loop
                      playsInline
                      preload="none"
                      aria-hidden="true"
                    />
                    <div className="ibs-bts-vignette" />
                    <span className="ibs-iv-scan" />
                  </button>
                )}
              </div>
              <div className="ibs-bts-corner ibs-bts-corner-tl" />
              <div className="ibs-bts-corner ibs-bts-corner-br" />
            </div>
          </div>

          <div className="ibs-comic-grid">
            {/* Poster */}
            <div className="ibs-book-wrap">
              <div className="ibs-comic-sheet ibs-iv-sheet">
                <img
                  loading="lazy" decoding="async"
                  src={Images.InjiVellamPoster}
                  alt="Inji Vellam poster — Vijay Sethupathi and Sai Pallavi, a Mani Ratnam film"
                  className="ibs-comic-sheet-img"
                />
                <div className="ibs-issue-tag">JAN 2027</div>
              </div>
            </div>

            {/* Copy */}
            <aside className="ibs-vision-card">
              <div className="ibs-vision-pre">
                <div className="ibs-vision-pre-line" />
                <span className="ibs-vision-pre-text">PROMOTIONAL PARTNER</span>
              </div>
              <h3 className="ibs-vision-title ibs-iv-title">KONJAM INJI, KONJAM VELLAM</h3>
              <div className="ibs-vision-rule" />
              <p className="ibs-vision-lead">
                A new musical special on the music of Inji Vellam — and Alexander
                Babu's first-ever sit-down special.
              </p>
              <p className="ibs-vision-body">
                Cinemapayyan is the promotional partner for <strong>Inji Vellam</strong>,
                a <strong>Mani Ratnam</strong> film starring <strong>Vijay Sethupathi</strong>{" "}
                and <strong>Sai Pallavi</strong>, with music by <strong>A.R. Rahman</strong>.
                For the campaign, Abishek Raaja and Alexander Babu built a show that
                takes the film's soundtrack apart, one note at a time — part stand-up,
                part masterclass, all music. Konjam inji, konjam vellam, naraya music.
              </p>

              <p className="ibs-iv-meta">
                Lyca Productions · India Talkies · Madras Talkies<br />
                <b>Releasing Jan 2027</b>
              </p>

              <a
                href={INJI_VELLAM_YT_URL}
                target="_blank"
                rel="noreferrer"
                className="ibs-vision-cta"
              >
                <span>WATCH THE SPECIAL</span>
              </a>
            </aside>
          </div>
        </div>


          {/* ════ 02 — APPA KUTTY (released) ════ */}
          <div className="ibs-iv-block np-feature">
            <header className="ibs-comic-header">
              <div className="ibs-comic-pre">
                <div className="ibs-comic-pre-line" />
                <span className="ibs-comic-pre-text">02 — RELEASED</span>
                <div className="ibs-comic-pre-line" />
              </div>
              <motion.h2
                className="ibs-comic-title np-feature-title"
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                APPA <span className="ibs-comic-title-cyan">KUTTY</span>
              </motion.h2>
              <div className="ibs-comic-rule" />
            </header>

            <div className="ibs-comic-grid np-grid-wide">
              <div className="np-cover-col">
                <a
                  className="ibs-bts-container np-cover-link"
                  href={APPA_KUTTY_REEL.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Watch the Appa Kutty reel on Instagram"
                  onMouseEnter={onAkEnter}
                  onMouseLeave={onAkLeave}
                >
                  <div className="ibs-bts-badge">
                    <div className="ibs-bts-badge-dot" />
                    <span>THE REEL</span>
                  </div>
                  <div className="ibs-bts-img-wrap np-cover-wrap">
                    <video
                      ref={akVideoRef}
                      src={appaKuttyPreview}
                      poster={akPoster}
                      className="ibs-bts-img"
                      aria-label="Vijay Antony in the Appa Kutty promo reel"
                      muted loop playsInline preload="none"
                    />
                    <span className="ibs-iv-scan" />
                  </div>
                  <span className="np-status">RELEASED</span>
                  <div className="ibs-bts-corner ibs-bts-corner-tl" />
                  <div className="ibs-bts-corner ibs-bts-corner-br" />
                </a>
              </div>

              <aside className="ibs-vision-card">
                <div className="ibs-vision-pre">
                  <div className="ibs-vision-pre-line" />
                  <span className="ibs-vision-pre-text">PROMOTIONAL PARTNER</span>
                </div>
                <h3 className="ibs-vision-title ibs-iv-title">METHOD MANNAN VS. DANCE</h3>
                <div className="ibs-vision-rule" />
                <p className="ibs-vision-lead">
                  "Method Mannan" Vijay Antony wages war against dance, and Preethi Asrani
                  decides to go solo.
                </p>
                <p className="ibs-vision-body">
                  For the release of <strong>Appa Kutty</strong>, the Cinemapayyan promo team
                  put Vijay Antony on the dance floor. Idea by{" "}
                  <strong>Abishek Raaja</strong>, shot by Sachin, edited by Jeeva.
                </p>
                <p className="ibs-iv-meta">
                  Starring Vijay Antony · Preethi Asrani<br />
                  <b>Released</b>
                </p>
                <a
                  href={APPA_KUTTY_REEL.href}
                  target="_blank"
                  rel="noreferrer"
                  className="ibs-vision-cta"
                >
                  <span>WATCH THE REEL</span>
                </a>
              </aside>
            </div>
          </div>

        </div>
      </section>
    </>
  );
};

export default NowPromoting;
