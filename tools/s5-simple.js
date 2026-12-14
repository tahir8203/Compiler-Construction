/* Session 5 for the PowerPoint, rewritten to be as easy as possible (December 2026).
   Every slide: an everyday example first, plain words instead of symbols, one tiny idea,
   a "Remember" line (tk) and a Roman Urdu line (ur). Hard topics are split over several small slides.
   Extra slide kinds used by tools/s5-pptx.js:
     dia:    a state diagram. states [id, x, y, accepting?, group, kind] (x, y = centre in inches on the slide),
             edges [from, to, label, bend, group]  (bend: number = curve, 'up' / 'down' = self-loop), start: id,
             notes { id: 'small text under the state' }.
             Group 0 appears when the slide opens; group 1, 2, … each appear on a click.
     run:    a diagram + an input; a ring moves from state to state, one click per character.
     steps:  numbered cards.   pts: cards with an icon.   flow: boxes joined by arrows.
     lang:   the language the machine accepts, shown in a box at the top right. */

/* the DFA for words that end in abb. g = groups for [main road, loops, back arrows] */
const DFA = (y, g = [1, 2, 3]) => ({
  r: 0.45, start: '0',
  states: [['0', 2.3, y], ['1', 5.1, y], ['2', 7.9, y], ['3', 10.7, y, true]],
  edges: [['0', '1', 'a', 0, g[0]], ['1', '2', 'b', 0, g[0]], ['2', '3', 'b', 0, g[0]],
          ['0', '0', 'b', 'up', g[1]], ['1', '1', 'a', 'up', g[1]],
          ['2', '1', 'a', 0.55, g[2]], ['3', '1', 'a', 1.15, g[2]], ['3', '0', 'b', -1.1, g[2]]]
});
/* the same DFA shape with any state names (baskets, merged states) */
const DFAN = (y, ids, g, r, fs) => ({
  r, fs, start: ids[0],
  states: [[ids[0], 2.3, y], [ids[1], 5.1, y], [ids[2], 7.9, y], [ids[3], 10.7, y, true]],
  edges: [[ids[0], ids[1], 'a', 0, g[0]], [ids[1], ids[2], 'b', 0, g[0]], [ids[2], ids[3], 'b', 0, g[0]],
          [ids[0], ids[0], 'b', 'up', g[1]], [ids[1], ids[1], 'a', 'up', g[1]],
          [ids[2], ids[1], 'a', 0.55, g[2]], [ids[3], ids[1], 'a', 1.15, g[2]], [ids[3], ids[0], 'b', -1.1, g[2]]]
});
const ID = (y) => ({
  r: 0.45, start: '0',
  states: [['0', 3.2, y], ['1', 7.6, y, true], ['dead', 5.4, y + 1.05, false, 0, 'dead']],
  edges: [['0', '1', 'letter', 0, 1], ['1', '1', 'letter, digit', 'up', 2], ['0', 'dead', 'digit', 0, 3, 'below']]
});
/* the 11-state Thompson NFA for (a|b)*abb. g = true: built in 4 click groups */
const TH = (y, top, bot, g) => {
  const G = n => g ? n : 0;
  return { r: 0.27, fs: 13, lfs: 14, start: '0',
    states: [['2', 3.75, y - 0.8, false, G(1)], ['3', 4.75, y - 0.8, false, G(1)], ['4', 3.75, y + 0.8, false, G(1)], ['5', 4.75, y + 0.8, false, G(1)],
             ['1', 2.75, y, false, G(2)], ['6', 5.75, y, false, G(2)],
             ['0', 1.6, y, false, G(3)], ['7', 7.0, y, false, G(3)],
             ['8', 8.3, y, false, G(4)], ['9', 9.6, y, false, G(4)], ['10', 10.9, y, true, G(4)]],
    edges: [['2', '3', 'a', 0, G(1)], ['4', '5', 'b', 0, G(1)],
            ['1', '2', 'ε', 0, G(2)], ['1', '4', 'ε', 0, G(2)], ['3', '6', 'ε', 0, G(2)], ['5', '6', 'ε', 0, G(2)],
            ['0', '1', 'ε', 0, G(3)], ['6', '7', 'ε', 0, G(3)], ['6', '1', 'ε', top, G(3)], ['0', '7', 'ε', bot, G(3)],
            ['7', '8', 'a', 0, G(4)], ['8', '9', 'b', 0, G(4)], ['9', '10', 'b', 0, G(4)]] };
};
const NFA = (y) => ({
  r: 0.45, start: '0',
  states: [['0', 2.6, y], ['1', 5.3, y], ['2', 8.0, y], ['3', 10.7, y, true]],
  edges: [['0', '0', 'a, b', 'up', 1], ['0', '1', 'a', 0, 2], ['1', '2', 'b', 0, 3], ['2', '3', 'b', 0, 3]]
});

