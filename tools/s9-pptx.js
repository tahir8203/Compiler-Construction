/* Builds the Session 9 PowerPoint (weeks 5–8: grammars and parsing) (same design as Session 4) from tools/s7-simple.js.
   Run: python tools/s4-bg.py   (once, makes the background pictures in tools/s4-bg)
        NODE_PATH=<folder with pptxgenjs>/node_modules node tools/s9-pptx.js <out.pptx> [path to apply_theme.js]
   then: powershell -File tools\ppt-animate.ps1 <raw.pptx> <out.pptx> [pictures folder]
   Every piece that should move is its own shape, named  A|<step>|<effect>|<label>[|<exit step>]  (see ppt-animate.ps1). */
const path = require('path');
const pptxgen = require('pptxgenjs');
const N = require('./s9-simple.js');
const OUT = process.argv[2] || `Session-0${N.num}.pptx`;
const APPLY = process.argv[3];
const BG = n => path.join(__dirname, 's4-bg', n + '.jpg');

const THEME = { name: 'CC Session', headFontFace: 'Calibri', bodyFontFace: 'Calibri',
  colors: { dk1: '0E2433', lt1: 'FFFFFF', dk2: '0B3A47', lt2: 'E8F3F5', accent1: '0F6A7A', accent2: 'F2A541', accent3: '2E9E6B',
            accent4: 'D64545', accent5: '0E2433', accent6: '5B7C88', hlink: '0F6A7A', folHlink: '5B7C88' } };
