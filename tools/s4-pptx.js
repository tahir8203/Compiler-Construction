/* Builds the Session 4 PowerPoint from tools/s4-simple.js.
   Run: NODE_PATH=<folder with pptxgenjs>/node_modules node tools/s4-pptx.js <out.pptx> [path to apply_theme.js] */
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
const C = pres.SchemeColor, MONO = 'Courier New';
const W = 13.33, MX = 0.7, CW = W - 2 * MX;

const clean = t => String(t == null ? '' : t).replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"');
const FOOT = 'Compiler Construction  ·  Session 4  ·  Regular Expressions';

pres.defineSlideMaster({ title: 'DARK', background: { color: THEME.colors.dk2 },
  objects: [{ placeholder: { options: { name: 'title', type: 'title', x: MX, y: 2.35, w: CW, h: 1.9, fontSize: 44, bold: true, color: C.background1, align: 'left', valign: 'top', margin: 0 }, text: '' } }] });
pres.defineSlideMaster({ title: 'CONTENT', background: { color: 'FFFFFF' },
  objects: [
    { placeholder: { options: { name: 'title', type: 'title', x: MX, y: 0.82, w: CW, h: 0.85, fontSize: 36, bold: true, color: C.text1, align: 'left', valign: 'middle', margin: 0 }, text: '' } },
    { text: { text: FOOT, options: { x: MX, y: 7.02, w: 8, h: 0.3, fontSize: 11, color: C.accent6, margin: 0 } } }
  ],
  slideNumber: { x: W - MX - 0.8, y: 7.02, w: 0.8, h: 0.3, fontSize: 11, color: C.accent6, align: 'right' } });

const notesOf = n => n ? ['SAY: ' + clean(n.say), 'ASK: ' + clean(n.ask), 'ANSWER: ' + clean(n.ans), 'WATCH FOR: ' + clean(n.watch)].join('\n\n') : '';
function content(kicker, title, sec) {
  const s = pres.addSlide({ masterName: 'CONTENT', sectionTitle: sec });
  s.addText(kicker.toUpperCase(), { shape: pres.ShapeType.roundRect, rectRadius: 0.14, x: MX, y: 0.42, w: 0.36 + kicker.length * 0.125, h: 0.34, fill: { color: C.background2 }, color: C.accent1, fontSize: 12, bold: true, charSpacing: 2, align: 'center', valign: 'middle', margin: 0, objectName: 'Kicker' });
  s.addText(clean(title), { placeholder: 'title' });
  return s;
}
const lead = (s, t) => t && s.addText(clean(t), { x: MX, y: 1.72, w: CW, h: 0.78, fontSize: 20, color: C.text1, valign: 'top', margin: 0, isTextBox: true, objectName: 'Lead' });
const takeaway = (s, t) => t && s.addText([{ text: 'Remember:  ', options: { bold: true, color: C.accent3 } }, { text: clean(t), options: { color: C.text1 } }],
  { shape: pres.ShapeType.roundRect, rectRadius: 0.12, x: MX, y: 6.12, w: CW, h: 0.7, fill: { color: C.background2 }, fontSize: 18, valign: 'middle', margin: 14, objectName: 'Takeaway' });

