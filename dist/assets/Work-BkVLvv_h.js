import{_ as e,b as t,f as n,t as r,v as i}from"./proxy-CdVpldvJ.js";import{t as a}from"./use-animation-frame-CqFRZKRY.js";import{a as o,i as s,o as c,s as l,t as u}from"./index-CrAGoCrL.js";import{n as d}from"./promoData-D4Nmz8wa.js";var f=t(i(),1);function p(e,t,n){(0,f.useInsertionEffect)(()=>e.on(t,n),[e,t,n])}function m(e){let t=c(e.getVelocity()),r=()=>{let i=e.getVelocity();t.set(i),i&&n.update(r)};return p(e,`change`,()=>{n.update(r,!1,!0)}),t}var h=e(),g={reel:`REEL`,photo:`PHOTOS`,youtube:`YOUTUBE`};function _({reels:e,label:t}){let n=(0,f.useRef)(null),r=e=>{let t=n.current;t&&t.scrollBy({left:e*t.clientWidth*.8,behavior:`smooth`})};return(0,h.jsxs)(`div`,{className:`rs-wrap`,children:[(0,h.jsx)(`div`,{className:`rs-track`,ref:n,"data-lenis-prevent":!0,role:`list`,"aria-label":t,children:e.map(e=>(0,h.jsxs)(`a`,{role:`listitem`,className:`rs-card`,href:e.href,target:`_blank`,rel:`noreferrer`,"aria-label":`${e.title} — opens on ${e.kind===`youtube`?`YouTube`:`Instagram`}`,children:[(0,h.jsxs)(`div`,{className:`rs-frame`,children:[(0,h.jsx)(`img`,{src:e.img,alt:``,loading:`lazy`,decoding:`async`,draggable:!1}),(0,h.jsx)(`span`,{className:`rs-kind${e.kind===`youtube`?` rs-kind--yt`:``}`,children:g[e.kind]})]}),(0,h.jsxs)(`div`,{className:`rs-meta`,children:[(0,h.jsx)(`p`,{className:`rs-date`,children:e.date||`\xA0`}),(0,h.jsx)(`h4`,{className:`rs-title`,children:e.title}),(0,h.jsx)(`p`,{className:`rs-note`,children:e.note})]})]},e.id))}),e.length>2&&(0,h.jsxs)(`div`,{className:`rs-nav`,children:[(0,h.jsx)(`button`,{type:`button`,onClick:()=>r(-1),"aria-label":`Scroll left`,children:`←`}),(0,h.jsx)(`button`,{type:`button`,onClick:()=>r(1),"aria-label":`Scroll right`,children:`→`})]})]})}var v=`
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
`;function y(){let[e,t]=(0,f.useState)(d[0].id),n=d.find(t=>t.id===e)??d[0];return(0,h.jsxs)(`div`,{className:`cpf-wrap`,children:[(0,h.jsx)(`style`,{children:`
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
`}),(0,h.jsx)(`style`,{children:v}),(0,h.jsxs)(`div`,{className:`cpf-head`,children:[(0,h.jsxs)(`div`,{children:[(0,h.jsxs)(`div`,{className:`cpf-pre`,children:[(0,h.jsx)(`div`,{className:`cpf-pre-line`}),(0,h.jsx)(`span`,{className:`cpf-pre-text`,children:`THE PORTFOLIO`})]}),(0,h.jsxs)(`h2`,{className:`cpf-title`,children:[`CAMPAIGN `,(0,h.jsx)(`span`,{children:`REELS`})]})]}),(0,h.jsx)(`div`,{className:`cpf-tabs`,role:`tablist`,"aria-label":`Campaigns`,children:d.map((n,r)=>(0,h.jsxs)(`button`,{type:`button`,role:`tab`,id:`cpf-tab-${n.id}`,"aria-selected":n.id===e,"aria-controls":`cpf-panel`,className:`cpf-tab`,onClick:()=>t(n.id),children:[n.film,(0,h.jsx)(`sup`,{children:String(r+1).padStart(2,`0`)})]},n.id))})]}),(0,h.jsx)(l,{mode:`wait`,children:(0,h.jsxs)(r.div,{id:`cpf-panel`,role:`tabpanel`,"aria-labelledby":`cpf-tab-${n.id}`,initial:{opacity:0,y:10},animate:{opacity:1,y:0},exit:{opacity:0,y:-6},transition:{duration:.25},children:[(0,h.jsxs)(`div`,{className:`cpf-brief`,children:[(0,h.jsx)(`p`,{className:`cpf-tagline`,children:n.tagline}),(0,h.jsx)(`p`,{className:`cpf-credits`,children:n.credits})]}),(0,h.jsx)(_,{reels:n.reels,label:`${n.film} campaign reels`})]},n.id)})]})}var b=[{id:0,img:u.RamayanaPoster,title:`RAMAYANA`},{id:1,img:u.mahaveeran,title:`MAAVEERAN`},{id:2,img:u.chitha,title:`CHITHA`},{id:3,img:u.coustdy,title:`CUSTODY`},{id:4,img:u.ptsir,title:`PT SIR`},{id:5,img:u.Eraivan,title:`ERAIVAN`},{id:6,img:u.madrasMatniee,title:`MADRAS MATINEE`},{id:7,img:u.dear,title:`DEAR`},{id:8,img:u.Angammal,title:`ANGAMMAL`},{id:9,img:u.Kumki2,title:`KUMKI 2`},{id:10,img:u.Gevi,title:`GEVI`},{id:11,img:u.RetroImg,title:`RETRO`},{id:12,img:u.KadalReset,title:`KADAL RESET REPEAT`},{id:13,img:u.SnakeAndLader,title:`SNAKE & LADDER`},{id:14,img:u.Adipurshan,title:`ADIPURUSHAN`},{id:15,img:u.Ragut,title:`RAGU THATHA`},{id:16,img:u.Adiya,title:`ADIYA`}],x=[...b,...b],S=()=>{let e=c(0),t=c(0);(0,f.useEffect)(()=>{let e=()=>t.set(window.scrollY);return window.addEventListener(`scroll`,e),()=>window.removeEventListener(`scroll`,e)},[t]);let n=o(s(m(t),{damping:50,stiffness:400}),[0,1e3],[0,2],{clamp:!1});a((t,r)=>{let i=r/16*-.005;i+=n.get()*i;let a=e.get()+i;a<=-50?a=0:a>0&&(a=-50),e.set(a)});let i=o(e,e=>`${e}%`);return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(`style`,{children:`

        :root {
          --font-display : 'Bebas Neue', sans-serif;
          --font-body    : 'Inter', sans-serif;
          --cyan         : #32c5f4;
          --yellow       : #fde047;
          --white        : #ffffff;
          --black        : #000000;
          --work-bg      : #111009;
        }

        /* ─── SECTION ─────────────────────────────── */
        .cp-work-section {
          background: var(--work-bg);
          padding: 100px 0 110px;
          overflow: hidden;
          width: 100%;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
        }

        /* Warm yellow glow — top right corner */
        .cp-work-section::after {
          content: '';
          position: absolute;
          top: -80px;
          right: -80px;
          width: 520px;
          height: 520px;
          background: radial-gradient(circle, rgba(253,224,71,0.06) 0%, transparent 65%);
          pointer-events: none;
          z-index: 0;
        }

        /* Cyan glow — bottom left */
        .cp-work-section::before {
          content: '';
          position: absolute;
          bottom: -60px;
          left: -60px;
          width: 420px;
          height: 420px;
          background: radial-gradient(circle, rgba(50,197,244,0.05) 0%, transparent 65%);
          pointer-events: none;
          z-index: 0;
        }

        /* Subtle warm grain texture overlay */
        .cp-work-noise {
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E");
          background-size: 160px 160px;
          opacity: 0.35;
          pointer-events: none;
          z-index: 0;
        }

        /* top border rule */
        .cp-work-top-rule {
          position: absolute;
          top: 0; left: 8%; right: 8%;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(253,224,71,0.10) 50%, transparent);
          pointer-events: none;
          z-index: 1;
        }

        /* ─── HEADER ──────────────────────────────── */
        .cp-work-header {
          padding: 0 clamp(20px, 8%, 80px);
          margin-bottom: 50px;
          position: relative;
          z-index: 2;
        }

        /* pre-label — Inter */
        .cp-work-pre {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }
        .cp-work-pre-line {
          width: 32px; height: 1px;
          background: var(--yellow);
          opacity: 0.5;
          flex-shrink: 0;
        }
        .cp-work-pre-text {
          font-family: var(--font-body);
          font-size: 0.65rem;
          font-weight: 500;
          letter-spacing: 5px;
          color: rgba(253,224,71,0.85);
          text-transform: uppercase;
        }

        /* main title — Bebas Neue */
        .cp-work-title {
          font-family: var(--font-display);
          font-size: clamp(3.5rem, 11vw, 9rem);
          font-weight: 400;
          font-style: normal;
          color: var(--white);
          line-height: 0.92;
          letter-spacing: 2px;
          margin: 0 0 16px;
          /* warm text shadow to reinforce non-black bg */
          text-shadow: 0 0 80px rgba(253,224,71,0.08);
        }
        .cp-work-title-stroke {
          font-family: var(--font-display);
          font-weight: 400;
          font-style: normal;
          -webkit-text-stroke: 1.5px var(--cyan);
          color: transparent;
          letter-spacing: 2px;
        }

        /* gradient rule */
        .cp-work-rule {
          width: 280px;
          height: 1px;
          background: linear-gradient(90deg, rgba(253,224,71,0.3), rgba(50,197,244,0.2), transparent);
          margin-bottom: 16px;
        }

        /* partner tag — Inter */
        .cp-work-tag {
          font-family: var(--font-body);
          font-size: 0.65rem;
          font-weight: 500;
          letter-spacing: 5px;
          color: rgba(253,224,71,0.75);
          text-transform: uppercase;
          margin: 0;
        }

        /* ─── MARQUEE ─────────────────────────────── */
        .cp-marquee-wrapper {
          display: flex;
          width: 100%;
          cursor: grab;
          mask-image: linear-gradient(to right, transparent, black 4%, black 96%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 4%, black 96%, transparent);
          overflow: hidden;
          position: relative;
          z-index: 2;
        }
        .cp-marquee-wrapper:active { cursor: grabbing; }

        .cp-marquee-track {
          display: flex;
          gap: 20px;
          will-change: transform;
          padding: 10px 0 18px;
        }

        /* ─── FILM CARD ───────────────────────────── */
        .cp-film-card {
          flex: 0 0 400px;
          height: 570px;
          position: relative;
          overflow: hidden;
          flex-shrink: 0;
          transition: transform 0.6s cubic-bezier(0.16,1,0.3,1);
        }
        .cp-film-card:hover {
          transform: translateY(-12px);
          z-index: 5;
        }

        .cp-img-box {
          width: 100%;
          height: 100%;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.06);
          background: #0d0b07;
          position: relative;
        }
        .cp-film-card:hover .cp-img-box {
          border-color: rgba(50,197,244,0.22);
          box-shadow: 0 14px 44px rgba(0,0,0,0.75), 0 0 20px rgba(253,224,71,0.04);
        }

        .cp-img-box::before {
          content: '';
          position: absolute;
          top: 8px; left: 8px;
          width: 10px; height: 10px;
          border-top: 1px solid rgba(253,224,71,0.4);
          border-left: 1px solid rgba(253,224,71,0.4);
          z-index: 4;
          pointer-events: none;
        }
        .cp-img-box::after {
          content: '';
          position: absolute;
          bottom: 8px; right: 8px;
          width: 10px; height: 10px;
          border-bottom: 1px solid rgba(253,224,71,0.4);
          border-right: 1px solid rgba(253,224,71,0.4);
          z-index: 4;
          pointer-events: none;
        }

        .cp-img-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 1.1s cubic-bezier(0.16,1,0.3,1);
          pointer-events: none;
          user-select: none;
        }
        .cp-film-card:hover .cp-img-box img {
          transform: scale(1.06);
        }

        /* overlay */
        .cp-card-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(17,16,9,0.92) 0%,
            rgba(17,16,9,0.18) 45%,
            transparent 65%
          );
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 26px;
          z-index: 2;
        }
        .cp-card-overlay::before {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(50,197,244,0.05);
          opacity: 0;
          transition: opacity 0.4s;
          z-index: -1;
        }
        .cp-film-card:hover .cp-card-overlay::before { opacity: 1; }

        /* promo label — Inter */
        .cp-card-label {
          font-family: var(--font-body);
          font-size: 0.6rem;
          font-weight: 500;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: rgba(50,197,244,0.95);
          margin-bottom: 6px;
          display: block;
        }

        /* film title — Bebas Neue */
        .cp-card-title {
          font-family: var(--font-display);
          font-size: clamp(1.8rem, 3vw, 2.8rem);
          font-weight: 400;
          font-style: normal;
          color: var(--white);
          margin: 0;
          letter-spacing: 1.5px;
          line-height: 1;
          transition: color 0.35s;
        }
        .cp-film-card:hover .cp-card-title { color: var(--yellow); }

        /* ─── HINT BAR ────────────────────────────── */
        .cp-work-hint {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-top: 46px;
          gap: 12px;
          position: relative;
          z-index: 2;
        }

        .cp-hint-line {
          width: 80px; height: 1px;
          background: rgba(255,255,255,0.07);
          position: relative;
          overflow: hidden;
        }

        .cp-hint-fill {
          position: absolute;
          width: 100%; height: 100%;
          background: linear-gradient(90deg, var(--cyan), var(--yellow));
        }

        /* hint text — Inter */
        .cp-hint-text {
          font-family: var(--font-body);
          font-size: 0.6rem;
          font-weight: 400;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.45);
        }

        /* ─── RESPONSIVE ──────────────────────────── */
        @media (max-width: 1024px) {
          .cp-film-card { flex: 0 0 320px; height: 460px; }
        }
        @media (max-width: 600px) {
          .cp-work-section { padding: 70px 0 80px; }
          .cp-film-card { flex: 0 0 240px; height: 350px; }
          .cp-work-title { font-size: 3.5rem; }
          .cp-card-overlay { padding: 18px; }
          .cp-card-title { font-size: 1.6rem; }
        }
      `}),(0,h.jsxs)(`section`,{className:`cp-work-section`,children:[(0,h.jsx)(`div`,{className:`cp-work-top-rule`}),(0,h.jsx)(`div`,{className:`cp-work-noise`}),(0,h.jsxs)(`div`,{className:`cp-work-header`,children:[(0,h.jsxs)(`div`,{className:`cp-work-pre`,children:[(0,h.jsx)(`div`,{className:`cp-work-pre-line`}),(0,h.jsx)(`span`,{className:`cp-work-pre-text`,children:`CINEMAPAYYAN INC`})]}),(0,h.jsxs)(`h1`,{className:`cp-work-title`,children:[`FINISHED`,` `,(0,h.jsx)(`span`,{className:`cp-work-title-stroke`,children:`PROJECTS`})]}),(0,h.jsx)(`div`,{className:`cp-work-rule`}),(0,h.jsx)(`p`,{className:`cp-work-tag`,children:`PROMOTIONAL PARTNER`})]}),(0,h.jsx)(`div`,{className:`cp-marquee-wrapper`,children:(0,h.jsx)(r.div,{className:`cp-marquee-track`,style:{x:i},drag:`x`,dragConstraints:{left:0,right:0},onDrag:(t,n)=>{e.set(e.get()+n.delta.x*.01)},children:x.map((e,t)=>(0,h.jsx)(`div`,{className:`cp-film-card`,children:(0,h.jsxs)(`div`,{className:`cp-img-box`,children:[(0,h.jsx)(`img`,{loading:`lazy`,decoding:`async`,src:e.img,alt:e.title,draggable:!1}),(0,h.jsxs)(`div`,{className:`cp-card-overlay`,children:[(0,h.jsx)(`span`,{className:`cp-card-label`,children:`PROMOTIONAL PARTNER`}),(0,h.jsx)(`h2`,{className:`cp-card-title`,children:e.title})]})]})},t))})}),(0,h.jsxs)(`div`,{className:`cp-work-hint`,children:[(0,h.jsx)(`div`,{className:`cp-hint-line`,children:(0,h.jsx)(r.div,{className:`cp-hint-fill`,animate:{x:[`-100%`,`100%`]},transition:{repeat:1/0,duration:6,ease:`linear`}})}),(0,h.jsx)(`span`,{className:`cp-hint-text`,children:`CINEMATIC VIEW\xA0•\xA0DRAG TO SHIFT`})]}),(0,h.jsx)(y,{})]})]})};export{S as default};