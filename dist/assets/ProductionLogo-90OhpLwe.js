import{_ as e,t,v as n}from"./proxy-CdVpldvJ.js";import{t as r}from"./use-animation-frame-CqFRZKRY.js";import{d as i,l as a,t as o,u as s}from"./index-DuT8L6--.js";n();var c=e(),l=[{id:1,img:o.Stone},{id:2,img:o.startda},{id:3,img:o.levelup},{id:4,img:o.Tseries},{id:5,img:o.PotentialStudio},{id:6,img:o.NutmegProduction},{id:7,img:o.EtakiLogo},{id:8,img:o.Srinivass},{id:9,img:o.MaliMovieMAkers},{id:10,img:o.Arupthangles},{id:11,img:o.PenStudio},{id:12,img:o.madras}],u=[...l,...l,...l,...l],d=()=>{let e=i(0),n=a(e,{damping:50,stiffness:300});r((t,n)=>{let r=n/16*.015,i=e.get()+r;i>=0&&(i=-25),e.set(i)});let o=s(n,e=>`${e}%`),l=s(n,e=>`${e*15}px`);return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(`style`,{children:`

        /* ─── BG: Cold Steel Ink #080d12 ─────────────
           Previous section (Work) = #111009 warm charcoal
           This section cools down  → blue-grey steel ink
           Transition feels: warm amber → cold steel
        ──────────────────────────────────────────── */
        .cp-prod-section {
          background: #080d12;
          padding: 110px 0 120px;
          width: 100%;
          overflow: hidden;
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        /* Top fade — blends from warm Work bg into cold steel */
        .cp-prod-section::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 120px;
          background: linear-gradient(to bottom, rgba(17,16,9,0.45), transparent);
          pointer-events: none;
          z-index: 1;
        }

        /* Kanji watermark — kept, tinted steel-blue */
        .cp-prod-section::after {
          content: 'AR';
          position: absolute;
          right: 4%; bottom: -40px;
          font-size: 22rem;
          color: rgba(50,197,244,0.018);
          font-family: serif;
          line-height: 1;
          pointer-events: none;
          user-select: none;
          z-index: 0;
        }

        /* Cold blue ambient glow — center */
        .cp-prod-glow {
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          width: 80%; height: 60%;
          background: radial-gradient(
            ellipse at center,
            rgba(50,197,244,0.055) 0%,
            rgba(8,13,18,0) 70%
          );
          filter: blur(60px);
          z-index: 1;
          pointer-events: none;
        }

        /* Subtle top-right yellow warmth — echo from previous section */
        .cp-prod-warm-echo {
          position: absolute;
          top: 0; right: 0;
          width: 300px; height: 300px;
          background: radial-gradient(circle at top right, rgba(253,224,71,0.04) 0%, transparent 65%);
          pointer-events: none;
          z-index: 1;
        }

        /* Top separator line */
        .cp-prod-top-rule {
          position: absolute;
          top: 0; left: 8%; right: 8%;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(50,197,244,0.12) 50%, transparent);
          pointer-events: none;
          z-index: 2;
        }

        /* ─── HEADER ──────────────────────────────── */
        .cp-prod-header {
          position: relative;
          z-index: 10;
          text-align: center;
          margin-bottom: 65px;
        }

        .cp-prod-pre {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }
        .cp-prod-pre-line {
          width: 32px; height: 1px;
          background: #fde047;
          opacity: 0.5;
        }
        .cp-prod-pre-text {
          font-family: 'Inter', sans-serif;
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 5px;
          color: rgba(253,224,71,0.85);
          text-transform: uppercase;
        }

        /* Bebas Neue — main title */
        .cp-prod-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(3rem, 9vw, 6.5rem);
          font-weight: 400;
          color: #fff;
          margin: 0 0 18px;
          line-height: 0.95;
          letter-spacing: 3px;
          /* cool blue text shadow on steel bg */
          text-shadow: 0 0 80px rgba(50,197,244,0.10);
        }
        .cp-prod-title-yellow {
          color: #fde047;
        }

        .cp-prod-rule {
          width: 130px; height: 1px;
          background: linear-gradient(90deg, #32c5f4, #fde047);
          margin: 0 auto;
          opacity: 0.7;
        }

        /* ─── FILM STRIP ──────────────────────────── */
        .cp-film-strip {
          position: relative;
          width: 100%;
          height: 210px;
          /* strip bg tinted to match section */
          background: rgba(50,197,244,0.025);
          border-top: 1px solid rgba(50,197,244,0.14);
          border-bottom: 1px solid rgba(253,224,71,0.10);
          display: flex;
          align-items: center;
          z-index: 5;
          overflow: hidden;
        }

        .cp-sprockets {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background-image:
            radial-gradient(circle, rgba(50,197,244,0.45) 42%, transparent 45%),
            radial-gradient(circle, rgba(50,197,244,0.45) 42%, transparent 45%);
          background-size: 70px 22px;
          background-position: 0 10%, 0 90%;
          background-repeat: repeat-x;
        }

        .cp-film-strip::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: repeating-linear-gradient(
            0deg, transparent, transparent 3px,
            rgba(0,0,0,0.06) 3px, rgba(0,0,0,0.06) 4px
          );
          pointer-events: none;
          z-index: 1;
        }

        .cp-logo-track {
          display: flex;
          align-items: center;
          width: max-content;
          gap: 100px;
          cursor: grab;
          touch-action: none;
          z-index: 10;
          padding: 0 40px;
        }
        .cp-logo-track:active { cursor: grabbing; }

        .cp-logo-cell {
          flex: 0 0 160px;
          height: 110px;
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
          transition: transform 0.35s cubic-bezier(0.23,1,0.32,1);
        }
        .cp-logo-cell:hover { transform: scale(1.1); }

        .cp-logo-cell::before,
        .cp-logo-cell::after {
          content: '';
          position: absolute;
          width: 8px; height: 8px;
          opacity: 0;
          transition: opacity 0.3s;
        }
        .cp-logo-cell::before {
          top: 0; left: 0;
          border-top: 1px solid rgba(50,197,244,0.5);
          border-left: 1px solid rgba(50,197,244,0.5);
        }
        .cp-logo-cell::after {
          bottom: 0; right: 0;
          border-bottom: 1px solid rgba(50,197,244,0.5);
          border-right: 1px solid rgba(50,197,244,0.5);
        }
        .cp-logo-cell:hover::before,
        .cp-logo-cell:hover::after { opacity: 1; }

        .cp-logo-cell img {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
          filter: drop-shadow(0 8px 18px rgba(0,0,0,0.9));
          pointer-events: none;
          user-select: none;
          transition: filter 0.35s;
        }
        .cp-logo-cell:hover img {
          filter: drop-shadow(0 0 14px rgba(50,197,244,0.22))
                  drop-shadow(0 8px 18px rgba(0,0,0,0.9));
        }

        /* Vignette matches steel-ink bg */
        .cp-vignette {
          position: absolute;
          top: 0; bottom: 0;
          width: 22%;
          z-index: 20;
          pointer-events: none;
        }
        .cp-vignette--left  {
          left: 0;
          background: linear-gradient(to right, #080d12, transparent);
        }
        .cp-vignette--right {
          right: 0;
          background: linear-gradient(to left, #080d12, transparent);
        }

        /* ─── HINT ────────────────────────────────── */
        .cp-prod-hint {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-top: 44px;
          gap: 12px;
          position: relative;
          z-index: 10;
        }
        .cp-prod-hint-line {
          width: 80px; height: 1px;
          background: rgba(255,255,255,0.07);
          position: relative; overflow: hidden;
        }
        .cp-prod-hint-fill {
          position: absolute;
          width: 100%; height: 100%;
          background: linear-gradient(90deg, #32c5f4, #fde047);
        }
        .cp-prod-hint-text {
          font-family: 'Inter', sans-serif;
          font-size: 0.6rem;
          font-weight: 600;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.45);
        }

        /* ─── RESPONSIVE ──────────────────────────── */
        @media (max-width: 768px) {
          .cp-logo-cell { flex: 0 0 120px; height: 80px; }
          .cp-logo-track { gap: 65px; }
          .cp-film-strip { height: 170px; }
          .cp-sprockets  { background-size: 50px 17px; }
        }
        @media (max-width: 480px) {
          .cp-prod-section { padding: 70px 0 80px; }
          .cp-logo-cell { flex: 0 0 95px; height: 65px; }
          .cp-logo-track { gap: 44px; }
          .cp-film-strip { height: 140px; }
        }
      `}),(0,c.jsxs)(`section`,{className:`cp-prod-section`,children:[(0,c.jsx)(`div`,{className:`cp-prod-top-rule`}),(0,c.jsx)(`div`,{className:`cp-prod-glow`}),(0,c.jsx)(`div`,{className:`cp-prod-warm-echo`}),(0,c.jsxs)(`div`,{className:`cp-prod-header`,children:[(0,c.jsxs)(`div`,{className:`cp-prod-pre`,children:[(0,c.jsx)(`div`,{className:`cp-prod-pre-line`}),(0,c.jsx)(`span`,{className:`cp-prod-pre-text`,children:`OFFICIAL COLLABORATIONS`}),(0,c.jsx)(`div`,{className:`cp-prod-pre-line`})]}),(0,c.jsxs)(`h2`,{className:`cp-prod-title`,children:[`TIE-UP`,` `,(0,c.jsx)(`span`,{className:`cp-prod-title-yellow`,children:`PARTNERS`})]}),(0,c.jsx)(`div`,{className:`cp-prod-rule`})]}),(0,c.jsxs)(`div`,{className:`cp-film-strip`,children:[(0,c.jsx)(t.div,{className:`cp-sprockets`,style:{backgroundPositionX:l}}),(0,c.jsx)(t.div,{className:`cp-logo-track`,style:{x:o},drag:`x`,dragConstraints:{left:0,right:0},onDrag:(t,n)=>{e.set(e.get()+n.delta.x*.02)},children:u.map((e,t)=>(0,c.jsx)(`div`,{className:`cp-logo-cell`,children:(0,c.jsx)(`img`,{loading:`lazy`,decoding:`async`,src:e.img,alt:`Production Partner`,draggable:!1})},t))}),(0,c.jsx)(`div`,{className:`cp-vignette cp-vignette--left`}),(0,c.jsx)(`div`,{className:`cp-vignette cp-vignette--right`})]}),(0,c.jsxs)(`div`,{className:`cp-prod-hint`,children:[(0,c.jsx)(`div`,{className:`cp-prod-hint-line`,children:(0,c.jsx)(t.div,{className:`cp-prod-hint-fill`,animate:{x:[`-100%`,`100%`]},transition:{repeat:1/0,duration:6,ease:`linear`}})}),(0,c.jsx)(`span`,{className:`cp-prod-hint-text`,children:`DRAG TO EXPLORE`})]})]})]})};export{d as default};