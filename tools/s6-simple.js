/* Session 6 for the PowerPoint, written to be as easy as possible (December 2026).
   Same slide kinds as tools/s5-simple.js (dia, run, steps, pts, tbl, code, flow, quiz, caps, lang).
   Every slide: one small idea, an everyday example, a "Remember" line (tk) and a Roman Urdu line (ur). */

/* the tiny relop pieces and the name / number machines, drawn the same way on every slide */
const LT = (y) => ({
  r: 0.45, start: '0', notes: { '2': 'token LE', '4*': 'token LT' },
  states: [['0', 2.4, y], ['1', 6.0, y], ['2', 9.9, y - 0.75, true], ['4*', 9.9, y + 0.75, true]],
  edges: [['0', '1', '<', 0], ['1', '2', '=', 0], ['1', '4*', 'other', 0, 0, 'below']]
});
const NAME = (y, g = [0, 0, 0]) => ({
  r: 0.45, start: '9', notes: { '9': 'start', '10': 'inside the name', '11*': 'token id' },
  states: [['9', 2.6, y], ['10', 6.4, y], ['11*', 10.2, y, true]],
  edges: [['9', '10', 'letter', 0, g[0]], ['10', '10', 'letter, digit', 'up', g[1]], ['10', '11*', 'other', 0, g[2]]]
});
const NUM = (y, g = [0, 0, 0, 0, 0]) => ({
  r: 0.42, start: 'A', notes: { 'A': 'start', 'B': 'whole part', 'C': 'just read .', 'D': 'fraction', 'E*': 'token num' },
  states: [['A', 1.9, y], ['B', 4.4, y], ['C', 6.9, y], ['D', 9.4, y], ['E*', 11.9, y, true]],
  edges: [['A', 'B', 'digit', 0, g[0]], ['B', 'B', 'digit', 'up', g[1]], ['B', 'C', '.', 0, g[2]], ['C', 'D', 'digit', 0, g[2]],
          ['D', 'D', 'digit', 'up', g[3]], ['D', 'E*', 'other', 0, g[4]]]
});

