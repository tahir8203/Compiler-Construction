/* Session 5 for the PowerPoint, written for a complete beginner (December 2026).
   One idea per slide, very few words, the same example (a|b)*abb all the way through.
   Extra slide kinds used by tools/s5-pptx.js:
     dia:    a state diagram. states [id, x, y, accepting?, group, kind] (x, y = centre in inches on the slide),
             edges [from, to, label, bend, group]  (bend: number = curve, 'up' / 'down' = self-loop), start: id.
             Group 0 appears when the slide opens; group 1, 2, … each appear on a click.
     run:    a diagram + an input; a marker moves from state to state, one click per character.
     blocks: small diagrams in a 2 x 2 grid, one click each (Thompson's building blocks).
     flow:   boxes joined by arrows. */

/* the DFA for (a|b)*abb, used on several slides */
const DFA = (y) => ({
  r: 0.45, start: '0',
  states: [['0', 2.3, y], ['1', 5.1, y], ['2', 7.9, y], ['3', 10.7, y, true]],
  edges: [['0', '1', 'a', 0, 1], ['1', '2', 'b', 0, 1], ['2', '3', 'b', 0, 1],
          ['0', '0', 'b', 'up', 2], ['1', '1', 'a', 'up', 2],
          ['2', '1', 'a', 0.55, 3], ['3', '1', 'a', 1.15, 3], ['3', '0', 'b', -1.1, 3]]
});
const ID = (y) => ({
  r: 0.45, start: '0',
  states: [['0', 3.2, y], ['1', 7.6, y, true], ['dead', 3.2, y + 1.45, false, 0, 'dead']],
  edges: [['0', '1', 'letter', 0, 1], ['1', '1', 'letter, digit', 'up', 2], ['0', 'dead', 'digit', 0, 3]]
});