const MONOCOLS = /^(Written|Pattern|Example|Shorthand|Symbol|String|Text|Input|Matches|Regular expression|Text in the program)$/;
function table(s, t, y, hMax) {
  const n = t.r.length, rh = Math.min(0.62, hMax / (n + 1)), fs = n > 5 ? 16 : 18;
  const first = t.h[0].length <= 12 ? 2.6 : 3.4, rest = (CW - first) / (t.h.length - 1);
  const rows = [t.h.map(h => ({ text: clean(h), options: { bold: true, color: C.background1, fill: { color: C.accent1 }, fontSize: fs, valign: 'middle' } }))];
  t.r.forEach((r, i) => rows.push(r.map((c, j) => {
    const txt = clean(c), yes = /^✓/.test(txt), no = /^✗/.test(txt);
    return { text: txt, options: { fontSize: fs, valign: 'middle', bold: j === 0 || yes || no, fontFace: MONOCOLS.test(t.h[j]) && !yes && !no && !/[a-z]{3,},? [a-z]{3,}/.test(txt) ? MONO : undefined,
      color: yes ? C.accent3 : no ? C.accent4 : C.text1, fill: { color: i % 2 ? C.background2 : C.background1 } } };
  })));
  s.addTable(rows, { x: MX, y, w: CW, colW: [first, ...t.h.slice(1).map(() => rest)], rowH: rh, border: { type: 'solid', pt: 0.75, color: 'D5E3E7' }, margin: [0.04, 0.14, 0.04, 0.14], objectName: 'Table' });
}
function code(s, txt, y, hMax) {
  const lines = clean(txt).split('\n'), longest = Math.max(...lines.map(l => l.length));
  const fs = Math.max(14, Math.min(24, Math.floor((CW - 0.9) * 72 / (longest * 0.61)), Math.floor((hMax - 0.5) * 72 / (lines.length * 1.25))));
  const h = Math.min(hMax, lines.length * fs * 1.25 / 72 + 0.55);
  s.addText(lines.map((l, i) => ({ text: l || ' ', options: { breakLine: i < lines.length - 1 } })),
    { shape: pres.ShapeType.roundRect, rectRadius: 0.12, x: MX, y, w: CW, h, fill: { color: C.accent5 }, color: C.background1, fontFace: MONO, fontSize: fs, valign: 'middle', margin: 20, objectName: 'Code' });
}
function points(s, pts, y, numbered) {
  const gap = Math.min(0.95, (6.0 - y) / pts.length);
  pts.forEach((p, i) => {
    const yy = y + i * gap, mark = numbered ? String(i + 1) : clean(p[0]), txt = clean(numbered ? p : p[1]);
    const col = mark === '✓' ? C.accent3 : mark === '✗' ? C.accent4 : C.accent1;
    s.addText(mark === '➡️' ? '→' : mark, { shape: pres.ShapeType.ellipse, x: MX, y: yy, w: 0.56, h: 0.56, fill: { color: col }, color: C.background1, fontSize: 18, bold: true, align: 'center', valign: 'middle', margin: 0, objectName: 'Mark ' + (i + 1) });
    s.addText(txt, { x: MX + 0.8, y: yy - 0.07, w: CW - 0.8, h: 0.7, fontSize: 20, color: C.text1, valign: 'middle', margin: 0, isTextBox: true, objectName: 'Point ' + (i + 1) });
  });
}
function flow(s, steps, y) {
  const g = 0.45, w = (CW - g * (steps.length - 1)) / steps.length;
  steps.forEach((st, i) => {
    const x = MX + i * (w + g);
    s.addText([{ text: String(i + 1), options: { fontSize: 30, bold: true, color: C.accent2, breakLine: true } }, { text: st[0], options: { fontSize: 20, bold: true, color: C.background1, breakLine: true } }, { text: st[1], options: { fontSize: 15, color: C.background2 } }],
      { shape: pres.ShapeType.roundRect, rectRadius: 0.14, x, y, w, h: 2.1, fill: { color: C.accent1 }, align: 'center', valign: 'middle', margin: 8, objectName: 'Step ' + (i + 1) });
    if (i < steps.length - 1) s.addText('→', { x: x + w, y: y + 0.75, w: g, h: 0.6, fontSize: 26, bold: true, color: C.accent6, align: 'center', valign: 'middle', margin: 0, isTextBox: true, objectName: 'Arrow ' + (i + 1) });
  });
}

/* static versions of the three interactive animations */
const DEMO = {
  reops: { h: 'Build a regular expression, step by step', p: 'Alphabet {a, b}. Read each row: what does the expression accept?',
    tbl: { h: ['Regular expression', 'Strings it accepts'], r: [['a | b', 'a, b'], ['(a | b)(a | b)', 'aa, ab, ba, bb'], ['a*', 'ε, a, aa, aaa, …'], ['(a | b)*', 'every string of a and b, also ε'], ['a | a*b', 'a, b, ab, aab, aaab, …']] } },
  regex: { h: 'Build the number pattern, one name at a time', p: 'Each line uses the names defined above it.',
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
  const p = d && d.p ? d.p : x.p, tbl = d && d.tbl ? d.tbl : x.tbl;
  lead(s, p);
  const y = p ? (clean(p).length > 92 ? 2.62 : 2.38) : 1.85, hMax = 5.92 - y;
  if (d && d.flow) flow(s, d.flow, 3.1);
  else if (tbl) table(s, tbl, y, hMax);
  else if (x.code) code(s, x.code, y, hMax);
  else if (x.pts) points(s, x.pts, y + 0.2);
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
s.addText([{ text: 'Write the regular expression for binary strings that start with 1.', options: { bullet: true, breakLine: true } }, { text: 'Test the identifier and number patterns in Python with re.fullmatch.', options: { bullet: true, breakLine: true } }, { text: 'Start Assignment 1 and read Dragon book section 3.3.', options: { bullet: true } }],
  { x: MX, y: 3.5, w: CW, h: 2.2, fontSize: 22, color: C.background1, paraSpaceAfter: 12, valign: 'top', margin: 0, isTextBox: true, objectName: 'Homework' });

(async () => {
  await pres.writeFile({ fileName: OUT });
  if (APPLY) { const { applyTheme } = require(APPLY); await applyTheme(OUT, THEME); }
  console.log('written', OUT);
})();
