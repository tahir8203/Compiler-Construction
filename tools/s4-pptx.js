/* Builds the Session 4 PowerPoint from tools/s4-simple.js.
   Run: NODE_PATH=<folder with pptxgenjs>/node_modules node tools/s4-pptx.js <out.pptx> [path to apply_theme.js]
   Every piece that should appear on a click is its own shape, named  A|<step>|<effect>|<label>  ("3a" = after the
   previous shape, otherwise the first shape of a step starts on a click and the rest come with it).
   tools/s4-animate.ps1 then opens the file in PowerPoint and turns those names into real animations. */
const pptxgen = require('pptxgenjs');
const N = require('./s4-simple.js');
const OUT = process.argv[2] || 'Session-04-Regular-Expressions.pptx';
const APPLY = process.argv[3];

const THEME = { name: 'CC Session', headFontFace: 'Calibri', bodyFontFace: 'Calibri',
  colors: { dk1: '12303A', lt1: 'FFFFFF', dk2: '0F4C5C', lt2: 'E8F3F5', accent1: '0F4C5C', accent2: 'F2A541', accent3: '2E9E6B',
            accent4: 'D64545', accent5: '1B2A33', accent6: '5B7C88', hlink: '0F4C5C', folHlink: '5B7C88' } };
const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE';                    // 13.33 x 7.5 in
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = 'Session 4: Specification of Tokens: Regular Expressions';
pres.author = 'Muhammad Tahir Mehmood'; pres.subject = 'Compiler Construction';
const C = pres.SchemeColor, MONO = 'Courier New', RR = pres.ShapeType.roundRect;
const W = 13.33, MX = 0.7, CW = W - 2 * MX;

const clean = t => String(t == null ? '' : t).replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"');
const FOOT = 'Compiler Construction  ·  Session 4  ·  Regular Expressions';

pres.defineSlideMaster({ title: 'DARK', background: { color: THEME.colors.dk2 },
  objects: [{ placeholder: { options: { name: 'title', type: 'title', x: MX, y: 2.35, w: CW, h: 1.9, fontSize: 44, bold: true, color: C.background1, align: 'left', valign: 'top', margin: 0 }, text: '' } }] });
pres.defineSlideMaster({ title: 'CONTENT', background: { color: 'FFFFFF' },
  objects: [
    { placeholder: { options: { name: 'title', type: 'title', x: MX, y: 0.82, w: CW, h: 0.85, fontSize: 38, bold: true, color: C.text1, align: 'left', valign: 'middle', margin: 0 }, text: '' } },
    { text: { text: FOOT, options: { x: MX, y: 7.02, w: 8, h: 0.3, fontSize: 11, color: C.accent6, margin: 0 } } }
  ],
  slideNumber: { x: W - MX - 0.8, y: 7.02, w: 0.8, h: 0.3, fontSize: 11, color: C.accent6, align: 'right' } });

let step = 0;
const A = (fx, label, after) => `A|${step}${after ? 'a' : ''}|${fx}|${label}`;
const notesOf = n => n ? ['SAY: ' + clean(n.say), 'ASK: ' + clean(n.ask), 'ANSWER: ' + clean(n.ans), 'WATCH FOR: ' + clean(n.watch)].join('\n\n') : '';
function content(kicker, title, sec) {
  const s = pres.addSlide({ masterName: 'CONTENT', sectionTitle: sec }); step = 0;
  s.addText(kicker.toUpperCase(), { shape: RR, rectRadius: 0.14, x: MX, y: 0.42, w: 0.36 + kicker.length * 0.125, h: 0.34, fill: { color: C.background2 }, color: C.accent1, fontSize: 12, bold: true, charSpacing: 2, align: 'center', valign: 'middle', margin: 0, objectName: 'Kicker' });
  s.addText(clean(title), { placeholder: 'title' });
  return s;
}
const lead = (s, t) => t && s.addText(clean(t), { x: MX, y: 1.74, w: CW, h: 0.6, fontSize: 22, color: C.text1, valign: 'top', margin: 0, isTextBox: true, objectName: 'Lead' });
function takeaway(s, t) {
  if (!t) return; step++;
  s.addText([{ text: 'Remember:  ', options: { bold: true, color: C.accent3 } }, { text: clean(t), options: { color: C.text1 } }],
    { shape: RR, rectRadius: 0.12, x: MX, y: 6.08, w: CW, h: 0.74, fill: { color: C.background2 }, fontSize: 20, valign: 'middle', margin: 14, objectName: A('zoom', 'Takeaway') });
}

