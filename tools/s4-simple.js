/* Session 4, simple + animated version (December 2026). One idea per slide: a few words, ONE table / example / list,
   one takeaway. In Present mode the rows, code lines and test cases appear one at a time (session flag build:true).
   test:{pat, cases:[[text, matches?, why, index of the first wrong character]]} draws the "pattern reads the text" animation.
   Used by tools/apply-s4.js (writes it into assets/sessions/part1.js) and tools/s4-pptx.js (PowerPoint). */
module.exports = {
  intro: 'A lexer must know exactly which words are identifiers and which are numbers. English is not exact enough. Today we learn <b>regular expressions</b>: a short and exact way to write a pattern.',
  obj: [
    'Explain alphabet, string and language.',
    'Write patterns with or ( | ), then, and repeat ( * ).',
    'Write the patterns for identifiers and numbers.',
    'Use the shorthands ⁺, ? and [ ].',
    'Say what a lexical error is.'
  ],
  rev: [
    'A language is a set of strings.',
    'Three operations: or ( | ), then, repeat ( * ).',
    'Order: * first, then joining, then | last.',
    'id → letter ( letter | digit )*',
    'r⁺ one or more, r? optional, [a-z] one of a group.',
    'A regular expression cannot count brackets.'
  ],
  mistakes: [
    'digit* also matches nothing. For “one or more” write digit⁺.',
    'ab* is not (ab)*. The star repeats only the b.',
    'Inside [ ] the | is an ordinary character. Do not write [a|b].',
    '<code>fi</code> is a valid identifier. It is not a lexical error.'
  ],
  slides: [
    { k: 'Concept', h: 'Why exact patterns?', ic: '🎯',
      p: 'A computer cannot guess. It needs an exact rule.',
      code: 'English:  "a letter, then letters or digits"    ✗ not exact\nPattern:  letter ( letter | digit )*            ✓ exact',
      tk: 'A token needs an exact pattern.',
      n: { say: 'Ask the class to describe a valid identifier in one sentence. Test their sentence with _total and 2x. Show that the sentence is not exact.', ask: 'Why not simply list all identifiers?', ans: 'There are infinitely many. We need a short rule for an endless set.', watch: 'Keep this slide short. It is only the reason for the lecture.' } },

    { k: 'Concept', h: 'Three basic words', ic: '🔤',
      tbl: { h: ['Word', 'Meaning', 'Example'], r: [
        ['Alphabet', 'the allowed symbols', '{ 0, 1 }'],
        ['String', 'symbols in a row', '0110'],
        ['Language', 'a set of strings', '{ 1, 10, 11, … }']
      ] },
      tk: 'ε is the empty string: a string with no symbols.',
      n: { say: 'Give a second example with letters: alphabet {a, b}, string abba, language = all strings that end with b.', ask: 'Is ε the same as a space?', ans: 'No. A space is one symbol. ε has no symbols.', watch: 'Students mix up ε (empty string) and ∅ (empty set).' } },

    { k: 'Concept', h: 'Only three operations', ic: '🧱',
      tbl: { h: ['Operation', 'Written', 'Matches'], r: [
        ['Or', 'a | b', 'a, b'],
        ['Then', 'ab', 'ab'],
        ['Repeat', 'a*', 'ε, a, aa, aaa, …']
      ] },
      tk: 'Or, then, repeat. Brackets ( ) make a group.',
      n: { say: 'The book names are union, concatenation and Kleene closure. Use the simple names first, then give the book names for the exam.', ask: 'Why does a* match the empty string?', ans: 'Zero or more includes zero times.', watch: 'For languages: with L = {a, b} and D = {0, 1}, LD has 4 strings: a0, a1, b0, b1.' } },

    { k: 'Animation', h: 'Try it: build a pattern', demo: 'reops',
      p: 'Press <b>Step</b>.',
      tk: 'Small pieces + three operations = any pattern.',
      n: { say: 'Step through slowly. Ask students to predict the set of strings before each step.', ask: 'What does (a|b)* accept?', ans: 'Every string of a and b, including the empty string.', watch: 'Do not rush. This is where the three operations become clear.' } },

    { k: 'Concept', h: 'Which goes first?', ic: '⬆️',
      p: '<b>*</b> first. Then joining. Then <b>|</b> last.',
      code: 'ab*    =  a(b*)   →  a, ab, abb, …\n(ab)*            →  ab, abab, …\na|bc   =  a|(bc)  →  a, bc',
      tk: 'The star repeats only the thing just before it.',
      n: { say: 'Compare line 1 and line 2. The star repeats only the thing just before it.', ask: 'Does ab* match abab?', ans: 'No. Only b is repeated. After a come only b’s.', watch: 'The most common mistake: writing ab* when (ab)* is meant.' } },

    { k: 'Example', h: 'Does it match?', ic: '✅',
      test: { pat: '(a|b)*abb', cases: [
        ['abb', 1, 'ends with abb'],
        ['babb', 1, 'b, then abb'],
        ['ab', 0, 'too short'],
        ['abba', 0, 'ends with bba', 3]
      ] },
      tk: 'The whole string must fit the pattern.',
      n: { say: '(a|b)*abb means: any mix of a and b, and then abb at the end. Do two rows on the board, then let students do the others in pairs.', ask: 'Give one more string that matches.', ans: 'For example bbabb or ababb.', watch: 'Students accept abba because it contains abb. The match must use the whole string.' } },

    { k: 'Concept', h: 'Give a pattern a name', ic: '🏷️',
      code: 'letter  →  A | B | … | z | _\ndigit   →  0 | 1 | … | 9\nid      →  letter ( letter | digit )*',
      tk: 'id = one letter, then letters or digits.',
      n: { say: 'This is called a regular definition. Read the last line aloud: first one letter, then the bracket part repeats zero or more times.', ask: 'Why is the first symbol only a letter?', ans: 'So that an identifier never starts with a digit. Then 2x is not confused with a number.', watch: 'In this course the underscore counts as a letter.' } },

    { k: 'Example', h: 'Is it an identifier?', ic: '🧪',
      test: { pat: 'letter ( letter | digit )*', cases: [
        ['total', 1, 'letters only'],
        ['_count', 1, '_ is a letter'],
        ['x2', 1, 'letter, then digit'],
        ['2x', 0, 'starts with a digit', 0],
        ['my-var', 0, '- is not allowed', 2]
      ] },
      tk: 'One short line decides every case.',
      n: { say: 'Ask students to add two more rows of their own, one yes and one no.', ask: 'Is the empty text an identifier?', ans: 'No. At least one letter is needed.', watch: 'Some students think keywords such as if fail this test. They match; the lexer checks the keyword list afterwards.' } },

    { k: 'Concept', h: 'Four shorthands', ic: '✂️',
      tbl: { h: ['Shorthand', 'Meaning', 'Example'], r: [
        ['r⁺', 'one or more', 'a⁺  →  a, aa, aaa'],
        ['r?', 'optional', 'ab?  →  a, ab'],
        ['[a-z]', 'one of a group', '[0-9]  →  any digit'],
        ['[^x]', 'anything except x', '[^"]  →  not a quote']
      ] },
      tk: 'digit⁺ = one or more digits.',
      n: { say: 'Shorthands add no new power; they only make patterns shorter. Rewrite id with shorthands: [A-Za-z_][A-Za-z0-9_]*.', ask: 'Is digit* right for an integer?', ans: 'No. It also matches the empty string. Use digit⁺.', watch: '[a|b] is wrong: inside [ ] the bar is an ordinary character.' } },

    { k: 'Concept', h: 'The pattern for numbers', ic: '🔢',
      code: 'digits  →  [0-9]⁺\nnumber  →  digits  ( . digits )?  ( E [+-]? digits )?\n            12        .5              E-9\n           must     optional        optional',
      tk: 'Digits, then maybe a fraction, then maybe an exponent.',
      n: { say: 'Cover the two optional brackets with your hand and show that plain 12 still matches. Then uncover them one at a time.', ask: 'Which part makes 3.14 match?', ans: 'digits = 3, then the optional fraction . digits = .14', watch: 'The dot here is a real dot, not “any character”.' } },

    { k: 'Animation', h: 'Try it: numbers', demo: 'regex',
      p: 'Press <b>Step</b>.',
      tk: 'An optional part is all there, or not there.',
      n: { say: 'Step through the table. After the last row, let students call out numbers to test. Include some that fail.', ask: 'Does 1E match?', ans: 'No. After E there must be at least one digit.', watch: 'Students expect .5 to match. With our definition it does not.' } },

    { k: 'Example', h: 'Is it a number?', ic: '🧪',
      test: { pat: 'digits ( . digits )? ( E [+-]? digits )?', cases: [
        ['12', 1, 'digits'],
        ['3.14', 1, 'digits + fraction'],
        ['6.02E23', 1, 'all three parts'],
        ['.5', 0, 'no digit before the dot', 0],
        ['1E', 0, 'no digit after E']
      ] },
      tk: 'Check the parts from left to right.',
      n: { say: 'C itself accepts .5 and 5. as numbers. Our definition is simpler on purpose; discuss how to change it.', ask: 'Does 1E-9 match?', ans: 'Yes: digits 1, no fraction, exponent E-9.', watch: 'Use fullmatch when testing in Python, or 12abc will look like a match.' } },

    { k: 'Example', h: 'Strings, comments, spaces', ic: '💬',
      tbl: { h: ['Token', 'Pattern', 'Example'], r: [
        ['String', '" [^"\\n]* "', '"hello"'],
        ['Comment', '// [^\\n]*', '// add one'],
        ['White space', '[ \\t\\n]⁺', 'spaces, tabs, new lines']
      ] },
      tk: 'Comments and spaces are matched, then thrown away.',
      n: { say: 'Read each pattern aloud in plain words: a string is a quote, then anything except a quote or a new line, then a quote. For strong classes add escapes: " ( [^"\\\\\\n] | \\\\. )* " and the block comment /\\* … \\*/.', ask: 'Why is a new line not allowed inside a string?', ans: 'So that a missing closing quote is found at the end of the line, not at the end of the file.', watch: 'White space and comments are matched but no token is returned for them.' } },

    { k: 'Concept', h: 'The token table', ic: '📋',
      tbl: { h: ['Text in the program', 'Token'], r: [
        ['if', 'if'],
        ['total,  x2', 'id'],
        ['12,  3.14', 'number'],
        ['&lt;,  &lt;=,  ==', 'relop'],
        ['spaces, comments', 'no token']
      ] },
      tk: 'This table is the plan for the lexer.',
      n: { say: 'Connect to the last lecture: lexeme, token, attribute. id and number also carry extra information (the symbol-table entry, the value); relop says which one: LT, LE, EQ.', ask: 'What does the lexer return for a space?', ans: 'Nothing. It skips it and looks for the next token.', watch: 'Keywords are checked before id, or if would become an identifier.' } },

    { k: 'Animation', h: 'Lexical errors', demo: 'lexerr',
      p: 'No pattern matches → the lexer reports it, skips the character and goes on.',
      tk: 'Report → skip → continue.',
      n: { say: 'Step through. Stop at fi (a == b): fi is a good identifier, so the lexer is happy. The parser complains later.', ask: 'What else can a lexer try?', ans: 'Insert a missing character, replace one, or swap two neighbours. Real lexers mostly skip and report. This is called panic mode.', watch: 'Students call every typing mistake a lexical error.' } },

    { k: 'Example', h: 'Is it a lexical error?', ic: '🚨',
      tbl: { h: ['Input', 'Lexical error?', 'Why'], r: [
        ['x = 5 @ 3;', '✓ Yes', '@ fits no pattern'],
        ['"hello', '✓ Yes', 'string is not closed'],
        ['fi (a == b)', '✗ No', 'fi is a valid identifier']
      ] },
      tk: 'The lexer sees characters, not meaning.',
      n: { say: 'Ask one question each time: does any pattern match? Show the real gcc messages if there is time: “stray ‘@’ in program” and “missing terminating " character”.', ask: 'Who finds the mistake in fi (a == b)?', ans: 'The parser, because the statement has the wrong shape.', watch: '12abc is a border case: C compilers reject it as an invalid number.' } },

    { k: 'Concept', h: 'What a pattern cannot do', ic: '🚧',
      pts: [
        ['✓', 'Can: identifiers, numbers, strings, comments.'],
        ['✗', 'Cannot: count brackets  <code>( ( ( ) ) )</code>'],
        ['➡️', 'Counting is the job of the <b>parser</b>.']
      ],
      tk: 'Words → regular expressions. Sentences → grammars.',
      n: { say: 'A regular expression has a fixed, small memory. To match brackets you must remember how many are open, and that number has no limit.', ask: 'Can an RE describe nested comments?', ans: 'No, for the same reason: it would have to count the open comments.', watch: 'Modern “regex” libraries have extra features. In theory class, RE means only or, then, repeat.' } },

    { k: 'Example', h: 'Try it in Python', ic: '🐍',
      code: 'import re\nident = r"[A-Za-z_][A-Za-z0-9_]*"\nre.fullmatch(ident, "x2")     # match\nre.fullmatch(ident, "2x")     # None',
      tk: 'Python and grep read the same patterns.',
      n: { say: 'Run it live if a computer is available. Change the test strings as students suggest.', ask: 'Why fullmatch and not search?', ans: 'search finds the pattern anywhere inside the text. fullmatch needs the whole text to fit.', watch: 'Lex and Flex (Week 4) take a list of such patterns and build the scanner for us.' } },

    { k: 'Summary', h: 'Exam table', ic: '📝',
      tbl: { h: ['Symbol', 'Meaning', 'Example'], r: [
        ['a | b', 'or', '0 | 1  →  0, 1'],
        ['ab', 'then', '01  →  01'],
        ['a*', 'zero or more', '1*  →  ε, 1, 11, …'],
        ['a⁺', 'one or more', '1⁺  →  1, 11, …'],
        ['a?', 'optional', '01?  →  0, 01'],
        ['[a-z]', 'one of a group', '[0-9]  →  any digit']
      ] },
      tk: 'Order: *  then joining, then |',
      n: { say: 'Give students two minutes to copy the table. Then ask them to write the RE for binary strings that start with 1.', ask: 'RE for binary strings that start with 1?', ans: '1(0|1)*', watch: '(0|1)*1 is the answer for strings that END with 1.' } }
  ]
};
