/* Session 9 for the PowerPoint: an EASY first look at weeks 5–8 (January 2027).
   Topics: symbol table and the parser's job, grammars and parse trees, ambiguity, left recursion and left factoring,
   top-down and recursive-descent parsing, FIRST and FOLLOW, and the LL(1) table.
   Built around the exam question: parse tree for id + id, remove left recursion from E → E + T | T, T → id,
   and FIRST / FOLLOW for S → A b, A → a | ε.
   Same slide kinds as tools/s8-simple.js, plus  tree  (a parse tree that grows click by click). */

const MX = 0.7;  // left margin, the same as in s9-pptx.js

/* parse tree of id + id with  E → E + T | T ,  T → id  (original grammar) */
const TREE1 = {
  nodes: [['E', 'E', 3.4, 2.15, 0], ['E1', 'E', 2.0, 3.0, 1], ['P', '+', 3.4, 3.0, 1, 'leaf'], ['T1', 'T', 4.8, 3.0, 1],
          ['T0', 'T', 2.0, 3.85, 2], ['I2', 'id', 4.8, 3.85, 2, 'leaf'], ['I1', 'id', 2.0, 4.7, 3, 'leaf']],
  edges: [['E', 'E1'], ['E', 'P'], ['E', 'T1'], ['E1', 'T0'], ['T1', 'I2'], ['T0', 'I1']]
};
/* parse tree of id + id after removing left recursion:  E → T E′ ,  E′ → + T E′ | ε ,  T → id */
const TREE2 = {
  nodes: [['E', 'E', 3.3, 2.15, 0], ['T', 'T', 1.9, 3.0, 1], ['E1', 'E′', 4.7, 3.0, 1], ['I1', 'id', 1.9, 3.85, 2, 'leaf'],
          ['P', '+', 3.6, 3.85, 3, 'leaf'], ['T2', 'T', 4.7, 3.85, 3], ['E2', 'E′', 5.8, 3.85, 3], ['I2', 'id', 4.7, 4.7, 4, 'leaf'], ['EP', 'ε', 5.8, 4.7, 4, 'eps']],
  edges: [['E', 'T'], ['E', 'E1'], ['T', 'I1'], ['E1', 'P'], ['E1', 'T2'], ['E1', 'E2'], ['T2', 'I2'], ['E2', 'EP']]
};
/* two trees for id + id * id with the ambiguous grammar  E → E + E | E * E | id */
const AMB = {
  r: 0.27, fs: 17,
  nodes: [['a', 'E', 3.2, 2.15, 1], ['a1', 'E', 2.0, 2.9, 1], ['a2', '+', 3.2, 2.9, 1, 'leaf'], ['a3', 'E', 4.4, 2.9, 1], ['a4', 'id', 2.0, 3.65, 1, 'leaf'],
          ['a5', 'E', 3.6, 3.65, 1], ['a6', '*', 4.4, 3.65, 1, 'leaf'], ['a7', 'E', 5.2, 3.65, 1], ['a8', 'id', 3.6, 4.4, 1, 'leaf'], ['a9', 'id', 5.2, 4.4, 1, 'leaf'],
          ['b', 'E', 9.6, 2.15, 2], ['b1', 'E', 8.4, 2.9, 2], ['b2', '*', 9.6, 2.9, 2, 'leaf'], ['b3', 'E', 10.8, 2.9, 2], ['b4', 'E', 7.6, 3.65, 2], ['b5', '+', 8.4, 3.65, 2, 'leaf'],
          ['b6', 'E', 9.2, 3.65, 2], ['b7', 'id', 10.8, 3.65, 2, 'leaf'], ['b8', 'id', 7.6, 4.4, 2, 'leaf'], ['b9', 'id', 9.2, 4.4, 2, 'leaf']],
  edges: [['a', 'a1'], ['a', 'a2'], ['a', 'a3'], ['a1', 'a4'], ['a3', 'a5'], ['a3', 'a6'], ['a3', 'a7'], ['a5', 'a8'], ['a7', 'a9'],
          ['b', 'b1'], ['b', 'b2'], ['b', 'b3'], ['b1', 'b4'], ['b1', 'b5'], ['b1', 'b6'], ['b3', 'b7'], ['b4', 'b8'], ['b6', 'b9']],
  labels: [['Tree 1:  id + (id * id)', 1.4, 1.55, 3.6, 1], ['Tree 2:  (id + id) * id', 7.8, 1.55, 3.6, 2]]
};