const MONOCOLS = /^(Written|Pattern|Example|Shorthand|Symbol|String|Text|Input|Matches|Regular expression|Text in the program)$/;
const isMono = (h, txt) => MONOCOLS.test(h) && (/→/.test(txt) || !/[a-z]{3,},? [a-z]{3,}/.test(txt));
/* a table made of separate shapes, so that every row can appear on its own click */
function table(s, t, y, hMax) {
  const n = t.r.length, rh = Math.min(0.82, hMax / (n + 1) - 0.08), gap = 0.08, fs = n > 5 ? 18 : 20, cols = t.h.length;
  const first = cols === 2 ? CW * 0.55 : t.h[0].length <= 12 ? 2.9 : 3.5, rest = (CW - first) / (cols - 1);
  const xs = t.h.map((_, j) => MX + (j ? first + (j - 1) * rest : 0)), ws = t.h.map((_, j) => j ? rest : first);
  s.addShape(RR, { x: MX, y, w: CW, h: rh, rectRadius: 0.08, fill: { color: C.accent1 }, objectName: 'Table header' });
  t.h.forEach((h, j) => s.addText(clean(h), { x: xs[j], y, w: ws[j], h: rh, fontSize: fs, bold: true, color: C.background1, valign: 'middle', margin: 14, isTextBox: true, objectName: 'Header ' + (j + 1) }));
  t.r.forEach((r, i) => {
    step++; const yy = y + (i + 1) * (rh + gap);
    s.addShape(RR, { x: MX, y: yy, w: CW, h: rh, rectRadius: 0.08, fill: { color: C.background2 }, objectName: A('fade', 'Row ' + (i + 1)) });
    r.forEach((c, j) => { const txt = clean(c), yes = /^✓/.test(txt), no = /^✗/.test(txt);
      s.addText(txt, { x: xs[j], y: yy, w: ws[j], h: rh, fontSize: fs, bold: j === 0 || yes || no, fontFace: isMono(t.h[j], txt) && !yes && !no ? MONO : undefined, color: yes ? C.accent3 : no ? C.accent4 : C.text1, valign: 'middle', margin: 14, isTextBox: true, objectName: A('fade', `Row ${i + 1} cell ${j + 1}`) }); });
  });
}
/* code: the dark box is always there, each line wipes in on a click */
function code(s, txt, y, hMax) {
  const lines = clean(txt).split('\n'), longest = Math.max(...lines.map(l => l.length));
  const fs = Math.max(14, Math.min(24, Math.floor((CW - 1.0) * 72 / (longest * 0.61)))), lh = Math.min(0.62, (hMax - 0.6) / lines.length), h = lines.length * lh + 0.6;
  s.addShape(RR, { x: MX, y, w: CW, h, rectRadius: 0.1, fill: { color: C.accent5 }, objectName: 'Code box' });
  lines.forEach((l, i) => { if (!l.trim()) return; step++;
    s.addText(l, { x: MX + 0.35, y: y + 0.3 + i * lh, w: CW - 0.7, h: lh, fontFace: MONO, fontSize: fs, color: C.background1, valign: 'middle', margin: 0, isTextBox: true, objectName: A('wipe', 'Code line ' + (i + 1)) }); });
}
function points(s, pts, y, numbered) {
  const gap = Math.min(1.0, (6.0 - y) / pts.length), fs = pts.length > 5 ? 20 : 22;
  pts.forEach((p, i) => {
    step++; const yy = y + i * gap, mark = numbered ? String(i + 1) : clean(p[0]), txt = clean(numbered ? p : p[1]);
    const col = mark === '✓' ? C.accent3 : mark === '✗' ? C.accent4 : C.accent1;
    s.addText(mark === '➡️' ? '→' : mark, { shape: pres.ShapeType.ellipse, x: MX, y: yy, w: 0.6, h: 0.6, fill: { color: col }, color: C.background1, fontSize: 20, bold: true, align: 'center', valign: 'middle', margin: 0, objectName: A('zoom', 'Mark ' + (i + 1)) });
    s.addText(txt, { x: MX + 0.85, y: yy - 0.05, w: CW - 0.85, h: 0.7, fontSize: fs, color: C.text1, valign: 'middle', margin: 0, isTextBox: true, objectName: A('wipe', 'Point ' + (i + 1)) });
  });
}
function flow(s, steps, y) {
  const g = 0.45, w = (CW - g * (steps.length - 1)) / steps.length;
  steps.forEach((st, i) => {
    step++; const x = MX + i * (w + g);
    if (i) s.addText('→', { x: x - g, y: y + 0.75, w: g, h: 0.6, fontSize: 26, bold: true, color: C.accent6, align: 'center', valign: 'middle', margin: 0, isTextBox: true, objectName: A('fade', 'Arrow ' + i) });
    s.addText([{ text: String(i + 1), options: { fontSize: 30, bold: true, color: C.accent2, breakLine: true } }, { text: st[0], options: { fontSize: 20, bold: true, color: C.background1, breakLine: true } }, { text: st[1], options: { fontSize: 15, color: C.background2 } }],
      { shape: RR, rectRadius: 0.14, x, y, w, h: 2.1, fill: { color: C.accent1 }, align: 'center', valign: 'middle', margin: 8, objectName: A('zoom', 'Step ' + (i + 1)) });
  });
}
/* "the pattern reads the text": on a click the row appears, the letters light up one after another, then the verdict pops */
function tester(s, t, y, hMax) {
  s.addText([{ text: 'Pattern   ', options: { color: C.accent6, bold: true } }, { text: clean(t.pat), options: { fontFace: MONO, bold: true, color: C.text1 } }], { x: MX, y, w: CW, h: 0.5, fontSize: 22, valign: 'middle', margin: 0, isTextBox: true, objectName: 'Pattern' });
  const n = t.cases.length, rh = Math.min(0.74, (hMax - 0.6) / n - 0.08), cw = 0.46, mx = Math.max(...t.cases.map(c => String(c[0]).length)), vx = MX + 0.25 + mx * (cw + 0.05) + 0.35;
  t.cases.forEach((c, i) => {
    step++; const yy = y + 0.62 + i * (rh + 0.08), txt = String(c[0]), f = c[1] ? txt.length : (c[3] == null ? txt.length : c[3]);
    s.addShape(RR, { x: MX, y: yy, w: CW, h: rh, rectRadius: 0.1, fill: { color: C.background2 }, objectName: A('fade', 'Case ' + (i + 1)) });
    [...txt].forEach((ch, k) => s.addText(ch, { shape: RR, rectRadius: 0.06, x: MX + 0.25 + k * (cw + 0.05), y: yy + (rh - 0.5) / 2, w: cw, h: 0.5, fill: { color: k < f ? C.accent3 : k === f ? C.accent4 : C.background1 }, color: k <= f ? C.background1 : C.accent6, fontFace: MONO, fontSize: 22, bold: true, align: 'center', valign: 'middle', margin: 0, objectName: A('fadeq', `Case ${i + 1} letter ${k + 1}`, true) }));
    s.addText(c[1] ? '✓ Yes' : '✗ No', { shape: RR, rectRadius: 0.22, x: vx, y: yy + (rh - 0.46) / 2, w: 1.25, h: 0.46, fill: { color: c[1] ? C.accent3 : C.accent4 }, color: C.background1, fontSize: 18, bold: true, align: 'center', valign: 'middle', margin: 0, objectName: A('zoom', `Case ${i + 1} verdict`, true) });
    s.addText(clean(c[2]), { x: vx + 1.5, y: yy, w: MX + CW - vx - 1.7, h: rh, fontSize: 20, color: C.text1, valign: 'middle', margin: 0, isTextBox: true, objectName: A('fade', `Case ${i + 1} why`) });
  });
}

