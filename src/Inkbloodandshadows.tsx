import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Images, VideoAssets } from "./assets/assets";
import LazyVideo from "./LazyVideo";
import { IBS_CSS } from "./inkbloodStyles";

const INSTAGRAM_REEL = "https://www.instagram.com/reel/DJTP1Aiz1ps/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==";

const InkbloodAndShadows: React.FC = () => {
  const comicPages = [
    Images.ComicPag0,
    Images.ComicPag1,
    Images.ComicPag2,
    Images.ComicPag3,
    Images.ComicPag4,
    Images.ComicPag5,
    Images.ComicPag6,
    Images.ComicPag7,
  ];

  const [currentPage, setCurrentPage] = useState(0);
  const [ctaHovered, setCtaHovered]   = useState(false);
  const ctaVideoRef = useRef<HTMLVideoElement>(null);

  const paginate = (dir: number) => {
    const next = currentPage + dir;
    if (next >= 0 && next < comicPages.length) setCurrentPage(next);
  };

  const handleCtaEnter = () => {
    setCtaHovered(true);
    if (ctaVideoRef.current) {
      ctaVideoRef.current.currentTime = 0;
      ctaVideoRef.current.play().catch(() => {});
    }
  };
  const handleCtaLeave = () => {
    setCtaHovered(false);
    if (ctaVideoRef.current) ctaVideoRef.current.pause();
  };

  return (
    <>
      <style>{IBS_CSS}</style>

      {/* ══════════════════════════════════════
          COMIC SECTION
      ══════════════════════════════════════ */}
      <section className="ibs-comic-section">
        <div className="ibs-comic-ambient" />
        <div className="ibs-comic-cool-accent" />

        <div className="ibs-comic-inner">


          {/* Header */}
          <header className="ibs-comic-header">
            <div className="ibs-comic-pre">
              <div className="ibs-comic-pre-line" />
              <span className="ibs-comic-pre-text">CINEMAPAYYAN ORIGINALS</span>
              <div className="ibs-comic-pre-line" />
            </div>
            <motion.h1
              className="ibs-comic-title"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              RETRO <span className="ibs-comic-title-cyan">BTS</span>{" "}
              <span className="ibs-comic-title-yellow">COMIC</span>
            </motion.h1>
            <div className="ibs-comic-rule" />
          </header>

          {/* BTS Image */}
          <div className="ibs-bts-wrap">
            <div className="ibs-bts-container">
              <div className="ibs-bts-badge">
                <div className="ibs-bts-badge-dot" />
                <span>BEHIND THE SCENES</span>
              </div>
              <div className="ibs-bts-img-wrap">
                <img loading="lazy" decoding="async" src={Images.ComicCOverimg} alt="BTS" className="ibs-bts-img" />
                <div className="ibs-bts-vignette" />
              </div>
              <div className="ibs-bts-corner ibs-bts-corner-tl" />
              <div className="ibs-bts-corner ibs-bts-corner-br" />
            </div>
          </div>

          {/* Comic Grid */}
          <div className="ibs-comic-grid">

            {/* Book viewer */}
            <div className="ibs-book-wrap">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPage}
                  className="ibs-comic-sheet"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.25 }}
                >
                  <img loading="lazy" decoding="async"
                    src={comicPages[currentPage]}
                    alt="Comic Page"
                    className="ibs-comic-sheet-img"
                  />
                  <div className="ibs-issue-tag">ISSUE.{currentPage + 1}</div>
                </motion.div>
              </AnimatePresence>

              <div className="ibs-nav-bar">
                <button
                  className="ibs-nav-btn"
                  onClick={() => paginate(-1)}
                  disabled={currentPage === 0}
                >
                  <span>PREV</span>
                </button>
                <div className="ibs-dots-row">
                  {comicPages.map((_, i) => (
                    <span key={i} className={`ibs-dot${i === currentPage ? " active" : ""}`} />
                  ))}
                </div>
                <button
                  className="ibs-nav-btn"
                  onClick={() => paginate(1)}
                  disabled={currentPage === comicPages.length - 1}
                >
                  <span>NEXT</span>
                </button>
              </div>
            </div>

            {/* Vision card */}
            <aside className="ibs-vision-card">
              <div className="ibs-vision-pre">
                <div className="ibs-vision-pre-line" />
                <span className="ibs-vision-pre-text">CREATIVE VISION</span>
              </div>
              <h2 className="ibs-vision-title">THE VISION</h2>
              <div className="ibs-vision-rule" />
              <p className="ibs-vision-lead">
                Where the raw grit of cinema meets the electric pulse of ink — a
                tribute to the golden era of visual storytelling, reimagined panel by panel.
              </p>
              <p className="ibs-vision-body">
                Conceived and crafted by the creative force of{" "}
                <strong>Abishake Raja</strong>, every frame is a statement — bold
                lines, deeper meaning. The <strong>Cinema Payyan</strong>{" "}
                collective doesn't just make films; they leave marks. This is not
                a behind-the-scenes — it's a front-row seat to obsession.
              </p>

              {/* CTA with hover video preview */}
              <div
                className="ibs-vision-cta-wrap"
                onMouseEnter={handleCtaEnter}
                onMouseLeave={handleCtaLeave}
              >
                {/* floating video preview */}
                <div className={`ibs-cta-video-preview${ctaHovered ? " visible" : ""}`}>
                  <video
                    ref={ctaVideoRef}
                    src={VideoAssets.vjPreviews[22]}
                    muted
                    loop
                    playsInline
                    preload="none"
                  />
                  <div className="ibs-cta-video-preview-tag">PREVIEW</div>
                </div>

                <a
                  href={INSTAGRAM_REEL}
                  target="_blank"
                  rel="noreferrer"
                  className="ibs-vision-cta"
                >
                  <span>VIEW FULL ARCHIVE</span>
                </a>
              </div>
            </aside>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          SHADOW PROMOTION SECTION
      ══════════════════════════════════════ */}
      <section className="ibs-sh-section">
        <div className="ibs-sh-glow-tr" />
        <div className="ibs-sh-glow-bl" />

        <div className="ibs-sh-inner">
          <div className="ibs-sh-left">
            <div className="ibs-sh-pre">
              <div className="ibs-sh-pre-line" />
              <span className="ibs-sh-pre-text">CINEMAPAYYAN ORIGINALS</span>
            </div>
            <motion.h2
              className="ibs-sh-title"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16,1,0.3,1] }}
            >
              SHADOW <span className="ibs-sh-title-cyan">PROMOTION</span>
            </motion.h2>
            <div className="ibs-sh-rule" />
            <div className="ibs-sh-story">
              <p className="ibs-sh-quote">
                "When light bends, legends are born — and Sathyam felt every shadow."
              </p>
              <p className="ibs-sh-body">
                <strong style={{ display: "block", fontSize: "1.1rem", marginBottom: "8px", color: "#fff" }}>
                  We don't just promote stories; we live the impact.
                </strong>
                For <strong>Sivakarthikeyan's</strong> <em>Maaveeran</em>, we transformed{" "}
                <strong>Sathyam Cinemas</strong> into a visceral battlefield of shadow and
                light. By blurring the lines between the screen and the streets, we ensured
                this warrior's journey wasn't just seen — it was <strong>felt.</strong>
              </p>
              <p className="ibs-sh-body">
                Directed by <strong>Madonne Ashwin</strong> · Celebrating <em>#VeerameJeyam</em> ·
                Ideation &amp; execution by <strong>CinemaPayyan Inc</strong> — where every frame
                has a heartbeat.
              </p>
              <a
                href="https://www.instagram.com/reel/CuoYbZqghwl/"
                target="_blank"
                rel="noreferrer"
                className="ibs-sh-cta"
              >
                <span>WATCH FULL VIDEO 🔥</span>
              </a>
            </div>
          </div>

          <div className="ibs-sh-right">
            <a
              href="https://www.instagram.com/reel/CuoYbZqghwl/"
              target="_blank"
              rel="noreferrer"
              className="ibs-sh-video-card"
            >
              <LazyVideo className="ibs-sh-vid">
                <source src={VideoAssets.vjPreviews[33]} type="video/mp4" />
              </LazyVideo>
              <div className="ibs-sh-vid-grad" />
              <div className="ibs-sh-vid-tag">REEL</div>
              <div className="ibs-sh-vid-overlay">
                <span className="ibs-sh-vid-label">WATCH NOW</span>
              </div>
              <div className="ibs-sh-scan" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default InkbloodAndShadows;