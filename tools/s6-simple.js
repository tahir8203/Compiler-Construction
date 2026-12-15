/* Session 6 for the PowerPoint, written to be as easy as possible (December 2026).
   Same slide kinds as tools/s5-simple.js (dia, run, steps, pts, tbl, code, flow, quiz, caps, lang).
   Every slide: one small idea, an everyday example, a "Remember" line (tk) and a Roman Urdu line (ur). */

/* the tiny relop pieces and the name / number machines, drawn the same way on every slide */
const LT = (y, g = [0, 0, 0]) => ({
  r: 0.42, start: '0', noteSide: 'right', notes: { '0': 'start', '1': 'saw <', '2': 'token LE  ( <= )', '3': 'token NE  ( <> )', '4*': 'token LT  ( < )' },
  states: [['0', 2.4, y], ['1', 6.0, y], ['2', 9.6, y - 0.95, true, g[0]], ['3', 9.6, y, true, g[1]], ['4*', 9.6, y + 0.95, true, g[2]]],
  edges: [['1', '2', '=', 0, g[0]], ['1', '3', '>', 0, g[1]], ['1', '4*', 'other', 0, g[2], 'below'], ['0', '1', '<', 0]]
});
const GT = (y, g = [0, 0, 0]) => ({
  r: 0.45, start: '0', notes: { '0': 'start', '6': 'saw >', '7': 'token GE', '8*': 'token GT' },
  states: [['0', 2.4, y], ['6', 6.0, y, false, g[0]], ['7', 9.9, y - 0.75, true, g[1]], ['8*', 9.9, y + 0.75, true, g[2]]],
  edges: [['0', '6', '>', 0, g[0]], ['6', '7', '=', 0, g[1]], ['6', '8*', 'other', 0, g[2], 'below']]
});
/* number machine with the short cut B → E* (a number without a dot, like 42) */
const NUM2 = (y) => ({
  r: 0.42, start: 'A',
  states: [['A', 1.9, y], ['B', 4.4, y], ['C', 6.9, y], ['D', 9.4, y], ['E*', 11.9, y, true]],
  edges: [['A', 'B', 'digit', 0], ['B', 'B', 'digit', 'up'], ['B', 'C', '.', 0], ['C', 'D', 'digit', 0],
          ['D', 'D', 'digit', 'up'], ['D', 'E*', 'other', 0], ['B', 'E*', 'other', -0.55]]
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
  sectionOf: i => module.exports.slides.slice(0, i + 1).filter(x => x.sec).length - 1,
  slides: [
    /* ---------- Diagrams ---------- */
    { sec: true, k: 'Idea', h: 'What does a scanner do?', ic: '✂️',
      p: 'Input:   if  x1  <=  42',
      tbl: { w: [0.3, 0.32, 0.38], h: ['Piece of text', 'Token', 'In simple words'], r: [
        ['if', 'IF', 'a keyword (reserved word)'],
        ['x1', '⟨id, x1⟩', 'a name, made by the programmer'],
        ['&lt;=', '⟨relop, LE⟩', 'less than or equal'],
        ['42', '⟨num, 42⟩', 'a number']
      ] },
      tk: 'The scanner cuts the code into tokens, like cutting a sentence into words.',
      ur: 'Scanner code ko tokens mein kaat-ta hai, jaise jumle ko alfaaz mein.',
      n: { say: 'Read the line aloud slowly: if … x1 … less-or-equal … 42. You just did what a scanner does. Today: HOW it knows where each piece ends.', ask: 'How many tokens are in  if x1 <= 42 ?', ans: 'Four. The spaces are not tokens.', watch: 'Piece of text = lexeme (book word).' } },

    { k: 'Idea', h: 'What is a transition diagram?', ic: '🗺️',
      pts: [
        ['📋', 'A recipe card for ONE kind of token, like  <=  or a name.', 'Aik nuskha jo sirf aik qisam ka token parhta hai, jaise <= ya koi naam.'],
        ['⭕', 'Circles are steps. Arrows say which character moves you on.', 'Circle aik qadam hai. Teer batata hai kaunsa character aage le jaye ga.'],
        ['🎯', 'Double circle = the token is finished: hand it to the parser.', 'Double circle aa gaya to token mukammal: parser ko de do.'],
        ['⛔', 'No arrow for the character? This diagram gives up.', 'Character ke liye teer hi nahi? To yeh diagram haar maan leta hai.']
      ],
      tk: 'Transition diagram = a small DFA for one kind of token.',
      ur: 'Transition diagram ek token parhne ka nuskha hai: har character par ek qadam.',
      n: { say: 'Last session we drew machines that say Yes or No. A scanner needs more: it must say WHICH token it found. A transition diagram is that machine, plus an action on the double circle.', ask: 'What does a double circle mean here?', ans: 'The token is complete: return it.', watch: 'Arrows carry characters. Token names go on the double circles, not on arrows.' } },

    { k: 'Concept', h: 'The five parts of a diagram', ic: '🧩',
      tbl: { w: [0.16, 0.26, 0.58], h: ['Shape', 'Name', 'What it means'], r: [
        ['○', 'circle (state)', 'one step: “where am I now?”'],
        ['start →', 'start arrow', 'always begin here'],
        ['→  a', 'arrow with a character', 'read this character and move along the arrow'],
        ['◎', 'double circle', 'the token is finished: return it'],
        ['*', 'star', 'we read one character too many: give it back']
      ] },
      tk: 'Circle = step, arrow = read a character, double circle = token done, * = give one back.',
      ur: 'Circle qadam hai, teer character parhta hai, double circle par token mukammal, * par aik character wapas.',
      n: { say: 'Point to each shape on the board as you read the row.', ask: 'Which shape tells us the token is finished?', ans: 'The double circle.', watch: 'The star is written inside the circle, next to the number, like 4*.' } },

    { k: 'Example', h: 'An everyday diagram: a lock with the code 12', ic: '🔐',
      p: 'Press 1, then 2. Only then does the lock open.',
      dia: { r: 0.5, start: '0', notes: { '0': 'locked', '1': 'got 1', '2': 'open!' },
        states: [['0', 2.6, 3.95], ['1', 6.4, 3.95, false, 1], ['2', 10.2, 3.95, true, 2]],
        edges: [['0', '1', '1', 0, 1], ['1', '2', '2', 0, 2]] },
      tk: 'Right characters in the right order → you reach the double circle. A scanner works the same way.',
      ur: 'Sahi characters sahi tarteeb mein: double circle aa jata hai. Scanner bhi aise hi kaam karta hai.',
      n: { say: 'Click twice: press 1, the lock moves to state 1; press 2, it opens. Now replace 1 and 2 with < and = and you have the next slide.', ask: 'What if you press 2 first?', ans: 'There is no arrow for 2 from state 0, so the lock stays shut: this diagram gives up.', watch: 'Students like this one: let one of them “press” the buttons.' } },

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
        ['🏏', 'Cricket score on the radio: you hear “1”… and wait. Is it 1 or 12?', 'Radio par score: aap ne "1" suna aur ruk gaye. 1 hai ya 12?'],
        ['👂', 'The next word is “wicket”, so the score was just 1.', 'Agla lafz "wicket" aaya, to score sirf 1 tha.'],
        ['↩️', 'The scanner is the same: to know  <  is finished, it must look at the NEXT character.', 'Scanner bhi aisa hi hai: < khatam hua ya nahi, yeh agla character dekh kar pata chalta hai.'],
        ['⭐', 'If that character does not belong, give it back. We mark this with a  *.', 'Agar woh character is token ka nahi, to wapas kar do. Is ka nishan * hai.']
      ],
      tk: '* on a circle = “I read one character too many: give it back for the next token.”',
      ur: '* ka matlab: aik character zyada parh liya, usay wapas kar do.',
      n: { say: 'Write a<b on the board. Put a finger on <. To know the token is only <, the scanner must read b. b is not part of this token, so the finger moves back one place. That is called retract.', ask: 'Why do we not just stop at <?', ans: 'Because &lt;= and &lt;&gt; also start with &lt;. We must look at the next character.', watch: 'Book word: retract. Our word: give back.' } },

    /* ---------- Relational operators ---------- */
    { sec: true, k: 'Animation', h: 'After  &lt;  there are three roads', ic: '🛣️',
      dia: LT(3.35, [1, 2, 3]),
      caps: ['Start in 0. Read  <  and go to 1. Now look at the NEXT character.', 'Click 1 – next is  = : go to 2. Token LE  ( <= ). Nothing to give back.', 'Click 2 – next is  &gt; : go to 3. Token NE  ( &lt;&gt;  means not equal). Nothing to give back.', 'Click 3 – anything else: go to 4*. Token LT  ( < ). Give that character back.'], capY: 5.0, capW: 11.9,
      tk: 'Numbers are just names of circles. After &lt; :   =  → 2,    &gt;  → 3,    other → 4*.',
      ur: 'Numbers sirf circles ke naam hain. &lt; ke baad teen raaste; sirf 4* par aik character wapas.',
      n: { say: 'This is the full &lt; part of the book diagram: states 0, 1, 2, 3, 4. State 5 is for = alone, and 6, 7, 8 are for the &gt; side. Click once per road.', ask: 'Why do 2 and 3 have no star?', ans: 'Their second character (= or >) belongs to the token, so we did not read too far.', watch: 'Students ask “where is state 3?”: it is the <> (not equal) road.' } },

    { k: 'Animation', h: 'Run it on  <x', ic: '⭐',
      run: { dia: LT(3.75), input: '<x', path: ['0', '1', '4*'], ok: true, text: '✓ ⟨relop, LT⟩, then give x back' },
      tk: 'x is not = so we go to 4*. The * says: give x back. It starts the next token.',
      ur: 'x, = nahi hai, is liye 4* par gaye. * kehta hai: x wapas do, yeh agla token hai.',
      n: { say: 'other means: any character that has no other arrow. From 1, x is other, so we reach 4*. Return LT and move the finger back to x.', ask: 'What token will x become?', ans: 'An id (a name), on the next call.', watch: 'State 2 (LE) has no star: we did not read too far.' } },

    { k: 'Concept', h: 'Give back, step by step', ic: '👆',
      p: 'Input:  a < b   (a was already returned as a name)',
      steps: [
        ['The finger is on  < . Read it: go to state 1.', 'Ungli < par hai. Usay parho aur state 1 par jao.'],
        ['Read b. b is not  =  and not  &gt; , so it is “other”: go to 4*.', 'b parho. b na = hai na >, is liye "other": 4* par jao.'],
        ['The * says: move the finger back by one. It is on b again.', '* kehta hai: ungli aik qadam peeche. Ungli phir b par hai.'],
        ['Return ⟨relop, LT⟩. The next token starts at b.', 'LT wapas karo. Agla token b se shuru hoga.']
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

    { k: 'Concept', h: 'Why does the  &gt;  side start at 6?', ic: '🔢',
      p: 'All the small diagrams are parts of ONE big scanner, so every circle gets its own number.',
      tbl: { w: [0.2, 0.38, 0.42], h: ['State numbers', 'Used for', 'Why these numbers?'], r: [
        ['0', 'the start of  &lt;  =  &gt;', 'one start circle for all of them'],
        ['1, 2, 3, 4', 'the  &lt;  side', 'already used on slide 10'],
        ['5', '=  alone', 'the next free number'],
        ['6, 7, 8', 'the  &gt;  side', 'the next free numbers'],
        ['9, 10, 11', 'names (coming next)', 'we keep counting'],
        ['A, B, C, D, E', 'numbers (later)', 'letters, so they never mix with 0 – 11']
      ] },
      tk: 'Like roll numbers in a class: no two circles share a number.',
      ur: 'Jaise roll number: 1 se 5 pehle hi istemal ho chuke, is liye &gt; wali taraf ko 6, 7, 8 mile.',
      n: { say: 'Students ask why the > side does not start at 1. Because 1–4 already belong to the < side and 5 to =. In the book all relop states sit in ONE picture, numbered 0 to 8.', ask: 'If we added a new diagram after names, which number would it start at?', ans: '12, the next free number.', watch: 'The numbers carry no meaning. They are only names, so they must not repeat.' } },

    { k: 'Animation', h: 'The  &gt;  side works the same way', ic: '🔁',
      dia: GT(3.35, [1, 2, 3]),
      caps: ['Start in 0. (1 – 4 are the  &lt;  side and 5 is  = , so the  &gt;  side uses 6, 7, 8.)', 'Click 1 – read  >  and go to 6.', 'Click 2 – if the next character is  = , go to 7: token GE.', 'Click 3 – any other character: go to 8*, token GT, give that character back.'], capY: 5.02, capW: 11.9,
      tk: '>=  → GE (no give back).   >  followed by anything else → GT, and give that character back.',
      ur: '> ke baad = aaye to GE. Koi aur character aaye to GT, aur woh character wapas.',
      n: { say: 'It is a mirror of the < side. Compare it with the <x slide.', ask: 'Which state has the star here?', ans: '8.', watch: 'Book numbers: 6, 7, 8.' } },

    { k: 'Animation', h: 'Run it on  &gt;5', ic: '▶️',
      run: { dia: GT(3.8), input: '>5', path: ['0', '6', '8*'], ok: true, text: '✓ ⟨relop, GT⟩, then give 5 back' },
      tk: '5 is not = , so we go to 8*. Return GT and give 5 back: 5 becomes a number token next.',
      ur: '5, = nahi hai, is liye 8* par gaye. GT wapas karo aur 5 ko agle token ke liye chhor do.',
      n: { say: 'Same steps as <x. Ask the class to predict the ring before each click.', ask: 'What will 5 become?', ans: '⟨num, 5⟩.', watch: 'Students sometimes say >5 is one token. It is two: > and 5.' } },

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
    { sec: true, k: 'Animation', h: 'The diagram for names', ic: '🔤', lang: 'letter ( letter | digit )*',
      dia: NAME(3.95, [1, 2, 3]),
      caps: ['Start in 9 (0 – 8 are already used by  &lt; = &gt; ). A name must begin with a letter.', 'Click 1 – the first letter takes us to 10.', 'Click 2 – letters and digits keep us in 10 (the loop).', 'Click 3 – anything else ends the name: 11*, give it back.'], capY: 5.0, capW: 11.9,
      tk: 'Name diagram: letter first, then any letters or digits. The first “other” ends it.',
      ur: 'Naam pehle letter se shuru hota hai, phir letters ya digits. Koi aur cheez aaye to naam khatam.',
      n: { say: 'count1, x, total2 are names. 2x is not: it starts with a digit.', ask: 'Why does 11 have a star?', ans: 'We only know the name ended by reading one more character, like a space or ;.', watch: 'Book numbers: states 9, 10, 11.' } },

    { k: 'Animation', h: 'Run it on  x2;', ic: '▶️',
      run: { dia: NAME(4.2), input: 'x2;', path: ['9', '10', '10', '11*'], ok: true, text: '✓ ⟨id, x2⟩, then give ; back' },
      tk: 'x → 10, 2 → stay in 10, ; → 11*. Return the name x2 and give ; back.',
      ur: 'x2 naam hai. ; naam ka hissa nahi, is liye wapas.',
      n: { say: 'Same as relop: the last character is only looked at, then given back.', ask: 'What happens to ; next?', ans: 'It is read again as its own token.', watch: 'Point at each input letter while the ring moves.' } },

    { k: 'Quiz', h: 'Names: yes or no?', ic: '🙋',
      quiz: [
        ['Is  count1  a name?', 'Yes: letter, then letters/digits'],
        ['Is  2x  a name?', 'No: it starts with a digit'],
        ['Is  x  a name?', 'Yes: one letter is enough'],
        ['Is  total_2  a name in our diagram?', 'No: _ is not a letter (C allows it)']
      ],
      tk: 'A name starts with a letter. After that, only letters and digits.',
      ur: 'Naam letter se shuru hota hai. Us ke baad sirf letters aur digits.',
      n: { say: 'Run each word through the name diagram with your finger.', ask: 'How would you let _ in names?', ans: 'Add _ to the arrows: letter or _ first, then letter, digit or _.', watch: 'For 2x the diagram gives up at the very first character.' } },

    { k: 'Idea', h: 'Problem:  if  looks like a name', ic: '🤔',
      pts: [
        ['🔤', 'i is a letter, f is a letter. The name diagram accepts  if  too!', 'i bhi letter, f bhi letter. Is liye naam wala diagram if ko bhi maan leta hai.'],
        ['🔑', 'But  if  is a keyword (a reserved word). It is not a variable name.', 'Magar if keyword hai (makhsoos lafz). Yeh variable ka naam nahi ban sakta.'],
        ['🪪', 'Like the word “Doctor”: it looks like a name, but it is a title.', 'Jaise "Doctor": naam jaisa lagta hai magar asal mein laqab hai.'],
        ['❓', 'So how does the scanner say keyword  if  and not  ⟨id, if⟩ ?', 'To scanner kaise pehchane ke yeh keyword if hai, naam nahi?']
      ],
      tk: 'Keywords (if, else, while) look exactly like names. We need one more step.',
      ur: 'if, else, while bhi naam jaise dikhte hain, magar yeh keywords hain.',
      n: { say: 'Write if and iffy on the board. Both pass the name diagram.', ask: 'Can a programmer use if as a variable name?', ans: 'No. It is reserved.', watch: 'Reserved word = keyword.' } },

    { k: 'Concept', h: 'The fix: put keywords in the table first', ic: '📒',
      steps: [
        ['First put  if, else, while …  in the table, marked “keyword”.', 'Pehle if, else, while waghaira table mein rakh do, "keyword" likh kar.'],
        ['Read a word with the name diagram as usual.', 'Phir naam wale diagram se aik poora word parho.'],
        ['Look the word up in the table.', 'Is word ko table mein dhoondo.'],
        ['Found as keyword → return the keyword. Not found → it is a name ⟨id⟩.', 'Keyword mila to keyword wapas karo. Na mila to yeh naam (id) hai.']
      ],
      tk: 'Same diagram for keywords and names. The table lookup decides which one it is.',
      ur: 'Keywords pehle se table mein rakho. Word dhoondo: mila to keyword, warna naam.',
      n: { say: 'This is the easy method from the book. The other method is a separate diagram for every keyword, but then the order matters.', ask: 'Why is this easy to change?', ans: 'To add a keyword, just add it to the table.', watch: 'The table lookup happens at the double circle.' } },

    { k: 'Animation', h: 'Run it on  if;  then check the table', ic: '▶️',
      run: { dia: NAME(4.2), input: 'if;', path: ['9', '10', '10', '11*'], ok: true, text: '✓ Word “if” → table says keyword → IF' },
      tk: 'The diagram reads if like any name. The table lookup at 11* turns it into the keyword IF.',
      ur: 'Diagram if ko naam ki tarah parhta hai. 11* par table dekhte hain: if keyword hai, to token IF.',
      n: { say: 'Exactly the same moves as x2; . The only difference comes AFTER the diagram: the table lookup.', ask: 'What would iffy; give?', ans: '⟨id, iffy⟩: iffy is not in the table.', watch: 'The lookup uses the whole word, not the first letters.' } },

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
    { sec: true, k: 'Idea', h: 'A number has up to three parts', ic: '🔢',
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
      tk: 'Letters A – E keep these apart from 0 – 11.  12 → whole part,  .5 → fraction,  ; → done.',
      ur: 'States ke naam A se E, taake 0 se 11 se na milein. ; aaya to number khatam.',
      n: { say: 'Same pattern again: loops collect digits, and the first other character ends the token and is given back.', ask: 'What if the input is 12; ?', ans: 'From B, ; ends the number too (12 is a number). The next slide adds that arrow.', watch: 'This slide shows a simplified diagram, without the E part.' } },

    { k: 'Animation', h: 'A number with no dot:  42;', ic: '▶️',
      run: { dia: NUM2(4.0), input: '42;', path: ['A', 'B', 'B', 'E*'], ok: true, text: '✓ ⟨num, 42⟩, give ; back' },
      tk: 'The new arrow B → E* is the short cut: digits only, then any other character ends the number.',
      ur: 'Point ke baghair number: 4, 2 parho, phir ; aaya to seedha E* par. ; wapas.',
      n: { say: 'Point at the curved arrow under the diagram: it skips the fraction part.', ask: 'What about 42. followed by a space?', ans: 'After . we need a digit. There is none, so this diagram fails: 42. is not a number here.', watch: 'Two ways to finish: B → E* (no dot) and D → E* (with a fraction).' } },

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
        ['📖', 'Blanks, tabs and new lines only separate tokens.', 'Space, tab aur nayi line sirf tokens ko alag karte hain.'],
        ['🙈', 'The scanner reads them and throws them away: no token.', 'Scanner inhein parhta hai aur phenk deta hai: koi token nahi banta.'],
        ['🗣️', 'Like reading a sentence aloud: you pause at spaces but do not say “space”.', 'Jaise jumla parhte waqt space par rukte hain, magar "space" bolte nahi.'],
        ['🧪', 'x   =   1   gives three tokens:  ⟨id, x⟩   ⟨=⟩   ⟨num, 1⟩.', 'Jitni bhi spaces hon, x = 1 se teen hi token bante hain.']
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

    { k: 'Example', h: 'A whole line, token by token', ic: '🧵',
      p: 'Input:   while  count1 &lt;&gt; 12.5',
      tbl: { w: [0.17, 0.2, 0.37, 0.26], h: ['Text', 'First character', 'Diagram used', 'Token'], r: [
        ['␣␣', 'space', 'whitespace: skip', '(none)'],
        ['while', 'w, a letter', 'name, then table: keyword', 'WHILE'],
        ['count1', 'c, a letter', 'name, then table: not found', '⟨id, count1⟩'],
        ['&lt;&gt;', '&lt;', 'relational operator', '⟨relop, NE⟩'],
        ['12.5', '1, a digit', 'number', '⟨num, 12.5⟩']
      ] },
      tk: 'Every token: skip spaces → look at the first character → run that diagram → return the token.',
      ur: 'Har token ke liye: spaces chhoro, pehla character dekho, us ka diagram chalao, token wapas karo.',
      n: { say: 'This puts the whole day together. Go row by row and ask the class which diagram before revealing.', ask: 'How many tokens does the parser get?', ans: 'Four: WHILE, id, relop, num. The spaces give none.', watch: '<> is ONE token (not equal), not &lt; and &gt;.' } },

    /* ---------- Lex ---------- */
    { sec: true, k: 'Idea', h: 'Lex: a tool that writes the scanner', ic: '🤖',
      pts: [
        ['✍️', 'You write the patterns and what to do for each one.', 'Aap patterns likhte hain, aur har pattern par kya karna hai.'],
        ['⚙️', 'Lex (or Flex) turns them into a scanner in C, for free.', 'Lex (ya Flex) in se poora scanner C mein khud bana deta hai.'],
        ['🧵', 'Like a tailor: you give your measurements, the tailor sews the suit.', 'Jaise darzi: aap naap dete hain, darzi suit si deta hai.']
      ],
      tk: 'Lex: patterns + actions in, a ready scanner (C code) out.',
      ur: 'Lex ko patterns aur kaam batao, woh poora scanner C mein bana deta hai.',
      n: { say: 'Drawing every diagram by hand is slow. Lex does it from regular expressions, using the NFA → DFA steps from Session 5.', ask: 'What is Flex?', ans: 'A free, faster version of Lex.', watch: 'Lex makes the scanner; it does not run your program.' } },

    { k: 'Summary', h: 'From your file to a running scanner', ic: '🛠️',
      flow: [['scan.l', 'your rules'], ['flex scan.l', 'makes lex.yy.c'], ['gcc lex.yy.c', 'makes ./scan'], ['./scan < test.txt', 'prints tokens']],
      tk: 'Three commands: flex, then gcc, then run.',
      ur: 'Teen commands: flex, gcc, phir program chalao.',
      n: { say: 'Write the three commands on the board.', ask: 'Which file does flex make?', ans: 'lex.yy.c, which holds the function yylex().', watch: 'On some systems add -lfl to gcc.' } },

    { k: 'Concept', h: 'The three commands, one by one', ic: '⌨️',
      steps: [
        ['flex scan.l  →  Flex reads your rules and WRITES a C file called lex.yy.c.', 'Flex aap ke rules parh kar lex.yy.c naam ki C file khud likhta hai.'],
        ['gcc lex.yy.c -o scan  →  the C compiler turns that file into a program called scan.', 'gcc us C file ko chalne wala program "scan" bana deta hai.'],
        ['./scan &lt; test.txt  →  run it. The &lt; means: take the input from test.txt.', 'Program chalao. &lt; ka matlab: input test.txt file se lo.'],
        ['The scanner prints one line for every token it finds.', 'Scanner har token ke liye aik line print karta hai.']
      ],
      tk: 'You write only scan.l. flex writes the C code, gcc makes the program.',
      ur: 'Aap sirf scan.l likhte hain. Baqi kaam flex aur gcc karte hain.',
      n: { say: 'Type the commands live if a lab PC is available. Show that lex.yy.c is long and looks scary: nobody writes it by hand, that is the point of Lex.', ask: 'Which file do you edit when you want a new rule?', ans: 'scan.l only. Then run flex and gcc again.', watch: 'Students edit lex.yy.c: their change is lost the next time flex runs.' } },

    { k: 'Concept', h: 'Four files: who makes each one?', ic: '📁',
      tbl: { w: [0.2, 0.2, 0.6], h: ['File', 'Made by', 'What is inside'], r: [
        ['scan.l', 'you', 'your patterns and actions (the Lex file)'],
        ['lex.yy.c', 'flex', 'C code: the function yylex() and the DFA as tables'],
        ['scan', 'gcc', 'the finished scanner program you can run'],
        ['test.txt', 'you', 'the code you want to cut into tokens']
      ] },
      tk: 'scan.l → lex.yy.c → scan. test.txt is only the input.',
      ur: 'scan.l se lex.yy.c, us se scan program. test.txt sirf input hai.',
      n: { say: 'Draw the four files as boxes with arrows between them.', ask: 'Where is the DFA from Session 5?', ans: 'Inside lex.yy.c, stored as tables.', watch: 'On Windows the program is scan.exe.' } },

    { k: 'Concept', h: 'Lex patterns: a tiny cheat sheet', ic: '📝',
      tbl: { w: [0.22, 0.48, 0.3], h: ['Pattern', 'Means', 'Matches'], r: [
        ['[0-9]', 'any ONE digit', '7'],
        ['[a-z]', 'any ONE small letter', 'k'],
        ['[0-9]+', 'one or more digits', '2026'],
        ['ab*', 'a, then zero or more b', 'a   ab   abbb'],
        ['"if"', 'exactly these letters', 'if'],
        ['.', 'any one character (not a new line)', '@']
      ] },
      tk: '[ ] = pick one character from the box.  + = one or more.  * = zero or more.',
      ur: '[ ] dabbe mein se aik character. + matlab aik ya zyada. * matlab sifar ya zyada.',
      n: { say: 'These are the regular expressions from Session 4, written the Lex way.', ask: 'Write a pattern for a 3-digit PIN.', ans: '[0-9][0-9][0-9]', watch: 'Inside [ ], the - means a range: a-z is all small letters.' } },

    { k: 'Concept', h: 'The special symbols in a pattern', ic: '🔣',
      tbl: { w: [0.16, 0.5, 0.34], h: ['Symbol', 'Meaning', 'Example'], r: [
        ['[ ]', 'pick ONE character from the box', '[abc] → a or b or c'],
        ['-', 'inside [ ]: a range', '[a-z] → any small letter'],
        ['+   *   ?', 'one or more  /  zero or more  /  zero or one', '[0-9]+   x*   -?'],
        ['|', 'OR', 'a|b → a or b'],
        ['( )', 'group things together', '(ab)+ → ab, abab'],
        ['{name}', 'use a name made in part 1', '{digit} → [0-9]']
      ] },
      tk: 'These are the regular expressions from Session 4, written with a few extra symbols.',
      ur: 'Yeh wohi regular expressions hain jo Session 4 mein parhe, bas kuch naye nishan hain.',
      n: { say: 'Read each row aloud and write one more example on the board.', ask: 'What does [0-9]? match?', ans: 'Nothing or one digit.', watch: 'Quotes "if" mean the exact letters; no symbol inside quotes is special.' } },

    { k: 'Example', h: 'Read the patterns aloud', ic: '🗣️',
      tbl: { w: [0.28, 0.4, 0.16, 0.16], h: ['Pattern', 'Say it in words', 'Yes', 'No'], r: [
        ['[0-9]+', 'one or more digits', '42', 'x'],
        ['[a-z][a-z0-9]*', 'a small letter, then small letters or digits', 'x1', '1x'],
        ['"if"', 'exactly i, then f', 'if', 'If'],
        ['ab*', 'a, then any number of b', 'abb', 'ba'],
        ['[ \\t\\n]', 'one space, tab or new line', '␣', 'a']
      ] },
      tk: 'Before writing a rule, say the pattern in words and test one Yes and one No example.',
      ur: 'Rule likhne se pehle pattern ko lafzon mein bolo, aur aik "haan" aur aik "nahi" misaal se check karo.',
      n: { say: 'Cover the Yes and No columns and let students fill them.', ask: 'Why is If a No for "if"?', ans: 'Lex is case-sensitive: capital I is a different character.', watch: '\\t means tab and \\n means new line.' } },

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

    { k: 'Concept', h: 'The Lex file, line by line (part 1 and part 3)', ic: '🔍',
      tbl: { w: [0.36, 0.64], h: ['Line', 'What it says, in simple words'], r: [
        ['digit   [0-9]', 'make a short name: digit means “any one digit”'],
        ['letter  [a-zA-Z]', 'letter means “any small or capital letter”'],
        ['%%', 'part 1 ends here, the rules start'],
        ['%%', 'the rules end here, normal C code starts'],
        ['int main() { yylex(); return 0; }', 'start the program: call the scanner yylex()']
      ] },
      tk: 'Part 1 only gives short names. Part 3 only starts the scanner. The real work is in the rules.',
      ur: 'Pehla hissa sirf chhote naam deta hai, teesra hissa scanner chalata hai. Asal kaam rules mein hai.',
      n: { say: 'Short names are like nicknames: write {digit} later instead of [0-9].', ask: 'Why give names at all?', ans: 'Rules become short and easy to read, and you write [0-9] only once.', watch: 'A name in part 1 is used with braces: {digit}.' } },

    { k: 'Concept', h: 'The four rules, line by line', ic: '📏',
      tbl: { w: [0.46, 0.34, 0.2], h: ['Pattern', 'In simple words', 'Action'], r: [
        ['"if"', 'exactly the word if', 'print IF'],
        ['{letter}({letter}|{digit})*', 'a letter, then letters or digits', 'print ID'],
        ['{digit}+', 'one or more digits', 'print NUM'],
        ['[ \\t\\n]', 'a space, tab or new line', 'do nothing (skip)']
      ] },
      tk: 'Each rule = WHEN you see this pattern, DO this action.  { } holds the action, written in C.',
      ur: 'Har rule ka matlab: jab yeh pattern nazar aaye, to { } wala kaam karo.',
      n: { say: 'printf("IF\\n") prints IF and goes to a new line. In a real compiler the action is  return IF;  instead of printing.', ask: 'Which rule has an empty action, and why?', ans: 'The space rule: spaces are skipped, so nothing is done.', watch: 'The pattern starts at the very left of the line; the action comes after some spaces.' } },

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

    { k: 'Idea', h: 'The three parts, explained simply', ic: '📚',
      pts: [
        ['📖', 'Part 1 is a small dictionary: short names for patterns, like digit.', 'Pehla hissa chhoti dictionary hai: patterns ke chhote naam, jaise digit.'],
        ['📜', 'Part 2 is the rule book: “if you see this, do that”.', 'Doosra hissa qaida-kitaab hai: "yeh nazar aaye to yeh karo".'],
        ['💻', 'Part 3 is normal C code, like main(), that starts the scanner.', 'Teesra hissa aam C code hai, jaise main(), jo scanner chalata hai.'],
        ['✂️', 'Part 1 and part 3 may be empty, but the first  %%  must always be there.', 'Pehla aur teesra hissa khali ho sakte hain, magar pehla %% zaroori hai.']
      ],
      tk: 'Dictionary  %%  rule book  %%  C code.',
      ur: 'Dictionary, phir qaide, phir C code. Beech mein %%.',
      n: { say: 'Compare with a recipe book: a glossary of terms, the recipes, and a note at the end.', ask: 'Where do #include lines go?', ans: 'In part 1, between the special lines %{ and %}.', watch: 'Do not put rules in part 1: Lex will not treat them as rules.' } },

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

    { k: 'Concept', h: 'What Lex does, again and again', ic: '🔁',
      steps: [
        ['Look at the text from the current position.', 'Jahan tak parha hai, wahan se aage dekho.'],
        ['Try ALL the patterns. Take the one that matches the MOST characters.', 'Saare patterns aazmao. Jo sab se zyada characters match kare, woh lo.'],
        ['Run the action of that rule (print IF, print ID, or skip).', 'Us rule ka kaam karo: IF print, ID print, ya chhor do.'],
        ['Move past the matched text and repeat until the input ends.', 'Match hua text chhor kar aage barho, aur input khatam hone tak yahi karo.']
      ],
      tk: 'Lex repeats four steps: look, pick the longest match, do the action, move on.',
      ur: 'Lex baar baar chaar kaam karta hai: dekho, sab se lamba match chuno, kaam karo, aage barho.',
      n: { say: 'Walk  if x1 42  through these four steps on the board once more.', ask: 'When does the loop stop?', ans: 'At the end of the input.', watch: 'Step 2 is the longest-match rule: it comes again on the next slides.' } },

    { k: 'Quiz', h: 'Your turn: what does our Lex file print?', ic: '🙋',
      quiz: [
        ['Input  99', 'NUM'],
        ['Input  x9y', 'ID: letter, then letters/digits'],
        ['Input  iffy', 'ID: longest match beats if'],
        ['Input  if 7', 'IF, then NUM (space skipped)']
      ],
      tk: 'Find the longest match, then look at that rule’s action.',
      ur: 'Sab se lamba match dhoondo, phir us rule ka kaam dekho.',
      n: { say: 'Give 20 seconds each, then reveal.', ask: 'Input  9x  ?', ans: 'NUM for 9, then ID for x.', watch: 'iffy: students say IF. Remind them of longest match.' } },

    { k: 'Concept', h: 'Two words you will see:  yylex()  and  yytext', ic: '🏪',
      pts: [
        ['🛒', 'Think of a shop. The parser is the customer: “Give me the next item.”', 'Dukaan socho: parser gahak hai jo kehta hai "agli cheez do".'],
        ['🙋', 'yylex()  is the shopkeeper: each call finds and returns ONE next token.', 'yylex() dukandaar hai: har baar aik agla token dhoond kar deta hai.'],
        ['📦', 'yytext  is the item itself: the exact letters that were just matched.', 'yytext woh cheez khud hai: jo huroof abhi match huay.'],
        ['🧪', 'Input  x1 :  yylex() returns ID, and yytext holds  "x1".', 'Input x1 par: yylex() ID deta hai, aur yytext mein "x1" hota hai.']
      ],
      tk: 'yylex() = “give me the next token”.  yytext = the text of that token.',
      ur: 'yylex() agla token deta hai. yytext mein us token ke asal huroof hote hain.',
      n: { say: 'In a real compiler the action says  return ID;  and the parser calls yylex() again for the next token.', ask: 'What is yytext after matching 42?', ans: 'The string "42".', watch: 'yytext changes after every match: copy it if you need to keep it.' } },

    { k: 'Concept', h: 'Two patterns match? Two simple rules', ic: '⚖️',
      steps: [
        ['Rule 1 – the longest match wins:  iffy  is ONE name, not  if + fy.', 'Pehla usool: sab se lamba match jeet-ta hai. iffy aik hi naam hai.'],
        ['Rule 2 – same length? The rule written FIRST wins:  if  → IF.', 'Doosra usool: lambai barabar ho to jo rule pehle likha, woh jeet-ta hai.'],
        ['So: write keyword rules ABOVE the name rule.', 'Is liye keyword wale rules naam wale rule se oopar likho.']
      ],
      tk: 'Longest match first. Tie → the earlier rule. So keywords go ABOVE the name rule.',
      ur: 'Sab se lamba match jeet-ta hai. Barabar ho to jo rule pehle likha, woh jeet-ta hai.',
      n: { say: 'These two rules solve the keyword problem in Lex without any table.', ask: 'What if we put the name rule above "if"?', ans: 'if would always come out as ID. The keyword rule would never win.', watch: 'Rule order is the most common Lex mistake.' } },

    { k: 'Example', h: 'Rule order: right way and wrong way', ic: '🔀',
      p: 'Input:  if      Both rules match 2 letters, so it is a tie.',
      tbl: { w: [0.42, 0.2, 0.38], h: ['Order in the Lex file', 'Result', 'Why'], r: [
        ['1. "if"     2. name rule', '✓ IF', 'tie → the first rule wins'],
        ['1. name rule     2. "if"', '✗ ID', 'tie → the name rule is first'],
        ['Input  iffy  (any order)', '✓ ID', 'longest match: 4 letters beat 2']
      ] },
      tk: 'Keywords ABOVE the name rule. Otherwise every keyword comes out as a name.',
      ur: 'Keyword wale rules naam wale rule se OOPAR likho, warna har keyword naam ban jaye ga.',
      n: { say: 'Show both orders in a real Lex file if you can and run them.', ask: 'Does the order matter for iffy?', ans: 'No: longest match decides first, and only the name rule matches 4 letters.', watch: 'flex warns “rule cannot be matched” when the keyword rule is below the name rule.' } },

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

