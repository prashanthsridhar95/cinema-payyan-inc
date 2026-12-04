import { useRef } from "react";
import type { Reel } from "./promoData";

/* Horizontal strip of Instagram/YouTube covers. Covers keep their own shape
   (no cropping) and open the original post in a new tab. */

export const REEL_CSS = `
  .rs-wrap { position: relative; width: 100%; min-width: 0; }
  .rs-track {
    display: flex; gap: clamp(14px, 2vw, 22px);
    overflow-x: auto; overscroll-behavior-x: contain;
    scroll-snap-type: x mandatory; scroll-padding: 0 2px;
    padding: 4px 2px 18px;
    scrollbar-width: thin; scrollbar-color: rgba(253,224,71,0.35) transparent;
  }
  .rs-track::-webkit-scrollbar { height: 4px; }
  .rs-track::-webkit-scrollbar-thumb { background: rgba(253,224,71,0.35); }
  .rs-card {
    flex: 0 0 auto; scroll-snap-align: start;
    display: flex; flex-direction: column; gap: 12px;
    text-decoration: none; color: inherit;
  }
  .rs-card { width: clamp(220px, 24vw, 270px); }
  .rs-frame {
    position: relative; width: 100%; aspect-ratio: 4/5;
    border: 1px solid rgba(253,224,71,0.10);
    background: #0a0702; overflow: hidden;
    box-shadow: 0 18px 50px rgba(0,0,0,0.6);
    transition: border-color 0.4s, box-shadow 0.4s;
  }
  .rs-frame img {
    width: 100%; height: 100%; display: block;
    object-fit: cover; object-position: center;
    filter: brightness(0.92) contrast(1.04);
    transition: transform 0.6s ease, filter 0.4s;
  }
  .rs-card:hover .rs-frame, .rs-card:focus-visible .rs-frame {
    border-color: rgba(253,224,71,0.45);
    box-shadow: 0 24px 60px rgba(0,0,0,0.7), 0 0 30px rgba(253,200,80,0.08);
  }
  .rs-card:hover .rs-frame img { transform: scale(1.04); filter: brightness(1) contrast(1.04); }
  .rs-kind {
    position: absolute; top: 10px; left: 10px; z-index: 2;
    font-family: 'Bebas Neue', sans-serif; font-size: 0.8rem; letter-spacing: 3px;
    color: #000; background: #fde047; padding: 3px 9px;
  }
  .rs-kind--yt { background: #32c5f4; }
  .rs-meta { max-width: 100%; }
  .rs-date {
    min-height: 1em;
    font-family: 'DM Mono', monospace; font-size: 0.6rem; letter-spacing: 2px;
    color: rgba(253,224,71,0.55); text-transform: uppercase; margin: 0 0 4px;
  }
  .rs-title {
    font-family: 'Bebas Neue', sans-serif; font-size: clamp(1.05rem, 1.6vw, 1.3rem);
    letter-spacing: 1.5px; color: #fff; margin: 0 0 4px; line-height: 1.05;
    min-height: 2.1em; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
    transition: color 0.3s;
  }
  .rs-card:hover .rs-title { color: #fde047; }
  .rs-note {
    font-family: 'Inter', sans-serif; font-size: 0.74rem; font-weight: 300;
    color: rgba(255,255,255,0.45); line-height: 1.55; margin: 0;
    min-height: 3.1em; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
  }
  .rs-nav { display: flex; gap: 10px; justify-content: flex-end; margin-top: 6px; }
  .rs-nav button {
    width: 40px; height: 40px; border: 1px solid rgba(50,197,244,0.6);
    background: transparent; color: #32c5f4; cursor: pointer;
    font-family: 'Inter', sans-serif; font-size: 0.9rem;
    transition: background 0.3s, color 0.3s;
  }
  .rs-nav button:hover { background: #32c5f4; color: #000; }
`;

const KIND_LABEL: Record<Reel["kind"], string> = { reel: "REEL", photo: "PHOTOS", youtube: "YOUTUBE" };

export default function ReelStrip({ reels, label }: { reels: Reel[]; label: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const page = (dir: number) => {
    const t = trackRef.current;
    if (t) t.scrollBy({ left: dir * t.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className="rs-wrap">
      <div className="rs-track" ref={trackRef} data-lenis-prevent role="list" aria-label={label}>
        {reels.map((r) => (
          <a
            key={r.id}
            role="listitem"
            className="rs-card"
            href={r.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${r.title} — opens on ${r.kind === "youtube" ? "YouTube" : "Instagram"}`}
          >
            <div className="rs-frame">
              <img src={r.img} alt="" loading="lazy" decoding="async" draggable={false} />
              <span className={`rs-kind${r.kind === "youtube" ? " rs-kind--yt" : ""}`}>{KIND_LABEL[r.kind]}</span>
            </div>
            <div className="rs-meta">
              <p className="rs-date">{r.date || "\u00a0"}</p>
              <h4 className="rs-title">{r.title}</h4>
              <p className="rs-note">{r.note}</p>
            </div>
          </a>
        ))}
      </div>
      {reels.length > 2 && (
        <div className="rs-nav">
          <button type="button" onClick={() => page(-1)} aria-label="Scroll left">←</button>
          <button type="button" onClick={() => page(1)} aria-label="Scroll right">→</button>
        </div>
      )}
    </div>
  );
}