module.exports = {
  num: 6,
  short: 'Scanner Diagrams and Lex',
  title: 'Transition Diagrams and Lex',
  subtitle: 'How a scanner cuts code into tokens, one character at a time',
  week: 'Week 3  ·  Lexical analysis  ·  Muhammad Tahir Mehmood',
  intro: 'Today we draw transition diagrams: small machines that read one token, like <=, count1 or 12.5. We learn to give back one extra character (*), to tell keywords from names, and how the tool Lex writes the whole scanner for us.',
  chips: ['<=', 'count1', '12.5', '*', 'if  or  id?', 'flex scan.l', 'yylex()'],
  obj: [
    'Read a transition diagram and run it on a lexeme.',
    'Say why some states have a * (give one character back).',
    'Tell a keyword like if from a name like iffy.',
    'Trace a number like 12.5 through its diagram.',
    'Name the three parts of a Lex file and Lex’s two rules.'
  ],
  rev: [
    'A transition diagram is a small machine for ONE kind of token.',
    'Double circle = the token is finished: return it.',
    '* = we read one character too many: give it back.',
    'Keywords: put them in the table first, then look every word up.',
    'Spaces are read but never returned as tokens.',
    'Lex: patterns + actions → scanner in C. Longest match first, then the rule written first.'
  ],
  homework: [
    'Trace <> and >x through the relop diagram. Which one gives a character back?',
    'Trace count2; and 3.75; through the name and number diagrams.',
    'Write a Lex rule for the keyword while, and say where it must go.'
  ],
  sections: ['Diagrams', 'Relational operators', 'Names and keywords', 'Numbers and spaces', 'Lex'],
  sectionOf: i => i < 4 ? 0 : i < 8 ? 1 : i < 13 ? 2 : i < 18 ? 3 : 4,
  slides: [
    /* ---------- Diagrams ---------- */
    { k: 'Idea', h: 'What is a transition diagram?', ic: '🗺️',
      pts: [
        ['📋', 'A recipe card for ONE kind of token, like  <=  or a name.'],
        ['⭕', 'Circles are steps. Arrows say which character moves you on.'],
        ['🎯', 'Double circle = the token is finished: hand it to the parser.'],
        ['⛔', 'No arrow for the character? This diagram gives up.']
      ],
      tk: 'Transition diagram = a small DFA for one kind of token.',
      ur: 'Transition diagram ek token parhne ka nuskha hai: har character par ek qadam.',
      n: { say: 'Last session we drew machines that say Yes or No. A scanner needs more: it must say WHICH token it found. A transition diagram is that machine, plus an action on the double circle.', ask: 'What does a double circle mean here?', ans: 'The token is complete: return it.', watch: 'Arrows carry characters. Token names go on the double circles, not on arrows.' } },

    { k: 'Example', h: 'A tiny diagram for  <=', ic: '🔍',
      p: 'Three circles. Two arrows. One token.',
      dia: { r: 0.5, start: '0', notes: { '0': 'start', '1': 'saw <', '2': 'token LE' },
        states: [['0', 2.6, 3.95], ['1', 6.4, 3.95], ['2', 10.2, 3.95, true]],
        edges: [['0', '1', '<', 0, 1], ['1', '2', '=', 0, 2]] },
      tk: 'Read <, then read =, reach the double circle → return the token LE (less or equal).',
      ur: 'Pehle <, phir = parho, double circle aa gaya: token LE wapas karo.',
      n: { say: 'Draw it on the board. Walk your finger: start at 0, read <, go to 1, read =, go to 2. 2 is a double circle, so the token is done.', ask: 'What is LE short for?', ans: 'Less than or Equal.', watch: 'Say the characters aloud while moving your finger.' } },

    { k: 'Animation', h: 'Run it on  <=', ic: '▶️',
      run: { dia: { r: 0.5, start: '0', states: [['0', 2.6, 4.15], ['1', 6.4, 4.15], ['2', 10.2, 4.15, true]],
        edges: [['0', '1', '<', 0], ['1', '2', '=', 0]] }, input: '<=', path: ['0', '1', '2'], ok: true, text: '✓ Token: ⟨relop, LE⟩' },
      tk: 'One character → one arrow. Double circle at the end → return the token.',
      ur: 'Har character par ek teer. Aakhir mein double circle: token tayyar.',
      n: { say: 'Ask before each click: where does the ring go now?', ask: 'What if the input is <x?', ans: 'After <, there is no arrow for x. That needs a new idea: the next slide.', watch: 'Point at the input letter that is being read.' } },

    { k: 'Idea', h: 'Sometimes we read one too many', ic: '↩️',
      pts: [
        ['🏏', 'Cricket score on the radio: you hear “1”… and wait. Is it 1 or 12?'],
        ['👂', 'The next word is “wicket”, so the score was just 1.'],
        ['↩️', 'The scanner is the same: to know  <  is finished, it must look at the NEXT character.'],
        ['⭐', 'If that character does not belong, give it back. We mark this with a  *.']
      ],
      tk: '* on a circle = “I read one character too many: give it back for the next token.”',
      ur: '* ka matlab: aik character zyada parh liya, usay wapas kar do.',
      n: { say: 'Write a<b on the board. Put a finger on <. To know the token is only <, the scanner must read b. b is not part of this token, so the finger moves back one place. That is called retract.', ask: 'Why do we not just stop at <?', ans: 'Because <= and <> also start with <. We must look at the next character.', watch: 'Book word: retract. Our word: give back.' } },

    /* ---------- Relational operators ---------- */
    { k: 'Animation', h: 'Run it on  <x', ic: '⭐',
      run: { dia: LT(3.8), input: '<x', path: ['0', '1', '4*'], ok: true, text: '✓ ⟨relop, LT⟩, then give x back' },
      tk: 'x is not = so we go to 4*. The * says: give x back. It starts the next token.',
      ur: 'x, = nahi hai, is liye 4* par gaye. * kehta hai: x wapas do, yeh agla token hai.',
      n: { say: 'other means: any character that has no other arrow. From 1, x is other, so we reach 4*. Return LT and move the finger back to x.', ask: 'What token will x become?', ans: 'An id (a name), on the next call.', watch: 'State 2 (LE) has no star: we did not read too far.' } },

    { k: 'Concept', h: 'Give back, step by step', ic: '👆',
      p: 'Input:  a < b   (a was already returned as a name)',
      steps: [
        'The finger is on <. Read it: go to state 1.',
        'Read b. b is not = and not >, so it is “other”: go to 4*.',
        'The * says: move the finger back by one. It is on b again.',
        'Return ⟨relop, LT⟩. The next token starts at b.'
      ],
      tk: 'Give back = move the reading finger back one place.',
      ur: 'Parhne wali ungli ko aik qadam peeche le jao.',
      n: { say: 'The finger is called the forward pointer in the book. Do this with your hand on the board.', ask: 'How many characters do we give back?', ans: 'Exactly one.', watch: 'Students forget to start the next token at b.' } },

    { k: 'Example', h: 'All relational operators in one table', ic: '🧮',
      tbl: { h: ['You type', 'Path in the diagram', 'Token', 'Give back?'], r: [
        ['<', '0 → 1 → 4*', 'LT  (less than)', 'yes ⭐'],
        ['<=', '0 → 1 → 2', 'LE  (less or equal)', 'no'],
        ['<>', '0 → 1 → 3', 'NE  (not equal)', 'no'],
        ['=', '0 → 5', 'EQ  (equal)', 'no'],
        ['>', '0 → 6 → 8*', 'GT  (greater than)', 'yes ⭐'],
        ['>=', '0 → 6 → 7', 'GE  (greater or equal)', 'no']
      ] },
      tk: 'Only LT and GT need a give back: we had to peek at the next character.',
      ur: 'Sirf LT aur GT mein aik character wapas dena parta hai.',
      n: { say: 'This is the full relop diagram from the book, written as a table. States 4 and 8 have a star.', ask: 'Why does = (state 5) have no star?', ans: 'Nothing can follow = in this diagram, so we never read too far.', watch: 'In this book language, <> means not equal.' } },

    { k: 'Quiz', h: 'Your turn: relational operators', ic: '🙋',
      quiz: [
        ['Input  >=  : which token?', 'GE, no give back'],
        ['Input  >5  : which token?', 'GT, then give 5 back'],
        ['Input  <>  : which token?', 'NE (not equal)'],
        ['Which states have a  * ?', '4 and 8'],
      ],
      tk: 'Look at the character AFTER the first one: it decides the token.',
      ur: 'Pehle khud socho, phir click karke jawab dekho.',
      n: { say: 'Give 20 seconds per question.', ask: 'Who got all four?', ans: '—', watch: 'For >5, the 5 becomes a number token next.' } },

    /* ---------- Names and keywords ---------- */
    { k: 'Animation', h: 'The diagram for names', ic: '🔤', lang: 'letter ( letter | digit )*',
      dia: NAME(3.95, [1, 2, 3]),
      caps: ['Start in 9. A name must begin with a letter.', 'Click 1 – the first letter takes us to 10.', 'Click 2 – letters and digits keep us in 10 (the loop).', 'Click 3 – anything else ends the name: 11*, give it back.'], capY: 5.0, capW: 11.9,
      tk: 'Name diagram: letter first, then any letters or digits. The first “other” ends it.',
      ur: 'Naam pehle letter se shuru hota hai, phir letters ya digits. Koi aur cheez aaye to naam khatam.',
      n: { say: 'count1, x, total2 are names. 2x is not: it starts with a digit.', ask: 'Why does 11 have a star?', ans: 'We only know the name ended by reading one more character, like a space or ;.', watch: 'Book numbers: states 9, 10, 11.' } },

    { k: 'Animation', h: 'Run it on  x2;', ic: '▶️',
      run: { dia: NAME(4.2), input: 'x2;', path: ['9', '10', '10', '11*'], ok: true, text: '✓ ⟨id, x2⟩, then give ; back' },
      tk: 'x → 10, 2 → stay in 10, ; → 11*. Return the name x2 and give ; back.',
      ur: 'x2 naam hai. ; naam ka hissa nahi, is liye wapas.',
      n: { say: 'Same as relop: the last character is only looked at, then given back.', ask: 'What happens to ; next?', ans: 'It is read again as its own token.', watch: 'Point at each input letter while the ring moves.' } },

    { k: 'Idea', h: 'Problem:  if  looks like a name', ic: '🤔',
      pts: [
        ['🔤', 'i is a letter, f is a letter. The name diagram accepts  if  too!'],
        ['🔑', 'But  if  is a keyword (a reserved word). It is not a variable name.'],
        ['🪪', 'Like the word “Doctor”: it looks like a name, but it is a title.'],
        ['❓', 'So how does the scanner say keyword  if  and not  ⟨id, if⟩ ?']
      ],
      tk: 'Keywords (if, else, while) look exactly like names. We need one more step.',
      ur: 'if, else, while bhi naam jaise dikhte hain, magar yeh keywords hain.',
      n: { say: 'Write if and iffy on the board. Both pass the name diagram.', ask: 'Can a programmer use if as a variable name?', ans: 'No. It is reserved.', watch: 'Reserved word = keyword.' } },

    { k: 'Concept', h: 'The fix: put keywords in the table first', ic: '📒',
      steps: [
        'Before reading any code, put  if, else, while … in the symbol table, marked “keyword”.',
        'Read a word with the name diagram as usual.',
        'Look the word up in the table.',
        'Found as a keyword → return that keyword. Not found → it is a name: return ⟨id⟩.'
      ],
      tk: 'Same diagram for keywords and names. The table lookup decides which one it is.',
      ur: 'Keywords pehle se table mein rakho. Word dhoondo: mila to keyword, warna naam.',
      n: { say: 'This is the easy method from the book. The other method is a separate diagram for every keyword, but then the order matters.', ask: 'Why is this easy to change?', ans: 'To add a keyword, just add it to the table.', watch: 'The table lookup happens at the double circle.' } },

    { k: 'Example', h: 'Keyword or name?', ic: '🔑',
      tbl: { h: ['Word read', 'In the table?', 'Token'], r: [
        ['if', 'yes, as a keyword', 'IF  (keyword)'],
        ['while', 'yes, as a keyword', 'WHILE  (keyword)'],
        ['count', 'no', '⟨id, count⟩'],
        ['iffy', 'no  (whole word is iffy)', '⟨id, iffy⟩']
      ] },
      tk: 'We look up the WHOLE word. iffy is not if, so it is a name.',
      ur: 'Poora word dekho: iffy, if nahi hai, is liye yeh naam hai.',
      n: { say: 'The name diagram reads the whole word first, then we look it up.', ask: 'Is Int a keyword in C?', ans: 'No. C is case-sensitive: only int is.', watch: 'Do not stop at the first two letters of iffy.' } },

    /* ---------- Numbers and spaces ---------- */
    { k: 'Idea', h: 'A number has up to three parts', ic: '🔢',
      tbl: { w: [0.5, 0.22, 0.28], h: ['Part', 'Example', 'Needed?'], r: [
        ['Whole part: digits', '12', 'always'],
        ['Fraction: a dot and digits', '.5', 'optional'],
        ['Exponent: E, a sign, digits', 'E+3', 'optional']
      ] },
      tk: 'So 12, 12.5 and 12.5E+3 are all numbers. E+3 means “× 1000”.',
      ur: 'Number mein teen hisse: poora hissa (zaroori), point wala hissa aur E wala hissa (marzi).',
      n: { say: 'Pattern from the book: digit+ (. digit+)? (E (+|-)? digit+)?  The ? means optional.', ask: 'Is .5 a number in this language?', ans: 'No. It must start with a digit: write 0.5.', watch: 'Next slide draws only the first two parts; the E part works the same way.' } },

    { k: 'Animation', h: 'Run it on  12.5;', ic: '▶️',
      run: { dia: NUM(4.25), input: '12.5;', path: ['A', 'B', 'B', 'C', 'D', 'E*'], ok: true, text: '✓ ⟨num, 12.5⟩, give ; back' },
      tk: '1, 2 → whole part. . → C. 5 → fraction. ; → done, give it back.',
      ur: '12 poora hissa, . ke baad 5, aur ; par number khatam.',
      n: { say: 'Same pattern again: loops collect digits, and the first other character ends the token and is given back.', ask: 'What if the input is 12; ?', ans: 'From B, ; ends the number too (12 is a number). The full diagram has that arrow as well.', watch: 'This slide shows a simplified diagram, without the E part.' } },

    { k: 'Quiz', h: 'Your turn: numbers', ic: '🙋',
      quiz: [
        ['Is  42  a number?', 'Yes: whole part only'],
        ['Is  3.14  a number?', 'Yes: whole part + fraction'],
        ['Is  6E2  a number?', 'Yes: 6 × 100 = 600'],
        ['Is  .5  a number here?', 'No: must start with a digit']
      ],
      tk: 'A number always starts with a digit. The dot part and E part are extras.',
      ur: 'Number hamesha digit se shuru hota hai.',
      n: { say: 'Let students answer aloud.', ask: 'Write 0.005 with E.', ans: '5E-3.', watch: 'The sign after E is optional.' } },

    { k: 'Concept', h: 'Spaces: read, but never returned', ic: '␣',
      pts: [
        ['📖', 'Blanks, tabs and new lines only separate tokens.'],
        ['🙈', 'The scanner reads them and throws them away: no token.'],
        ['🗣️', 'Like reading a sentence aloud: you pause at spaces but do not say “space”.'],
        ['🧪', 'x   =   1   gives three tokens:  ⟨id, x⟩   ⟨=⟩   ⟨num, 1⟩.']
      ],
      tk: 'Whitespace is recognised and skipped. The parser never sees it.',
      ur: 'Spaces sirf tokens ko alag karte hain. Scanner unhein chhor deta hai.',
      n: { say: 'Many spaces or one: the same three tokens.', ask: 'Are comments returned?', ans: 'No. Like spaces, they are skipped.', watch: 'Spaces inside a string "a b" are different: they are part of the string.' } },

    { k: 'Concept', h: 'The first character picks the diagram', ic: '🚦',
      tbl: { h: ['First character', 'Which diagram', 'Example'], r: [
        ['space, tab, new line', 'whitespace (skip)', '␣␣'],
        ['&lt;  =  &gt;', 'relational operator', '<='],
        ['a letter', 'name, then keyword check', 'count1 / if'],
        ['a digit', 'number', '12.5'],
        ['anything else', 'error: no diagram fits', '@']
      ] },
      tk: 'The scanner looks at the first character and follows that diagram.',
      ur: 'Pehla character dekh kar scanner sahi diagram chunta hai.',
      n: { say: 'This is how the diagrams join into one scanner. It loops: skip spaces, pick a diagram, return a token, repeat.', ask: 'Which diagram for 7up?', ans: 'Number: it starts with 7. It returns 7, then up is a name.', watch: 'Errors: report and skip the bad character.' } },

    /* ---------- Lex ---------- */
    { k: 'Idea', h: 'Lex: a tool that writes the scanner', ic: '🤖',
      pts: [
        ['✍️', 'You write the patterns and what to do for each one.'],
        ['⚙️', 'Lex (or Flex) turns them into a scanner in C, for free.'],
        ['🧵', 'Like a tailor: you give your measurements, the tailor sews the suit.']
      ],
      tk: 'Lex: patterns + actions in, a ready scanner (C code) out.',
      ur: 'Lex ko patterns aur kaam batao, woh poora scanner C mein bana deta hai.',
      n: { say: 'Drawing every diagram by hand is slow. Lex does it from regular expressions, using the NFA → DFA steps from Session 5.', ask: 'What is Flex?', ans: 'A free, faster version of Lex.', watch: 'Lex makes the scanner; it does not run your program.' } },

    { k: 'Summary', h: 'From your file to a running scanner', ic: '🛠️',
      flow: [['scan.l', 'your rules'], ['flex scan.l', 'makes lex.yy.c'], ['gcc lex.yy.c', 'makes ./scan'], ['./scan < test.txt', 'prints tokens']],
      tk: 'Three commands: flex, then gcc, then run.',
      ur: 'Teen commands: flex, gcc, phir program chalao.',
      n: { say: 'Write the three commands on the board.', ask: 'Which file does flex make?', ans: 'lex.yy.c, which holds the function yylex().', watch: 'On some systems add -lfl to gcc.' } },

    { k: 'Example', h: 'A small Lex file', ic: '📄',
      code: `digit   [0-9]
letter  [a-zA-Z]
%%
"if"                         { printf("IF\\n"); }
{letter}({letter}|{digit})*  { printf("ID\\n"); }
{digit}+                     { printf("NUM\\n"); }
[ \\t\\n]                       { /* skip spaces */ }
%%
int main() { yylex(); return 0; }`,
      tk: 'Each rule:  pattern  { what to do }. The  %%  lines split the file into three parts.',
      ur: 'Har rule: pattern aur uske saath { kaam }. %% file ko teen hisson mein baant-ta hai.',
      n: { say: 'Read it top to bottom. Part 1 names digit and letter. Part 2 has four rules. Part 3 has main, which calls yylex().', ask: 'Which rule skips spaces?', ans: 'The last rule: its action is empty.', watch: 'Rule order matters: the next slides show why "if" is first.' } },

    { k: 'Concept', h: 'The three parts of a Lex file', ic: '🧩',
      tbl: { h: ['Part', 'What goes there', 'In our file'], r: [
        ['1  Declarations', 'short names for patterns (and C includes)', 'digit  [0-9]'],
        ['%%', 'divider', ''],
        ['2  Rules', 'pattern  { action }', '{digit}+  { printf("NUM") }'],
        ['%%', 'divider', ''],
        ['3  User code', 'your own C functions, like main', 'main() calls yylex()']
      ] },
      tk: 'Declarations  %%  Rules  %%  User code.',
      ur: 'Pehle declarations, phir rules, phir apna C code. Beech mein %%.',
      n: { say: 'An exam favourite: name the three parts and what goes in each.', ask: 'Which part is the most important?', ans: 'Part 2, the rules.', watch: 'Part 3 may be empty if you link the Lex library.' } },

    { k: 'Example', h: 'Run it on:  if x1 42', ic: '▶️',
      tbl: { h: ['Text read', 'Rule that matched', 'Printed'], r: [
        ['if', '"if"', 'IF'],
        ['space', '[ \\t\\n]', '(nothing)'],
        ['x1', 'letter (letter|digit)*', 'ID'],
        ['space', '[ \\t\\n]', '(nothing)'],
        ['42', '{digit}+', 'NUM']
      ] },
      tk: 'Lex reads left to right, finds the matching rule and runs its action.',
      ur: 'Lex baayen se daayen parhta hai aur har hisse ke liye uska rule chalata hai.',
      n: { say: 'Run the file in class if you can: flex, gcc, then type the line.', ask: 'What if the input has @ ?', ans: 'No rule matches. Lex copies it to the output; real scanners add an error rule.', watch: 'Spaces print nothing because the action is empty.' } },

    { k: 'Concept', h: 'Two patterns match? Two simple rules', ic: '⚖️',
      steps: [
        'Rule 1 – longest match wins.  iffy  is one ID, not IF + fy.  <=  is one token, not < and =.',
        'Rule 2 – same length? The rule written FIRST wins.  if  matches "if" and the name rule: "if" is first → IF.',
        'So in a Lex file, always write keyword rules ABOVE the name rule.'
      ],
      tk: 'Longest match first. Tie → the earlier rule. So keywords go ABOVE the name rule.',
      ur: 'Sab se lamba match jeet-ta hai. Barabar ho to jo rule pehle likha, woh jeet-ta hai.',
      n: { say: 'These two rules solve the keyword problem in Lex without any table.', ask: 'What if we put the name rule above "if"?', ans: 'if would always come out as ID. The keyword rule would never win.', watch: 'Rule order is the most common Lex mistake.' } },

    { k: 'Quiz', h: 'Your turn: Lex', ic: '🙋',
      quiz: [
        ['Input  ifx : IF or ID?', 'ID: longest match'],
        ['Input  if : why IF and not ID?', 'Same length: "if" rule is first'],
        ['>=  : one token or two?', 'One: longest match'],
        ['Which part holds main()?', 'Part 3: user code']
      ],
      tk: 'Longest match, then first rule. Those two rules answer every conflict.',
      ur: 'Do usool yaad rakho: lamba match, phir pehla rule.',
      n: { say: 'Let pairs discuss for one minute.', ask: 'Which part holds digit [0-9]?', ans: 'Part 1: declarations.', watch: 'ifx is not if followed by x.' } },

    { k: 'Summary', h: 'How Lex works inside', ic: '🔁',
      flow: [['Your patterns', 'regular expressions'], ['NFA', 'four blocks'], ['DFA', 'baskets'], ['lex.yy.c', 'yylex() in C']],
      tk: 'Lex uses exactly the steps from Session 5: pattern → NFA → DFA → code.',
      ur: 'Lex wohi kaam karta hai jo Session 5 mein seekha: pattern se NFA, NFA se DFA, phir C code.',
      n: { say: 'Connect today to last week: the transition diagrams we drew by hand are what Lex builds automatically.', ask: 'Which step removes the guessing?', ans: 'NFA → DFA.', watch: 'Keep this slide up while students copy it.' } }
  ]
};