/* static versions of the three interactive animations */
const DEMO = {
  reops: { h: 'Build a pattern, step by step',
    tbl: { h: ['Regular expression', 'Strings it accepts'], r: [['a | b', 'a, b'], ['(a | b)(a | b)', 'aa, ab, ba, bb'], ['a*', 'ε, a, aa, aaa, …'], ['(a | b)*', 'every string of a and b'], ['a | a*b', 'a, b, ab, aab, aaab, …']] } },
  regex: { h: 'Build the number pattern',
    tbl: { h: ['Name', 'Regular expression', 'Example'], r: [['digit', '0 | 1 | … | 9', '7'], ['digits', 'digit⁺', '2026'], ['fraction', '. digits', '.75'], ['exponent', 'E [+-]? digits', 'E-2'], ['number', 'digits fraction? exponent?', '6.02E23']] } },
  lexerr: { flow: [['No pattern matches', 'for example  @  or  #'], ['Report the error', 'say the line number'], ['Skip the character', 'this is “panic mode”'], ['Continue', 'find the next token']] }
};

/* ---------- slides ---------- */
pres.addSection({ title: 'Start' });
let s = pres.addSlide({ masterName: 'DARK', sectionTitle: 'Start' });
s.addText('COMPILER CONSTRUCTION  ·  SESSION 4', { x: MX, y: 1.6, w: CW, h: 0.4, fontSize: 16, bold: true, charSpacing: 3, color: C.accent2, margin: 0, isTextBox: true, objectName: 'Course' });
s.addText('Specification of Tokens: Regular Expressions', { placeholder: 'title' });
s.addText('How to write a pattern that has only one meaning', { x: MX, y: 4.35, w: CW, h: 0.5, fontSize: 22, color: C.background2, margin: 0, isTextBox: true, objectName: 'Subtitle' });
s.addText('Week 2  ·  Lexical analysis  ·  Muhammad Tahir Mehmood', { x: MX, y: 6.5, w: CW, h: 0.35, fontSize: 14, color: C.background2, margin: 0, isTextBox: true, objectName: 'Byline' });
s.addNotes(clean(N.intro));

