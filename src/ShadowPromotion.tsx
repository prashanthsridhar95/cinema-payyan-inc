import React from "react";
import { motion } from "framer-motion";
import { VideoAssets } from "./assets/assets";
import LazyVideo from "./LazyVideo";
import { IBS_CSS } from "./inkbloodStyles";

/* Shadow Promotion — Maaveeran campaign at Sathyam Cinemas.
   Moved out of Inkblood & Shadows into Finished Projects (it is client work, not an original). */
const ShadowPromotion: React.FC = () => (
  <>
    <style>{IBS_CSS}</style>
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
            <span className="ibs-sh-pre-text">FEATURED CAMPAIGN · MAAVEERAN</span>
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

export default ShadowPromotion;