const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE';                    // 13.33 x 7.5 in
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = `Session ${N.num}: ${N.title}`;
pres.author = 'Muhammad Tahir Mehmood'; pres.subject = 'Compiler Construction';
const C = pres.SchemeColor, MONO = 'Courier New', RR = pres.ShapeType.roundRect, OVAL = pres.ShapeType.ellipse;
const W = 13.33, MX = 0.7, CW = W - 2 * MX, TOTAL = N.slides.length + 4;
const INK = '0F6A7A', AMBER = 'F2A541';
const shadow = () => ({ type: 'outer', color: '0A2540', blur: 9, offset: 3, angle: 90, opacity: 0.16 });
const clean = t => String(t == null ? '' : t).replace(/<\/?(b|i|u|code|br)\b[^>]*>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"');

pres.defineSlideMaster({ title: 'DARK', background: { path: BG('dark') },
  objects: [{ placeholder: { options: { name: 'title', type: 'title', x: MX, y: 2.2, w: 7.6, h: 2.0, fontSize: 46, bold: true, color: C.background1, align: 'left', valign: 'top', margin: 0 }, text: '' } }] });
pres.defineSlideMaster({ title: 'CONTENT', background: { path: BG('light') },
  objects: [
    { placeholder: { options: { name: 'title', type: 'title', x: MX + 1.2, y: 0.74, w: CW - 1.2, h: 0.85, fontSize: 36, bold: true, color: C.text1, align: 'left', valign: 'middle', margin: 0 }, text: '' } },
    { text: { text: `Compiler Construction  ·  Session ${N.num}  ·  ${N.short}`, options: { x: MX, y: 6.86, w: 8, h: 0.26, fontSize: 10.5, color: C.accent6, margin: 0 } } },
    { rect: { x: MX, y: 7.2, w: CW, h: 0.07, fill: { color: 'D3E5EA' } } }
  ] });

let step = 0, num = 0;
const A = (fx, label, after) => `A|${step}${after ? 'a' : ''}|${fx}|${label}`;
const A0 = (fx, label, after) => `A|0${after ? 'a' : ''}|${fx}|${label}`;
const notesOf = n => n ? ['SAY: ' + clean(n.say), 'ASK: ' + clean(n.ask), 'ANSWER: ' + clean(n.ans), 'WATCH FOR: ' + clean(n.watch)].join('\n\n') : '';

function content(kicker, title, sec) {
  const s = pres.addSlide({ masterName: 'CONTENT', sectionTitle: sec }); step = 0; num++;
  s.addText(String(num), { shape: OVAL, x: MX, y: 0.56, w: 0.96, h: 0.96, fill: { color: C.accent2 }, color: C.background1, fontSize: 28, bold: true, align: 'center', valign: 'middle', margin: 0, shadow: shadow(), objectName: A0('zoom', 'Slide number') });
  s.addText(kicker.toUpperCase(), { shape: RR, rectRadius: 0.14, x: MX + 1.2, y: 0.4, w: 0.36 + kicker.length * 0.125, h: 0.32, fill: { color: C.accent1 }, color: C.background1, fontSize: 11, bold: true, charSpacing: 2, align: 'center', valign: 'middle', margin: 0, objectName: 'Kicker' });
  s.addText(clean(title), { placeholder: 'title' });
  s.addShape(pres.ShapeType.rect, { x: MX, y: 7.2, w: CW * num / TOTAL, h: 0.07, fill: { color: C.accent2 }, objectName: 'Progress' });
  s.addText(`${num} / ${TOTAL}`, { x: W - MX - 1.2, y: 6.86, w: 1.2, h: 0.26, fontSize: 10.5, bold: true, color: C.accent6, align: 'right', margin: 0, isTextBox: true, objectName: 'Slide count' });
  return s;
}
const lead = (s, t) => t && s.addText(clean(t), { x: MX, y: 1.78, w: CW, h: 0.6, fontSize: 22, color: C.text1, valign: 'top', margin: 0, isTextBox: true, objectName: A0('fade', 'Lead', true) });
function takeaway(s, t, ur) {
  if (!t) return; step++;
  const y = ur ? 5.64 : 5.98, h = ur ? 1.12 : 0.76;
  s.addShape(RR, { x: MX, y, w: CW, h, rectRadius: 0.14, fill: { color: 'FFF3DC' }, line: { color: 'F2A541', width: 1.25 }, shadow: shadow(), objectName: A('zoom', 'Takeaway box') });
  s.addText('!', { shape: OVAL, x: MX + 0.16, y: y + (h - 0.52) / 2, w: 0.52, h: 0.52, fill: { color: C.accent2 }, color: C.background1, fontSize: 20, bold: true, align: 'center', valign: 'middle', margin: 0, objectName: A('zoom', 'Takeaway mark') });
  const runs = [{ text: 'Remember:  ', options: { bold: true, color: 'A8650A' } }, { text: clean(t), options: { color: C.text1, breakLine: !!ur } }];
  if (ur) runs.push({ text: 'Urdu:  ', options: { bold: true, color: C.accent1, fontSize: 17 } }, { text: clean(ur), options: { italic: true, color: C.accent1, fontSize: 17 } });
  s.addText(runs, { x: MX + 0.85, y, w: CW - 1.0, h, fontSize: ur ? 19 : 20, valign: 'middle', margin: 0, paraSpaceAfter: ur ? 4 : 0, isTextBox: true, objectName: A('zoom', 'Takeaway') });
}

const MONOCOLS = /^(Rule|Grammar|String so far|Derivation|Set|FIRST|FOLLOW|Session 7 code|Session 8 table|Written|Pattern|Example|Shorthand|Symbol|String|Strings|Piece|Text|Input|Matches|Read|Possible states|NFA states inside|on a|on b|Helper|Word|Last three letters|Line|File)$/;
const isMono = (h, txt) => MONOCOLS.test(h) && (/→/.test(txt) || !/[a-z]{3,},? [a-z]{3,}/.test(txt));
function table(s, t, y, hMax) {
  const n = t.r.length, gap = 0.1, rh = Math.min(0.8, hMax / (n + 1) - gap), fs = n > 4 ? 18 : 20, cols = t.h.length;
  const first = cols === 2 ? CW * 0.32 : t.h[0].length <= 12 ? 2.9 : 3.5, rest = (CW - first) / (cols - 1);
  const ws = t.w ? t.w.map(f => f * CW) : t.h.map((_, j) => j ? rest : first);
  const xs = ws.map((_, j) => MX + ws.slice(0, j).reduce((a, b) => a + b, 0));
  s.addShape(RR, { x: MX, y, w: CW, h: rh, rectRadius: 0.1, fill: { color: C.accent1 }, shadow: shadow(), objectName: A0('wipe', 'Table header', true) });
  t.h.forEach((h, j) => s.addText(clean(h).toUpperCase(), { x: xs[j], y, w: ws[j], h: rh, fontSize: 14, bold: true, charSpacing: 1.5, color: C.background1, valign: 'middle', margin: 16, isTextBox: true, objectName: A0('fade', 'Header ' + (j + 1)) }));
  t.r.forEach((r, i) => {
    step++; const yy = y + (i + 1) * (rh + gap);
    s.addShape(RR, { x: MX, y: yy, w: CW, h: rh, rectRadius: 0.1, fill: { color: C.background1 }, shadow: shadow(), objectName: A('rise', 'Row ' + (i + 1)) });
    s.addShape(RR, { x: MX + 0.1, y: yy + 0.14, w: 0.09, h: rh - 0.28, rectRadius: 0.04, fill: { color: C.accent2 }, objectName: A('rise', `Row ${i + 1} mark`) });
    r.forEach((c, j) => { const txt = clean(c), yes = /^✓/.test(txt), no = /^✗/.test(txt), mono = isMono(t.h[j], txt) && !yes && !no, big = /^[○◎]$/.test(txt);
      s.addText(txt, { x: xs[j] + (j ? 0 : 0.1), y: yy, w: ws[j] - (j ? 0 : 0.1), h: rh, fontSize: big ? 30 : fs, bold: j === 0 || yes || no || mono, fontFace: mono ? MONO : undefined, color: yes ? C.accent3 : no ? C.accent4 : (mono || big) && j ? C.accent1 : big ? C.accent1 : C.text1, valign: 'middle', margin: 16, isTextBox: true, objectName: A('rise', `Row ${i + 1} cell ${j + 1}`) }); });
  });
}
function code(s, txt, y, hMax) {
  const lines = clean(txt).split('\n'), longest = Math.max(...lines.map(l => l.length));
  const lh = Math.min(0.62, (hMax - 0.95) / lines.length), fs = Math.max(12, Math.min(24, Math.floor((CW - 1.0) * 72 / (longest * 0.61)), Math.floor(lh * 72 * 0.78))), h = lines.length * lh + 0.95;
  s.addShape(RR, { x: MX, y, w: CW, h, rectRadius: 0.12, fill: { color: C.accent5 }, shadow: shadow(), objectName: A0('fade', 'Code window', true) });
  ['D64545', 'F2A541', '2E9E6B'].forEach((c, i) => s.addShape(OVAL, { x: MX + 0.3 + i * 0.26, y: y + 0.2, w: 0.16, h: 0.16, fill: { color: c }, objectName: A0('fade', 'Window dot ' + (i + 1)) }));
  lines.forEach((l, i) => { if (!l.trim()) return; step++;
    s.addText(l, { x: MX + 0.4, y: y + 0.55 + i * lh, w: CW - 0.8, h: lh, fontFace: MONO, fontSize: fs, bold: true, color: /^\s/.test(l) ? C.accent2 : C.background1, valign: 'middle', margin: 0, isTextBox: true, objectName: A('wipe', 'Code line ' + (i + 1)) }); });
}
function points(s, pts, y, numbered, yMax) {
  const gap = Math.min(0.95, ((yMax || 6.0) - y) / pts.length), fs = pts.length > 5 ? 19 : 21, ch = gap - 0.14, d = Math.min(0.54, ch - 0.12);
  pts.forEach((p, i) => {
    step++; const yy = y + i * gap, mark = numbered ? String(i + 1) : clean(p[0]), txt = clean(numbered ? (Array.isArray(p) ? p[0] : p) : p[1]), ur = numbered ? (Array.isArray(p) ? p[1] : null) : p[2];
    const col = mark === '✓' ? C.accent3 : mark === '✗' ? C.accent4 : C.accent1;
    s.addShape(RR, { x: MX, y: yy, w: CW, h: ch, rectRadius: 0.12, fill: { color: C.background1 }, shadow: shadow(), objectName: A('rise', 'Card ' + (i + 1)) });
    s.addText(mark, { shape: OVAL, x: MX + 0.18, y: yy + (ch - d) / 2, w: d, h: d, fill: { color: col }, color: C.background1, fontSize: 18, bold: true, align: 'center', valign: 'middle', margin: 0, objectName: A('rise', 'Mark ' + (i + 1)) });
    s.addText(ur ? [{ text: txt, options: { fontSize: fs - 1, color: C.text1, breakLine: true } }, { text: clean(ur), options: { fontSize: 16, italic: true, color: C.accent1 } }] : txt, { x: MX + 0.95, y: yy, w: CW - 1.1, h: ch, fontSize: fs, color: C.text1, valign: 'middle', margin: 0, paraSpaceAfter: ur ? 2 : 0, isTextBox: true, objectName: A('rise', 'Point ' + (i + 1)) });
  });
}
/* Urdu (Nastaliq) cards: right to left, number circle on the right, one click each */
const URDU = 'Urdu Typesetting';
function urdu(s, items, y) {
  const gap = Math.min(0.92, (5.5 - y) / items.length), ch = gap - 0.13, d = Math.min(0.5, ch - 0.12), cw = 3.7;
  items.forEach(([mark, txt, chip], i) => {
    step++; const yy = y + i * gap;
    s.addShape(RR, { x: MX, y: yy, w: CW, h: ch, rectRadius: 0.12, fill: { color: C.background1 }, shadow: shadow(), objectName: A('rise', 'Urdu card ' + (i + 1)) });
    s.addText(String(mark), { shape: OVAL, x: MX + CW - 0.18 - d, y: yy + (ch - d) / 2, w: d, h: d, fill: { color: C.accent1 }, color: C.background1, fontSize: 18, bold: true, align: 'center', valign: 'middle', margin: 0, objectName: A('rise', 'Urdu mark ' + (i + 1)) });
    s.addText(txt, { x: MX + cw + 0.35, y: yy, w: CW - cw - 1.15, h: ch, fontFace: URDU, fontSize: 28, color: C.text1, align: 'right', valign: 'middle', rtlMode: true, lang: 'ur-PK', margin: 0, isTextBox: true, objectName: A('rise', 'Urdu line ' + (i + 1)) });
    if (chip) s.addText(chip, { shape: RR, rectRadius: 0.1, x: MX + 0.15, y: yy + (ch - 0.5) / 2, w: cw, h: 0.5, fill: { color: 'E8F3F5' }, line: { color: 'C9DCE1', width: 1 }, color: C.accent1, fontFace: MONO, fontSize: 16, bold: true, align: 'center', valign: 'middle', margin: 0, objectName: A('rise', 'Urdu example ' + (i + 1)) });
  });
}
function flow(s, steps, y) {
  const g = 0.5, w = (CW - g * (steps.length - 1)) / steps.length;
  steps.forEach((st, i) => {
    step++; const x = MX + i * (w + g);
    if (i) s.addText('→', { x: x - g, y: y + 0.75, w: g, h: 0.6, fontSize: 28, bold: true, color: C.accent2, align: 'center', valign: 'middle', margin: 0, isTextBox: true, objectName: A('wipe', 'Arrow ' + i) });
    s.addShape(RR, { x, y, w, h: 2.1, rectRadius: 0.16, fill: { color: i === steps.length - 1 ? C.accent3 : C.accent1 }, shadow: shadow(), objectName: A('zoom', 'Step box ' + (i + 1), i > 0) });
    s.addText([{ text: String(i + 1), options: { fontSize: 30, bold: true, color: C.background1, breakLine: true } }, { text: st[0], options: { fontSize: 22, bold: true, color: C.background1, breakLine: true } }, { text: st[1], options: { fontSize: 16, color: C.background1, fontFace: /[|*()]/.test(st[1]) ? MONO : undefined } }],
      { x, y, w, h: 2.1, align: 'center', valign: 'middle', margin: 8, isTextBox: true, objectName: A('zoom', 'Step ' + (i + 1)) });
  });
}
function tester(s, t, y, hMax) {
  const pat = clean(t.pat), pw = Math.min(CW, 1.75 + pat.length * 0.2);
  s.addShape(RR, { x: MX, y, w: pw, h: 0.56, rectRadius: 0.14, fill: { color: C.accent5 }, shadow: shadow(), objectName: A0('wipe', 'Pattern box', true) });
  s.addText([{ text: 'MACHINE   ', options: { color: C.accent2, bold: true, fontSize: 13, charSpacing: 2 } }, { text: pat, options: { fontFace: MONO, bold: true, color: C.background1, fontSize: 21 } }], { x: MX + 0.25, y, w: pw - 0.3, h: 0.56, valign: 'middle', margin: 0, isTextBox: true, objectName: A0('fade', 'Pattern') });
  const n = t.cases.length, rh = Math.min(0.72, (hMax - 0.7) / n - 0.1), cw = 0.46, mx = Math.max(...t.cases.map(c => String(c[0]).length)), vx = MX + 0.25 + mx * (cw + 0.05) + 0.35;
  t.cases.forEach((c, i) => {
    step++; const yy = y + 0.72 + i * (rh + 0.1), txt = String(c[0]), f = c[1] ? txt.length : (c[3] == null ? txt.length : c[3]);
    s.addShape(RR, { x: MX, y: yy, w: CW, h: rh, rectRadius: 0.12, fill: { color: C.background1 }, shadow: shadow(), objectName: A('rise', 'Case ' + (i + 1)) });
    [...txt].forEach((ch, k) => s.addText(ch, { shape: RR, rectRadius: 0.06, x: MX + 0.25 + k * (cw + 0.05), y: yy + (rh - 0.5) / 2, w: cw, h: 0.5, fill: { color: k < f ? C.accent3 : k === f ? C.accent4 : C.background2 }, color: k <= f ? C.background1 : C.accent6, fontFace: MONO, fontSize: 22, bold: true, align: 'center', valign: 'middle', margin: 0, objectName: A('fadeq', `Case ${i + 1} letter ${k + 1}`, true) }));
    s.addText(c[1] ? '✓ Yes' : '✗ No', { shape: RR, rectRadius: 0.22, x: vx, y: yy + (rh - 0.46) / 2, w: 1.25, h: 0.46, fill: { color: c[1] ? C.accent3 : C.accent4 }, color: C.background1, fontSize: 18, bold: true, align: 'center', valign: 'middle', margin: 0, objectName: A('zoom', `Case ${i + 1} verdict`, true) });
    s.addText(clean(c[2]), { x: vx + 1.5, y: yy, w: MX + CW - vx - 1.7, h: rh, fontSize: 20, color: C.text1, valign: 'middle', margin: 0, isTextBox: true, objectName: A('fade', `Case ${i + 1} why`) });
  });
}

/* the language the machine accepts, in a dark pill at the top right */

/* clickable 3D lab: a big button card and "try this" cards */
const LAB_URL = 'https://compiler-construction-phi.vercel.app/automata-lab.html';
function labSlide(s, L) {
  const link = { url: LAB_URL, tooltip: 'Open the 3D Automata Lab in your browser' };
  s.addText([
    { text: '🧊  Open the 3D Automata Lab  →', options: { fontSize: 28, bold: true, hyperlink: link, breakLine: true } },
    { text: LAB_URL.replace('https://', ''), options: { fontSize: 15, color: C.accent6, hyperlink: link } }
  ], { shape: RR, rectRadius: 0.22, x: MX, y: 1.95, w: CW, h: 1.35, fill: { color: C.background2 }, line: { color: C.accent1, width: 2 }, align: 'center', valign: 'middle', margin: 10, objectName: A0('zoom', 'Lab button', true) });
  const n = L.tries.length, gap = 0.3, w = (CW - gap * (n - 1)) / n;
  L.tries.forEach(([head, machine, word, see], k) => {
    const x = MX + k * (w + gap), y = 3.55, tag = `A|${k + 1}|rise|Try ${k + 1}`;
    s.addShape(RR, { rectRadius: 0.16, x, y, w, h: 1.85, fill: { color: 'FFFFFF' }, line: { color: C.accent1, width: 1, transparency: 50 }, objectName: tag + ' card' });
    s.addText(head, { x: x + 0.2, y: y + 0.12, w: w - 0.4, h: 0.4, fontSize: 18, bold: true, color: C.accent2, margin: 0, isTextBox: true, objectName: `A|${k + 1}a|fade|Try ${k + 1} head` });
    s.addText([
      { text: 'Machine: ', options: { bold: true, color: C.accent6 } }, { text: machine, options: { breakLine: true } },
      { text: 'Word: ', options: { bold: true, color: C.accent6 } }, { text: word, options: { fontFace: MONO, bold: true, breakLine: true } },
      { text: see, options: { italic: true, color: C.accent1 } }
    ], { x: x + 0.2, y: y + 0.55, w: w - 0.4, h: 1.22, fontSize: 15, color: C.text1, valign: 'top', margin: 0, paraSpaceAfter: 3, isTextBox: true, objectName: `A|${k + 1}a|fade|Try ${k + 1} text` });
  });
  step = n;
}
/* small "try it in 3D" link in the footer */
function labChip(s) {
  s.addText('🧊 Try it in the 3D Lab →', { shape: RR, rectRadius: 0.14, x: W - MX - 1.35 - 2.6, y: 6.8, w: 2.5, h: 0.34, fill: { color: C.background2 }, line: { color: C.accent1, width: 0.75 }, fontSize: 11.5, bold: true, align: 'center', valign: 'middle', margin: 0,
    hyperlink: { url: LAB_URL, tooltip: 'Open the 3D Automata Lab' }, objectName: 'Lab link' });
}
function langBox(s, L) {
  const w = Math.max(3.4, 1.85 + (L.length + 4) * 0.185), x = W - MX - w;
  s.addShape(RR, { x, y: 1.74, w, h: 0.6, rectRadius: 0.14, fill: { color: C.accent5 }, shadow: shadow(), objectName: A0('zoom', 'Language box', true) });
  s.addText([{ text: 'LANGUAGE   ', options: { color: C.accent2, bold: true, fontSize: 13, charSpacing: 2 } }, { text: 'L = ' + L, options: { fontFace: MONO, bold: true, color: C.background1, fontSize: 21 } }],
    { x: x + 0.25, y: 1.74, w: w - 0.3, h: 0.6, valign: 'middle', margin: 0, isTextBox: true, objectName: A0('zoom', 'Language') });
}

/* ---------- state diagrams ---------- */
/* one arrow (straight, quadratic or cubic) as a custom shape with an arrow head at the end */
function arrow(s, p0, p1, c1, c2, name, dash) {
  const xs = [p0.x, p1.x].concat(c1 ? [c1.x] : [], c2 ? [c2.x] : []), ys = [p0.y, p1.y].concat(c1 ? [c1.y] : [], c2 ? [c2.y] : []);
  let bx = Math.min(...xs), by = Math.min(...ys), w = Math.max(...xs) - bx, h = Math.max(...ys) - by;
  if (w < 0.06) { bx -= (0.06 - w) / 2; w = 0.06; }
  if (h < 0.06) { by -= (0.06 - h) / 2; h = 0.06; }
  const R = p => ({ x: p.x - bx, y: p.y - by });
  const pts = [Object.assign(R(p0), { moveTo: true })];
  if (c2) pts.push(Object.assign(R(p1), { curve: { type: 'cubic', x1: R(c1).x, y1: R(c1).y, x2: R(c2).x, y2: R(c2).y } }));
  else if (c1) pts.push(Object.assign(R(p1), { curve: { type: 'quadratic', x1: R(c1).x, y1: R(c1).y } }));
  else pts.push(R(p1));
  s.addShape(pres.ShapeType.custGeom, { x: bx, y: by, w, h, points: pts, line: { color: dash ? '9AA9B0' : INK, width: 2, endArrowType: 'triangle', dashType: dash ? 'dash' : 'solid' }, objectName: name });
}
const unit = (x, y) => { const l = Math.hypot(x, y) || 1; return { x: x / l, y: y / l }; };
/* d: {r, fs, lfs, start, states:[[id,x,y,acc,group,kind]], edges:[[from,to,label,bend,group]]}
   o: {ox, oy} offset, {flat: step} puts everything on one step, {still: true} puts everything on step 0 */
function diagram(s, d, o = {}) {
  const ox = o.ox || 0, oy = o.oy || 0, r = d.r, fs = d.fs || (r >= 0.4 ? 22 : 15), lfs = d.lfs || (r >= 0.4 ? 20 : 15);
  const base = step; let maxg = 0;
  const nm = (g, fx, label, after) => {
    if (o.flat != null) return `A|${o.flat}|${fx}|${label}`;
    if (o.still || !g) return A0(fx, label, after && !o.still);
    maxg = Math.max(maxg, g); return `A|${base + g}|${fx}|${label}`;
  };
  const P = {};
  d.states.forEach(st => { P[st[0]] = { x: ox + st[1], y: oy + st[2], acc: st[3], g: st[4] || 0, dead: st[5] === 'dead' }; });
  const S0 = P[d.start], al = Math.max(0.45, Math.min(0.75, r * 1.6));
  arrow(s, { x: S0.x - r - al, y: S0.y }, { x: S0.x - r - 0.02, y: S0.y }, null, null, nm(S0.g, 'wipe', 'Start arrow'));
  if (!o.noStartLabel) s.addText('start', { x: S0.x - r - al - 0.15, y: S0.y - 0.4, w: al + 0.1, h: 0.3, fontSize: Math.max(11, lfs - 6), color: C.accent6, bold: true, align: 'center', margin: 0, isTextBox: true, objectName: nm(S0.g, 'fade', 'Start label') });
  d.states.forEach(st => {
    const q = P[st[0]], lc = q.dead ? '9AA9B0' : INK;
    s.addText(st[0], { shape: OVAL, x: q.x - r, y: q.y - r, w: 2 * r, h: 2 * r, fill: { color: q.dead ? 'EEF1F3' : 'FFFFFF' }, line: { color: lc, width: 2.25, dashType: q.dead ? 'dash' : 'solid' }, color: q.dead ? '7A8A91' : '0E2433', fontSize: fs, bold: true, align: 'center', valign: 'middle', margin: 0, shadow: shadow(), objectName: nm(q.g, 'zoom', 'State ' + st[0], true) });
    if (q.acc) s.addShape(OVAL, { x: q.x - r + 0.07, y: q.y - r + 0.07, w: 2 * r - 0.14, h: 2 * r - 0.14, line: { color: lc, width: 1.5 }, objectName: nm(q.g, 'zoom', `State ${st[0]} inner`) });
    if (d.notes && d.notes[st[0]]) s.addText(d.notes[st[0]], { x: d.noteSide === 'right' && /^[234]/.test(st[0]) ? q.x + r + 0.3 : q.x - 1.2, y: d.noteSide === 'right' && /^[234]/.test(st[0]) ? q.y - 0.18 : q.y + r + 0.08, w: 2.4, h: 0.36, fontSize: 15, italic: true, color: C.accent6, align: d.noteSide === 'right' && /^[234]/.test(st[0]) ? 'left' : 'center', valign: 'top', margin: 0, isTextBox: true, objectName: nm(q.g, 'fade', `State ${st[0]} note`, true) });
  });
  d.edges.forEach((e, i) => {
    const a = P[e[0]], b = P[e[1]], g = e[4] || 0, bend = e[3], lab = e[2], dash = b.dead;
    const lw = Math.max(0.5, lab.length * 0.62 * lfs / 72 + 0.3), lname = `Edge ${i + 1} label`;
    let L;
    if (bend === 'up' || bend === 'down') {
      const sg = bend === 'up' ? -1 : 1, sx = r * 0.5, sy = r * 0.866, cy = r + Math.max(0.55, r * 2);
      arrow(s, { x: a.x - sx, y: a.y + sg * sy }, { x: a.x + sx, y: a.y + sg * sy }, { x: a.x - r * 1.3, y: a.y + sg * cy }, { x: a.x + r * 1.3, y: a.y + sg * cy }, nm(g, 'fade', `Edge ${i + 1}`), dash);
      const peak = 0.75 * cy + 0.25 * sy;
      L = { x: a.x, y: a.y + sg * (peak + 0.2) };
    } else {
      const dir = unit(b.x - a.x, b.y - a.y);
      let perp = { x: dir.y, y: -dir.x }; if (perp.y > 0) perp = { x: -perp.x, y: -perp.y };
      if (!bend) {
        arrow(s, { x: a.x + dir.x * r, y: a.y + dir.y * r }, { x: b.x - dir.x * (r + 0.02), y: b.y - dir.y * (r + 0.02) }, null, null, nm(g, 'wipe', `Edge ${i + 1}`), dash);
        const off = Math.abs(dir.y) > 0.95 ? 0.08 + lw / 2 : 0.24 + Math.abs(dir.x * dir.y) * lw;
        const side = e[5] === 'below' ? -1 : 1;
        L = { x: (a.x + b.x) / 2 + perp.x * off * side, y: (a.y + b.y) / 2 + perp.y * off * side };
      } else {
        const sgn = Math.sign(bend), t = 0.6, c = Math.cos(t), sn = Math.sin(t);
        const d0 = unit(dir.x * c + perp.x * sgn * sn, dir.y * c + perp.y * sgn * sn), d1 = unit(-dir.x * c + perp.x * sgn * sn, -dir.y * c + perp.y * sgn * sn);
        const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
        arrow(s, { x: a.x + d0.x * r, y: a.y + d0.y * r }, { x: b.x + d1.x * (r + 0.02), y: b.y + d1.y * (r + 0.02) }, { x: mid.x + perp.x * 2 * bend, y: mid.y + perp.y * 2 * bend }, null, nm(g, 'fade', `Edge ${i + 1}`), dash);
        L = { x: mid.x + perp.x * (bend + sgn * 0.3), y: mid.y + perp.y * (bend + sgn * 0.3) };
      }
    }
    s.addText(lab, { x: L.x - lw / 2, y: L.y - 0.16, w: lw, h: 0.32, fontFace: MONO, fontSize: lfs, bold: true, color: dash ? '7A8A91' : 'A8650A', align: 'center', valign: 'middle', margin: 0, isTextBox: true, objectName: nm(g, 'fade', lname) });
  });
  if (o.flat == null && !o.still) step = base + maxg;
  return P;
}
/* the machine reads the input: one click per character, the orange ring moves to the next state */
function run(s, R) {
  const n = R.input.length, bw = 0.62, tx = MX + 1.25;
  s.addText('INPUT', { x: MX, y: 2.0, w: 1.2, h: 0.54, fontSize: 13, bold: true, charSpacing: 2, color: C.accent6, valign: 'middle', margin: 0, isTextBox: true, objectName: A0('fade', 'Input label', true) });
  [...R.input].forEach((ch, k) => s.addText(ch, { shape: RR, rectRadius: 0.06, x: tx + k * (bw + 0.08), y: 2.0, w: bw, h: 0.54, fill: { color: C.background1 }, line: { color: 'C9DCE1', width: 1 }, color: C.text1, fontFace: MONO, fontSize: 24, bold: true, align: 'center', valign: 'middle', margin: 0, shadow: shadow(), objectName: A0('fade', 'Letter ' + (k + 1)) }));
  const P = diagram(s, R.dia, { still: true }), r = R.dia.r;
  const ring = (id, nm) => { const q = P[id]; s.addShape(OVAL, { x: q.x - r - 0.11, y: q.y - r - 0.11, w: 2 * r + 0.22, h: 2 * r + 0.22, line: { color: AMBER, width: 5 }, objectName: nm }); };
  const ids = p => Array.isArray(p) ? p : [p], bx = tx + n * (bw + 0.08) + 0.35;
  const basket = (k, nm) => s.addText('Basket = { ' + ids(R.path[k]).join(', ') + ' }', { shape: RR, rectRadius: 0.1, x: bx, y: 2.0, w: 3.0, h: 0.54, fill: { color: C.accent1 }, color: C.background1, fontFace: MONO, fontSize: 19, bold: true, align: 'center', valign: 'middle', margin: 0, objectName: nm });
  ids(R.path[0]).forEach((id, j) => ring(id, `A|0a|zoom|Ring 0 ${id}|1`));
  if (R.basket) basket(0, 'A|0a|zoom|Basket 0|1');
  for (let k = 1; k <= n; k++) {
    s.addText(R.input[k - 1], { shape: RR, rectRadius: 0.06, x: tx + (k - 1) * (bw + 0.08), y: 2.0, w: bw, h: 0.54, fill: { color: AMBER }, color: C.background1, fontFace: MONO, fontSize: 24, bold: true, align: 'center', valign: 'middle', margin: 0, objectName: `A|${k}|zoom|Read ${k}` });
    ids(R.path[k]).forEach(id => ring(id, `A|${k}|zoom|Ring ${k} ${id}` + (k < n ? `|${k + 1}` : '')));
    if (R.basket) basket(k, `A|${k}|zoom|Basket ${k}` + (k < n ? `|${k + 1}` : ''));
  }
  const vx = R.basket ? bx + 3.2 : bx;
  s.addText(R.text || (R.ok ? '✓ Yes: stopped in a double circle' : '✗ No: ' + (R.why || 'not a double circle')), { shape: RR, rectRadius: 0.22, x: vx, y: 2.04, w: R.ok ? 4.3 : 3.2, h: 0.46, fill: { color: R.ok ? C.accent3 : C.accent4 }, color: C.background1, fontSize: 18, bold: true, align: 'center', valign: 'middle', margin: 0, objectName: `A|${n}a|zoom|Verdict` });
  step = n;
}
/* captions that change on each click: caps[k] shows on step k and hides on step k+1 */
function captions(s, caps, y, x0, w0) {
  const x = x0 || MX, w = w0 || CW;
  caps.forEach((t, k) => {
    if (!t) return; const last = k === caps.length - 1;
    s.addText(clean(t), { shape: RR, rectRadius: 0.1, x, y, w, h: 0.56, fill: { color: last ? 'E3F4EA' : 'E8F3F5' }, line: { color: last ? C.accent3 : C.accent1, width: 1.25 }, color: C.text1, fontSize: 18, bold: true, align: 'left', valign: 'middle', margin: 10, objectName: `A|${k}${k ? '' : 'a'}|fade|Caption ${k}` + (last ? '' : `|${k + 1}`) });
  });
}
/* one road through an NFA: one click per move, the letter lights up only when it is really read */
function walk(s, Wk) {
  const n = Wk.input.length, bw = 0.62, tx = MX + 1.25;
  if (n) s.addText('INPUT', { x: MX, y: 2.0, w: 1.2, h: 0.54, fontSize: 13, bold: true, charSpacing: 2, color: C.accent6, valign: 'middle', margin: 0, isTextBox: true, objectName: A0('fade', 'Input label', true) });
  [...Wk.input].forEach((ch, k) => s.addText(ch, { shape: RR, rectRadius: 0.06, x: tx + k * (bw + 0.08), y: 2.0, w: bw, h: 0.54, fill: { color: C.background1 }, line: { color: 'C9DCE1', width: 1 }, color: C.text1, fontFace: MONO, fontSize: 24, bold: true, align: 'center', valign: 'middle', margin: 0, shadow: shadow(), objectName: A0('fade', 'Letter ' + (k + 1)) }));
  const P = diagram(s, Wk.dia, { still: true }), r = Wk.dia.r, L = Wk.steps.length;
  let readSoFar = 0;
  Wk.steps.forEach(([ids, read], k) => {
    const tag = k ? `A|${k}|zoom|` : 'A|0a|zoom|';
    (Array.isArray(ids) ? ids : [ids]).forEach(id => { const q = P[id];
      s.addShape(OVAL, { x: q.x - r - 0.1, y: q.y - r - 0.1, w: 2 * r + 0.2, h: 2 * r + 0.2, line: { color: AMBER, width: 5 }, objectName: tag + `Ring ${k} ${id}` + (k < L - 1 ? `|${k + 1}` : '') }); });
    for (let j = readSoFar; j < read; j++) s.addText(Wk.input[j], { shape: RR, rectRadius: 0.06, x: tx + j * (bw + 0.08), y: 2.0, w: bw, h: 0.54, fill: { color: AMBER }, color: C.background1, fontFace: MONO, fontSize: 24, bold: true, align: 'center', valign: 'middle', margin: 0, objectName: `A|${k}|zoom|Read ${j + 1}` });
    readSoFar = Math.max(readSoFar, read);
  });
  const bx = tx + n * (bw + 0.08) + 0.3;
  if (n) captions(s, Wk.steps.map(x => x[2]), 1.99, bx, MX + CW - bx);
  else captions(s, Wk.steps.map(x => x[2]), Wk.capY, Wk.capX, Wk.capW);
  if (Wk.grid) growTable(s, Wk.grid);
  step = L - 1;
}
/* a table whose cells appear click by click (used next to a walk) */
function growTable(s, G) {
  const rh = 0.62, hh = 0.5; let x = G.x;
  G.head.forEach((t, c) => { s.addText(t, { x, y: G.y, w: G.cols[c], h: hh, fill: { color: C.accent1 }, color: C.background1, fontSize: 13, bold: true, charSpacing: 1, align: 'center', valign: 'middle', margin: 0, objectName: A0('fade', 'Grid head ' + c, true) }); x += G.cols[c]; });
  const tw = G.cols.reduce((p, q) => p + q, 0);
  G.rows.forEach((row, r) => {
    const y = G.y + hh + r * rh;
    s.addShape(pres.ShapeType.rect, { x: G.x, y, w: tw, h: rh, fill: { color: r % 2 ? C.background2 : 'FFFFFF' }, line: { color: 'D5E4E8', width: 0.75 }, objectName: A0('fade', 'Grid row ' + r, true) });
    let cx = G.x;
    row.forEach(([t, st], c) => {
      const yes = /◎/.test(t);
      s.addText(t, { x: cx, y, w: G.cols[c], h: rh, fontFace: c === 1 ? MONO : undefined, fontSize: c === 1 ? 17 : 18, bold: true, color: c >= 2 ? C.accent2 : yes ? C.accent3 : C.text1, align: 'center', valign: 'middle', margin: 0, objectName: `A|${st}a|zoom|Cell ${r}-${c}` });
      cx += G.cols[c];
    });
  });
  if (G.note) s.addText(G.note, { x: G.x, y: G.y + hh + G.rows.length * rh + 0.12, w: tw, h: 0.62, fontSize: 14, italic: true, color: C.accent1, valign: 'top', margin: 0, isTextBox: true, objectName: A0('fade', 'Grid note', true) });
}
/* code next to its meaning: dark code line on the left, English + Roman Urdu on the right, one click per row */
function codeLines(s, L, y) {
  const n = L.length, gap = 0.1, rh = Math.min(0.8, (5.5 - y) / n - gap), cw = 5.75, ex = MX + cw + 0.18, ew = CW - cw - 0.18;
  const longest = Math.max(...L.map(r => clean(r[0]).length)), fs = Math.max(12, Math.min(19, Math.floor((cw - 0.35) * 72 / (longest * 0.61))));
  L.forEach(([cd, en, ur], i) => {
    step++; const yy = y + i * (rh + gap), t = clean(cd);
    s.addText(t, { shape: RR, rectRadius: 0.1, x: MX, y: yy, w: cw, h: rh, fill: { color: C.accent5 }, color: /^\s/.test(t) ? C.accent2 : C.background1, fontFace: MONO, fontSize: fs, bold: true, valign: 'middle', margin: 10, shadow: shadow(), objectName: A('wipe', 'Code line ' + (i + 1)) });
    s.addShape(RR, { x: ex, y: yy, w: ew, h: rh, rectRadius: 0.1, fill: { color: C.background1 }, shadow: shadow(), objectName: A('rise', 'Meaning card ' + (i + 1), true) });
    s.addShape(RR, { x: ex + 0.1, y: yy + 0.12, w: 0.08, h: rh - 0.24, rectRadius: 0.04, fill: { color: C.accent2 }, objectName: A('rise', 'Meaning mark ' + (i + 1), true) });
    s.addText([{ text: clean(en), options: { fontSize: rh < 0.6 ? 16 : 17, bold: true, color: C.text1, breakLine: true } }, { text: clean(ur), options: { fontSize: rh < 0.6 ? 13.5 : 14.5, italic: true, color: C.accent1 } }],
      { x: ex + 0.3, y: yy, w: ew - 0.4, h: rh, valign: 'middle', margin: 0, paraSpaceAfter: 1, isTextBox: true, objectName: A('rise', 'Meaning ' + (i + 1), true) });
  });
}
/* two fingers on a buffer: boxes with index numbers, the start finger above, the reading finger below,
   the lexeme (boxes between them) in amber; one click per step, each step's pieces leave on the next click */
function pointers(s, P) {
  const buf = [...P.buf], n = buf.length, L = P.steps.length, cw = Math.min(0.78, (CW - 0.5) / (n + 1) - 0.08), g = 0.08;
  const tw = (n + 1) * (cw + g) - g, x0 = MX + (CW - tw) / 2, cy = 2.55, ONE = process.env.PTRSTEP == null ? null : +process.env.PTRSTEP, X = i => x0 + i * (cw + g), show = c => c === ' ' ? '␣' : c;
  buf.forEach((ch, i) => {
    s.addText(show(ch), { shape: RR, rectRadius: 0.06, x: X(i), y: cy, w: cw, h: 0.68, fill: { color: C.background1 }, line: { color: 'C9DCE1', width: 1 }, color: ch === ' ' ? C.accent6 : C.text1, fontFace: MONO, fontSize: 26, bold: true, align: 'center', valign: 'middle', margin: 0, shadow: shadow(), objectName: A0('fade', 'Box ' + i, true) });
    s.addText(String(i), { x: X(i), y: cy + 0.72, w: cw, h: 0.28, fontSize: 13, bold: true, color: C.accent6, align: 'center', valign: 'middle', margin: 0, isTextBox: true, objectName: A0('fade', 'Index ' + i) });
  });
  s.addText('box →', { x: x0 - 0.85, y: cy + 0.72, w: 0.8, h: 0.28, fontSize: 12, italic: true, color: C.accent6, align: 'right', valign: 'middle', margin: 0, isTextBox: true, objectName: A0('fade', 'Index label') });
  P.steps.forEach(([b, f, , look], k) => {
    if (ONE != null && k !== ONE) return;
    const tag = nm => `A|${k}${k ? '' : 'a'}|fade|${nm} ${k}` + (k === L - 1 ? '' : `|${k + 1}`);
    for (let i = b; i < f; i++) s.addText(show(buf[i]), { shape: RR, rectRadius: 0.06, x: X(i), y: cy, w: cw, h: 0.68, fill: { color: AMBER }, color: C.background1, fontFace: MONO, fontSize: 26, bold: true, align: 'center', valign: 'middle', margin: 0, objectName: tag('Lexeme box ' + i) });
    if (look != null) s.addShape(RR, { x: X(look) - 0.07, y: cy - 0.07, w: cw + 0.14, h: 0.82, rectRadius: 0.08, fill: { type: 'none' }, line: { color: C.accent3, width: 4, dashType: 'dash' }, objectName: tag('Peek ring') });
    const bx = Math.max(MX, Math.min(MX + CW - 2.9, X(b) + cw / 2 - 1.45)), fx = Math.max(MX, Math.min(MX + CW - 2.9, X(f) + cw / 2 - 1.45));
    s.addText(`▼ start finger  (lexemeBegin = ${b})`, { x: bx, y: cy - 0.52, w: 2.9, h: 0.42, fontSize: 15, bold: true, color: C.accent1, align: 'center', valign: 'middle', margin: 0, isTextBox: true, objectName: tag('Start finger') });
    s.addText(`▲ reading finger  (forward = ${f})`, { x: fx, y: cy + 1.02, w: 2.9, h: 0.42, fontSize: 15, bold: true, color: 'A8650A', align: 'center', valign: 'middle', margin: 0, isTextBox: true, objectName: tag('Reading finger') });
    const lx = buf.slice(b, f).join('');
    s.addText([{ text: 'Lexeme so far:  ', options: { bold: true, color: C.accent6 } }, { text: lx ? `"${lx}"` : '(empty)', options: { fontFace: MONO, bold: true, color: lx ? 'A8650A' : C.accent6 } }], { x: MX, y: cy + 1.62, w: CW, h: 0.5, fontSize: 24, align: 'center', valign: 'middle', margin: 0, isTextBox: true, objectName: tag('Lexeme text') });
  });
  captions(s, ONE != null ? P.steps.map((x, k) => k === ONE ? x[2] : '') : P.steps.map(x => x[2]), 4.92);
  step = L - 1;
}
/* a table lookup, click by click: input boxes on top, the table below; each step rings the row (state),
   the column (class), lights the character being looked at and fills the cell that gives the next state */
function lookup(s, T) {
  const ONE = process.env.PTRSTEP == null ? null : +process.env.PTRSTEP;
  const L = T.steps.length, inp = [...T.input], bw = 0.62, ix = MX + 1.25, iy = 1.95;
  s.addText('INPUT', { x: MX, y: iy, w: 1.2, h: 0.54, fontSize: 13, bold: true, charSpacing: 2, color: C.accent6, valign: 'middle', margin: 0, isTextBox: true, objectName: A0('fade', 'Input label', true) });
  inp.forEach((ch, k) => s.addText(ch, { shape: RR, rectRadius: 0.06, x: ix + k * (bw + 0.08), y: iy, w: bw, h: 0.54, fill: { color: C.background1 }, line: { color: 'C9DCE1', width: 1 }, color: C.text1, fontFace: MONO, fontSize: 24, bold: true, align: 'center', valign: 'middle', margin: 0, shadow: shadow(), objectName: A0('fade', 'Input ' + k) }));
  const tx = MX, ty = 2.72, c0 = 2.1, cw = 1.35, rh = 0.5, cols = T.cols.length;
  const CX = j => tx + c0 + j * cw, RY = i => ty + rh * (i + 1);
  s.addShape(RR, { x: tx, y: ty, w: c0 + cols * cw, h: rh, rectRadius: 0.08, fill: { color: C.accent1 }, objectName: A0('fade', 'Table head', true) });
  s.addText('ROW = STATE', { x: tx, y: ty, w: c0, h: rh, fontSize: 12, bold: true, charSpacing: 1, color: C.background1, align: 'center', valign: 'middle', margin: 0, isTextBox: true, objectName: A0('fade', 'Head 0') });
  T.cols.forEach((h, j) => s.addText(h, { x: CX(j), y: ty, w: cw, h: rh, fontSize: 15, bold: true, color: C.background1, align: 'center', valign: 'middle', margin: 0, isTextBox: true, objectName: A0('fade', 'Head ' + (j + 1)) }));
  T.rows.forEach((r, i) => {
    s.addShape(pres.ShapeType.rect, { x: tx, y: RY(i), w: c0 + cols * cw, h: rh, fill: { color: i % 2 ? 'F3F8F9' : 'FFFFFF' }, line: { color: 'D5E4E8', width: 0.75 }, objectName: A0('fade', 'Row ' + i) });
    s.addText(r[0], { x: tx, y: RY(i), w: c0, h: rh, fontSize: 16, bold: true, color: C.text1, align: 'center', valign: 'middle', margin: 0, isTextBox: true, objectName: A0('fade', `Row ${i} name`) });
    r.slice(1).forEach((c, j) => s.addText(c, { x: CX(j), y: RY(i), w: cw, h: rh, fontFace: MONO, fontSize: 17, bold: true, color: c === 'se' ? C.accent4 : C.accent1, align: 'center', valign: 'middle', margin: 0, isTextBox: true, objectName: A0('fade', `Cell ${i}-${j}`) }));
  });
  const px = tx + c0 + cols * cw + 0.35, pw = MX + CW - px;
  T.steps.forEach(([ri, ci, col], k) => {
    if (ONE != null && k !== ONE) return;
    const tag = nm => `A|${k}${k ? '' : 'a'}|fade|${nm} ${k}` + (k === L - 1 ? '' : `|${k + 1}`);
    s.addText(inp[ci], { shape: RR, rectRadius: 0.06, x: ix + ci * (bw + 0.08), y: iy, w: bw, h: 0.54, fill: { color: AMBER }, color: C.background1, fontFace: MONO, fontSize: 24, bold: true, align: 'center', valign: 'middle', margin: 0, objectName: tag('Char') });
    for (let q = 0; q < ci; q++) s.addText(inp[q], { shape: RR, rectRadius: 0.06, x: ix + q * (bw + 0.08), y: iy, w: bw, h: 0.54, fill: { color: 'D9E6EA' }, color: C.accent6, fontFace: MONO, fontSize: 24, bold: true, align: 'center', valign: 'middle', margin: 0, objectName: tag('Done ' + q) });
    s.addShape(RR, { x: tx - 0.05, y: RY(ri) - 0.04, w: c0 + cols * cw + 0.1, h: rh + 0.08, rectRadius: 0.06, fill: { type: 'none' }, line: { color: C.accent1, width: 3.5 }, objectName: tag('Row ring') });
    const cls = T.cls[inp[ci]] , st = T.rows[ri][0].split(' ')[0];
    let lines = [{ text: 'I am in:  ', options: { bold: true, color: C.accent6 } }, { text: st, options: { bold: true, fontFace: MONO, color: C.accent1, breakLine: true } },
                 { text: 'I look at:  ', options: { bold: true, color: C.accent6 } }, { text: inp[ci] === ' ' ? '␣' : inp[ci], options: { bold: true, fontFace: MONO, color: 'A8650A', breakLine: true } }];
    if (col != null) {
      const cell = T.rows[ri][col + 1];
      s.addShape(RR, { x: CX(col) - 0.03, y: ty - 0.05, w: cw + 0.06, h: rh * (T.rows.length + 1) + 0.1, rectRadius: 0.06, fill: { type: 'none' }, line: { color: AMBER, width: 3.5, dashType: 'dash' }, objectName: tag('Col ring') });
      s.addText(cell, { shape: RR, rectRadius: 0.06, x: CX(col) + 0.08, y: RY(ri) + 0.05, w: cw - 0.16, h: rh - 0.1, fill: { color: cell === 'se' ? C.accent4 : C.accent3 }, color: C.background1, fontFace: MONO, fontSize: 17, bold: true, align: 'center', valign: 'middle', margin: 0, objectName: tag('Cell hit') });
      lines = lines.concat([{ text: 'Its class:  ', options: { bold: true, color: C.accent6 } }, { text: cls, options: { bold: true, color: 'A8650A', breakLine: true } },
                            { text: 'Cell says:  ', options: { bold: true, color: C.accent6 } }, { text: cell === 'se' ? 'se → STOP' : cell, options: { bold: true, fontFace: MONO, color: cell === 'se' ? C.accent4 : C.accent3 } }]);
    }
    s.addText(lines, { shape: RR, rectRadius: 0.1, x: px, y: ty, w: pw, h: rh * (T.rows.length + 1), fill: { color: C.background1 }, line: { color: 'C9DCE1', width: 1 }, fontSize: 19, valign: 'middle', margin: 12, paraSpaceAfter: 4, objectName: tag('Panel') });
  });
  captions(s, ONE != null ? T.steps.map((x, k) => k === ONE ? x[3] : '') : T.steps.map(x => x[3]), 4.95);
  step = L - 1;
}
/* diagram on the left, table on the right: the table starts with "?" and each click rings an arrow (or a state)
   in the diagram and fills the matching cell; rings leave on the next click, filled cells stay */
function match(s, M) {
  const ONE = process.env.PTRSTEP == null ? null : +process.env.PTRSTEP;
  diagram(s, M.dia, { still: true });
  const tx = M.tx || 6.85, ty = M.ty || 2.15, c0 = 1.75, cw = 1.35, rh = M.rh || 0.62, cols = M.cols.length, L = M.steps.length;
  const CX = j => tx + c0 + j * cw, RY = i => ty + rh * (i + 1), TW = c0 + cols * cw;
  if (!M.noTitles) s.addText('THE TABLE', { x: tx, y: ty - 0.42, w: TW, h: 0.34, fontSize: 13, bold: true, charSpacing: 2, color: C.accent6, align: 'center', margin: 0, isTextBox: true, objectName: A0('fade', 'Table title', true) });
  if (!M.noTitles) s.addText('THE DIAGRAM', { x: MX, y: ty - 0.42, w: tx - MX - 0.3, h: 0.34, fontSize: 13, bold: true, charSpacing: 2, color: C.accent6, align: 'center', margin: 0, isTextBox: true, objectName: A0('fade', 'Diagram title') });
  s.addShape(RR, { x: tx, y: ty, w: TW, h: rh, rectRadius: 0.08, fill: { color: C.accent1 }, objectName: A0('fade', 'Table head') });
  s.addText('ROW = STATE', { x: tx, y: ty, w: c0, h: rh, fontSize: 12, bold: true, color: C.background1, align: 'center', valign: 'middle', margin: 0, isTextBox: true, objectName: A0('fade', 'Head 0') });
  M.cols.forEach((h, j) => s.addText(h, { x: CX(j), y: ty, w: cw, h: rh, fontSize: 16, bold: true, color: C.background1, align: 'center', valign: 'middle', margin: 0, isTextBox: true, objectName: A0('fade', 'Head ' + (j + 1)) }));
  M.rows.forEach((r, i) => {
    s.addShape(pres.ShapeType.rect, { x: tx, y: RY(i), w: TW, h: rh, fill: { color: i % 2 ? 'F3F8F9' : 'FFFFFF' }, line: { color: 'D5E4E8', width: 0.75 }, objectName: A0('fade', 'Row ' + i) });
    s.addText(r, { x: tx, y: RY(i), w: c0, h: rh, fontSize: rh < 0.6 ? 15 : 17, bold: true, color: C.text1, align: 'center', valign: 'middle', margin: 0, isTextBox: true, objectName: A0('fade', `Row ${i} name`) });
    M.cols.forEach((c, j) => s.addText('?', { x: CX(j), y: RY(i), w: cw, h: rh, fontSize: 20, bold: true, color: 'B5C4CA', align: 'center', valign: 'middle', margin: 0, isTextBox: true, objectName: A0('fade', `Cell ${i}-${j}`) }));
  });
  M.steps.forEach((st, k) => {
    if (ONE != null && k > ONE) return;
    const live = ONE == null || k === ONE, nm0 = k ? '' : 'a';
    const tag = nm => `A|${k}${nm0}|fade|${nm} ${k}` + (k === L - 1 ? '' : `|${k + 1}`), keep = nm => `A|${k}${nm0}|fade|${nm} ${k}`;
    const col = st.ok === false ? C.accent4 : st.ok === 'end' ? C.accent3 : AMBER;
    if (live && st.hl) (Array.isArray(st.hl[0]) ? st.hl : [st.hl]).forEach((hb, q) => s.addShape(RR, { x: hb[0], y: hb[1], w: hb[2], h: hb[3], rectRadius: 0.12, fill: { type: 'none' }, line: { color: col, width: 3.5, dashType: st.ok === false ? 'dash' : 'solid' }, objectName: tag('Ring ' + q) }));
    (st.cells || []).forEach(([i, j, v], q) => {
      if (live) s.addShape(RR, { x: CX(j) - 0.03, y: RY(i) - 0.04, w: cw + 0.06, h: rh + 0.08, rectRadius: 0.08, fill: { type: 'none' }, line: { color: col, width: 3.5 }, objectName: tag('Cell ring ' + q) });
      const bad = /✗/.test(v) || v === 'se', good = /✓/.test(v);
      s.addText(v, { shape: RR, rectRadius: 0.06, x: CX(j) + 0.07, y: RY(i) + 0.07, w: cw - 0.14, h: rh - 0.14, fill: { color: bad ? 'FBE3E1' : good ? 'DFF3E7' : 'FFF1DC' }, color: bad ? C.accent4 : good ? C.accent3 : 'A8650A', fontFace: bad || good ? undefined : MONO, fontSize: v.length > 6 ? 14 : 18, bold: true, align: 'center', valign: 'middle', margin: 0, objectName: keep('Value ' + q) });
    });
  });
  captions(s, M.steps.map((x, k) => ONE != null && k !== ONE ? '' : x.cap), 4.95);
  step = L - 1;
}
/* tables placed side by side; each click rings cell ranges, can fill cells (they stay) and show a chip (it leaves).
   T = { x, y, w:[col widths], rh, head:[], rows:[[]], mono, at, title }   ring = [t, r0, c0, r1, c1, colour]  (r 0 = header) */
function grid(s, G) {
  const ONE = process.env.PTRSTEP == null ? null : +process.env.PTRSTEP, L = G.steps.length;
  const COL = { amber: AMBER, red: C.accent4, green: C.accent3, teal: C.accent1 };
  const X = (T, c) => T.x + T.w.slice(0, c).reduce((a, b) => a + b, 0), Y = (T, r) => T.y + r * T.rh;
  const nmOf = (at, nm) => at == null ? A0('fade', nm) : `A|${at}${at ? '' : 'a'}|fade|${nm}`;
  G.tables.forEach((T, t) => {
    if (T.at != null && ONE != null && T.at > ONE) return;
    const W = T.w.reduce((a, b) => a + b, 0), fs = T.fs || 17;
    if (T.title) s.addText(T.title, { x: T.x, y: T.y - 0.4, w: W, h: 0.34, fontSize: 13, bold: true, charSpacing: 2, color: C.accent6, align: 'center', margin: 0, isTextBox: true, objectName: nmOf(T.at, `T${t} title`) });
    s.addShape(RR, { x: T.x, y: T.y, w: W, h: T.rh, rectRadius: 0.08, fill: { color: C.accent1 }, objectName: nmOf(T.at, `T${t} head`) });
    T.head.forEach((h, c) => s.addText(h, { x: X(T, c), y: T.y, w: T.w[c], h: T.rh, fontSize: h.length > 8 ? 12 : 15, bold: true, color: C.background1, align: 'center', valign: 'middle', margin: 2, isTextBox: true, objectName: nmOf(T.at, `T${t} h${c}`) }));
    T.rows.forEach((row, i) => {
      s.addShape(pres.ShapeType.rect, { x: T.x, y: Y(T, i + 1), w: W, h: T.rh, fill: { color: i % 2 ? 'F3F8F9' : 'FFFFFF' }, line: { color: 'D5E4E8', width: 0.75 }, objectName: nmOf(T.at, `T${t} row ${i}`) });
      row.forEach((v, c) => {
        const mono = T.mono === true || (Array.isArray(T.mono) && T.mono.includes(c));
        s.addText(v, { x: X(T, c), y: Y(T, i + 1), w: T.w[c], h: T.rh, fontFace: mono ? MONO : undefined, fontSize: fs, bold: c === 0 || mono, color: v === 'se' || v === '✗' ? C.accent4 : mono && c ? C.accent1 : C.text1, align: T.left ? 'left' : 'center', valign: 'middle', margin: T.left ? 12 : 2, isTextBox: true, objectName: nmOf(T.at, `T${t} c${i}-${c}`) });
      });
    });
  });
  G.steps.forEach((st, k) => {
    if (ONE != null && k > ONE) return;
    const live = ONE == null || k === ONE, sfx = k ? '' : 'a';
    const tag = nm => `A|${k}${sfx}|fade|${nm} ${k}` + (k === L - 1 ? '' : `|${k + 1}`), keep = nm => `A|${k}${sfx}|fade|${nm} ${k}`;
    if (live) (st.rings || []).forEach(([t, r0, c0, r1, c1, cl], q) => {
      const T = G.tables[t], col = COL[cl || 'amber'];
      s.addShape(RR, { x: X(T, c0) - 0.04, y: Y(T, r0) - 0.04, w: X(T, c1 + 1) - X(T, c0) + 0.08, h: Y(T, r1 + 1) - Y(T, r0) + 0.08, rectRadius: 0.08, fill: { type: 'none' }, line: { color: col, width: 3.5, dashType: cl === 'red' ? 'dash' : 'solid' }, objectName: tag('Ring ' + q) });
    });
    (st.fill || []).forEach(([t, r, c, v, cl], q) => {
      const T = G.tables[t], good = cl === 'green', bad = cl === 'red';
      s.addText(v, { shape: RR, rectRadius: 0.06, x: X(T, c) + 0.06, y: Y(T, r) + 0.06, w: T.w[c] - 0.12, h: T.rh - 0.12, fill: { color: bad ? C.accent4 : good ? C.accent3 : AMBER }, color: C.background1, fontFace: MONO, fontSize: 17, bold: true, align: 'center', valign: 'middle', margin: 0, objectName: keep('Fill ' + q) });
    });
    if (live && st.chip) { const [x, y, w, h, txt, cl] = st.chip;
      s.addText(txt, { shape: RR, rectRadius: 0.1, x, y, w, h, fill: { color: cl === 'green' ? 'DFF3E7' : 'FFF1DC' }, line: { color: cl === 'green' ? C.accent3 : AMBER, width: 2 }, color: cl === 'green' ? C.accent3 : 'A8650A', fontFace: MONO, fontSize: h > 0.8 ? 40 : 18, bold: true, align: 'center', valign: 'middle', margin: 4, objectName: tag('Chip') }); }
  });
  captions(s, G.steps.map((x, k) => ONE != null && k !== ONE ? '' : x.cap), 4.95);
  step = L - 1;
}
/* a parse tree: nodes [id, label, x, y, group, 'leaf'|'eps'], edges [parent id, child id]; an edge comes with its child's group */
function tree(s, T) {
  const r = T.r || 0.3, base = step; let maxg = 0, P = {};
  const nm = (g, fx, label) => { if (!g) return A0(fx, label, true); maxg = Math.max(maxg, g); return `A|${base + g}|${fx}|${label}`; };
  T.nodes.forEach(n => { P[n[0]] = { x: n[2], y: n[3], g: n[4] || 0, kind: n[5] }; });
  T.edges.forEach(([a, b], i) => {
    const p = P[a], c = P[b], x0 = p.x, y0 = p.y + r, x1 = c.x, y1 = c.y - r;
    let bx = Math.min(x0, x1), w = Math.abs(x1 - x0); if (w < 0.06) { bx -= (0.06 - w) / 2; w = 0.06; }
    s.addShape(pres.ShapeType.custGeom, { x: bx, y: y0, w, h: y1 - y0, points: [{ x: x0 - bx, y: 0, moveTo: true }, { x: x1 - bx, y: y1 - y0 }], line: { color: INK, width: 2 }, objectName: nm(c.g, 'fade', `Branch ${i + 1}`) });
  });
  T.nodes.forEach(n => {
    const q = P[n[0]], leaf = q.kind === 'leaf', eps = q.kind === 'eps', w = Math.max(2 * r, n[1].length * 0.2 + 0.3);
    s.addText(n[1], Object.assign(leaf || eps ? { shape: RR, rectRadius: 0.08 } : { shape: OVAL }, { x: q.x - w / 2, y: q.y - r, w, h: 2 * r, fill: { color: leaf ? AMBER : eps ? 'EEF1F3' : 'FFFFFF' }, line: { color: leaf ? 'D98A1C' : eps ? '9AA9B0' : INK, width: 2 }, color: leaf ? 'FFFFFF' : eps ? '7A8A91' : '0E2433', fontFace: leaf ? MONO : undefined, fontSize: T.fs || 20, bold: true, align: 'center', valign: 'middle', margin: 0, shadow: shadow(), objectName: nm(q.g, 'zoom', `Node ${n[0]}`) }));
  });
  (T.labels || []).forEach(([t, x, y, w, g], i) => s.addText(t, { x, y, w, h: 0.36, fontSize: 15, bold: true, color: C.accent6, align: 'center', margin: 0, isTextBox: true, objectName: nm(g || 0, 'fade', 'Tree label ' + i) }));
  step = base + maxg;
}
/* quiz: a question card on one click, its answer on the next */
function quiz(s, items, y) {
  const gap = Math.min(0.9, (5.5 - y) / items.length), ch = gap - 0.14;
  items.forEach(([qq, ans], i) => {
    step++; const yy = y + i * gap;
    s.addShape(RR, { x: MX, y: yy, w: CW, h: ch, rectRadius: 0.12, fill: { color: C.background1 }, shadow: shadow(), objectName: A('rise', 'Question card ' + (i + 1)) });
    s.addText('Q' + (i + 1), { shape: OVAL, x: MX + 0.18, y: yy + (ch - 0.54) / 2, w: 0.54, h: 0.54, fill: { color: C.accent1 }, color: C.background1, fontSize: 16, bold: true, align: 'center', valign: 'middle', margin: 0, objectName: A('rise', 'Question mark ' + (i + 1)) });
    s.addText(clean(qq), { x: MX + 0.95, y: yy, w: CW - 5.9, h: ch, fontSize: 20, color: C.text1, valign: 'middle', margin: 0, isTextBox: true, objectName: A('rise', 'Question ' + (i + 1)) });
    step++;
    s.addText('✓ ' + clean(ans), { shape: RR, rectRadius: 0.2, x: MX + CW - 4.85, y: yy + (ch - 0.5) / 2, w: 4.65, h: 0.5, fill: { color: C.accent3 }, color: C.background1, fontSize: 17, bold: true, align: 'center', valign: 'middle', margin: 0, objectName: A('zoom', 'Answer ' + (i + 1)) });
  });
}
/* Thompson's building blocks: a 2 x 2 grid of cards, one click each */
function blocks(s, list) {
  const cw = (CW - 0.3) / 2, ch = 1.88;
  list.forEach((b, i) => {
    step++; const x = MX + (i % 2) * (cw + 0.3), y = 1.95 + Math.floor(i / 2) * (ch + 0.1);
    s.addShape(RR, { x, y, w: cw, h: ch, rectRadius: 0.12, fill: { color: C.background1 }, shadow: shadow(), objectName: A('rise', `Block ${i + 1}`) });
    s.addText([{ text: b.t, options: { fontFace: MONO, fontSize: 26, bold: true, color: C.accent1, breakLine: true } }, { text: b.cap, options: { fontSize: 14, color: C.accent6 } }], { x: x + 0.15, y, w: 1.25, h: ch, align: 'center', valign: 'middle', margin: 0, isTextBox: true, objectName: A('rise', `Block ${i + 1} title`) });
    diagram(s, Object.assign({ start: b.states[0][0], lfs: 14 }, b), { ox: x + 0.9, oy: y, flat: step, noStartLabel: true });
  });
}

/* ---------- slides ---------- */
pres.addSection({ title: 'Start' });
let s = pres.addSlide({ masterName: 'DARK', sectionTitle: 'Start' }); num++;
s.addText(`COMPILER CONSTRUCTION  ·  SESSION ${N.num}`, { x: MX, y: 1.55, w: 7.6, h: 0.4, fontSize: 16, bold: true, charSpacing: 3, color: C.accent2, margin: 0, isTextBox: true, objectName: 'Course' });
s.addText(N.title, { placeholder: 'title' });
s.addText(N.subtitle, { x: MX, y: 4.55, w: 7.6, h: 0.5, fontSize: 22, color: C.background2, margin: 0, isTextBox: true, objectName: A0('wipe', 'Subtitle', true) });
s.addText(N.week, { x: MX, y: 6.5, w: 7.6, h: 0.35, fontSize: 14, color: C.background2, margin: 0, isTextBox: true, objectName: 'Byline' });
[[9.0, 1.2], [11.2, 1.95], [8.75, 2.75], [11.0, 3.0], [8.4, 4.0], [10.3, 4.85], [8.6, 5.85]].forEach((p, i) => {
  const t = N.chips[i], w = 0.6 + t.length * 0.19;
  s.addText(t, { shape: RR, rectRadius: 0.2, x: Math.min(p[0], W - 0.4 - w), y: p[1], w, h: 0.66, fill: { color: 'FFFFFF', transparency: i % 2 ? 88 : 80 }, line: { color: 'FFFFFF', width: 0.75, transparency: 60 }, color: i === 2 || i === 4 ? C.accent2 : C.background1, fontFace: MONO, fontSize: 20, bold: true, align: 'center', valign: 'middle', margin: 0, objectName: A0('rise', 'Chip ' + (i + 1), true) });
});
s.addNotes(clean(N.intro));

s = content('Objectives', 'After this lecture you can…', 'Start');
points(s, N.obj, 1.95, true, 6.7);

N.sections.concat(['Finish']).forEach(t => pres.addSection({ title: t }));
N.slides.forEach((x, i) => {
  s = content(x.k, x.h, N.sections[N.sectionOf(i)]);
  lead(s, x.p);
  if (x.lang) langBox(s, x.lang);
  const y = x.p ? 2.5 : 1.95, hMax = 5.5 - y;
  if (x.lab) labSlide(s, x.lab);
  else if (x.walk) walk(s, x.walk);
  else if (x.urdu) urdu(s, x.urdu, y + 0.05);
  else if (x.quiz) quiz(s, x.quiz, y + 0.05);
  else if (x.run) run(s, x.run);
  else if (x.dia && x.tbl) { diagram(s, x.dia); table(s, x.tbl, x.tblY, 5.5 - x.tblY); }
  else if (x.blocks) blocks(s, x.blocks);
  else if (x.dia) diagram(s, x.dia);
  else if (x.flow) flow(s, x.flow, 3.05);
  else if (x.test) tester(s, x.test, y, hMax);
  else if (x.tbl) table(s, x.tbl, y, hMax);
  else if (x.ptr) pointers(s, x.ptr);
  else if (x.look) lookup(s, x.look);
  else if (x.match) match(s, x.match);
  else if (x.grid) grid(s, x.grid);
  else if (x.tree) tree(s, x.tree);
  else if (x.lines) codeLines(s, x.lines, y);
  else if (x.code) code(s, x.code, y, hMax);
  else if (x.pts) points(s, x.pts, y + 0.2, false, 5.5);
  else if (x.steps) points(s, x.steps, y + 0.1, true, 5.5);
  if (x.caps && !x.walk) { const keep = step; captions(s, x.caps, x.capY, x.capX, x.capW); step = keep; }
  if (x.labLink) labChip(s);
  takeaway(s, x.tk, x.ur);
  s.addNotes(notesOf(x.n));
});

s = content('Summary', 'What to remember', 'Finish');
points(s, N.rev.map(m => ['✓', m]), 1.9, false, 6.72);

s = pres.addSlide({ masterName: 'DARK', sectionTitle: 'Finish' }); step = 0;
s.addText('BEFORE NEXT CLASS', { x: MX, y: 1.0, w: CW, h: 0.4, fontSize: 16, bold: true, charSpacing: 3, color: C.accent2, margin: 0, isTextBox: true, objectName: 'Label' });
s.addText('Practice at home', { x: MX, y: 1.5, w: CW, h: 0.9, fontSize: 46, bold: true, color: C.background1, margin: 0, isTextBox: true, objectName: 'Closing title' });
N.homework.forEach((t, i) => {
  step++; const yy = 3.0 + i * 1.12;
  s.addShape(RR, { x: MX, y: yy, w: CW, h: 0.92, rectRadius: 0.16, fill: { color: 'FFFFFF', transparency: 86 }, line: { color: 'FFFFFF', width: 0.75, transparency: 60 }, objectName: A('rise', 'Task card ' + (i + 1)) });
  s.addText(String(i + 1), { shape: OVAL, x: MX + 0.22, y: yy + 0.19, w: 0.54, h: 0.54, fill: { color: C.accent2 }, color: C.background1, fontSize: 18, bold: true, align: 'center', valign: 'middle', margin: 0, objectName: A('rise', 'Task number ' + (i + 1)) });
  s.addText(t, { x: MX + 1.0, y: yy, w: CW - 1.2, h: 0.92, fontSize: 22, color: C.background1, valign: 'middle', margin: 0, isTextBox: true, objectName: A('rise', 'Task ' + (i + 1)) });
});

(async () => {
  await pres.writeFile({ fileName: OUT });
  if (APPLY) { const { applyTheme } = require(APPLY); await applyTheme(OUT, THEME); }
  console.log('written', OUT);
})();
