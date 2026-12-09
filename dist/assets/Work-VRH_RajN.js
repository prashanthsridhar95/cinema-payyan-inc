import{_ as e,b as t,f as n,t as r,v as i}from"./proxy-CdVpldvJ.js";import{t as a}from"./use-animation-frame-CqFRZKRY.js";import{a as o,i as s,n as c,o as l,s as u,t as d}from"./index-By4UUbaS.js";import{t as f}from"./inkbloodStyles-CiyFnWuc.js";import{n as p,r as m}from"./promoData-CxXZqxxC.js";import{t as h}from"./LazyVideo-nxcSiuqE.js";var g=t(i(),1);function _(e,t,n){(0,g.useInsertionEffect)(()=>e.on(t,n),[e,t,n])}function v(e){let t=l(e.getVelocity()),r=()=>{let i=e.getVelocity();t.set(i),i&&n.update(r)};return _(e,`change`,()=>{n.update(r,!1,!0)}),t}var y=e();const b=`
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
`;var x={reel:`REEL`,photo:`PHOTOS`,youtube:`YOUTUBE`};function S({reels:e,label:t}){let n=(0,g.useRef)(null),r=e=>{let t=n.current;t&&t.scrollBy({left:e*t.clientWidth*.8,behavior:`smooth`})};return(0,y.jsxs)(`div`,{className:`rs-wrap`,children:[(0,y.jsx)(`div`,{className:`rs-track`,ref:n,"data-lenis-prevent":!0,role:`list`,"aria-label":t,children:e.map(e=>(0,y.jsxs)(`a`,{role:`listitem`,className:`rs-card`,href:e.href,target:`_blank`,rel:`noreferrer`,"aria-label":`${e.title} — opens on ${e.kind===`youtube`?`YouTube`:`Instagram`}`,children:[(0,y.jsxs)(`div`,{className:`rs-frame`,children:[(0,y.jsx)(`img`,{src:e.img,alt:``,loading:`lazy`,decoding:`async`,draggable:!1}),(0,y.jsx)(`span`,{className:`rs-kind${e.kind===`youtube`?` rs-kind--yt`:``}`,children:x[e.kind]})]}),(0,y.jsxs)(`div`,{className:`rs-meta`,children:[(0,y.jsx)(`p`,{className:`rs-date`,children:e.date||`\xA0`}),(0,y.jsx)(`h4`,{className:`rs-title`,children:e.title}),(0,y.jsx)(`p`,{className:`rs-note`,children:e.note})]})]},e.id))}),e.length>2&&(0,y.jsxs)(`div`,{className:`rs-nav`,children:[(0,y.jsx)(`button`,{type:`button`,onClick:()=>r(-1),"aria-label":`Scroll left`,children:`←`}),(0,y.jsx)(`button`,{type:`button`,onClick:()=>r(1),"aria-label":`Scroll right`,children:`→`})]})]})}var C=`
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
`;function w(){let[e,t]=(0,g.useState)(p[0].id),n=p.find(t=>t.id===e)??p[0];return(0,y.jsxs)(`div`,{className:`cpf-wrap`,children:[(0,y.jsx)(`style`,{children:b}),(0,y.jsx)(`style`,{children:C}),(0,y.jsxs)(`div`,{className:`cpf-head`,children:[(0,y.jsxs)(`div`,{children:[(0,y.jsxs)(`div`,{className:`cpf-pre`,children:[(0,y.jsx)(`div`,{className:`cpf-pre-line`}),(0,y.jsx)(`span`,{className:`cpf-pre-text`,children:`THE PORTFOLIO`})]}),(0,y.jsxs)(`h2`,{className:`cpf-title`,children:[`CAMPAIGN `,(0,y.jsx)(`span`,{children:`REELS`})]})]}),(0,y.jsx)(`div`,{className:`cpf-tabs`,role:`tablist`,"aria-label":`Campaigns`,children:p.map((n,r)=>(0,y.jsxs)(`button`,{type:`button`,role:`tab`,id:`cpf-tab-${n.id}`,"aria-selected":n.id===e,"aria-controls":`cpf-panel`,className:`cpf-tab`,onClick:()=>t(n.id),children:[n.film,(0,y.jsx)(`sup`,{children:String(r+1).padStart(2,`0`)})]},n.id))})]}),(0,y.jsx)(u,{mode:`wait`,children:(0,y.jsxs)(r.div,{id:`cpf-panel`,role:`tabpanel`,"aria-labelledby":`cpf-tab-${n.id}`,initial:{opacity:0,y:10},animate:{opacity:1,y:0},exit:{opacity:0,y:-6},transition:{duration:.25},children:[(0,y.jsxs)(`div`,{className:`cpf-brief`,children:[(0,y.jsx)(`p`,{className:`cpf-tagline`,children:n.tagline}),(0,y.jsx)(`p`,{className:`cpf-credits`,children:n.credits})]}),(0,y.jsx)(S,{reels:n.reels,label:`${n.film} campaign reels`})]},n.id)})]})}var T=`/assets/DorothyPoster-LsjAn-ng.webp`,E=`/assets/DorothyRoadShowPreview-JURM1nCE.mp4`,D=`/assets/DorothyRoadShowPoster-B83Xm0TX.webp`,O=`https://www.instagram.com/reel/DdghVRXzmlS/`,k=[{id:`DcWV4A_Gg8q`,label:`Single launch`},{id:`DcpzcyoTGBR`,label:`Muthumani night`},{id:`Dcq6IU_hvTU`,label:`Campus tour`},{id:`Dc5qTA8zpxc`,label:`OST concert`},{id:`DdLeFxfzNB0`,label:`TIFF`},{id:`DdghVRXzmlS`,label:`Road show`},{id:`DdvDPD-Tzi6`,label:`Release`}],A=`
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
    display: grid; grid-template-columns: repeat(${k.length}, minmax(0, 1fr));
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
    .dfx-beats::before { width: calc(${k.length} * 108px); right: auto; }
    .dfx-beat { flex: 0 0 100px; }
  }
`;function j(){let e=(0,g.useRef)(null),t=()=>{let t=e.current;t&&(t.muted=!0,t.play().catch(()=>{}))},n=()=>{e.current?.pause()},i=new Map(m.reels.map(e=>[e.id,e]));return(0,y.jsxs)(`div`,{className:`dfx-wrap`,children:[(0,y.jsx)(`style`,{children:b}),(0,y.jsx)(`style`,{children:A}),(0,y.jsxs)(`header`,{className:`dfx-head`,children:[(0,y.jsxs)(`div`,{className:`dfx-pre`,children:[(0,y.jsx)(`div`,{className:`dfx-pre-line`}),(0,y.jsx)(`span`,{className:`dfx-pre-text`,children:`FEATURED CAMPAIGN · REGIONAL MARKETING`}),(0,y.jsx)(`div`,{className:`dfx-pre-line`})]}),(0,y.jsx)(r.h2,{className:`dfx-title`,initial:{opacity:0,y:-20},whileInView:{opacity:1,y:0},viewport:{once:!0},children:`DOROTHY`}),(0,y.jsx)(`p`,{className:`dfx-credits`,children:m.credits}),(0,y.jsx)(`div`,{className:`dfx-rule`})]}),(0,y.jsxs)(`div`,{className:`dfx-grid`,children:[(0,y.jsx)(`div`,{className:`dfx-frame`,children:(0,y.jsx)(`img`,{src:T,alt:`Dorothy poster: a Karthik Subbaraj film, music by Ilaiyaraaja, worldwide release 25 Sept 26`,loading:`lazy`,decoding:`async`})}),(0,y.jsxs)(`div`,{className:`dfx-story`,children:[(0,y.jsxs)(`div`,{className:`dfx-story-pre`,children:[(0,y.jsx)(`i`,{}),(0,y.jsx)(`span`,{children:`Regional marketing head`})]}),(0,y.jsxs)(`p`,{className:`dfx-lead`,children:[`From interviewing Karthik Subbaraj to `,(0,y.jsx)(`span`,{children:`running his film's campaign.`})]}),(0,y.jsxs)(`p`,{className:`dfx-body`,children:[(0,y.jsx)(`strong`,{children:`Cinemapayyan Inc`}),` ran Dorothy's regional campaign end to end: the`,` `,(0,y.jsx)(`strong`,{children:`#KalyanaVirundhu`}),` single launch, the Muthumani night, campus tours, an`,` `,(0,y.jsx)(`strong`,{children:`Ilaiyaraaja OST concert`}),` curated by Abishek Raaja, the song's trip to`,` `,(0,y.jsx)(`strong`,{children:`TIFF`}),`, and a road show in the final week before release.`]}),(0,y.jsxs)(`div`,{className:`dfx-stats`,children:[(0,y.jsxs)(`div`,{className:`dfx-stat`,children:[(0,y.jsx)(`b`,{children:`5`}),(0,y.jsx)(`span`,{children:`Weeks`})]}),(0,y.jsxs)(`div`,{className:`dfx-stat`,children:[(0,y.jsx)(`b`,{children:m.reels.length}),(0,y.jsx)(`span`,{children:`Campaign reels`})]}),(0,y.jsxs)(`div`,{className:`dfx-stat`,children:[(0,y.jsx)(`b`,{children:`84K`}),(0,y.jsx)(`span`,{children:`Road show likes`})]})]})]}),(0,y.jsxs)(`a`,{className:`dfx-frame dfx-video`,href:O,target:`_blank`,rel:`noreferrer`,"aria-label":`Dorothy road show — opens on Instagram`,onMouseEnter:t,onMouseLeave:n,children:[(0,y.jsx)(`video`,{ref:e,src:E,poster:D,muted:!0,loop:!0,playsInline:!0,preload:`none`,"aria-hidden":`true`}),(0,y.jsx)(`div`,{className:`dfx-vgrad`}),(0,y.jsx)(`span`,{className:`dfx-tag dfx-tag--cyan`,children:`ROAD SHOW`}),(0,y.jsx)(`span`,{className:`dfx-scan`})]})]}),(0,y.jsx)(`nav`,{className:`dfx-beats`,"aria-label":`Dorothy campaign timeline`,children:k.map(e=>{let t=i.get(e.id);return t?(0,y.jsxs)(`a`,{className:`dfx-beat${e.label===`Release`?` dfx-beat--release`:``}`,href:t.href,target:`_blank`,rel:`noreferrer`,children:[(0,y.jsx)(`span`,{className:`dfx-beat-date`,children:t.date.replace(/, \d{4}$/,``)}),(0,y.jsx)(`span`,{className:`dfx-beat-label`,children:e.label})]},e.id):null})}),(0,y.jsxs)(`div`,{className:`dfx-reels-head`,children:[(0,y.jsxs)(`h3`,{className:`dfx-reels-title`,children:[`THE `,(0,y.jsx)(`span`,{children:`CAMPAIGN`}),` IN REELS`]}),(0,y.jsxs)(`span`,{className:`dfx-reels-count`,children:[String(m.reels.length).padStart(2,`0`),` REELS`]})]}),(0,y.jsx)(S,{reels:m.reels,label:`Dorothy campaign reels`})]})}var M=()=>(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(`style`,{children:f}),(0,y.jsxs)(`section`,{className:`ibs-sh-section`,children:[(0,y.jsx)(`div`,{className:`ibs-sh-glow-tr`}),(0,y.jsx)(`div`,{className:`ibs-sh-glow-bl`}),(0,y.jsxs)(`div`,{className:`ibs-sh-inner`,children:[(0,y.jsxs)(`div`,{className:`ibs-sh-left`,children:[(0,y.jsxs)(`div`,{className:`ibs-sh-pre`,children:[(0,y.jsx)(`div`,{className:`ibs-sh-pre-line`}),(0,y.jsx)(`span`,{className:`ibs-sh-pre-text`,children:`FEATURED CAMPAIGN · MAAVEERAN`})]}),(0,y.jsxs)(r.h2,{className:`ibs-sh-title`,initial:{opacity:0,x:-30},whileInView:{opacity:1,x:0},viewport:{once:!0},transition:{duration:.6,ease:[.16,1,.3,1]},children:[`SHADOW `,(0,y.jsx)(`span`,{className:`ibs-sh-title-cyan`,children:`PROMOTION`})]}),(0,y.jsx)(`div`,{className:`ibs-sh-rule`}),(0,y.jsxs)(`div`,{className:`ibs-sh-story`,children:[(0,y.jsx)(`p`,{className:`ibs-sh-quote`,children:`"When light bends, legends are born — and Sathyam felt every shadow."`}),(0,y.jsxs)(`p`,{className:`ibs-sh-body`,children:[(0,y.jsx)(`strong`,{style:{display:`block`,fontSize:`1.1rem`,marginBottom:`8px`,color:`#fff`},children:`We don't just promote stories; we live the impact.`}),`For `,(0,y.jsx)(`strong`,{children:`Sivakarthikeyan's`}),` `,(0,y.jsx)(`em`,{children:`Maaveeran`}),`, we transformed`,` `,(0,y.jsx)(`strong`,{children:`Sathyam Cinemas`}),` into a visceral battlefield of shadow and light. By blurring the lines between the screen and the streets, we ensured this warrior's journey wasn't just seen — it was `,(0,y.jsx)(`strong`,{children:`felt.`})]}),(0,y.jsxs)(`p`,{className:`ibs-sh-body`,children:[`Directed by `,(0,y.jsx)(`strong`,{children:`Madonne Ashwin`}),` · Celebrating `,(0,y.jsx)(`em`,{children:`#VeerameJeyam`}),` · Ideation & execution by `,(0,y.jsx)(`strong`,{children:`CinemaPayyan Inc`}),` — where every frame has a heartbeat.`]}),(0,y.jsx)(`a`,{href:`https://www.instagram.com/reel/CuoYbZqghwl/`,target:`_blank`,rel:`noreferrer`,className:`ibs-sh-cta`,children:(0,y.jsx)(`span`,{children:`WATCH FULL VIDEO 🔥`})})]})]}),(0,y.jsx)(`div`,{className:`ibs-sh-right`,children:(0,y.jsxs)(`a`,{href:`https://www.instagram.com/reel/CuoYbZqghwl/`,target:`_blank`,rel:`noreferrer`,className:`ibs-sh-video-card`,children:[(0,y.jsx)(h,{className:`ibs-sh-vid`,children:(0,y.jsx)(`source`,{src:c.vjPreviews[33],type:`video/mp4`})}),(0,y.jsx)(`div`,{className:`ibs-sh-vid-grad`}),(0,y.jsx)(`div`,{className:`ibs-sh-vid-tag`,children:`REEL`}),(0,y.jsx)(`div`,{className:`ibs-sh-vid-overlay`,children:(0,y.jsx)(`span`,{className:`ibs-sh-vid-label`,children:`WATCH NOW`})}),(0,y.jsx)(`div`,{className:`ibs-sh-scan`})]})})]})]})]}),N=[{id:0,img:d.RamayanaPoster,title:`RAMAYANA`},{id:1,img:d.mahaveeran,title:`MAAVEERAN`},{id:2,img:d.chitha,title:`CHITHA`},{id:3,img:d.coustdy,title:`CUSTODY`},{id:4,img:d.ptsir,title:`PT SIR`},{id:5,img:d.Eraivan,title:`ERAIVAN`},{id:6,img:d.madrasMatniee,title:`MADRAS MATINEE`},{id:7,img:d.dear,title:`DEAR`},{id:8,img:d.Angammal,title:`ANGAMMAL`},{id:9,img:d.Kumki2,title:`KUMKI 2`},{id:10,img:d.Gevi,title:`GEVI`},{id:11,img:d.RetroImg,title:`RETRO`},{id:12,img:d.KadalReset,title:`KADAL RESET REPEAT`},{id:13,img:d.SnakeAndLader,title:`SNAKE & LADDER`},{id:14,img:d.Adipurshan,title:`ADIPURUSHAN`},{id:15,img:d.Ragut,title:`RAGU THATHA`},{id:16,img:d.Adiya,title:`ADIYA`}],P=[...N,...N],F=()=>{let e=l(0),t=l(0);(0,g.useEffect)(()=>{let e=()=>t.set(window.scrollY);return window.addEventListener(`scroll`,e),()=>window.removeEventListener(`scroll`,e)},[t]);let n=o(s(v(t),{damping:50,stiffness:400}),[0,1e3],[0,2],{clamp:!1});a((t,r)=>{let i=r/16*-.005;i+=n.get()*i;let a=e.get()+i;a<=-50?a=0:a>0&&(a=-50),e.set(a)});let i=o(e,e=>`${e}%`);return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(`style`,{children:`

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

        /* Shadow Promotion sits inside Finished Projects: blend into this section's background */
        .cp-work-shadow { width: 100%; position: relative; z-index: 5; }
        .cp-work-shadow .ibs-sh-section {
          background: transparent;
          padding-top: clamp(80px, 10vw, 120px); padding-bottom: 0;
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
      `}),(0,y.jsxs)(`section`,{className:`cp-work-section`,children:[(0,y.jsx)(`div`,{className:`cp-work-top-rule`}),(0,y.jsx)(`div`,{className:`cp-work-noise`}),(0,y.jsxs)(`div`,{className:`cp-work-header`,children:[(0,y.jsxs)(`div`,{className:`cp-work-pre`,children:[(0,y.jsx)(`div`,{className:`cp-work-pre-line`}),(0,y.jsx)(`span`,{className:`cp-work-pre-text`,children:`CINEMAPAYYAN INC`})]}),(0,y.jsxs)(`h1`,{className:`cp-work-title`,children:[`FINISHED`,` `,(0,y.jsx)(`span`,{className:`cp-work-title-stroke`,children:`PROJECTS`})]}),(0,y.jsx)(`div`,{className:`cp-work-rule`}),(0,y.jsx)(`p`,{className:`cp-work-tag`,children:`PROMOTIONAL PARTNER`})]}),(0,y.jsx)(`div`,{className:`cp-marquee-wrapper`,children:(0,y.jsx)(r.div,{className:`cp-marquee-track`,style:{x:i},drag:`x`,dragConstraints:{left:0,right:0},onDrag:(t,n)=>{e.set(e.get()+n.delta.x*.01)},children:P.map((e,t)=>(0,y.jsx)(`div`,{className:`cp-film-card`,children:(0,y.jsxs)(`div`,{className:`cp-img-box`,children:[(0,y.jsx)(`img`,{loading:`lazy`,decoding:`async`,src:e.img,alt:e.title,draggable:!1}),(0,y.jsxs)(`div`,{className:`cp-card-overlay`,children:[(0,y.jsx)(`span`,{className:`cp-card-label`,children:`PROMOTIONAL PARTNER`}),(0,y.jsx)(`h2`,{className:`cp-card-title`,children:e.title})]})]})},t))})}),(0,y.jsxs)(`div`,{className:`cp-work-hint`,children:[(0,y.jsx)(`div`,{className:`cp-hint-line`,children:(0,y.jsx)(r.div,{className:`cp-hint-fill`,animate:{x:[`-100%`,`100%`]},transition:{repeat:1/0,duration:6,ease:`linear`}})}),(0,y.jsx)(`span`,{className:`cp-hint-text`,children:`CINEMATIC VIEW\xA0•\xA0DRAG TO SHIFT`})]}),(0,y.jsx)(j,{}),(0,y.jsx)(`div`,{className:`cp-work-shadow`,children:(0,y.jsx)(M,{})}),(0,y.jsx)(w,{})]})]})};export{F as default};