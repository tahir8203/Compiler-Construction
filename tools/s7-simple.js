/* Session 7 for the PowerPoint, written to be as easy as Session 6 (December 2026).
   Topic: hand-coded scanners — turning the Session 6 transition diagrams into real code.
   Same slide kinds as tools/s6-simple.js. Every slide: one small idea, an everyday example,
   a "Remember" line (tk) and a Roman Urdu line (ur); point and step cards carry their own Urdu line.
   Text is only entity-decoded by s7-pptx.js, so < and > can be written as they are. */

const NAME = (y, g = [0, 0, 0]) => ({
  r: 0.45, start: '9', notes: { '9': 'start', '10': 'inside the name', '11*': 'token id' },
  states: [['9', 2.6, y], ['10', 6.4, y, false, g[0]], ['11*', 10.2, y, true, g[2]]],
  edges: [['9', '10', 'letter', 0, g[0]], ['10', '10', 'letter, digit', 'up', g[1]], ['10', '11*', 'other', 0, g[2]]]
});
const NUM = (y, g = [0, 0, 0, 0]) => ({
  r: 0.42, start: 'A', notes: { 'A': 'start', 'B': 'whole part', 'C': 'just read .', 'D': 'fraction', 'E*': 'token num' },
  states: [['A', 1.9, y], ['B', 4.4, y, false, g[0]], ['C', 6.9, y, false, g[1]], ['D', 9.4, y, false, g[1]], ['E*', 11.9, y, true, g[3]]],
  edges: [['A', 'B', 'digit', 0, g[0]], ['B', 'B', 'digit', 'up', g[0]], ['B', 'C', '.', 0, g[1]], ['C', 'D', 'digit', 0, g[1]],
          ['D', 'D', 'digit', 'up', g[2]], ['D', 'E*', 'other', 0, g[3]]]
});
const LT = (y) => ({
  r: 0.42, start: '0', noteSide: 'right', notes: { '0': 'start', '1': 'saw <', '2': 'token LE  ( <= )', '4*': 'token LT  ( < )' },
  states: [['0', 2.4, y], ['1', 6.0, y], ['2', 9.6, y - 0.75, true], ['4*', 9.6, y + 0.75, true]],
  edges: [['0', '1', '<', 0], ['1', '2', '=', 0], ['1', '4*', 'other', 0, 0, 'below']]
});

