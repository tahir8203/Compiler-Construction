/* Builds the Session 4 PowerPoint from tools/s4-simple.js.
   Run: python tools/s4-bg.py   (once, makes the background pictures)
        NODE_PATH=<folder with pptxgenjs>/node_modules node tools/s4-pptx.js <out.pptx> [path to apply_theme.js]
   Every piece that should move is its own shape, named  A|<step>|<effect>|<label>.
   Step 0 plays by itself when the slide opens. Every other step starts on a click; the other shapes of the step come with
   it, and "3a" means "after the previous shape".
   tools/s4-animate.ps1 then opens the file in PowerPoint and turns those names into real animations. */
const path = require('path');
const pptxgen = require('pptxgenjs');
const N = require('./s4-simple.js');
const OUT = process.argv[2] || 'Session-04-Regular-Expressions.pptx';
const APPLY = process.argv[3];
const BG = n => path.join(__dirname, 's4-bg', n + '.jpg');

const THEME = { name: 'CC Session', headFontFace: 'Calibri', bodyFontFace: 'Calibri',
  colors: { dk1: '0E2433', lt1: 'FFFFFF', dk2: '0B3A47', lt2: 'E8F3F5', accent1: '0F6A7A', accent2: 'F2A541', accent3: '2E9E6B',
            accent4: 'D64545', accent5: '0E2433', accent6: '5B7C88', hlink: '0F6A7A', folHlink: '5B7C88' } };
const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE';                    // 13.33 x 7.5 in
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = 'Session 4: Specification of Tokens: Regular Expressions';
pres.author = 'Muhammad Tahir Mehmood'; pres.subject = 'Compiler Construction';
const C = pres.SchemeColor, MONO = 'Courier New', RR = pres.ShapeType.roundRect, OVAL = pres.ShapeType.ellipse;
const W = 13.33, MX = 0.7, CW = W - 2 * MX, TOTAL = N.slides.length + 4;
const shadow = () => ({ type: 'outer', color: '0A2540', blur: 9, offset: 3, angle: 90, opacity: 0.16 });

const clean = t => String(t == null ? '' : t).replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"');

pres.defineSlideMaster({ title: 'DARK', background: { path: BG('dark') },
  objects: [{ placeholder: { options: { name: 'title', type: 'title', x: MX, y: 2.2, w: 7.6, h: 2.0, fontSize: 46, bold: true, color: C.background1, align: 'left', valign: 'top', margin: 0 }, text: '' } }] });
