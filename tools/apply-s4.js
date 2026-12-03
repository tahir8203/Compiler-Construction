/* Writes the simple Session 4 (tools/s4-simple.js) into assets/sessions/part1.js. Run from the site folder: node tools/apply-s4.js */
const fs = require('fs'), path = require('path');
const N = require('./s4-simple.js');
const f = path.join(__dirname, '..', 'assets', 'sessions', 'part1.js');
const L = fs.readFileSync(f, 'utf8').split('\n');
const a = L.findIndex(x => /^\{ id:4,/.test(x)), b = L.findIndex(x => /^\{ id:5,/.test(x));
if (a < 0 || b < 0) throw new Error('session 4 not found');
const js = v => JSON.stringify(v);
const find = re => { const i = L.findIndex((x, k) => k > a && k < b && re.test(x)); if (i < 0) throw new Error('missing ' + re); return i; };
['intro', 'obj', 'mistakes', 'rev'].forEach(k => { const i = find(new RegExp('^  ' + k + ':')); if (!/,\s*$/.test(L[i])) throw new Error(k + ' is not one line'); L[i] = '  ' + k + ':' + js(N[k]) + ','; });
if (!L.some((x, k) => k > a && k < b && /^  build:true,/.test(x))) L.splice(find(/^  intro:/), 0, '  build:true,');
if (!L.some((x, k) => k > a && k < b && /^  lean:true,/.test(x))) L.splice(find(/^  intro:/), 0, '  lean:true,');
const s0 = find(/^  slides:\[/); let s1 = s0; while (!/^  \],/.test(L[s1])) s1++;
L.splice(s0, s1 - s0 + 1, '  slides:[', ...N.slides.map((s, i) => '    ' + js(s) + (i < N.slides.length - 1 ? ',' : '')), '  ],');
fs.writeFileSync(f, L.join('\n'));
console.log('Session 4 written:', N.slides.length, 'slides');