module.exports = {
  num: 5,
  title: 'Finite Automata: From Patterns to Machines',
  subtitle: 'A tiny machine that reads text and says Yes or No',
  week: 'Week 3  ·  Lexical analysis  ·  Muhammad Tahir Mehmood',
  intro: 'A regular expression only describes a pattern. A finite automaton is a tiny machine that actually checks it: it reads the text one letter at a time and at the end says Yes or No. Lex builds these machines for us.',
  chips: ['0 →a→ 1', 'DFA', 'NFA', 'ε', '(a|b)*abb', 'δ(0, a) = 1', '{ 0, 1, 2 }'],
  obj: [
    'Say what a finite automaton is, in simple words.',
    'Read and draw a state diagram.',
    'Run a DFA on an input and say Yes or No.',
    'Explain how an NFA is different from a DFA.',
    'Name the steps: pattern → NFA → DFA → smaller DFA.'
  ],
  rev: [
    'A finite automaton reads one letter at a time and says Yes or No.',
    'Circle = state. Double circle = Yes state. Arrow = move.',
    'DFA: exactly one arrow for each letter. Easy and fast to run.',
    'NFA: many arrows or ε moves allowed. Yes if any road reaches a double circle.',
    'Thompson: pattern → NFA.  Subset construction: NFA → DFA.',
    'Merge states that act the same to make the DFA smaller.'
  ],
  homework: [
    'Draw the DFA for (a|b)*abb from memory and run it on babb.',
    'Run the NFA on abb by keeping a set of states.',
    'Read Dragon book sections 3.6 and 3.7.'
  ],
  sections: ['Machines', 'DFA', 'NFA', 'Pattern to machine'],
  sectionOf: i => i < 5 ? 0 : i < 10 ? 1 : i < 14 ? 2 : 3,
  slides: [
    { k: 'Idea', h: 'A machine that says Yes or No', ic: '🤖',
      p: 'A metro gate is a tiny machine. It is always in one <b>state</b>.',
      dia: { r: 0.62, fs: 15, start: 'Locked',
        states: [['Locked', 4.2, 4.15], ['Open', 9.1, 4.15]],
        edges: [['Locked', 'Open', 'coin', 0.75, 1], ['Open', 'Locked', 'push', -0.75, 2]] },
      tk: 'A state = where the machine is now. An input moves it.',
      n: { say: 'Draw the gate on the board. Locked: put a coin, it opens. Open: push through, it locks again. Two states, two arrows. That is all a finite automaton is.', ask: 'How many states does the gate have?', ans: 'Two: Locked and Open.', watch: 'Keep the first slide playful. Do not write any formula yet.' } },

    { k: 'Idea', h: 'How to read the drawing', ic: '🔎',
      tbl: { h: ['Picture', 'Name', 'Meaning'], r: [
        ['○', 'State', 'a place the machine can be'],
        ['◎', 'Yes state', 'stop here at the end → Yes'],
        ['── a ──▶', 'Arrow (move)', 'read a, follow the arrow'],
        ['start ──▶', 'Start', 'where reading begins']
      ] },
      tk: 'Circle, double circle, arrow, start: that is the whole language.',
      n: { say: 'The double circle is also called an accepting or final state. If the input ends while we are in a double circle, the answer is Yes.', ask: 'If we pass a double circle in the middle and leave it, is it Yes?', ans: 'No. Only where we stop at the end counts.', watch: 'Students say Yes as soon as they touch a double circle.' } },

    { k: 'Example', h: 'First machine: identifiers', ic: '🪪', lang: 'letter ( letter | digit )*',
      dia: ID(4.0),
      tk: 'First a letter, then letters or digits. A digit first → dead.',
      n: { say: 'This is the pattern letter ( letter | digit )* from last lecture, drawn as a machine. The grey dead state is a trap: once you fall in, the answer is No.', ask: 'Why is state 0 not a double circle?', ans: 'An identifier needs at least one letter. With no input we stay in 0, so the answer must be No.', watch: 'Students draw the loop on state 0. The loop belongs on state 1.' } },

    { k: 'Animation', h: 'Run it on  x2', ic: '▶️',
      run: { dia: ID(4.25), input: 'x2', path: ['0', '1', '1'], ok: true },
      tk: 'Read a letter, follow its arrow, look where you stop.',
      n: { say: 'Click slowly. The orange ring is "where the machine is now". x is a letter: 0 to 1. 2 is a digit: stay in 1. Input finished in a double circle: Yes.', ask: 'What happens with 2x?', ans: 'The first character 2 is a digit: 0 goes to dead. Dead never leaves, so the answer is No.', watch: 'Make students say each move aloud before you click.' } },

    { k: 'Concept', h: 'Five parts of every machine', ic: '🧩',
      tbl: { h: ['Part', 'Symbol', 'In the identifier machine'], r: [
        ['States', 'S', '{ 0, 1 }'],
        ['Letters it reads', 'Σ', '{ letter, digit }'],
        ['Moves (arrows)', 'δ', 'δ(0, letter) = 1'],
        ['Start state', 's₀', '0'],
        ['Yes states', 'F', '{ 1 }']
      ] },
      tk: 'A machine = ( S, Σ, δ, s₀, F ).',
      n: { say: 'Point to the drawing for each row. δ is just the arrow rule: δ(state, letter) = next state. The book writes FA = (S, Σ, δ, s₀, F). Exams ask for this 5-tuple.', ask: 'Can F have more than one state?', ans: 'Yes. F is a set, so a machine can have many double circles.', watch: 'Students write F = 1 instead of F = { 1 }.' } },

    { k: 'Concept', h: 'DFA: only one road', ic: '🛤️', lang: '(a|b)*abb',
      p: 'In a <b>DFA</b> each state has <b>exactly one</b> arrow for each letter.',
      dia: DFA(4.15),
      tk: 'L = (a|b)*abb: all strings of a and b that end in abb.',
      n: { say: 'Build it click by click. First the straight road a, b, b to the double circle. Then the loops. Then the back arrows for when things go wrong. Ideas: 0 = nothing useful yet, 1 = saw a, 2 = saw ab, 3 = saw abb.', ask: 'How many arrows leave each state?', ans: 'Two, one for a and one for b. Exactly one per letter: that is what deterministic means.', watch: 'Count the arrows out of every state with the class.' } },

    { k: 'Concept', h: 'The same DFA as a table', ic: '📋',
      tbl: { h: ['State', 'on a', 'on b', 'Meaning'], r: [
        ['0  (start)', '1', '0', 'nothing useful yet'],
        ['1', '1', '2', 'just saw  a'],
        ['2', '1', '3', 'just saw  ab'],
        ['3  ◎', '1', '0', 'just saw  abb  → Yes']
      ] },
      tk: 'Row = where you are. Column = letter you read. Cell = where you go.',
      n: { say: 'Read one cell aloud: in state 2, read b, go to 3. The table and the drawing are the same machine. A computer stores the table.', ask: 'What is δ(3, a)?', ans: '1. After abb, reading a means the string now ends in a.', watch: 'Every cell must be filled in a DFA.' } },

    { k: 'Animation', h: 'Run the DFA on  aabb', ic: '▶️',
      run: { dia: DFA(4.25), input: 'aabb', path: ['0', '1', '1', '2', '3'], ok: true },
      tk: 'aabb: 0 → 1 → 1 → 2 → 3. Stop in ◎ → Yes.',
      n: { say: 'Before each click, ask the class: where do we go now? The second a keeps us in 1 because we have still just seen an a.', ask: 'What about aabba?', ans: 'From 3, reading a goes to 1. We stop in 1, not a double circle: No.', watch: 'Do not stop at 3 if letters are left.' } },

    { k: 'Example', h: 'Does the DFA say Yes?', ic: '✅',
      test: { pat: 'the DFA for (a|b)*abb', cases: [
        ['abb', 1, '0 1 2 3: stop in ◎'],
        ['babb', 1, '0 0 1 2 3: stop in ◎'],
        ['ab', 0, 'stop in 2'],
        ['abba', 0, 'stop in 1', 3]
      ] },
      tk: 'Look only at the state where you stop.',
      n: { say: 'Let pairs of students run each string on the table and compare.', ask: 'Give a long string that says Yes.', ans: 'Any string of a and b that ends in abb, like bababb.', watch: 'The verdict depends only on the last state.' } },

    { k: 'Concept', h: 'Running a DFA: three easy steps', ic: '🔁',
      code: 's = start state\nfor each letter c of the input:\n    s = table[ s ][ c ]\nYes if s is a double circle, else No',
      tk: 'One table look-up per letter: very fast.',
      n: { say: 'This tiny loop is the heart of a real scanner. The speed does not depend on how long the pattern was, only on how long the input is.', ask: 'How many steps for an input of 1000 letters?', ans: '1000 look-ups, one per letter.', watch: 'Students think a long pattern makes the DFA slow. It does not.' } },

    { k: 'Concept', h: 'NFA: more than one road', ic: '🔀', lang: '(a|b)*abb',
      p: 'In an <b>NFA</b>, one letter may have <b>two</b> roads.',
      dia: { r: 0.45, start: '0',
        states: [['0', 2.6, 4.25], ['1', 5.3, 4.25], ['2', 8.0, 4.25], ['3', 10.7, 4.25, true]],
        edges: [['0', '0', 'a, b', 'up', 1], ['0', '1', 'a', 0, 2], ['1', '2', 'b', 0, 3], ['2', '3', 'b', 0, 3]] },
      tk: 'Same language (a|b)*abb. NFA says Yes if ANY road ends in ◎.',
      n: { say: 'From state 0, reading a, the machine may stay in 0 or jump to 1. It is like guessing when the last abb starts. Only 4 states and very easy to draw.', ask: 'A computer cannot guess. How does it run this?', ans: 'It follows all roads at the same time. That is two slides from now.', watch: 'An NFA says No only if every road fails.' } },

    { k: 'Concept', h: 'ε: a free move', ic: '🪂', lang: 'a',
      p: 'An <b>ε arrow</b> moves without reading any letter.',
      dia: { r: 0.5, start: '0',
        states: [['0', 3.0, 4.0], ['1', 6.5, 4.0], ['2', 10.0, 4.0, true]],
        edges: [['0', '1', 'ε', 0, 1], ['1', '2', 'a', 0, 2]] },
      tk: 'ε = take the arrow for free. Only an NFA may have ε arrows.',
      n: { say: 'Input a: start in 0, slide for free to 1, read a, reach 2: Yes. ε (epsilon) is the empty string from Session 4.', ask: 'Does this machine say Yes to the empty input?', ans: 'No. With no letters we can reach 1 for free, but not 2.', watch: 'Students think ε reads a space. It reads nothing.' } },

    { k: 'Example', h: 'Run the NFA: keep a set', ic: '🧺',
      tbl: { h: ['Read', 'Possible states', 'Why'], r: [
        ['(start)', '{ 0 }', 'we begin in 0'],
        ['a', '{ 0, 1 }', 'a: stay in 0 or go to 1'],
        ['b', '{ 0, 2 }', '0 stays, 1 goes to 2'],
        ['b', '{ 0, 3 }', '3 is ◎ → Yes']
      ] },
      tk: 'Follow every road together: keep a set of states.',
      n: { say: 'This runs the NFA from the last slide but one on the input abb. Instead of guessing, we keep all the states we could be in.', ask: 'What set do we get for input ab?', ans: '{ 0, 2 }. No 3 inside, so the answer is No.', watch: 'The answer is Yes if the final set contains at least one double circle.' } },

    { k: 'Comparison', h: 'NFA or DFA?', ic: '⚖️',
      tbl: { h: ['Question', 'NFA', 'DFA'], r: [
        ['Roads per letter', 'zero, one or many', 'exactly one'],
        ['ε arrows', '✓ allowed', '✗ not allowed'],
        ['Easy to build', '✓ yes', 'harder'],
        ['Fast to run', 'slower', '✓ very fast']
      ] },
      tk: 'Build an NFA (easy), then turn it into a DFA (fast).',
      n: { say: 'Both kinds accept exactly the same patterns. The NFA is easy to make from a pattern; the DFA is fast to run. So Lex makes the NFA first and then turns it into a DFA.', ask: 'Can an NFA do something a DFA cannot?', ans: 'No. Every NFA can be turned into a DFA that accepts the same strings.', watch: 'Students think NFAs are more powerful. They are only easier to draw.' } },

    { k: 'Concept', h: 'Thompson: four building blocks', ic: '🧱',
      blocks: [
        { t: 'a', cap: 'one letter', r: 0.27, states: [['s', 1.9, 0.95], ['f', 3.7, 0.95, true]], edges: [['s', 'f', 'a', 0]] },
        { t: 'ab', cap: 'then', r: 0.27, states: [['s', 1.6, 0.95], ['m', 2.85, 0.95], ['f', 4.1, 0.95, true]], edges: [['s', 'm', 'a', 0], ['m', 'f', 'b', 0]] },
        { t: 'a | b', cap: 'or', r: 0.22, states: [['s', 1.35, 0.95], ['u1', 2.2, 0.45], ['u2', 3.15, 0.45], ['d1', 2.2, 1.45], ['d2', 3.15, 1.45], ['f', 4.0, 0.95, true]],
          edges: [['s', 'u1', 'ε', 0], ['s', 'd1', 'ε', 0], ['u1', 'u2', 'a', 0], ['d1', 'd2', 'b', 0], ['u2', 'f', 'ε', 0], ['d2', 'f', 'ε', 0]] },
        { t: 'a*', cap: 'repeat', r: 0.22, states: [['s', 1.3, 1.0], ['p', 2.2, 1.0], ['q', 3.1, 1.0], ['f', 4.0, 1.0, true]],
          edges: [['s', 'p', 'ε', 0], ['p', 'q', 'a', 0], ['q', 'f', 'ε', 0], ['q', 'p', 'ε', 0.45], ['s', 'f', 'ε', -0.5]] }
      ],
      tk: 'Any pattern is built by joining these four blocks.',
      n: { say: 'Thompson\'s construction turns a pattern into an NFA. One block for a letter, then three ways to join blocks: then (one after the other), or (two paths with ε), repeat (an ε arrow back for "again" and one forward for "skip").', ask: 'In a*, which arrow lets us take zero a\'s?', ans: 'The lower ε arrow that skips straight from the start to the end.', watch: 'Each block has exactly one start and one end.' } },

    { k: 'Example', h: 'Thompson for  (a|b)*abb', ic: '🏗️',
      dia: { r: 0.27, fs: 13, lfs: 14, start: '0',
        states: [['2', 3.75, 3.3, false, 1], ['3', 4.75, 3.3, false, 1], ['4', 3.75, 4.9, false, 1], ['5', 4.75, 4.9, false, 1],
                 ['1', 2.75, 4.1, false, 2], ['6', 5.75, 4.1, false, 2],
                 ['0', 1.6, 4.1, false, 3], ['7', 7.0, 4.1, false, 3],
                 ['8', 8.3, 4.1, false, 4], ['9', 9.6, 4.1, false, 4], ['10', 10.9, 4.1, true, 4]],
        edges: [['2', '3', 'a', 0, 1], ['4', '5', 'b', 0, 1],
                ['1', '2', 'ε', 0, 2], ['1', '4', 'ε', 0, 2], ['3', '6', 'ε', 0, 2], ['5', '6', 'ε', 0, 2],
                ['0', '1', 'ε', 0, 3], ['6', '7', 'ε', 0, 3], ['6', '1', 'ε', 1.6, 3], ['0', '7', 'ε', -1.35, 3],
                ['7', '8', 'a', 0, 4], ['8', '9', 'b', 0, 4], ['9', '10', 'b', 0, 4]] },
      tk: 'a | b, then repeat it, then a b b. Result: one NFA, 11 states.',
      n: { say: 'Build it with the class in four clicks: the letters a and b; join them with or; add the repeat block; then add a, b, b at the end. State 10 is the only Yes state.', ask: 'Which arrow means "repeat (a|b) again"?', ans: 'The upper ε arrow from 6 back to 1.', watch: 'Do not try to make it look smart. Thompson NFAs are big but very regular.' } },

    { k: 'Concept', h: 'Two helpers for NFA → DFA', ic: '🧰',
      tbl: { h: ['Helper', 'Meaning', 'Example (Thompson NFA)'], r: [
        ['ε-closure( T )', 'all states you reach from T with free ε moves (T too)', 'ε-closure({0}) = {0,1,2,4,7}'],
        ['move( T, a )', 'all states you reach from T by reading a', 'move({0,1,2,4,7}, a) = {3,8}']
      ] },
      tk: 'move = read one letter.  ε-closure = then slide for free.',
      n: { say: 'Use the 11-state NFA. From 0, free ε arrows reach 1, 7 and then 2 and 4. So ε-closure({0}) = {0,1,2,4,7}. From those, reading a reaches 3 and 8.', ask: 'Is a state always in its own ε-closure?', ans: 'Yes. Taking zero free moves is allowed.', watch: 'After move, always take the ε-closure again.' } },

    { k: 'Example', h: 'NFA → DFA: the subset table', ic: '🧮',
      tbl: { h: ['DFA state', 'NFA states inside', 'on a', 'on b'], r: [
        ['A  (start)', '{0,1,2,4,7}', 'B', 'C'],
        ['B', '{1,2,3,4,6,7,8}', 'B', 'D'],
        ['C', '{1,2,4,5,6,7}', 'B', 'C'],
        ['D', '{1,2,4,5,6,7,9}', 'B', 'E'],
        ['E  ◎', '{1,2,4,5,6,7,10}', 'B', 'C']
      ] },
      tk: 'Each DFA state is a SET of NFA states. E has 10 inside → Yes.',
      n: { say: 'Start with A = ε-closure({0}). For each new set, compute move with a and with b, then the ε-closure. A new set gets a new letter. Stop when no new sets appear.', ask: 'Why is E a Yes state?', ans: 'Because it contains NFA state 10, the Yes state of the NFA. One Yes state inside is enough.', watch: 'Students mark a state Yes only if all its NFA states are Yes. One is enough.' } },

    { k: 'Concept', h: 'Make the DFA smaller', ic: '🗜️',
      pts: [
        ['🔍', 'A and C act the same: a → B, b → C, both are not ◎.'],
        ['🤝', 'So merge them into one state.'],
        ['✅', 'Result: 4 states, the same DFA we ran on aabb.']
      ],
      tk: 'States that act the same can be merged.',
      n: { say: 'This is called minimising the DFA. Fewer states means a smaller table inside the lexer. Show that A=0, B=1, D=2, E=3 matches the DFA from the start of the lecture.', ask: 'Can we merge B and D?', ans: 'No. On b, B goes to D but D goes to E, a Yes state. They act differently.', watch: 'Never merge a Yes state with a No state.' } },

    { k: 'Summary', h: 'The whole journey', ic: '🗺️',
      flow: [['Pattern', '(a|b)*abb'], ['NFA', 'by Thompson'], ['DFA', 'by subsets'], ['Small DFA', 'by merging']],
      tk: 'Pattern → NFA → DFA → small DFA. Lex does all of this for us.',
      n: { say: 'Point at each box and name the step aloud. This is exactly what Lex and Flex do inside: you write patterns, they give you a fast DFA.', ask: 'Which step makes the machine fast to run?', ans: 'NFA → DFA (the subset construction).', watch: 'Keep this slide up while students copy it.' } }
  ]
};
