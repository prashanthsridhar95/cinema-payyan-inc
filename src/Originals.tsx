import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Images } from "./assets/assets";
import { IBS_CSS } from "./inkbloodStyles";
import InkbloodAndShadows from "./Inkbloodandshadows";
import squareTablePreview from "./assets/SquareTablePreview.mp4"; // first 10s of the YouTube interview, muted
import squareTablePoster from "./assets/SquareTablePoster.webp";

/* ACT IV — ORIGINALS: Cinemapayyan's own IPs.
   Retro BTS comic, Square Table (Sardar 2 edition), then a teaser for Munai (the writers' room) that links to /munai.
   The teaser reuses the Shadow Promotion layout + styles (ibs-sh-*) so it matches exactly. */

const MUNAI_CSS = `
  .og-munai .ibs-sh-vid { object-position: center 62%; }
`;

/* Square Table: 16:9 card, hover plays a muted preview (same as the other video cards) */
const SQUARE_TABLE_URL = "https://www.youtube.com/watch?v=JCb-q2rI4i4";

const SquareTable: React.FC = () => {
  const vRef = useRef<HTMLVideoElement>(null);
  const onEnter = () => { const v = vRef.current; if (v) { v.muted = true; v.play().catch(() => {}); } };
  const onLeave = () => { vRef.current?.pause(); };
  return (
    <section className="ibs-sh-section og-square">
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
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            SQUARE <span className="ibs-sh-title-cyan">TABLE</span>
          </motion.h2>
          <div className="ibs-sh-rule" />
          <div className="ibs-sh-story">
            <p className="ibs-sh-quote">"A free-wheeling conversation about cinema, ghost stories and a lot more."</p>
            <p className="ibs-sh-body">
              <strong style={{ display: "block", fontSize: "1.1rem", marginBottom: "8px", color: "#fff" }}>
                The Sardar 2 team, around one square table.
              </strong>
              <strong>Karthi</strong> and <strong>SJ Suryah</strong> get the chat going before the
              anchor even arrives, then director <strong>P.S. Mithran</strong> joins to keep it lively.
            </p>
            <p className="ibs-sh-body">
              Creative direction by <strong>Abishek Raaja</strong> · Video team Vicky PS, Sathish
              Rajapandi, Rajkamal, Vijesh PS · Edit Sujin
            </p>
            <p className="ibs-sh-body">
              <em>Part 1</em> · Sony Music South · Aug 29, 2026 · nearly 2M views
            </p>
            <a href={SQUARE_TABLE_URL} target="_blank" rel="noreferrer" className="ibs-sh-cta">
              <span>WATCH ON YOUTUBE</span>
            </a>
          </div>
        </div>

        <div className="ibs-sh-right">
          <a
            href={SQUARE_TABLE_URL}
            target="_blank"
            rel="noreferrer"
            className="ibs-sh-video-card"
            aria-label="Watch the Sardar 2 Square Table interview on YouTube"
            onMouseEnter={onEnter}
            onMouseLeave={onLeave}
          >
            <video
              ref={vRef}
              src={squareTablePreview}
              poster={squareTablePoster}
              className="ibs-sh-vid"
              aria-label="P.S. Mithran, Karthi and SJ Suryah at the Sardar 2 Square Table"
              muted loop playsInline preload="none"
            />
            <div className="ibs-sh-vid-grad" />
            <div className="ibs-sh-vid-tag">SARDAR 2</div>
            <div className="ibs-sh-scan" />
          </a>
        </div>
      </div>
    </section>
  );
};

const MunaiTeaser: React.FC = () => (
  <section className="ibs-sh-section og-munai">
    <style>{MUNAI_CSS}</style>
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
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          MUNAI <span className="ibs-sh-title-cyan">WRITERS' ROOM</span>
        </motion.h2>
        <div className="ibs-sh-rule" />
        <div className="ibs-sh-story">
          <p className="ibs-sh-quote">"Your co-writer is here."</p>
          <p className="ibs-sh-body">
            <strong style={{ display: "block", fontSize: "1.1rem", marginBottom: "8px", color: "#fff" }}>
              A writers' room for screenwriters, by Cinemapayyan.
            </strong>
            Quick <strong>reaction reports</strong> on your synopsis or narration, one-page{" "}
            <strong>reader's reports</strong>, <strong>focus groups</strong> and in-depth{" "}
            <strong>script doctoring</strong>.
          </p>
          <p className="ibs-sh-body">
            Scripts <em>customised</em> to budget, star and audience, and{" "}
            <strong>additional writing</strong> right up to the finish line.
          </p>
          <Link to="/munai" className="ibs-sh-cta">
            <span>EXPLORE MUNAI</span>
          </Link>
        </div>
      </div>

      <div className="ibs-sh-right">
        <Link to="/munai" className="ibs-sh-video-card" aria-label="Explore Munai, the writers' room">
          <img
            src={Images.Munai8}
            alt="The Munai writers' room team"
            className="ibs-sh-vid"
            loading="lazy"
            decoding="async"
          />
          <div className="ibs-sh-vid-grad" />
          <div className="ibs-sh-vid-tag">WRITERS' ROOM</div>
          <div className="ibs-sh-vid-overlay">
            <span className="ibs-sh-vid-label">EXPLORE MUNAI</span>
          </div>
          <div className="ibs-sh-scan" />
        </Link>
      </div>
    </div>
  </section>
);

const Originals: React.FC = () => (
  <>
    <style>{IBS_CSS}</style>
    <InkbloodAndShadows />
    <SquareTable />
    <MunaiTeaser />
  </>
);

export default Originals;