module.exports = {
  num: 7,
  short: 'Hand-Coded Scanners',
  title: 'Hand-Coded Scanners',
  subtitle: 'Turning the transition diagrams of Session 6 into real code',
  week: 'Week 4  ·  Implementing scanners  ·  Muhammad Tahir Mehmood',
  intro: 'Last time we drew transition diagrams and let Lex write the scanner. Today we write the scanner ourselves: every circle and arrow of a diagram becomes a few lines of code. We learn nextChar(), peek(), the keyword table, longest match by hand, line and column numbers, and error messages.',
  chips: ['getToken()', 'nextChar()', 'peek()', 'while', 'if (isLetter(c))', 'line 2, col 5', '<= first'],
  obj: [
    'Say what getToken() does and what a Token holds.',
    'Use nextChar(), peek() and retract() to read the input.',
    'Turn a transition diagram into if and while code.',
    'Write the code for names, keywords, numbers and operators.',
    'Keep line and column numbers and print a clear error message.'
  ],
  rev: [
    'A hand-coded scanner is a DFA written as if, while and switch.',
    'getToken() returns ONE token per call, with its line and column.',
    'nextChar() reads and moves on. peek() only looks.',
    'Circle → place in code, arrow → if, loop → while, double circle → return.',
    'Read the whole word, then check the keyword table.',
    'Peek for the second character first: <= before <.',
    'Skip blanks and comments; report bad characters as file:line:col.'
  ],
  homework: [
    'Write the identifier branch from memory, using nextChar() and peek().',
    'Trace  a<=b  and  x1y2=3.25;  token by token, with line:col.',
    'Add the operator  >=  to the operator code. Which case do you test first?'
  ],
  sections: ['The big idea', 'Reading the input', 'Diagram to code', 'Numbers and operators', 'The whole scanner'],
  sectionOf: i => module.exports.slides.slice(0, i + 1).filter(x => x.sec).length - 1,
  slides: [
    /* ---------- The big idea ---------- */
    { sec: true, k: 'Idea', h: 'Last time and today', ic: '🔗',
      pts: [
        ['6', 'Session 6: we DREW diagrams, and Lex wrote the scanner for us.', 'Session 6: humne diagram banaye, aur Lex ne scanner khud likh diya.'],
        ['7', 'Session 7: we WRITE the scanner ourselves, in C-like code.', 'Session 7: ab scanner hum khud code mein likhenge.'],
        ['🔁', 'Each circle and arrow of a diagram becomes a few lines of code.', 'Diagram ka har circle aur har teer code ki chand lines ban jata hai.'],
        ['🎯', 'By the end of class: a small scanner of about 50 lines.', 'Class ke aakhir tak: taqreeban 50 lines ka chhota sa scanner.']
      ],
      tk: 'Today = the same diagrams, but written by hand as code.',
      ur: 'Aaj wohi diagrams, magar hum unhein haath se code mein likhenge.',
      n: { say: 'Draw the name diagram 9 → 10 → 11* on the board from memory. Ask: how would you write this in C? Take two or three ideas.', ask: 'Why write a scanner by hand if Lex can do it?', ans: 'Big compilers want speed, clear error messages and full control. The next slides show this.', watch: 'Keep the Session 6 diagrams on a side board all lesson.' } },

    { k: 'Idea', h: 'A scanner is a careful reader', ic: '📖',
      pts: [
        ['👆', 'It reads the program ONE character at a time, with a finger.', 'Scanner program ko aik aik character kar ke parhta hai, ungli rakh kar.'],
        ['🤔', 'After each character it asks: does the word go on, or stop here?', 'Har character ke baad sochta hai: lafz aage chalega ya yahin khatam?'],
        ['🏷️', 'When a word ends, it writes a small card: a token.', 'Jab lafz khatam ho, aik chhota card likhta hai: yahi token hai.'],
        ['🧒', 'Just like a child reading  c-o-u-n-t-1  and then saying “count1”.', 'Bilkul jaise bachcha c-o-u-n-t-1 hijje kar ke kehta hai “count1”.']
      ],
      tk: 'Today we teach the computer to read like this, using simple if and while.',
      ur: 'Aaj hum computer ko isi tarah parhna sikhayenge, sirf if aur while se.',
      n: { say: 'Read  count1 <= 42  slowly, letter by letter, pointing with a pen. Stop where each word ends and write a card for it.', ask: 'How did you know count1 ended?', ans: 'The next character was a blank: not a letter or digit.', watch: 'This finger picture is used all lesson.' } },

    { k: 'Concept', h: 'Three ways to build the same scanner', ic: '🧭',
      p: 'Every scanner runs a DFA. The only question: where does the DFA live?',
      tbl: { w: [0.24, 0.46, 0.3], h: ['Way', 'Where the DFA lives', 'When we study it'], r: [
        ['Hand-coded', 'inside if, while and switch code', 'today (Session 7)'],
        ['Table-driven', 'in a table, read by a small loop', 'Session 8'],
        ['Generated', 'a tool like Lex makes it for you', 'Session 6 and 8']
      ] },
      tk: 'Same DFA, three ways to build it. They all find exactly the same tokens.',
      ur: 'DFA aik hi hai, banane ke teen tareeqe. Teeno aik jaise tokens dhoondte hain.',
      n: { say: 'Directions to a friend’s house: memorise the turns (hand-coded), carry a printed table of turns (table-driven), or let Google Maps work it out (generated).', ask: 'Which way is “correct”?', ans: 'All three, if they come from the same DFA. They differ in speed and effort, not in the tokens they find.', watch: 'Hand-coded does NOT mean “no DFA”. The DFA is hidden in the code.' } },

    { k: 'Idea', h: 'Why do real compilers write it by hand?', ic: '🧵',
      pts: [
        ['🏎️', 'Speed: plain if and while code runs very fast.', 'Raftaar: seedha if aur while code bohat tez chalta hai.'],
        ['🩺', 'Clear error messages, exactly the way the authors want.', 'Ghalti ke paigham bilkul waise jaise banane wale chahte hain.'],
        ['🧩', 'Odd rules are easy, like nested comments or Python indentation.', 'Ajeeb qaide bhi aasan: jaise comments ke andar comments.'],
        ['✂️', 'Like a tailor: hand-stitched clothes take longer but fit perfectly.', 'Jaise darzi: haath ki silai der leti hai magar fitting kamaal ki.']
      ],
      tk: 'GCC, Clang and Go all use hand-written scanners.',
      ur: 'GCC, Clang aur Go jaise bare compilers scanner haath se likhte hain.',
      n: { say: 'Production compilers do not use Lex. Their scanners are hand-written because speed and error messages matter to millions of users.', ask: 'When would you still choose Lex?', ans: 'For a quick project or a language that changes often: Lex is faster to write.', watch: 'Do not say generated scanners are always slow. Session 8 shows they can be fast too.' } },

    { k: 'Concept', h: 'The plan: one function,  getToken()', ic: '🎯',
      steps: [
        ['The parser calls  getToken()  when it wants the next token.', 'Parser jab agla token chahta hai to getToken() ko bulata hai.'],
        ['getToken()  skips blanks and comments.', 'getToken() pehle spaces aur comments chhorta hai.'],
        ['It reads ONE lexeme and makes ONE token.', 'Phir aik lexeme parhta hai aur aik token banata hai.'],
        ['It returns the token. The next call starts where this one stopped.', 'Token wapas karta hai. Agli baar wahin se shuru karta hai jahan ruka tha.']
      ],
      tk: 'One call → one token. Like a waiter: one ring of the bell, one dish.',
      ur: 'Aik call, aik token. Jaise waiter: aik ghanti, aik plate.',
      n: { say: 'The waiter brings exactly one dish every time the cook rings the bell. The parser is the one ringing.', ask: 'Why not give the parser ALL tokens at once in a list?', ans: 'You can, but compilers usually scan on demand: less memory, and the parser can stop at the first big error.', watch: 'getToken() remembers where it stopped: the position is kept between calls.' } },

    { k: 'Example', h: 'What does a token hold?', ic: '📦',
      lines: [
        ['struct Token {', 'A small box that holds ONE token.', 'Aik token ke liye chhota sa dabba.'],
        ['    int kind;', 'WHAT it is: ID, NUM, IF, RELOP …', 'Yeh kya hai: naam, number, keyword …'],
        ['    string lexeme;', 'The real text, like  "count1".', 'Asal text, jaise "count1".'],
        ['    int attr;', 'Extra info, like  LE  for  <=.', 'Izafi maloomat, jaise <= ke liye LE.'],
        ['    int line, col;', 'WHERE it starts in the file.', 'File mein kahan se shuru hota hai.']
      ],
      tk: 'A token = its kind + its text + extra info + its position.',
      ur: 'Token mein chaar cheezein: qisam, asal text, izafi maloomat, aur jagah (line, col).',
      n: { say: 'Write the struct on the board. Point out line and col: storing them costs little and makes every later error message better.', ask: 'For  <=  what are kind and attr?', ans: 'kind = RELOP, attr = LE.', watch: 'Keep the kind (ID) separate from the attribute (which name). Students often mix them.' } },

    { k: 'Example', h: 'A token, field by field', ic: '🔍',
      p: 'Line 1 is   if (count1 <= 42)   — here are two of its tokens:',
      tbl: { w: [0.2, 0.4, 0.4], h: ['Field', 'Token for  count1', 'Token for  <='], r: [
        ['kind', 'ID', 'RELOP'],
        ['lexeme', '"count1"', '"<="'],
        ['attr', 'its symbol-table entry', 'LE  (less or equal)'],
        ['line, col', '1, 5', '1, 12']
      ] },
      tk: 'The parser never sees characters. It only sees these small records.',
      ur: 'Parser kabhi characters nahi dekhta, sirf yeh chhote records dekhta hai.',
      n: { say: 'Count the columns with the class: i=1, f=2, space=3, (=4, c=5. So count1 starts at column 5.', ask: 'Where does  42  start?', ans: 'Line 1, column 15.', watch: 'Columns start at 1, not 0.' } },

    { k: 'Concept', h: 'Five words you will hear today', ic: '📚',
      tbl: { w: [0.2, 0.42, 0.38], h: ['Word', 'Simple meaning', 'Roman Urdu'], r: [
        ['buffer', 'the program text, kept in memory', 'memory mein rakha program ka text'],
        ['lexeme', 'the piece of text of one word', 'aik lafz ka asal text'],
        ['token', 'the card we make for that word', 'us lafz ka card'],
        ['peek', 'look at the next character, do not take it', 'agla character sirf dekho'],
        ['EOF', 'End Of File: nothing left to read', 'file khatam, parhne ko kuch nahi']
      ] },
      tk: 'Lexeme = the text  count1.  Token = the card  ID "count1".',
      ur: 'Lexeme asal text hai, token us ka card hai.',
      n: { say: 'Write the five words on a corner of the board and leave them there all lesson.', ask: 'In  x = 5 ,  what is the lexeme of the second token?', ans: '"="  (its token is ASSIGN).', watch: 'Students mix up lexeme and token.' } },

    { k: 'Quiz', h: 'Your turn: the big idea', ic: '🙋',
      quiz: [
        ['Hand-coded: where is the DFA?', 'Inside if / while / switch code'],
        ['How many tokens per getToken() call?', 'Exactly one'],
        ['Who calls getToken()?', 'The parser'],
        ['Why keep line and col in a token?', 'For clear error messages']
      ],
      tk: 'Hand-coded scanner = DFA in code; one token per call, with its position.',
      ur: 'Haath ka scanner = code mein DFA; har call par aik token, apni jagah ke saath.',
      n: { say: 'Give 20 seconds per question.', ask: 'Which big compilers hand-code their scanner?', ans: 'GCC, Clang, Go.', watch: '—' } },

    /* ---------- Reading the input ---------- */
    { sec: true, k: 'Concept', h: 'Two fingers on the input', ic: '👉',
      p: 'The source text sits in a buffer. The scanner keeps two markers in it:',
      tbl: { w: [0.26, 0.74], h: ['Marker', 'Its job'], r: [
        ['lexemeBegin', 'the START finger: where this word starts'],
        ['forward', 'the READING finger: the next character to read'],
        ['the lexeme', 'the text between the two fingers']
      ] },
      tk: 'Like highlighting a word: one end is where you started, the other is where your pen is now.',
      ur: 'Jaise highlighter: aik sira jahan se shuru kiya, doosra jahan qalam abhi hai.',
      n: { say: 'Move two pens along a word on the board. At the start of each token set lexemeBegin = forward, then move forward until the token ends.', ask: 'Is buf[forward] part of the lexeme?', ans: 'No. forward points to the next UNREAD character.', watch: 'Off-by-one errors start here.' } },

    { k: 'Animation', h: 'Watch the two fingers move:  count1 <= 42', ic: '👆',
      ptr: { buf: 'count1 <= 42', steps: [
        [0, 0, 'Start: BOTH fingers on box 0. Nothing is read yet, so the lexeme is empty.'],
        [0, 1, "nextChar() reads  c  (box 0). The reading finger moves to box 1."],
        [0, 2, "nextChar() reads  o.  Reading finger → box 2. Start finger does NOT move."],
        [0, 3, "nextChar() reads  u.  The amber boxes (between the fingers) are the lexeme."],
        [0, 4, "nextChar() reads  n.  Reading finger → box 4."],
        [0, 5, "nextChar() reads  t.  Reading finger → box 5."],
        [0, 6, "nextChar() reads  1.  Reading finger → box 6 (the blank)."],
        [0, 6, "peek() looks at box 6: a blank, not a letter or digit. STOP. Token: ID \"count1\".", 6],
        [7, 7, "New token: the blank is skipped (forward → 7), then start finger jumps to 7 too."],
        [7, 8, "nextChar() reads  <.  Reading finger → box 8."],
        [7, 8, "peek() looks at box 8: it is  = !  So the token is longer.", 8],
        [7, 9, "nextChar() reads  =.  Lexeme = boxes 7, 8 = \"<=\".  Token: RELOP LE."]
      ] },
      tk: 'Start finger waits, reading finger walks. Lexeme = the boxes between them.',
      ur: 'Start ungli lafz ke shuru mein rukti hai, reading ungli chalti hai. Dono ke beech ke dabbe = lexeme.',
      n: { say: 'Click slowly. Use two real fingers on the board buffer while the slide moves. Say each time: which finger moved, and why.', ask: 'After the last click, where does the next token start?', ans: 'At box 9 (a blank, skipped), so 42 starts at box 10.', watch: 'The box under the reading finger is NOT yet part of the lexeme: it is the NEXT box to read.' } },

    { k: 'Example', h: 'The two fingers: summary table', ic: '✌️',
      p: 'Buffer:   c o u n t 1 ␣ < = ␣ 4 2      (index 0 is c)',
      tbl: { w: [0.36, 0.2, 0.16, 0.28], h: ['Moment', 'lexemeBegin', 'forward', 'Lexeme'], r: [
        ['start of token 1', '0', '0', '(empty)'],
        ['after reading count1', '0', '6', '"count1"'],
        ['start of token 2 (blank skipped)', '7', '7', '(empty)'],
        ['after reading <=', '7', '9', '"<="']
      ] },
      tk: 'Lexeme = buf[lexemeBegin … forward − 1]. Then the next token starts at forward.',
      ur: 'Lexeme = lexemeBegin se forward se aik pehle tak. Agla token forward se shuru.',
      n: { say: 'Do this with two fingers on the board buffer.', ask: 'What are the two markers after reading 42?', ans: 'lexemeBegin = 10, forward = 12, lexeme "42".', watch: 'The blank at index 6 is skipped, so token 2 starts at 7.' } },

    { k: 'Example', h: 'Three tiny helper routines', ic: '🧰',
      lines: [
        ['char nextChar() {', 'READ the next character …', 'Agla character PARHO …'],
        ['    return buf[forward++]; }', '… and move the finger one step on.', '… aur ungli aik qadam aage le jao.'],
        ['char peek() {', 'Only LOOK at the next character …', 'Agle character ko sirf DEKHO …'],
        ['    return buf[forward]; }', '… the finger stays where it is.', '… ungli wahin rehti hai.'],
        ['void retract() { forward--; }', 'GIVE BACK one: finger one step back.', 'Aik WAPAS do: ungli aik qadam peeche.']
      ],
      tk: 'Every arrow in a diagram becomes one or two calls of these three helpers.',
      ur: 'Diagram ka har teer in teen chhote functions ki aik do calls ban jata hai.',
      n: { say: 'Read each line aloud. forward++ means: take the character, THEN move one step.', ask: 'Which helper changes forward the wrong way round?', ans: 'retract(): it moves forward back by one.', watch: 'Only nextChar() really consumes a character.' } },

    { k: 'Idea', h: 'nextChar()  and  peek()  in everyday words', ic: '🍽️',
      pts: [
        ['👆', 'nextChar(): read the next dish on the menu AND move your finger on.', 'nextChar(): menu ki agli dish parho aur ungli aage le jao.'],
        ['👀', 'peek(): only glance at the next dish. Your finger stays.', 'peek(): sirf agli dish par nazar dalo. Ungli wahin rehti hai.'],
        ['↩️', 'retract(): move your finger back one dish.', 'retract(): ungli aik dish peeche le aao.'],
        ['💡', 'Peek first, then decide. Then we rarely need retract().', 'Pehle peek karo, phir faisla. Is tarah retract ki zaroorat kam parti hai.']
      ],
      tk: 'nextChar() moves. peek() only looks. retract() moves back.',
      ur: 'nextChar() aage barhta hai, peek() sirf dekhta hai, retract() peeche jata hai.',
      n: { say: 'Use a real menu or a printed line. Let one student be the finger.', ask: 'Which one should we use to look at the character AFTER a name?', ans: 'peek(): we must not eat the blank or the ; that ends the name.', watch: 'Students call nextChar() just to “check” a character and forget to give it back.' } },

    { k: 'Animation', h: 'Why do we need  retract() ?   Watch  x<1', ic: '↩️',
      ptr: { buf: 'x<1', steps: [
        [1, 1, 'x is already a token. Both fingers are on box 1 (the <).'],
        [1, 2, 'nextChar() returns  <.  Reading finger → box 2.'],
        [1, 3, 'nextChar() returns  1.  Not  = !  We read ONE box too many.'],
        [1, 2, 'retract(): reading finger goes BACK to box 2. The 1 is given back.'],
        [1, 2, 'Lexeme = box 1 only = "<".  Token: RELOP LT.  The next token starts at box 2.']
      ] },
      tk: 'retract() = “oops, one too many”: the reading finger steps back one box.',
      ur: 'retract() yani “ghalti se aik zyada parh liya, wapas do”. Reading ungli aik dabba peeche.',
      n: { say: 'Act it out: read <, read 1, “oops!”, step back. Then show that peek() would have avoided the oops.', ask: 'Which box will the next getToken() read first?', ans: 'Box 2, the digit 1.', watch: 'retract() moves only the reading finger, never the start finger.' } },

    { k: 'Animation', h: 'The same, with  peek():  no oops', ic: '👀',
      ptr: { buf: 'x<1', steps: [
        [1, 1, 'Again both fingers on box 1 (the <).'],
        [1, 2, 'nextChar() returns  <.  Reading finger → box 2.'],
        [1, 2, 'peek() looks at box 2: it is  1,  not  = .  The finger does NOT move.', 2],
        [1, 2, 'So we stop right here. Lexeme "<", token RELOP LT. Nothing to give back!']
      ] },
      tk: 'peek() first, then decide. Then we never read too far, and retract() is not needed.',
      ur: 'Pehle peek(), phir faisla. Is tarah zyada parhte hi nahi, retract() ki zaroorat nahi.',
      n: { say: 'Put this slide next to the previous one: same result, one step less, no going back.', ask: 'Which is safer, and why?', ans: 'peek(): we never move the finger too far, so there is nothing to undo.', watch: '' } },

    { k: 'Example', h: 'Both ways in one table:  x<1', ic: '🔍',
      p: 'buf = x < 1    ·    both fingers start on box 1 (the <)',
      tbl: { w: [0.26, 0.24, 0.22, 0.28], h: ['Call', 'Returns', 'forward', 'Note'], r: [
        ['nextChar()', "'<'", '1 → 2', 'read it'],
        ['nextChar()', "'1'", '2 → 3', 'read too far!'],
        ['retract()', '—', '3 → 2', 'gave 1 back'],
        ['peek()  (better)', "'1'", 'stays 2', 'only looked'],
        ['lexeme', '"<"', '—', 'boxes 1 … 1']
      ] },
      tk: 'Watch forward: nextChar() +1, retract() −1, peek() stays. The lexeme stops BEFORE forward.',
      ur: 'forward par nazar rakho: nextChar() +1, retract() −1, peek() wahin. Lexeme forward se pehle khatam.',
      n: { say: 'Cover the forward column and let students fill it from the two animations.', ask: 'After this, what does the next getToken() read first?', ans: 'The 1 at box 2.', watch: 'The lexeme stops BEFORE forward.' } },

    { k: 'Example', h: 'Keeping the line and column', ic: '📏',
      lines: [
        ['int line = 1, col = 1;', 'We start at line 1, column 1.', 'Shuru mein line 1, column 1.'],
        ['char c = buf[forward++];', 'Read one character (inside nextChar).', 'Aik character parho (nextChar ke andar).'],
        ["if (c == '\\n')", 'Was it Enter (a new line)?', 'Kya yeh Enter tha (nayi line)?'],
        ['    { line++; col = 1; }', 'Yes: next line, back to column 1.', 'Haan: agli line, column phir 1.'],
        ['else col++;', 'No: one column to the right.', 'Nahi: aik column aage.'],
        ['return c;', 'Give the character back to the caller.', 'Character wapas de do.']
      ],
      tk: 'Only nextChar() moves the position. A newline sets col back to 1.',
      ur: 'Sirf nextChar() jagah badalta hai. Nayi line par col phir 1 ho jata hai.',
      n: { say: 'Like a car’s odometer: every metre moves it forward; a new trip resets the trip counter.', ask: 'Why must peek() NOT change line or col?', ans: 'It does not consume anything. If it counted, the same newline would be counted twice.', watch: '\\n is the newline character.' } },

    { k: 'Example', h: 'Line and column, step by step', ic: '🧮',
      p: 'Input:   a ⏎ b c        (⏎ = new line)',
      tbl: { w: [0.34, 0.33, 0.33], h: ['After reading', 'line', 'col'], r: [
        ['(start)', '1', '1'],
        ['a', '1', '2'],
        ['⏎', '2', '1'],
        ['b', '2', '2'],
        ['c', '2', '3']
      ] },
      tk: 'Save (line, col) BEFORE reading the first character of a token. Then b is at 2:1.',
      ur: 'Token ka pehla character parhne se PEHLE (line, col) save karo. Tab b ki jagah 2:1.',
      n: { say: 'Two counters on the board. Ask: if the token b starts here, what position does it get?', ask: 'What goes wrong if we save the position AFTER reading b?', ans: 'We get 2:2, one column too far.', watch: 'Save first, then read.' } },

    { k: 'Quiz', h: 'Your turn: reading the input', ic: '🙋',
      quiz: [
        ['Which helper never moves forward?', 'peek()'],
        ['Which helper updates line and col?', 'Only nextChar()'],
        ['lexemeBegin = 3, forward = 6: lexeme length?', '3 characters'],
        ['After reading a newline, col = ?', '1']
      ],
      tk: 'peek() looks, nextChar() reads and counts, retract() gives back.',
      ur: 'peek() dekhta hai, nextChar() parhta aur ginta hai, retract() wapas deta hai.',
      n: { say: 'Let pairs discuss for one minute.', ask: 'buf[forward]: read yet or not?', ans: 'Not yet: it is the NEXT character.', watch: '—' } },

    /* ---------- Diagram to code ---------- */
    { sec: true, k: 'Concept', h: 'Five rules: diagram → code', ic: '🔁',
      tbl: { w: [0.3, 0.3, 0.4], h: ['In the diagram', 'In the code', 'Name diagram example'], r: [
        ['start circle', 'the start of a branch', 'if (isLetter(c)) {'],
        ['arrow', 'an  if  test on the character', 'isLetter(c)'],
        ['loop on a circle', 'a  while  loop', 'while (isLetterOrDigit(peek()))'],
        ['double circle', 'a  return', 'return Token(ID, ...)'],
        ['*  (give back)', 'nothing: we only peeked', '—']
      ] },
      tk: 'Circles → places in code, arrows → if, loops → while, double circle → return.',
      ur: 'Circle code mein jagah, teer = if, loop = while, double circle = return.',
      n: { say: 'Like turning a flowchart into a recipe: each box a step, each diamond an if, each “repeat until golden” a loop.', ask: 'Why does the * disappear?', ans: 'We use peek() to look at the extra character without reading it, so nothing has to be given back.', watch: 'This table is an exam favourite.' } },

    { k: 'Animation', h: 'The name diagram, as code', ic: '🔤',
      dia: NAME(3.4, [1, 2, 3]),
      caps: ['Start in 9: this is the start of the name branch.', 'Click 1 – arrow 9 → 10 is a test:   if (isLetter(c))', 'Click 2 – the loop on 10 is:   while (isLetterOrDigit(peek())) nextChar();', 'Click 3 – double circle 11* is:   return Token(ID, lexeme());'], capY: 5.0, capW: 11.9,
      tk: 'Read the diagram arrow by arrow, and write one line of code for each.',
      ur: 'Diagram ko teer ba teer parho, aur har teer ke liye code ki aik line likho.',
      n: { say: 'Click slowly. After each click, write the code line on the board next to the arrow.', ask: 'Which part of the diagram became the while loop?', ans: 'The loop “letter, digit” on state 10.', watch: 'The loop uses peek(), so the blank after the name is not eaten.' } },

    { k: 'Example', h: 'Names and keywords in code', ic: '💻',
      lines: [
        ['if (isLetter(c)) {', 'First character is a letter: a name starts.  (9 → 10)', 'Pehla character letter hai: naam shuru.'],
        ['  while (isLetterOrDigit(peek()))', 'Is the NEXT one a letter or digit?  (loop on 10)', 'Kya agla bhi letter ya digit hai?'],
        ['      nextChar();', 'Yes: eat it, and ask again.', 'Haan: usay le lo, aur phir poochho.'],
        ['  string w = lexeme();', 'No: the word is finished. Cut it out.', 'Nahi: lafz poora ho gaya, usay kaat lo.'],
        ['  if (isKeyword(w)) return Token(w);', 'Is it in the keyword list? Keyword token.', 'Keyword list mein hai? To keyword token.'],
        ['  return Token(ID, w); }', 'Not a keyword: it is a name (ID).  (11*)', 'Keyword nahi: to yeh naam (ID) hai.']
      ],
      tk: 'Read the WHOLE word first. Only then ask: keyword or name?',
      ur: 'Pehle poora lafz parho. Phir poochho: keyword hai ya naam?',
      n: { say: 'Click line by line. Same as the gate guard who reads your full name before checking the VIP list. This is the keyword-table method from Session 6.', ask: 'Where is the * of state 11 in this code?', ans: 'Nowhere: we only peeked at the blank, so nothing is given back.', watch: 'Who read the first letter c? getToken(), with nextChar(), just before this branch.' } },

    { k: 'Animation', h: 'Run the name code on  while1 ;', ic: '▶️',
      run: { dia: NAME(4.2), input: 'while1;', path: ['9', '10', '10', '10', '10', '10', '10', '11*'], ok: true, text: '✓ "while1" not a keyword → ID' },
      tk: 'w, h, i, l, e, 1 are read in the loop. ; is only peeked. "while1" is not a keyword → ID.',
      ur: 'while1 poora parha gaya; ; sirf dekha. while1 keyword nahi, is liye naam (ID).',
      n: { say: 'Compare with  while(  : there the loop stops at ( and w = "while", which IS a keyword → WHILE.', ask: 'What would  while(  give?', ans: 'The keyword token WHILE.', watch: 'Do not stop at the first five letters: the whole word decides.' } },

    { k: 'Example', h: 'Keyword or name? Try these words', ic: '🔑',
      tbl: { w: [0.2, 0.3, 0.26, 0.24], h: ['Input', 'Loop stops at', 'Word w', 'Token'], r: [
        ['while(', '(', 'while', 'WHILE (keyword)'],
        ['while1;', ';', 'while1', 'ID'],
        ['if x', 'blank', 'if', 'IF (keyword)'],
        ['iffy=2', '=', 'iffy', 'ID']
      ] },
      tk: 'The loop stops at the first character that is not a letter or digit.',
      ur: 'Loop pehle aise character par rukta hai jo na letter ho na digit.',
      n: { say: 'Cover the last two columns and let students predict.', ask: 'What about  _tmp ?', ans: 'With our test isLetter(c), _ is not a letter: error. In C we add  || c == \'_\'.', watch: '—' } },

    { k: 'Idea', h: 'The keyword list: like a VIP list', ic: '🛂',
      pts: [
        ['📋', 'The scanner keeps a list of keywords:  if, else, while, int …', 'Scanner ke paas keywords ki list hoti hai: if, else, while …'],
        ['🔍', 'After reading a whole word, it checks: is the word on the list?', 'Poora lafz parh kar dekhta hai: kya yeh list mein hai?'],
        ['✅', 'On the list → keyword token.  Not on the list → ID.', 'List mein hai = keyword. Nahi hai = naam (ID).'],
        ['📱', 'The check is instant, like typing a name in phone contacts.', 'Yeh check foran hota hai, jaise phone mein naam type karna.']
      ],
      tk: 'One list, one check per word: keyword or name.',
      ur: 'Aik list, har lafz ke liye aik check: keyword ya naam.',
      n: { say: 'A gate guard checks your full name against the VIP list. Real compilers keep the list in a hash table, so the check costs about one compare.', ask: 'Why not make one diagram path per keyword instead?', ans: 'Possible, but the diagram gets huge. The list is simpler and just as fast.', watch: 'Keep it simple: the idea is the list, not the hashing.' } },

    { k: 'Quiz', h: 'Your turn: diagram to code', ic: '🙋',
      quiz: [
        ['A loop on a circle becomes…', 'a while loop'],
        ['A double circle becomes…', 'a return'],
        ['while1 : keyword or ID?', 'ID (whole word is while1)'],
        ['Why peek() in the while test?', 'So the blank / ; is not eaten']
      ],
      tk: 'Loop → while, double circle → return, and always read the whole word first.',
      ur: 'Loop = while, double circle = return, aur hamesha poora lafz pehle parho.',
      n: { say: 'Give 20 seconds per question.', ask: 'Which part of the diagram becomes an if?', ans: 'An arrow.', watch: '—' } },

    /* ---------- Numbers and operators ---------- */
    { sec: true, k: 'Animation', h: 'The number diagram, as code', ic: '🔢',
      dia: NUM(3.4, [1, 2, 3, 4]),
      caps: ['Start in A: the number branch. (Letters A – E, as in Session 6.)', 'Click 1 – digits, and more digits: the loop on B is a  while.', 'Click 2 – a dot, but ONLY if a digit comes after it: an  if.', 'Click 3 – the digits after the dot: the loop on D, another  while.', 'Click 4 – double circle E*: the number is finished,  return.'], capY: 5.0, capW: 11.9,
      tk: 'Same rules as names: loops → while, the dot → an if, the double circle → return.',
      ur: 'Wohi qaide: loop = while, point = if, double circle = return.',
      n: { say: 'Click slowly and write each code line beside its arrow.', ask: 'What is peekAt(1)?', ans: 'Look TWO characters ahead (one past peek), without moving.', watch: 'The E (exponent) part works the same way; we leave it out to keep the code small.' } },

    { k: 'Example', h: 'Numbers in code', ic: '💻',
      lines: [
        ['if (isDigit(c)) {', 'First character is a digit: a number starts.', 'Pehla character digit hai: number shuru.'],
        ['  while (isDigit(peek())) nextChar();', 'Eat all the digits that follow.  (loop on B)', 'Aage ke saare digits le lo.'],
        ["  if (peek()=='.' && isDigit(peekAt(1)))", 'A dot, AND a digit after the dot?', 'Point hai, aur us ke baad digit bhi?'],
        ['      nextChar();', 'Yes: take the dot.', 'Haan: point le lo.'],
        ['      while (isDigit(peek())) nextChar();', 'Eat the digits after the dot.  (loop on D)', 'Point ke baad wale digits le lo.'],
        ['  return Token(NUM, lexeme()); }', 'The number is finished.  (E*)', 'Number poora ho gaya.']
      ],
      tk: 'Take the dot ONLY if a digit comes after it. Then nothing is ever given back.',
      ur: 'Point sirf tab lo jab us ke baad digit ho. Phir kuch wapas nahi karna parta.',
      n: { say: 'Click line by line. Before stepping onto a bridge, look two planks ahead. That is peekAt(1).', ask: 'Why peekAt(1) and not just peek()?', ans: 'peek() sees the dot; peekAt(1) checks that a digit follows the dot.', watch: '' } },

    { k: 'Idea', h: 'peek()  and  peekAt(1):  one step, two steps', ic: '👀',
      pts: [
        ['1', 'peek()  looks at the NEXT character.', 'peek() agla character dekhta hai.'],
        ['2', 'peekAt(1)  looks one further: the character AFTER the next.', 'peekAt(1) us se bhi aik aage dekhta hai.'],
        ['🦶', 'Neither of them moves the finger. Only nextChar() moves it.', 'Dono ungli nahi hilate. Sirf nextChar() hilata hai.'],
        ['🌉', 'Like checking two planks of a bridge before you step.', 'Jaise pul par qadam rakhne se pehle do takhte dekh lena.']
      ],
      tk: 'In  12.x :  peek() sees  .  and peekAt(1) sees  x  — so we do NOT take the dot.',
      ur: '12.x mein peek() ko . aur peekAt(1) ko x milta hai, is liye point nahi lete.',
      n: { say: 'Write 1 2 . x on the board, finger on the dot. peek is the dot, peekAt(1) is x.', ask: 'In  3.14 ,  finger on the dot: what does peekAt(1) see?', ans: 'The digit 1, so we take the dot.', watch: '' } },

    { k: 'Example', h: 'Why look two steps ahead?', ic: '🌉',
      tbl: { w: [0.18, 0.3, 0.2, 0.32], h: ['Input', 'After the digits', 'Token', 'Next call starts at'], r: [
        ['42;', 'peek is ;', 'NUM 42', ';'],
        ['3.14)', '. then 1: take it', 'NUM 3.14', ')'],
        ['12.x', '. then x: leave it', 'NUM 12', '.'],
        ['7.', '. then end: leave it', 'NUM 7', '.']
      ] },
      tk: 'Without peekAt(1),  12.x  would wrongly give the bad number  "12."',
      ur: 'peekAt(1) ke baghair 12.x se ghalat number "12." ban jata.',
      n: { say: 'Cover the Token column and ask students to predict.', ask: 'What token comes after NUM 12 in 12.x ?', ans: 'The dot (a DOT token, or an error if the language has none), then x.', watch: '—' } },

    { k: 'Animation', h: 'The  <  diagram, as code', ic: '⚖️',
      dia: LT(3.6),
      caps: [],
      tk: 'After < :  is the next one = ?  Yes → LE.  No → LT, and nothing is eaten.',
      ur: '< ke baad dekho: = hai? Haan to LE. Nahi to LT, aur agla character nahi khaya.',
      n: { say: 'This is the Session 6 diagram (without state 3, which C does not have). In code, “other → 4*” becomes: just return LT without reading the next character.', ask: 'Where is the * of 4* in the code?', ans: 'Nowhere: we only peeked, so nothing is given back.', watch: '' } },

    { k: 'Example', h: 'Operators: try the LONG one first', ic: '💻',
      lines: [
        ["case '<':", 'We have just read  <.', 'Humne abhi < parha.'],
        ["  if (peek() == '=') {", 'Is the next character  = ?', 'Kya agla character = hai?'],
        ['    nextChar(); return LE; }', 'Yes: take it. The token is  <=  (LE).', 'Haan: le lo. Token <= (LE) hai.'],
        ['  return LT;', 'No: the token is  <  (LT). Next char untouched.', 'Nahi: token < (LT). Agla character nahi chhua.'],
        ["case '=':  ... same idea ...", 'Same pattern:  ==  (EQ)  or  =  (ASSIGN).', 'Yahi tareeqa: == (EQ) ya = (ASSIGN).']
      ],
      tk: 'Peek for the second character FIRST. That is longest match, written by hand.',
      ur: 'Pehle doosra character dekho. Yahi "sab se lamba match" hai, haath se likha hua.',
      n: { say: 'A shopkeeper hears “two” and waits: is it two or twenty? Only when the customer stops does he write the number.', ask: 'In C, what is = alone and what is == ?', ans: '= is assignment (ASSIGN); == is the equality test (EQ).', watch: 'Testing the short case first is the classic bug: <= becomes two tokens.' } },

    { k: 'Example', h: 'Run the operator code', ic: '🧪',
      tbl: { w: [0.18, 0.3, 0.52], h: ['Input', 'peek() sees', 'Tokens'], r: [
        ['a<=b', '=', 'ID a,  RELOP LE,  ID b'],
        ['a<b', 'b', 'ID a,  RELOP LT,  ID b'],
        ['x==y', '=', 'ID x,  RELOP EQ,  ID y'],
        ['x=5', '5', 'ID x,  ASSIGN,  NUM 5']
      ] },
      tk: 'When peek() does not see = , the short token is returned and the next character stays unread.',
      ur: 'Jab peek() ko = na mile, chhota token wapas, aur agla character parha hi nahi gaya.',
      n: { say: 'Trace a<b: read <, peek sees b, return LT. b is still waiting for the next call.', ask: 'How would you add >= ?', ans: 'case \'>\': if (peek() == \'=\') { nextChar(); return GE; } return GT;', watch: '' } },

    { k: 'Concept', h: 'The classic bug: short one first', ic: '🐞',
      steps: [
        ['Wrong:  case \'<\': return LT;   — it returns at once.', 'Ghalat: < milte hi foran LT wapas kar diya.'],
        ['Input  <= :  the < gives LT …', 'Input <= par: < se LT ban gaya …'],
        ['… then the next call reads = alone and gives ASSIGN.', '… phir agli call mein akela = ASSIGN ban gaya.'],
        ['One token  <=  became TWO tokens. Always test the long form first.', 'Aik token <= do tokens ban gaya. Hamesha lamba pehle check karo.']
      ],
      tk: 'Long form first (<=), short form second (<).',
      ur: 'Pehle lamba (<=), phir chhota (<).',
      n: { say: 'Write the wrong code on the board, run a<=b through it, and let students find the bug.', ask: 'Is this the same rule Lex uses?', ans: 'Yes: longest match from Session 6.', watch: '' } },

    { k: 'Quiz', h: 'Your turn: numbers and operators', ic: '🙋',
      quiz: [
        ['12.x : which number?', 'NUM 12 (dot left unread)'],
        ['3.25; : which number?', 'NUM 3.25'],
        ['a<=b : how many tokens?', 'Three: ID, RELOP LE, ID'],
        ['Which case is tested first for < ?', 'peek() == \'=\'  (the long one)']
      ],
      tk: 'Look ahead before you take: the dot needs a digit, < checks for = first.',
      ur: 'Lene se pehle aage dekho: point ke baad digit, aur < ke baad = pehle check.',
      n: { say: 'Give 20 seconds per question.', ask: 'x==y : how many tokens?', ans: 'Three: ID x, RELOP EQ, ID y.', watch: '' } },

    /* ---------- The whole scanner ---------- */
    { sec: true, k: 'Example', h: 'Skipping blanks and  //  comments', ic: '🧹',
      lines: [
        ['for (;;) {', 'Repeat again and again …', 'Baar baar dohrao …'],
        ['  if (isspace(peek())) nextChar();', 'A blank (space, tab, Enter)? Eat it.', 'Khali jagah hai? Usay chhor do.'],
        ["  else if (peek()=='/' && peekAt(1)=='/')", 'Two slashes  //  ? A comment starts.', 'Do slash // hain? Comment shuru.'],
        ["    while (peek()!='\\n' && peek()!=EOF)", 'Until the line ends OR the file ends …', 'Jab tak line ya file khatam na ho …'],
        ['        nextChar();', '… eat the comment.', '… comment chhorte jao.'],
        ['  else return; }', 'Anything else: a real token starts. Stop.', 'Kuch aur hai: asal token shuru. Ruk jao.']
      ],
      tk: 'Keep skipping until the next character starts a real token, or the file ends.',
      ur: 'Tab tak chhorte raho jab tak asal token shuru na ho, ya file khatam na ho.',
      n: { say: 'Before reading a letter aloud you skip empty lines and doodles in the margin.', ask: 'Why the EOF test inside the comment loop?', ans: 'Without it, a comment at the very end of the file would loop forever.', watch: 'Forgetting EOF is the most common endless loop in student scanners.' } },

    { k: 'Idea', h: 'Why a loop? Why the EOF check?', ic: '🔄',
      pts: [
        ['🔁', 'Blanks and comments can come one after another:  ␣ // a ⏎ ␣ x', 'Spaces aur comments baar baar aa sakte hain, is liye loop.'],
        ['📏', 'Every character goes through nextChar(), so line numbers stay correct.', 'Har character nextChar() se guzarta hai, is liye line number sahi rehta hai.'],
        ['🛑', 'EOF = end of file. Without this check the loop never ends.', 'EOF yani file ka khatma. Yeh check na ho to loop kabhi khatam nahi hota.'],
        ['🚪', 'The loop leaves only when a real token begins.', 'Loop sirf tab rukta hai jab asal token shuru ho.']
      ],
      tk: 'A loop for many blanks and comments; an EOF test so it can always stop.',
      ur: 'Kai spaces aur comments ke liye loop; EOF check taake loop hamesha ruk sake.',
      n: { say: 'Write ␣//a⏎␣x on the board and walk the loop round three times.', ask: 'What about  /* … */  block comments?', ans: 'Same idea: after /* keep reading until */; if EOF comes first, report “unterminated comment”.', watch: '' } },

    { k: 'Concept', h: 'Good error messages', ic: '🩺',
      p: 'Standard form:    prog.c:1:7: error: illegal character \'$\'',
      tbl: { w: [0.3, 0.7], h: ['Part', 'Meaning'], r: [
        ['prog.c', 'the file name'],
        ['1', 'line 1 (counted from 1)'],
        ['7', 'column 7 (counted from 1)'],
        ['error:', 'the kind of message'],
        ["illegal character '$'", 'what is wrong, showing the bad character']
      ] },
      tk: 'file:line:col: message — editors like VS Code jump straight to that place.',
      ur: 'file:line:col: paigham — VS Code jaise editor seedha usi jagah le jate hain.',
      n: { say: 'A good teacher marks the exact line and word in your answer sheet, not “wrong somewhere on page 3”.', ask: 'Which character is at column 7 of  x = 5 $ 3; ?', ans: 'The $.', watch: 'Columns start at 1.' } },

    { k: 'Idea', h: 'After an error: panic mode', ic: '🏃',
      pts: [
        ['🗑️', 'Report the bad character, delete it, and keep scanning.', 'Ghalat character batao, usay hatao, aur scanning jaari rakho.'],
        ['📋', 'So the programmer sees SEVERAL errors in one compile.', 'Taake programmer aik hi dafa mein kai ghaltiyan dekh le.'],
        ['🔢', 'Count the errors; stop after a limit like 20.', 'Ghaltiyan gino; 20 jaisi had ke baad ruk jao.'],
        ['🧪', 'x = 5 $ 3;  →  error at 1:7, then NUM 3 and SEMI still come.', 'x = 5 $ 3; mein $ par error, phir bhi 3 aur ; ke tokens bante hain.']
      ],
      tk: 'Panic mode: report, delete the bad character, carry on.',
      ur: 'Panic mode: batao, ghalat character hatao, aage chalo.',
      n: { say: 'Panic mode in the scanner is simple: skip the illegal character and call getToken() again.', ask: 'Is retract() the same as panic mode?', ans: 'No. retract gives back a GOOD character for the next token; panic mode throws away a BAD one.', watch: '' } },

    { k: 'Example', h: 'The whole  getToken()', ic: '🧩',
      lines: [
        ['skipBlanksAndComments();', '1. Skip blanks and comments.', 'Spaces aur comments chhoro.'],
        ['tokLine = line; tokCol = col;', '2. Save WHERE the token starts.', 'Token ki jagah pehle save karo.'],
        ['if (peek() == EOF) return Token(END);', '3. File over? Then no more tokens.', 'File khatam? To aur koi token nahi.'],
        ['char c = nextChar();', '4. Read the first character.', 'Pehla character parho.'],
        ['if (isLetter(c)) ...  if (isDigit(c)) ...', '5. Letter → name code.  Digit → number code.', 'Letter = naam wala code, digit = number wala.'],
        ['switch (c) ...   else error, try again', '6. Symbol → operator code. Else: error, skip.', 'Nishan = operator. Warna error, chhoro, dobara.']
      ],
      tk: 'Skip, save the position, read one character, pick the branch, return one token.',
      ur: 'Chhoro, jagah save karo, aik character parho, sahi branch chuno, aik token wapas.',
      n: { say: 'Like a post-office desk: throw away empty envelopes, note where each letter came from, send it to the right counter by its first mark. The “...” are the name, number and operator slides.', ask: 'Why is the position saved before nextChar()?', ans: 'Otherwise every token would be one column too far right.', watch: 'Without the EOF test, nextChar() reads past the end of the buffer.' } },

    { k: 'Example', h: 'A full run:   ␣␣x1<=42;', ic: '▶️',
      p: 'Five calls of getToken() on line 1:',
      tbl: { w: [0.14, 0.18, 0.18, 0.5], h: ['Call', 'line:col', 'Token', 'How'], r: [
        ['1', '1:3', 'ID  x1', '2 blanks skipped; letter → name branch'],
        ['2', '1:5', 'RELOP  LE', '< , peek sees = → take it'],
        ['3', '1:7', 'NUM  42', 'digit → number branch; ; only peeked'],
        ['4', '1:9', 'SEMI', 'one-character operator'],
        ['5', '—', 'END', 'end of the input']
      ] },
      tk: 'Each row is one call. Every token knows where it starts.',
      ur: 'Har row aik call hai. Har token ko maloom hai woh kahan se shuru hua.',
      n: { say: 'Count the columns with the class: two blanks, so x1 starts at 3; < at 5; 4 at 7; ; at 9.', ask: 'Why is x1 one token and not x and 1?', ans: 'After the first letter, the loop takes letters AND digits.', watch: '' } },

    { k: 'Example', h: 'Trace a tricky line:   x1y2=3.25;', ic: '🔍',
      tbl: { w: [0.14, 0.18, 0.2, 0.48], h: ['Call', 'line:col', 'Token', 'Why'], r: [
        ['1', '1:1', 'ID  x1y2', 'letters and digits mixed: ONE name'],
        ['2', '1:5', 'ASSIGN', '= , but peek sees 3, not ='],
        ['3', '1:6', 'NUM  3.25', 'dot taken: a digit follows it'],
        ['4', '1:10', 'SEMI', ';'],
        ['5', '—', 'END', 'nothing left']
      ] },
      tk: 'No character was ever read and then given back: peek() did all the looking.',
      ur: 'Koi character parh kar wapas nahi kiya gaya: saara dekhna peek() ne kiya.',
      n: { say: 'Ask students to predict all tokens before showing the rows.', ask: 'What about  x1y2 = 3.;  ?', ans: 'ID, ASSIGN, NUM 3, then the dot and ; as their own tokens (or an error for the dot).', watch: 'Students split x1y2 into x1 and y2.' } },

    { k: 'Concept', h: 'Hand-coding: good and bad', ic: '⚖️',
      tbl: { w: [0.5, 0.5], h: ['👍 Good', '👎 Bad'], r: [
        ['fastest: no tables', 'more code to write and test'],
        ['full control of error messages', 'harder to add new tokens'],
        ['odd rules are easy', 'easy to make off-by-one or EOF bugs'],
        ['no extra tool needed', 'token rules are spread through the code']
      ] },
      tk: 'Hand-code when speed and good error messages matter most.',
      ur: 'Jab raftaar aur achhe error paigham sab se zaroori hon, tab haath se likho.',
      n: { say: 'Cooking at home versus buying ready-made: tastier and cheaper, but you wash every pot yourself.', ask: 'A language that changes every week: hand-code or not?', ans: 'Probably not: a generator or table (Session 8) is easier to change.', watch: '' } },

    { k: 'Quiz', h: 'Your turn: the whole scanner', ic: '🙋',
      quiz: [
        ['Which loop can run forever without a check?', 'The comment loop (no EOF test)'],
        ['When is (line, col) saved?', 'Before reading the first character'],
        ['What does panic mode do?', 'Report, delete the bad char, go on'],
        ['x1y2 : how many tokens?', 'One: ID x1y2']
      ],
      tk: 'Skip, save, pick a branch, return — and survive bad characters.',
      ur: 'Chhoro, save karo, branch chuno, wapas karo — aur ghalat characters se bacho.',
      n: { say: 'Let pairs discuss for one minute.', ask: 'Which two helpers never change forward?', ans: 'peek() and peekAt(k).', watch: '' } },

    { k: 'Summary', h: 'The exam table: every part and its job', ic: '📋',
      tbl: { w: [0.34, 0.66], h: ['Part', 'Job'], r: [
        ['getToken()', 'returns the next token, one per call'],
        ['nextChar() / peek()', 'read and move on  /  only look'],
        ['lexemeBegin, forward', 'start of the lexeme  /  next character to read'],
        ['keyword table', 'after the whole word: keyword or ID?'],
        ['longest first', 'peek for = before returning < alone'],
        ['panic mode', 'report the bad character, delete it, continue']
      ] },
      tk: 'Know each part’s job and one example of it.',
      ur: 'Har hisse ka kaam aur us ki aik misaal yaad rakho.',
      n: { say: 'Cover the Job column and ask students to explain each part. A typical exam question: “Write a hand-coded routine for relational operators.”', ask: 'Which part separates while from while1?', ans: 'The keyword table, after the whole word is read.', watch: '' } }
  ]
};
