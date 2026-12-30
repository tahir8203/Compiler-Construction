/* Session 8 for the PowerPoint, written to be as easy as Sessions 6 and 7 (December 2026).
   Topic: table-driven and generated scanners — the same DFA, but stored in a table and run by one small loop.
   Same slide kinds as tools/s7-simple.js (pts, steps, tbl, lines, dia, run, ptr, flow, quiz).
   Every slide: one small idea, an everyday example, a "Remember" line (tk) and a Roman Urdu line (ur). */

const IDNUM = (y, g = [0, 0, 0, 0], X = [2.0, 5.6, 10.6], gap = 1.2, r = 0.38) => ({
  r, start: 's0',
  states: [['s0', X[0], y + gap / 2, false, 0], ['s1', X[1], y, true, g[0]], ['s2', X[1], y + gap, true, g[2]], ['se', X[2], y + gap / 2, false, g[3], 'dead']],
  edges: [['s0', 's1', 'letter', 0, g[0]], ['s1', 's1', 'letter, digit', 'up', g[1]], ['s0', 's2', 'digit', 0, g[2], 'below'], ['s2', 's2', 'digit', 'down', g[2]],
          ['s1', 'se', 'other', 0, g[3]], ['s2', 'se', 'letter, other', 0, g[3], 'below']]
});