module.exports = {
  num: 5,
  title: 'Finite Automata: From Patterns to Machines',
  subtitle: 'A tiny machine that reads a word and says Yes or No',
  week: 'Week 3  ·  Lexical analysis  ·  Muhammad Tahir Mehmood',
  intro: 'A pattern only describes words. A finite automaton is a tiny machine that checks a word: it reads one letter at a time and at the end says Yes or No. Lex builds these machines for us.',
  chips: ['0 →a→ 1', 'DFA', 'NFA', 'ε', '(a|b)*abb', 'Yes / No', '{ 0, 1, 2 }'],
  obj: [
    'Say in simple words what a finite automaton is.',
    'Read a drawing: circles, double circles and arrows.',
    'Run a DFA on a word and say Yes or No.',
    'Tell the difference between an NFA and a DFA.',
    'Name the steps: pattern → NFA → DFA → smaller DFA.'
  ],
  rev: [
    'A finite automaton reads one letter at a time and says Yes or No.',
    'Circle = state. Double circle = Yes state. Arrow = a move.',
    'DFA: exactly one arrow for each letter. No guessing, very fast.',
    'NFA: some letters have two roads, and ε arrows are free moves.',
    'Pattern → NFA with four building blocks (letter, join, choose, repeat).',
    'NFA → DFA: each basket of NFA states = one DFA state. Then merge twins.'
  ],
  homework: [
    'Draw the DFA for words that end in abb and run it on babb.',
    'Run the NFA on abb by keeping a basket of states.',
    'Draw the building block for a* from memory.',
    'Make the baskets for the NFA of words that end in ba, then draw the DFA.'
  ],
  sections: ['Machines', 'First machine', 'DFA', 'NFA', 'Pattern to NFA', 'NFA to DFA'],
  sectionOf: i => i < 4 ? 0 : i < 8 ? 1 : i < 16 ? 2 : i < 25 ? 3 : i < 34 ? 4 : 5,
  slides: [
    /* ---------- Machines ---------- */
    { k: 'Idea', h: 'A machine that says Yes or No', ic: '🤖',
      p: 'A metro gate is a tiny machine. It is always in one <b>state</b>.',
      dia: { r: 0.62, fs: 15, start: 'Locked',
        states: [['Locked', 4.2, 4.0], ['Open', 9.1, 4.0]],
        edges: [['Locked', 'Open', 'coin', 0.75, 1], ['Open', 'Locked', 'push', -0.75, 2]] },
      tk: 'State = where the machine is now. An input (coin, push) moves it.',
      ur: 'Gate hamesha ek haalat (state) mein hoti hai: band ya khuli. Coin daalo to khul jaati hai.',
      n: { say: 'Locked: put a coin, it opens. Open: push through, it locks again. Two states, two arrows.', ask: 'How many states does the gate have?', ans: 'Two: Locked and Open.', watch: 'No formulas yet. Keep it playful.' } },

    { k: 'Idea', h: 'A door lock that opens on 1 2 3', ic: '🔐',
      p: 'Press 1, then 2, then 3. Only then does the door open.',
      dia: { r: 0.5, start: '0',
        states: [['0', 2.3, 3.9], ['1', 5.1, 3.9], ['2', 7.9, 3.9], ['3', 10.7, 3.9, true]],
        notes: { '0': 'nothing typed', '1': 'typed 1', '2': 'typed 1 2', '3': 'door opens!' },
        edges: [['0', '1', '1', 0, 1], ['1', '2', '2', 0, 2], ['2', '3', '3', 0, 3]] },
      tk: 'Each state remembers how much of the code is typed. Double circle = door opens.',
      ur: 'Har state yaad rakhti hai ke code ka kitna hissa type ho chuka hai.',
      n: { say: 'Click three times: one arrow per key. The double circle is the happy ending. (A wrong key would send us back to 0; we do not draw that yet.)', ask: 'Which state means "typed 1 2"?', ans: 'State 2.', watch: 'Point out that the state number is just a name; the note under it is the meaning.' } },

    { k: 'Idea', h: 'How to read the drawing', ic: '🔎',
      tbl: { h: ['Picture', 'Name', 'Meaning'], r: [
        ['○', 'State', 'a place the machine can be'],
        ['◎', 'Yes state', 'stop here at the end → Yes'],
        ['── a ──▶', 'Arrow (move)', 'read a, follow the arrow'],
        ['start ──▶', 'Start', 'where reading begins']
      ] },
      tk: 'Circle, double circle, arrow, start: that is all you need.',
      ur: 'Gola = state, dohra gola = Yes, teer = agla qadam, start = yahan se shuru.',
      n: { say: 'Only where we STOP at the end counts. Passing through a double circle is not enough.', ask: 'If we pass a double circle and then leave it, is it Yes?', ans: 'No. Only the last state counts.', watch: 'Students say Yes as soon as they touch a double circle.' } },

    { k: 'Idea', h: 'What does "finite automaton" mean?', ic: '🔤',
      pts: [
        ['🔢', 'Finite = a limited number of states (circles).'],
        ['⚙️', 'Automaton = a machine that works by itself, step by step.'],
        ['✅', 'It reads a word letter by letter. At the end it says Yes or No.']
      ],
      tk: 'Finite automaton = a small machine with a few states that says Yes or No.',
      ur: 'Finite = gine-chune. Automaton = khud chalne wali machine. Yani chhoti si Yes/No machine.',
      n: { say: 'Short name: FA. Plural: automata.', ask: 'Is the metro gate a finite automaton?', ans: 'Yes: two states, inputs move it.', watch: 'Spelling: automaton (one), automata (many).' } },

    /* ---------- First machine ---------- */
    { k: 'Example', h: 'First machine: names (identifiers)', ic: '🪪', lang: 'letter ( letter | digit )*',
      dia: ID(3.95),
      tk: 'First a letter, then letters or digits. A digit first → dead state → No.',
      ur: 'Naam letter se shuru hota hai. Digit se shuru ho to machine No kehti hai.',
      n: { say: 'Same pattern as last lecture, now drawn as a machine. The grey dead state is a trap.', ask: 'Why is state 0 not a double circle?', ans: 'An empty name is not allowed; we need at least one letter.', watch: 'The loop belongs on state 1, not state 0.' } },

    { k: 'Animation', h: 'Run it on  x2', ic: '▶️',
      run: { dia: ID(4.05), input: 'x2', path: ['0', '1', '1'], ok: true },
      tk: 'Read a letter, follow its arrow, look where you stop.',
      ur: 'Har letter par uska teer follow karo; aakhir mein dekho kahan ruke.',
      n: { say: 'The orange ring = where the machine is now. x is a letter: 0 to 1. 2 is a digit: stay in 1. Finished in a double circle: Yes.', ask: 'Where is the ring after x?', ans: 'In state 1.', watch: 'Ask the class before every click.' } },

    { k: 'Animation', h: 'Run it on  2x', ic: '⛔',
      run: { dia: ID(4.05), input: '2x', path: ['0', 'dead', 'dead'], ok: false, why: 'stuck in dead' },
      tk: 'Dead state = a trap. Once inside, the answer is always No.',
      ur: 'Dead state ek jaal hai: andar gaye to jawab hamesha No.',
      n: { say: '2 is a digit: 0 goes to dead. Every letter keeps us in dead. Finished in dead: No.', ask: 'Can any word that starts with a digit get Yes?', ans: 'No. The dead state never lets go.', watch: 'Many books do not draw the dead state; arrows that are missing go to it.' } },

    { k: 'Concept', h: 'Every machine has five parts', ic: '🧩',
      tbl: { h: ['Part', 'In plain words', 'In the name machine'], r: [
        ['States', 'the circles', '0, 1'],
        ['Alphabet', 'letters the machine can read', 'letter, digit'],
        ['Moves', 'the arrows', '0 —letter→ 1'],
        ['Start state', 'where reading begins', '0'],
        ['Yes states', 'the double circles', '1']
      ] },
      tk: 'Machine = states + alphabet + moves + start + Yes states.',
      ur: 'Har machine ke 5 hissay: gole, letters, teer, start aur Yes gole.',
      n: { say: 'The book writes these five as (S, Σ, δ, s0, F). Same five things, short names. Exams ask for this list.', ask: 'Can a machine have two Yes states?', ans: 'Yes. Any number of double circles is fine.', watch: 'Write the book names on the board only after the plain words.' } },

    /* ---------- DFA ---------- */
    { k: 'Concept', h: 'DFA: no guessing', ic: '🚦',
      pts: [
        ['🛤️', 'In a DFA, every state has exactly ONE arrow for each letter.'],
        ['🚦', 'Like road signs: at every crossing you always know where to go.'],
        ['⚡', 'So the computer never guesses. That makes it very fast.']
      ],
      tk: 'DFA = Deterministic Finite Automaton: one arrow per letter, no choices.',
      ur: 'DFA mein har qadam pakka hota hai, koi andaaza nahi.',
      n: { say: 'Deterministic = the next step is always decided. Our name machine is a DFA (with the dead state).', ask: 'What does D stand for?', ans: 'Deterministic.', watch: 'Keep the meaning: one arrow per letter per state.' } },

    { k: 'Example', h: 'Words that end in abb: the main road', ic: '🛣️', lang: '(a|b)*abb',
      p: 'Goal: say Yes to every word that ends in abb.',
      dia: { r: 0.45, start: '0',
        states: [['0', 2.3, 4.0], ['1', 5.1, 4.0], ['2', 7.9, 4.0], ['3', 10.7, 4.0, true]],
        notes: { '0': 'nothing yet', '1': 'just saw a', '2': 'just saw ab', '3': 'just saw abb' },
        edges: [['0', '1', 'a', 0, 1], ['1', '2', 'b', 0, 2], ['2', '3', 'b', 0, 3]] },
      tk: 'Each state remembers how much of abb we have just seen.',
      ur: 'State 2 ka matlab: abhi abhi "ab" dekha hai. State 3: "abb" mil gaya.',
      n: { say: 'Like the door lock: the code is a, b, b. Words like abb, aabb, babb all end here.', ask: 'Which state means "just saw ab"?', ans: 'State 2.', watch: 'This is not finished yet: some arrows are missing. Next slide.' } },

    { k: 'Concept', h: 'A wrong letter? Go back', ic: '↩️', lang: '(a|b)*abb',
      p: 'A DFA needs an arrow for every letter in every state.',
      dia: DFA(4.0, [0, 1, 2]),
      tk: 'b in state 0 → stay.  a after ab → back to 1 (we just saw a).',
      ur: 'Ghalat letter aaye to machine peeche jaati hai, jitna sahi hissa bacha ho wahan.',
      n: { say: 'Click 1: the loops. In 0, b does not help: stay. In 1, another a: we still just saw a. Click 2: the back arrows. From 2 and 3, a means we just saw a: go to 1. From 3, b means nothing useful: go to 0.', ask: 'How many arrows leave each state now?', ans: 'Two: one for a and one for b.', watch: 'Count arrows out of every state with the class.' } },

    { k: 'Concept', h: 'The same machine as a table', ic: '📋',
      tbl: { h: ['Now in', 'Read a', 'Read b', 'Meaning'], r: [
        ['0  (start)', '1', '0', 'nothing yet'],
        ['1', '1', '2', 'just saw  a'],
        ['2', '1', '3', 'just saw  ab'],
        ['3  ◎', '1', '0', 'just saw  abb  → Yes']
      ] },
      tk: 'Row = where you are. Column = letter you read. Box = where you go.',
      ur: 'Table aur drawing ek hi machine hain. Computer yeh table yaad rakhta hai.',
      n: { say: 'Read one box aloud: in 2, read b, go to 3.', ask: 'In state 3, read a. Where do we go?', ans: '1.', watch: 'Every box must be filled in a DFA.' } },

    { k: 'Animation', h: 'Run it on  aabb', ic: '▶️',
      run: { dia: DFA(4.05), input: 'aabb', path: ['0', '1', '1', '2', '3'], ok: true },
      tk: 'aabb: 0 → 1 → 1 → 2 → 3. Stopped in a double circle → Yes.',
      ur: 'aabb ke aakhir mein abb hai, is liye machine Yes kehti hai.',
      n: { say: 'Ask before each click: where do we go now?', ask: 'Why does the second a stay in 1?', ans: 'We still just saw an a.', watch: 'Do not stop early if letters are left.' } },

    { k: 'Animation', h: 'Run it on  abab', ic: '⛔',
      run: { dia: DFA(4.05), input: 'abab', path: ['0', '1', '2', '1', '2'], ok: false, why: 'stopped in 2' },
      tk: 'abab does not end in abb, so the machine says No.',
      ur: 'Aakhir mein double circle mein nahi ruke, is liye No.',
      n: { say: 'a: 1. b: 2. a: back to 1. b: 2. Letters finished in 2, a plain circle: No.', ask: 'Add one letter to make it Yes.', ans: 'ababb: 2 reads b and goes to 3.', watch: 'Only the last state decides.' } },

    { k: 'Example', h: 'Your turn: Yes or No?', ic: '✅',
      test: { pat: 'ends in abb', cases: [
        ['abb', 1, '0 1 2 3: stop in ◎'],
        ['babb', 1, '0 0 1 2 3: stop in ◎'],
        ['ab', 0, 'stop in 2'],
        ['abba', 0, 'stop in 1', 3]
      ] },
      tk: 'Look only at the state where you stop.',
      ur: 'Sirf aakhri state dekho: double circle = Yes, warna No.',
      n: { say: 'Pairs: one reads letters, the other moves a finger on the table.', ask: 'Give a long word that says Yes.', ans: 'Any a/b word that ends in abb, like bababb.', watch: 'Students forget the last letter.' } },

    { k: 'Concept', h: 'How to run any DFA', ic: '👆',
      steps: [
        'Put your finger on the start state.',
        'Read the next letter and follow its arrow.',
        'Repeat until no letters are left.',
        'On a double circle? Yes. Otherwise No.'
      ],
      tk: 'One quick look-up per letter: that is why a DFA is so fast.',
      ur: 'Ungli start par rakho, har letter par teer follow karo, aakhir mein dekho.',
      n: { say: 'This is exactly the loop inside a real scanner. 1000 letters = 1000 look-ups.', ask: 'Does a longer pattern make the DFA slower?', ans: 'No. Only a longer input does.', watch: 'Act it out with a finger on the board.' } },

    /* ---------- NFA ---------- */
    { k: 'Concept', h: 'NFA: sometimes two roads', ic: '🔀', lang: '(a|b)*abb',
      p: 'In an NFA, one letter may have two arrows.',
      dia: NFA(4.15),
      tk: 'NFA says Yes if ANY road ends in a double circle.',
      ur: 'NFA mein ek letter par do raste ho sakte hain. Koi ek bhi Yes tak pohanche to Yes.',
      n: { say: 'In state 0, reading a, we may stay in 0 or go to 1. Like a maze with two doors that have the same sign. Only 4 states, much easier to draw than the DFA.', ask: 'Same words as which machine?', ans: 'The DFA for words ending in abb.', watch: 'An NFA says No only if every road fails.' } },

    { k: 'Example', h: 'Which words does this NFA accept?', ic: '🔍', lang: '(a|b)*abb',
      p: 'Any a and b first, but the LAST three must be abb.',
      tbl: { h: ['Word', 'Last three letters', 'Answer'], r: [
        ['abb', 'abb', '✓ Yes'],
        ['babb', 'abb', '✓ Yes'],
        ['abababb', 'abb', '✓ Yes'],
        ['ab', 'too short', '✗ No'],
        ['abba', 'bba', '✗ No']
      ] },
      tk: '(a|b) = a or b.   * = zero or more times.   abb = must come at the end.',
      ur: 'Shuru mein jitne marzi a aur b, lekin aakhri teen letters abb hone chahiye.',
      n: { say: 'Read the pattern in three pieces: (a|b) means a or b, the star means repeat zero or more times, and abb must come last.', ask: 'Is aab accepted?', ans: 'No. Its last three letters are aab, not abb.', watch: 'Students accept words that merely contain abb, like abba.' } },

    { k: 'Concept', h: 'Meet the four states', ic: '🧭', lang: '(a|b)*abb',
      p: 'Loop on 0 = (a|b)*.   Road 0 → 1 → 2 → 3 = abb.',
      dia: { r: 0.45, start: '0',
        states: [['0', 2.6, 4.0], ['1', 5.3, 4.0], ['2', 8.0, 4.0], ['3', 10.7, 4.0, true]],
        notes: { '0': 'start: read any a, b', '1': 'maybe abb starts', '2': 'saw ab', '3': 'saw abb ✓' },
        edges: [['0', '0', 'a, b', 'up', 1], ['0', '1', 'a', 0, 2], ['1', '2', 'b', 0, 3], ['2', '3', 'b', 0, 3]] },
      tk: 'On a, state 0 can stay (loop) OR start abb (go to 1): two roads at once.',
      ur: 'a parh kar state 0 wahin reh sakti hai ya 1 par ja sakti hai: do raste ek saath.',
      n: { say: 'Click 1: the loop on 0 reads any a or b and stays. Click 2: on a, 0 may also guess that abb starts now. Click 3: b, b finish abb. 3 is the double circle.', ask: 'Why does state 0 need the loop?', ans: 'Because (a|b)* lets any a and b come before abb.', watch: 'Point out that 0 has TWO arrows for a: that is what makes it an NFA.' } },

    { k: 'Concept', h: 'ε: a free move', ic: '🛗', lang: 'a',
      p: 'Like an escalator: you move without taking a step.',
      dia: { r: 0.5, start: '0',
        states: [['0', 3.0, 4.0], ['1', 6.5, 4.0], ['2', 10.0, 4.0, true]],
        edges: [['0', '1', 'ε', 0, 1], ['1', '2', 'a', 0, 2]] },
      tk: 'An ε arrow reads no letter. Only an NFA may have ε arrows.',
      ur: 'ε teer muft ki sawari hai: koi letter parhe baghair aage chale jao.',
      n: { say: 'Word a: start in 0, ride free to 1, read a, reach 2: Yes. ε (epsilon) means empty: nothing is read.', ask: 'Does this machine say Yes to the empty word?', ans: 'No. Free ride reaches 1, but not 2.', watch: 'ε is not a space; it reads nothing.' } },

    { k: 'Animation', h: 'Watch the NFA run on  abb', labLink: true, ic: '🧺',
      run: { dia: NFA(4.3), input: 'abb', path: [['0'], ['0', '1'], ['0', '2'], ['0', '3']], ok: true, basket: true, text: '✓ Yes: 3 is in the basket' },
      caps: ['Start: only state 0 is active.  Basket = {0}.', 'Read a: 0 stays (loop) AND 0 goes to 1.  Two rings!', 'Read b: 0 stays (loop), 1 goes to 2.  Basket = {0, 2}.', 'Read b: 0 stays, 2 goes to 3.  3 is a double circle → Yes!'], capY: 4.98,
      tk: 'Each click, ALL orange rings move together. All the rings = the basket.',
      ur: 'Har click par saare rings ek saath chalte hain. Saare rings mil kar tokri banate hain.',
      n: { say: 'Same NFA as before, language (a|b)*abb, word abb. Start: one ring on 0. Read a: 0 can stay in 0 AND go to 1, so two rings. Read b: 0 stays, 1 goes to 2. Read b: 0 stays, 2 goes to 3. 3 is a double circle: Yes.', ask: 'Where would the rings be after the word ab?', ans: 'On 0 and 2. No double circle, so No.', watch: 'A ring with no arrow for the letter simply disappears.' } },

    { k: 'Example', h: 'The same run as a table', ic: '🧺', lang: '(a|b)*abb',
      p: 'Machine: the NFA for (a|b)*abb.   Word: abb',
      tbl: { h: ['Read', 'Basket (where we could be)', 'Why'], r: [
        ['(start)', '{ 0 }', 'we begin in 0'],
        ['a', '{ 0, 1 }', 'a: stay in 0 or go to 1'],
        ['b', '{ 0, 2 }', '0 stays, 1 goes to 2'],
        ['b', '{ 0, 3 }', '3 is a double circle → Yes']
      ] },
      tk: 'Do not guess: follow every road together in one basket.',
      ur: 'Andaaza lagane ke bajaye, sab raste ek saath chalo aur ek tokri mein rakho.',
      n: { say: 'The table writes down the rings from the last slide. The basket holds every state we could be in.', ask: 'Basket after ab?', ans: '{ 0, 2 }: no double circle, so No.', watch: 'Yes if the final basket has at least one double circle.' } },

    { k: 'Concept', h: 'Why keep a basket?', ic: '🧺',
      pts: [
        ['1️⃣', 'DFA: exactly ONE active state (one ring) at a time.'],
        ['🧺', 'NFA: MANY active states at once. Keep them all in a basket { … }.'],
        ['✅', 'At the end: the basket holds a double circle → Yes. Otherwise → No.']
      ],
      tk: 'Never follow just one road. Follow every road together, then check the last basket.',
      ur: 'Sirf ek raasta mat chalo. Saare raste ek saath chalo, aakhri tokri check karo.',
      n: { say: 'Orange rings on the diagram and { } brackets in the table show the same thing: the active states.', ask: 'How many rings can a DFA have at once?', ans: 'Exactly one.', watch: 'The basket can also become empty: then the answer is No.' } },

    { k: 'Quiz', h: 'Test yourself: the basket', ic: '❓',
      quiz: [
        ['What is the starting state?', '0'],
        ['Basket after reading the first a?', '{ 0, 1 }'],
        ['Basket after reading the first b?', '{ 0, 2 }'],
        ['Why is abb accepted?', 'The last basket holds 3 (a double circle)']
      ],
      tk: 'Rings on the drawing = { } in the table = the basket.',
      ur: 'Drawing ke rings aur table ke { } ek hi cheez hain: tokri.',
      n: { say: 'Ask the question, wait for answers, then click to show the answer.', ask: 'See the slide.', ans: 'Answers appear on the next click.', watch: 'Give students time before each click.' } },

    { k: 'Comparison', h: 'NFA or DFA?', ic: '⚖️',
      tbl: { h: ['Question', 'NFA', 'DFA'], r: [
        ['Roads per letter', 'zero, one or many', 'exactly one'],
        ['ε arrows', '✓ allowed', '✗ not allowed'],
        ['Easy to draw', '✓ yes', 'harder'],
        ['Fast to run', 'slower', '✓ very fast']
      ] },
      tk: 'Draw an NFA (easy), then turn it into a DFA (fast). Same words accepted.',
      ur: 'NFA banana aasan, DFA chalana tez. Dono bilkul same words accept karti hain.',
      n: { say: 'Lex does both: makes an NFA from your pattern, then turns it into a DFA.', ask: 'Can an NFA accept words no DFA can?', ans: 'No. Every NFA has a DFA twin.', watch: 'NFAs are easier, not stronger.' } },

    /* ---------- Pattern to NFA ---------- */
    { k: 'Idea', h: 'Pattern → machine: why?', ic: '🔧',
      pts: [
        ['✍️', 'A pattern like (a|b)*abb is easy for people to write.'],
        ['🤖', 'A machine is easy for the computer to run.'],
        ['🧱', 'So Lex turns the pattern into a machine, using four building blocks.']
      ],
      tk: 'Learn the four blocks and you can turn ANY pattern into a machine.',
      ur: 'Pattern insaan ke liye aasan, machine computer ke liye. Lex ek se doosra banata hai.',
      n: { say: 'The method is called Thompson\'s construction. Four blocks: one letter, join, choose, repeat.', ask: 'Who writes the pattern, who runs the machine?', ans: 'We write the pattern; the computer runs the machine.', watch: 'Keep the four everyday pictures in mind: tile, train, fork, roundabout.' } },

    { k: 'Block 1', h: 'One letter:  a', ic: '🔲', lang: 'a  = { a }',
      p: 'The smallest machine: read a and you are done.',
      dia: { r: 0.5, start: 's', states: [['s', 4.0, 4.1], ['f', 8.8, 4.1, true]], edges: [['s', 'f', 'a', 0, 1]] },
      tk: 'Every letter of a pattern becomes this tiny two-state machine.',
      ur: 'Ek letter = do gole aur un ke beech ek teer.',
      n: { say: 's = start, f = finish. Every block has exactly one start and one finish.', ask: 'Draw the block for b.', ans: 's —b→ ((f)).', watch: 'Small but important: every bigger block is made of these.' } },

    { k: 'Block 2', h: 'Join:  ab  (one after the other)', ic: '🚃', lang: 'ab  = { ab }',
      p: 'Like train coaches: join the end of a to the start of b.',
      dia: { r: 0.5, start: '1', states: [['1', 2.8, 4.1], ['2', 6.6, 4.1], ['3', 10.4, 4.1, true]], edges: [['1', '2', 'a', 0, 1], ['2', '3', 'b', 0, 2]] },
      tk: 'Join = first the a-machine, then the b-machine, in one line.',
      ur: 'Pehle a, phir b: dono machines ko line mein jor do.',
      n: { say: 'The finish of the a-block becomes the start of the b-block.', ask: 'How would abb look?', ans: 'Four states in a line: a, b, b.', watch: 'Order matters: ab is not ba.' } },

    { k: 'Block 3', h: 'Choose:  a | b  (one or the other)', ic: '🍴', lang: 'a|b  = { a, b }',
      p: 'Like a fork in the road: go up for a, or down for b.',
      dia: { r: 0.4, start: '1',
        states: [['1', 2.5, 4.0], ['2', 4.8, 3.1], ['3', 7.4, 3.1], ['4', 4.8, 4.95], ['5', 7.4, 4.95], ['6', 9.7, 4.0, true]],
        edges: [['1', '2', 'ε', 0, 1], ['2', '3', 'a', 0, 1], ['3', '6', 'ε', 0, 1],
                ['1', '4', 'ε', 0, 2], ['4', '5', 'b', 0, 2], ['5', '6', 'ε', 0, 2]] },
      tk: 'Free ε arrows split the road, and join it again at the end.',
      ur: 'Raasta do hisson mein: upar a, neeche b. Aakhir mein dono phir mil jaate hain.',
      n: { say: 'Click 1: the upper road for a. Click 2: the lower road for b. ε arrows are free, so we can take either road.', ask: 'Which road does the word b take?', ans: 'The lower one: 1, 4, 5, 6.', watch: 'This is why an NFA is needed: there is a choice at state 1.' } },

    { k: 'Block 4', h: 'Repeat:  a*  (zero or more times)', ic: '🔁', lang: 'a* = { ε, a, aa, … }',
      p: 'A roundabout: go round again, or skip it.',
      dia: { r: 0.45, start: '1',
        states: [['1', 2.3, 4.0], ['2', 4.8, 4.0], ['3', 7.4, 4.0], ['4', 9.9, 4.0, true]],
        edges: [['2', '3', 'a', 0, 0], ['1', '2', 'ε', 0, 0], ['3', '4', 'ε', 0, 0],
                ['3', '2', 'ε again', 0.8, 1], ['1', '4', 'ε skip', -0.85, 2]] },
      tk: 'Upper ε = do a again.  Lower ε = skip a completely (zero times).',
      ur: 'Upar wala teer: dobara a. Neeche wala teer: a ko bilkul chhor do.',
      n: { say: 'Click 1: the "again" arrow makes a loop. Click 2: the "skip" arrow lets the empty word through.', ask: 'Which words does a* accept?', ans: 'Empty, a, aa, aaa, …', watch: 'Students forget the skip arrow, so the empty word fails.' } },

    { k: 'Example', h: 'Put the blocks together', labLink: true, ic: '🏗️', lang: '(a|b)*abb',
      dia: TH(4.2, 1.5, -1.0, true),
      caps: ['Watch the machine grow: one block per click.', 'Click 1 – letters:  2 →a→ 3  and  4 →b→ 5', 'Click 2 – choose (a|b): ε arrows out of 1 and into 6', 'Click 3 – repeat *:  6 → 1 again,  0 → 7 skip,  6 → 7 leave', 'Click 4 – end abb:  7 →a→ 8 →b→ 9 →b→ 10 (Yes)'], capY: 1.74, capW: 7.5,
      tk: 'Click by click: letters → choose a|b → repeat it → join a, b, b. One NFA, 11 states.',
      ur: 'Chhote blocks jor kar poori machine ban gayi. Har click ek block.',
      n: { say: 'Click 1: letter blocks a and b. Click 2: choose (a|b). Click 3: repeat (*). Click 4: join a, b, b at the end. State 10 is the only Yes state.', ask: 'Which arrow means "do (a|b) again"?', ans: 'The upper ε arrow from 6 back to 1.', watch: 'It looks big, but it is just the four blocks.' } },

    { k: 'Concept', h: 'The big NFA in four parts', ic: '🧩', lang: '(a|b)*abb',
      p: 'Same 11-state NFA. Read it part by part.',
      tbl: { h: ['Part', 'States', 'What it does'], r: [
        ['Start', '0 → 1,  0 → 7', 'ε: enter the loop, or skip it'],
        ['Choose a | b', '1→2→3→6 or 1→4→5→6', 'upper road reads a, lower reads b'],
        ['Repeat  *', '6 → 1,  6 → 7', 'go round again, or leave the loop'],
        ['End  abb', '7 → 8 → 9 → 10', 'read a, b, b.  10 = Yes state']
      ] },
      tk: 'ε arrows give the choices and the repeating. Only 10 is a Yes state.',
      ur: 'ε teer choice aur dobara chalne ka raasta dete hain. Sirf 10 Yes state hai.',
      n: { say: 'Point at each part on the drawing from the last slide while reading the row.', ask: 'Which arrow lets the machine read another a or b?', ans: '6 → 1 (ε).', watch: 'The skip arrow 0 → 7 is for words that are exactly abb.' } },

    { k: 'Animation', h: 'Follow  baabb  through the big NFA', ic: '🚶',
      walk: { dia: TH(4.35, 1.5, -0.85, false), input: 'baabb', steps: [
        ['0', 0, 'Start in state 0.'],
        ['1', 0, 'ε: free move 0 → 1 (enter the loop).'],
        ['4', 0, 'ε: take the lower road, for b.'],
        ['5', 1, 'Read b: 4 → 5.'],
        ['6', 1, 'ε: 5 → 6.'],
        ['1', 1, 'ε: 6 → 1, go round again.'],
        ['2', 1, 'ε: take the upper road, for a.'],
        ['3', 2, 'Read a: 2 → 3.'],
        ['6', 2, 'ε: 3 → 6.'],
        ['7', 2, 'ε: 6 → 7, leave the loop.'],
        ['8', 3, 'Read a: 7 → 8.'],
        ['9', 4, 'Read b: 8 → 9.'],
        ['10', 5, 'Read b: 9 → 10. Finished in 10 → Yes!']
      ] },
      tk: 'b, a go round the loop. Then a, b, b go to 10. baabb ends in abb → accepted.',
      ur: 'b aur a loop mein ghoomte hain, phir a, b, b se 10 tak. Is liye Yes.',
      n: { say: 'One click per move. ε moves do not use up a letter; watch the orange letters: only real reads light them up.', ask: 'Which letters were read inside the loop?', ans: 'b and a.', watch: 'This shows the lucky road only. The computer finds it by keeping a basket.' } },

    { k: 'Quiz', h: 'Test yourself: the big NFA', ic: '❓',
      quiz: [
        ['What does ε mean?', 'Move without reading a letter'],
        ['What does (a|b)* mean?', 'Zero or more a\'s or b\'s'],
        ['Which state is the Yes state?', 'State 10'],
        ['Accepted: aba, babb or baa?', 'babb (it ends in abb)']
      ],
      tk: 'Any a and b first, then abb at the end.',
      ur: 'Pehle koi bhi a aur b, aakhir mein abb.',
      n: { say: 'Ask the question, wait for answers, then click to show the answer.', ask: 'See the slide.', ans: 'Answers appear on the next click.', watch: 'Give students time before each click.' } },

    /* ---------- NFA to DFA ---------- */
    { k: 'Idea', h: 'Why change an NFA into a DFA?', ic: '🚌',
      pts: [
        ['🤯', 'An NFA can stand in many states at once. A computer must track them all.'],
        ['🚌', 'Trick: put all the active states in ONE basket, like friends riding one bus.'],
        ['🎯', 'Each basket becomes ONE state of a DFA. A DFA is always in exactly one place.']
      ],
      tk: 'NFA → DFA trick: one basket of NFA states = one DFA state.',
      ur: 'NFA ki saari active states ek tokri mein daalo. Har tokri DFA ki ek state ban jaati hai.',
      n: { say: 'We already kept a basket when we ran the NFA on abb. Now we make every basket in advance, for every letter. This method is called subset construction.', ask: 'How many places can a DFA be in at one time?', ans: 'Exactly one.', watch: 'Basket = set of NFA states. Write it with { }.' } },

    { k: 'Example', h: 'Our easy example', ic: '🔤', lang: '(a|b)*ab',
      p: 'Words that end in ab, like ab, aab, bab, abab.',
      dia: { r: 0.5, start: '0', notes: { '0': 'anything so far', '1': 'just saw a', '2': 'saw ab ✓' },
        states: [['0', 3.2, 3.95], ['1', 6.6, 3.95], ['2', 10.0, 3.95, true]],
        edges: [['0', '0', 'a, b', 'up', 0], ['0', '1', 'a', 0, 1], ['1', '2', 'b', 0, 2]] },
      tk: 'Reading a, state 0 has TWO roads: stay in 0, or go to 1. That is the guessing.',
      ur: 'State 0 par a ke do raaste hain: 0 mein raho ya 1 par jao. Yahi NFA ka guess hai.',
      n: { say: 'Only 3 states. 0 loops on any letter. When we see a we may jump to 1, and then b takes us to 2, the Yes state.', ask: 'Is abb accepted?', ans: 'No. It ends in bb, not ab.', watch: 'Keep this drawing on the board for the next slides.' } },

    { k: 'Animation', h: 'Build the baskets, one click at a time', ic: '🧺', lang: '(a|b)*ab',
      walk: { input: '', capY: 1.74, capX: 0.7, capW: 7.5,
        dia: { r: 0.45, start: '0', states: [['0', 1.75, 4.0], ['1', 3.9, 4.0], ['2', 6.05, 4.0, true]],
          edges: [['0', '0', 'a, b', 'up'], ['0', '1', 'a', 0], ['1', '2', 'b', 0]] },
        grid: { x: 7.05, y: 2.55, cols: [1.25, 1.65, 1.3, 1.38], head: ['DFA state', 'basket', 'on a', 'on b'], rows: [
          [['A  (start)', 0], ['{0}', 0], ['B', 1], ['A', 2]],
          [['B', 1], ['{0,1}', 1], ['B', 3], ['C', 4]],
          [['C  ◎', 4], ['{0,2}', 4], ['B', 5], ['A', 6]] ],
          note: 'A, B, C = short names we give to each new basket. Each name becomes one circle (state) of the new DFA.' },
        steps: [
          [['0'], 0, 'Start basket A = {0}.'],
          [['0', '1'], 0, 'A reads a: 0→0 and 0→1. {0,1} is NEW → B.'],
          [['0'], 0, 'A reads b: 0→0 only. {0} is A again.'],
          [['0', '1'], 0, 'B reads a: 0→0, 0→1 → {0,1} = B again.'],
          [['0', '2'], 0, 'B reads b: 0→0, 1→2. {0,2} is NEW → C. It holds 2 → Yes!'],
          [['0', '1'], 0, 'C reads a: 0→0, 0→1 → {0,1} = B.'],
          [['0'], 0, 'C reads b: 0→0 → {0} = A. Nothing new → done!']
        ] },
      tk: 'Recipe: basket + letter → collect where EVERY state goes. New basket → new name.',
      ur: 'Tokri lo, letter parho, har state kahan jaati hai sab jama karo. Nayi tokri = naya naam.',
      n: { say: 'Orange rings = the basket we get. Fill the table with the class: one cell per click. Stop when every basket has an answer for a and for b.', ask: 'Why is C a Yes state?', ans: 'Its basket {0,2} holds 2, the NFA Yes state.', watch: 'Students forget that 0 also stays in 0 (the loop).' } },

    { k: 'Explain', h: 'The basket table, column by column', ic: '🔎',
      tbl: { w: [0.17, 0.5, 0.33], h: ['Part', 'What it means', 'Example from our table'], r: [
        ['DFA state', 'A new name for a basket = one DFA circle', 'A, B, C'],
        ['basket', 'NFA states that are active together', 'B = {0,1}: in 0 AND 1'],
        ['on a', 'Where the WHOLE basket goes on a', 'B on a → {0,1} = B'],
        ['on b', 'Where the WHOLE basket goes on b', 'B on b → {0,2} = C'],
        ['(start)', 'The first basket: where the NFA begins', 'A = {0}'],
        ['◎', 'Holds NFA Yes state 2 → DFA Yes state', 'C = {0,2} has 2']
      ] },
      tk: 'Read a cell like this: row B, column "on b" = C  →  from B, reading b takes you to C.',
      ur: 'Row B aur column "on b" mein C hai: matlab B se b parho to C par pohanch jao.',
      n: { say: 'Go through the table one part at a time. The letters A, B, C are only names, like naming rooms in a house. What matters is the basket inside.', ask: 'What is inside basket B?', ans: 'NFA states 0 and 1.', watch: 'Students think A, B, C are NFA states. They are new DFA states.' } },

    { k: 'Explain', h: 'The basket table, row by row', ic: '📖', lang: '(a|b)*ab',
      p: 'Each basket means: how close are we to “ab”?',
      tbl: { w: [0.19, 0.15, 0.42, 0.12, 0.12], h: ['DFA state', 'basket', 'In plain words', 'on a', 'on b'], r: [
        ['A  (start)', '{0}', 'nothing useful seen yet', 'B', 'A'],
        ['B', '{0,1}', 'last letter was a (half of ab)', 'B', 'C'],
        ['C  ◎', '{0,2}', 'last two letters were ab → Yes!', 'B', 'A']
      ] },
      tk: 'A → B → C means “nothing” → “saw a” → “saw ab”. A b from A or C starts over at A.',
      ur: 'A = abhi kuch nahi, B = a dekha, C = ab dekha (Yes). Har row yahi batati hai.',
      n: { say: 'Row A: only 0 is active, so we have seen nothing useful. Reading a gives {0,1}: the a might be the start of ab, so B. Reading b keeps us in {0}: A. Row B: a again → still B; b → {0,2}: we finished ab, so C. Row C: a → B (a new start), b → A (bb ruins it).', ask: 'Why does C read a go to B and not A?', ans: 'That a could be the start of a new ab.', watch: 'Link each row to the circle on the next slide.' } },

    { k: 'Animation', h: 'Now draw the DFA', ic: '✏️', lang: '(a|b)*ab', labLink: true,
      dia: { r: 0.5, start: 'A', notes: { 'A': '{0}', 'B': '{0,1}', 'C': '{0,2}' },
        states: [['A', 3.0, 4.15], ['B', 6.6, 4.15], ['C', 10.2, 4.15, true]],
        edges: [['A', 'B', 'a', 0, 0], ['B', 'C', 'b', 0, 0], ['A', 'A', 'b', 'up', 1], ['B', 'B', 'a', 'up', 1],
                ['C', 'B', 'a', 0.6, 2], ['C', 'A', 'b', -1.0, 2]] },
      caps: ['One circle per basket: A, B, C. Main road: A –a→ B –b→ C.', 'Click 1 – loops: A reads b → A.  B reads a → B.', 'Click 2 – from C: a → B,  b → A.'], capY: 1.74, capW: 7.5,
      tk: 'Every state has exactly one arrow for a and one for b → no guessing!',
      ur: 'Har state se a aur b ka sirf ek ek teer: ab koi guess nahi.',
      n: { say: 'Copy the table into a drawing: each row is a circle, each cell is an arrow. C is a double circle because its basket holds 2.', ask: 'How many arrows leave each state?', ans: 'Two: one for a, one for b.', watch: 'Point from table cell to arrow as you draw.' } },

    { k: 'Animation', h: 'Check it: run  abab', ic: '✅',
      run: { dia: { r: 0.45, start: 'A', states: [['A', 3.0, 4.25], ['B', 6.6, 4.25], ['C', 10.2, 4.25, true]],
        edges: [['A', 'B', 'a', 0], ['B', 'C', 'b', 0], ['A', 'A', 'b', 'up'], ['B', 'B', 'a', 'up'], ['C', 'B', 'a', 0.6], ['C', 'A', 'b', -0.65]] },
        input: 'abab', path: ['A', 'B', 'C', 'B', 'C'], ok: true },
      tk: 'abab: A → B → C → B → C. Stopped in a double circle → Yes. One ring only!',
      ur: 'DFA mein hamesha sirf ek ring: A, B, C, B, C. Aakhir mein C, is liye Yes.',
      n: { say: 'Same answer as the NFA, but now only ONE ring moves. That is why computers like DFAs.', ask: 'Run aba. Yes or No?', ans: 'A → B → C → B. No.', watch: 'Ask where the ring goes before each click.' } },

    { k: 'Quiz', h: 'Your turn: words that end in ab', ic: '🙋',
      quiz: [
        ['Run  bab  on the DFA. Where do you stop?', 'A → A → B → C. Yes!'],
        ['Run  abb. Yes or No?', 'A → B → C → A. No.'],
        ['Basket {0,1} reads b. Which basket do you get?', '{0,2} = C'],
        ['Why is C a Yes state?', 'It holds 2, the NFA Yes state.']
      ],
      tk: 'DFA run: one arrow per letter. Baskets: collect where every state goes.',
      ur: 'Pehle khud socho, phir click karke jawab dekho.',
      n: { say: 'Give 20 seconds for each question, then click for the answer.', ask: 'Who got all four?', ans: '—', watch: 'For Q3, both 0 and 1 must move: 0→0 and 1→2.' } },

    { k: 'Example', h: 'With a free move (ε)', ic: '🆓', lang: 'b | ab',
      p: 'The a is optional: the words are b and ab.',
      dia: { r: 0.4, start: '0', notes: { '0': 'start', '1': 'free from 0' }, states: [['0', 3.6, 2.95], ['1', 6.6, 2.95], ['2', 9.6, 2.95, true]],
        edges: [['0', '1', 'a', 0.45, 0], ['0', '1', 'ε', -0.45, 0], ['1', '2', 'b', 0, 0]] },
      tbl: { h: ['DFA state', 'basket', 'on a', 'on b'], r: [
        ['A  (start)', '{0,1}', 'B', 'C'],
        ['B', '{1}', '—', 'C'],
        ['C  ◎', '{2}', '—', '—']
      ] }, tblY: 3.85,
      tk: 'With ε: also add the states you reach for free, at the start and after each step. — = stuck.',
      ur: 'ε ho to har qadam ke baad muft teeron se pohanchne wali states bhi tokri mein daalo.',
      n: { say: 'Start in 0, but the ε arrow lets us slide to 1 for free, so the start basket is {0,1}. Reading b from {0,1}: 1→2, so {2}. — means the basket is empty: the dead state.', ask: 'Is b accepted?', ans: 'Yes: A reads b → C, a Yes state.', watch: 'The free slide is called ε-closure in books.' } },

    { k: 'Example', h: 'Same recipe, bigger NFA', ic: '🧮', lang: '(a|b)*abb',
      p: 'Thompson’s 11-state NFA gives 5 baskets.',
      tbl: { h: ['DFA state', 'basket (NFA states)', 'on a', 'on b'], r: [
        ['A  (start)', '{0,1,2,4,7}', 'B', 'C'],
        ['B', '{1,2,3,4,6,7,8}', 'B', 'D'],
        ['C', '{1,2,4,5,6,7}', 'B', 'C'],
        ['D', '{1,2,4,5,6,7,9}', 'B', 'E'],
        ['E  ◎', '{1,2,4,5,6,7,10}', 'B', 'C']
      ] },
      tk: 'Bigger machine, same recipe: step with the letter, then free slide (ε). E holds 10 → Yes.',
      ur: 'Bari machine, wohi tareeqa. E mein 10 hai, is liye E Yes state hai.',
      n: { say: 'Do not compute all rows in class. Show A: start in 0, free slide gives {0,1,2,4,7}. The rest is the same recipe.', ask: 'Which rows look the same in the a and b columns?', ans: 'A and C: both go to B on a and to C on b.', watch: 'Use the 3D Lab (Thompson NFA) to show the free slides.' } },

    { k: 'Animation', h: 'Make it smaller: merge twins', ic: '🗜️', lang: '(a|b)*abb', labLink: true,
      dia: DFAN(4.05, ['A+C', 'B', 'D', 'E'], [0, 1, 2], 0.5, 16),
      caps: ['A and C act the same (a→B, b→C, not Yes) → merge into A+C.', 'Click 1 – loops: A+C reads b → A+C.  B reads a → B.', 'Click 2 – back arrows: every a → B.  E reads b → A+C.'], capY: 1.74, capW: 7.5,
      tk: '5 states became 4: the same DFA for abb we drew at the start!',
      ur: 'Jo states bilkul ek jaisa kaam karein unhein mila do: 5 se 4 states.',
      n: { say: 'Two states are twins when they have the same arrows and are both Yes or both not Yes. Merge them. This is called minimising.', ask: 'Can we merge B and D?', ans: 'No. On b, B goes to D but D goes to E (Yes).', watch: 'Never merge a Yes state with a non-Yes state.' } },

    { k: 'Try it', h: 'Try it yourself: 3D Automata Lab', ic: '🧊',
      lab: { tries: [
        ['Try 1 · DFA', 'DFA: words that end in abb', 'abab', 'Watch it go back to state 1 on a. Ends in No.'],
        ['Try 2 · NFA', 'NFA: words that end in abb', 'babb', 'Watch two rings light up at once: the basket.'],
        ['Try 3 · Big NFA', 'Thompson NFA (11 states)', 'abb', 'Watch the grey ε arrows: free slides, no letter.']
      ] },
      tk: 'Click the button in slide show, or open the link on your phone or laptop.',
      ur: 'Ghar par khud word likh kar dekho machine kaise chalti hai.',
      n: { say: 'Open the lab in class and run Try 1 to Try 3 live. Ask students to predict the rings before each click.', ask: 'Before Try 2: which states will be lit after reading b, a?', ans: 'After b: {0}. After a: {0,1}.', watch: 'The lab needs internet (it loads three.js).' } },

    { k: 'Summary', h: 'The whole journey', ic: '🗺️',
      flow: [['Pattern', '(a|b)*abb'], ['NFA', 'four blocks'], ['DFA', 'baskets'], ['Small DFA', 'merge']],
      tk: 'Pattern → NFA → DFA → small DFA. Lex does all of this for us.',
      ur: 'Pattern se NFA, NFA se DFA, phir chhota DFA. Lex yeh sab khud karta hai.',
      n: { say: 'Point at each box and name the step aloud.', ask: 'Which step removes the guessing?', ans: 'NFA → DFA (the baskets).', watch: 'Keep this slide up while students copy it.' } }
  ]
};