pres.defineSlideMaster({ title: 'CONTENT', background: { path: BG('light') },
  objects: [
    { placeholder: { options: { name: 'title', type: 'title', x: MX + 1.2, y: 0.74, w: CW - 1.2, h: 0.85, fontSize: 36, bold: true, color: C.text1, align: 'left', valign: 'middle', margin: 0 }, text: '' } },
    { text: { text: 'Compiler Construction  ·  Session 4  ·  Regular Expressions', options: { x: MX, y: 6.86, w: 8, h: 0.26, fontSize: 10.5, color: C.accent6, margin: 0 } } },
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
function takeaway(s, t) {
  if (!t) return; step++;
  s.addShape(RR, { x: MX, y: 5.98, w: CW, h: 0.76, rectRadius: 0.14, fill: { color: 'FFF3DC' }, line: { color: 'F2A541', width: 1.25 }, shadow: shadow(), objectName: A('zoom', 'Takeaway box') });
  s.addText('!', { shape: OVAL, x: MX + 0.16, y: 6.1, w: 0.52, h: 0.52, fill: { color: C.accent2 }, color: C.background1, fontSize: 20, bold: true, align: 'center', valign: 'middle', margin: 0, objectName: A('zoom', 'Takeaway mark') });
  s.addText([{ text: 'Remember:  ', options: { bold: true, color: 'A8650A' } }, { text: clean(t), options: { color: C.text1 } }],
    { x: MX + 0.85, y: 5.98, w: CW - 1.0, h: 0.76, fontSize: 20, valign: 'middle', margin: 0, isTextBox: true, objectName: A('zoom', 'Takeaway') });
}

const MONOCOLS = /^(Written|Pattern|Example|Shorthand|Symbol|String|Strings|Piece|Text|Input|Matches|Regular expression|Text in the program)$/;
const isMono = (h, txt) => MONOCOLS.test(h) && (/→/.test(txt) || !/[a-z]{3,},? [a-z]{3,}/.test(txt));
/* a table made of separate cards, so that every row can rise in on its own click */
function table(s, t, y, hMax) {
  const n = t.r.length, gap = 0.1, rh = Math.min(0.8, hMax / (n + 1) - gap), fs = n > 4 ? 18 : 20, cols = t.h.length;
  const first = cols === 2 ? CW * 0.32 : t.h[0].length <= 12 ? 2.9 : 3.5, rest = (CW - first) / (cols - 1);
  const xs = t.h.map((_, j) => MX + (j ? first + (j - 1) * rest : 0)), ws = t.h.map((_, j) => j ? rest : first);
  s.addShape(RR, { x: MX, y, w: CW, h: rh, rectRadius: 0.1, fill: { color: C.accent1 }, shadow: shadow(), objectName: A0('wipe', 'Table header', true) });
  t.h.forEach((h, j) => s.addText(clean(h).toUpperCase(), { x: xs[j], y, w: ws[j], h: rh, fontSize: 14, bold: true, charSpacing: 1.5, color: C.background1, valign: 'middle', margin: 16, isTextBox: true, objectName: A0('fade', 'Header ' + (j + 1)) }));
  t.r.forEach((r, i) => {
    step++; const yy = y + (i + 1) * (rh + gap);
    s.addShape(RR, { x: MX, y: yy, w: CW, h: rh, rectRadius: 0.1, fill: { color: C.background1 }, shadow: shadow(), objectName: A('rise', 'Row ' + (i + 1)) });
    s.addShape(RR, { x: MX + 0.1, y: yy + 0.14, w: 0.09, h: rh - 0.28, rectRadius: 0.04, fill: { color: C.accent2 }, objectName: A('rise', `Row ${i + 1} mark`) });
    r.forEach((c, j) => { const txt = clean(c), yes = /^✓/.test(txt), no = /^✗/.test(txt), mono = isMono(t.h[j], txt) && !yes && !no;
      s.addText(txt, { x: xs[j] + (j ? 0 : 0.1), y: yy, w: ws[j] - (j ? 0 : 0.1), h: rh, fontSize: fs, bold: j === 0 || yes || no || mono, fontFace: mono ? MONO : undefined, color: yes ? C.accent3 : no ? C.accent4 : mono && j ? C.accent1 : C.text1, valign: 'middle', margin: 16, isTextBox: true, objectName: A('rise', `Row ${i + 1} cell ${j + 1}`) }); });
  });
}
/* code: a dark editor window is always there, each line wipes in on a click */
function code(s, txt, y, hMax) {
  const lines = clean(txt).split('\n'), longest = Math.max(...lines.map(l => l.length));
  const fs = Math.max(14, Math.min(24, Math.floor((CW - 1.0) * 72 / (longest * 0.61)))), lh = Math.min(0.62, (hMax - 0.95) / lines.length), h = lines.length * lh + 0.95;
  s.addShape(RR, { x: MX, y, w: CW, h, rectRadius: 0.12, fill: { color: C.accent5 }, shadow: shadow(), objectName: A0('fade', 'Code window', true) });
  ['D64545', 'F2A541', '2E9E6B'].forEach((c, i) => s.addShape(OVAL, { x: MX + 0.3 + i * 0.26, y: y + 0.2, w: 0.16, h: 0.16, fill: { color: c }, objectName: A0('fade', 'Window dot ' + (i + 1)) }));
  lines.forEach((l, i) => { if (!l.trim()) return; step++;
    s.addText(l, { x: MX + 0.4, y: y + 0.55 + i * lh, w: CW - 0.8, h: lh, fontFace: MONO, fontSize: fs, bold: true, color: /^\s/.test(l) ? C.accent2 : C.background1, valign: 'middle', margin: 0, isTextBox: true, objectName: A('wipe', 'Code line ' + (i + 1)) }); });
}
function points(s, pts, y, numbered, yMax) {
  const gap = Math.min(0.95, ((yMax || 6.0) - y) / pts.length), fs = pts.length > 5 ? 19 : 21, ch = gap - 0.14, d = Math.min(0.54, ch - 0.12);
  pts.forEach((p, i) => {
    step++; const yy = y + i * gap, mark = numbered ? String(i + 1) : clean(p[0]), txt = clean(numbered ? p : p[1]);
    const col = mark === '✓' ? C.accent3 : mark === '✗' ? C.accent4 : C.accent1;
    s.addShape(RR, { x: MX, y: yy, w: CW, h: ch, rectRadius: 0.12, fill: { color: C.background1 }, shadow: shadow(), objectName: A('rise', 'Card ' + (i + 1)) });
    s.addText(mark === '➡️' ? '→' : mark, { shape: OVAL, x: MX + 0.18, y: yy + (ch - d) / 2, w: d, h: d, fill: { color: col }, color: C.background1, fontSize: 18, bold: true, align: 'center', valign: 'middle', margin: 0, objectName: A('rise', 'Mark ' + (i + 1)) });
    s.addText(txt, { x: MX + 0.95, y: yy, w: CW - 1.1, h: ch, fontSize: fs, color: C.text1, valign: 'middle', margin: 0, isTextBox: true, objectName: A('rise', 'Point ' + (i + 1)) });
  });
}
function flow(s, steps, y) {
  const g = 0.5, w = (CW - g * (steps.length - 1)) / steps.length;
  steps.forEach((st, i) => {
    step++; const x = MX + i * (w + g);
    if (i) s.addText('→', { x: x - g, y: y + 0.75, w: g, h: 0.6, fontSize: 28, bold: true, color: C.accent2, align: 'center', valign: 'middle', margin: 0, isTextBox: true, objectName: A('wipe', 'Arrow ' + i) });
    s.addShape(RR, { x, y, w, h: 2.1, rectRadius: 0.16, fill: { color: i === 0 ? C.accent4 : i === steps.length - 1 ? C.accent3 : C.accent1 }, shadow: shadow(), objectName: A('zoom', 'Step box ' + (i + 1), i > 0) });
    s.addText([{ text: String(i + 1), options: { fontSize: 30, bold: true, color: C.background1, breakLine: true } }, { text: st[0], options: { fontSize: 20, bold: true, color: C.background1, breakLine: true } }, { text: st[1], options: { fontSize: 15, color: C.background1 } }],
      { x, y, w, h: 2.1, align: 'center', valign: 'middle', margin: 8, isTextBox: true, objectName: A('zoom', 'Step ' + (i + 1)) });
  });
}
/* "the pattern reads the text": on a click the row rises in, the letters light up one after another, then the verdict pops */
function tester(s, t, y, hMax) {
  const pat = clean(t.pat), pw = Math.min(CW, 1.75 + pat.length * 0.2);
  s.addShape(RR, { x: MX, y, w: pw, h: 0.56, rectRadius: 0.14, fill: { color: C.accent5 }, shadow: shadow(), objectName: A0('wipe', 'Pattern box', true) });
  s.addText([{ text: 'PATTERN   ', options: { color: C.accent2, bold: true, fontSize: 13, charSpacing: 2 } }, { text: pat, options: { fontFace: MONO, bold: true, color: C.background1, fontSize: 21 } }], { x: MX + 0.25, y, w: pw - 0.3, h: 0.56, valign: 'middle', margin: 0, isTextBox: true, objectName: A0('fade', 'Pattern') });
  const n = t.cases.length, rh = Math.min(0.72, (hMax - 0.7) / n - 0.1), cw = 0.46, mx = Math.max(...t.cases.map(c => String(c[0]).length)), vx = MX + 0.25 + mx * (cw + 0.05) + 0.35;
  t.cases.forEach((c, i) => {
    step++; const yy = y + 0.72 + i * (rh + 0.1), txt = String(c[0]), f = c[1] ? txt.length : (c[3] == null ? txt.length : c[3]);
    s.addShape(RR, { x: MX, y: yy, w: CW, h: rh, rectRadius: 0.12, fill: { color: C.background1 }, shadow: shadow(), objectName: A('rise', 'Case ' + (i + 1)) });
    [...txt].forEach((ch, k) => s.addText(ch, { shape: RR, rectRadius: 0.06, x: MX + 0.25 + k * (cw + 0.05), y: yy + (rh - 0.5) / 2, w: cw, h: 0.5, fill: { color: k < f ? C.accent3 : k === f ? C.accent4 : C.background2 }, color: k <= f ? C.background1 : C.accent6, fontFace: MONO, fontSize: 22, bold: true, align: 'center', valign: 'middle', margin: 0, objectName: A('fadeq', `Case ${i + 1} letter ${k + 1}`, true) }));
    s.addText(c[1] ? '✓ Yes' : '✗ No', { shape: RR, rectRadius: 0.22, x: vx, y: yy + (rh - 0.46) / 2, w: 1.25, h: 0.46, fill: { color: c[1] ? C.accent3 : C.accent4 }, color: C.background1, fontSize: 18, bold: true, align: 'center', valign: 'middle', margin: 0, objectName: A('zoom', `Case ${i + 1} verdict`, true) });
    s.addText(clean(c[2]), { x: vx + 1.5, y: yy, w: MX + CW - vx - 1.7, h: rh, fontSize: 20, color: C.text1, valign: 'middle', margin: 0, isTextBox: true, objectName: A('fade', `Case ${i + 1} why`) });
  });
}

/* static versions of the interactive animations */
const DEMO = {
  lexerr: { flow: [['No pattern matches', 'for example  @  or  #'], ['Report the error', 'say the line number'], ['Skip the character', 'this is “panic mode”'], ['Continue', 'find the next token']] }
};

/* ---------- slides ---------- */
pres.addSection({ title: 'Start' });
let s = pres.addSlide({ masterName: 'DARK', sectionTitle: 'Start' }); num++;
s.addText('COMPILER CONSTRUCTION  ·  SESSION 4', { x: MX, y: 1.55, w: 7.6, h: 0.4, fontSize: 16, bold: true, charSpacing: 3, color: C.accent2, margin: 0, isTextBox: true, objectName: 'Course' });
s.addText('Specification of Tokens: Regular Expressions', { placeholder: 'title' });
s.addText('How to write a pattern that has only one meaning', { x: MX, y: 4.55, w: 7.6, h: 0.5, fontSize: 22, color: C.background2, margin: 0, isTextBox: true, objectName: A0('wipe', 'Subtitle', true) });
s.addText('Week 2  ·  Lexical analysis  ·  Muhammad Tahir Mehmood', { x: MX, y: 6.5, w: 7.6, h: 0.35, fontSize: 14, color: C.background2, margin: 0, isTextBox: true, objectName: 'Byline' });
[['a | b', 9.0, 1.2, 1.9], ['a*', 11.4, 1.95, 1.2], ['(a|b)*abb', 8.75, 2.75, 2.9], ['[0-9]⁺', 10.9, 3.75, 1.9], ['letter ( letter | digit )*', 7.95, 4.75, 4.75], ['r?', 9.4, 5.75, 1.1], ['[^"]', 11.0, 5.95, 1.5]]
  .forEach((c, i) => s.addText(c[0], { shape: RR, rectRadius: 0.2, x: c[1], y: c[2], w: c[3], h: 0.66, fill: { color: 'FFFFFF', transparency: i % 2 ? 88 : 80 }, line: { color: 'FFFFFF', width: 0.75, transparency: 60 }, color: i === 2 || i === 4 ? C.accent2 : C.background1, fontFace: MONO, fontSize: 20, bold: true, align: 'center', valign: 'middle', margin: 0, objectName: A0('rise', 'Pattern chip ' + (i + 1), true) }));
s.addNotes(clean(N.intro));

s = content('Objectives', 'After this lecture you can…', 'Start');
points(s, N.obj, 1.95, true, 6.7);

const SEC = i => i < 6 ? 'Regular expressions' : i < 14 ? 'Patterns for tokens' : 'Errors and limits';
['Regular expressions', 'Patterns for tokens', 'Errors and limits', 'Finish'].forEach(t => pres.addSection({ title: t }));
N.slides.forEach((x, i) => {
  const d = x.demo && DEMO[x.demo], k = x.demo ? 'Step by step' : x.k;
  s = content(k, d && d.h ? d.h : x.h, SEC(i));
  const p = d ? (d.flow ? x.p : '') : x.p, tbl = d && d.tbl ? d.tbl : x.tbl;
  lead(s, p);
  const y = p ? 2.5 : 1.95, hMax = 5.85 - y;
  if (d && d.flow) flow(s, d.flow, 3.05);
  else if (x.test) tester(s, x.test, y, hMax);
  else if (tbl) table(s, tbl, y, hMax);
  else if (x.code) code(s, x.code, y, hMax);
  else if (x.pts) points(s, x.pts, y + 0.2, false, 5.8);
  takeaway(s, x.tk);
  s.addNotes(notesOf(x.n));
});

s = content('Summary', 'What to remember', 'Finish');
points(s, N.rev.map(m => ['✓', m]), 1.9, false, 6.72);

s = pres.addSlide({ masterName: 'DARK', sectionTitle: 'Finish' }); step = 0;
s.addText('BEFORE NEXT CLASS', { x: MX, y: 1.0, w: CW, h: 0.4, fontSize: 16, bold: true, charSpacing: 3, color: C.accent2, margin: 0, isTextBox: true, objectName: 'Label' });
s.addText('Practice at home', { x: MX, y: 1.5, w: CW, h: 0.9, fontSize: 46, bold: true, color: C.background1, margin: 0, isTextBox: true, objectName: 'Closing title' });
['Write the pattern for binary strings that start with 1.', 'Read aloud: a | a*b and (a|b)*abb. Say which strings match.', 'Start Assignment 1 and read Dragon book section 3.3.'].forEach((t, i) => {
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
