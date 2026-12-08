import{_ as e,b as t,t as n,v as r}from"./proxy-CdVpldvJ.js";import{t as i}from"./index-WHcScTsZ.js";import{t as a}from"./createLucideIcon-dU4eqQ3p.js";import{t as o}from"./clapperboard-BC8k0e3z.js";var s=t(r(),1),c=e();function l({children:e,className:t=``,onClick:r,href:i,target:a,rel:o}){let[l,u]=(0,s.useState)({x:0,y:0}),[d,f]=(0,s.useState)(!1);(0,s.useEffect)(()=>{if(typeof window>`u`)return;let e=window.matchMedia(`(pointer: fine)`),t=()=>{let t=e.matches;f(t),t||u({x:0,y:0})};return t(),e.addEventListener(`change`,t),()=>e.removeEventListener(`change`,t)},[]);let p={onMouseMove:d?e=>{if(!d)return;let{clientX:t,clientY:n}=e,{height:r,width:i,left:a,top:o}=e.currentTarget.getBoundingClientRect(),s=t-(a+i/2),c=n-(o+r/2);u({x:s*.3,y:c*.3})}:void 0,onMouseLeave:d?()=>{u({x:0,y:0})}:void 0,className:t,animate:{x:d?l.x:0,y:d?l.y:0},transition:{type:`spring`,stiffness:150,damping:15,mass:.1},onClick:r};return i?(0,c.jsx)(n.a,{href:i,target:a,rel:o,...p,children:e}):(0,c.jsx)(n.button,{...p,children:e})}var u=a(`arrow-up-right`,[[`path`,{d:`M7 7h10v10`,key:`1tivn9`}],[`path`,{d:`M7 17 17 7`,key:`1vkiza`}]]),d=a(`mail`,[[`path`,{d:`m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7`,key:`132q7q`}],[`rect`,{x:`2`,y:`4`,width:`20`,height:`16`,rx:`2`,key:`izxlao`}]]),f=a(`rocket`,[[`path`,{d:`M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5`,key:`qeys4`}],[`path`,{d:`M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09`,key:`u4xsad`}],[`path`,{d:`M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z`,key:`676m9`}],[`path`,{d:`M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05`,key:`92ym6u`}]]),p=a(`shield-check`,[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}],[`path`,{d:`m9 12 2 2 4-4`,key:`dzmm74`}]]),m=a(`trophy`,[[`path`,{d:`M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978`,key:`1n3hpd`}],[`path`,{d:`M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978`,key:`rfe1zi`}],[`path`,{d:`M18 9h1.5a1 1 0 0 0 0-5H18`,key:`7xy6bh`}],[`path`,{d:`M4 22h16`,key:`57wxv0`}],[`path`,{d:`M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z`,key:`1mhfuq`}],[`path`,{d:`M6 9H4.5a1 1 0 0 1 0-5H6`,key:`tex48p`}]]),h=()=>{let e=[i.Thalivar,i.Vijay,i.Danush,i.Str,i.Nani,i.Prabas,i.Lokash,i.Vp,i.Keerthi,i.AnirutRavi,i.Tyagaraja],t=(0,s.useRef)(null),r=(0,s.useRef)(!1),a=(0,s.useRef)(0),h=(0,s.useRef)(0),g=(0,s.useRef)(0),_=(0,s.useRef)(1),v=(0,s.useRef)(!1),[y,b]=(0,s.useState)(0),x=(0,s.useCallback)(()=>{let n=t.current;if(!n)return;let r=n.scrollWidth/3,i=((n.scrollLeft-r/3)%r+r)%r;b(Math.round(i/316)%e.length)},[e.length]),S=(0,s.useCallback)(function e(){let n=t.current;if(n){if(!v.current){n.scrollLeft+=_.current;let e=n.scrollWidth/3;n.scrollLeft>=e*2&&(n.scrollLeft-=e),n.scrollLeft<=0&&(n.scrollLeft+=e)}x(),g.current=requestAnimationFrame(e)}},[x]);(0,s.useEffect)(()=>{let e=t.current;return e&&(e.scrollLeft=e.scrollWidth/3),g.current=requestAnimationFrame(S),()=>cancelAnimationFrame(g.current)},[S]);let C=e=>{r.current=!0,v.current=!0,a.current=e.pageX-(t.current?.offsetLeft??0),h.current=t.current?.scrollLeft??0,t.current&&(t.current.style.cursor=`grabbing`)},w=e=>{if(!r.current)return;e.preventDefault();let n=t.current;if(!n)return;let i=e.pageX-n.offsetLeft;n.scrollLeft=h.current-(i-a.current)*1.5,x()},T=()=>{r.current=!1,v.current=!1,t.current&&(t.current.style.cursor=`grab`)},E=e=>{v.current=!0,a.current=e.touches[0].pageX-(t.current?.offsetLeft??0),h.current=t.current?.scrollLeft??0},D=e=>{let n=t.current;n&&(n.scrollLeft=h.current-(e.touches[0].pageX-n.offsetLeft-a.current)*1.5,x())},O=()=>{v.current=!1},k=[...e,...e,...e];return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(`style`,{children:`

        :root {
          --cyan: #32c5f4;
          --yellow: #fde047;
          --black: #000000;
          --white: #ffffff;
          --acc-bg: #050d1a;
        }

        .gold-text { color: var(--yellow) !important; }
        .cyan-text { color: var(--cyan) !important; }
        .gold-bg   { background: var(--yellow) !important; }
        .cyan-bg   { background: var(--cyan) !important; }

        .acc-universe-v4 {
          background: var(--acc-bg);
          overflow: hidden;
          position: relative;
        }
        .acc-universe-v4::before {
          content: '';
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse at 0% 0%,    rgba(50,197,244,0.07) 0%, transparent 55%),
            radial-gradient(ellipse at 100% 100%, rgba(253,224,71,0.05) 0%, transparent 55%);
          pointer-events: none; z-index: 0;
        }

        /* ── HERO ── */
        .acc-hero-parallax {
          position: relative; min-height: 320px;
          background-size: cover; background-position: center top;
          background-attachment: fixed;
          display: flex; flex-direction: column; justify-content: flex-end;
        }
        .acc-hero-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(5,13,26,0.25) 0%,
            rgba(5,13,26,0.58) 50%,
            rgba(5,13,26,0.97) 100%
          );
          pointer-events: none;
        }
        .acc-hero-content {
          position: relative; z-index: 2;
          padding: clamp(24px,6%,60px) clamp(20px,6%,60px) 0;
          max-width: 1200px; margin: 0 auto; width: 100%; box-sizing: border-box;
        }
        .acc-pre-title {
          display: block;
          font-family: 'Inter', sans-serif;
          font-size: clamp(0.48rem,1.5vw,0.62rem);
          font-weight: 400; letter-spacing: 6px;
          color: rgba(253,224,71,0.85); text-transform: uppercase; margin-bottom: 12px;
        }
        .acc-main-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(3.5rem,11vw,8rem);
          font-weight: 400; color: var(--white);
          line-height: 0.9; letter-spacing: 4px; margin: 0;
        }
        .acc-main-title-accent { color: var(--yellow); display: block; }

        /* ── CREDO TRAIN ── */
        .acc-credo-train {
          position: relative; z-index: 2; overflow: hidden;
          margin-top: 40px;
          border-top: 1px solid rgba(50,197,244,0.12);
          border-bottom: 1px solid rgba(50,197,244,0.12);
          padding: 10px 0;
          background: rgba(5,13,26,0.6);
        }
        .acc-train-track {
          display: flex; width: max-content;
          animation: acc-train-scroll 18s linear infinite; will-change: transform;
        }
        @keyframes acc-train-scroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .acc-track-item { display: flex; white-space: nowrap; }
        .acc-track-item span {
          font-family: 'Inter', sans-serif;
          font-size: clamp(0.48rem,1.5vw,0.62rem);
          font-weight: 400; letter-spacing: 5px;
          color: rgba(253,224,71,0.75); text-transform: uppercase; padding: 0 4px;
        }

        /* ── WRAPPER ── */
        .acc-wrapper {
          max-width: 1200px; margin: 0 auto;
          padding: 0 clamp(20px,6%,60px) 100px;
          box-sizing: border-box; position: relative; z-index: 1;
        }

        /* ── MISSION HUB ── */
        .acc-mission-hub {
          display: grid; grid-template-columns: 1fr 1.4fr;
          gap: 36px; align-items: stretch; margin-bottom: 70px;
        }
        .acc-visual-side {
          display: flex; justify-content: center;
          align-items: stretch; padding-bottom: 30px; align-self: stretch;
        }
        .acc-portrait-container {
          position: relative; display: flex; flex-direction: column;
          width: 100%; height: 100%; padding-bottom: 28px;
        }
        .acc-img-glow {
          position: absolute; inset: -20px;
          background: radial-gradient(circle at center, rgba(50,197,244,0.10) 0%, transparent 65%);
          pointer-events: none;
        }
        .acc-portrait-img {
          display: block; width: 100%; height: 100%; max-width: 100%;
          object-fit: cover; position: relative; z-index: 1;
          box-shadow: 0 24px 60px rgba(0,0,0,0.95), 0 0 40px rgba(50,197,244,0.08);
        }

        /* ── ACTION ROW & BUTTONS ── */
        .acc-action-row { display: flex; align-items: stretch; gap: 16px; flex-wrap: wrap; margin-top: 6px; }
        .acc-btn-solid {
          position: relative; overflow: hidden;
          display: inline-flex; align-items: center; justify-content: center; gap: 10px;
          padding: 0 28px; height: 48px; box-sizing: border-box; margin: 0;
          border: 1px solid var(--cyan);
          color: var(--black); background: var(--cyan); text-decoration: none;
          font-family: 'Inter', sans-serif;
          font-size: clamp(0.44rem,1.2vw,0.56rem); line-height: 1;
          font-weight: 700; letter-spacing: 4px; text-transform: uppercase;
          transition: color 0.4s; width: fit-content; cursor: pointer;
        }
        .acc-btn-solid::before {
          content: ''; position: absolute; inset: 0; background: var(--yellow);
          transform-origin: left; transform: scaleX(0); z-index: 0;
          transition: transform 0.4s cubic-bezier(0.77,0,0.18,1);
        }
        .acc-btn-solid:hover::before { transform: scaleX(1); }
        .acc-btn-solid span, .acc-btn-solid svg { position: relative; z-index: 1; }

        .acc-text-side { display: flex; flex-direction: column; gap: 22px; }

        .acc-pill-label {
          display: inline-flex; align-items: center; gap: 8px;
          font-family: 'Inter', sans-serif;
          font-size: clamp(0.44rem,1.2vw,0.58rem);
          font-weight: 400; letter-spacing: 4px;
          color: rgba(255,255,255,0.7); text-transform: uppercase;
          border: 1px solid rgba(253,224,71,0.25); padding: 7px 14px; width: fit-content;
        }
        .acc-heading {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(2.2rem,5vw,4rem);
          font-weight: 400; color: var(--white);
          line-height: 0.95; letter-spacing: 3px; margin: 0;
        }
        .acc-heading-accent { color: var(--cyan); }
        .acc-heading-rule {
          width: 100%; height: 1px;
          background: linear-gradient(90deg, rgba(253,224,71,0.35), rgba(50,197,244,0.2), transparent);
        }
        .acc-body {
          font-family: 'Inter', sans-serif;
          font-size: clamp(0.82rem,1.2vw,0.95rem);
          font-weight: 300; color: rgba(255,255,255,0.60); line-height: 1.9; margin: 0;
        }
        .acc-body strong {
          color: var(--white); font-weight: 700;
          border-bottom: 1px solid rgba(253,224,71,0.4);
        }

        .acc-feature-stack { display: flex; flex-direction: column; gap: 14px; }
        .acc-feature-card {
          display: flex; align-items: flex-start; gap: 16px;
          padding: 18px 20px;
          border: 1px solid rgba(255,255,255,0.07);
          background: rgba(255,255,255,0.025);
          transition: border-color 0.3s, background 0.3s;
        }
        .acc-feature-card:hover {
          border-color: rgba(253,224,71,0.2);
          background: rgba(253,224,71,0.03);
        }
        .highlight-card {
          border-color: rgba(50,197,244,0.2);
          background: rgba(50,197,244,0.04);
        }
        .highlight-card:hover {
          border-color: rgba(50,197,244,0.4);
          background: rgba(50,197,244,0.07);
        }
        .acc-feature-icon {
          width: 42px; height: 42px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
        }
        .acc-feature-text { display: flex; flex-direction: column; gap: 5px; }
        .acc-feature-text h4 {
          font-family: 'Inter', sans-serif;
          font-size: clamp(0.52rem,1.2vw,0.64rem);
          font-weight: 700; letter-spacing: 3px; text-transform: uppercase;
          color: rgba(255,255,255,0.9); margin: 0;
        }
        .acc-feature-text p {
          font-family: 'Inter', sans-serif;
          font-size: clamp(0.78rem,1.1vw,0.88rem);
          font-weight: 300; color: rgba(255,255,255,0.60); margin: 0; line-height: 1.65;
        }


        .acc-cta {
          position: relative; overflow: hidden;
          display: inline-flex; align-items: center; justify-content: center; gap: 10px;
          padding: 0 28px; height: 48px; box-sizing: border-box; margin: 0;
          border: 1px solid var(--yellow);
          color: var(--yellow); text-decoration: none;
          font-family: 'Inter', sans-serif;
          font-size: clamp(0.44rem,1.2vw,0.56rem); line-height: 1;
          font-weight: 700; letter-spacing: 4px; text-transform: uppercase;
          transition: color 0.4s; width: fit-content;
        }
        .acc-cta::before {
          content: ''; position: absolute; inset: 0; background: var(--yellow);
          transform-origin: left; transform: scaleX(0); z-index: 0;
          transition: transform 0.4s cubic-bezier(0.77,0,0.18,1);
        }
        .acc-cta:hover::before { transform: scaleX(1); }
        .acc-cta:hover { color: var(--black); }
        .acc-cta span, .acc-cta svg { position: relative; z-index: 1; }

        /* ── LEGACY REEL ── */
        .acc-legacy-reel { display: flex; flex-direction: column; gap: 28px; }
        .acc-reel-title {
          display: flex; flex-direction: column;
          align-items: center; gap: 10px; text-align: center;
        }
        .acc-reel-pre { display: flex; align-items: center; gap: 16px; }
        .acc-reel-pre-line {
          width: 40px; height: 1px;
          background: linear-gradient(90deg, transparent, rgba(253,224,71,0.5));
        }
        .acc-reel-pre-line:last-child {
          background: linear-gradient(90deg, rgba(253,224,71,0.5), transparent);
        }
        .acc-reel-pre-text {
          font-family: 'Inter', sans-serif;
          font-size: clamp(0.44rem,1.2vw,0.58rem);
          font-weight: 400; letter-spacing: 6px;
          color: rgba(253,224,71,0.85); text-transform: uppercase;
        }
        .acc-reel-title h4 {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(2rem,4.5vw,3.2rem);
          font-weight: 400; letter-spacing: 4px; color: var(--white); margin: 0;
        }

        /* ── SLIDER ── */
        .acc-slider-wrap { position: relative; display: flex; align-items: center; }
        .acc-slider-track {
          display: flex; gap: 16px; overflow-x: hidden;
          scroll-behavior: auto; cursor: grab; user-select: none;
          padding: 10px 0 20px; width: 100%;
          mask-image: linear-gradient(90deg, transparent, black 60px, black calc(100% - 60px), transparent);
          -webkit-mask-image: linear-gradient(90deg, transparent, black 60px, black calc(100% - 60px), transparent);
        }
        .acc-slide-card { flex-shrink: 0; width: 300px; }
        .acc-card-inner {
          position: relative; width: 100%; aspect-ratio: 3/4;
          overflow: hidden;
          border: 1px solid rgba(50,197,244,0.08);
          background: #020810;
          transition: border-color 0.35s, transform 0.4s;
        }
        .acc-card-inner:hover {
          border-color: rgba(253,224,71,0.28);
          transform: translateY(-6px);
          box-shadow: 0 20px 50px rgba(0,0,0,0.7), 0 0 20px rgba(50,197,244,0.06);
        }
        .acc-card-inner img {
          width: 100%; height: 100%; object-fit: cover; display: block;
          pointer-events: none; transition: transform 0.5s ease;
        }
        .acc-card-inner:hover img { transform: scale(1.06); }
        .acc-card-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to bottom, transparent 55%, rgba(5,13,26,0.55) 100%);
          pointer-events: none;
        }
        .acc-card-corner-tl, .acc-card-corner-br {
          position: absolute; width: 12px; height: 12px;
          pointer-events: none; z-index: 4;
        }
        .acc-card-corner-tl {
          top: 8px; left: 8px;
          border-top: 1px solid rgba(253,224,71,0.5);
          border-left: 1px solid rgba(253,224,71,0.5);
        }
        .acc-card-corner-br {
          bottom: 8px; right: 8px;
          border-bottom: 1px solid rgba(50,197,244,0.4);
          border-right: 1px solid rgba(50,197,244,0.4);
        }
        .acc-legacy-badge {
          position: absolute; bottom: 10px; left: 65px;
          display: flex; align-items: center; gap: 6px;
          font-family: 'Inter', sans-serif;
          font-size: clamp(0.42rem,1vw,0.52rem);
          font-weight: 400; letter-spacing: 3px;
          color: rgba(255,255,255,0.9);
          background: rgba(5,13,26,0.88);
          border: 1px solid rgba(50,197,244,0.15);
          padding: 5px 10px; text-transform: uppercase; z-index: 5;
        }

        /* ── PROGRESS BAR ── */
        .acc-progress-bar-wrap {
          display: flex; align-items: center; gap: 14px; padding: 0 4px;
        }
        .acc-progress-label {
          font-family: 'Inter', sans-serif;
          font-size: clamp(0.44rem,1vw,0.54rem);
          font-weight: 400; letter-spacing: 3px;
          color: rgba(255,255,255,0.35); text-transform: uppercase;
          white-space: nowrap; flex-shrink: 0;
        }
        .acc-progress-label span { color: var(--yellow); font-weight: 700; }
        .acc-progress-track {
          flex: 1; height: 2px;
          background: rgba(255,255,255,0.07);
          position: relative; overflow: visible;
        }
        .acc-progress-fill {
          position: absolute; top: 0; left: 0; height: 100%;
          background: linear-gradient(90deg, var(--cyan), var(--yellow));
          border-radius: 1px;
          transition: width 0.35s cubic-bezier(0.77,0,0.18,1);
          box-shadow: 0 0 8px rgba(253,224,71,0.4);
        }
        .acc-progress-fill::after {
          content: ''; position: absolute; right: -4px; top: 50%;
          transform: translateY(-50%);
          width: 8px; height: 8px; border-radius: 50%;
          background: var(--yellow);
          box-shadow: 0 0 10px var(--yellow), 0 0 20px rgba(253,224,71,0.5);
        }
        .acc-progress-ticks {
          position: absolute; top: 6px; left: 0; width: 100%;
          display: flex; justify-content: space-between;
        }
        .acc-progress-tick {
          width: 1px; height: 4px;
          background: rgba(255,255,255,0.10); flex-shrink: 0;
        }
        .acc-drag-hint {
          font-family: 'Inter', sans-serif;
          font-size: clamp(0.44rem,1.2vw,0.56rem);
          font-weight: 400; letter-spacing: 5px;
          color: rgba(255,255,255,0.35); text-transform: uppercase;
          text-align: center; margin: 0;
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 960px) {
          .acc-mission-hub {
            grid-template-columns: 1fr; gap: 40px;
            margin-bottom: 70px; text-align: center;
          }
          .acc-visual-side   { justify-content: center; padding-bottom: 30px; }
          .acc-pill-label    { margin: 0 auto; }
          .acc-heading-rule  { max-width: 360px; margin: 0 auto; }
          .acc-action-row    { justify-content: center; }
          .acc-portrait-img  { max-width: 280px; }
          .acc-feature-stack { text-align: left; }
        }
        @media (max-width: 700px) {
          .acc-hero-parallax  { min-height: 220px; background-attachment: scroll; }
          .acc-hero-content   { padding: 20px 16px 0; }
          .acc-credo-train    { margin-top: 50%; }
          .acc-wrapper        { padding: 70px 16px 80px; }
          .acc-mission-hub    { gap: 32px; margin-bottom: 56px; }
          .acc-slide-card     { width: 220px; }
          .acc-feature-card   { padding: 14px 16px; }
          .acc-progress-label { display: none; }
        }
        @media (max-width: 480px) {
          .acc-slide-card    { width: 180px; }
          .acc-main-title    { letter-spacing: 2px; }
          .acc-wrapper       { padding: 10px 14px 70px; }
          .acc-portrait-img  { max-width: 240px; }
          .acc-btn-solid, .acc-cta { font-size: 0.44rem; letter-spacing: 3px; padding: 0 20px; height: 42px; }
        }
      `}),(0,c.jsxs)(`section`,{className:`acc-universe-v4`,children:[(0,c.jsxs)(`div`,{className:`acc-hero-parallax`,style:{backgroundImage:`url(${i.Bannerrr2})`},children:[(0,c.jsx)(`div`,{className:`acc-hero-overlay`}),(0,c.jsxs)(`div`,{className:`acc-hero-content`,children:[(0,c.jsx)(`span`,{className:`acc-pre-title`,children:`ESTABLISHED INDUSTRY LINKS`}),(0,c.jsxs)(`h2`,{className:`acc-main-title`,children:[`THE`,` `,(0,c.jsx)(`span`,{className:`gold-text acc-main-title-accent`,children:`ACCELERATOR`})]})]}),(0,c.jsx)(`div`,{className:`acc-credo-train`,children:(0,c.jsx)(`div`,{className:`acc-train-track`,children:[...[,,]].map((e,t)=>(0,c.jsxs)(`div`,{className:`acc-track-item`,children:[(0,c.jsx)(`span`,{children:`WE REDEFINE EVERY DAY \xA0•\xA0`}),(0,c.jsx)(`span`,{children:`WE REDEFINE EVERY DAY \xA0•\xA0`}),(0,c.jsx)(`span`,{children:`WE REDEFINE EVERY DAY \xA0•\xA0`}),(0,c.jsx)(`span`,{children:`WE REDEFINE EVERY DAY \xA0•\xA0`})]},t))})})]}),(0,c.jsxs)(`div`,{className:`acc-wrapper`,children:[(0,c.jsxs)(`div`,{className:`acc-mission-hub`,children:[(0,c.jsx)(`div`,{className:`acc-visual-side`,children:(0,c.jsxs)(`div`,{className:`acc-portrait-container`,children:[(0,c.jsx)(`div`,{className:`acc-img-glow`}),(0,c.jsx)(`img`,{loading:`lazy`,decoding:`async`,src:i.AbishakeWhite,alt:`Abishek Raaja`,className:`acc-portrait-img`})]})}),(0,c.jsxs)(n.div,{className:`acc-text-side`,initial:{opacity:0,y:40},whileInView:{opacity:1,y:0},transition:{duration:.7,ease:[.22,1,.36,1]},viewport:{once:!0,margin:`-100px`},children:[(0,c.jsxs)(`div`,{className:`acc-pill-label`,children:[(0,c.jsx)(p,{size:13,className:`gold-text`}),(0,c.jsx)(`span`,{children:`CINEMAPAYYAN INC\xA0•\xA0SINCE 2014`})]}),(0,c.jsxs)(`h3`,{className:`acc-heading`,children:[`REDEFINING THE `,(0,c.jsx)(`br`,{}),(0,c.jsx)(`span`,{className:`cyan-text acc-heading-accent`,children:`PROMOTION`}),` `,`ENGINE`]}),(0,c.jsx)(`div`,{className:`acc-heading-rule`}),(0,c.jsxs)(`p`,{className:`acc-body`,children:[`We don't just promote; we `,(0,c.jsx)(`strong`,{children:`accelerate`}),`. We turn films into cultural movements using 10+ years of trust and experimental digital IPs.`]}),(0,c.jsxs)(`div`,{className:`acc-feature-stack`,children:[(0,c.jsxs)(`div`,{className:`acc-feature-card highlight-card`,children:[(0,c.jsx)(`div`,{className:`acc-feature-icon cyan-bg`,children:(0,c.jsx)(o,{size:20,color:`#000`})}),(0,c.jsxs)(`div`,{className:`acc-feature-text`,children:[(0,c.jsx)(`h4`,{className:`cyan-text`,children:`End-to-End Movie Marketing`}),(0,c.jsx)(`p`,{children:`From pre-production buzz to post-release dominance.`})]})]}),(0,c.jsxs)(`div`,{className:`acc-feature-card`,children:[(0,c.jsx)(`div`,{className:`acc-feature-icon gold-bg`,children:(0,c.jsx)(f,{size:20,color:`#000`})}),(0,c.jsxs)(`div`,{className:`acc-feature-text`,children:[(0,c.jsx)(`h4`,{children:`Film Acceleration`}),(0,c.jsxs)(`p`,{children:[`Finding the `,(0,c.jsx)(`strong`,{children:`right story`}),` for the`,` `,(0,c.jsx)(`strong`,{children:`right producer`}),` — connecting visionary filmmakers with decision-makers who greenlight and fund.`]})]})]})]}),(0,c.jsxs)(`div`,{className:`acc-action-row`,children:[(0,c.jsxs)(l,{href:`https://mail.google.com/mail/?view=cm&to=cinemapayyanproductions@gmail.com`,target:`_blank`,rel:`noopener noreferrer`,className:`acc-btn-solid`,children:[(0,c.jsx)(d,{size:16}),(0,c.jsx)(`span`,{children:`CONNECT WITH US`})]}),(0,c.jsxs)(l,{href:`https://www.instagram.com/cinemapayyan.inc/`,target:`_blank`,rel:`noopener noreferrer`,className:`acc-cta`,children:[(0,c.jsx)(`span`,{children:`EXPLORE OUR TECH`}),(0,c.jsx)(u,{size:16})]})]})]})]}),(0,c.jsxs)(`div`,{className:`acc-legacy-reel`,children:[(0,c.jsxs)(`div`,{className:`acc-reel-title`,children:[(0,c.jsxs)(`div`,{className:`acc-reel-pre`,children:[(0,c.jsx)(`div`,{className:`acc-reel-pre-line`}),(0,c.jsx)(`span`,{className:`acc-reel-pre-text`,children:`ESTABLISHED CONNECTIONS`}),(0,c.jsx)(`div`,{className:`acc-reel-pre-line`})]}),(0,c.jsxs)(`h4`,{children:[`INDUSTRY `,(0,c.jsx)(`span`,{className:`gold-text`,children:`LEGACY`})]})]}),(0,c.jsx)(`div`,{className:`acc-slider-wrap`,children:(0,c.jsx)(`div`,{className:`acc-slider-track`,ref:t,onMouseDown:C,onMouseMove:w,onMouseUp:T,onMouseLeave:T,onTouchStart:E,onTouchMove:D,onTouchEnd:O,children:k.map((e,t)=>(0,c.jsx)(`div`,{className:`acc-slide-card`,children:(0,c.jsxs)(`div`,{className:`acc-card-inner`,children:[(0,c.jsx)(`img`,{loading:`lazy`,decoding:`async`,src:e,alt:`Legacy Star`,draggable:!1}),(0,c.jsx)(`div`,{className:`acc-card-overlay`}),(0,c.jsx)(`div`,{className:`acc-card-corner-tl`}),(0,c.jsx)(`div`,{className:`acc-card-corner-br`}),(0,c.jsxs)(`div`,{className:`acc-legacy-badge`,children:[(0,c.jsx)(m,{size:13,className:`gold-text`}),(0,c.jsx)(`span`,{children:`LEGACY STAR`})]})]})},t))})}),(0,c.jsxs)(`div`,{className:`acc-progress-bar-wrap`,children:[(0,c.jsxs)(`span`,{className:`acc-progress-label`,children:[(0,c.jsx)(`span`,{children:String(y+1).padStart(2,`0`)}),`\xA0/\xA0`,String(e.length).padStart(2,`0`)]}),(0,c.jsxs)(`div`,{className:`acc-progress-track`,children:[(0,c.jsx)(`div`,{className:`acc-progress-fill`,style:{width:`${(y+1)/e.length*100}%`}}),(0,c.jsx)(`div`,{className:`acc-progress-ticks`,children:e.map((e,t)=>(0,c.jsx)(`div`,{className:`acc-progress-tick`},t))})]})]}),(0,c.jsx)(`p`,{className:`acc-drag-hint`,children:`DRAG TO EXPLORE`})]})]})]})]})};export{h as default};