module.exports = {
  num: 9,
  short: 'Grammars and Parsing',
  title: 'Grammars and Parsing: an Easy First Look',
  subtitle: 'Weeks 5–8: parse trees, left recursion, FIRST and FOLLOW',
  week: 'Weeks 5–8  ·  Syntax analysis  ·  Muhammad Tahir Mehmood',
  intro: 'The scanner gave us tokens. Now the parser checks that the tokens come in a correct order, using a grammar. This easy session covers weeks 5 to 8 in simple steps: the symbol table, grammars and parse trees, ambiguity, left recursion and left factoring, top-down and recursive-descent parsing, and FIRST and FOLLOW sets with the LL(1) table. It also solves the exam question on id + id, removing left recursion, and FIRST / FOLLOW of S → A b, A → a | ε.',
  chips: ['E → E + T', 'parse tree', 'E′', 'ε', 'FIRST', 'FOLLOW', '$', 'LL(1)'],
  obj: [
    'Say what the symbol table and the parser do.',
    'Read a grammar and draw a parse tree (id + id).',
    'Spot ambiguity and left recursion in a grammar.',
    'Remove left recursion:  A → A α | β  becomes  A → β A′.',
    'Find FIRST and FOLLOW sets for a small grammar.'
  ],
  rev: [
    'Symbol table = the compiler’s notebook of names (insert at declaration, lookup at use).',
    'Parser = checks the ORDER of tokens using a grammar and builds a parse tree.',
    'Parse tree: root = start symbol, leaves = tokens, read left to right.',
    'Ambiguous grammar = one string, two different parse trees.',
    'Left recursion  A → A α | β   →   A → β A′ ,  A′ → α A′ | ε.',
    'FIRST(A) = tokens that can START A.  FOLLOW(A) = tokens that can come RIGHT AFTER A.',
    'Exam:  FIRST(A) = {a, ε},  FIRST(S) = {a, b},  FOLLOW(S) = {$},  FOLLOW(A) = {b}.'
  ],
  homework: [
    'Draw the parse tree of  id + id + id  with  E → E + T | T ,  T → id .',
    'Remove left recursion from  T → T * F | F .',
    'Find FIRST and FOLLOW for  S → a B ,  B → b | ε .'
  ],
  sections: ['The parser’s job', 'Grammars and parse trees', 'Left recursion', 'Top-down parsing', 'FIRST and FOLLOW'],
  sectionOf: i => module.exports.slides.slice(0, i + 1).filter(x => x.sec).length - 1,
  slides: [
    /* ---------------- 1. The parser's job ---------------- */
    { sec: true, k: 'Idea', h: 'After the scanner comes the parser', ic: '🔗',
      pts: [
        ['🔤', 'Scanner (Sessions 4–8): cuts the text into tokens, like cutting a sentence into words.', 'Scanner: text ko tokens mein kaat ta hai, jaise jumla lafzon mein.'],
        ['📏', 'Parser (today): checks the ORDER of the tokens, like checking grammar of a sentence.', 'Parser (aaj): tokens ki TARTEEB check karta hai, jaise jumle ki grammar.'],
        ['✅', 'x = 5 ;   →   ID  =  NUM  ;   →   correct order.', 'x = 5 ; → sahi tarteeb.'],
        ['❌', 'x = = 5   →   ID  =  =  NUM   →   wrong order: syntax error!', 'x = = 5 → ghalat tarteeb: syntax error!']
      ],
      tk: 'Scanner checks the words. Parser checks the order of the words.',
      ur: 'Scanner lafz check karta hai. Parser lafzon ki tarteeb check karta hai.',
      n: { say: 'English example: “rice eat I” has correct words but wrong order. The parser catches that.', ask: 'Who finds the error in  x = = 5 ?', ans: 'The parser (each token is fine, the order is wrong).', watch: '' } },

    { k: 'Idea', h: 'The symbol table: the compiler’s notebook', ic: '📒',
      pts: [
        ['🏫', 'Like the class register: one line per student with name and roll number.', 'Jaise class register: har student ki aik line, naam aur roll number.'],
        ['📝', 'The symbol table keeps one line per NAME in the program: its type, where it was made.', 'Symbol table har NAAM ki aik line rakhta hai: type, kahan bana.'],
        ['🔎', 'Every phase can look in it: “Is x declared? What type is x?”', 'Har phase dekh sakta hai: “x declare hua? x ki type kya hai?”'],
        ['⚡', 'It is usually a hash table, so finding a name is very fast.', 'Aam tor par hash table hota hai, is liye naam jaldi milta hai.']
      ],
      tk: 'Symbol table = a list of all names with their information.',
      ur: 'Symbol table = saare naamon ki list, un ki maloomat ke saath.',
      n: { say: 'Show a real register page. Names = variables, the register = symbol table.', ask: 'Why a hash table?', ans: 'Lookup in about one step, even with thousands of names.', watch: '' } },

    { k: 'Example', h: 'A symbol table for a tiny program', ic: '📋',
      p: 'Program:   int x;   float y;   x = 5;',
      tbl: { w: [0.25, 0.25, 0.25, 0.25], h: ['Name', 'Type', 'Kind', 'Line'], r: [
        ['x', 'int', 'variable', '1'],
        ['y', 'float', 'variable', '1']
      ] },
      tk: 'Each declaration adds one row. The line  x = 5;  only READS the table.',
      ur: 'Har declaration aik row dalti hai. x = 5; sirf table PARHTI hai.',
      n: { say: 'Read the program left to right and fill the rows with the class.', ask: 'Does  x = 5;  add a row?', ans: 'No, x is already there; it is a lookup.', watch: '' } },

    { k: 'Concept', h: 'Two jobs: insert and lookup', ic: '🔁',
      steps: [
        ['INSERT: at a declaration.   int x;   →  add a row for x.', 'INSERT: declaration par. int x; → x ki row dalo.'],
        ['LOOKUP: when a name is used.   x = 5;   →  find x, type int  ✓', 'LOOKUP: jab naam use ho. x = 5; → x dhoondo, type int ✓'],
        ['Not found?   z = 3;   →  error: “z is not declared”.', 'Na mile? z = 3; → error: “z declare nahi hua”.'],
        ['Found twice?   int x;  int x;   →  error: “x declared again”.', 'Do baar? int x; int x; → error: “x dobara declare hua”.']
      ],
      tk: 'Declare → insert.  Use → lookup.  Missing → error.',
      ur: 'Declare → insert. Use → lookup. Na mile → error.',
      n: { say: 'Act it out: one student is the register, others call out names.', ask: 'int a; b = a; — which name is missing?', ans: 'b.', watch: '' } },

    { k: 'Concept', h: 'What the parser does', ic: '🏗️',
      p: 'Tokens go in, a tree comes out:',
      flow: [['Tokens', 'id  +  id'], ['Parser', 'uses the grammar'], ['Parse tree', 'shows the structure'], ['Next phase', 'meaning and code']],
      tk: 'The parser uses a GRAMMAR (rules) to build a PARSE TREE, or reports a syntax error.',
      ur: 'Parser GRAMMAR (qaide) se PARSE TREE banata hai, ya syntax error batata hai.',
      n: { say: 'Keep the pipeline picture: scanner → parser → semantic → code.', ask: 'What does the parser need to know the rules?', ans: 'A grammar.', watch: '' } },

    { k: 'Quiz', h: 'Your turn: the parser’s job', ic: '🙋',
      quiz: [
        ['Who checks the ORDER of tokens?', 'The parser'],
        ['int x;  is an insert or a lookup?', 'Insert'],
        ['Usual data structure for a symbol table?', 'Hash table'],
        ['What does the parser build?', 'A parse tree']
      ],
      tk: 'Scanner → tokens.  Parser → order + parse tree.  Symbol table → names.',
      ur: 'Scanner → tokens. Parser → tarteeb + parse tree. Symbol table → naam.',
      n: { say: 'Twenty seconds per question.', ask: '', ans: '', watch: '' } },

    /* ---------------- 2. Grammars and parse trees ---------------- */
    { sec: true, k: 'Idea', h: 'A grammar is a set of rules', ic: '📐',
      pts: [
        ['🗣️', 'English:  Sentence → Subject Verb Object.   “I  eat  rice”.', 'English: Jumla → Subject Verb Object. “I eat rice”.'],
        ['🍳', 'Like a recipe: each rule says what a part is made of.', 'Recipe jaisa: har qaida batata hai ke hissa kis cheez se bana hai.'],
        ['➕', 'For code:  E → E + T   means  “an E can be an E, then +, then a T”.', 'Code ke liye: E → E + T yani “E = E, phir +, phir T”.'],
        ['🅰️', 'The arrow  →  is read “can be” or “is made of”.', 'Teer → ko “ho sakta hai” parhte hain.']
      ],
      tk: 'A grammar = rules that say how the parts of a program are built.',
      ur: 'Grammar = qaide jo batate hain ke program ke hisse kaise bante hain.',
      n: { say: 'Write Sentence → Subject Verb Object and fill it with a student’s sentence.', ask: 'What does → mean?', ans: '“can be” / “is made of”.', watch: '' } },

    { k: 'Concept', h: 'Four words of a grammar', ic: '📚',
      tbl: { w: [0.22, 0.42, 0.36], h: ['New word', 'Simple meaning', 'For instance'], r: [
        ['Terminal', 'a real token from the scanner (a leaf)', 'id   +   *   (   )'],
        ['Non-terminal', 'a name for a part, made of other parts', 'E   T   S   A'],
        ['Production', 'one rule:  left side → right side', 'T → id'],
        ['Start symbol', 'the first non-terminal: the whole program', 'E']
      ] },
      tk: 'Terminals = real tokens (small letters, symbols).  Non-terminals = capital letters.',
      ur: 'Terminals = asal tokens (chhote huroof, nishan). Non-terminals = bare huroof.',
      n: { say: 'Colour rule on the board: terminals in one colour, non-terminals in another.', ask: 'Is + a terminal?', ans: 'Yes, it is a real token.', watch: '' } },

    { k: 'Example', h: 'Our exam grammar, line by line', ic: '🔍',
      lines: [
        ['E → E + T', 'An E can be: E, then +, then T.', 'E ho sakta hai: E, phir +, phir T.'],
        ['E → T', 'OR an E can be just a T.', 'YA E sirf aik T ho sakta hai.'],
        ['E → E + T | T', 'The bar  |  means OR: both rules in one line.', 'Bar | ka matlab YA: dono qaide aik line mein.'],
        ['T → id', 'A T is one identifier, like x.', 'T aik identifier hai, jaise x.']
      ],
      tk: 'E → E + T | T ,  T → id   makes sums like  id ,  id + id ,  id + id + id .',
      ur: 'Yeh grammar jod banati hai: id, id + id, id + id + id.',
      n: { say: 'This is exactly the grammar of exam Question 4(a).', ask: 'Can it make  id + + id ?', ans: 'No.', watch: '' } },

    { k: 'Example', h: 'Derivation: replace one step at a time', ic: '👣',
      p: 'Goal: make  id + id  starting from E.',
      tbl: { w: [0.14, 0.4, 0.46], h: ['Step', 'String so far', 'Rule used'], r: [
        ['1', 'E', 'start symbol'],
        ['2', 'E + T', 'E → E + T'],
        ['3', 'T + T', 'E → T   (the first E)'],
        ['4', 'id + T', 'T → id'],
        ['5', 'id + id', 'T → id   ✓ done']
      ] },
      tk: 'Each step replaces ONE non-terminal with the right side of a rule.',
      ur: 'Har qadam AIK non-terminal ko qaide ke right side se badalta hai.',
      n: { say: 'Use the board: rub out one letter at a time and write its replacement.', ask: 'When do we stop?', ans: 'When only terminals are left.', watch: '' } },

    { k: 'Animation', h: 'Exam Q4(a)(i): the parse tree for  id + id', ic: '🌳',
      tree: TREE1,
      caps: ['Start: the root is the start symbol E.', 'Click 1 – use E → E + T: three children.', 'Click 2 – left E → T,  right T → id.', 'Click 3 – T → id.  Leaves: id + id ✓'],
      capX: 7.0, capW: 5.6, capY: 2.6,
      tk: 'The tree is the derivation drawn as a picture. Leaves, left to right: id + id.',
      ur: 'Tree derivation ki tasveer hai. Patte, baayen se daayen: id + id.',
      n: { say: 'This is the full answer of Q4(a)(i). Draw it on the board with the class as the clicks go.', ask: 'Which node is the root?', ans: 'E, the start symbol.', watch: 'Students forget the E → T step under the left E.' } },

    { k: 'Idea', h: 'How to read a parse tree', ic: '👀',
      pts: [
        ['🌱', 'Root (top) = the start symbol  E.', 'Jar (upar) = start symbol E.'],
        ['🌿', 'Inside nodes = non-terminals (E, T). Each node + its children = one rule.', 'Andar ke nodes = non-terminals. Har node aur us ke bachche = aik qaida.'],
        ['🍃', 'Leaves (bottom, amber) = terminals: the real tokens.', 'Patte (neeche) = terminals: asal tokens.'],
        ['➡️', 'Read the leaves left to right: you get the input back:  id + id.', 'Patte baayen se daayen parho: input wapas milta hai: id + id.']
      ],
      tk: 'Root = start symbol, inside = rules, leaves = the input.',
      ur: 'Jar = start symbol, andar = qaide, patte = input.',
      n: { say: 'Family tree: grandparent at top, grandchildren at the bottom.', ask: 'Node E with children E, +, T is which rule?', ans: 'E → E + T.', watch: '' } },

    { k: 'Animation', h: 'Ambiguity: one string, two trees', ic: '⚠️',
      tree: AMB,
      caps: ['Grammar  E → E + E | E * E | id .   String:  id + id * id', 'Click 1 – Tree 1: + at the top  →  id + (id * id).', 'Click 2 – Tree 2: * at the top  →  (id + id) * id.  TWO trees = AMBIGUOUS!'],
      capY: 4.95,
      tk: 'Ambiguous = a string has two parse trees. 2 + 3 * 4 would give 14 OR 20!',
      ur: 'Ambiguous = aik string ke do parse trees. 2 + 3 * 4 ka jawab 14 YA 20!',
      n: { say: 'English: “I saw a man with a telescope” — who has the telescope? Two meanings.', ask: 'Which tree gives 2 + 3 * 4 = 14?', ans: 'Tree 1 (* is done first).', watch: '' } },

    { k: 'Concept', h: 'Fixing ambiguity: give each operator its level', ic: '🪜',
      lines: [
        ['E → E + T | T', 'Level 1: + is the LOWEST (done last).', 'Level 1: + sab se neecha (aakhir mein).'],
        ['T → T * F | F', 'Level 2: * is higher (done first).', 'Level 2: * ooncha (pehle).'],
        ['F → id | ( E )', 'Level 3: ids and brackets, the highest.', 'Level 3: id aur brackets, sab se ooncha.']
      ],
      tk: 'One level per operator, like BODMAS: now every string has only ONE tree.',
      ur: 'Har operator ka level, BODMAS jaisa: ab har string ka sirf AIK tree.',
      n: { say: 'Our exam grammar E → E + T | T, T → id is already this kind: not ambiguous.', ask: 'Which is done first, + or * ?', ans: '*, it is on a lower (deeper) level of the grammar.', watch: '' } },

    { k: 'Quiz', h: 'Your turn: grammars and trees', ic: '🙋',
      quiz: [
        ['In  T → id , which one is the terminal?', 'id'],
        ['The root of a parse tree is…', 'the start symbol'],
        ['Leaves read left to right give…', 'the input string'],
        ['Two trees for one string means…', 'ambiguous']
      ],
      tk: 'Terminals are leaves; non-terminals are inside; the root is the start symbol.',
      ur: 'Terminals patte; non-terminals andar; jar start symbol.',
      n: { say: '', ask: '', ans: '', watch: '' } },

    /* ---------------- 3. Left recursion and left factoring ---------------- */
    { sec: true, k: 'Idea', h: 'Left recursion: a rule that starts with itself', ic: '🔄',
      pts: [
        ['🔁', 'E → E + T :  the right side STARTS with E again.', 'E → E + T: right side phir E se SHURU hota hai.'],
        ['📖', 'Like a dictionary: “happy means happy and …” — you never get an answer.', 'Jaise dictionary: “happy ka matlab happy aur …” — jawab kabhi nahi milta.'],
        ['😵', 'A top-down parser asks: to find E, first find E, first find E … forever!', 'Top-down parser: E dhoondne ke liye pehle E, phir E … hamesha!'],
        ['🛠️', 'So we REWRITE the grammar: same strings, no left recursion.', 'Is liye grammar DOBARA likhte hain: wohi strings, left recursion nahi.']
      ],
      tk: 'Left recursive:  A → A …   The left side appears FIRST on the right side.',
      ur: 'Left recursive: A → A … Left side, right side mein SAB SE PEHLE aata hai.',
      n: { say: 'Two mirrors facing each other: an endless picture. That is left recursion for a top-down parser.', ask: 'Is  E → T + E  left recursive?', ans: 'No, it starts with T.', watch: '' } },

    { k: 'Example', h: 'Spot the left recursion', ic: '🔍',
      tbl: { w: [0.34, 0.26, 0.4], h: ['Rule', 'Left recursive?', 'Why'], r: [
        ['E → E + T', 'yes', 'starts with E itself'],
        ['T → T * F', 'yes', 'starts with T itself'],
        ['E → T + E', 'no', 'starts with T, not E'],
        ['T → id', 'no', 'starts with a token'],
        ['A → A a | b', 'yes', 'first choice starts with A']
      ] },
      tk: 'Just look at the FIRST symbol after the arrow. Same as the left side? Left recursive.',
      ur: 'Teer ke baad PEHLA symbol dekho. Left side jaisa? Left recursive.',
      n: { say: 'Let students cover the answer column and vote.', ask: 'F → ( E ) ?', ans: 'No, starts with (.', watch: '' } },

    { k: 'Concept', h: 'The trick:  A → A α | β', ic: '🪄',
      lines: [
        ['A → A α | β', 'Find the two parts: α comes after A, β is the other choice.', 'Do hisse dhoondo: α A ke baad aata hai, β doosra rasta.'],
        ['A  → β A′', 'New rule 1: start with β, then the new helper A′.', 'Naya qaida 1: β se shuru, phir naya madadgar A′.'],
        ['A′ → α A′ | ε', 'New rule 2: A′ repeats α again and again, or stops (ε).', 'Naya qaida 2: A′ α baar baar dohraata hai, ya ruk jata hai (ε).']
      ],
      tk: 'A → A α | β    becomes    A → β A′ ,   A′ → α A′ | ε .',
      ur: 'A → A α | β banta hai A → β A′, A′ → α A′ | ε.',
      n: { say: 'Both make: β, β α, β α α, … Show that list under both grammars.', ask: 'What does ε mean?', ans: 'Empty: nothing, stop here.', watch: 'ε is “empty string”, not a letter.' } },

    { k: 'Example', h: 'Exam Q4(a)(ii): remove left recursion', ic: '📝',
      p: 'Grammar:   E → E + T | T ,   T → id',
      steps: [
        ['Match  E → E + T | T  with  A → A α | β :   A = E,   α = + T,   β = T.', 'Milao: A = E, α = + T, β = T.'],
        ['Rule 1:  A → β A′   gives    E → T E′', 'Qaida 1: E → T E′'],
        ['Rule 2:  A′ → α A′ | ε   gives    E′ → + T E′ | ε', 'Qaida 2: E′ → + T E′ | ε'],
        ['T → id  has no left recursion: keep it.   Answer: E → T E′,  E′ → + T E′ | ε,  T → id', 'T → id theek hai, waisa hi rakho.']
      ],
      tk: 'Answer:   E → T E′ ,    E′ → + T E′ | ε ,    T → id',
      ur: 'Jawab: E → T E′, E′ → + T E′ | ε, T → id',
      n: { say: 'This is the full answer of Q4(a)(ii). Write it in a box on the board.', ask: 'Do it for  T → T * F | F .', ans: 'T → F T′,  T′ → * F T′ | ε.', watch: 'Students forget  | ε  in the E′ rule.' } },

    { k: 'Example', h: 'Check: the new grammar still makes  id + id', ic: '✅',
      tbl: { w: [0.14, 0.4, 0.46], h: ['Step', 'String so far', 'Rule used'], r: [
        ['1', 'E', 'start symbol'],
        ['2', 'T E′', 'E → T E′'],
        ['3', 'id E′', 'T → id'],
        ['4', 'id + T E′', 'E′ → + T E′'],
        ['5', 'id + id E′', 'T → id'],
        ['6', 'id + id', 'E′ → ε   ✓ done']
      ] },
      tk: 'Same strings as before — only the rules look different.',
      ur: 'Strings wohi — sirf qaide alag dikhte hain.',
      n: { say: 'Compare with the old derivation two sections ago.', ask: 'Which rule ends it?', ans: 'E′ → ε.', watch: '' } },

    { k: 'Animation', h: 'The new parse tree for  id + id', ic: '🌳',
      tree: TREE2,
      caps: ['Start: root E.', 'Click 1 – E → T E′.', 'Click 2 – T → id.', 'Click 3 – E′ → + T E′.', 'Click 4 – T → id,  E′ → ε.  Leaves: id + id ✓'],
      capX: 7.0, capW: 5.6, capY: 2.6,
      tk: 'ε is a leaf that means “nothing”. Leaves read: id + id (ε adds nothing).',
      ur: 'ε aik patta hai jis ka matlab “kuch nahi”. Patte: id + id.',
      n: { say: 'Put the old tree and the new tree side by side on the board.', ask: 'Why is there an ε leaf?', ans: 'E′ had to stop, using E′ → ε.', watch: '' } },

    { k: 'Idea', h: 'Left factoring: decide later', ic: '🛣️',
      pts: [
        ['🛣️', 'Two roads that start the same way: walk together first, choose at the fork.', 'Do raste jo aik jaise shuru hon: pehle saath chalo, mor par chuno.'],
        ['🔤', 'A → a b | a c :  both choices start with  a . Which one? Not known yet!', 'A → a b | a c: dono a se shuru. Kaunsa? Abhi pata nahi!'],
        ['✂️', 'Take the common part out:   A → a A′ ,   A′ → b | c', 'Common hissa bahar nikalo: A → a A′, A′ → b | c'],
        ['💻', 'Real code:  if E then S  |  if E then S else S   →  same trick.', 'Asal code: if-then aur if-then-else → wohi tareeqa.']
      ],
      tk: 'Left factoring = take out the common start, choose after it.',
      ur: 'Left factoring = common shuru bahar nikalo, us ke baad chuno.',
      n: { say: 'Left factoring does not remove ambiguity; it only delays the choice.', ask: 'Factor  S → x y | x z .', ans: 'S → x S′,  S′ → y | z.', watch: '' } },

    { k: 'Quiz', h: 'Your turn: left recursion', ic: '🙋',
      quiz: [
        ['Is  E → E + T  left recursive?', 'Yes'],
        ['A → A α | β  becomes…', 'A → β A′,  A′ → α A′ | ε'],
        ['In  E → E + T | T ,  α = ?', '+ T'],
        ['A → a b | a c  after factoring?', 'A → a A′,  A′ → b | c']
      ],
      tk: 'Left recursion: rewrite with A′.  Common start: factor it out.',
      ur: 'Left recursion: A′ se dobara likho. Common shuru: bahar nikalo.',
      n: { say: '', ask: '', ans: '', watch: '' } },

    /* ---------------- 4. Top-down and recursive descent ---------------- */
    { sec: true, k: 'Idea', h: 'Top-down parsing: grow the tree from the top', ic: '⬇️',
      pts: [
        ['🌳', 'Start at the root (E) and grow down until the leaves match the input.', 'Jar (E) se shuru, neeche barho jab tak patte input se mil jayen.'],
        ['👀', 'Read the input left to right. Look at the NEXT token to choose a rule.', 'Input baayen se daayen parho. Rule chunne ke liye AGLA token dekho.'],
        ['🔮', 'That next token is called the LOOKAHEAD.', 'Us agle token ko LOOKAHEAD kehte hain.'],
        ['🚫', 'Needs a grammar WITHOUT left recursion (that is why we removed it).', 'Is ke liye left recursion ke BAGHAIR grammar chahiye.']
      ],
      tk: 'Top-down = from the start symbol down to the tokens, choosing by the next token.',
      ur: 'Top-down = start symbol se tokens tak, agle token se chunte hue.',
      n: { say: 'Like planning a trip from the city down to the street.', ask: 'What is a lookahead?', ans: 'The next input token, used to choose a rule.', watch: '' } },

    { k: 'Example', h: 'Top-down on  id + id ,  step by step', ic: '👣',
      p: 'Grammar:  E → T E′ ,  E′ → + T E′ | ε ,  T → id',
      tbl: { w: [0.3, 0.2, 0.5], h: ['To do', 'Next token', 'Action'], r: [
        ['E', 'id', 'use E → T E′'],
        ['T E′', 'id', 'use T → id,  match id ✓'],
        ['E′', '+', 'use E′ → + T E′,  match + ✓'],
        ['T E′', 'id', 'use T → id,  match id ✓'],
        ['E′', '$ (end)', 'use E′ → ε  →  accept ✓']
      ] },
      tk: 'At each step the NEXT token tells us which rule to use.',
      ur: 'Har qadam par AGLA token batata hai kaunsa qaida lagana hai.',
      n: { say: '$ means “end of input”.', ask: 'Why E′ → ε at the end?', ans: 'The next token is $, not +.', watch: '' } },

    { k: 'Concept', h: 'Recursive descent: one function per non-terminal', ic: '🧩',
      pts: [
        ['🧑‍🍳', 'Like a kitchen team: one cook per dish. E has a cook, T has a cook.', 'Kitchen team: har dish ka aik cook. E ka cook, T ka cook.'],
        ['📞', 'A function calls other functions, just like the rule says.', 'Function doosre functions ko bulata hai, jaise qaida kehta hai.'],
        ['✔️', 'match(t): if the next token is t, take it; otherwise syntax error.', 'match(t): agla token t hai to lo; warna syntax error.'],
        ['⚡', 'Easy to write by hand. Used in real compilers like GCC and Clang.', 'Haath se likhna aasan. GCC aur Clang mein istemal.']
      ],
      tk: 'Recursive descent = each grammar rule becomes a small function.',
      ur: 'Recursive descent = har grammar qaida aik chhota function ban jata hai.',
      n: { say: 'Function names = non-terminal names. Very natural.', ask: 'How many functions for E, E′, T?', ans: 'Three.', watch: '' } },

    { k: 'Example', h: 'The three functions, line by line', ic: '💻',
      lines: [
        ['E()  { T(); Eprime(); }', 'E → T E′ : first T, then E′.', 'E → T E′: pehle T, phir E′.'],
        ['Eprime() { if (tok == \'+\') {', 'E′ : is the next token a + ?', 'E′: kya agla token + hai?'],
        ['   match(\'+\'); T(); Eprime(); }', 'Yes → E′ → + T E′.', 'Haan → E′ → + T E′.'],
        ['   /* else: nothing */ }', 'No → E′ → ε : do nothing, return.', 'Nahi → E′ → ε: kuch na karo, wapas.'],
        ['T()  { match(id); }', 'T → id : take one id.', 'T → id: aik id lo.']
      ],
      tk: 'The code looks exactly like the grammar.',
      ur: 'Code bilkul grammar jaisa dikhta hai.',
      n: { say: 'Point at each rule and its function side by side.', ask: 'Where is ε in the code?', ans: 'The else branch that does nothing.', watch: '' } },

    { k: 'Concept', h: 'Run the functions on  id + id', ic: '▶️',
      steps: [
        ['E() calls T(): next is id → match(id) ✓.   Left:  + id', 'E() T() ko bulata hai: id match ✓. Baaqi: + id'],
        ['E() calls Eprime(): next is + → match(+) ✓, call T().   Left:  id', 'Eprime(): agla + → match ✓, T() bulao. Baaqi: id'],
        ['T(): match(id) ✓, then Eprime() again.   Left:  nothing ($)', 'T(): id match ✓, phir Eprime(). Baaqi: kuch nahi'],
        ['Eprime(): next is $, not + → do nothing. All done: ACCEPT ✓', 'Eprime(): agla $ hai → kuch na karo. Mukammal: ACCEPT ✓']
      ],
      tk: 'The function calls follow the same path as the parse tree.',
      ur: 'Function calls parse tree ke wohi raste par chalte hain.',
      n: { say: 'Draw the call boxes inside each other as you go.', ask: 'Input  id id : where is the error?', ans: 'After the first id, Eprime sees id (not +), returns; the extra id is left: error.', watch: '' } },

    { k: 'Example', h: 'Why left recursion breaks it', ic: '💥',
      lines: [
        ['E → E + T', 'The old rule, with left recursion.', 'Purana qaida, left recursion ke saath.'],
        ['E() { E(); match(\'+\'); T(); }', 'Its function: the FIRST thing E() does is call E() …', 'Is ka function: E() sab se pehle E() bulata hai …'],
        ['E() → E() → E() → …', '… which calls E() again, forever. No token is ever read!', '… jo phir E() bulata hai, hamesha. Koi token parha nahi jata!'],
        ['E() { T(); Eprime(); }', 'The new rule reads a token first (in T), so it always moves on.', 'Naya qaida pehle token parhta hai (T mein), is liye aage barhta hai.']
      ],
      tk: 'Left recursion = endless calls. That is WHY we remove it.',
      ur: 'Left recursion = kabhi na khatam hone wali calls. Isi liye hatate hain.',
      n: { say: 'Stack overflow: the program crashes.', ask: 'Which part of the new grammar reads the first token?', ans: 'T → id, inside T().', watch: '' } },

    { k: 'Quiz', h: 'Your turn: top-down parsing', ic: '🙋',
      quiz: [
        ['Top-down starts at…', 'the start symbol (root)'],
        ['The next input token is called…', 'the lookahead'],
        ['Recursive descent: one function per…', 'non-terminal'],
        ['Why no left recursion?', 'Endless calls'],
      ],
      tk: 'Top-down + recursive descent need a grammar without left recursion.',
      ur: 'Top-down aur recursive descent ko left recursion ke baghair grammar chahiye.',
      n: { say: '', ask: '', ans: '', watch: '' } },

    /* ---------------- 5. FIRST and FOLLOW ---------------- */
    { sec: true, k: 'Idea', h: 'FIRST: which token can come first?', ic: '🥇',
      pts: [
        ['👋', 'FIRST(greeting) = { Assalam-o-Alaikum, Hello }: the words a greeting can start with.', 'FIRST(greeting) = { Assalam-o-Alaikum, Hello }: salaam in se shuru hota hai.'],
        ['🔤', 'FIRST(A) = all TOKENS that can start something made from A.', 'FIRST(A) = woh saare TOKENS jin se A shuru ho sakta hai.'],
        ['∅', 'If A can be empty (A → ε), put ε in FIRST(A) too.', 'Agar A khali ho sakta hai (A → ε), to ε bhi FIRST(A) mein.'],
        ['🎯', 'Why? The parser looks at the next token and asks: which rule can start with it?', 'Kyun? Parser agla token dekh kar poochta hai: kaunsa qaida is se shuru hota hai?']
      ],
      tk: 'FIRST(A) = the tokens A can START with (+ ε if A can be empty).',
      ur: 'FIRST(A) = woh tokens jin se A SHURU ho sakta hai (+ ε agar khali ho sakta ho).',
      n: { say: 'Keep the greeting example on the board.', ask: 'FIRST(T) for T → id?', ans: '{ id }.', watch: '' } },

    { k: 'Concept', h: 'FIRST in three easy rules', ic: '📏',
      steps: [
        ['Rule starts with a TOKEN:   A → a …   →  put  a  in FIRST(A).', 'Qaida TOKEN se shuru: A → a … → a ko FIRST(A) mein dalo.'],
        ['Rule is EMPTY:   A → ε   →  put  ε  in FIRST(A).', 'Qaida KHALI: A → ε → ε ko FIRST(A) mein dalo.'],
        ['Rule starts with a NON-TERMINAL:   S → A …   →  copy FIRST(A) (without ε).', 'Non-terminal se shuru: S → A … → FIRST(A) copy karo (ε ke baghair).'],
        ['If that A can be empty, look at the NEXT symbol too.   S → A b :  A may vanish, so b can be first!', 'Agar A khali ho sakta hai, AGLA symbol bhi dekho. S → A b: A gayab → b pehla!']
      ],
      tk: 'Token → take it.  ε → take ε.  Non-terminal → copy its FIRST (look further if it can vanish).',
      ur: 'Token → le lo. ε → ε le lo. Non-terminal → us ka FIRST copy; gayab ho sakta ho to aage dekho.',
      n: { say: 'Rule 4 is the one students miss in the exam.', ask: 'FIRST(E) for E → T E′, T → id?', ans: '{ id }.', watch: '' } },

    { k: 'Example', h: 'Exam Q4(b): FIRST sets', ic: '📝',
      p: 'Grammar:   S → A b ,    A → a | ε',
      steps: [
        ['A → a :  starts with the token a   →   a ∈ FIRST(A).', 'A → a: token a se shuru → a FIRST(A) mein.'],
        ['A → ε :  A can be empty   →   ε ∈ FIRST(A).    So FIRST(A) = { a, ε }.', 'A → ε: A khali ho sakta hai → FIRST(A) = { a, ε }.'],
        ['S → A b :  copy FIRST(A) without ε   →   a ∈ FIRST(S).   (“ab”)', 'S → A b: FIRST(A) copy, ε ke baghair → a. (“ab”)'],
        ['A can vanish, so b can be first too   →   FIRST(S) = { a, b }.   (“b”)', 'A gayab ho sakta hai, is liye b bhi → FIRST(S) = { a, b }. (“b”)']
      ],
      tk: 'FIRST(A) = { a, ε }      FIRST(S) = { a, b }',
      ur: 'FIRST(A) = { a, ε }, FIRST(S) = { a, b }',
      n: { say: 'List the strings the grammar makes: “ab” and “b”. Their first letters: a and b. That is FIRST(S).', ask: 'Is ε in FIRST(S)?', ans: 'No: S always has the b, so S is never empty.', watch: '' } },

    { k: 'Idea', h: 'FOLLOW: which token can come right after?', ic: '🚶',
      pts: [
        ['🚌', 'In a queue: who can stand right AFTER you? That is your FOLLOW.', 'Line mein: aap ke foran BAAD kaun khara ho sakta hai? Woh aap ka FOLLOW.'],
        ['🔤', 'FOLLOW(A) = all tokens that can appear just after A.', 'FOLLOW(A) = woh tokens jo A ke foran baad aa sakte hain.'],
        ['🏁', '$ means “end of input”. It always goes in FOLLOW(start symbol).', '$ ka matlab “input khatam”. Yeh hamesha FOLLOW(start symbol) mein.'],
        ['🚫', 'FOLLOW never contains ε.', 'FOLLOW mein kabhi ε nahi hota.']
      ],
      tk: 'FOLLOW(A) = tokens that can come RIGHT AFTER A.  Start symbol gets $.',
      ur: 'FOLLOW(A) = tokens jo A ke FORAN BAAD aa sakte hain. Start symbol ko $ milta hai.',
      n: { say: 'FIRST looks at the beginning, FOLLOW looks at what comes after.', ask: 'Can FOLLOW contain ε?', ans: 'Never.', watch: '' } },

    { k: 'Concept', h: 'FOLLOW in three easy rules', ic: '📏',
      steps: [
        ['Start symbol:   put  $  in FOLLOW(S).', 'Start symbol: $ ko FOLLOW(S) mein dalo.'],
        ['Find A on a RIGHT side.   X → … A b   →  the token after A (b) goes in FOLLOW(A).', 'A ko RIGHT side par dhoondo. X → … A b → A ke baad wala (b) FOLLOW(A) mein.'],
        ['X → … A B   →  FIRST(B) without ε goes in FOLLOW(A).', 'X → … A B → FIRST(B) ε ke baghair FOLLOW(A) mein.'],
        ['A is at the END:   X → … A   →  FOLLOW(X) goes in FOLLOW(A).', 'A AAKHIR mein: X → … A → FOLLOW(X) FOLLOW(A) mein.']
      ],
      tk: 'Look right after A in every rule. Nothing after it? Borrow FOLLOW of the left side.',
      ur: 'Har qaide mein dekho A ke foran baad kya hai. Kuch nahi? Left side ka FOLLOW udhaar lo.',
      n: { say: 'Always look for A on the RIGHT side of rules, not the left.', ask: 'FOLLOW(T) for E → T E′?', ans: 'FIRST(E′) without ε, plus FOLLOW(E) because E′ can vanish.', watch: '' } },

    { k: 'Example', h: 'Exam Q4(b): FOLLOW sets', ic: '📝',
      p: 'Grammar:   S → A b ,    A → a | ε',
      steps: [
        ['S is the start symbol   →   $ ∈ FOLLOW(S).', 'S start symbol hai → $ FOLLOW(S) mein.'],
        ['S never appears on a right side   →   nothing more.    FOLLOW(S) = { $ }.', 'S kisi right side par nahi → FOLLOW(S) = { $ }.'],
        ['A appears in  S → A b :  right after A comes  b   →   b ∈ FOLLOW(A).', 'A, S → A b mein: A ke foran baad b → b FOLLOW(A) mein.'],
        ['A appears nowhere else   →    FOLLOW(A) = { b }.', 'A aur kahin nahi → FOLLOW(A) = { b }.']
      ],
      tk: 'FOLLOW(S) = { $ }      FOLLOW(A) = { b }',
      ur: 'FOLLOW(S) = { $ }, FOLLOW(A) = { b }',
      n: { say: 'Strings: “ab” and “b”. After A there is always a b. After S there is always the end.', ask: 'Why is $ not in FOLLOW(A)?', ans: 'A is always followed by b, never by the end.', watch: '' } },

    { k: 'Summary', h: 'Exam Q4(b): the full answer card', ic: '🗂️',
      p: 'Grammar:   S → A b ,    A → a | ε',
      tbl: { w: [0.2, 0.25, 0.25, 0.3], h: ['Non-terminal', 'FIRST', 'FOLLOW', 'Why (short)'], r: [
        ['S', '{ a, b }', '{ $ }', 'strings “ab”, “b”;  S is the start'],
        ['A', '{ a, ε }', '{ b }', 'A → a | ε;  A is followed by b']
      ] },
      tk: 'Write the sets with braces { } and commas. ε only in FIRST, $ only in FOLLOW.',
      ur: 'Sets { } aur commas ke saath likho. ε sirf FIRST mein, $ sirf FOLLOW mein.',
      n: { say: 'This card is the 4-mark answer.', ask: 'Which set contains $?', ans: 'FOLLOW(S).', watch: '' } },

    { k: 'Idea', h: 'Why FIRST and FOLLOW? The LL(1) table', ic: '📊',
      pts: [
        ['📊', 'Like the scanner table in Session 8: row = non-terminal, column = next token.', 'Session 8 ke table jaisa: row = non-terminal, column = agla token.'],
        ['📝', 'Cell = which RULE to use. FIRST fills most cells.', 'Khana = kaunsa QAIDA lagana hai. FIRST zyada khane bharta hai.'],
        ['∅', 'For an ε rule (A → ε), use the tokens of FOLLOW(A).', 'ε qaide (A → ε) ke liye FOLLOW(A) ke tokens use karo.'],
        ['1️⃣', 'LL(1): read Left to right, Leftmost derivation, look at 1 token.', 'LL(1): Left se parho, Leftmost derivation, 1 token dekho.']
      ],
      tk: 'FIRST and FOLLOW tell the parser which rule to pick for each next token.',
      ur: 'FIRST aur FOLLOW parser ko batate hain ke har agle token par kaunsa qaida.',
      n: { say: 'One rule per cell = LL(1) grammar. Two rules in one cell = not LL(1).', ask: 'Which set is used for A → ε?', ans: 'FOLLOW(A).', watch: '' } },

    { k: 'Animation', h: 'The LL(1) table for  S → A b ,  A → a | ε', ic: '🗂️',
      grid: { tables: [
        { x: MX, y: 2.15, w: [1.5, 1.6, 1.6], rh: 0.62, mono: [1, 2], title: 'OUR ANSWER CARD', head: ['Non-terminal', 'FIRST', 'FOLLOW'], rows: [['S', '{ a, b }', '{ $ }'], ['A', '{ a, ε }', '{ b }']] },
        { x: 6.2, y: 2.15, w: [1.4, 1.65, 1.65, 1.65], rh: 0.62, title: 'THE LL(1) TABLE  (column = next token)', head: ['Row', 'a', 'b', '$'], rows: [['S', '', '', ''], ['A', '', '', '']] }
      ], steps: [
        { cap: 'Row = non-terminal, column = next token. Each click fills cells with a rule.' },
        { rings: [[0, 1, 1, 1, 1]], fill: [[1, 1, 1, 'S → A b'], [1, 1, 2, 'S → A b']], cap: 'S → A b:  FIRST(S) = {a, b}  →  columns a and b.' },
        { rings: [[0, 2, 1, 2, 1]], fill: [[1, 2, 1, 'A → a']], cap: 'A → a:  it starts with a  →  column a.' },
        { rings: [[0, 2, 2, 2, 2, 'green']], fill: [[1, 2, 2, 'A → ε', 'green']], cap: 'A → ε:  use FOLLOW(A) = {b}  →  column b.' },
        { rings: [[1, 1, 3, 2, 3, 'red']], cap: 'Empty cells ($ column here) mean: syntax error.' }
      ] },
      tk: 'FIRST fills the normal rules. FOLLOW fills the ε rule. One rule per cell = LL(1).',
      ur: 'FIRST normal qaide bharta hai. FOLLOW ε qaida bharta hai. Har khane mein aik qaida = LL(1).',
      n: { say: 'Parse “b”: S sees b → S → A b; A sees b → A → ε; match b; accept.', ask: 'Empty cell means?', ans: 'Syntax error.', watch: '' } },
    { k: 'Summary', h: 'Question 4 in full: the model answer', ic: '🏆',
      tbl: { w: [0.2, 0.8], h: ['Part', 'Answer'], r: [
        ['(a)(i)', 'Parse tree: E → E + T;  left E → T → id;  right T → id.  Leaves: id + id'],
        ['(a)(ii)', 'E → T E′ ,   E′ → + T E′ | ε ,   T → id'],
        ['(b) FIRST', 'FIRST(S) = { a, b } ,   FIRST(A) = { a, ε }'],
        ['(b) FOLLOW', 'FOLLOW(S) = { $ } ,   FOLLOW(A) = { b }']
      ] },
      tk: 'Draw the tree neatly, show A = E, α = + T, β = T, and write every set in braces.',
      ur: 'Tree saaf banao, A = E, α = + T, β = T dikhao, aur har set braces mein likho.',
      n: { say: 'Go back to the tree slides if anyone is unsure of (a)(i).', ask: 'How many marks for (b)?', ans: '4.', watch: '' } },

    { k: 'Quiz', h: 'Your turn: FIRST and FOLLOW', ic: '🙋',
      quiz: [
        ['FIRST(A) for  A → a | ε ?', '{ a, ε }'],
        ['FIRST(S) for  S → A b ?', '{ a, b }'],
        ['Which set always gets $ ?', 'FOLLOW(start symbol)'],
        ['FOLLOW(A) for  S → A b ?', '{ b }']
      ],
      tk: 'FIRST = what starts it.  FOLLOW = what comes after it.',
      ur: 'FIRST = kis se shuru. FOLLOW = us ke baad kya.',
      n: { say: 'Last check before the homework.', ask: '', ans: '', watch: '' } }
  ]
};