s = content('Objectives', 'After this lecture you can…', 'Start');
points(s, N.obj, 1.95, true);

const SEC = i => i < 6 ? 'Regular expressions' : i < 14 ? 'Patterns for tokens' : 'Errors and limits';
['Regular expressions', 'Patterns for tokens', 'Errors and limits', 'Finish'].forEach(t => pres.addSection({ title: t }));
N.slides.forEach((x, i) => {
  const d = x.demo && DEMO[x.demo], k = x.demo ? 'Step by step' : x.k;
  s = content(k, d && d.h ? d.h : x.h, SEC(i));
  const p = d ? (d.flow ? x.p : '') : x.p, tbl = d && d.tbl ? d.tbl : x.tbl;
  lead(s, p);
  const y = p ? 2.45 : 1.9, hMax = 5.92 - y;
  if (d && d.flow) flow(s, d.flow, 3.1);
  else if (x.test) tester(s, x.test, y, hMax);
  else if (tbl) table(s, tbl, y, hMax);
  else if (x.code) code(s, x.code, y, hMax);
  else if (x.pts) points(s, x.pts, y + 0.25);
  takeaway(s, x.tk);
  s.addNotes(notesOf(x.n));
});

s = content('Be careful', 'Common mistakes', 'Finish');
points(s, N.mistakes.map(m => ['✗', m]), 1.95);
s = content('Summary', 'What to remember', 'Finish');
points(s, N.rev.map(m => ['✓', m]), 1.9);

s = pres.addSlide({ masterName: 'DARK', sectionTitle: 'Finish' });
s.addText('BEFORE NEXT CLASS', { x: MX, y: 1.6, w: CW, h: 0.4, fontSize: 16, bold: true, charSpacing: 3, color: C.accent2, margin: 0, isTextBox: true, objectName: 'Label' });
s.addText('Practice at home', { placeholder: 'title' });
s.addText([{ text: 'Write the pattern for binary strings that start with 1.', options: { bullet: true, breakLine: true } }, { text: 'Test the identifier and number patterns in Python.', options: { bullet: true, breakLine: true } }, { text: 'Start Assignment 1 and read Dragon book section 3.3.', options: { bullet: true } }],
  { x: MX, y: 3.5, w: CW, h: 2.2, fontSize: 22, color: C.background1, paraSpaceAfter: 12, valign: 'top', margin: 0, isTextBox: true, objectName: 'Homework' });

(async () => {
  await pres.writeFile({ fileName: OUT });
  if (APPLY) { const { applyTheme } = require(APPLY); await applyTheme(OUT, THEME); }
  console.log('written', OUT);
})();
