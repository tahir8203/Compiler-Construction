/* Session 4, simple + animated version (December 2026). One idea per slide: a few words, ONE table / example / list,
   one takeaway. In Present mode the rows, code lines and test cases appear one at a time (session flag build:true).
   test:{pat, cases:[[text, matches?, why, index of the first wrong character]]} draws the "pattern reads the text" animation.
   The lecture is exactly 20 slides in Present mode (flag lean:true): title, why, objectives, these 16, recap.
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
    '* zero or more, ⁺ one or more, ? optional.',
    'Strings are kept. Comments and spaces are thrown away.'
  ],
  mistakes: [
    'digit* also matches nothing. For “one or more” write digit⁺.',
    'ab* is not (ab)*. The star repeats only the b.',
    'Inside [ ] the | is an ordinary character. Do not write [a|b].',
    '<code>fi</code> is a valid identifier. It is not a lexical error.'
  ],
  slides: [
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
      n: { say: 'The book names are union, concatenation and Kleene closure (Kleene star). Use the simple names first, then give the book names for the exam. Think of apples: “zero or more apples” means 0, 1, 2, 3 or more.', ask: 'Why does a* match the empty string?', ans: 'Zero or more includes zero times. Zero times means we write nothing: ε.', watch: 'The star means zero or more, not one or more.' } },

    { k: 'Example', h: 'Read the pattern aloud', ic: '🗣️',
      tbl: { h: ['Pattern', 'Read it as', 'Strings'], r: [
        ['a | b', 'a or b', 'a, b'],
        ['(a|b)(a|b)', 'a or b, then a or b', 'aa, ab, ba, bb'],
        ['a*', 'zero or more a', 'ε, a, aa, aaa, …'],
        ['(a|b)*', 'any mix of a and b', 'ε, a, b, ab, ba, …'],
        ['a | a*b', 'a, or some a then b', 'a, b, ab, aab, …']
      ] },
      tk: 'Read a pattern piece by piece.',
      n: { say: 'Read every row aloud with the class. Row 2 has two groups, so every string has exactly two symbols. Compare rows 3 and 4: a* allows only a; (a|b)* allows a and b in any order, so abab fits only row 4.', ask: 'Is ab a string of a | b?', ans: 'No. Or picks one side only: a, or b. It does not join them.', watch: 'Students forget ε in rows 3 and 4.' } },

    { k: 'Example', h: 'Does it match  a | a*b ?', ic: '✅',
      test: { pat: 'a | a*b', cases: [
        ['a', 1, 'the left side'],
        ['b', 1, 'zero a, then b'],
        ['aab', 1, 'two a, then b'],
        ['ba', 0, 'nothing may follow b', 1]
      ] },
      tk: 'a* can be zero times, so b alone matches.',
      n: { say: 'Break the pattern into two parts. Left part: a. Right part: a*b gives b, ab, aab, aaab. Together: a, b, ab, aab, …', ask: 'Why is b in the language?', ans: 'a* may repeat zero times. Zero a and then b is just b.', watch: 'Students read it as (a | a*) b. The or comes last, so it is a | (a*b).' } },

    { k: 'Concept', h: 'Which goes first?', ic: '⬆️',
      p: '<b>*</b> first. Then joining. Then <b>|</b> last.',
      code: 'ab*    =  a(b*)   →  a, ab, abb, …\n(ab)*            →  ab, abab, …\na|bc   =  a|(bc)  →  a, bc',
      tk: 'The star repeats only the thing just before it.',
      n: { say: 'Compare line 1 and line 2. The star repeats only the thing just before it.', ask: 'Does ab* match abab?', ans: 'No. Only b is repeated. After a come only b’s.', watch: 'The most common mistake: writing ab* when (ab)* is meant.' } },

    { k: 'Example', h: 'Does it match  (a|b)*abb ?', ic: '✅',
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
        ['r?', 'optional', 'colou?r → color, colour'],
        ['[a-z]', 'one of a group', '[0-9]  →  one digit'],
        ['[^x]', 'anything except x', '[^"]  →  not a quote']
      ] },
      tk: 'Shorthands only make a pattern shorter.',
      n: { say: 'r stands for any pattern. More groups: [A-Z] one capital letter, [a-zA-Z] any letter, [a-z0-9] a small letter or a digit. The ^ means “except” only when it is the first thing inside [ ]. Rewrite id with shorthands: [A-Za-z_][A-Za-z0-9_]*.', ask: 'Which accepts 5, 25 and 123: [0-9] or [0-9]⁺?', ans: '[0-9]⁺. Plain [0-9] is exactly one digit, so 25 does not fit.', watch: '[a|b] is wrong: inside [ ] the bar is an ordinary character.' } },

    { k: 'Concept', h: 'Star, plus or question mark?', ic: '⚖️',
      tbl: { h: ['Pattern', 'Meaning', 'Strings'], r: [
        ['a*', 'zero or more', 'ε, a, aa, aaa, …'],
        ['a⁺', 'one or more', 'a, aa, aaa, …'],
        ['a?', 'zero or one', 'ε, a']
      ] },
      tk: 'Only ⁺ needs at least one.',
      n: { say: 'This is a favourite exam question. Easy way to remember: * is anything from zero up, ⁺ is at least one, ? is optional. Example: digit⁺ accepts 5, 25, 123 and 98765, but not the empty string and not 12a.', ask: 'Is digit* right for an integer?', ans: 'No. It also matches the empty string. Use digit⁺.', watch: 'Students forget to ask: is the empty string allowed?' } },

    { k: 'Concept', h: 'The pattern for numbers', ic: '🔢',
      code: 'digits  →  [0-9]⁺\nnumber  →  digits  ( . digits )?  ( E [+-]? digits )?\n            12        .5              E-9\n           must     optional        optional',
      tk: 'Digits, then maybe a fraction, then maybe an exponent.',
      n: { say: 'Cover the two optional brackets with your hand and show that plain 12 still matches. Then uncover them one at a time.', ask: 'Which part makes 3.14 match?', ans: 'digits = 3, then the optional fraction . digits = .14', watch: 'The dot here is a real dot, not “any character”.' } },

    { k: 'Example', h: 'Is it a number?', ic: '🧪',
      test: { pat: 'digits ( . digits )? ( E [+-]? digits )?', cases: [
        ['12', 1, 'digits'],
        ['3.14', 1, 'digits + fraction'],
        ['6.02E23', 1, 'all three parts'],
        ['.5', 0, 'no digit before the dot', 0],
        ['1E', 0, 'no digit after E']
      ] },
      tk: 'Check the parts from left to right.',
      n: { say: 'C itself accepts .5 and 5. as numbers. Our definition is simpler on purpose; discuss how to change it.', ask: 'Does 1E-9 match?', ans: 'Yes: digits 1, no fraction, exponent E-9.', watch: 'Students expect .5 to match. With our definition it does not.' } },

    { k: 'Example', h: 'Strings, comments, spaces', ic: '💬',
      tbl: { h: ['Token', 'Pattern', 'The lexer'], r: [
        ['String', '"[^"\\n]*"', 'keeps it'],
        ['Comment', '//[^\\n]*', 'throws it away'],
        ['White space', '[ \\t\\n]⁺', 'throws it away']
      ] },
      tk: 'Strings are kept. Comments and spaces are thrown away.',
      n: { say: 'Write this line on the board: let name = "Ali"; // student\'s name. Ask students to point to the string, the comment and the white spaces. A comment is for people, and spacing does not change the meaning, so the parser never sees them. \\t is a tab and \\n is a new line.', ask: 'Why ⁺ and not * for white space?', ans: '⁺ needs at least one space, tab or new line. With * the pattern would also match nothing.', watch: 'The comment pattern stops before the new line, so it is a one-line comment only.' } },

    { k: 'Example', h: 'Read the string pattern', ic: '🔍',
      tbl: { h: ['Piece', 'Meaning'], r: [
        ['"', 'the opening quote'],
        ['[^"\\n]', 'one character, but not a quote or a new line'],
        ['*', 'zero or more times'],
        ['"', 'the closing quote']
      ] },
      tk: '"" is a valid string: zero characters inside.',
      n: { say: 'These all match: "hello", "Ali", "Hello World", "12345" and "". Read the comment pattern the same way: //, then anything except a new line, zero or more times.', ask: 'Why is "" accepted?', ans: 'The star allows zero characters between the two quotes.', watch: 'This simple pattern does not allow a quote inside the string. Real languages add escapes such as \\".' } },

    { k: 'Animation', h: 'Lexical errors', demo: 'lexerr',
      p: 'No pattern matches → the lexer reports it, skips the character and goes on.',
      tk: 'Report → skip → continue.',
      n: { say: 'Step through. x = 5 @ 3 is a lexical error because @ fits no pattern. "hello without a closing quote is one too. Stop at fi (a == b): fi is a good identifier, so the lexer is happy. The parser complains later.', ask: 'Who finds the mistake in fi (a == b)?', ans: 'The parser, because the statement has the wrong shape.', watch: 'Students call every typing mistake a lexical error.' } },

    { k: 'Concept', h: 'What a pattern cannot do', ic: '🚧',
      pts: [
        ['✓', 'Can: identifiers, numbers, strings, comments.'],
        ['✗', 'Cannot: count brackets  <code>( ( ( ) ) )</code>'],
        ['➡️', 'Counting is the job of the <b>parser</b>.']
      ],
      tk: 'Words → regular expressions. Sentences → grammars.',
      n: { say: 'A regular expression has a fixed, small memory. To match brackets you must remember how many are open, and that number has no limit.', ask: 'Can an RE describe nested comments?', ans: 'No, for the same reason: it would have to count the open comments.', watch: 'Modern “regex” libraries have extra features. In theory class, RE means only or, then, repeat.' } }
  ]
};
