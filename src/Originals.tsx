import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Images } from "./assets/assets";
import { IBS_CSS } from "./inkbloodStyles";
import InkbloodAndShadows from "./Inkbloodandshadows";

/* ACT IV — ORIGINALS: Cinemapayyan's own IPs.
   Retro BTS comic, then a teaser for Munai (the writers' room) that links to /munai.
   The teaser reuses the Shadow Promotion layout + styles (ibs-sh-*) so it matches exactly. */

const MUNAI_CSS = `
  .og-munai .ibs-sh-vid { object-position: center 62%; }
`;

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
    <MunaiTeaser />
  </>
);

export default Originals;
