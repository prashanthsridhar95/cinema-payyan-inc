import{_ as e,b as t,t as n,v as r}from"./proxy-CdVpldvJ.js";import{a as i,o as a,s as o,t as s}from"./index-BSIYYfvq.js";import{t as c}from"./LazyVideo-C9zDnVqP.js";var l=t(r(),1),u=e(),d=({children:e,delay:t=0,className:r=``})=>{let i=(0,l.useRef)(null),a=s(i,{once:!1,margin:`-10% 0px -10% 0px`});return(0,u.jsx)(n.div,{ref:i,className:r,initial:{opacity:0,y:32},animate:a?{opacity:1,y:0}:{opacity:0,y:32},transition:{duration:.55,delay:t,ease:[.16,1,.3,1]},children:e})},f=({items:e,label:t})=>{let n=(0,l.useRef)(null),r=(0,l.useRef)(0),i=(0,l.useRef)(0),a=(0,l.useRef)(0),s=(0,l.useRef)(!1),d=(0,l.useRef)(0),f=(0,l.useRef)(0),p=(0,l.useRef)(0),m=(0,l.useRef)(0),h=(0,l.useRef)(!1),g=e[0]?.aspect===`9/16`?122:192,_=e.length*g,v=[...e,...e,...e],y=()=>{n.current&&(n.current.style.transform=`translateX(-${r.current}px)`)};(0,l.useEffect)(()=>{r.current=_,y();let e=()=>{s.current||(Math.abs(i.current)>.05?(i.current*=.92,r.current+=i.current):(i.current=0,r.current+=.5),r.current>=_*2&&(r.current-=_),r.current<_&&(r.current+=_),y()),a.current=requestAnimationFrame(e)};return a.current=requestAnimationFrame(e),()=>cancelAnimationFrame(a.current)},[e,_]);let[b,x]=(0,l.useState)(!1),S=e=>{s.current=!0,h.current=!1,x(!0),d.current=e.clientX,f.current=r.current,p.current=e.clientX,m.current=Date.now(),i.current=0,e.currentTarget.setPointerCapture(e.pointerId),e.preventDefault()},C=e=>{if(!s.current)return;let t=e.clientX-d.current;Math.abs(t)>4&&(h.current=!0);let n=Date.now(),a=Math.max(1,n-m.current);i.current=(p.current-e.clientX)/a*16,p.current=e.clientX,m.current=n,r.current=f.current-t,r.current>=_*2&&(r.current-=_),r.current<_&&(r.current+=_),y()},w=()=>{s.current=!1,x(!1)},T=e=>{h.current&&e.preventDefault()};return(0,u.jsxs)(`div`,{className:`cp-mob-carousel-wrap`,children:[(0,u.jsxs)(`div`,{className:`cp-mob-carousel-label-row`,children:[(0,u.jsx)(`div`,{className:`cp-mob-carousel-label-line`}),(0,u.jsx)(`span`,{className:`cp-mob-carousel-label-text`,children:t}),(0,u.jsx)(`div`,{className:`cp-mob-carousel-label-line`})]}),(0,u.jsxs)(`div`,{className:`cp-mob-carousel-window`,onPointerDown:S,onPointerMove:C,onPointerUp:w,onPointerLeave:w,style:{cursor:b?`grabbing`:`grab`,touchAction:`pan-y`},children:[(0,u.jsx)(`div`,{className:`cp-mob-carousel-track`,ref:n,children:v.map((e,t)=>(0,u.jsxs)(`a`,{href:e.link,target:`_blank`,rel:`noreferrer`,draggable:!1,onClick:T,className:`cp-mob-card ${e.aspect===`9/16`?`cp-mob-card--portrait`:`cp-mob-card--landscape`}`,children:[(0,u.jsx)(c,{className:`cp-mob-card-vid`,children:(0,u.jsx)(`source`,{src:o.vjPreviews[e.id],type:`video/mp4`})}),(0,u.jsx)(`div`,{className:`cp-mob-card-grad`}),e.tag&&(0,u.jsx)(`span`,{className:`cp-mob-card-tag`,children:e.tag}),(0,u.jsx)(`p`,{className:`cp-mob-card-title`,children:e.title})]},`${e.id}-${t}`))}),(0,u.jsx)(`div`,{className:`cp-mob-fade cp-mob-fade--left`}),(0,u.jsx)(`div`,{className:`cp-mob-fade cp-mob-fade--right`})]})]})},p=()=>{let[e,t]=(0,l.useState)(0),[r,s]=(0,l.useState)(0),p=n=>{s(e),t(n)},m=e>r?1:-1,h=[{id:23,tag:`YT`,title:`CUSTODY Game | CSK Vs SRH`,link:`https://youtu.be/aHxx-NtpAwQ?si=hoArL4w8_2clt2O7`,aspect:`16/9`},{id:24,tag:`YT`,title:`Venkat Prabhu ARRESTED - CUSTODY Promo`,link:`https://youtu.be/2M-A_3U-Zmc?si=FPJ7TfFoZvRtPoZH`,aspect:`16/9`},{id:25,tag:`YT`,title:`Naga Chaitanya tests Venkat Prabhu`,link:`https://youtu.be/XbvzHgeK3VI?si=HeroAaf4kXPLaDLF`,aspect:`16/9`}],g=[{id:34,tag:`VP`,title:`A Venkat Prabhu Forge`,link:`https://www.instagram.com/reel/DB_VDkiPnQN/?igsh=MnRzeGhlanBnbm51`,aspect:`9/16`},{id:35,tag:`KRR`,title:`KRR Countdown 1`,link:`https://www.instagram.com/reel/DVu87daiQWN/?igsh=cGFpYjFlb3E0ZGpk`,aspect:`9/16`},{id:36,tag:`KRR`,title:`KRR Countdown 2`,link:`https://www.instagram.com/reel/DVnrPw1iUSU/?igsh=ZWUzd2hkYzh5bDE1`,aspect:`9/16`}],_=[{id:26,tag:`PERSU`,title:`Persu Short`,link:`https://www.instagram.com/cinemapayyan.inc/`,aspect:`9/16`},{id:31,tag:`RAGU`,title:`RaguThatha Countdown`,link:`https://www.instagram.com/reel/C-hRTVyIwLj/`,aspect:`9/16`},{id:37,tag:`DEAR`,title:`Dear`,link:`https://www.instagram.com/reel/C5aVNAay_nG/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==`,aspect:`9/16`},{id:39,tag:`KKR`,title:`KKRCD`,link:`https://www.instagram.com/cinemapayyan.inc/`,aspect:`9/16`}];return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(`style`,{children:`

        /* ══ ROOT ══ */
        .cp-sp-section {
          background:#060a0f; color:#fff;
          padding:100px 0 0; overflow:hidden; position:relative;
        }
        .cp-sp-top-fade {
          position:absolute; top:0; left:0; right:0; height:130px;
          background:linear-gradient(to bottom,rgba(14,10,4,0.45),transparent);
          pointer-events:none; z-index:1;
        }
        .cp-sp-glow-tl {
          position:absolute; top:-60px; left:-60px; width:480px; height:480px;
          background:radial-gradient(circle,rgba(50,197,244,0.06) 0%,transparent 65%);
          pointer-events:none; z-index:0;
        }
        .cp-sp-glow-br {
          position:absolute; bottom:-60px; right:-60px; width:420px; height:420px;
          background:radial-gradient(circle,rgba(253,224,71,0.04) 0%,transparent 65%);
          pointer-events:none; z-index:0;
        }
        .cp-sp-scanlines {
          position:absolute; inset:0;
          background-image:repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(50,197,244,0.012) 2px,rgba(50,197,244,0.012) 4px);
          pointer-events:none; z-index:0; opacity:0.5;
        }
        .cp-sp-section::after {
          content:'CP'; position:absolute; right:3%; bottom:-20px;
          font-size:22rem; color:rgba(50,197,244,0.018); font-family:serif; line-height:1;
          pointer-events:none; user-select:none; z-index:0;
        }
        .cp-sp-section::before {
          content:''; position:absolute; top:0; left:8%; right:8%; height:1px;
          background:linear-gradient(90deg,transparent,rgba(50,197,244,0.12) 50%,transparent);
          pointer-events:none;
        }
        .cp-sp-section a { text-decoration:none !important; color:inherit; }

        /* ══ NEW FEATURED VIDEO — VPNEW ══ */
        .cp-featured-wrap {
          max-width:1180px; margin:0 auto 56px;
          padding:0 clamp(20px,5%,40px);
          position:relative; z-index:5;
        }
        .cp-featured-label-row {
          display:flex; align-items:center; gap:14px; margin-bottom:16px;
        }
        .cp-featured-label-line { width:28px; height:1px; background:#fde047; opacity:0.5; flex-shrink:0; }
        .cp-featured-label-text {
          font-family:'Inter',sans-serif; font-size:clamp(0.48rem,1.3vw,0.62rem);
          font-weight:600; letter-spacing:6px; color:rgba(253,224,71,0.85); text-transform:uppercase;
        }
        .cp-featured-card {
          display:block; position:relative; width:100%;
          aspect-ratio:16/9; overflow:hidden;
          border:1px solid rgba(253,224,71,0.12);
          background:#030710;
          transition:border-color 0.4s, box-shadow 0.4s;
        }
        .cp-featured-card:hover {
          border-color:rgba(253,224,71,0.30);
          box-shadow:0 20px 60px rgba(0,0,0,0.8), 0 0 30px rgba(253,224,71,0.07);
        }
        .cp-featured-card video {
          width:100%; height:100%; object-fit:cover; display:block;
          transition:transform 0.55s cubic-bezier(0.16,1,0.3,1);
        }
        .cp-featured-card:hover video { transform:scale(1.03); }
        .cp-featured-grad {
          position:absolute; inset:0;
          background:linear-gradient(to bottom,transparent 35%,rgba(6,10,15,0.65) 100%);
          z-index:2; pointer-events:none;
        }
        .cp-featured-tag {
          position:absolute; top:0; left:0;
          font-family:'Inter',sans-serif; font-size:clamp(0.48rem,1.2vw,0.62rem);
          font-weight:700; letter-spacing:4px; color:#000;
          background:#fde047; padding:8px 18px; z-index:6; text-transform:uppercase;
          display:flex; align-items:center; gap:8px;
        }
        .cp-featured-tag-dot {
          width:7px; height:7px; border-radius:50%; background:#000;
          animation:cpDot 1.2s step-end infinite;
        }
        @keyframes cpDot { 0%,100%{opacity:1} 50%{opacity:0.25} }
        .cp-featured-overlay {
          position:absolute; inset:0;
          background:rgba(6,10,15,0.72);
          display:flex; align-items:center; justify-content:center;
          opacity:0; z-index:10; backdrop-filter:blur(4px); transition:opacity 0.3s;
        }
        .cp-featured-card:hover .cp-featured-overlay { opacity:1; }
        .cp-featured-overlay-label {
          font-family:'Inter',sans-serif; font-size:clamp(0.5rem,1.2vw,0.65rem);
          font-weight:600; letter-spacing:5px; color:#000; background:#fde047;
          padding:10px 24px; text-transform:uppercase;
          transform:translateY(8px); transition:transform 0.3s;
        }
        .cp-featured-card:hover .cp-featured-overlay-label { transform:translateY(0); }
        .cp-featured-corner {
          position:absolute; z-index:5; width:16px; height:16px; pointer-events:none;
        }
        .cp-featured-corner::before, .cp-featured-corner::after {
          content:''; position:absolute; background:rgba(253,224,71,0.5);
        }
        .cp-featured-tl { top:10px; left:10px; }
        .cp-featured-tl::before { width:100%; height:1px; top:0; left:0; }
        .cp-featured-tl::after  { width:1px; height:100%; top:0; left:0; }
        .cp-featured-br { bottom:10px; right:10px; }
        .cp-featured-br::before { width:100%; height:1px; bottom:0; right:0; }
        .cp-featured-br::after  { width:1px; height:100%; bottom:0; right:0; }
        .cp-featured-scan {
          position:absolute; bottom:0; left:0; right:0; height:2px;
          background:linear-gradient(90deg,#fde047,#32c5f4); transform-origin:left; z-index:6;
          transform:scaleX(0); transition:transform 0.45s cubic-bezier(0.77,0,0.18,1);
        }
        .cp-featured-card:hover .cp-featured-scan { transform:scaleX(1); }

        .cp-tab-bar {
          display:flex; justify-content:center; gap:0;
          position:relative; z-index:20;
          margin:0 auto 60px; max-width:1180px;
          padding:0 clamp(20px,5%,40px);
        }
        .cp-tab-btn {
          position:relative; overflow:hidden; padding:18px 36px;
          border:1px solid rgba(50,197,244,0.12); background:transparent;
          font-family:'Bebas Neue',sans-serif;
          font-size:clamp(0.9rem,1.8vw,1.3rem); letter-spacing:3px;
          color:rgba(255,255,255,0.30); cursor:pointer; transition:color 0.35s;
          flex:1; max-width:340px; text-align:center;
          display:flex; flex-direction:column; align-items:center; justify-content:center;
        }
        .cp-tab-btn + .cp-tab-btn { border-left:none; }
        .cp-tab-btn::before {
          content:''; position:absolute; inset:0;
          background:rgba(50,197,244,0.05);
          transform:scaleY(0); transform-origin:bottom;
          transition:transform 0.4s cubic-bezier(0.77,0,0.18,1); z-index:0;
        }
        .cp-tab-btn.active::before { transform:scaleY(1); }
        .cp-tab-btn.active { color:#fff; border-color:rgba(50,197,244,0.35); }
        .cp-tab-btn-inner  { 
          position:relative; z-index:1; 
          display:flex; flex-direction:column; align-items:center; justify-content:center;
        }
        .cp-tab-btn-sub {
          display:block; font-family:'Inter',sans-serif;
          font-size:0.5rem; font-weight:600; letter-spacing:4px;
          color:rgba(50,197,244,0.7); margin-bottom:4px; text-transform:uppercase;
        }
        .cp-tab-indicator {
          position:absolute; bottom:0; left:0; right:0; height:2px;
          background:linear-gradient(90deg,#32c5f4,#fde047);
          transform:scaleX(0); transform-origin:left;
          transition:transform 0.45s cubic-bezier(0.77,0,0.18,1);
        }
        .cp-tab-btn.active .cp-tab-indicator { transform:scaleX(1); }

        /* ══ SLIDES ══ */
        .cp-slides-viewport { position:relative; overflow:hidden; min-height:600px; }
        .cp-slide-panel { width:100%; padding-bottom:120px; }

        /* ══ LABEL ROWS ══ */
        .cp-sp-dual-label-row {
          display:flex; align-items:center; gap:0;
          max-width:1180px; margin:0 auto 24px;
          padding:0 clamp(20px,5%,40px); position:relative; z-index:5;
        }
        .cp-sp-label-line { width:28px; height:1px; background:#32c5f4; opacity:0.4; flex-shrink:0; }
        .cp-sp-label-text {
          font-family:'Inter',sans-serif; font-size:0.65rem; font-weight:600;
          letter-spacing:5px; color:rgba(50,197,244,0.8); text-transform:uppercase; white-space:nowrap;
        }
        .cp-sp-label-sep  { width:1px; height:14px; background:rgba(50,197,244,0.25); margin:0 18px; flex-shrink:0; }
        .cp-sp-label-text--dim { color:rgba(50,197,244,0.50); }
        .cp-sp-label-spacer { flex:1; }

        /* ══ YT GRID ══ */
        .cp-sp-yt-grid {
          display:grid; grid-template-columns:repeat(3,1fr); gap:20px;
          max-width:1180px; margin:0 auto 0;
          padding:0 clamp(20px,5%,40px); position:relative; z-index:5;
        }
        .cp-sp-yt-grid--bottom { margin-top:20px; margin-bottom:70px; }
        .cp-sp-yt-grid--top    { margin-bottom:0; }
        .cp-sp-yt-card {
          display:flex; flex-direction:column; background:#04080d;
          border:1px solid rgba(50,197,244,0.07); overflow:hidden;
          transition:border-color 0.4s,box-shadow 0.4s;
        }
        .cp-sp-yt-card:hover {
          border-color:rgba(50,197,244,0.22);
          box-shadow:0 14px 44px rgba(0,0,0,0.7),0 0 20px rgba(50,197,244,0.05);
        }
        .cp-sp-thumb {
          position:relative; width:100%; aspect-ratio:16/9;
          background:#030710; overflow:hidden;
        }
        .cp-sp-thumb::before {
          content:''; position:absolute; top:8px; left:8px; width:10px; height:10px;
          border-top:1px solid rgba(253,224,71,0.4); border-left:1px solid rgba(253,224,71,0.4);
          z-index:4; pointer-events:none;
        }
        .cp-sp-thumb::after {
          content:''; position:absolute; bottom:8px; right:8px; width:10px; height:10px;
          border-bottom:1px solid rgba(253,224,71,0.4); border-right:1px solid rgba(253,224,71,0.4);
          z-index:4; pointer-events:none;
        }
        .cp-sp-vid {
          width:100%; height:100%; object-fit:cover; display:block;
          transition:transform 0.55s cubic-bezier(0.16,1,0.3,1);
        }
        .cp-sp-yt-card:hover .cp-sp-vid { transform:scale(1.04); }
        .cp-sp-thumb-grad {
          position:absolute; inset:0;
          background:linear-gradient(to bottom,transparent 40%,rgba(6,10,15,0.55) 100%);
          z-index:2; pointer-events:none;
        }
        .cp-sp-yt-tag {
          position:absolute; top:10px; right:10px;
          font-family:'Bebas Neue',sans-serif; font-size:0.8rem; letter-spacing:3px;
          color:#000; background:#fde047; padding:3px 8px; z-index:5;
        }
        .cp-sp-hover-overlay {
          position:absolute; inset:0; background:rgba(6,10,15,0.75);
          display:flex; align-items:center; justify-content:center;
          opacity:0; z-index:10; backdrop-filter:blur(4px); transition:opacity 0.3s;
        }
        .cp-sp-yt-card:hover .cp-sp-hover-overlay,
        .cp-sp-reel-card:hover .cp-sp-hover-overlay,
        .cp-sp-large-card:hover .cp-sp-hover-overlay { opacity:1; }
        .cp-sp-hover-label {
          font-family:'Inter',sans-serif; font-size:0.6rem; font-weight:600;
          letter-spacing:4px; color:#000; background:#fde047;
          padding:8px 18px; text-transform:uppercase;
          transform:translateY(6px); transition:transform 0.3s;
        }
        .cp-sp-yt-card:hover .cp-sp-hover-label,
        .cp-sp-reel-card:hover .cp-sp-hover-label,
        .cp-sp-large-card:hover .cp-sp-hover-label { transform:translateY(0); }
        .cp-sp-yt-info { padding:16px 18px 20px; border-top:1px solid rgba(50,197,244,0.06); }
        .cp-sp-yt-title {
          font-family:'Inter',sans-serif; font-size:clamp(0.8rem,1.3vw,0.95rem); font-weight:500;
          color:rgba(255,255,255,0.82); margin:0; line-height:1.5;
          border-left:2px solid rgba(50,197,244,0.35); padding-left:10px; transition:color 0.3s;
        }
        .cp-sp-yt-card:hover .cp-sp-yt-title { color:#fff; }
        .cp-sp-scan {
          position:absolute; bottom:0; left:0; right:0; height:2px;
          background:linear-gradient(90deg,#32c5f4,#fde047); transform-origin:left; z-index:6;
        }

        /* thin divider */
        .cp-grid-divider { max-width:1180px; margin:0 auto; padding:0 clamp(20px,5%,40px); position:relative; z-index:5; }
        .cp-grid-divider-line { height:1px; background:linear-gradient(90deg,transparent,rgba(50,197,244,0.10) 50%,transparent); margin:18px 0; }

        /* ══ DUAL VIDEO ROW ══ */
        .cp-sp-dual-video-row {
          display:grid; grid-template-columns:1fr 1fr; gap:0;
          border:1px solid rgba(50,197,244,0.10);
          overflow:hidden; background:rgba(50,197,244,0.02);
        }
        .cp-sp-dual-vid-card {
          display:block; position:relative;
          aspect-ratio:16/9; overflow:hidden; background:#030710;
          transition:box-shadow 0.4s;
          border-right:1px solid rgba(50,197,244,0.10);
        }
        .cp-sp-dual-vid-card:hover { box-shadow:inset 0 0 0 1px rgba(253,224,71,0.25); }
        .cp-sp-dual-vid-card video { width:100%; height:100%; object-fit:cover; display:block; transition:transform 0.5s; }
        .cp-sp-dual-vid-card:hover video { transform:scale(1.03); }
        .cp-sp-dual-vid-tag {
          position:absolute; top:0; left:0;
          font-family:'Inter',sans-serif; font-size:0.6rem; font-weight:700;
          letter-spacing:3px; padding:7px 14px; z-index:15; text-transform:uppercase;
          display:flex; align-items:center; gap:7px; color:#000;
        }
        .cp-sp-dual-vid-tag--yellow { background:#fde047; }
        .cp-sp-dual-dot { width:7px; height:7px; border-radius:50%; background:#000; animation:cpDot 1.2s step-end infinite; }
        .cp-sp-dual-right { display:flex; flex-direction:column; }
        .cp-sp-dual-right .cp-sp-large-card { flex:1; min-height:0; aspect-ratio:16/9; }
        .cp-sp-dual-info {
          padding:20px 24px 24px;
          background:rgba(6,10,15,0.98);
          border-top:1px solid rgba(50,197,244,0.08);
          flex-shrink:0;
        }

        /* ══ COMPACT COUNTDOWN HEADER ══ */
        .cp-cd-compact-header {
          display:flex; align-items:center; gap:24px;
          padding:22px 0 28px; margin-bottom:28px;
          border-bottom:1px solid rgba(50,197,244,0.10);
          position:relative;
        }
        .cp-cd-compact-logo { height:44px; flex-shrink:0; filter:drop-shadow(0 0 10px rgba(50,197,244,0.45)); }
        .cp-cd-compact-text { flex:1; min-width:0; }
        .cp-cd-compact-over {
          font-family:'Inter',sans-serif; font-size:0.56rem; font-weight:600;
          letter-spacing:5px; color:rgba(50,197,244,0.75); text-transform:uppercase;
          display:block; margin-bottom:4px;
        }
        .cp-cd-compact-title {
          font-family:'Bebas Neue',sans-serif; font-size:clamp(1.8rem,3.5vw,2.8rem);
          font-weight:400; color:#fde047; margin:0; letter-spacing:3px; line-height:1;
        }
        .cp-cd-compact-desc {
          font-family:'Inter',sans-serif; font-size:clamp(0.78rem,1.1vw,0.88rem);
          font-weight:300; color:rgba(255,255,255,0.40); margin:6px 0 0; line-height:1.5;
        }
        .cp-cd-compact-desc strong { color:#fde047; font-weight:600; }
        .cp-cd-compact-rule {
          width:1px; height:60px; flex-shrink:0;
          background:linear-gradient(to bottom,rgba(50,197,244,0.4),transparent);
        }

        /* ══ SPECIAL PROMO wrapper ══ */
        .cp-sp-special {
          max-width:1180px; margin:0 auto 50px;
          padding:0 clamp(20px,5%,40px); position:relative; z-index:5;
        }
        .cp-sp-special-inner {
          display:flex; align-items:stretch; gap:0;
          border:1px solid rgba(50,197,244,0.10); overflow:hidden;
          background:rgba(50,197,244,0.02);
        }
        .cp-sp-special-video { flex:1.4; position:relative; }
        .cp-sp-large-card {
          display:block; position:relative; height:100%;
          background:#030710; overflow:hidden;
          transition:border-color 0.4s,box-shadow 0.4s;
        }
        .cp-sp-large-card:hover { box-shadow:inset 0 0 0 1px rgba(50,197,244,0.25); }
        .cp-sp-large-card video { width:100%; height:100%; min-height:220px; display:block; object-fit:cover; transition:transform 0.5s; }
        .cp-sp-large-card:hover video { transform:scale(1.03); }
        .cp-sp-prime-badge {
          position:absolute; top:0; left:0;
          font-family:'Inter',sans-serif; font-size:0.6rem; font-weight:700;
          letter-spacing:3px; color:#fff; background:#00A8E1;
          padding:7px 14px; z-index:15; text-transform:uppercase;
          display:flex; align-items:center; gap:7px;
        }
        .cp-sp-prime-badge::before { content:''; width:7px; height:7px; border-radius:50%; background:#fff; opacity:0.85; flex-shrink:0; }
        .cp-sp-large-scan {
          position:absolute; bottom:0; left:0; right:0; height:2px;
          background:linear-gradient(90deg,#32c5f4,#fde047); transform-origin:left; z-index:6;
        }
        .cp-sp-special-text {
          flex:0.8; padding:36px 32px;
          display:flex; flex-direction:column; justify-content:center;
          border-left:1px solid rgba(50,197,244,0.08);
        }
        .cp-sp-special-pre  { display:flex; align-items:center; gap:12px; margin-bottom:12px; }
        .cp-sp-special-pre-line { width:24px; height:1px; background:#32c5f4; opacity:0.5; }
        .cp-sp-special-pre-txt {
          font-family:'Inter',sans-serif; font-size:0.6rem; font-weight:600;
          letter-spacing:5px; color:rgba(50,197,244,0.85); text-transform:uppercase;
        }
        .cp-sp-special-title {
          font-family:'Bebas Neue',sans-serif; font-size:clamp(1.8rem,3.5vw,3.2rem);
          font-weight:400; color:#32c5f4; margin:0 0 12px; letter-spacing:3px; line-height:1.05;
        }
        .cp-sp-special-rule {
          width:100%; height:1px;
          background:linear-gradient(90deg,rgba(50,197,244,0.30),rgba(253,224,71,0.20),transparent);
          margin-bottom:18px;
        }
        .cp-sp-special-body {
          font-family:'Inter',sans-serif; font-size:clamp(0.78rem,1.1vw,0.88rem);
          font-weight:300; line-height:1.85; color:rgba(255,255,255,0.40); margin-bottom:24px;
        }
        .cp-sp-cta {
          position:relative; overflow:hidden;
          display:inline-flex; align-items:center; gap:10px;
          padding:12px 24px; border:1px solid #fde047; color:#fde047; align-self:flex-start;
          font-family:'Inter',sans-serif; font-size:0.62rem; font-weight:600;
          letter-spacing:4px; text-transform:uppercase; transition:color 0.4s;
        }
        .cp-sp-cta::before {
          content:''; position:absolute; inset:0; background:#fde047;
          transform:scaleX(0); transform-origin:left; z-index:0;
          transition:transform 0.4s cubic-bezier(0.77,0,0.18,1);
        }
        .cp-sp-cta:hover::before { transform:scaleX(1); }
        .cp-sp-cta:hover { color:#000; }
        .cp-sp-cta span  { position:relative; z-index:1; }

        /* ══ EVENTS TAB ══ */
        .cp-events-wrap {
          max-width:1180px; margin:0 auto 70px;
          padding:0 clamp(20px,5%,40px); position:relative; z-index:5;
        }
        .cp-events-header {
          text-align:center; margin-bottom:40px;
        }
        .cp-events-pre { display:inline-flex; align-items:center; gap:12px; margin-bottom:12px; }
        .cp-events-pre-line { width:32px; height:1px; background:#fde047; opacity:0.5; }
        .cp-events-pre-text {
          font-family:'Inter',sans-serif; font-size:clamp(0.5rem,1.3vw,0.62rem);
          font-weight:600; letter-spacing:6px; color:rgba(253,224,71,0.85); text-transform:uppercase;
        }
        .cp-events-title {
          font-family:'Bebas Neue',sans-serif;
          font-size:clamp(2.6rem,6vw,5rem);
          font-weight:400; color:#fff; letter-spacing:4px; margin:0 0 12px;
        }
        .cp-events-title span { color:#fde047; }
        .cp-events-rule {
          width:80px; height:1px;
          background:linear-gradient(90deg,#fde047,#32c5f4);
          margin:0 auto; opacity:0.7;
        }
        .cp-events-grid {
          display:grid; grid-template-columns:repeat(3,1fr); gap:20px;
        }
        .cp-sp-reel-card {
          aspect-ratio:9/16; overflow:hidden;
          border:1px solid rgba(50,197,244,0.08); position:relative;
          transition:border-color 0.35s,box-shadow 0.35s,transform 0.45s;
        }
        .cp-sp-reel-card:hover {
          border-color:rgba(50,197,244,0.28);
          box-shadow:0 10px 35px rgba(0,0,0,0.7),0 0 20px rgba(50,197,244,0.06);
          transform:translateY(-8px);
        }
        .cp-sp-reel-tl,.cp-sp-reel-br { position:absolute; z-index:4; width:10px; height:10px; pointer-events:none; }
        .cp-sp-reel-tl::before,.cp-sp-reel-tl::after,
        .cp-sp-reel-br::before,.cp-sp-reel-br::after { content:''; position:absolute; background:rgba(50,197,244,0.4); }
        .cp-sp-reel-tl::before{width:100%;height:1px;top:0;left:0;}
        .cp-sp-reel-tl::after{width:1px;height:100%;top:0;left:0;}
        .cp-sp-reel-tl{top:7px;left:7px;}
        .cp-sp-reel-br::before{width:100%;height:1px;bottom:0;right:0;}
        .cp-sp-reel-br::after{width:1px;height:100%;bottom:0;right:0;}
        .cp-sp-reel-br{bottom:7px;right:7px;}
        .cp-sp-reel-grad {
          position:absolute; inset:0;
          background:linear-gradient(to bottom,transparent 55%,rgba(6,10,15,0.75) 100%);
          z-index:2; pointer-events:none;
        }
        .cp-reel-caption {
          position:absolute; bottom:0; left:0; right:0; padding:12px 16px; z-index:5;
          font-family:'Inter',sans-serif; font-size:0.75rem; font-weight:500;
          color:rgba(255,255,255,0.85); border-left:2px solid #fde047;
          margin:0 10px 12px; background:rgba(6,10,15,0.50); backdrop-filter:blur(4px);
        }

        /* ══ COUNTDOWN TAB ══ */
        .cp-countdown-hero {
          max-width:1180px; margin:0 auto 70px;
          padding:0 clamp(20px,5%,40px); position:relative; z-index:5;
        }
        .cp-cd-brand-panel {
          display:flex; flex-direction:column; align-items:center; text-align:center;
          padding:60px 40px 50px; background:rgba(50,197,244,0.02);
          border:1px solid rgba(50,197,244,0.08); border-top:2px solid rgba(50,197,244,0.30);
          margin-bottom:50px; position:relative; overflow:hidden;
        }
        .cp-cd-brand-panel::before {
          content:'AR'; position:absolute; right:-20px; bottom:-40px;
          font-size:18rem; color:rgba(50,197,244,0.025); font-family:serif; line-height:1;
          pointer-events:none; user-select:none;
        }
        .cp-cd-brand-logo { height:65px; margin-bottom:24px; filter:drop-shadow(0 0 14px rgba(50,197,244,0.50)); }
        .cp-cd-pre { display:flex; align-items:center; gap:12px; margin-bottom:12px; }
        .cp-cd-pre-line { width:32px; height:1px; background:#32c5f4; opacity:0.5; }
        .cp-cd-pre-text {
          font-family:'Inter',sans-serif; font-size:0.65rem; font-weight:600;
          letter-spacing:5px; color:rgba(50,197,244,0.85); text-transform:uppercase;
        }
        .cp-cd-title {
          font-family:'Bebas Neue',sans-serif; font-size:clamp(2.8rem,6vw,5.5rem);
          font-weight:400; color:#fde047; margin:0 0 16px; letter-spacing:4px; line-height:1;
        }
        .cp-cd-rule {
          width:100%; height:1px;
          background:linear-gradient(90deg,transparent,rgba(50,197,244,0.3),rgba(253,224,71,0.2),transparent);
          margin-bottom:20px;
        }
        .cp-cd-desc {
          font-family:'Inter',sans-serif; font-size:clamp(0.9rem,1.4vw,1.05rem);
          font-weight:300; color:rgba(255,255,255,0.50); line-height:1.8; max-width:520px;
        }
        .cp-cd-desc strong {
          display:block; margin-top:16px; color:#fde047; font-weight:600;
          font-size:0.9em; letter-spacing:5px; text-transform:uppercase;
          animation:cpPulse 2s infinite ease-in-out;
        }
        @keyframes cpPulse { 0%,100%{opacity:0.8;transform:scale(1);} 50%{opacity:1;transform:scale(1.03);} }
        .cp-cd-reels-grid {
          display:grid; grid-template-columns:repeat(4,1fr); gap:20px;
        }

        /* ══ MOBILE CAROUSEL ══ */
        .cp-mob-carousel-wrap { margin-bottom:30px; }
        .cp-mob-carousel-label-row { display:flex; align-items:center; justify-content:center; gap:12px; margin-bottom:14px; padding:0 20px; }
        .cp-mob-carousel-label-line { flex:1; max-width:44px; height:1px; background:#32c5f4; opacity:0.4; }
        .cp-mob-carousel-label-text { font-family:'Inter',sans-serif; font-size:0.6rem; font-weight:600; letter-spacing:4px; color:rgba(50,197,244,0.85); text-transform:uppercase; white-space:nowrap; }
        .cp-mob-carousel-window { position:relative; overflow:hidden; width:100%; }
        .cp-mob-carousel-track  { display:flex; gap:12px; will-change:transform; padding:0 10px; }
        .cp-mob-card--landscape { flex:0 0 180px; aspect-ratio:16/9; overflow:hidden; border:1px solid rgba(50,197,244,0.10); position:relative; }
        .cp-mob-card--portrait  { flex:0 0 110px; aspect-ratio:9/16; overflow:hidden; border:1px solid rgba(50,197,244,0.10); position:relative; }
        .cp-mob-card-vid { width:100%; height:100%; object-fit:cover; display:block; }
        .cp-mob-card-grad { position:absolute; inset:0; background:linear-gradient(to bottom,transparent 50%,rgba(6,10,15,0.75) 100%); pointer-events:none; z-index:2; }
        .cp-mob-card-tag { position:absolute; top:5px; right:5px; font-family:'Bebas Neue',sans-serif; font-size:0.6rem; letter-spacing:2px; color:#000; background:#fde047; padding:2px 5px; z-index:5; }
        .cp-mob-card-title { position:absolute; bottom:0; left:0; right:0; margin:0 5px 6px; padding:5px 7px; font-family:'Inter',sans-serif; font-size:0.58rem; font-weight:500; color:rgba(255,255,255,0.85); border-left:2px solid #fde047; background:rgba(6,10,15,0.55); backdrop-filter:blur(4px); line-height:1.3; z-index:5; overflow:hidden; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; }
        .cp-mob-fade { position:absolute; top:0; bottom:0; width:32px; pointer-events:none; z-index:10; }
        .cp-mob-fade--left  { left:0;  background:linear-gradient(to right,#060a0f,transparent); }
        .cp-mob-fade--right { right:0; background:linear-gradient(to left,#060a0f,transparent);  }

        /* mobile brand panel */
        .cp-cd-mob-brand { text-align:center; padding:32px 20px 24px; margin:0 16px 28px; background:rgba(50,197,244,0.02); border:1px solid rgba(50,197,244,0.08); border-top:2px solid rgba(50,197,244,0.30); }
        .cp-cd-mob-logo { height:46px; margin-bottom:14px; filter:drop-shadow(0 0 10px rgba(50,197,244,0.45)); }
        .cp-cd-mob-pre { display:flex; align-items:center; justify-content:center; gap:10px; margin-bottom:8px; }
        .cp-cd-mob-pre-line { width:22px; height:1px; background:#32c5f4; opacity:0.5; }
        .cp-cd-mob-pre-text { font-family:'Inter',sans-serif; font-size:0.56rem; font-weight:600; letter-spacing:4px; color:rgba(50,197,244,0.85); text-transform:uppercase; }
        .cp-cd-mob-title { font-family:'Bebas Neue',sans-serif; font-size:2.2rem; font-weight:400; color:#fde047; margin:0 0 10px; letter-spacing:2px; line-height:1; }
        .cp-cd-mob-rule { width:100%; height:1px; background:linear-gradient(90deg,transparent,rgba(50,197,244,0.3),rgba(253,224,71,0.2),transparent); margin-bottom:12px; }
        .cp-cd-mob-desc { font-family:'Inter',sans-serif; font-size:0.8rem; font-weight:300; color:rgba(255,255,255,0.45); line-height:1.7; }
        .cp-cd-mob-desc strong { display:block; margin-top:10px; color:#fde047; font-weight:600; font-size:0.72rem; letter-spacing:4px; text-transform:uppercase; animation:cpPulse 2s infinite ease-in-out; }

        /* mobile special promo */
        .cp-sp-special-mob { display:block; margin:0 16px 28px; border:1px solid rgba(50,197,244,0.10); background:rgba(50,197,244,0.02); overflow:hidden; position:relative; }
        .cp-sp-special-mob video { width:100%; aspect-ratio:16/9; display:block; object-fit:cover; }
        .cp-sp-special-mob-info  { padding:16px 16px 20px; border-top:1px solid rgba(50,197,244,0.08); }
        .cp-sp-special-mob-pre { display:flex; align-items:center; gap:8px; margin-bottom:8px; }
        .cp-sp-special-mob-pre-line { width:18px; height:1px; background:#32c5f4; opacity:0.5; }
        .cp-sp-special-mob-pre-txt { font-family:'Inter',sans-serif; font-size:0.55rem; font-weight:600; letter-spacing:3px; color:rgba(50,197,244,0.85); text-transform:uppercase; }
        .cp-sp-special-mob-title { font-family:'Bebas Neue',sans-serif; font-size:1.7rem; color:#32c5f4; letter-spacing:2px; margin:0 0 10px; line-height:1.1; }
        .cp-sp-special-mob-body { font-family:'Inter',sans-serif; font-size:0.78rem; font-weight:300; color:rgba(255,255,255,0.40); line-height:1.7; margin-bottom:14px; }
        .cp-sp-cta-mob { display:inline-flex; align-items:center; padding:9px 18px; border:1px solid #fde047; color:#fde047; font-family:'Inter',sans-serif; font-size:0.58rem; font-weight:600; letter-spacing:3px; text-transform:uppercase; }

        /* mobile featured video */
        .cp-featured-mob {
          display:block; margin:0 16px 28px;
          border:1px solid rgba(253,224,71,0.12); background:#030710; overflow:hidden; position:relative;
        }
        .cp-featured-mob video { width:100%; aspect-ratio:16/9; display:block; object-fit:cover; }
        .cp-featured-mob-tag {
          position:absolute; top:0; left:0;
          font-family:'Inter',sans-serif; font-size:0.55rem; font-weight:700;
          letter-spacing:3px; color:#000; background:#fde047;
          padding:6px 12px; z-index:6; text-transform:uppercase;
          display:flex; align-items:center; gap:6px;
        }
        .cp-featured-mob-tag-dot { width:6px; height:6px; border-radius:50%; background:#000; animation:cpDot 1.2s step-end infinite; }

        /* mobile events */
        .cp-events-mob-header { text-align:center; padding:0 16px 24px; }
        .cp-events-mob-title { font-family:'Bebas Neue',sans-serif; font-size:2rem; font-weight:400; color:#fff; letter-spacing:3px; margin:0 0 6px; }
        .cp-events-mob-title span { color:#fde047; }
        .cp-events-mob-rule { width:60px; height:1px; background:linear-gradient(90deg,#fde047,#32c5f4); margin:0 auto; opacity:0.7; }

        /* ══ VISIBILITY HELPERS ══ */
        .cp-desktop-only { display:block; }
        .cp-mobile-only  { display:none;  }

        /* ══ RESPONSIVE ══ */
        @media (max-width:768px) {
          .cp-tab-bar     { padding:0 8px; margin-bottom:32px; }
          .cp-tab-btn     { padding:10px 6px; letter-spacing:0px; font-size:0.75rem; }
          .cp-tab-btn-sub { font-size:0.38rem; letter-spacing:2px; margin-bottom:2px; }
          .cp-desktop-only { display:none  !important; }
          .cp-mobile-only  { display:block !important; }
          .cp-slide-panel  { padding-bottom:60px; }
        }
        @media (min-width:769px) and (max-width:1024px) {
          .cp-sp-yt-grid       { grid-template-columns:repeat(2,1fr); }
          .cp-cd-reels-grid    { grid-template-columns:repeat(2,1fr); }
          .cp-events-grid      { grid-template-columns:repeat(2,1fr); }
          .cp-sp-dual-video-row { grid-template-columns:1fr; }
          .cp-sp-dual-vid-card  { border-right:none; border-bottom:1px solid rgba(50,197,244,0.10); aspect-ratio:16/9; }
        }
      `}),(0,u.jsxs)(`section`,{className:`cp-sp-section`,children:[(0,u.jsx)(`div`,{className:`cp-sp-top-fade`}),(0,u.jsx)(`div`,{className:`cp-sp-glow-tl`}),(0,u.jsx)(`div`,{className:`cp-sp-glow-br`}),(0,u.jsx)(`div`,{className:`cp-sp-scanlines`}),(0,u.jsx)(`div`,{className:`cp-tab-bar`,children:[{key:`shorts`,label:`SHORTS PROMOTION`,sublabel:`CINEMAPAYYAN DIGITAL`},{key:`events`,label:`EVENTS`,sublabel:`LIVE & SPECIAL`},{key:`countdown`,label:`COUNTDOWN SPECIALTY`,sublabel:`SIGNATURE FORMAT`}].map((t,n)=>(0,u.jsxs)(`button`,{className:`cp-tab-btn${e===n?` active`:``}`,onClick:()=>p(n),children:[(0,u.jsxs)(`span`,{className:`cp-tab-btn-inner`,children:[(0,u.jsx)(`span`,{className:`cp-tab-btn-sub`,children:t.sublabel}),(0,u.jsx)(`span`,{children:t.label})]}),(0,u.jsx)(`span`,{className:`cp-tab-indicator`})]},t.key))}),(0,u.jsx)(`div`,{className:`cp-slides-viewport`,children:(0,u.jsxs)(i,{mode:`wait`,custom:m,children:[e===0&&(0,u.jsxs)(n.div,{className:`cp-slide-panel`,custom:m,initial:{opacity:0,x:m*-60},animate:{opacity:1,x:0},exit:{opacity:0,x:m*60},transition:{duration:.38,ease:[.16,1,.3,1]},children:[(0,u.jsxs)(`div`,{className:`cp-desktop-only`,children:[(0,u.jsx)(d,{children:(0,u.jsx)(`div`,{className:`cp-sp-special`,children:(0,u.jsxs)(`div`,{className:`cp-sp-dual-video-row`,children:[(0,u.jsxs)(`a`,{href:`https://youtu.be/aHxx-NtpAwQ?si=hoArL4w8_2clt2O7`,target:`_blank`,rel:`noreferrer`,className:`cp-sp-dual-vid-card`,children:[(0,u.jsx)(c,{children:(0,u.jsx)(`source`,{src:o.vjPreviews[38],type:`video/mp4`})}),(0,u.jsxs)(`div`,{className:`cp-sp-dual-vid-tag cp-sp-dual-vid-tag--yellow`,children:[(0,u.jsx)(`span`,{className:`cp-sp-dual-dot`}),`REVIEW`]}),(0,u.jsx)(`div`,{className:`cp-sp-hover-overlay`,children:(0,u.jsx)(`span`,{className:`cp-sp-hover-label`,children:`WATCH NOW`})}),(0,u.jsx)(`div`,{className:`cp-sp-large-scan`})]}),(0,u.jsxs)(`a`,{href:`https://youtu.be/tclNknwYTS0?si=6PeS3GpsiD7bqPJS`,target:`_blank`,rel:`noreferrer`,className:`cp-sp-dual-vid-card`,style:{borderRight:`none`},children:[(0,u.jsx)(c,{children:(0,u.jsx)(`source`,{src:o.vjPreviews[32],type:`video/mp4`})}),(0,u.jsxs)(`div`,{className:`cp-sp-dual-vid-tag`,style:{background:`#00A8E1`,color:`#fff`},children:[(0,u.jsx)(`span`,{className:`cp-sp-dual-dot`,style:{background:`#fff`}}),`AMAZON PRIME`]}),(0,u.jsx)(`div`,{className:`cp-sp-hover-overlay`,children:(0,u.jsx)(`span`,{className:`cp-sp-hover-label`,children:`WATCH FULL PROMO`})}),(0,u.jsx)(`div`,{className:`cp-sp-large-scan`})]})]})})}),(0,u.jsx)(d,{delay:.05,children:(0,u.jsxs)(`div`,{className:`cp-sp-dual-label-row`,children:[(0,u.jsx)(`div`,{className:`cp-sp-label-line`}),(0,u.jsx)(`span`,{className:`cp-sp-label-text`,children:`YOUTUBE FEATURES`}),(0,u.jsx)(`div`,{className:`cp-sp-label-spacer`})]})}),(0,u.jsx)(d,{delay:.08,children:(0,u.jsx)(`div`,{className:`cp-sp-yt-grid cp-sp-yt-grid--top`,style:{marginBottom:`70px`},children:h.map(e=>(0,u.jsxs)(`a`,{href:e.link,target:`_blank`,rel:`noreferrer`,className:`cp-sp-yt-card`,children:[(0,u.jsxs)(`div`,{className:`cp-sp-thumb`,children:[(0,u.jsx)(c,{className:`cp-sp-vid`,children:(0,u.jsx)(`source`,{src:o.vjPreviews[e.id],type:`video/mp4`})}),(0,u.jsx)(`div`,{className:`cp-sp-thumb-grad`}),(0,u.jsx)(`div`,{className:`cp-sp-yt-tag`,children:`YT`}),(0,u.jsx)(`div`,{className:`cp-sp-hover-overlay`,children:(0,u.jsx)(`span`,{className:`cp-sp-hover-label`,children:`WATCH NOW`})}),(0,u.jsx)(n.div,{className:`cp-sp-scan`,initial:{scaleX:0},whileHover:{scaleX:1},transition:{duration:.4}})]}),(0,u.jsx)(`div`,{className:`cp-sp-yt-info`,children:(0,u.jsx)(`p`,{className:`cp-sp-yt-title`,children:e.title})})]},e.id))})})]}),(0,u.jsxs)(`div`,{className:`cp-mobile-only`,children:[(0,u.jsxs)(`a`,{href:`https://youtu.be/aHxx-NtpAwQ?si=hoArL4w8_2clt2O7`,target:`_blank`,rel:`noreferrer`,className:`cp-sp-special-mob`,style:{marginBottom:`12px`},children:[(0,u.jsx)(c,{children:(0,u.jsx)(`source`,{src:o.vjPreviews[38],type:`video/mp4`})}),(0,u.jsxs)(`div`,{className:`cp-sp-special-mob-info`,children:[(0,u.jsxs)(`div`,{className:`cp-sp-special-mob-pre`,children:[(0,u.jsx)(`div`,{className:`cp-sp-special-mob-pre-line`}),(0,u.jsx)(`span`,{className:`cp-sp-special-mob-pre-txt`,children:`REVIEW · FEATURED`})]}),(0,u.jsx)(`p`,{className:`cp-sp-special-mob-title`,style:{color:`#fde047`},children:`LATEST RELEASE`})]})]}),(0,u.jsxs)(`a`,{href:`https://youtu.be/tclNknwYTS0?si=6PeS3GpsiD7bqPJS`,target:`_blank`,rel:`noreferrer`,className:`cp-sp-special-mob`,children:[(0,u.jsx)(c,{children:(0,u.jsx)(`source`,{src:o.vjPreviews[32],type:`video/mp4`})}),(0,u.jsxs)(`div`,{className:`cp-sp-special-mob-info`,children:[(0,u.jsxs)(`div`,{className:`cp-sp-special-mob-pre`,children:[(0,u.jsx)(`div`,{className:`cp-sp-special-mob-pre-line`}),(0,u.jsx)(`span`,{className:`cp-sp-special-mob-pre-txt`,style:{color:`#00A8E1`},children:`AMAZON PRIME ASSOCIATION`})]}),(0,u.jsx)(`p`,{className:`cp-sp-special-mob-title`,children:`CINEMAPAYYAN SPECIAL PROMOTION`}),(0,u.jsx)(`p`,{className:`cp-sp-special-mob-body`,children:`High-octane anticipation through rhythmic editing and cinematic precision.`}),(0,u.jsx)(`span`,{className:`cp-sp-cta-mob`,children:`WATCH FULL PROMO`})]})]}),(0,u.jsx)(f,{items:h,label:`YOUTUBE FEATURES`})]})]},`shorts`),e===1&&(0,u.jsxs)(n.div,{className:`cp-slide-panel`,custom:m,initial:{opacity:0,x:m*-60},animate:{opacity:1,x:0},exit:{opacity:0,x:m*60},transition:{duration:.38,ease:[.16,1,.3,1]},children:[(0,u.jsx)(`div`,{className:`cp-desktop-only`,children:(0,u.jsx)(d,{children:(0,u.jsxs)(`div`,{className:`cp-events-wrap`,children:[(0,u.jsxs)(`div`,{className:`cp-events-header`,children:[(0,u.jsxs)(`div`,{className:`cp-events-pre`,children:[(0,u.jsx)(`div`,{className:`cp-events-pre-line`}),(0,u.jsx)(`span`,{className:`cp-events-pre-text`,children:`LIVE · ON GROUND · SPECIAL`}),(0,u.jsx)(`div`,{className:`cp-events-pre-line`})]}),(0,u.jsxs)(`h2`,{className:`cp-events-title`,children:[`EVENTS `,(0,u.jsx)(`span`,{children:`& ACTIVATIONS`})]}),(0,u.jsx)(`div`,{className:`cp-events-rule`})]}),(0,u.jsx)(`div`,{className:`cp-events-grid`,children:g.map(e=>(0,u.jsxs)(`a`,{href:e.link,target:`_blank`,rel:`noreferrer`,className:`cp-sp-reel-card`,children:[(0,u.jsx)(c,{style:{width:`100%`,height:`100%`,objectFit:`cover`,display:`block`},children:(0,u.jsx)(`source`,{src:o.vjPreviews[e.id],type:`video/mp4`})}),(0,u.jsx)(`div`,{className:`cp-sp-reel-grad`}),(0,u.jsx)(`div`,{className:`cp-sp-reel-tl`}),(0,u.jsx)(`div`,{className:`cp-sp-reel-br`}),(0,u.jsx)(`div`,{className:`cp-sp-yt-tag`,children:e.tag}),(0,u.jsx)(`div`,{className:`cp-sp-hover-overlay`,children:(0,u.jsx)(`span`,{className:`cp-sp-hover-label`,children:`WATCH`})}),(0,u.jsx)(`p`,{className:`cp-reel-caption`,children:e.title})]},e.id))})]})})}),(0,u.jsxs)(`div`,{className:`cp-mobile-only`,children:[(0,u.jsxs)(`div`,{className:`cp-events-mob-header`,children:[(0,u.jsxs)(`h2`,{className:`cp-events-mob-title`,children:[`EVENTS `,(0,u.jsx)(`span`,{children:`& ACTIVATIONS`})]}),(0,u.jsx)(`div`,{className:`cp-events-mob-rule`})]}),(0,u.jsx)(f,{items:g,label:`EVENTS`})]})]},`events`),e===2&&(0,u.jsxs)(n.div,{className:`cp-slide-panel`,custom:m,initial:{opacity:0,x:m*60},animate:{opacity:1,x:0},exit:{opacity:0,x:m*-60},transition:{duration:.38,ease:[.16,1,.3,1]},children:[(0,u.jsx)(`div`,{className:`cp-desktop-only`,children:(0,u.jsxs)(`div`,{className:`cp-countdown-hero`,children:[(0,u.jsx)(d,{children:(0,u.jsxs)(`div`,{className:`cp-cd-compact-header`,children:[(0,u.jsx)(`img`,{loading:`lazy`,decoding:`async`,src:a.logo,alt:`CinemaPayyan`,className:`cp-cd-compact-logo`}),(0,u.jsxs)(`div`,{className:`cp-cd-compact-text`,children:[(0,u.jsx)(`span`,{className:`cp-cd-compact-over`,children:`SIGNATURE FORMAT`}),(0,u.jsx)(`h2`,{className:`cp-cd-compact-title`,children:`COUNTDOWN SPECIALTY`}),(0,u.jsxs)(`p`,{className:`cp-cd-compact-desc`,children:[`High-energy rhythmic edits — `,(0,u.jsx)(`strong`,{children:`Namma Specialty.`})]})]}),(0,u.jsx)(`div`,{className:`cp-cd-compact-rule`})]})}),(0,u.jsx)(d,{delay:.1,children:(0,u.jsx)(`div`,{className:`cp-cd-reels-grid`,children:_.map(e=>(0,u.jsxs)(`a`,{href:e.link,target:`_blank`,rel:`noreferrer`,className:`cp-sp-reel-card`,children:[(0,u.jsx)(c,{style:{width:`100%`,height:`100%`,objectFit:`cover`,display:`block`},children:(0,u.jsx)(`source`,{src:o.vjPreviews[e.id],type:`video/mp4`})}),(0,u.jsx)(`div`,{className:`cp-sp-reel-grad`}),(0,u.jsx)(`div`,{className:`cp-sp-reel-tl`}),(0,u.jsx)(`div`,{className:`cp-sp-reel-br`}),(0,u.jsx)(`div`,{className:`cp-sp-yt-tag`,children:e.tag}),(0,u.jsx)(`div`,{className:`cp-sp-hover-overlay`,children:(0,u.jsx)(`span`,{className:`cp-sp-hover-label`,children:`WATCH`})}),(0,u.jsx)(`p`,{className:`cp-reel-caption`,children:e.title})]},e.id))})})]})}),(0,u.jsxs)(`div`,{className:`cp-mobile-only`,children:[(0,u.jsxs)(`div`,{className:`cp-cd-mob-brand`,children:[(0,u.jsx)(`img`,{loading:`lazy`,decoding:`async`,src:a.logo,alt:`CinemaPayyan`,className:`cp-cd-mob-logo`}),(0,u.jsxs)(`div`,{className:`cp-cd-mob-pre`,children:[(0,u.jsx)(`div`,{className:`cp-cd-mob-pre-line`}),(0,u.jsx)(`span`,{className:`cp-cd-mob-pre-text`,children:`SIGNATURE FORMAT`}),(0,u.jsx)(`div`,{className:`cp-cd-mob-pre-line`})]}),(0,u.jsx)(`h2`,{className:`cp-cd-mob-title`,children:`COUNTDOWN SPECIALTY`}),(0,u.jsx)(`div`,{className:`cp-cd-mob-rule`}),(0,u.jsxs)(`p`,{className:`cp-cd-mob-desc`,children:[`High-energy rhythmic edits designed to build maximum anticipation.`,(0,u.jsx)(`strong`,{children:`Namma Specialty.`})]})]}),(0,u.jsx)(f,{items:_,label:`COUNTDOWN VIDEOS`})]})]},`countdown`)]})})]})]})};export{p as default};