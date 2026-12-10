import{_ as e,b as t,t as n,v as r}from"./proxy-CdVpldvJ.js";import{f as i}from"./index-DuT8L6--.js";import{a,i as o,n as s,r as c}from"./fa-C5hpfZ0L.js";var l=t(r(),1),u=e(),d=()=>{let[e,t]=(0,l.useState)(!1),[r,d]=(0,l.useState)(!1),f=(0,l.useRef)(null),p=` • CINEMA PAYYAN • NOW BOOKING • `.repeat(20),m=`eb4aabc2-f58b-4521-a027-7295fa2c22e0`;return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(`style`,{children:`

        /* ═══════════════════════════════════════════
           BG: Deep Cinematic Amber-Black — #0c0800
           Flow: graphite-violet #0a0a0e → amber-black #0c0800
           Feels like: theatre house lights dimming to gold
           just before the curtain rises.
           The yellow ticket EXPLODES on this warm base.
        ═══════════════════════════════════════════ */
        .cp-bk-section {
          background: #0c0800;
          min-height: 100vh;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          padding: 80px 0;
        }

        /* Top fade — violet graphite dissolves into amber-black */
        .cp-bk-top-fade {
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 140px;
          background: linear-gradient(to bottom, rgba(10,10,14,0.55), transparent);
          pointer-events: none; z-index: 1;
        }

        /* Grand amber radial glow — center stage */
        .cp-bk-section::before {
          content: '';
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          width: 900px; height: 700px;
          background: radial-gradient(
            ellipse at center,
            rgba(253,224,71,0.07) 0%,
            rgba(200,120,10,0.04) 40%,
            transparent 70%
          );
          pointer-events: none; z-index: 0;
        }

        /* Kanji watermark — warm amber tint, finale theme */
        .cp-bk-section::after {
          content: '映';
          position: absolute;
          right: 3%; bottom: -20px;
          font-size: 22rem;
          color: rgba(253,180,30,0.025);
          font-family: serif; line-height: 1;
          pointer-events: none; user-select: none; z-index: 0;
        }

        /* Corner amber glow accents */
        .cp-bk-corner-tl {
          position: absolute;
          top: -80px; left: -80px;
          width: 400px; height: 400px;
          background: radial-gradient(circle, rgba(253,224,71,0.05) 0%, transparent 60%);
          pointer-events: none; z-index: 0;
        }
        .cp-bk-corner-br {
          position: absolute;
          bottom: -80px; right: -80px;
          width: 400px; height: 400px;
          background: radial-gradient(circle, rgba(253,224,71,0.04) 0%, transparent 60%);
          pointer-events: none; z-index: 0;
        }

        /* ═══════════════════════════════════════════
           MARQUEE BANDS — amber bg on amber-black = 🔥
        ═══════════════════════════════════════════ */
        .cp-bk-band {
          position: absolute;
          width: 150%;
          background: #fde047;
          padding: 10px 0;
          z-index: 1;
          overflow: hidden;
          /* subtle amber glow on band */
          box-shadow: 0 0 30px rgba(253,224,71,0.25);
        }
        .cp-bk-band--top    { top: 5%;    transform: rotate(-2deg); }
        .cp-bk-band--bottom { bottom: 5%; transform: rotate(1deg);  }

        .cp-bk-band-text {
          white-space: nowrap;
          font-family: 'Inter', sans-serif;
          font-weight: 700;
          font-size: 0.7rem;
          letter-spacing: 5px;
          color: #000;
          text-transform: uppercase;
        }

        /* ═══════════════════════════════════════════
           TICKET AREA
        ═══════════════════════════════════════════ */
        .cp-bk-ticket-area {
          z-index: 10;
          width: 100%;
          display: flex;
          justify-content: center;
          padding: 0 clamp(16px, 5%, 40px);
        }

        /* ── THE TICKET ── */
        .cp-bk-ticket {
          background: #fde047;
          color: #000;
          width: 88vw;
          max-width: 960px;
          min-height: 480px;
          display: flex;
          box-shadow:
            0 40px 100px rgba(0,0,0,0.8),
            0 0 60px rgba(253,224,71,0.12),
            0 0 0 1px rgba(255,255,255,0.04);
          position: relative;
        }

        .cp-bk-ticket::before {
          content: '';
          position: absolute; top: 0; left: 0;
          width: 20px; height: 20px;
          border-top: 2px solid rgba(0,0,0,0.25);
          border-left: 2px solid rgba(0,0,0,0.25);
          pointer-events: none; z-index: 5;
        }
        .cp-bk-ticket::after {
          content: '';
          position: absolute; bottom: 0; right: 0;
          width: 20px; height: 20px;
          border-bottom: 2px solid rgba(0,0,0,0.25);
          border-right: 2px solid rgba(0,0,0,0.25);
          pointer-events: none; z-index: 5;
        }

        .cp-bk-form { display: flex; width: 100%; }

        /* ── INFO SIDE ── */
        .cp-bk-info {
          flex: 2;
          padding: clamp(24px, 4vw, 44px);
        }

        .cp-bk-ticket-header {
          border-bottom: 1px solid rgba(0,0,0,0.2);
          margin-bottom: 28px;
          padding-bottom: 14px;
        }

        .cp-bk-ticket-pre {
          display: flex; align-items: center; gap: 10px;
          margin-bottom: 8px;
        }
        .cp-bk-ticket-pre-line {
          width: 24px; height: 1px;
          background: rgba(0,0,0,0.35);
        }
        .cp-bk-ticket-pre-text {
          font-family: 'Inter', sans-serif;
          font-size: 0.6rem; font-weight: 600;
          letter-spacing: 4px;
          color: rgba(0,0,0,0.7); text-transform: uppercase;
        }

        .cp-bk-ticket-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(2.5rem, 6vw, 4.2rem);
          font-weight: 400; color: #000;
          margin: 0 0 4px;
          letter-spacing: 3px; line-height: 1;
        }
        .cp-bk-ticket-sub {
          font-family: 'Inter', sans-serif;
          font-size: 0.65rem; font-weight: 600;
          letter-spacing: 4px;
          color: rgba(0,0,0,0.65); text-transform: uppercase; margin: 0;
        }

        /* inputs */
        .cp-bk-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        .cp-bk-field { display: flex; flex-direction: column; gap: 5px; }
        .cp-bk-field--full { grid-column: span 2; }

        .cp-bk-label {
          font-family: 'Inter', sans-serif;
          font-size: 0.6rem; font-weight: 600;
          letter-spacing: 4px;
          color: rgba(0,0,0,0.7); text-transform: uppercase;
        }

        .cp-bk-input,
        .cp-bk-textarea {
          width: 100%;
          background: transparent;
          border: none;
          border-bottom: 1px solid rgba(0,0,0,0.2);
          padding: 7px 0;
          font-family: 'Inter', sans-serif;
          font-weight: 500; font-size: 0.95rem; color: #000;
          transition: border-color 0.25s;
          box-sizing: border-box;
        }
        .cp-bk-input::placeholder,
        .cp-bk-textarea::placeholder {
          color: rgba(0,0,0,0.3);
          font-style: italic; font-weight: 300;
        }
        .cp-bk-input:focus,
        .cp-bk-textarea:focus {
          outline: none;
          border-bottom-color: rgba(0,0,0,0.55);
        }
        .cp-bk-textarea { resize: none; }

        /* ── DIVIDER ── */
        .cp-bk-divider {
          width: 2px; position: relative;
          border-left: 2px dashed rgba(0,0,0,0.2);
          margin: 28px 0;
        }
        .cp-bk-punch {
          width: 40px; height: 40px;
          background: #0c0800;
          border-radius: 50%;
          position: absolute; left: -21px;
        }
        .cp-bk-punch--top    { top: -50px; }
        .cp-bk-punch--bottom { bottom: -50px; }

        /* ── STUB ── */
        .cp-bk-stub {
          flex: 0.8;
          padding: clamp(20px, 3.5vw, 40px);
          display: flex; flex-direction: column;
          justify-content: space-between;
          background: rgba(0,0,0,0.07);
          position: relative;
        }

        .cp-bk-stub-label {
          font-family: 'Inter', sans-serif;
          font-size: 0.6rem; font-weight: 600;
          letter-spacing: 4px;
          color: rgba(0,0,0,0.7); text-transform: uppercase; margin: 0 0 12px;
        }

        .cp-bk-icons {
          display: flex; gap: 14px; margin-bottom: 16px;
        }
        .cp-bk-icons a {
          color: #000; font-size: 1.3rem;
          transition: opacity 0.2s; text-decoration: none;
        }
        .cp-bk-icons a:hover { opacity: 0.5; }

        .cp-bk-notion {
          display: flex; align-items: center;
          justify-content: center; gap: 8px;
          padding: 9px 14px;
          border: 1px solid rgba(0,0,0,0.3);
          background: transparent;
          color: #000; text-decoration: none;
          font-family: 'Inter', sans-serif;
          font-size: 0.6rem; font-weight: 600;
          letter-spacing: 3px; text-transform: uppercase;
          position: relative; overflow: hidden;
          transition: color 0.35s; margin-bottom: 0;
        }
        .cp-bk-notion::before {
          content: ''; position: absolute; inset: 0;
          background: #000;
          transform: scaleX(0); transform-origin: left; z-index: 0;
          transition: transform 0.35s cubic-bezier(0.77,0,0.18,1);
        }
        .cp-bk-notion:hover::before { transform: scaleX(1); }
        .cp-bk-notion:hover { color: #fde047; }
        .cp-bk-notion span,
        .cp-bk-notion svg { position: relative; z-index: 1; }

        .cp-bk-confirm {
          position: relative; overflow: hidden;
          width: 100%; padding: 15px;
          border: 1px solid #000;
          background: #000; color: #fde047;
          font-family: 'Inter', sans-serif;
          font-size: 0.65rem; font-weight: 700;
          letter-spacing: 4px; text-transform: uppercase;
          cursor: pointer; transition: color 0.35s;
        }
        .cp-bk-confirm::before {
          content: ''; position: absolute; inset: 0;
          background: #fde047;
          transform: scaleX(0); transform-origin: left; z-index: 0;
          transition: transform 0.4s cubic-bezier(0.77,0,0.18,1);
        }
        .cp-bk-confirm:hover:not(:disabled)::before { transform: scaleX(1); }
        .cp-bk-confirm:hover:not(:disabled) { color: #000; }
        .cp-bk-confirm:disabled { opacity: 0.4; cursor: not-allowed; }
        .cp-bk-confirm span { position: relative; z-index: 1; }

        /* ── SUCCESS SCREEN ── */
        .cp-bk-success {
          background: #fde047;
          width: 88vw; max-width: 960px;
          min-height: 480px;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          text-align: center;
          padding: clamp(40px, 8vw, 100px);
          position: relative;
          box-shadow:
            0 40px 100px rgba(0,0,0,0.8),
            0 0 60px rgba(253,224,71,0.15);
        }
        .cp-bk-success::before {
          content: '';
          position: absolute; top:0; left:0;
          width: 20px; height: 20px;
          border-top: 2px solid rgba(0,0,0,0.25);
          border-left: 2px solid rgba(0,0,0,0.25);
        }
        .cp-bk-success::after {
          content: '';
          position: absolute; bottom:0; right:0;
          width: 20px; height: 20px;
          border-bottom: 2px solid rgba(0,0,0,0.25);
          border-right: 2px solid rgba(0,0,0,0.25);
        }

        .cp-bk-success-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(4rem, 12vw, 8rem);
          font-weight: 400; color: #000;
          margin: 0 0 10px;
          letter-spacing: 5px; line-height: 1;
        }

        .cp-bk-success-sub {
          font-family: 'Inter', sans-serif;
          font-size: 0.65rem; font-weight: 600;
          letter-spacing: 5px;
          color: rgba(0,0,0,0.65); text-transform: uppercase; margin: 0 0 28px;
        }

        .cp-bk-success-rule {
          width: 80px; height: 1px;
          background: rgba(0,0,0,0.2);
          margin: 0 auto 28px;
        }

        .cp-bk-back {
          position: relative; overflow: hidden;
          padding: 12px 32px;
          border: 1px solid #000;
          background: #000; color: #fde047;
          font-family: 'Inter', sans-serif;
          font-size: 0.65rem; font-weight: 700;
          letter-spacing: 4px; text-transform: uppercase;
          cursor: pointer; transition: color 0.35s;
        }
        .cp-bk-back::before {
          content: ''; position: absolute; inset: 0;
          background: rgba(255,255,255,0.15);
          transform: scaleX(0); transform-origin: left; z-index: 0;
          transition: transform 0.35s cubic-bezier(0.77,0,0.18,1);
        }
        .cp-bk-back:hover::before { transform: scaleX(1); }
        .cp-bk-back span { position: relative; z-index: 1; }

        /* ═══════════════════════════════════════════
           RESPONSIVE
        ═══════════════════════════════════════════ */
        @media (max-width: 768px) {
          .cp-bk-ticket { flex-direction: column; height: auto; width: 91vw; }
          .cp-bk-form   { flex-direction: column; }
          .cp-bk-info   { padding: 26px 18px; }
          .cp-bk-grid   { grid-template-columns: 1fr; }
          .cp-bk-field--full { grid-column: span 1; }
          .cp-bk-divider {
            width: 100%; height: 2px;
            border-left: none;
            border-top: 2px dashed rgba(0,0,0,0.18);
            margin: 0;
          }
          .cp-bk-punch {
            left: 50%; top: auto; bottom: auto;
            margin-left: -20px;
          }
          .cp-bk-punch--top    { top: -21px; }
          .cp-bk-punch--bottom { bottom: -21px; }
          .cp-bk-stub {
            padding: 24px 18px;
            flex-direction: row; flex-wrap: wrap;
            align-items: center; gap: 16px;
          }
          .cp-bk-confirm { width: 48%; }
        }

        @media (max-width: 480px) {
          .cp-bk-section  { padding: 70px 0; }
          .cp-bk-stub     { flex-direction: column; align-items: flex-start; }
          .cp-bk-confirm  { width: 100%; }
          .cp-bk-band-text { font-size: 0.6rem; }
        }
      `}),(0,u.jsxs)(`section`,{className:`cp-bk-section`,children:[(0,u.jsx)(`div`,{className:`cp-bk-top-fade`}),(0,u.jsx)(`div`,{className:`cp-bk-corner-tl`}),(0,u.jsx)(`div`,{className:`cp-bk-corner-br`}),(0,u.jsx)(`div`,{className:`cp-bk-band cp-bk-band--top`,children:(0,u.jsx)(n.div,{className:`cp-bk-band-text`,animate:{x:[0,-1e3]},transition:{repeat:1/0,duration:20,ease:`linear`},children:p})}),(0,u.jsx)(`div`,{className:`cp-bk-ticket-area`,children:(0,u.jsx)(i,{mode:`wait`,children:e?(0,u.jsxs)(n.div,{className:`cp-bk-success`,initial:{scale:.85,opacity:0},animate:{scale:1,opacity:1},transition:{type:`spring`,damping:18},children:[(0,u.jsx)(`h1`,{className:`cp-bk-success-title`,children:`BOOKED!`}),(0,u.jsx)(`p`,{className:`cp-bk-success-sub`,children:`We will reach out soon`}),(0,u.jsx)(`div`,{className:`cp-bk-success-rule`}),(0,u.jsx)(`button`,{className:`cp-bk-back`,onClick:()=>t(!1),children:(0,u.jsx)(`span`,{children:`BACK`})})]},`success`):(0,u.jsx)(n.div,{className:`cp-bk-ticket`,initial:{y:100,opacity:0},animate:{y:0,opacity:1},exit:{y:-1e3,rotate:-10,opacity:0},transition:{type:`spring`,damping:20},children:(0,u.jsxs)(`form`,{ref:f,className:`cp-bk-form`,onSubmit:async e=>{if(e.preventDefault(),!f.current)return;d(!0);let n=new FormData(f.current);try{let e=await(await fetch(`https://api.web3forms.com/submit`,{method:`POST`,headers:{"Content-Type":`application/json`,Accept:`application/json`},body:JSON.stringify({access_key:m,subject:`New Booking — Cinema Payyan Productions`,from_name:`Cinema Payyan Booking`,name:n.get(`name`),email:n.get(`email`),phone:n.get(`phone`),message:n.get(`message`)})})).json();e.success?t(!0):alert(`Booking failed: ${e.message||`Please try again.`}`)}catch(e){console.error(e),alert(`Network error. Please try again.`)}finally{d(!1)}},children:[(0,u.jsx)(`input`,{type:`hidden`,name:`access_key`,value:m}),(0,u.jsx)(`input`,{type:`hidden`,name:`subject`,value:`New Booking — Cinema Payyan Productions`}),(0,u.jsx)(`input`,{type:`hidden`,name:`from_name`,value:`Cinema Payyan Booking`}),(0,u.jsxs)(`div`,{className:`cp-bk-info`,children:[(0,u.jsxs)(`div`,{className:`cp-bk-ticket-header`,children:[(0,u.jsxs)(`div`,{className:`cp-bk-ticket-pre`,children:[(0,u.jsx)(`div`,{className:`cp-bk-ticket-pre-line`}),(0,u.jsx)(`span`,{className:`cp-bk-ticket-pre-text`,children:`CINEMA PAYYAN PRODUCTIONS`})]}),(0,u.jsx)(`h2`,{className:`cp-bk-ticket-title`,children:`ADMIT ONE`}),(0,u.jsx)(`p`,{className:`cp-bk-ticket-sub`,children:`OFFICIAL BOOKING TICKET`})]}),(0,u.jsxs)(`div`,{className:`cp-bk-grid`,children:[(0,u.jsxs)(`div`,{className:`cp-bk-field`,children:[(0,u.jsx)(`label`,{className:`cp-bk-label`,children:`NAME`}),(0,u.jsx)(`input`,{name:`name`,type:`text`,placeholder:`Your Name`,className:`cp-bk-input`,required:!0})]}),(0,u.jsxs)(`div`,{className:`cp-bk-field`,children:[(0,u.jsx)(`label`,{className:`cp-bk-label`,children:`EMAIL`}),(0,u.jsx)(`input`,{name:`email`,type:`email`,placeholder:`Email Address`,className:`cp-bk-input`,required:!0})]}),(0,u.jsxs)(`div`,{className:`cp-bk-field cp-bk-field--full`,children:[(0,u.jsx)(`label`,{className:`cp-bk-label`,children:`CONTACT NUMBER`}),(0,u.jsx)(`input`,{name:`phone`,type:`tel`,placeholder:`+91`,className:`cp-bk-input`})]}),(0,u.jsxs)(`div`,{className:`cp-bk-field cp-bk-field--full`,children:[(0,u.jsx)(`label`,{className:`cp-bk-label`,children:`ABOUT THE PROJECT`}),(0,u.jsx)(`textarea`,{name:`message`,placeholder:`Tell us your story...`,rows:2,className:`cp-bk-textarea`,required:!0})]})]})]}),(0,u.jsxs)(`div`,{className:`cp-bk-divider`,children:[(0,u.jsx)(`div`,{className:`cp-bk-punch cp-bk-punch--top`}),(0,u.jsx)(`div`,{className:`cp-bk-punch cp-bk-punch--bottom`})]}),(0,u.jsxs)(`div`,{className:`cp-bk-stub`,children:[(0,u.jsxs)(`div`,{children:[(0,u.jsx)(`p`,{className:`cp-bk-stub-label`,children:`FOLLOW US`}),(0,u.jsxs)(`div`,{className:`cp-bk-icons`,children:[(0,u.jsx)(`a`,{href:`https://www.instagram.com/cinemapayyan.inc/`,target:`_blank`,rel:`noreferrer`,children:(0,u.jsx)(c,{})}),(0,u.jsx)(`a`,{href:`https://x.com/cinemapayyan`,target:`_blank`,rel:`noreferrer`,children:(0,u.jsx)(o,{})}),(0,u.jsx)(`a`,{href:`https://www.youtube.com/@OpenPannaa`,target:`_blank`,rel:`noreferrer`,children:(0,u.jsx)(a,{})})]}),(0,u.jsxs)(`a`,{href:`https://woolen-sodalite-e73.notion.site/16909085b6758040a618e11e9b9dabef`,target:`_blank`,rel:`noreferrer`,className:`cp-bk-notion`,children:[(0,u.jsx)(`span`,{children:`MUNAI PORTAL`}),(0,u.jsx)(s,{size:7})]})]}),(0,u.jsx)(`button`,{type:`submit`,className:`cp-bk-confirm`,disabled:r,children:(0,u.jsx)(`span`,{children:r?`SENDING...`:`CONFIRM BOOKING`})})]})]})},`ticket`)})}),(0,u.jsx)(`div`,{className:`cp-bk-band cp-bk-band--bottom`,children:(0,u.jsx)(n.div,{className:`cp-bk-band-text`,animate:{x:[-1e3,0]},transition:{repeat:1/0,duration:25,ease:`linear`},children:p})})]})]})};export{d as default};