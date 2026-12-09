import { useRef } from "react";
import { motion } from "framer-motion";
import { DOROTHY } from "./promoData";
import ReelStrip, { REEL_CSS } from "./ReelStrip";
import dorothyPoster from "./assets/DorothyPoster.webp";
import roadShowPreview from "./assets/DorothyRoadShowPreview.mp4"; // first 10s of the road show reel, muted
import roadShowPoster from "./assets/DorothyRoadShowPoster.webp";

const ROAD_SHOW_REEL = "https://www.instagram.com/reel/DdghVRXzmlS/";

/* Campaign beats, in order — each links to its reel */
const BEATS: { id: string; label: string }[] = [
  { id: "DcWV4A_Gg8q", label: "Single launch" },
  { id: "DcpzcyoTGBR", label: "Muthumani night" },
  { id: "Dcq6IU_hvTU", label: "Campus tour" },
  { id: "Dc5qTA8zpxc", label: "OST concert" },
  { id: "DdLeFxfzNB0", label: "TIFF" },
  { id: "DdghVRXzmlS", label: "Road show" },
  { id: "DdvDPD-Tzi6", label: "Release" },
];

const DF_CSS = `
  .dfx-wrap {
    max-width: 1180px; margin: clamp(80px, 10vw, 120px) auto 0;
    padding: 0 clamp(16px, 5%, 50px); position: relative; z-index: 5;
    width: 100%; box-sizing: border-box; min-width: 0;
  }
  .dfx-head { text-align: center; margin-bottom: clamp(36px, 5vw, 56px); }
  .dfx-pre { display: flex; align-items: center; justify-content: center; gap: 12px; margin-bottom: 14px; }
  .dfx-pre-line { width: 28px; height: 1px; background: #fde047; opacity: 0.5; }
  .dfx-pre-text {
    font-family: 'Inter', sans-serif; font-size: clamp(0.5rem, 1.2vw, 0.6rem);
    font-weight: 600; letter-spacing: 5px; color: rgba(253,224,71,0.85); text-transform: uppercase;
  }
  .dfx-title {
    font-family: 'Bebas Neue', sans-serif; font-weight: 400; margin: 0;
    font-size: clamp(3.4rem, 9vw, 7rem); letter-spacing: clamp(6px, 1.4vw, 14px);
    color: #fff; line-height: 0.9;
  }
  .dfx-credits {
    margin: 14px 0 0; font-family: 'DM Mono', monospace; font-size: 0.62rem;
    letter-spacing: 2px; color: rgba(50,197,244,0.75); text-transform: uppercase;
  }
  .dfx-rule {
    width: clamp(80px, 18%, 160px); height: 1px; margin: 22px auto 0;
    background: linear-gradient(90deg, transparent, rgba(253,224,71,0.4), rgba(50,197,244,0.25), transparent);
  }

  /* poster | story | video */
  .dfx-grid {
    display: grid; gap: clamp(20px, 3vw, 40px); align-items: center;
    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.3fr) minmax(0, 0.85fr);
  }
  .dfx-frame {
    position: relative; width: 100%; aspect-ratio: 9/16; overflow: hidden;
    border: 1px solid rgba(253,224,71,0.10); background: #0a0702;
    box-shadow: 0 18px 50px rgba(0,0,0,0.6);
  }
  .dfx-frame::before, .dfx-frame::after {
    content: ''; position: absolute; width: 12px; height: 12px; z-index: 7; pointer-events: none;
  }
  .dfx-frame::before { top: 8px; left: 8px; border-top: 1px solid rgba(253,224,71,0.4); border-left: 1px solid rgba(253,224,71,0.4); }
  .dfx-frame::after { bottom: 8px; right: 8px; border-bottom: 1px solid rgba(253,224,71,0.4); border-right: 1px solid rgba(253,224,71,0.4); }
  .dfx-frame img, .dfx-frame video {
    width: 100%; height: 100%; object-fit: cover; display: block;
    transition: transform 0.55s cubic-bezier(0.16,1,0.3,1);
  }
  .dfx-tag {
    position: absolute; top: 10px; left: 10px; z-index: 6;
    font-family: 'Bebas Neue', sans-serif; font-size: 0.8rem; letter-spacing: 3px;
    color: #000; background: #fde047; padding: 3px 9px;
  }
  .dfx-tag--cyan { background: #32c5f4; }

  /* video card: same hover as the other video cards */
  .dfx-video { display: block; text-decoration: none; transition: border-color 0.4s, box-shadow 0.4s; }
  .dfx-video:hover { border-color: rgba(50,197,244,0.22); box-shadow: 0 14px 50px rgba(0,0,0,0.75), 0 0 30px rgba(253,200,80,0.06); }
  .dfx-video:hover video { transform: scale(1.04); }
  .dfx-vgrad {
    position: absolute; inset: 0; z-index: 2; pointer-events: none;
    background: linear-gradient(to bottom, transparent 55%, rgba(10,10,14,0.55) 100%);
  }
  .dfx-scan {
    position: absolute; bottom: 0; left: 0; right: 0; height: 2px; z-index: 6;
    background: linear-gradient(90deg, #32c5f4, #fde047);
    transform: scaleX(0); transform-origin: left;
    transition: transform 0.4s cubic-bezier(0.77,0,0.18,1);
  }
  .dfx-video:hover .dfx-scan { transform: scaleX(1); }

  .dfx-story { padding: 0 clamp(0px, 1vw, 10px); }
  .dfx-story-pre { display: flex; align-items: center; gap: 12px; margin-bottom: 14px; }
  .dfx-story-pre span { font-family: 'Inter', sans-serif; font-size: 0.58rem; font-weight: 600; letter-spacing: 4px; color: rgba(50,197,244,0.85); text-transform: uppercase; }
  .dfx-story-pre i { width: 28px; height: 1px; background: #32c5f4; opacity: 0.6; }
  .dfx-lead {
    font-family: 'Bebas Neue', sans-serif; font-size: clamp(1.6rem, 2.8vw, 2.4rem);
    letter-spacing: 1.5px; line-height: 1.05; color: #fff; margin: 0 0 18px;
  }
  .dfx-lead span { color: #fde047; }
  .dfx-body {
    font-family: 'Inter', sans-serif; font-size: clamp(0.82rem, 1.2vw, 0.92rem); font-weight: 300;
    line-height: 1.75; color: rgba(255,255,255,0.62); margin: 0 0 24px;
  }
  .dfx-body strong { color: #fff; font-weight: 500; }
  .dfx-stats { display: grid; grid-template-columns: repeat(3, 1fr); border: 1px solid rgba(253,224,71,0.10); }
  .dfx-stat { padding: 14px 12px; text-align: center; }
  .dfx-stat + .dfx-stat { border-left: 1px solid rgba(253,224,71,0.10); }
  .dfx-stat b { display: block; font-family: 'Bebas Neue', sans-serif; font-weight: 400; font-size: clamp(1.6rem, 2.6vw, 2.2rem); color: #32c5f4; line-height: 1; }
  .dfx-stat span { display: block; margin-top: 6px; font-family: 'Inter', sans-serif; font-size: 0.5rem; font-weight: 600; letter-spacing: 2.5px; color: rgba(255,255,255,0.4); text-transform: uppercase; }

  /* campaign timeline */
  .dfx-beats {
    margin-top: clamp(36px, 5vw, 56px); position: relative;
    display: grid; grid-template-columns: repeat(${BEATS.length}, minmax(0, 1fr));
  }
  .dfx-beats::before {
    content: ''; position: absolute; left: 0; right: 0; top: 5px; height: 1px;
    background: linear-gradient(90deg, rgba(50,197,244,0.35), rgba(253,224,71,0.35));
  }
  .dfx-beat { position: relative; padding-top: 22px; text-decoration: none; text-align: center; }
  .dfx-beat::before {
    content: ''; position: absolute; top: 0; left: 50%; transform: translateX(-50%);
    width: 9px; height: 9px; border-radius: 50%; background: #05080e;
    border: 1px solid rgba(253,224,71,0.7); transition: background 0.3s, box-shadow 0.3s;
  }
  .dfx-beat:hover::before { background: #fde047; box-shadow: 0 0 12px rgba(253,224,71,0.6); }
  .dfx-beat-date { display: block; font-family: 'DM Mono', monospace; font-size: 0.58rem; letter-spacing: 2px; color: rgba(253,224,71,0.6); text-transform: uppercase; }
  .dfx-beat-label { display: block; margin-top: 4px; font-family: 'Bebas Neue', sans-serif; font-size: clamp(0.95rem, 1.4vw, 1.15rem); letter-spacing: 1.5px; color: rgba(255,255,255,0.75); transition: color 0.3s; }
  .dfx-beat:hover .dfx-beat-label { color: #fde047; }
  .dfx-beat--release .dfx-beat-label { color: #32c5f4; }

  .dfx-reels-head {
    display: flex; align-items: baseline; justify-content: space-between; gap: 16px;
    margin: clamp(44px, 6vw, 64px) 0 18px; padding-top: 18px;
    border-top: 1px solid rgba(253,224,71,0.08);
  }
  .dfx-reels-title { font-family: 'Bebas Neue', sans-serif; font-weight: 400; font-size: clamp(1.4rem, 2.6vw, 2rem); letter-spacing: 3px; color: #fff; margin: 0; }
  .dfx-reels-title span { color: #32c5f4; }
  .dfx-reels-count { font-family: 'DM Mono', monospace; font-size: 0.6rem; letter-spacing: 2px; color: rgba(253,224,71,0.6); }

  @media (max-width: 900px) {
    .dfx-grid { grid-template-columns: 1fr 1fr; }
    .dfx-story { grid-column: 1 / -1; grid-row: 2; }
  }
  @media (max-width: 700px) {
    .dfx-beats { display: flex; overflow-x: auto; gap: 8px; padding-bottom: 8px; }
    .dfx-beats::before { width: calc(${BEATS.length} * 108px); right: auto; }
    .dfx-beat { flex: 0 0 100px; }
  }
`;

