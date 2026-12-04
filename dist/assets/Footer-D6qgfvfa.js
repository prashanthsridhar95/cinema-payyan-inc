import{_ as e,t,v as n}from"./proxy-CdVpldvJ.js";import{a as r,i,r as a,t as o}from"./fa-C5hpfZ0L.js";n();var s=e(),c=()=>{let e=()=>window.scrollTo({top:0,behavior:`smooth`});return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(`style`,{children:`

        /* ═══════════════════════════════════════════
           BG: Deep Ember Dark — #060401
           Flow: amber-black #0c0800 → ember dark #060401
           Feels like: the theatre going completely dark
           after the show — not black, but dying embers.
           The warmest dark possible without being black.
        ═══════════════════════════════════════════ */
        .cp-ft-footer {
          background: #060401;
          color: #fff;
          padding: 90px 10% 48px;
          position: relative;
          overflow: hidden;
        }

        /* Top fade — amber booking section fades into ember dark */
        .cp-ft-top-fade {
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 120px;
          background: linear-gradient(to bottom, rgba(12,8,0,0.6), transparent);
          pointer-events: none; z-index: 1;
        }

        /* Faint ember center glow — dying warmth */
        .cp-ft-ember {
          position: absolute;
          top: 0; left: 50%;
          transform: translateX(-50%);
          width: 700px; height: 300px;
          background: radial-gradient(
            ellipse at center top,
            rgba(253,180,30,0.04) 0%,
            transparent 65%
          );
          pointer-events: none; z-index: 0;
        }

        /* Top separator — warm gold-to-cyan, echoes the whole site journey */
        .cp-ft-footer::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg,
            transparent,
            rgba(50,197,244,0.35) 30%,
            rgba(253,224,71,0.35) 70%,
            transparent
          );
          z-index: 2;
        }

        /* Closing kanji — '終' means "The End" — ember tinted */
        .cp-ft-footer::after {
          content: 'AR';
          position: absolute;
          right: 4%; bottom: -30px;
          font-size: 22rem;
          color: rgba(253,150,20,0.022);
          font-family: serif; line-height: 1;
          pointer-events: none; user-select: none; z-index: 0;
        }

        /* ─── GRID ─────────────────────────────── */
        .cp-ft-grid {
          display: grid;
          grid-template-columns: 1.5fr 2fr 1fr;
          gap: 55px;
          margin-bottom: 70px;
          position: relative; z-index: 2;
        }

        /* ─── BRAND ────────────────────────────── */
        .cp-ft-brand-pre {
          display: flex; align-items: center; gap: 10px;
          margin-bottom: 12px;
        }
        .cp-ft-brand-pre-line {
          width: 24px; height: 1px;
          background: #fde047; opacity: 0.5;
        }
        .cp-ft-brand-pre-text {
          font-family: 'Inter', sans-serif;
          font-size: 0.6rem; font-weight: 600;
          letter-spacing: 4px;
          color: rgba(253,224,71,0.85); text-transform: uppercase;
        }

        /* Bebas — logo title */
        .cp-ft-logo {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(1.8rem, 3vw, 2.6rem);
          font-weight: 400; color: #fde047;
          letter-spacing: 3px; line-height: 1;
          margin: 0 0 12px;
          /* dying ember glow on the logo */
          text-shadow: 0 0 40px rgba(253,180,30,0.20);
        }

        .cp-ft-brand-rule {
          width: 100%; height: 1px;
          background: linear-gradient(90deg, rgba(253,224,71,0.18), rgba(50,197,244,0.12), transparent);
          margin-bottom: 14px;
        }

        .cp-ft-tagline {
          font-family: 'Inter', sans-serif;
          font-size: 0.6rem; font-weight: 500;
          letter-spacing: 4px;
          color: rgba(255,255,255,0.55);
          text-transform: uppercase;
          max-width: 240px; line-height: 1.8; margin: 0;
        }

        .cp-ft-socials {
          display: flex; gap: 14px; margin-top: 22px;
        }
        .cp-ft-socials a {
          width: 34px; height: 34px;
          display: flex; align-items: center; justify-content: center;
          border: 1px solid rgba(255,255,255,0.07);
          color: rgba(255,255,255,0.30);
          font-size: 0.9rem; text-decoration: none;
          transition: border-color 0.3s, color 0.3s;
          position: relative; overflow: hidden;
        }
        .cp-ft-socials a::before {
          content: ''; position: absolute; inset: 0;
          background: #fde047;
          transform: scaleX(0); transform-origin: left; z-index: 0;
          transition: transform 0.35s cubic-bezier(0.77,0,0.18,1);
        }
        .cp-ft-socials a:hover::before { transform: scaleX(1); }
        .cp-ft-socials a:hover { color: #000; border-color: #fde047; }
        .cp-ft-socials a svg { position: relative; z-index: 1; }

        /* ─── LINKS ─────────────────────────────── */
        .cp-ft-links {
          display: flex; justify-content: space-around;
        }

        .cp-ft-col h4 {
          font-family: 'Inter', sans-serif;
          font-size: 0.6rem; font-weight: 600;
          letter-spacing: 5px;
          color: rgba(253,224,71,0.80); text-transform: uppercase;
          margin: 0 0 20px;
        }

        .cp-ft-col a {
          display: block; text-decoration: none;
          font-family: 'Inter', sans-serif;
          font-size: 0.875rem; font-weight: 400;
          color: rgba(255,255,255,0.55);
          margin-bottom: 10px;
          transition: color 0.3s, padding-left 0.3s;
          position: relative;
        }
        .cp-ft-col a::before {
          content: '';
          position: absolute; left: -12px;
          top: 50%; transform: translateY(-50%);
          width: 6px; height: 1px;
          background: #fde047; opacity: 0;
          transition: opacity 0.3s;
        }
        .cp-ft-col a:hover { color: rgba(255,255,255,0.88); padding-left: 10px; }
        .cp-ft-col a:hover::before { opacity: 1; }

        /* ─── CONTACT ───────────────────────────── */
        .cp-ft-contact h4 {
          font-family: 'Inter', sans-serif;
          font-size: 0.6rem; font-weight: 600;
          letter-spacing: 5px;
          color: rgba(253,224,71,0.80); text-transform: uppercase;
          margin: 0 0 20px;
        }

        .cp-ft-contact p {
          font-family: 'Inter', sans-serif;
          font-size: 0.85rem; font-weight: 300;
          color: rgba(255,255,255,0.55);
          margin: 0 0 10px; line-height: 1.7;
        }

        /* ─── BOTTOM BAR ────────────────────────── */
        .cp-ft-bottom {
          display: flex; justify-content: space-between;
          align-items: center;
          padding-top: 36px;
          border-top: 1px solid rgba(255,255,255,0.04);
          position: relative; z-index: 2;
        }

        .cp-ft-legal {
          display: flex; gap: 20px; flex-wrap: wrap;
        }
        .cp-ft-legal span {
          font-family: 'Inter', sans-serif;
          font-size: 0.6rem; font-weight: 400;
          letter-spacing: 2px;
          color: rgba(255,255,255,0.30); text-transform: uppercase;
        }

        /* Scroll-to-top button */
        .cp-ft-scroll-btn {
          position: relative; overflow: hidden;
          display: inline-flex; align-items: center; gap: 10px;
          padding: 10px 22px;
          border: 1px solid rgba(253,224,71,0.18);
          background: transparent;
          color: rgba(255,255,255,0.55);
          font-family: 'Inter', sans-serif;
          font-size: 0.6rem; font-weight: 600;
          letter-spacing: 4px; text-transform: uppercase;
          cursor: pointer;
          transition: color 0.4s, border-color 0.4s;
        }
        .cp-ft-scroll-btn::before {
          content: ''; position: absolute; inset: 0;
          background: #fde047;
          transform: scaleX(0); transform-origin: left; z-index: 0;
          transition: transform 0.4s cubic-bezier(0.77,0,0.18,1);
        }
        .cp-ft-scroll-btn:hover::before { transform: scaleX(1); }
        .cp-ft-scroll-btn:hover { color: #000; border-color: #fde047; }
        .cp-ft-scroll-btn span,
        .cp-ft-scroll-btn svg { position: relative; z-index: 1; }

        /* ─── RESPONSIVE ────────────────────────── */
        @media (max-width: 1024px) {
          .cp-ft-grid { grid-template-columns: 1fr 1fr; gap: 38px; }
        }
        @media (max-width: 768px) {
          .cp-ft-grid {
            grid-template-columns: 1fr;
            gap: 32px; text-align: center;
          }
          .cp-ft-brand-pre { justify-content: center; }
          .cp-ft-tagline   { margin: 0 auto; }
          .cp-ft-socials   { justify-content: center; }
          .cp-ft-links     { flex-direction: column; gap: 28px; align-items: center; }
          .cp-ft-bottom    { flex-direction: column; gap: 18px; text-align: center; }
          .cp-ft-legal     { justify-content: center; gap: 10px; }
          .cp-ft-col a::before { display: none; }
          .cp-ft-col a:hover { padding-left: 0; }
        }
        @media (max-width: 480px) {
          .cp-ft-footer { padding: 65px 5% 32px; }
        }
      `}),(0,s.jsxs)(`footer`,{className:`cp-ft-footer`,children:[(0,s.jsx)(`div`,{className:`cp-ft-top-fade`}),(0,s.jsx)(`div`,{className:`cp-ft-ember`}),(0,s.jsxs)(`div`,{className:`cp-ft-grid`,children:[(0,s.jsxs)(`div`,{className:`cp-ft-brand`,children:[(0,s.jsxs)(`div`,{className:`cp-ft-brand-pre`,children:[(0,s.jsx)(`div`,{className:`cp-ft-brand-pre-line`}),(0,s.jsx)(`span`,{className:`cp-ft-brand-pre-text`,children:`EST. 2023`})]}),(0,s.jsx)(`h2`,{className:`cp-ft-logo`,children:`CINEMA PAYYAN`}),(0,s.jsx)(`div`,{className:`cp-ft-brand-rule`}),(0,s.jsx)(`p`,{className:`cp-ft-tagline`,children:`STORYTELLING THROUGH A CINEMATIC LENS.`}),(0,s.jsxs)(`div`,{className:`cp-ft-socials`,children:[(0,s.jsx)(`a`,{href:`https://www.instagram.com/cinemapayyan.inc/`,target:`_blank`,rel:`noreferrer`,"aria-label":`Instagram`,children:(0,s.jsx)(a,{})}),(0,s.jsx)(`a`,{href:`https://x.com/cinemapayyan`,target:`_blank`,rel:`noreferrer`,"aria-label":`Twitter`,children:(0,s.jsx)(i,{})}),(0,s.jsx)(`a`,{href:`https://www.youtube.com/@OpenPannaa`,target:`_blank`,rel:`noreferrer`,"aria-label":`YouTube`,children:(0,s.jsx)(r,{})})]})]}),(0,s.jsxs)(`div`,{className:`cp-ft-links`,children:[(0,s.jsxs)(`div`,{className:`cp-ft-col`,children:[(0,s.jsx)(`h4`,{children:`PRODUCTION`}),(0,s.jsx)(`a`,{href:`#work`,children:`Projects`}),(0,s.jsx)(`a`,{href:`#about`,children:`The Studio`}),(0,s.jsx)(`a`,{href:`https://woolen-sodalite-e73.notion.site/16909085b6758040a618e11e9b9dabef`,target:`_blank`,rel:`noreferrer`,children:`Munai Portal`})]}),(0,s.jsxs)(`div`,{className:`cp-ft-col`,children:[(0,s.jsx)(`h4`,{children:`SOCIALS`}),(0,s.jsx)(`a`,{href:`https://www.instagram.com/cinemapayyan.inc/`,target:`_blank`,rel:`noreferrer`,children:`Instagram`}),(0,s.jsx)(`a`,{href:`https://x.com/cinemapayyan`,target:`_blank`,rel:`noreferrer`,children:`X (Twitter)`}),(0,s.jsx)(`a`,{href:`https://www.youtube.com/@OpenPannaa`,target:`_blank`,rel:`noreferrer`,children:`YouTube`})]})]}),(0,s.jsxs)(`div`,{className:`cp-ft-contact`,children:[(0,s.jsx)(`h4`,{children:`INQUIRIES`}),(0,s.jsxs)(`p`,{children:[`cinemapayyanproductions`,(0,s.jsx)(`br`,{}),`@gmail.com`]}),(0,s.jsx)(`p`,{children:`Chennai, India`})]})]}),(0,s.jsxs)(`div`,{className:`cp-ft-bottom`,children:[(0,s.jsxs)(`div`,{className:`cp-ft-legal`,children:[(0,s.jsx)(`span`,{children:`© 2026 Cinema Payyan Productions.`}),(0,s.jsx)(`span`,{children:`All Rights Reserved.`})]}),(0,s.jsxs)(t.button,{className:`cp-ft-scroll-btn`,onClick:e,whileTap:{scale:.95},children:[(0,s.jsx)(`span`,{children:`BACK TO TOP`}),(0,s.jsx)(o,{size:10})]})]})]})]})};export{c as default};