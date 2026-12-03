/* Session 4, simple version (December 2026). One idea per slide: a short sentence, ONE table / example / list, one takeaway.
   Used by tools/apply-s4.js (writes it into assets/sessions/part1.js) and tools/s4_pptx.py (PowerPoint). */
module.exports = {
  intro: 'A lexer must know exactly which words are identifiers and which are numbers. English is not exact enough for a computer. Today we learn <b>regular expressions</b>: a short and exact way to write a pattern.',
  obj: [
    'Explain alphabet, string and language.',
    'Write regular expressions with or ( | ), then, and repeat ( * ).',
    'Write named patterns for identifiers and numbers.',
    'Use the shorthands ⁺, ? and [ ].',
    'Say what a lexical error is.'
  ],
  rev: [
    'A language is a set of strings.',
    'A regular expression uses three operations: or ( | ), then, repeat ( * ).',
    'Order: * first, then joining, then | last.',
    'Named patterns: id → letter ( letter | digit )*',
    'Shorthands: r⁺ (one or more), r? (optional), [a-z] (one of a group).',
    'Regular expressions cannot match nested brackets.'
  ],
  mistakes: [
    'Writing digit* for “one or more digits”. It also matches nothing at all. Write digit⁺.',
    'Reading ab* as (ab)*. The star repeats only the b.',
    'Writing [a|b]. Inside [ ] the | is an ordinary character.',
    'Calling every typing mistake a lexical error. <code>fi</code> is a valid identifier.'
  ],
  slides: [
    { k: 'Concept', h: 'Why do we need exact patterns?', ic: '🎯',
      p: 'English can be read in two ways. A pattern can be read in only one way.',
      code: 'English:  "a letter, then letters or digits"\n          Is  _total  allowed?  Not clear.\n\nPattern:  letter ( letter | digit )*\n          One meaning only. The lexer can follow it.',
      tk: 'A token needs an exact pattern, not an English sentence.',
      n: { say: 'Ask the class to describe a valid identifier in one sentence. Test their sentence with _total and 2x. Show that the sentence is not exact.', ask: 'Why not simply list all identifiers?', ans: 'There are infinitely many. We need a short rule for an endless set.', watch: 'Keep this slide short. It is only the reason for the lecture.' } },

    { k: 'Concept', h: 'Three basic words', ic: '🔤',
      p: 'We need only these words before we start.',
      tbl: { h: ['Word', 'Meaning', 'Example'], r: [
        ['Alphabet', 'The set of allowed symbols', '{ 0, 1 }'],
        ['String', 'Symbols written in a row', '0110'],
        ['Empty string ε', 'A string with no symbols', 'length 0'],
        ['Language', 'A set of strings', 'all strings that start with 1']
      ] },
      tk: 'A pattern describes a language: the set of strings it accepts.',
      n: { say: 'Give a second example with letters: alphabet {a, b}, string abba, language = all strings that end with b.', ask: 'Is ε the same as a space?', ans: 'No. A space is one symbol. ε has no symbols.', watch: 'Students mix up ε (empty string) and ∅ (empty set).' } },

    { k: 'Concept', h: 'Only three operations', ic: '🧱',
      p: 'Every regular expression (RE) is made with these three operations.',
      tbl: { h: ['Operation', 'Written', 'Meaning', 'Matches'], r: [
        ['Or', 'a | b', 'a or b', 'a, b'],
        ['Then', 'ab', 'a, then b', 'ab'],
        ['Repeat', 'a*', 'a, zero or more times', 'ε, a, aa, aaa, …']
      ] },
      tk: 'Or, then, repeat. Brackets ( ) group a part.',
      n: { say: 'The book names are union, concatenation and Kleene closure. Use the simple names first, then give the book names for the exam.', ask: 'Why does a* match the empty string?', ans: 'Zero or more includes zero times.', watch: 'For languages: with L = {a, b} and D = {0, 1}, LD has 4 strings: a0, a1, b0, b1.' } },

    { k: 'Animation', h: 'Try it: build a regular expression', demo: 'reops',
      p: 'Press <b>Step</b> and watch which strings each expression accepts.',
      tk: 'Small pieces + three operations = any pattern.',
      n: { say: 'Step through slowly. Ask students to predict the set of strings before each step.', ask: 'What does (a|b)* accept?', ans: 'Every string of a and b, including the empty string.', watch: 'Do not rush. This is where the three operations become clear.' } },

    { k: 'Concept', h: 'Which operation goes first?', ic: '⬆️',
      p: 'Like × before + in maths: <b>*</b> first, then joining, then <b>|</b> last. Brackets change the order.',
      code: 'ab*      means  a(b*)     →  a, ab, abb, …\n(ab)*                     →  ε, ab, abab, …\na|bc     means  a|(bc)    →  a, bc\n(a|b)c                    →  ac, bc',
      tk: 'Order: *  then joining, then |',
      n: { say: 'Compare line 1 and line 2. The star repeats only the thing just before it.', ask: 'Does ab* match abab?', ans: 'No. Only b is repeated. After a come only b’s.', watch: 'The most common mistake: writing ab* when (ab)* is meant.' } },

    { k: 'Example', h: 'Does the string match?', ic: '✅',
      p: 'Pattern: <code>(a|b)*abb</code> means any mix of a and b, and then <code>abb</code> at the end.',
      tbl: { h: ['String', 'Match?', 'Why'], r: [
        ['abb', '✓ Yes', 'ends with abb'],
        ['aabb', '✓ Yes', 'a, then abb'],
        ['babb', '✓ Yes', 'b, then abb'],
        ['ab', '✗ No', 'too short, no abb'],
        ['abba', '✗ No', 'ends with bba']
      ] },
      tk: 'The whole string must fit the pattern, from first symbol to last.',
      n: { say: 'Do two rows on the board, then let students do the others in pairs.', ask: 'Give one more string that matches.', ans: 'For example bbabb or ababb.', watch: 'Students accept abba because it contains abb. The match must use the whole string.' } },

    { k: 'Concept', h: 'Give a pattern a name', ic: '🏷️',
      p: 'A <b>regular definition</b> gives a name to a pattern. Then we can use the name in the next pattern.',
      code: 'letter  →  A | B | … | Z | a | b | … | z | _\ndigit   →  0 | 1 | … | 9\nid      →  letter ( letter | digit )*',
      tk: 'id = one letter, then any number of letters or digits.',
      n: { say: 'Read the last line aloud: first one letter, then the bracket part repeats zero or more times.', ask: 'Why is the first symbol only a letter?', ans: 'So that an identifier never starts with a digit. Then 2x is not confused with a number.', watch: 'In this course the underscore counts as a letter.' } },

    { k: 'Example', h: 'Test the identifier pattern', ic: '🧪',
      p: 'Pattern: <code>id → letter ( letter | digit )*</code>',
      tbl: { h: ['Text', 'Identifier?', 'Why'], r: [
        ['total', '✓ Yes', 'letters only'],
        ['_count', '✓ Yes', '_ counts as a letter'],
        ['x2', '✓ Yes', 'a letter, then a digit'],
        ['2x', '✗ No', 'starts with a digit'],
        ['my-var', '✗ No', '- is not allowed']
      ] },
      tk: 'One short line decides every case.',
      n: { say: 'Ask students to add two more rows of their own, one yes and one no.', ask: 'Is the empty text an identifier?', ans: 'No. At least one letter is needed.', watch: 'Some students think keywords such as if fail this test. They match; the lexer checks the keyword list afterwards.' } },

    { k: 'Concept', h: 'Four useful shorthands', ic: '✂️',
      p: 'Shorthands only make a pattern shorter. They add no new power.',
      tbl: { h: ['Shorthand', 'Meaning', 'Example', 'Matches'], r: [
        ['r⁺', 'one or more', 'a⁺', 'a, aa, aaa'],
        ['r?', 'optional (zero or one)', 'ab?', 'a, ab'],
        ['[a-z]', 'any one of a group', '[0-9]', '0, 1, … 9'],
        ['[^x]', 'any one symbol except x', '[^"]', 'anything but "']
      ] },
      tk: 'digit⁺ = one or more digits. digit* also allows none.',
      n: { say: 'Rewrite id with shorthands: [A-Za-z_][A-Za-z0-9_]*. This is what students type in Python or grep.', ask: 'Is digit* right for an integer?', ans: 'No. It also matches the empty string. Use digit⁺.', watch: '[a|b] is wrong: inside [ ] the bar is an ordinary character.' } },

    { k: 'Concept', h: 'The pattern for numbers', ic: '🔢',
      p: 'A number has one required part and two optional parts.',
      code: 'digits  →  [0-9]⁺\nnumber  →  digits  ( . digits )?  ( E [+-]? digits )?\n\n           12       .5              E-9\n           must     optional        optional',
      tk: 'number = digits, then an optional fraction, then an optional exponent.',
      n: { say: 'Cover the two optional brackets with your hand and show that plain 12 still matches. Then uncover them one at a time.', ask: 'Which part makes 3.14 match?', ans: 'digits = 3, then the optional fraction . digits = .14', watch: 'The dot here is a real dot, not “any character”.' } },

    { k: 'Animation', h: 'Try it: numbers', demo: 'regex',
      p: 'Press <b>Step</b> to build the number pattern, one name at a time.',
      tk: 'Each optional part is either all there or not there at all.',
      n: { say: 'Step through the table. After the last row, let students call out numbers to test. Include some that fail.', ask: 'Does 1E match?', ans: 'No. After E there must be at least one digit.', watch: 'Students expect .5 to match. With our definition it does not.' } },

    { k: 'Example', h: 'Test the number pattern', ic: '🧪',
      p: 'Pattern: <code>digits ( . digits )? ( E [+-]? digits )?</code>',
      tbl: { h: ['Text', 'Number?', 'Why'], r: [
        ['12', '✓ Yes', 'digits only'],
        ['3.14', '✓ Yes', 'digits + fraction'],
        ['6.02E23', '✓ Yes', 'digits + fraction + exponent'],
        ['.5', '✗ No', 'no digit before the dot'],
        ['1E', '✗ No', 'no digit after E']
      ] },
      tk: 'Check the three parts one by one, from left to right.',
      n: { say: 'C itself accepts .5 and 5. as numbers. Our definition is simpler on purpose; discuss how to change it.', ask: 'Does 1E-9 match?', ans: 'Yes: digits 1, no fraction, exponent E-9.', watch: 'Use fullmatch when testing in Python, or 12abc will look like a match.' } },

    { k: 'Example', h: 'Strings, comments and spaces', ic: '💬',
      p: 'The same tools describe the other tokens.',
      tbl: { h: ['Token', 'Pattern', 'Example'], r: [
        ['String', '" [^"\\n]* "', '"hello"'],
        ['Line comment', '// [^\\n]*', '// add one'],
        ['White space', '[ \\t\\n]⁺', 'spaces, tabs, new lines'],
        ['Relational operator', '&lt; | &lt;= | == | != | &gt; | &gt;=', '&lt;=']
      ] },
      tk: 'A string is: a quote, then anything except a quote or a new line, then a quote.',
      n: { say: 'Read each pattern aloud in plain words. For strong classes add escapes: " ( [^"\\\\\\n] | \\\\. )* " and the block comment /\\* … \\*/.', ask: 'Why is a new line not allowed inside a string?', ans: 'So that a missing closing quote is found at the end of the line, not at the end of the file.', watch: 'White space and comments are matched but no token is returned for them.' } },

    { k: 'Concept', h: 'The token table', ic: '📋',
      p: 'All the patterns together are the plan for the lexer.',
      tbl: { h: ['Text in the program', 'Token', 'Extra information'], r: [
        ['if', 'if', 'none'],
        ['total, x2', 'id', 'place in the symbol table'],
        ['12, 3.14', 'number', 'the value'],
        ['&lt;, &lt;=, ==', 'relop', 'which one: LT, LE, EQ'],
        ['spaces, comments', 'no token', 'skipped']
      ] },
      tk: 'This table is exactly what the scanner must do.',
      n: { say: 'Connect to the last lecture: lexeme, token, attribute. The table has one row per pattern.', ask: 'What does the lexer return for a space?', ans: 'Nothing. It skips it and looks for the next token.', watch: 'Keywords are checked before id, or if would become an identifier.' } },

    { k: 'Animation', h: 'Lexical errors', demo: 'lexerr',
      p: 'A <b>lexical error</b> happens when no pattern matches the next characters. The lexer reports it, skips the bad character and goes on.',
      tk: 'No pattern matches → report → skip → continue.',
      n: { say: 'Step through. Stop at fi (a == b): fi is a good identifier, so the lexer is happy. The parser complains later.', ask: 'What else can a lexer try?', ans: 'Insert a missing character, replace one, or swap two neighbours. Real lexers mostly skip and report. This is called panic mode.', watch: 'Students call every typing mistake a lexical error.' } },

    { k: 'Example', h: 'Is it a lexical error?', ic: '🚨',
      p: 'Ask one question: does <b>any</b> pattern match?',
      tbl: { h: ['Input', 'Lexical error?', 'Why'], r: [
        ['x = 5 @ 3;', '✓ Yes', '@ matches no pattern'],
        ['"hello', '✓ Yes', 'the string is never closed'],
        ['12abc', '✓ Yes (in most lexers)', 'a number runs into letters'],
        ['fi (a == b)', '✗ No', 'fi is a valid identifier']
      ] },
      tk: 'The lexer sees characters, not meaning.',
      n: { say: 'Show the real gcc messages if there is time: “stray ‘@’ in program” and “missing terminating " character”.', ask: 'Who finds the mistake in fi (a == b)?', ans: 'The parser, because the statement has the wrong shape.', watch: 'Strictly, 12abc can be split into number 12 and id abc. C compilers reject it as an invalid number.' } },

    { k: 'Concept', h: 'What regular expressions cannot do', ic: '🚧',
      p: 'A regular expression cannot <b>count</b>. So it cannot check that every opening bracket has a closing bracket.',
      pts: [
        ['✓', 'Can do: identifiers, numbers, strings, comments.'],
        ['✗', 'Cannot do: <code>( ( ( ) ) )</code> with the same number of ( and ).'],
        ['➡️', 'Matching brackets is the job of the <b>parser</b> (grammars, from Week 5).']
      ],
      tk: 'Words → regular expressions. Sentences → grammars.',
      n: { say: 'A regular expression has a fixed, small memory. To match brackets you must remember how many are open, and that number has no limit.', ask: 'Can an RE describe nested comments?', ans: 'No, for the same reason: it would have to count the open comments.', watch: 'Modern “regex” libraries have extra features. In theory class, RE means only or, then, repeat.' } },

    { k: 'Example', h: 'The same patterns in Python', ic: '🐍',
      p: 'Real tools use the same notation. Try it at home.',
      code: 'import re\nident = r"[A-Za-z_][A-Za-z0-9_]*"\n\nre.fullmatch(ident, "x2")     # match\nre.fullmatch(ident, "2x")     # None  (no match)',
      tk: 'Python, grep and lexer generators all read regular expressions.',
      n: { say: 'Run it live if a computer is available. Change the test strings as students suggest.', ask: 'Why fullmatch and not search?', ans: 'search finds the pattern anywhere inside the text. fullmatch needs the whole text to fit.', watch: 'Lex and Flex (Week 4) take a list of such patterns and build the scanner for us.' } },

    { k: 'Summary', h: 'Exam table: regular expressions', ic: '📝',
      tbl: { cap: 'Important points for your exam', h: ['Symbol', 'Meaning', 'Example', 'Matches'], r: [
        ['a | b', 'or', '0 | 1', '0, 1'],
        ['ab', 'then', '01', '01'],
        ['a*', 'zero or more', '1*', 'ε, 1, 11, …'],
        ['a⁺', 'one or more', '1⁺', '1, 11, …'],
        ['a?', 'optional', '01?', '0, 01'],
        ['[a-z]', 'one of a group', '[0-9]', 'any digit']
      ] },
      tk: 'Order: *  then joining, then |. Use brackets when you are not sure.',
      n: { say: 'Give students two minutes to copy the table. Then ask them to write the RE for binary strings that start with 1.', ask: 'RE for binary strings that start with 1?', ans: '1(0|1)*', watch: '(0|1)*1 is the answer for strings that END with 1.' } }
  ]
};