export default function DorothyFeature() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const play = () => { const v = videoRef.current; if (v) { v.muted = true; v.play().catch(() => {}); } };
  const pause = () => { videoRef.current?.pause(); };
  const byId = new Map(DOROTHY.reels.map((r) => [r.id, r]));

  return (
    <div className="dfx-wrap">
      <style>{REEL_CSS}</style>
      <style>{DF_CSS}</style>

      <header className="dfx-head">
        <div className="dfx-pre">
          <div className="dfx-pre-line" />
          <span className="dfx-pre-text">FEATURED CAMPAIGN · REGIONAL MARKETING</span>
          <div className="dfx-pre-line" />
        </div>
        <motion.h2
          className="dfx-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          DOROTHY
        </motion.h2>
        <p className="dfx-credits">{DOROTHY.credits}</p>
        <div className="dfx-rule" />
      </header>

      <div className="dfx-grid">
        <div className="dfx-frame">
          <img src={dorothyPoster} alt="Dorothy poster: a Karthik Subbaraj film, music by Ilaiyaraaja, worldwide release 25 Sept 26" loading="lazy" decoding="async" />
        </div>

        <div className="dfx-story">
          <div className="dfx-story-pre"><i /><span>Regional marketing head</span></div>
          <p className="dfx-lead">
            From interviewing Karthik Subbaraj to <span>running his film's campaign.</span>
          </p>
          <p className="dfx-body">
            <strong>Cinemapayyan Inc</strong> ran Dorothy's regional campaign end to end: the{" "}
            <strong>#KalyanaVirundhu</strong> single launch, the Muthumani night, campus tours, an{" "}
            <strong>Ilaiyaraaja OST concert</strong> curated by Abishek Raaja, the song's trip to{" "}
            <strong>TIFF</strong>, and a road show in the final week before release.
          </p>
          <div className="dfx-stats">
            <div className="dfx-stat"><b>5</b><span>Weeks</span></div>
            <div className="dfx-stat"><b>{DOROTHY.reels.length}</b><span>Campaign reels</span></div>
            <div className="dfx-stat"><b>84K</b><span>Road show likes</span></div>
          </div>
        </div>

        <a
          className="dfx-frame dfx-video"
          href={ROAD_SHOW_REEL}
          target="_blank"
          rel="noreferrer"
          aria-label="Dorothy road show — opens on Instagram"
          onMouseEnter={play}
          onMouseLeave={pause}
        >
          <video ref={videoRef} src={roadShowPreview} poster={roadShowPoster} muted loop playsInline preload="none" aria-hidden="true" />
          <div className="dfx-vgrad" />
          <span className="dfx-tag dfx-tag--cyan">ROAD SHOW</span>
          <span className="dfx-scan" />
        </a>
      </div>

      <nav className="dfx-beats" aria-label="Dorothy campaign timeline">
        {BEATS.map((b) => {
          const r = byId.get(b.id);
          if (!r) return null;
          return (
            <a
              key={b.id}
              className={`dfx-beat${b.label === "Release" ? " dfx-beat--release" : ""}`}
              href={r.href}
              target="_blank"
              rel="noreferrer"
            >
              <span className="dfx-beat-date">{r.date.replace(/, \d{4}$/, "")}</span>
              <span className="dfx-beat-label">{b.label}</span>
            </a>
          );
        })}
      </nav>

      <div className="dfx-reels-head">
        <h3 className="dfx-reels-title">THE <span>CAMPAIGN</span> IN REELS</h3>
        <span className="dfx-reels-count">{String(DOROTHY.reels.length).padStart(2, "0")} REELS</span>
      </div>
      <ReelStrip reels={DOROTHY.reels} label="Dorothy campaign reels" />
    </div>
  );
}