module.exports = {
  num: 8,
  short: 'Table-Driven Scanners',
  title: 'Table-Driven and Generated Scanners',
  subtitle: 'The same DFA, kept in a table and run by one small loop',
  week: 'Week 4  ·  Implementing scanners  ·  Muhammad Tahir Mehmood',
  intro: 'Last time the DFA was hidden inside if and while code. Today we put the DFA in a table: one row per state, one column per kind of character. One short loop, the driver, runs any table. We learn character classes, the transition table, the driver loop, rollback for longest match, and what Flex and re2c write for us.',
  chips: ['delta[s][c]', 'charClass[c]', 'letter', 'digit', 'se', 'rollback', 'yylex()'],
  obj: [
    'Say why a DFA can be stored as a table.',
    'Group characters into character classes.',
    'Read a transition table and follow it on an input.',
    'Explain the driver loop and why it sometimes rolls back.',
    'Compare hand-coded, table-driven and generated scanners.'
  ],
  rev: [
    'Table-driven scanner = a table (the language) + a driver loop (always the same).',
    'Character classes: characters that behave the same share one column.',
    'next state = delta[state][ charClass[c] ].',
    'se is the error state: the driver stops before entering it.',
    'Longest match: roll back to the last accepting place (12.x → NUM 12).',
    'Flex writes a table + a loop; re2c writes plain code.',
    'Hand-coded = fastest, generated = least work, table-driven = easiest to change.'
  ],
  homework: [
    'Make the table (letter, digit, other) for identifiers and integers from memory.',
    'Trace the driver on  ab7+  and on  12abc  : which tokens come out?',
    'Trace the rollback on  3.x  . Which token is returned, and where does the next call start?'
  ],
  sections: ['The big idea', 'Character classes', 'The transition table', 'Driver and rollback', 'Generated scanners'],
  sectionOf: i => module.exports.slides.slice(0, i + 1).filter(x => x.sec).length - 1,
  slides: [
    /* ---------- The big idea ---------- */
    { sec: true, k: 'Idea', h: 'Last time and today', ic: '🔗',
      pts: [
        ['7', 'Session 7: the DFA was hidden INSIDE if and while code.', 'Session 7: DFA if aur while code ke andar chhupa tha.'],
        ['8', 'Session 8: we put the DFA in a TABLE instead.', 'Session 8: ab DFA ko aik TABLE mein rakhenge.'],
        ['🔁', 'One small loop reads the table. The loop never changes.', 'Aik chhota sa loop table parhta hai. Loop kabhi nahi badalta.'],
        ['🏭', 'This is also how Lex and Flex scanners work inside.', 'Lex aur Flex ke scanner bhi andar se aise hi kaam karte hain.']
      ],
      tk: 'Same DFA as before. Only WHERE we keep it changes: in a table.',
      ur: 'DFA wohi hai. Sirf yeh badla ke hum usay kahan rakhte hain: table mein.',
      n: { say: 'Ask: in last week’s scanner, what would you change to add the operator ** ? (Several places in the code.) Today the answer becomes: a few cells of a table.', ask: 'Is a table-driven scanner a new kind of automaton?', ans: 'No. It is the same DFA, stored in an array instead of in code.', watch: 'Keep the Session 7 name diagram on a side board.' } },

    { k: 'Idea', h: 'Change the language, not the code', ic: '🗓️',
      pts: [
        ['🏫', 'A school timetable: when classes change, the office prints a NEW timetable.', 'School ka time table: classes badlein to naya time table chhap jata hai.'],
        ['🚫', 'Nobody rebuilds the school. Teachers just read the new sheet.', 'School dobara nahi banaya jata. Teacher bas naya kaghaz parhte hain.'],
        ['📊', 'Scanner: the table is the timetable. The driver loop is the teacher.', 'Scanner mein table = time table, aur driver loop = teacher.'],
        ['✏️', 'New token? Change a few table cells. The loop stays the same.', 'Naya token? Table ke chand khane badlo. Loop wohi rehta hai.']
      ],
      tk: 'Table = the language. Driver = the same code for every language.',
      ur: 'Table = zabaan. Driver = har zabaan ke liye aik hi code.',
      n: { say: 'A train timetable on the station wall: when trains change, only the timetable is replaced, not the station master.', ask: 'Which part knows about identifiers and numbers?', ans: 'Only the table. The loop knows nothing about tokens.', watch: 'Students mix up this table (the DFA) with the symbol table (names in the program). Different tables, different jobs.' } },

    { k: 'Example', h: 'You already read tables like this', ic: '🗓️',
      p: 'Your class timetable. Row = your class.  Column = the day.  Cell = your room.',
      tbl: { w: [0.25, 0.25, 0.25, 0.25], h: ['Class (row)', 'Monday', 'Tuesday', 'Wednesday'], r: [
        ['BS-1', 'Room 3', 'Lab 1', 'Room 3'],
        ['BS-2', 'Lab 2', 'Room 7', 'Lab 1'],
        ['BS-3', 'Room 5', 'Room 5', 'Lab 2']
      ] },
      tk: 'BS-2 on Tuesday?  Row BS-2, column Tuesday  →  Room 7.  A scanner table works the SAME way.',
      ur: 'BS-2 Tuesday ko? Row BS-2, column Tuesday → Room 7. Scanner ka table bhi bilkul aise hi.',
      n: { say: 'Ask three students: BS-1 on Wednesday? BS-3 on Monday? Everyone can do it with a finger: across, then down.', ask: 'What do you need to find a room?', ans: 'Two things: your row (class) and your column (day).', watch: 'This is the whole idea of today. Say it slowly.' } },

    { k: 'Concept', h: 'Scanner table = timetable', ic: '🔁',
      tbl: { w: [0.3, 0.35, 0.35], h: ['', 'Timetable', 'Scanner table'], r: [
        ['Row', 'your class  (BS-2)', 'where you are now  (state s0)'],
        ['Column', 'the day  (Tuesday)', 'kind of character  (letter)'],
        ['Cell', 'your room  (Room 7)', 'where to go next  (s1)']
      ] },
      tk: 'Row = state,  column = kind of character,  cell = next state.',
      ur: 'Row = state, column = character ki qisam, khana = agli state.',
      n: { say: 'Point at the timetable slide and this one side by side.', ask: 'In the scanner, what is the “day”?', ans: 'The kind (class) of the character we read: letter, digit or other.', watch: '' } },

    { k: 'Animation', h: 'From the diagram to the table', ic: '📊',
      dia: { r: 0.4, start: 's0', states: [['s0', 3.2, 2.35], ['s1', 7.6, 2.35, true, 1]],
             edges: [['s0', 's1', 'letter', 0, 1], ['s1', 's1', 'letter, digit', 'down', 2]] },
      tbl: { w: [0.28, 0.24, 0.24, 0.24], h: ['State (row)', 'letter', 'digit', 'other'], r: [
        ['s0  start', 's1', '✗ no arrow', '✗ no arrow'],
        ['s1  name', 's1', 's1', '✓ stop → ID']
      ] }, tblY: 3.78,
      tk: 'Arrow in the diagram → write where it goes.  No arrow → ✗ (or ✓ stop).',
      ur: 'Diagram mein teer hai → jahan jata hai woh likho. Teer nahi → ✗ (double circle mein ✓ ruko).',
      n: { say: 'Click 1: the arrow s0 → s1 on letter. Click 2: the loop on s1. Then the two table rows appear: point from each arrow to its cell.', ask: 'Why is (s0, digit) ✗?', ans: 'There is no arrow from s0 on a digit: a name cannot start with a digit.', watch: 'Rows are states, columns are kinds of characters. Say it twice.' } },

    { k: 'Concept', h: 'The same table, cell by cell', ic: '🔍',
      steps: [
        ['Row s0, column letter: arrow s0 → s1 on a letter. So the cell is  s1.', 'Row s0, letter: s0 se s1 ka teer hai. Is liye khana = s1.'],
        ['Row s0, column digit: NO arrow. A name cannot start with a digit → ✗.', 'Row s0, digit: koi teer nahi. Naam digit se shuru nahi hota → ✗.'],
        ['Row s1, letter or digit: the loop on s1. So the cell is  s1  (stay).', 'Row s1, letter ya digit: s1 ka loop. Khana = s1 (wahin raho).'],
        ['Row s1, column other: no arrow, but s1 is a double circle → stop, token ID.', 'Row s1, other: teer nahi, magar s1 double circle → ruko, token ID.']
      ],
      tk: 'One cell = one question: “I am here, I read this. Where do I go?”',
      ur: 'Aik khana = aik sawal: “Main is row mein hoon, yeh character parha. Ab kahan jaun?”',
      n: { say: 'Keep the previous slide visible on the board. Read each sentence and point at the arrow, then at the cell.', ask: 'Read  ab1+ : which cells do you use?', ans: '(s0, letter) = s1, (s1, letter) = s1, (s1, digit) = s1, (s1, other) = stop → ID "ab1".', watch: '' } },
    { k: 'Concept', h: 'Two parts: the table and the driver', ic: '🧩',
      steps: [
        ['The TABLE holds the DFA: rows = states, columns = kinds of characters.', 'TABLE mein DFA hai: rows = states, columns = characters ki qismein.'],
        ['The DRIVER is a short loop: read a character, look up the cell, move.', 'DRIVER chhota sa loop hai: character parho, khana dekho, aage barho.'],
        ['When the cell says “error”, the driver stops and returns a token.', 'Jab khana “error” kahe, driver ruk kar token wapas karta hai.'],
        ['New language? New table. The driver code is never touched.', 'Nayi zabaan? Naya table. Driver ka code nahi chhoote.']
      ],
      tk: 'Data (the table) is kept apart from code (the driver).',
      ur: 'Data (table) aur code (driver) alag alag rakhe jate hain.',
      n: { say: 'Like a calculator: the buttons (driver) are the same; only the numbers you type (table) change.', ask: 'Is this slower than hand-coded?', ans: 'A little: every character costs an array lookup. The table is much easier to change.', watch: '' } },

    { k: 'Concept', h: 'Five words you will hear today', ic: '📚',
      tbl: { w: [0.22, 0.42, 0.36], h: ['Word', 'Simple meaning', 'Roman Urdu'], r: [
        ['delta', 'the transition table: delta[state][class]', 'transition table ka naam'],
        ['char class', 'a group of characters that act the same', 'aik jaise characters ka group'],
        ['driver', 'the small loop that runs the table', 'table chalane wala chhota loop'],
        ['se', 'the error state: a dead end', 'error state: band gali'],
        ['rollback', 'go back to the last good place', 'aakhri sahi jagah par wapas jana']
      ] },
      tk: 'delta = the table,  char class = a column,  driver = the loop,  se = the dead end.',
      ur: 'delta = table, char class = column, driver = loop, se = band gali.',
      n: { say: 'Write the five words in a corner of the board and leave them there all lesson.', ask: 'What does delta[s0][digit] mean?', ans: 'The next state when we are in s0 and read a digit.', watch: 'delta is the Greek letter δ, the usual name of the transition function.' } },

    { k: 'Quiz', h: 'Your turn: the big idea', ic: '🙋',
      quiz: [
        ['Where is the DFA in a table-driven scanner?', 'In a table (an array)'],
        ['What changes for a new language?', 'Only the table'],
        ['Rows of the table are…', 'states'],
        ['Columns of the table are…', 'kinds of characters']
      ],
      tk: 'Table = the language; driver = the same loop for every language.',
      ur: 'Table = zabaan; driver = har zabaan ke liye wohi loop.',
      n: { say: 'Give 20 seconds per question.', ask: 'Who wrote the DFA in Session 6?', ans: 'Lex, from our patterns.', watch: '' } },

    /* ---------- Character classes ---------- */
    { sec: true, k: 'Concept', h: 'Problem: 256 columns', ic: '😵',
      pts: [
        ['🔢', 'A computer has 256 different characters (8 bits).', 'Computer mein 256 mukhtalif characters hote hain.'],
        ['📏', 'One column per character → 256 columns in every row!', 'Har character ka aik column = har row mein 256 columns!'],
        ['👯', 'But for names, a and q act the SAME. So do 3 and 7.', 'Magar naam ke liye a aur q aik jaise hain. 3 aur 7 bhi.'],
        ['🗑️', '100 states × 256 = 25,600 cells, mostly copies.', '100 states × 256 = 25,600 khane, zyada tar aik jaise.']
      ],
      tk: 'Many characters behave the same, so most columns are copies.',
      ur: 'Bohat se characters aik jaisa kaam karte hain, is liye zyada columns nakal hain.',
      n: { say: 'Pick two letters, a and q. In the name DFA, does it ever matter which one we read? No. So why give them two columns?', ask: 'Do letters ALWAYS behave the same?', ans: 'Not always: in the number DFA, E and e start an exponent, so they need their own class there.', watch: 'Let students feel the problem before the solution.' } },

    { k: 'Idea', h: 'The fix: put characters into groups', ic: '🧺',
      pts: [
        ['🍽️', 'The canteen does not care about your roll number, only: student or teacher?', 'Canteen ko roll number se ghuraz nahi, sirf: student ya teacher?'],
        ['🔤', 'All letters  a–z, A–Z, _  →  one group: letter.', 'Saare letters aik group: letter.'],
        ['🔢', 'All digits  0–9  →  one group: digit.', 'Saare digits aik group: digit.'],
        ['➕', 'Everything else (blank, =, ;, + …) →  one group: other.', 'Baaqi sab (space, =, ; …) aik group: other.']
      ],
      tk: 'Each group is a CHARACTER CLASS. The table gets one column per class: 256 → 3.',
      ur: 'Har group aik CHARACTER CLASS hai. Table mein har class ka aik column: 256 se 3.',
      n: { say: 'Hold up three baskets labelled letter, digit, other. Throw characters into them: x, 7, =, Q, 0, ;', ask: 'Which basket does _ go into?', ans: 'letter (names may contain _).', watch: 'Every character must be in exactly ONE basket. Forgetting “other” leaves holes.' } },

    { k: 'Example', h: 'The class array:  charClass[c]', ic: '🗂️',
      lines: [
        ['charClass[256];', 'One box for each of the 256 characters.', '256 characters ke liye 256 dabbe.'],
        ["'a'..'z', 'A'..'Z', '_'  → letter", 'All these get the class  letter.', 'In sab ki class: letter.'],
        ["'0'..'9'                → digit", 'All digits get the class  digit.', 'Saare digits ki class: digit.'],
        ['everything else         → other', 'Blanks, operators, brackets: other.', 'Space, nishan, brackets: other.'],
        ['cls = charClass[c];', 'Step 1: find the class of the character.', 'Pehla qadam: character ki class dhoondo.'],
        ['next = delta[state][cls];', 'Step 2: look up the table cell.', 'Doosra qadam: table ka khana dekho.']
      ],
      tk: 'next state = delta[state][ charClass[c] ]  — two quick array lookups.',
      ur: 'Agli state = do tez lookups: pehle class, phir table ka khana.',
      n: { say: 'Click line by line. Two array accesses per character: still very fast.', ask: 'Is a class here the same as [a-z] in a regular expression?', ans: 'Closely related. A generator builds these classes from the [ ] sets in your patterns.', watch: '' } },

    { k: 'Example', h: 'Try it: which class?', ic: '🔍',
      tbl: { w: [0.2, 0.3, 0.5], h: ['Character', 'charClass[c]', 'Then look in column…'], r: [
        ['x', 'letter', 'the letter column'],
        ['7', 'digit', 'the digit column'],
        ['=', 'other', 'the other column'],
        ['␣  (blank)', 'other', 'the other column'],
        ['_', 'letter', 'the letter column']
      ] },
      tk: 'First the class, then the column. Like finding your basket, then your shelf.',
      ur: 'Pehle class, phir column. Jaise pehle tokri dhoondo, phir shelf.',
      n: { say: 'Cover the middle column and let students call out the class.', ask: 'What is charClass[\'$\'] in our table?', ans: 'other: so $ cannot be part of a name, unless we move it to letter.', watch: '' } },

    { k: 'Concept', h: 'One lookup, step by step', ic: '👣',
      steps: [
        ['We are in state s0 and the next character is  x.', 'Hum state s0 mein hain, agla character x hai.'],
        ['charClass[\'x\'] = letter.  So we look in the letter column.', 'x ki class letter hai, is liye letter wala column.'],
        ['delta[s0][letter] = s1.  The next state is s1.', 'delta[s0][letter] = s1. Agli state s1.'],
        ['Read x, move to s1, and do the same for the next character.', 'x parho, s1 mein jao, aur agle character ke saath yahi karo.']
      ],
      tk: 'Character → class → cell → next state. Again and again.',
      ur: 'Character → class → khana → agli state. Baar baar.',
      n: { say: 'Like a bus timetable: your row (where you are), the column (the time), and the cell tells you the next stop.', ask: 'What if the cell says se?', ans: 'We stop before reading the character (next section).', watch: '' } },

    { k: 'Quiz', h: 'Your turn: character classes', ic: '🙋',
      quiz: [
        ['How many columns without classes?', '256'],
        ['How many with letter, digit, other?', '3'],
        ['charClass[\'9\'] = ?', 'digit'],
        ['charClass[\';\'] = ?', 'other']
      ],
      tk: 'Characters that act the same share one column.',
      ur: 'Aik jaisa kaam karne wale characters aik column share karte hain.',
      n: { say: 'Give 20 seconds per question.', ask: 'Why not put = in the letter class?', ans: 'Then x=y would scan as one name “x=y”.', watch: '' } },

    /* ---------- The transition table ---------- */
    { sec: true, k: 'Animation', h: 'Our DFA: names and numbers', ic: '🔤',
      dia: IDNUM(2.95, [1, 2, 3, 4], [2.0, 5.6, 10.6], 1.2, 0.42),
      caps: ['Start: s0 begins every token.', 'Click 1 – a letter → s1, a name (ID).', 'Click 2 – letters or digits: stay in s1.', 'Click 3 – a digit → s2, a number (NUM).', 'Click 4 – anything else → se: dead end.'], capY: 1.85, capX: 7.25, capW: 5.38,
      tk: 'Four states: s0 start, s1 name, s2 number, se dead end.',
      ur: 'Chaar states: s0 shuru, s1 naam, s2 number, se band gali.',
      n: { say: 'Click slowly. After each click ask: which row of the table is this?', ask: 'Why does s2 on a letter go to se?', ans: 'A number cannot contain letters. 12abc gives NUM 12, then a new token abc.', watch: 'se is drawn dashed: no arrow ever leaves it toward an accepting state.' } },

    { k: 'Example', h: 'The whole DFA as one table', ic: '🗂️',
      tbl: { w: [0.24, 0.16, 0.16, 0.16, 0.28], h: ['State (row)', 'letter', 'digit', 'other', 'Good token?'], r: [
        ['s0  start', 's1', 's2', 'se', 'no'],
        ['s1  name', 's1', 's1', 'se', 'yes → ID'],
        ['s2  number', 'se', 's2', 'se', 'yes → NUM'],
        ['se  dead end', 'se', 'se', 'se', 'no']
      ] },
      tk: '4 rows × 3 columns describe names AND numbers completely.',
      ur: '4 rows aur 3 columns mein naam aur number dono poore aa gaye.',
      n: { say: 'Read row s0 aloud: a letter starts a name, a digit starts a number, anything else is an error. The last column is a second small array: accepting[s] and type[s].', ask: 'Find delta[s2][letter].', ans: 'se: a letter cannot continue a number.', watch: 'Students forget the se row. It must exist so every lookup has an answer.' } },

    { k: 'Idea', h: 'se: the dead-end street', ic: '⛔',
      pts: [
        ['🛣️', 'se = error state. From se you can NEVER reach a good state again.', 'se = error state. Wahan se kabhi achhi state tak nahi pohanch sakte.'],
        ['🚧', 'Like a lane with a “dead end” sign: no way to the market.', 'Jaise “band gali” ka board: market ka koi rasta nahi.'],
        ['✋', 'So the driver STOPS just before it would enter se.', 'Is liye driver se mein jane se pehle hi ruk jata hai.'],
        ['🏷️', 'Then: are we in an accepting state? Yes → give the token.', 'Phir dekho: accepting state mein hain? Haan to token de do.']
      ],
      tk: 'Next cell = se?  Stop where you are and return the token.',
      ur: 'Agla khana se hai? Jahan ho wahin ruko aur token de do.',
      n: { say: 'Walk toward the door, see the “no entry” sign, and stop with your foot in the air: the character is NOT read.', ask: 'Is the character that leads to se read?', ans: 'No. It stays for the next token.', watch: '' } },

    { k: 'Animation', h: 'Use the table, click by click:  x2=', ic: '👆',
      look: { input: 'x2=', cols: ['letter', 'digit', 'other'], rows: [['s0  start', 's1', 's2', 'se'], ['s1  name', 's1', 's1', 'se'], ['s2  number', 'se', 's2', 'se']], cls: { x: 'letter', '2': 'digit', '=': 'other', '4': 'digit', '5': 'digit', ';': 'other' }, steps: [
        [0, 0, null, 'Start: every token starts in row s0. First character: x.'],
        [0, 0, 0, 'x is a letter → column letter. Row s0 + letter = s1. Go to s1.'],
        [1, 1, null, 'Now we are in row s1. Next character: 2.'],
        [1, 1, 1, '2 is a digit → column digit. Row s1 + digit = s1. Stay in s1.'],
        [1, 2, null, 'Still in row s1. Next character: =.'],
        [1, 2, 2, '= is other → row s1 + other = se: dead end. STOP. Token: ID "x2".']
      ] },
      tk: 'Each step: find your row, find the column of the character, read the cell.',
      ur: 'Har qadam: apni row dhoondo, character ka column dhoondo, khana parho.',
      n: { say: 'Before each click ask the class: which row? which column? what does the cell say? Then click to check.', ask: 'Was the = read?', ans: 'No. It leads to se, so we stop before it. The next token starts with =.', watch: 'Grey boxes are already read; the amber box is the one we are looking at.' } },

    { k: 'Animation', h: 'Your turn first, then click:  45;', ic: '🔢',
      look: { input: '45;', cols: ['letter', 'digit', 'other'], rows: [['s0  start', 's1', 's2', 'se'], ['s1  name', 's1', 's1', 'se'], ['s2  number', 'se', 's2', 'se']], cls: { x: 'letter', '2': 'digit', '=': 'other', '4': 'digit', '5': 'digit', ';': 'other' }, steps: [
        [0, 0, null, 'Start in row s0. First character: 4.'],
        [0, 0, 1, '4 is a digit → row s0 + digit = s2. Go to s2 (a number).'],
        [2, 1, 1, '5 is a digit → row s2 + digit = s2. Stay in s2.'],
        [2, 2, 2, '; is other → row s2 + other = se: dead end. STOP. Token: NUM "45".']
      ] },
      tk: 'Same table, same steps — this time we end in s2, so the token is a NUMBER.',
      ur: 'Wohi table, wohi qadam — is baar s2 mein ruke, is liye token NUMBER hai.',
      n: { say: 'Let students say each answer before you click.', ask: 'Which row would 12abc stop in?', ans: 'In s2 after 12, because s2 + letter = se. Token NUM "12".', watch: '' } },

    { k: 'Quiz', h: 'Your turn: the table', ic: '🙋',
      quiz: [
        ['delta[s0][digit] = ?', 's2'],
        ['delta[s1][digit] = ?', 's1'],
        ['12abc : first token?', 'NUM "12"'],
        ['What does the driver do before entering se?', 'It stops']
      ],
      tk: 'Row = state, column = class, cell = next state; se means stop.',
      ur: 'Row = state, column = class, khana = agli state; se ka matlab ruko.',
      n: { say: 'Give 20 seconds per question.', ask: 'ab7+ : first token?', ans: 'ID "ab7"; the + leads to se.', watch: '' } },

    /* ---------- Driver and rollback ---------- */
    { sec: true, k: 'Example', h: 'The driver loop, line by line', ic: '🔁',
      lines: [
        ['state = s0;', 'Every token starts in row s0.', 'Har token row s0 se shuru hota hai.'],
        ['while (true) {', 'Repeat these steps:', 'Yeh qadam dohraate jao:'],
        ['  c = peek();', 'Look at the next character (do not take it).', 'Agla character dekho (abhi lo mat).'],
        ['  next = delta[state][charClass[c]];', 'Read the cell: row = state, column = class.', 'Khana parho: row = state, column = class.'],
        ['  if (next == se) break;', 'Cell says dead end? Stop.', 'Khana band gali kahe? Ruk jao.'],
        ['  nextChar(); state = next; }', 'Otherwise take the character and move.', 'Warna character lo aur aage barho.']
      ],
      tk: 'This loop is exactly the clicks you just saw. After it: good state → token, else → error.',
      ur: 'Yeh loop wohi clicks hain jo abhi dekhe. Phir achhi state = token, warna error.',
      n: { say: 'Walking on stepping stones: look at the next stone; if it is missing, stop where you stand. About ten lines run ANY table.', ask: 'Does this loop know what an identifier is?', ans: 'No. Only the table does.', watch: 'peek() before moving: so nothing has to be given back when it stops.' } },

    { k: 'Concept', h: 'A problem:  12.x', ic: '🤔',
      pts: [
        ['🔢', 'Numbers like  12  and  12.5  are fine. But  12.  is not a number yet.', '12 aur 12.5 theek hain. Magar “12.” abhi number nahi.'],
        ['🚶', 'On  12.x  the loop reads 1, 2, the dot … then x is a dead end.', '12.x par loop 1, 2, point parhta hai … phir x band gali.'],
        ['😟', 'Now it is stuck after  “12.”  — NOT an accepting state.', 'Ab woh “12.” par phansa hai, jo accepting state nahi.'],
        ['💡', 'But  12  was a good number a moment ago! Go back to it.', 'Magar 12 abhi abhi achha number tha! Wahin wapas jao.']
      ],
      tk: 'Longest match = the LAST place that was accepting, not where we got stuck.',
      ur: 'Sab se lamba match = aakhri jagah jo accepting thi, na ke jahan phanse.',
      n: { say: 'You walk down a lane hoping for the market. Dead end! You walk back to the last junction you knew.', ask: 'How did Session 7 avoid this?', ans: 'With peekAt(1): it looked two steps ahead. A table driver looks only one step, so it must go back.', watch: 'Rolling back is not an error. The token is fine; the extra characters are just given back.' } },

    { k: 'Animation', h: 'Rollback on  12.x ,  click by click', ic: '↩️',
      ptr: { buf: '12.x', steps: [
        [0, 0, 'Start in s0. Both fingers on box 0.'],
        [0, 1, 'Read 1 → s1. Good token so far (“1”). Put a bookmark here.'],
        [0, 2, 'Read 2 → s1. Good token so far (“12”). Move the bookmark here.'],
        [0, 3, 'Read . → s2.  “12.” is NOT a good number yet. Bookmark stays.'],
        [0, 3, 'Next is x: delta[s2][other] = se. Dead end — stuck in s2!', 3],
        [0, 2, 'Go back to the bookmark: give the dot back. We are at “12” again.'],
        [0, 2, 'Token: NUM "12". The next token starts at box 2 (the dot).']
      ] },
      tk: 'Run as far as you can, then go back to the last accepting place.',
      ur: 'Jitna aage ja sakte ho jao, phir aakhri accepting jagah par wapas aao.',
      n: { say: 'Act it out with two fingers on the board: walk, get stuck, step back.', ask: 'What about 12.5; ?', ans: 'It reaches s3 after 5 (accepting), then ; is a dead end: NUM "12.5", only ; is left.', watch: 'Only the reading finger goes back.' } },

    { k: 'Concept', h: 'Rollback in three simple steps', ic: '🔖',
      steps: [
        ['Every time you are in a GOOD state (s1 or s2), put a bookmark there.', 'Jab bhi achhi state (s1 ya s2) mein ho, wahan bookmark lagao.'],
        ['Keep reading until the table says se (dead end).', 'Parhte raho jab tak table se (band gali) na kahe.'],
        ['Go back to the bookmark. The text up to it is the token.', 'Bookmark par wapas jao. Wahan tak ka text hi token hai.'],
        ['The characters after the bookmark are read again by the next call.', 'Bookmark ke baad wale characters agli call mein dobara parhe jate hain.']
      ],
      tk: 'Bookmark the last good place; when stuck, jump back to it.',
      ur: 'Aakhri achhi jagah par bookmark; phanso to wahin wapas.',
      n: { say: 'Reading a book: you move your bookmark each time you finish a good chapter. If the next pages are torn, you go back to the bookmark. Flex works exactly like this. (The textbook, Cooper & Torczon, uses a stack of states for the same job.)', ask: 'On 12.x, where is the bookmark at the end?', ans: 'After the 2, in state s1.', watch: 'Keep code out of this slide: the idea is enough.' } },
    { k: 'Example', h: 'Trace it:  12.x', ic: '🔍',
      tbl: { w: [0.14, 0.18, 0.2, 0.2, 0.28], h: ['Read', 'New state', 'Good token?', 'Bookmark', 'Note'], r: [
        ['1', 's1', 'yes', 'after 1', 'good so far'],
        ['2', 's1', 'yes', 'after 2', 'good so far'],
        ['.', 's2', 'no', 'after 2', 'not yet a number'],
        ['x', 'se', '—', 'after 2', 'dead end: stop'],
        ['back', 's1', 'yes', '—', 'NUM "12"']
      ] },
      tk: 'The bookmark stays at “after 2”, so the token is NUM "12" and . x are read again later.',
      ur: 'Bookmark “2 ke baad” par raha, is liye token NUM "12", aur . x baad mein dobara parhe jayenge.',
      n: { say: 'Cover the Bookmark column and let students fill it.', ask: 'Which characters are read twice?', ans: 'The dot and the x: they start the next calls.', watch: 'The bookmark only moves in accepting states.' } },

    { k: 'Quiz', h: 'Your turn: driver and rollback', ic: '🙋',
      quiz: [
        ['Does the driver read the char that leads to se?', 'No, it only peeked'],
        ['12.x : which token?', 'NUM "12"'],
        ['Where does the next call start?', 'At the dot'],
        ['Rollback goes back to…', 'the last accepting place']
      ],
      tk: 'Run to the dead end, then go back to the last good place: that is longest match.',
      ur: 'Band gali tak jao, phir aakhri achhi jagah wapas: yahi longest match hai.',
      n: { say: 'Let pairs discuss for one minute.', ask: '3.x : which token?', ans: 'NUM "3"; the dot and x come next.', watch: '' } },

    /* ---------- Generated scanners ---------- */
    { sec: true, k: 'Concept', h: 'A generator builds the table for you', ic: '🏭',
      flow: [['Your patterns', 'regular expressions'], ['NFA → DFA', 'Session 6'], ['Table', 'classes + delta'], ['yylex()', 'the driver loop']],
      tk: 'Tables by hand are slow and error-prone. Flex makes them from your patterns.',
      ur: 'Haath se table banana mushkil aur ghalti wala. Flex patterns se khud bana deta hai.',
      n: { say: 'Connect to Session 6: Flex runs Thompson’s construction, the subset construction and minimisation. New today: what comes out is exactly what we built by hand.', ask: 'Does Flex also roll back?', ans: 'Yes: it remembers the last accepting state and position (our bookmark).', watch: '' } },

    { k: 'Idea', h: 'What is inside  lex.yy.c ?', ic: '🔎',
      pts: [
        ['🧺', 'The groups of characters: our letter / digit / other.', 'Characters ke groups: hamare letter / digit / other.'],
        ['📊', 'The table: rows = states, columns = groups (made small).', 'Table: rows = states, columns = groups (chhota kar ke).'],
        ['🔁', 'The loop  yylex() : the same loop as ours.', 'Loop yylex(): wohi loop jo humne dekha.'],
        ['🔖', 'A bookmark for the last good place: rollback.', 'Aakhri achhi jagah ka bookmark: rollback.']
      ],
      tk: 'Flex writes exactly the parts we wrote by hand today.',
      ur: 'Flex wohi hisse likhta hai jo humne aaj haath se likhe.',
      n: { say: 'If possible, open a real lex.yy.c and search for yy_ec and yy_accept.', ask: 'Why are the tables packed?', ans: 'Most cells go to the error state; packing saves memory.', watch: 'Generated code is not magic: it is today’s lesson, written by a program.' } },

    { k: 'Concept', h: 'Two kinds of output', ic: '⚖️',
      tbl: { w: [0.24, 0.38, 0.38], h: ['Tool', 'What it writes', 'Like…'], r: [
        ['Flex, Lex', 'tables + one driver loop', 'a recipe card you read step by step'],
        ['re2c', 'plain C code (if and jump), no table', 'a cook who knows it by heart'],
        ['both', 'from the same regular expressions', 'the same dish in the end']
      ] },
      tk: 'Table-driven (Flex) or direct code (re2c): same tokens, different form.',
      ur: 'Table wala (Flex) ya seedha code (re2c): tokens wohi, shakal alag.',
      n: { say: 're2c is used by PHP’s scanner and the Ninja build tool.', ask: 'Does Flex write goto code?', ans: 'No. Flex is always table-driven; that is re2c.', watch: 'Old books say Flex -f makes goto code. It makes full (unpacked) tables.' } },

    { k: 'Concept', h: 'How big is the table?', ic: '🧮',
      p: 'Number of cells = states × columns.',
      tbl: { w: [0.3, 0.3, 0.4], h: ['States × columns', 'Cells', 'Note'], r: [
        ['300 × 256', '76,800', 'one column per character'],
        ['300 × 40', '12,000', 'with 40 character classes'],
        ['saved', '64,800', 'that is 84 % smaller']
      ] },
      tk: 'Character classes alone make the table about 6 times smaller.',
      ur: 'Sirf character classes se table taqreeban 6 guna chhota ho jata hai.',
      n: { say: 'Work out 300 × 256 and 300 × 40 on the board with the class.', ask: 'Does a smaller table change the tokens?', ans: 'No. Only how the same table is stored.', watch: 'Compression removes repeated cells, not states. Minimisation removes states.' } },

    { k: 'Example', h: 'Flex: three lines for the same tokens', ic: '⚔️',
      lines: [
        ['[a-zA-Z_][a-zA-Z0-9_]*', 'A letter, then letters or digits: a name.', 'Pehle letter, phir letters ya digits: naam.'],
        ['    { return lookup(yytext); }', 'Check the keyword list: keyword or ID.', 'Keyword list dekho: keyword ya ID.'],
        ['[0-9]+', 'One or more digits: a number.', 'Aik ya zyada digits: number.'],
        ['    { return NUM; }', 'Give the token NUM.', 'NUM token do.'],
        ['"<="   { return LE; }', 'The two characters <= exactly.', 'Bilkul yeh do characters: <=.']
      ],
      tk: 'Three Flex rules replace about forty lines of hand-written C.',
      ur: 'Flex ke teen qaide taqreeban chalees lines ke haath ke code ki jagah le lete hain.',
      n: { say: 'Compare with Session 7: the name branch, the number branch and the < case, each 5–10 lines.', ask: 'Fewer lines = faster scanner?', ans: 'No. Fewer lines = less work for the programmer. Speed is a separate question.', watch: '' } },

    { k: 'Concept', h: 'Add a new token  **  : what changes?', ic: '✏️',
      tbl: { w: [0.26, 0.5, 0.24], h: ['Approach', 'What you change', 'Work'], r: [
        ['Generated (Flex)', 'add one line:  "**" { return POW; }', 'tiny'],
        ['Table-driven', 'a class for *, one new state, a few cells', 'small'],
        ['Hand-coded', 'a new case with a peek, then test it', 'more']
      ] },
      tk: 'The easier it is to change, the less you touch code.',
      ur: 'Jitna kam code chhona pare, badalna utna aasan.',
      n: { say: 'This is the last step of the lab: count how many lines change in each version.', ask: 'Which one still needs a new test of the code?', ans: 'Hand-coded: the new case is new code.', watch: '' } },

    { k: 'Concept', h: 'Three ways to build a scanner', ic: '🧭',
      tbl: { w: [0.22, 0.26, 0.26, 0.26], h: ['', 'Hand-coded', 'Table-driven', 'Generated'], r: [
        ['Speed', 'fastest', 'fast', 'fast'],
        ['Work to write', 'most', 'medium', 'least'],
        ['Easy to change?', 'hard', 'easy', 'easiest'],
        ['Error messages', 'best', 'basic', 'basic'],
        ['Who uses it', 'GCC, Clang, Go', 'configurable tools', 'student projects']
      ] },
      tk: 'No single best way: pick by speed, effort and how often the language changes.',
      ur: 'Koi aik behtareen tareeqa nahi: raftaar, mehnat aur tabdeeli dekh kar chuno.',
      n: { say: 'Walking, bus or car to university: each is best for a different distance and budget.', ask: 'Can one project mix them?', ans: 'Yes: prototype with Flex, later hand-code once the language is stable.', watch: 'Table-driven is NOT slow: one or two lookups per character.' } },

    { k: 'Idea', h: 'Which one would you choose?', ic: '🤔',
      pts: [
        ['🎓', 'Student project, deadline in one week  →  Flex (generated).', 'Student project, aik hafte ki deadline → Flex.'],
        ['⚙️', 'Users add their own token rules while the tool runs  →  table-driven.', 'User chalte waqt naye qaide dalein → table wala.'],
        ['🌍', 'A compiler used by millions  →  hand-coded.', 'Lakhon log istemal karein → haath ka likha.'],
        ['🔄', 'Language still changing every week  →  NOT hand-coded.', 'Zabaan har hafte badle → haath ka nahi.']
      ],
      tk: 'Always give two reasons for your choice.',
      ur: 'Apne faisle ki hamesha do wajah batao.',
      n: { say: 'Read each scenario, cover the answer, and let students vote first.', ask: 'Your company invents a config language. Which way?', ans: 'Usually generated: quick to write, easy to change.', watch: '' } },

    { k: 'Quiz', h: 'Your turn: generated scanners', ic: '🙋',
      quiz: [
        ['Which tool writes plain code, no table?', 're2c'],
        ['Flex output is…', 'tables + a driver'],
        ['Cells in a table = ?', 'states × columns'],
        ['Easiest to add a new token?', 'Generated (one line)']
      ],
      tk: 'Flex = table + loop, re2c = plain code, hand-coded = fastest.',
      ur: 'Flex = table aur loop, re2c = seedha code, haath ka = sab se tez.',
      n: { say: 'Give 20 seconds per question.', ask: 'What is yy_ec in Flex?', ans: 'The character class array (our charClass).', watch: '' } },

    { k: 'Summary', h: 'The exam table: every part and its job', ic: '📋',
      tbl: { w: [0.24, 0.34, 0.42], h: ['Part', 'Job', 'Example'], r: [
        ['charClass[c]', 'character → its class', "charClass['x'] = letter"],
        ['delta[s][class]', 'the next state', 'delta[s0][digit] = s2'],
        ['se', 'dead end: stop before it', 'delta[s2][letter] = se'],
        ['accepting[s]', 'is s good? which token?', 's1 → ID'],
        ['driver loop', 'same code for every language', 'peek, look up, move'],
        ['rollback', 'back to the last good place', '12.x → NUM 12']
      ] },
      tk: 'Table = the language; driver = always the same; rollback = longest match.',
      ur: 'Table = zabaan; driver = hamesha wohi; rollback = sab se lamba match.',
      n: { say: 'Cover the Example column and ask for one example each. Typical exam question: “Give the table with character classes for identifiers and integers and trace the driver on 12.x.”', ask: 'To allow $ in names, which part changes?', ans: 'Only charClass: map $ to letter.', watch: 'Students mix up se (in the table) with BAD (on the rollback stack).' } }
  ]
};
