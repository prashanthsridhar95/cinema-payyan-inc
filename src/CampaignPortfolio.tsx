import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CAMPAIGNS } from "./promoData";
import ReelStrip, { REEL_CSS } from "./ReelStrip";

const CP_CSS = `
  .cpf-wrap {
    max-width: 1180px; margin: clamp(70px, 9vw, 110px) auto 0;
    padding: 0 clamp(16px, 5%, 50px); position: relative; z-index: 5;
    width: 100%; box-sizing: border-box; min-width: 0;
  }
  .cpf-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; flex-wrap: wrap; margin-bottom: 28px; }
  .cpf-pre { display: flex; align-items: center; gap: 12px; margin-bottom: 10px; }
  .cpf-pre-line { width: 28px; height: 1px; background: #fde047; opacity: 0.5; }
  .cpf-pre-text {
    font-family: 'Inter', sans-serif; font-size: clamp(0.5rem, 1.2vw, 0.6rem);
    font-weight: 600; letter-spacing: 5px; color: rgba(253,224,71,0.85); text-transform: uppercase;
  }
  .cpf-title {
    font-family: 'Bebas Neue', sans-serif; font-size: clamp(2.2rem, 5vw, 3.6rem);
    font-weight: 400; color: #fff; letter-spacing: 3px; line-height: 1; margin: 0;
  }
  .cpf-title span { color: #32c5f4; }
  .cpf-tabs { display: flex; gap: 6px; flex-wrap: wrap; }
  .cpf-tab {
    position: relative; padding: 10px 16px 12px;
    background: transparent; border: 1px solid rgba(255,255,255,0.08);
    color: rgba(255,255,255,0.5); cursor: pointer;
    font-family: 'Bebas Neue', sans-serif; font-size: clamp(1rem, 1.6vw, 1.2rem); letter-spacing: 3px;
    transition: color 0.3s, border-color 0.3s, background 0.3s;
  }
  .cpf-tab sup { font-family: 'DM Mono', monospace; font-size: 0.55rem; letter-spacing: 1px; margin-left: 6px; color: rgba(253,224,71,0.6); }
  .cpf-tab:hover { color: #fff; border-color: rgba(253,224,71,0.3); }
  .cpf-tab[aria-selected="true"] { color: #000; background: #fde047; border-color: #fde047; }
  .cpf-tab[aria-selected="true"] sup { color: rgba(0,0,0,0.55); }
  .cpf-brief {
    display: flex; flex-direction: column; gap: 8px;
    padding: 16px 0 22px; margin-bottom: 6px;
    border-top: 1px solid rgba(253,224,71,0.08);
  }
  .cpf-tagline { font-family: 'Inter', sans-serif; font-size: clamp(0.85rem, 1.3vw, 1rem); color: rgba(255,255,255,0.85); margin: 0; }
  .cpf-credits {
    font-family: 'DM Mono', monospace; font-size: 0.62rem; letter-spacing: 2px;
    color: rgba(50,197,244,0.75); text-transform: uppercase; margin: 0;
  }
  @media (max-width: 700px) {
    .cpf-head { flex-direction: column; align-items: flex-start; }
  }
`;

export default function CampaignPortfolio() {
  const [active, setActive] = useState(CAMPAIGNS[0].id);
  const campaign = CAMPAIGNS.find((c) => c.id === active) ?? CAMPAIGNS[0];

  return (
    <div className="cpf-wrap">
      <style>{REEL_CSS}</style>
      <style>{CP_CSS}</style>

      <div className="cpf-head">
        <div>
          <div className="cpf-pre">
            <div className="cpf-pre-line" />
            <span className="cpf-pre-text">THE PORTFOLIO</span>
          </div>
          <h2 className="cpf-title">CAMPAIGN <span>REELS</span></h2>
        </div>

        <div className="cpf-tabs" role="tablist" aria-label="Campaigns">
          {CAMPAIGNS.map((c, i) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              id={`cpf-tab-${c.id}`}
              aria-selected={c.id === active}
              aria-controls="cpf-panel"
              className="cpf-tab"
              onClick={() => setActive(c.id)}
            >
              {c.film}<sup>{String(i + 1).padStart(2, "0")}</sup>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={campaign.id}
          id="cpf-panel"
          role="tabpanel"
          aria-labelledby={`cpf-tab-${campaign.id}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25 }}
        >
          <div className="cpf-brief">
            <p className="cpf-tagline">{campaign.tagline}</p>
            <p className="cpf-credits">{campaign.credits}</p>
          </div>
          <ReelStrip reels={campaign.reels} label={`${campaign.film} campaign reels`} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
