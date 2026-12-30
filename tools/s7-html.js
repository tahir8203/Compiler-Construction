/* Builds site/session-07-3d.html from tools/s7-simple.js (the same content as the PowerPoint).
   Two related slides are shown side by side on one screen, over a colourful three.js background.
   Run:  node tools/s7-html.js */
const fs = require('fs'), path = require('path');
const N = require('./s7-simple.js');
const slides = N.slides.map((x, i) => Object.assign({}, x, { sec: N.sectionOf(i), no: i + 3 }));
const data = { num: N.num, title: N.title, subtitle: N.subtitle, week: N.week, intro: N.intro, chips: N.chips, obj: N.obj, rev: N.rev,
  homework: N.homework, sections: N.sections, slides };
const json = JSON.stringify(data).replace(/<\//g, '<\\/');
const OUT = path.join(__dirname, '..', 'session-07-3d.html');

const html = String.raw`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Session 7 · Hand-Coded Scanners · side by side</title>
<meta name="description" content="Session 7 of Compiler Construction: hand-coded scanners, two slides side by side, with animated diagrams and Urdu explanations.">
<style>
:root{--a:#0fb5c9;--b:#7b5cff;--c:#ff7a59;--ink:#0e2433;--muted:#5b7c88;--amber:#f2a541;--green:#2e9e6b;--red:#d64545;--card:rgba(255,255,255,.9)}
*{box-sizing:border-box}
html,body{margin:0;height:100%}
body{font-family:"Segoe UI",Calibri,system-ui,sans-serif;color:var(--ink);background:linear-gradient(135deg,var(--a),var(--b) 55%,var(--c));transition:background 1s;overflow:hidden}
#bg{position:fixed;inset:0;width:100%;height:100%;z-index:0}
.app{position:relative;z-index:1;height:100%;display:flex;flex-direction:column}
header{display:flex;align-items:center;gap:14px;padding:10px 18px;background:rgba(10,20,40,.35);backdrop-filter:blur(10px);color:#fff;flex-wrap:wrap}
header a{color:#fff;text-decoration:none;font-weight:600;opacity:.9}
header h1{font-size:18px;margin:0;font-weight:700;letter-spacing:.3px}
.tabs{display:flex;gap:6px;flex-wrap:wrap;margin-left:auto}
.tab{border:1px solid rgba(255,255,255,.45);background:rgba(255,255,255,.12);color:#fff;padding:5px 12px;border-radius:999px;font-size:13px;cursor:pointer;font-weight:600}
.tab.on{background:#fff;color:var(--ink)}
main{flex:1;overflow:auto;padding:18px 22px 10px}
.page{display:grid;grid-template-columns:1fr 1fr;gap:20px;max-width:1500px;margin:0 auto;align-items:start}
.page.one{grid-template-columns:minmax(0,980px);justify-content:center}
.page.enter .card{animation:rise .55s cubic-bezier(.2,.8,.2,1) both}
.page.enter .card:nth-child(2){animation-delay:.12s}
@keyframes rise{from{opacity:0;transform:translateY(24px) scale(.98)}to{opacity:1;transform:none}}
.card{background:var(--card);backdrop-filter:blur(14px);border-radius:22px;padding:18px 20px 16px;box-shadow:0 18px 50px rgba(10,30,60,.28);border-top:6px solid var(--a);position:relative;min-width:0}
.card:nth-child(2){border-top-color:var(--c)}
.head{display:flex;align-items:center;gap:12px;margin-bottom:10px}
.no{flex:none;width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,var(--amber),var(--c));color:#fff;font-weight:800;font-size:19px;display:grid;place-items:center;box-shadow:0 6px 14px rgba(242,165,65,.45)}
.kick{display:inline-block;font-size:11px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:#fff;background:var(--b);padding:3px 10px;border-radius:999px}
.head h2{margin:3px 0 0;font-size:23px;line-height:1.2}
.lead{font-size:17px;margin:4px 0 10px;color:#22394a}
.list{display:flex;flex-direction:column;gap:9px;margin:6px 0}
.item{display:flex;gap:12px;align-items:center;background:#fff;border-radius:14px;padding:9px 12px;box-shadow:0 3px 10px rgba(10,40,70,.08);animation:rise .45s both}
.mark{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;color:#fff;font-weight:800;background:linear-gradient(135deg,var(--a),var(--b));font-size:16px}
.item .t{font-size:16.5px;line-height:1.35}
.urs{display:block;font-style:italic;color:#0f6a7a;font-size:14.5px;margin-top:2px}
table{width:100%;border-collapse:separate;border-spacing:0 6px;font-size:15.5px}
th{background:linear-gradient(90deg,#0f6a7a,var(--b));color:#fff;text-align:left;font-size:11.5px;letter-spacing:1.5px;text-transform:uppercase;padding:8px 10px}
th:first-child{border-radius:10px 0 0 10px}th:last-child{border-radius:0 10px 10px 0}
td{background:#fff;padding:8px 10px;vertical-align:middle}
td:first-child{border-radius:10px 0 0 10px;font-weight:700;border-left:4px solid var(--amber)}td:last-child{border-radius:0 10px 10px 0}
tr{animation:rise .4s both}
.mono,code,pre{font-family:Consolas,"Courier New",monospace}
td.mono{color:#0f6a7a;font-weight:700}
.yes{color:var(--green);font-weight:800}.no-{color:var(--red);font-weight:800}
.tk{margin-top:12px;background:linear-gradient(135deg,#fff7e6,#ffeccc);border:1.5px solid var(--amber);border-radius:14px;padding:10px 14px;font-size:15.5px}
.tk b{color:#a8650a}.tk .u{display:block;margin-top:4px;color:#0f6a7a;font-style:italic}.tk .u b{color:#0f6a7a;font-style:normal}
details{margin-top:8px;font-size:14px;color:#34505e}
summary{cursor:pointer;font-weight:700;color:var(--b)}
details p{margin:4px 0}
.svgwrap{background:linear-gradient(180deg,#f4fbfd,#eef3ff);border-radius:16px;padding:6px;margin:6px 0}
svg.dia{width:100%;height:auto;display:block}
.ctl{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:8px 0 2px}
.ctl button{border:0;border-radius:999px;padding:7px 14px;font-weight:700;cursor:pointer;background:#e8f3f5;color:#0f6a7a;font-size:14px}
.ctl button.pri{background:linear-gradient(135deg,var(--a),var(--b));color:#fff}
.cap{flex:1;min-width:200px;font-weight:600;font-size:15px;background:#e8f3f5;border-left:4px solid #0f6a7a;border-radius:10px;padding:7px 10px}
.cap.done{background:#e3f4ea;border-left-color:var(--green)}
.tape{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:4px 0}
.tape .lab{font-size:11px;font-weight:800;letter-spacing:2px;color:var(--muted);margin-right:6px}
.ch{width:38px;height:38px;border-radius:9px;background:#fff;border:1.5px solid #c9dce1;display:grid;place-items:center;font:700 20px Consolas,monospace;transition:.3s}
.ch.read{background:var(--amber);color:#fff;border-color:var(--amber);transform:translateY(-3px)}
.verdict{margin-left:8px;padding:7px 14px;border-radius:999px;background:var(--green);color:#fff;font-weight:700;opacity:0;transform:scale(.8);transition:.35s}
.verdict.on{opacity:1;transform:none}
.quiz .q{flex:1}
.ans{flex:none;border:0;border-radius:999px;padding:7px 14px;font-weight:700;cursor:pointer;background:#eef1ff;color:var(--b);font-size:14px;max-width:55%}
.ans.open{background:var(--green);color:#fff}
pre{background:#0e2433;color:#fff;border-radius:16px;padding:16px 18px;font-size:14.5px;overflow:auto;margin:6px 0;line-height:1.55;box-shadow:inset 0 0 0 1px rgba(255,255,255,.06)}
pre .ind{color:var(--amber)}pre .pp{color:#7fe3f0}
.ptr{margin:8px 0 2px}.prow{display:flex;gap:4px;justify-content:center;flex-wrap:nowrap}
.pc{display:flex;flex-direction:column;align-items:center;width:38px}.pc .bx{width:36px;height:40px;border-radius:8px;background:#fff;border:1.5px solid #c9dce1;display:grid;place-items:center;font:700 19px Consolas,monospace;transition:all .35s;box-shadow:0 2px 6px rgba(10,40,70,.08)}
.pc.end .bx{border-style:dashed;background:transparent;box-shadow:none}.pc .ix{font-size:11.5px;font-weight:700;color:#5b7c88}
.pc .fb,.pc .ff{font-size:18px;line-height:1;height:20px;opacity:0;transition:opacity .3s}.pc .fb{color:#0f6a7a}.pc .ff{color:#c07a10}
.pc.b .fb,.pc.f .ff{opacity:1}.pc.lx .bx{background:var(--amber);border-color:var(--amber);color:#fff}.pc.look .bx{outline:3px dashed var(--green);outline-offset:2px}
.pleg{display:flex;gap:16px;justify-content:center;font-size:13.5px;font-weight:700;margin-top:4px;flex-wrap:wrap}.pleg .lb{color:#0f6a7a}.pleg .lf{color:#c07a10}.pleg b{font-weight:600}
.plex{text-align:center;font-size:17px;font-weight:700;color:#5b7c88;margin-top:6px}.plex code{color:#c07a10;font-size:19px}
@media(max-width:700px){.pc{width:24px}.pc .bx{width:23px;height:30px;font-size:14px}}
.lines{display:flex;flex-direction:column;gap:7px;margin:6px 0}.ln{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:8px;animation:rise .45s both}
.ln code{background:#0e2433;color:#fff;border-radius:11px;padding:9px 12px;font-size:13.5px;font-weight:700;white-space:pre-wrap;display:flex;align-items:center}.ln code.ind{color:var(--amber)}
.ln .t{background:#fff;border-radius:11px;padding:7px 12px;border-left:4px solid var(--amber);font-size:15px;line-height:1.3;box-shadow:0 3px 10px rgba(10,40,70,.08)}
@media(max-width:700px){.ln{grid-template-columns:1fr}}
.flow{display:flex;align-items:stretch;gap:8px;flex-wrap:wrap;margin:10px 0}
.fstep{flex:1;min-width:110px;border-radius:16px;padding:12px;color:#fff;text-align:center;background:linear-gradient(135deg,#0f6a7a,var(--b));box-shadow:0 8px 18px rgba(15,106,122,.3);animation:rise .45s both}
.fstep:last-child{background:linear-gradient(135deg,var(--green),#5fd39b)}
.fstep b{display:block;font-size:22px}.fstep .h{font-weight:700;font-size:16px;margin:2px 0}.fstep small{opacity:.9}
.arrow{align-self:center;color:var(--amber);font-size:22px;font-weight:900}
.langb{display:inline-block;background:#0e2433;color:#fff;border-radius:12px;padding:6px 12px;font:700 15px Consolas,monospace;margin:2px 0 6px}
.langb span{color:var(--amber);font:800 11px "Segoe UI";letter-spacing:2px;margin-right:8px}
.hero{color:#fff;text-align:center;padding:30px 10px;text-shadow:0 2px 12px rgba(10,20,60,.45)}
.hero h2{font-size:44px;margin:8px 0}
.hero p{font-size:19px;max-width:820px;margin:8px auto;opacity:.95}
.chips{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:16px 0}
.chips span{background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.5);padding:6px 14px;border-radius:999px;font:700 16px Consolas,monospace}
footer{display:flex;align-items:center;gap:12px;padding:8px 18px 12px;color:#fff}
footer button{border:0;border-radius:999px;padding:10px 20px;font-weight:800;cursor:pointer;background:#fff;color:var(--ink);font-size:15px;box-shadow:0 6px 16px rgba(0,0,0,.2)}
footer button:disabled{opacity:.4;cursor:default}
.bar{flex:1;height:8px;background:rgba(255,255,255,.3);border-radius:99px;overflow:hidden}
.bar i{display:block;height:100%;background:linear-gradient(90deg,var(--amber),#fff);transition:width .5s}
.count{font-weight:700;min-width:70px;text-align:center}
.hint{font-size:12px;opacity:.85}
@media (max-width:980px){header h1{font-size:15px}.page,.page.one{grid-template-columns:1fr}body{overflow:auto}.app{height:auto;min-height:100%}main{overflow:visible}.tabs{margin-left:0}.hint{display:none}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style>
<script type="importmap">
{ "imports": { "three": "https://unpkg.com/three@0.160.0/build/three.module.js" } }
</script>
</head>
<body>
<canvas id="bg" aria-hidden="true"></canvas>
<div class="app">
  <header>
    <a href="index.html#/s/7">← Session 7</a>
    <h1>Hand-Coded Scanners · side by side</h1>
    <nav class="tabs" id="tabs"></nav>
  </header>
  <main id="main"></main>
  <footer>
    <button id="prev">◀ Back</button>
    <div class="bar"><i id="bar"></i></div>
    <span class="count" id="count"></span>
    <button id="next">Next ▶</button>
    <span class="hint">Keys: ← → pages · Space = next step</span>
  </footer>
</div>
<script id="data" type="application/json">${json}</script>
<script>
const D = JSON.parse(document.getElementById('data').textContent);
const PAL = [['#0fb5c9','#3b6cff','#8a5cff'],['#ff7a59','#ff4f8b','#8a5cff'],['#7b5cff','#3fa9f5','#18c7a0'],['#20b26b','#0fb5c9','#f2a541'],['#3b6cff','#c04dff','#ff7a59']];
const dec = s => String(s == null ? '' : s).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const esc = s => dec(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const MONO = /^(Written|Pattern|Example|Symbol|Text|Input|Matches|Read|Word read|Line|File|Piece of text|Token|You type|Path in the diagram|State numbers|Text read|Rule that matched|Yes|No|Code|Call)$/;

/* ---------- pages: two slides of the same section side by side ---------- */
/* keep each code slide next to its explanation or trace */
const GROUPS = { 0: [[3, 4], [5, 6], [7], [8, 9], [10, 11]], 1: [[12, 13], [13, 14], [15, 16], [17, 18], [18, 19], [20, 21], [22]], 2: [[23], [24, 25], [26, 27], [28, 29]] };
const pages = [{ type: 'intro', sec: 0 }];
D.sections.forEach((name, s) => {
  const list = D.slides.filter(x => x.sec === s), by = no => D.slides.find(x => x.no === no);
  if (GROUPS[s]) GROUPS[s].forEach(g => pages.push({ type: 'pair', sec: s, cards: g.map(by) }));
  else for (let i = 0; i < list.length; i += 2) pages.push({ type: 'pair', sec: s, cards: list.slice(i, i + 2) });
});
pages.push({ type: 'end', sec: 4 });

/* ---------- SVG transition diagrams (same geometry as the PowerPoint) ---------- */
const SV = 'http://www.w3.org/2000/svg', U = 64;
function E(t, a, p) { const e = document.createElementNS(SV, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
const unit = (x, y) => { const l = Math.hypot(x, y) || 1; return { x: x / l, y: y / l }; };
function diagram(d) {
  const r = d.r, lfs = r >= 0.4 ? 20 : 15, P = {}, parts = [], pts = [];
  d.states.forEach(s => { P[s[0]] = { x: s[1], y: s[2], acc: s[3], g: s[4] || 0 }; });
  const svg = E('svg', { class: 'dia', role: 'img', 'aria-label': 'Transition diagram' });
  const defs = E('defs', {}, svg);
  const mk = E('marker', { id: 'ah' + (++diagram.n), viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, defs);
  E('path', { d: 'M0,0 L10,5 L0,10 z', fill: '#0f6a7a' }, mk);
  const sh = E('filter', { id: 'sh' + diagram.n, x: '-30%', y: '-30%', width: '160%', height: '160%' }, defs);
  E('feDropShadow', { dx: 0, dy: 2, stdDeviation: 2.5, 'flood-color': '#0a2540', 'flood-opacity': .18 }, sh);
  const layer = (g) => { const e = E('g', { class: 'grp', 'data-g': g || 0 }, svg); return e; };
  const line = (p, g) => E('path', { d: p, fill: 'none', stroke: '#0f6a7a', 'stroke-width': 2.4, 'marker-end': 'url(#ah' + diagram.n + ')' }, layer(g));
  const label = (x, y, t, g) => { E('text', { x: x * U, y: y * U, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-family': 'Consolas,monospace', 'font-weight': 700, 'font-size': lfs / 72 * U, fill: '#a8650a' }, layer(g)).textContent = t; pts.push([x, y, t.length * 0.62 * lfs / 72 / 2 + 0.1]); };
  const S0 = P[d.start], al = Math.max(0.45, Math.min(0.75, r * 1.6));
  line('M' + (S0.x - r - al) * U + ',' + S0.y * U + ' L' + (S0.x - r - 0.03) * U + ',' + S0.y * U, S0.g);
  E('text', { x: (S0.x - r - al / 2) * U, y: (S0.y - 0.28) * U, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: '#5b7c88' }, layer(S0.g)).textContent = 'start';
  pts.push([S0.x - r - al - 0.1, S0.y, 0.1]);
  d.edges.forEach(e => {
    const a = P[e[0]], b = P[e[1]], g = e[4] || 0, bend = e[3], lab = e[2];
    const lw = Math.max(0.5, lab.length * 0.62 * lfs / 72 + 0.3);
    if (bend === 'up' || bend === 'down') {
      const sg = bend === 'up' ? -1 : 1, sx = r * .5, sy = r * .866, cy = r + Math.max(.55, r * 2);
      line('M' + (a.x - sx) * U + ',' + (a.y + sg * sy) * U + ' C' + (a.x - r * 1.3) * U + ',' + (a.y + sg * cy) * U + ' ' + (a.x + r * 1.3) * U + ',' + (a.y + sg * cy) * U + ' ' + (a.x + sx) * U + ',' + (a.y + sg * sy) * U, g);
      label(a.x, a.y + sg * (0.75 * cy + 0.25 * sy + 0.2), lab, g);
    } else {
      const dir = unit(b.x - a.x, b.y - a.y); let perp = { x: dir.y, y: -dir.x }; if (perp.y > 0) perp = { x: -perp.x, y: -perp.y };
      if (!bend) {
        line('M' + (a.x + dir.x * r) * U + ',' + (a.y + dir.y * r) * U + ' L' + (b.x - dir.x * (r + .03)) * U + ',' + (b.y - dir.y * (r + .03)) * U, g);
        const off = Math.abs(dir.y) > .95 ? .08 + lw / 2 : .24 + Math.abs(dir.x * dir.y) * lw, side = e[5] === 'below' ? -1 : 1;
        label((a.x + b.x) / 2 + perp.x * off * side, (a.y + b.y) / 2 + perp.y * off * side, lab, g);
      } else {
        const sgn = Math.sign(bend), t = .6, c = Math.cos(t), sn = Math.sin(t);
        const d0 = unit(dir.x * c + perp.x * sgn * sn, dir.y * c + perp.y * sgn * sn), d1 = unit(-dir.x * c + perp.x * sgn * sn, -dir.y * c + perp.y * sgn * sn);
        const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
        line('M' + (a.x + d0.x * r) * U + ',' + (a.y + d0.y * r) * U + ' Q' + (mid.x + perp.x * 2 * bend) * U + ',' + (mid.y + perp.y * 2 * bend) * U + ' ' + (b.x + d1.x * (r + .03)) * U + ',' + (b.y + d1.y * (r + .03)) * U, g);
        label(mid.x + perp.x * (bend + sgn * .3), mid.y + perp.y * (bend + sgn * .3), lab, g);
      }
    }
  });
  const ringG = E('g', { class: 'ring', opacity: 0 }, svg);
  E('circle', { cx: 0, cy: 0, r: (r + .12) * U, fill: 'none', stroke: '#f2a541', 'stroke-width': 5 }, ringG);
  d.states.forEach(s => {
    const q = P[s[0]], L = layer(q.g);
    E('circle', { cx: q.x * U, cy: q.y * U, r: r * U, fill: '#fff', stroke: '#0f6a7a', 'stroke-width': 2.4, filter: 'url(#sh' + diagram.n + ')' }, L);
    if (q.acc) E('circle', { cx: q.x * U, cy: q.y * U, r: (r - .07) * U, fill: 'none', stroke: '#0f6a7a', 'stroke-width': 1.5 }, L);
    E('text', { x: q.x * U, y: q.y * U, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': (r >= .4 ? 22 : 15) / 72 * U, 'font-weight': 800, fill: '#0e2433' }, L).textContent = s[0];
    pts.push([q.x, q.y, r + .15]);
    const note = d.notes && d.notes[s[0]];
    if (note) {
      const right = d.noteSide === 'right' && /^[234]/.test(s[0]);
      const nx = right ? q.x + r + .2 : q.x, ny = right ? q.y : q.y + r + .25;
      E('text', { x: nx * U, y: ny * U, 'text-anchor': right ? 'start' : 'middle', 'dominant-baseline': 'central', 'font-size': 13.5, 'font-style': 'italic', fill: '#5b7c88' }, L).textContent = note;
      pts.push(right ? [nx + note.length * 0.075, ny, 0.12] : [nx, ny, note.length * 0.04 + .1]);
      if (right) pts.push([nx, ny, .12]);
    }
  });
  svg.appendChild(ringG);
  const xs = pts.map(p => [p[0] - p[2], p[0] + p[2]]).flat(), ys = pts.map(p => [p[1] - .3, p[1] + .3]).flat();
  const x0 = Math.min(...xs) - .25, x1 = Math.max(...xs) + .25, y0 = Math.min(...ys) - .2, y1 = Math.max(...ys) + .2;
  svg.setAttribute('viewBox', [x0 * U, y0 * U, (x1 - x0) * U, (y1 - y0) * U].join(' '));
  const maxg = Math.max(0, ...[...svg.querySelectorAll('.grp')].map(e => +e.dataset.g));
  return {
    svg, maxg,
    show(k) { svg.querySelectorAll('.grp').forEach(e => { const on = +e.dataset.g <= k; e.style.transition = 'opacity .45s'; e.style.opacity = on ? 1 : 0.08; }); },
    ring(id) { if (!id) { ringG.setAttribute('opacity', 0); return; } const q = P[id]; ringG.style.transition = 'transform .45s cubic-bezier(.3,.9,.3,1), opacity .3s'; ringG.style.transform = 'translate(' + q.x * U + 'px,' + q.y * U + 'px)'; ringG.setAttribute('opacity', 1); }
  };
}
diagram.n = 0;

/* ---------- one card = one slide ---------- */
let animators = [];
function card(x) {
  const c = document.createElement('section'); c.className = 'card';
  c.innerHTML = '<div class="head"><div class="no">' + x.no + '</div><div><span class="kick">' + esc(x.k) + '</span><h2>' + (x.ic ? x.ic + ' ' : '') + esc(x.h) + '</h2></div></div>' + (x.p ? '<p class="lead">' + esc(x.p) + '</p>' : '') + (x.lang ? '<div class="langb"><span>LANGUAGE</span>L = ' + esc(x.lang) + '</div>' : '');
  const body = document.createElement('div'); c.appendChild(body);
  if (x.run) runBox(body, x.run);
  else if (x.ptr) ptrBox(body, x.ptr);
  else if (x.quiz) body.innerHTML = '<div class="list quiz">' + x.quiz.map((q, i) => '<div class="item" style="animation-delay:' + i * .07 + 's"><div class="mark">Q' + (i + 1) + '</div><div class="t q">' + esc(q[0]) + '</div><button class="ans" data-a="' + esc('✓ ' + q[1]) + '">Show answer</button></div>').join('') + '</div>';
  else if (x.dia) diaBox(body, x.dia, x.caps);
  else if (x.flow) body.innerHTML = '<div class="flow">' + x.flow.map((f, i) => (i ? '<span class="arrow">➜</span>' : '') + '<div class="fstep" style="animation-delay:' + i * .1 + 's"><b>' + (i + 1) + '</b><div class="h mono">' + esc(f[0]) + '</div><small>' + esc(f[1]) + '</small></div>').join('') + '</div>';
  else if (x.tbl) body.innerHTML = table(x.tbl);
  else if (x.lines) body.innerHTML = '<div class="lines">' + x.lines.map((r, i) => '<div class="ln" style="animation-delay:' + (.1 + i * .09) + 's"><code class="' + (/^\s/.test(r[0]) ? 'ind' : '') + '">' + esc(r[0]) + '</code><div class="t">' + esc(r[1]) + '<span class="urs">' + esc(r[2]) + '</span></div></div>').join('') + '</div>';
  else if (x.code) body.innerHTML = '<pre>' + x.code.split('\n').map(l => /^%%/.test(l) ? '<span class="pp">' + esc(l) + '</span>' : /^\s/.test(l) ? '<span class="ind">' + esc(l) + '</span>' : esc(l).replace(/(\{\s.*\})$/, '<span class="ind">$1</span>')).join('\n') + '</pre>';
  else if (x.pts) body.innerHTML = list(x.pts.map(p => [p[0], p[1], p[2]]));
  else if (x.steps) body.innerHTML = list(x.steps.map((p, i) => [String(i + 1), Array.isArray(p) ? p[0] : p, Array.isArray(p) ? p[1] : null]));
  if (x.tk) c.insertAdjacentHTML('beforeend', '<div class="tk"><b>Remember:</b> ' + esc(x.tk) + (x.ur ? '<span class="u"><b>Urdu:</b> ' + esc(x.ur) + '</span>' : '') + '</div>');
  if (x.n) c.insertAdjacentHTML('beforeend', '<details><summary>💡 Teacher notes</summary><p><b>Say:</b> ' + esc(x.n.say) + '</p><p><b>Ask:</b> ' + esc(x.n.ask) + ' <b>Answer:</b> ' + esc(x.n.ans) + '</p><p><b>Watch for:</b> ' + esc(x.n.watch) + '</p></details>');
  c.querySelectorAll('.ans').forEach(b => b.onclick = () => { b.textContent = b.dataset.a; b.classList.add('open'); });
  return c;
}
const list = items => '<div class="list">' + items.map((p, i) => '<div class="item" style="animation-delay:' + (.1 + i * .08) + 's"><div class="mark">' + esc(p[0]) + '</div><div class="t">' + esc(p[1]) + (p[2] ? '<span class="urs">' + esc(p[2]) + '</span>' : '') + '</div></div>').join('') + '</div>';
function table(t) {
  const w = t.w ? '<colgroup>' + t.w.map(f => '<col style="width:' + f * 100 + '%">').join('') + '</colgroup>' : '';
  return '<table>' + w + '<thead><tr>' + t.h.map(h => '<th>' + esc(h) + '</th>').join('') + '</tr></thead><tbody>' + t.r.map((r, i) => '<tr style="animation-delay:' + (.1 + i * .07) + 's">' + r.map((c, j) => { const v = dec(c); const cls = /^✓/.test(v) ? 'yes' : /^✗/.test(v) ? 'no-' : (j && MONO.test(t.h[j]) && !/\s[a-z]{3,}\s[a-z]{3,}/.test(v)) || (!j && MONO.test(t.h[0])) ? 'mono' : ''; return '<td class="' + cls + '">' + esc(c) + '</td>'; }).join('') + '</tr>').join('') + '</tbody></table>';
}
function controls(box, n, onStep, labelFn) {
  let k = 0, timer = null;
  const ctl = document.createElement('div'); ctl.className = 'ctl';
  ctl.innerHTML = '<button data-a="reset">⟲ Reset</button><button class="pri" data-a="next">Next step ▶</button><button data-a="play">▶ Play</button>' + (labelFn ? '<div class="cap"></div>' : '');
  box.appendChild(ctl);
  const cap = ctl.querySelector('.cap');
  const go = v => { k = Math.max(0, Math.min(n, v)); onStep(k); if (cap) { cap.textContent = dec(labelFn(k) || ''); cap.classList.toggle('done', k === n); } };
  const stop = () => { clearInterval(timer); timer = null; ctl.querySelector('[data-a=play]').textContent = '▶ Play'; };
  ctl.onclick = e => { const a = e.target.dataset.a; if (!a) return;
    if (a === 'reset') { stop(); go(0); } if (a === 'next') go(k + 1);
    if (a === 'play') { if (timer) return stop(); if (k >= n) go(0); e.target.textContent = '⏸ Pause'; timer = setInterval(() => { if (k >= n) return stop(); go(k + 1); }, 1100); } };
  go(0);
  animators.push({ next: () => { if (k < n) { go(k + 1); return true; } return false; } });
}
function diaBox(body, d, caps) {
  const D2 = diagram(d), w = document.createElement('div'); w.className = 'svgwrap'; w.appendChild(D2.svg); body.appendChild(w);
  if (D2.maxg) controls(body, D2.maxg, k => D2.show(k), caps ? k => caps[k] : null);
}
function ptrBox(body, P) {
  const buf = [...P.buf], n = buf.length, show = c => c === ' ' ? '␣' : c;
  const w = document.createElement('div'); w.className = 'ptr';
  w.innerHTML = '<div class="prow">' + buf.map((c, i) => '<div class="pc"><div class="fb">▼</div><div class="bx">' + esc(show(c)) + '</div><div class="ix">' + i + '</div><div class="ff">▲</div></div>').join('') + '<div class="pc end"><div class="fb">▼</div><div class="bx"></div><div class="ix">' + n + '</div><div class="ff">▲</div></div></div><div class="pleg"><span class="lb">▼ start finger <b class="vb"></b></span><span class="lf">▲ reading finger <b class="vf"></b></span></div><div class="plex"></div>';
  body.appendChild(w);
  const cells = w.querySelectorAll('.pc');
  controls(body, P.steps.length - 1, k => {
    const [b, f, , look] = P.steps[k];
    cells.forEach((c, i) => { c.classList.toggle('lx', i >= b && i < f); c.classList.toggle('b', i === b); c.classList.toggle('f', i === f); c.classList.toggle('look', i === look); });
    w.querySelector('.vb').textContent = '(lexemeBegin = ' + b + ')'; w.querySelector('.vf').textContent = '(forward = ' + f + ')';
    const lx = buf.slice(b, f).join(''); w.querySelector('.plex').innerHTML = 'Lexeme so far: <code>' + (lx ? esc('"' + lx + '"') : '(empty)') + '</code>';
  }, k => P.steps[k][2]);
}
function runBox(body, R) {
  const n = R.input.length;
  body.insertAdjacentHTML('beforeend', '<div class="tape"><span class="lab">INPUT</span>' + [...R.input].map(ch => '<span class="ch">' + esc(ch) + '</span>').join('') + '<span class="verdict">' + esc(R.text || '✓ Yes') + '</span></div>');
  const D2 = diagram(R.dia), w = document.createElement('div'); w.className = 'svgwrap'; w.appendChild(D2.svg); body.appendChild(w);
  const chs = body.querySelectorAll('.ch'), vd = body.querySelector('.verdict');
  controls(body, n, k => { chs.forEach((c, i) => c.classList.toggle('read', i < k)); D2.ring(R.path[k]); vd.classList.toggle('on', k === n); },
    k => k === 0 ? 'Start in state ' + R.path[0] + '. Press Next to read the first character.' : 'Read  ' + R.input[k - 1] + '  →  go to state ' + R.path[k] + (k === n ? '.  Done!' : '.'));
}

/* ---------- pages ---------- */
const main = document.getElementById('main');
let cur = 0;
function render() {
  const pg = pages[cur]; animators = []; main.innerHTML = '';
  const el = document.createElement('div'); el.className = 'page enter';
  if (pg.type === 'intro') {
    el.className = 'page one enter';
    el.innerHTML = '<div><div class="hero"><div class="kick" style="background:rgba(255,255,255,.25)">Compiler Construction · Session ' + D.num + '</div><h2>' + esc(D.title) + '</h2><p>' + esc(D.subtitle) + '</p><div class="chips">' + D.chips.map(c => '<span>' + esc(c) + '</span>').join('') + '</div><p>' + esc(D.intro) + '</p></div></div>';
    const c = document.createElement('section'); c.className = 'card';
    c.innerHTML = '<div class="head"><div class="no">2</div><div><span class="kick">Objectives</span><h2>🎯 After this lecture you can…</h2></div></div>' + list(D.obj.map((o, i) => [String(i + 1), o]));
    el.firstChild.appendChild(c);
  } else if (pg.type === 'end') {
    const a = document.createElement('section'); a.className = 'card';
    a.innerHTML = '<div class="head"><div class="no">✓</div><div><span class="kick">Summary</span><h2>🧠 What to remember</h2></div></div>' + list(D.rev.map(m => ['✓', m]));
    const b = document.createElement('section'); b.className = 'card';
    b.innerHTML = '<div class="head"><div class="no">🏠</div><div><span class="kick">Before next class</span><h2>📝 Practice at home</h2></div></div>' + list(D.homework.map((h, i) => [String(i + 1), h])) + '<p class="lead" style="margin-top:14px">⬇ <a href="assets/downloads/Session-07-Hand-Coded-Scanners.pptx" download>Download the PowerPoint</a> &nbsp;·&nbsp; 🌈 <a href="session-06-3d.html">Session 6 side by side</a></p>';
    el.append(a, b);
  } else {
    if (pg.cards.length === 1) el.className = 'page one enter';
    pg.cards.forEach(x => el.appendChild(card(x)));
  }
  main.appendChild(el); main.scrollTop = 0;
  document.getElementById('count').textContent = (cur + 1) + ' / ' + pages.length;
  document.getElementById('bar').style.width = ((cur + 1) / pages.length * 100) + '%';
  document.getElementById('prev').disabled = cur === 0; document.getElementById('next').disabled = cur === pages.length - 1;
  document.querySelectorAll('.tab').forEach((t, i) => t.classList.toggle('on', i === pg.sec));
  setPalette(pg.sec); history.replaceState(null, '', '#' + (cur + 1));
}
const go = i => { cur = Math.max(0, Math.min(pages.length - 1, i)); render(); };
document.getElementById('prev').onclick = () => go(cur - 1);
document.getElementById('next').onclick = () => go(cur + 1);
document.getElementById('tabs').innerHTML = D.sections.map((s, i) => '<button class="tab">' + esc(s) + '</button>').join('');
document.querySelectorAll('.tab').forEach((t, i) => t.onclick = () => go(pages.findIndex(p => p.type === 'pair' && p.sec === i)));
addEventListener('keydown', e => {
  if (e.target.closest && e.target.closest('button,a,summary') && e.key === ' ') return;
  if (e.key === 'ArrowRight' || e.key === 'PageDown') go(cur + 1);
  else if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(cur - 1);
  else if (e.key === ' ') { e.preventDefault(); if (!animators.some(a => a.next())) go(cur + 1); }
});
function setPalette(s) {
  const p = PAL[s % PAL.length], r = document.documentElement.style;
  r.setProperty('--a', p[0]); r.setProperty('--b', p[1]); r.setProperty('--c', p[2]);
  window.__bgPalette && window.__bgPalette(p);
}
const start = parseInt(location.hash.slice(1), 10);
cur = start > 0 && start <= pages.length ? start - 1 : 0;
render();
addEventListener('hashchange', () => { const h = parseInt(location.hash.slice(1), 10); if (h > 0 && h <= pages.length && h - 1 !== cur) go(h - 1); });
</script>
<script type="module">
import * as THREE from 'three';
const canvas = document.getElementById('bg');
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
renderer.setPixelRatio(Math.min(2, devicePixelRatio));
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(55, 1, 0.1, 200);
camera.position.set(0, 0, 34);
scene.add(new THREE.AmbientLight(0xffffff, 0.7));
const key = new THREE.PointLight(0xffffff, 300, 120); key.position.set(10, 14, 30); scene.add(key);
const glow = new THREE.PointLight(0xff7a59, 200, 120); glow.position.set(-18, -10, 20); scene.add(glow);
const TOK = ['<=', 'if', '3.25', 'id', 'peek()', 'nextChar()', 'getToken()', 'x1y2', '==', 'while', 'EOF', '42', 'NUM', 'ID', 'retract()', 'letter', 'digit', 'line:col', 'other', '9', '10', '11*', 'LE', 'ASSIGN'];
function tokenTex(t, hue) {
  const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = 256; c.height = 96;
  x.font = 'bold 44px Consolas, monospace'; const w = Math.min(240, x.measureText(t).width + 40);
  x.fillStyle = 'hsla(' + hue + ',90%,60%,0.32)'; x.strokeStyle = 'rgba(255,255,255,0.7)'; x.lineWidth = 3;
  x.beginPath(); x.roundRect((256 - w) / 2, 14, w, 68, 34); x.fill(); x.stroke();
  x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, 128, 50);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; return tex;
}
const sprites = [];
for (let i = 0; i < 46; i++) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tokenTex(TOK[i % TOK.length], (i * 47) % 360), transparent: true, opacity: 0.8, depthWrite: false }));
  s.scale.set(5.2, 1.95, 1); s.position.set((Math.random() - .5) * 80, (Math.random() - .5) * 46, -Math.random() * 40);
  s.userData.v = new THREE.Vector3((Math.random() - .5) * .02, .01 + Math.random() * .02, 0); scene.add(s); sprites.push(s);
}
/* a floating 3D state machine: glossy circles joined by arrows */
const machine = new THREE.Group(); scene.add(machine);
const mats = [], nodes = [];
for (let i = 0; i < 6; i++) {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x0fb5c9, emissiveIntensity: .35, metalness: .2, roughness: .25 });
  mats.push(m);
  const n = new THREE.Mesh(new THREE.TorusGeometry(1.4, .28, 24, 64), m);
  const a = i / 6 * Math.PI * 2; n.position.set(Math.cos(a) * 9, Math.sin(a) * 5, Math.sin(a * 2) * 3); machine.add(n); nodes.push(n);
  if (i === 5) { const inner = new THREE.Mesh(new THREE.TorusGeometry(1.0, .14, 16, 48), m); n.add(inner); }
}
const lineMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: .55 });
for (let i = 0; i < 6; i++) { const g = new THREE.BufferGeometry().setFromPoints([nodes[i].position, nodes[(i + 1) % 6].position]); machine.add(new THREE.Line(g, lineMat)); }
const spark = new THREE.Mesh(new THREE.SphereGeometry(.55, 24, 24), new THREE.MeshStandardMaterial({ color: 0xf2a541, emissive: 0xf2a541, emissiveIntensity: 1.2 }));
machine.add(spark); machine.position.set(14, -4, -12); machine.rotation.x = -.35;
window.__bgPalette = p => { mats.forEach((m, i) => m.emissive.set(p[i % 3])); glow.color.set(p[2]); };
window.__bgPalette(['#0fb5c9', '#3b6cff', '#8a5cff']);
let mx = 0, my = 0; addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
function size() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
addEventListener('resize', size); size();
let t = 0;
renderer.setAnimationLoop(() => {
  if (!still) t += .01;
  sprites.forEach(s => { if (!still) s.position.add(s.userData.v); if (s.position.y > 26) { s.position.y = -26; s.position.x = (Math.random() - .5) * 80; } });
  machine.rotation.y = Math.sin(t * .4) * .5; nodes.forEach((n, i) => { n.rotation.x = t + i; n.rotation.y = t * .7; });
  const seg = (t * .6) % 6, i = Math.floor(seg), f = seg - i; spark.position.lerpVectors(nodes[i].position, nodes[(i + 1) % 6].position, f);
  camera.position.x += (mx * 6 - camera.position.x) * .04; camera.position.y += (-my * 4 - camera.position.y) * .04; camera.lookAt(0, 0, 0);
  renderer.render(scene, camera);
});
</script>
</body>
</html>
`;
fs.writeFileSync(OUT, html);
console.log('written', OUT, (html.length / 1024).toFixed(0) + ' KB,', slides.length, 'slides');
