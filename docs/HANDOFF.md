# Compiler Construction: web portal and mobile app handoff

This file records everything needed to continue the Compiler Construction course website and Android app in a new chat.
Last updated: 2026-11-22.

**This file lives in the GitHub repo** (`docs/HANDOFF.md`) and is the main copy. Start with `START-HERE.md` in the repo root. Paths below like `D:\Fall 2026\Compiler` refer to the instructor's laptop; the repo itself is `site\` there.

**How to use it in a new chat:** attach or @-mention this file (`docs/HANDOFF.md` in the repo) and write, for example:
"Read HANDOFF.md first, then <your request>".

---

## 1. Where everything is

| What | Location |
|---|---|
| Main folder | `D:\Fall 2026\Compiler` |
| Website source (git repo) | `D:\Fall 2026\Compiler\site` |
| GitHub repo | https://github.com/tahir8203/Compiler-Construction (public, branch `main`) |
| Live website (Vercel) | https://compiler-construction-phi.vercel.app/ |
| Vercel project / team | `prj_O3AcHfiP9f4CxiMk4lfF7bzcJf2b` / `team_ecFlVoTYGOiRvqFH4V7yLhif`. Every push to `main` deploys automatically. |
| Android APK (latest build) | `D:\Fall 2026\Compiler\CompilerConstruction.apk` |
| APK download (public) | https://github.com/tahir8203/Compiler-Construction/releases/latest/download/CompilerConstruction.apk |
| Release page | https://github.com/tahir8203/Compiler-Construction/releases/tag/app-v2.0.1 |
| App signing key (keep safe; never put it in git) | `D:\Fall 2026\Compiler\android-signing\cc-course-release.p12`, with its password in `KEYSTORE-PASSWORD.txt` in the same folder |
| Course outline (scanned PDF) | `D:\Fall 2026\Compiler\CC Course Outline.pdf` |
| Original Lectures 1–3 pages | `Compiler_Construction_Lectures_1_2_3*.html` in the main folder. The live copy is `site/lectures-1-3.html`. |
| Course-building prompt | `site/docs/MASTER-PROMPT.md` |
| Handover docs | `site/START-HERE.md`, `site/docs/HANDOFF.md` (this file), `site/docs/handover/` |
| Old chat transcript (private, not in git) | `D:\Fall 2026\Compiler\_HANDOVER\chat-transcript-compiler-course.zip` |
| Progress checklist | `site/docs/PROGRESS.md` |
| Portfolio (Next.js) | https://github.com/tahir8203/Portfolio. Course card in `lib/data.ts` (`teaching` array), screenshot `public/shots/cc.jpg` (1440×900), blurb in `app/page.tsx` `DESCRIPTIONS`. PR #9 merged. |

Sister courses built the same way:
- Applications of ICT: `D:\Fall 2026\ICT\ict`, repo `tahir8203/Applications-of-ICT`. The engine was copied from this course.
- Mobile Application Development: repo `tahir8203/Mobile-Application-Development`.

## 2. Instructor details (use exactly these)

**Muhammad Tahir Mehmood**, with these titles:
- MPhil Computer Science
- Lecturer, University of Central Punjab, Okara
- Headmaster, GES 53/2-L Okara
- Assistant Director (P&D), DEA Okara
- 10+ years teaching Computer Science

The photo is `site/assets/instructor.jpg` (taken from the Lectures 1–3 page). The details appear on the instructor card (Home page) and in the footer.

Git commit identity: `Muhammad Tahir Mehmood <33110016+tahir8203@users.noreply.github.com>`. It is set locally in the repo.

## 3. Course facts (from the official outline)

- **Programme:** BS Computer Science
- **Load:** 3 credit hours, 17 weeks. Mid Term in Week 9, Final Term in Week 17.
- **Books:**
  - Louden, *Compiler Construction – Principles and Practice*
  - Cooper & Torczon, *Engineering a Compiler*
  - Reference: the Dragon Book (Aho, Lam, Sethi, Ullman)
- **Sessions:** 30 teaching sessions (2 per week), plus a Midterm unit (id 90, week 9) and a Final unit (id 99, week 17).
- **Topics:**
  - Compiler phases and tools
  - Lexical analysis: regular expressions, NFA/DFA, Thompson's construction, subset construction, transition diagrams, lexer generators, input buffering
  - Symbol tables and scopes
  - Context-free grammars: derivations, ambiguity, left recursion and left factoring
  - Parsing: recursive descent, FIRST/FOLLOW, LL(1) table and parse, error recovery
  - Syntax-directed definitions (SDD) and translation schemes (SDT): annotated parse trees, dependency graphs
  - Type checking
  - Intermediate code: three-address code (TAC), quadruples and triples, control flow, short-circuit code, backpatching, switch
- **Assessments by session:**

  | Session | Assessment |
  |---|---|
  | 4 | Assignment-1 |
  | 6 | Quiz-1 |
  | 10 | Quiz-2 |
  | 14 | Assignment-2 |
  | 20 | Quiz-3 |
  | 22 | Assignment-3 |
  | 26 | Quiz-4 |
  | 30 | Assignment-4 |
  | 90 | Mid-Term mock |
  | 99 | Final mock |

- No official marks or weightage are invented anywhere.
- The outline's Week 4 line "Ampere's Law" is a copy-paste slip. It is flagged on the Outline page and not taught.

## 4. Website: how it is built

The site is static, with no build step. Open `index.html` directly or serve the folder.

```
site/
  index.html                 shell + window.COURSE (intro, objectives, outcomes, books, refs, policies); scripts use ?v=N
  lectures-1-3.html          original Lectures 1–3 page (Bootstrap/Chart.js/highlight.js from CDNs)
  assets/app.js              hash router, study view, presentation engine, Watch mode, assessments, flashcards, glossary, revision, progress
  assets/styles.css          design system, presentation + animation styles, responsive rules
  assets/demos.js            window.ICTDemos {mount, list}: 72 animations (builders: flow, trace, tokens, tree, graph/automaton+tape, codewalk, tape/buffer)
  assets/tools.js            window.CCTools: tokenizer, FIRST/FOLLOW + LL(1) builder + parse trace, expression → AST/postfix/TAC/quadruples
  assets/sessions/part1-4.js course content as data (pushes into window.COURSE.sessions)
  assets/instructor.jpg      instructor photo
  android/                   Android app (see section 5)
  .github/workflows/android.yml  cloud APK build (runs only on tags app-v*; currently blocked by GitHub billing)
  .vercelignore              keeps android/ and .github/ off the website
  docs/MASTER-PROMPT.md, docs/PROGRESS.md, README.md
```

**Session data fields:**
- id, week, unit, ic, lo, book, title, sub, intro
- obj, `bloom{head, heart, hand}`
- `slides[{k, h, p, ic, pts, cmp, code, demo, ex, psy, tk, n}]`
- `lab{t, steps, out}`, disc, mistakes, rev, hw, quiz, terms
- assess, plus `assessment{kind, title, covers, instructions, scenario, tasks, submission, reflection, example, mcq, tf, short, app, note}`

**Routes:**

| Page | Route |
|---|---|
| Home | `#/` |
| Sessions list | `#/sessions` |
| One session | `#/s/<id>` |
| Present (slide `<n>`) | `#/p/<id>/<n>` |
| Watch | `#/w/<id>` |
| Other pages | `#/tools`, `#/assess`, `#/revision`, `#/flash`, `#/glossary`, `#/outline`, `#/bookmarks` |

localStorage keys are `cc-course-v1` (progress) and `cc-theme`.

**Presentation keys:**

| Key | Action |
|---|---|
| → / Space | Next slide |
| ← | Previous slide |
| W | Watch mode |
| F | Fullscreen |
| N | Notes |
| O | Overview |
| S / P / R | Step, play, reset the animation |
| L | Light/dark theme |
| Esc | Exit |

Swiping changes slides on touch screens.

**Rules when editing:**
1. Edit content in `assets/sessions/*.js`.
2. After any asset change, bump `?v=N` on every script and stylesheet in `index.html`. It is now **v=24**. Bump `VERSION` in `sw.js` to the same number.
3. Commit and push to `main`. Vercel deploys within about a minute.
4. Keep Bloom's Taxonomy Head/Heart/Hand outcomes on every session.

**Slide fit fix (done 2026-11-12):** tall slides used to be cut off at the top and bottom. They now shrink to fit (`fitSlide()` in app.js, minimum zoom 0.6), or scroll. Animation SVGs auto-expand their viewBox. All 870 slides were checked at 1280×720.

## 4b. Portal 2.0 (added 2026-11-12, built with Fable 5.2)

The site is now a student portal with an app feel. New files: `assets/portal.js`, `assets/portal.css`, `assets/portal-data.js`, `manifest.webmanifest`, `sw.js`, `assets/icons/`.

- `portal.js` loads before `app.js` and registers `window.CCPortal` (routes `''` home, `practice`, `pipeline`, `sheets`, `me`, plus hooks `afterRoute`, `onDone`, `onQuiz`, `onAssess`, `onPres`, `reset`). `app.js` exposes its internals as `window.CCApp`.
- **Home** is a dashboard: greeting, progress ring, XP level, streak, quick tiles, up-next sessions, question of the day, coming assessments, roadmap.
- **Shell:** bottom tab bar under 900px (Home, Learn, Practice, Tools, Me), back button and page title in the top bar, search overlay (Ctrl+K), toasts, confetti.
- **Practice** `#/practice[/quick|mid|final|ff|tok|tac]`, **Pipeline visualizer** `#/pipeline`, **Resources** `#/sheets[/viva|today|toolbox]`, **Profile** `#/me`.
- Portal state (name, roll no, semester start, XP, streak days, notes, best scores) is in localStorage `cc-portal-v1`. Course progress stays in `cc-course-v1`.
- The service worker only registers on the https website, not inside the Android app.
- **Android 2.0.0 bridge** (`window.AndroidApp`): `print`, `haptic(ms)`, `setTheme(light)`, `keepAwake(on)`, `orient('landscape'|'auto')`, `share(text)`. Splash screen is `res/drawable/splash.xml`. The back button closes an open sheet or search first.
- Bug fixed: the back button did not close a presentation in 1.0.0 (key handler crashed on a synthetic Escape). Fixed in `app.js`.

## 4c. Lecture upgrade (2026-11-22)

All 32 units were rewritten for beginners. Full details, the list of corrections and open questions: `docs/LECTURE-UPGRADE.md`. House style for any new or changed lecture: `docs/LECTURE-STYLE.md`.
- **Slide cap lifted (Nov 2026, v19):** decks are now 23–43 slides. Every lecture uses the “explain it simply” fields (`parts`, `what`, `eg`, `res`, `tbl`; see `docs/LECTURE-STYLE.md`). Originally max 25 slides per deck. `deck()` in `assets/app.js` builds: title · why-this-matters (`introH`, `intro`, `introAn`, `introN`) · objectives · content slides · try it yourself (`lab`) · lab animation · recap (`rev` + `mistakes`) · check (`check`, 3 questions) · glossary (automatic) · assessment summary · end (+`hw`). Optional slides are dropped if a deck would exceed 25.
- **Slide fields added:** `an` (real-life analogy), `n` as `{say, ask, ans, watch}`, `input` for the live demo. `lab.n` holds lab notes.
- **`assets/terms.js`:** `CC_TERMS` rows `[term, aliases|…, meaning, why, analogy]` plus the engine that underlines the first use of each term on a slide and opens a card on hover and tap. Add a row here for every new technical term.
- **`assets/live.js`:** the live compiler pipeline animation `livepipe` (`demo:'livepipe', full:true, input:'y = a + b * 2;'`).
- On phones (< 700 px wide) slides no longer shrink; they scroll vertically.

## 5. Android app

- **What it is:** a native Android app (Java, package `com.tahir.compilerconstruction`) that bundles the whole website inside the APK and works offline.
- **How it serves the site:** a WebView with `WebViewAssetLoader` serves the bundled site from `https://appassets.androidplatform.net/assets/site/index.html`, so progress is kept in localStorage.
- **Phone behaviour:**
  - The back button closes the overview, then the presentation, then goes back through pages, then exits.
  - Fullscreen hides the system bars.
  - `window.print()` opens Android printing (Save as PDF).
  - External links open in the phone's browser.
  - The website's "📱 Android app (APK)" button is hidden inside the app, which checks for `window.AndroidApp`.
- **Version:** 2.0.1 (versionCode 3) built 2026-11-15; published as GitHub release `app-v2.0.1` (the website button serves it). minSdk 24 (Android 7; Play automatic protection needs 24+), targetSdk 36 from 2.1.0 (edge-to-edge insets and the Android 13+ back callback are handled in `MainActivity`), compileSdk 36. AGP 9.1.0, Gradle 9.3.1, `androidx.webkit:webkit:1.12.1`.
- **Signing:** PKCS12 key with alias `cc-course`. Certificate SHA-256 `4958be8c…a959` (CN=Muhammad Tahir Mehmood). **Every update must use this same key**, or phones refuse the update.
- **Icon:** a blue-cyan gradient tile with "CC". The PNGs are in `res/mipmap-*`; the adaptive icon is in `mipmap-anydpi-v26`.
- **Build on this PC:** it reuses the toolchain from the DEA app: `C:\dev\jdk21`, `C:\dev\android-sdk` (build-tools 36.0.0, platforms 34–36), and Gradle 9.3.1 from `%USERPROFILE%\.gradle\wrapper\dists`.

  Run this in Git Bash from `D:\Fall 2026\Compiler\site`. The arguments are the version name and the version code; the code must increase each release.
  ```bash
  bash android/build-local.sh 2.0.1 3
  ```
  The script does the following:
  1. Mirrors the project to `C:\dev\cc_build`, because Gradle fails on paths with spaces.
  2. Copies the site into the app's assets.
  3. Downloads local copies of Bootstrap, Chart.js, highlight.js and bootstrap-icons for the Lectures 1–3 page.
  4. Signs the APK with the key and writes `D:\Fall 2026\Compiler\CompilerConstruction.apk`.
- **Check an APK** (PowerShell):
  ```powershell
  $env:JAVA_HOME='C:\dev\jdk21'; & C:\dev\android-sdk\build-tools\36.0.0\apksigner.bat verify --print-certs "D:\Fall 2026\Compiler\CompilerConstruction.apk"
  ```
- **Publish a new version:**
  ```bash
  gh release create app-v1.0.1 "D:/Fall 2026/Compiler/CompilerConstruction.apk" -R tahir8203/Compiler-Construction --title "Compiler Construction app 1.0.1" --notes "..."
  ```
  The website button always points to the latest release.
- **In-app update notice (from 2.0.1):** the app reads `app-version.json` from the website on start-up and from **Me → App updates**. If its `versionCode` is higher than the installed one, a pop-up offers the download (Later hides it for a day) and the Me tab shows a red dot. `vercel.json` adds the CORS header the app needs to read that file.
- **Google Play (2.1.0, not yet published):** `bash android/build-local.sh 2.1.0 4 play` builds a signed `.aab` with `STORE=play` into `D:\Fall 2026\Compiler\play-store\` (outside the repo, with the listing text, icon, feature graphic, screenshots and a step-by-step guide in its README). The Play build skips the GitHub update pop-up (Play policy); **Me → App updates** opens the Play page instead. Privacy policy: `privacy.html` on the website. The Play Console account, fee, identity check and the 12-tester/14-day closed test are the instructor's to do.
  **After publishing a release, update `app-version.json`** (versionCode, versionName, date, notes) and push. Only do this once the release APK is uploaded, otherwise phones are sent to the old file.
- **GitHub Actions:** the cloud build in `.github/workflows/android.yml` is set up. The repo secrets `KEYSTORE_B64` and `KEYSTORE_PASSWORD` are set. It is **blocked because the GitHub account is locked for billing** (as of 2026-11-12), so use the local build.

## 6. Problems already solved (don't repeat them)

- **Scanned outline PDF:** text extraction fails, so read it as page images.
- **Slides cut off at the top and bottom:** fixed with safe centring, `fitSlide()`, the title layout change, and SVG viewBox auto-fit.
- **Phone horizontal overflow:** fixed with `min-width:0` guards, `overflow-x:clip`, and `#fs{max-width:100%}`.
- **Browsers showing old files:** solved by the `?v=N` cache-busting tags.
- **DAG demo crash:** caused by extra `line.tre` elements without a data-id. Fixed with guards.
- **Android build errors:**
  - `sdk.dir` must use forward slashes (`C:/dev/android-sdk`).
  - The method name `setImmersive` clashes with Android's own method, so it is renamed `setFullScreenBars`.
  - AGP 8.x cannot run on the cached Gradle 9, so the project uses AGP 9.1.0.
- **Approvals:** merging portfolio PRs, publishing releases and setting GitHub secrets each need the instructor's explicit OK.

## 7. Still open

- [ ] Install the APK on a real phone and test: a session, a presentation with swipe and back, Watch mode, lab tools, a quiz, and Lectures 1–3.
- [ ] Fix GitHub billing if cloud builds are wanted (optional; the local build works).
- [ ] Optional: add an "Android app" mention to the portfolio card for this course.
- [ ] Optional: delete the leftover folder `D:\Android-build-tools` (about 70 MB of incomplete downloads from an earlier attempt).

## 8. Ready-made prompt for a new chat

> Read `D:\Fall 2026\Compiler\HANDOFF.md`. It describes my Compiler Construction course website (repo `D:\Fall 2026\Compiler\site`, live on Vercel) and its Android app. Keep the same engine, instructor details and Bloom's Taxonomy format. After changes: bump `?v=N` in index.html, commit, push to main (Vercel auto-deploys), rebuild the APK with `bash android/build-local.sh <version> <code>` if the app needs updating, and ask me before publishing a release or merging portfolio PRs. My request: …
- **Full-screen slides (Nov 2026, v20):** in Present mode a slide always uses the full stage width (max 1680px). `fitSlide()` in `assets/app.js` no longer shrinks a tall slide into the middle: it (1) flows the explain blocks (code, parts, what happens, example) into two balanced columns (`xcolsInit` / `xbalance`), (2) switches to compact CSS levels `.slide.d1` then `.slide.d2`, (3) scales text at most to 82% while keeping full width. If the slide is still too tall the stage scrolls and the bottom edge glows (`.pbody.more`). Phones (<900px) are unchanged: large text, vertical scroll. Styles are at the end of `assets/styles.css`.
- **Lecture editor + cloud (Nov 2026, v21):** the teacher can edit, add, delete and re-order slides from the portal or app; edits are stored in Firestore and reach every student. Firebase project `compiler-construction-course` (owner: the informationsystem Google account; Spark plan; Firestore in asia-south1; Email/Password sign-in; teacher user rohidayan@gmail.com). Full details, security rules and setup steps: `docs/EDITOR.md`. New files: `assets/cloud-config.js`, `assets/cloud.js`, `assets/editor.js` (all three are in the `sw.js` cache list).
- **Focus mode (Nov 2026, v22):** the study view toolbar has **🎯 Focus mode** (key `F`, `Esc` to leave). It adds `body.focus`, which hides the top bar, the "On this page" list, the footer and the phone tab bar, and shows a small **✕ Exit focus** pill (`#focusExit`). The choice is remembered in `localStorage` (`cc-focus`) and applies only to study pages (`setFocus` / `clearFocus` in `app.js`).
- **Simple slides, Session 4 first (Dec 2026, v23):** students said the slides were too crowded. Session 4 was rewritten so each slide has one short sentence, ONE table / example / list and one takeaway (no `parts` / `what` / `res` / `an` blocks). The source is `tools/s4-simple.js`; `node tools/apply-s4.js` writes it into `assets/sessions/part1.js`, and `tools/s4-pptx.js` (needs `pptxgenjs`) builds `assets/downloads/Session-04-Regular-Expressions.pptx`. The study toolbar shows **⬇ PowerPoint slides** for lectures listed in `PPTX` in `app.js` (web only). The other sessions still use the old dense style and are to be redone the same way.
- **Simpler + animated Session 4 (Dec 2026, v24):** after feedback the text was cut again and animation added. (1) Lecture flag `build:true`: in Present mode table rows, code lines, points, test cases and the takeaway appear one at a time on Next (`buildInit` / `buildStep` in `app.js`; Watch mode steps through them too). (2) Slide field `test:{pat, cases:[[text, ok, why, firstWrongIndex]]}` draws the "pattern reads the text" animation (`.mt` styles); it plays when the card scrolls into view and again on click. (3) The PowerPoint is built by `tools/s4-pptx.js` (every piece is its own shape named `A|step|effect|label`) and then `tools/s4-animate.ps1`, which uses PowerPoint itself to add click animations and fade transitions.

## v25 (3 Dec 2026): Session 4 is exactly 20 slides
- The teacher asked for Session 4 to end at slide 20 in Present mode and to include his three notes (reading patterns, the four shorthands, strings/comments/white space).
- `tools/s4-simple.js` now has 16 slides. New: "Read the pattern aloud", "Does it match a | a*b ?", "Star, plus or question mark?", "Read the string pattern". Removed: Why exact patterns, the two step demos (reops, regex), the token table, Is it a lexical error?, Try it in Python, Exam table.
- New lecture flag `lean:true` (set by `tools/apply-s4.js`): `deck()` in `assets/app.js` then shows only title, why, objectives, the slides and the recap. The lab, quiz, glossary and assignment stay in the study view.
- PowerPoint rebuilt: 20 slides (title, objectives, 16, summary, practice at home), 269 animations.

## 3 Dec 2026: Session 4 PowerPoint redesigned
- The teacher asked for a beautiful animated PowerPoint of Session 4. Same 20 slides and text; only the look and motion changed.
- `tools/s4-bg.py` makes the gradient backgrounds (`tools/s4-bg/dark.jpg`, `light.jpg`). `tools/s4-pptx.js` now draws white cards with shadows, a numbered circle per slide, a code window, a progress bar and floating pattern chips on the title slide.
- `tools/s4-animate.ps1`: step 0 plays by itself when a slide opens; new effects `rise` (float up) and `zoom` (faded zoom). 428 animations.

## v26 (2026-12-09): Session 5 PowerPoint
- New `assets/downloads/Session-05-Finite-Automata.pptx` (24 slides, 602 animations, beginner wording), linked via `PPTX[5]` in app.js.
- Build: `tools/s5-simple.js` (content) → `tools/s5-pptx.js` (pptxgenjs, state-diagram helper, moving ring) → `tools/ppt-animate.ps1` (generic animator with exit steps; needs PowerPoint).

- v27: Session 5 deck shows the accepted language (L = ...) on slides 5, 8, 13 and 14.
- v28: Session 5 deck rewritten easier: 35 slides, everyday examples, Roman Urdu line on every slide (`ur`), state notes, No-case runs, one slide per Thompson block.
- v29: Session 5 deck: machine + language on every NFA/Thompson/subset slide, animated NFA basket run (several rings at once), worked "first baskets" slide. 37 slides.
- v30: Session 5 deck 44 slides: words-accepted table, "meet the four states", step captions on the NFA run and Thompson build, baabb walk through the 11-state NFA, two click-to-reveal quizzes (new kinds: caps, walk, quiz).

## v31 (2026-12-14)
- Session 5 deck (46 slides): NFA→DFA part rewritten for beginners — basket = one DFA state ({0},{0,1},{0,2},{0,3}), "fill in every arrow" animation, click-by-click basket building on the 11-state NFA (walk with several rings per step), "find the twins" table, merged 4-state DFA animation.
- New `automata-lab.html`: three.js 3D lab (DFA abb, NFA abb, 11-state Thompson NFA with animated ε free slide, identifier DFA). Type a word, step or play; rings = active states, basket shown, Roman Urdu lines. three.js 0.160 from unpkg (needs internet). Linked from Session 5 toolbar ("🧊 3D Automata Lab", `LAB` map in app.js).
- `s5-pptx.js` walk(): steps may list several ids; input may be '' (captions then use capY/capX/capW).

## v32 (2026-12-14)
- 3D Automata Lab redesigned: header bar, controls column, machine in its own framed view (ResizeObserver fit, no fog), readable edge labels on dark pills, Re-centre button; phone layout stacks view → tape → controls.
- Session 5 deck (47 slides): new slide 44 "Try it yourself: 3D Automata Lab" (clickable button + 3 try cards); footer "Try it in the 3D Lab →" hyperlink on slides 23, 33, 39, 40, 43 (`labLink: true`, `lab:` kind in s5-pptx.js).

## v33 (2026-12-14)
- Session 5 deck (49 slides): NFA→DFA part (slides 37–46) rebuilt around the easiest example, words that end in ab (3-state NFA → 3-state DFA A={0}, B={0,1}, C={0,2}): why, the NFA, click-by-click basket building with a growing table (`walk.grid` → growTable in s5-pptx.js), draw the DFA, run abab, quiz, tiny ε example (b | ab), then the big (a|b)*abb table and the merge, lab slide. Homework adds "words that end in ba".

## v34 (2026-12-14)
- Session 5 deck (51 slides): slide 39 table gets a note (A, B, C = names for new baskets = DFA states; `grid.note`); new slides 40 "The basket table, column by column" and 41 "The basket table, row by row" (plain-words meaning of each basket).

## v35 (2026-12-15)
- New Session 6 easy deck (30 slides, animated): tools/s6-simple.js (content) + tools/s6-pptx.js (copy of s5-pptx.js reading s6-simple.js; footer uses N.short; code() font now fits line height). Download Session-06-Transition-Diagrams-and-Lex.pptx added to PPTX map in app.js.
- Note: clean() strips anything between < and > as HTML — write &lt; / &gt; when a string has both.

- v36 (2026-12-15): Session 6 deck expanded to 42 slides: scanner intro, five parts of a diagram, lock example, > side + >5 run, names quiz, if; run with table lookup, 42; run (B->E* short cut), whole-line walk-through, Lex cheat sheet, yylex/yytext, rule-order table. Urdu stays as the extra Roman Urdu line on each slide (user did not want full-Urdu slides).

- v37 (2026-12-15): Session 6 deck 43 slides: new "After < there are three roads" slide (states 0-4 incl. 3 = NE), < diagram now shows state 3, Roman Urdu line under every point and step card.

- v38 (2026-12-15): Session 6 deck 44 slides: new slide 14 "Why does the > side start at 6?" (state numbering plan 0 / 1-4 / 5 / 6-8 / 9-11 / A-E); captions on > and names slides and the 12.5 run explain their numbers.

- v39 (2026-12-15): Session 6 deck 53 slides: 9 Lex theory slides (three commands, four files, pattern symbols, reading patterns aloud, Lex file line by line x2, three parts simply, what Lex repeats, print quiz). MONOCOLS gains Line|File.

- v40 (2026-12-15): new session-06-3d.html (built by tools/s6-html.js from s6-simple.js): two related slides side by side as cards over a three.js background, animated SVG diagrams/runs, Urdu lines, teacher notes. Lex code shown beside its line-by-line slides (GROUPS). Linked from Session 6 toolbar; LAB map now holds [url,label].

## v41 — Session 7 easy deck (2026-12-20)
- New `tools/s7-simple.js` (content) and `tools/s7-pptx.js` (copy of s6-pptx.js; `clean()` now strips only b/i/u/code/br tags, so raw `<` `>` are safe in s7 text).
- Deck: `assets/downloads/Session-07-Hand-Coded-Scanners.pptx` (46 slides, Session 6 difficulty: getToken, two pointers, nextChar/peek/retract, diagram→code rules, names/keywords, numbers with peekAt(1), longest-operator-first, skipping comments, error messages/panic mode, full traces, quizzes; Roman Urdu on every slide). Linked in the PPTX map in app.js (7:).

## v42 — Session 7 side-by-side 3D page (2026-12-20)
- `site/session-07-3d.html`, generated by `node tools/s7-html.js` (copy of s6-html.js: Session 7 data, GROUPS pair code slides with their explanation/trace, background words changed to Session 7 terms). Linked from the Session 7 toolbar via `LAB` in app.js.

## v43 — Session 7 made easier (2026-12-20)
- New slide kind `lines: [[code, english, romanUrdu], ...]` in `tools/s7-pptx.js` (`codeLines()`: code line left, meaning card right, one click per row) and in `tools/s7-html.js` (`.lines/.ln`, stacks on phones). Every code slide in s7-simple.js now uses it.
- Content: added "A scanner is a careful reader" and "Five words you will hear today" (glossary with Roman Urdu) and "peek() and peekAt(1)"; the keyword hash-cost table became a simple "VIP list" slide; the separate name-code line table and getToken step slide were merged into their code slides; simpler number-diagram captions; "start finger / reading finger" wording. Deck is 47 slides; 3D page GROUPS updated for the new numbers. Old content backed up only in the session scratchpad.

## v44 — Session 7 pointer animations (2026-12-30)
- New slide kind `ptr: { buf, steps: [[lexemeBegin, forward, caption, peekIndex?], ...] }`: buffer boxes with index numbers, start finger above, reading finger below, lexeme boxes in amber, one click per step. `pointers()` in s7-pptx.js (env `PTRSTEP=k` draws only step k, for checking single frames), `ptrBox()` in s7-html.js.
- Added "Watch the two fingers move: count1 <= 42" before the old table (now "summary table"); the old x<=1 trace became two animations on x<1 ("Why do we need retract()?" and "The same, with peek(): no oops") plus a table of both. Deck is 50 slides; GROUPS updated.

## v45 — Session 8 easy deck (2026-12-30)
- New `tools/s8-simple.js` (content, same easy format as s7) and `tools/s8-pptx.js` (copy of s7-pptx.js; slide-level captions now take `capX`).
- Deck `assets/downloads/Session-08-Table-Driven-Scanners.pptx` (41 slides): table vs driver, character classes, the delta table for ID/NUM with se, run on x2, driver loop (lines), rollback on 12.x (ptr animation) with a "last good place" bookmark driver and the textbook stack idea, Flex/re2c output, table size and packing, adding **, comparison and exam table. Linked in the PPTX map (8:). No 3D page yet.

## v46 — Session 8 made easier (2026-12-30)
- New slide kind `look: { input, cols, rows, cls, steps: [[row, charIndex, col|null, caption], ...] }` in s8-pptx.js (`lookup()`): input boxes, the table, a ring on the row (state), a dashed ring on the column (class), the cell lit green (red for se) and an "I am in / I look at / Its class / Cell says" panel; one click per step (`PTRSTEP=k` renders one step).
- Content: added the class-timetable example and "Scanner table = timetable"; two lookup animations (x2=, 45;) replace the diagram run and the 6-column cell table; simpler driver loop lines; rollback captions use "good token / bookmark"; the bookmark code and stack slides became "Rollback in three simple steps"; removed the goto (direct code) and packing slides; jargon (yy_ec, goto) removed. 40 slides.

## v47 — Session 8 slide 7 redone (2026-12-30)
- "A DFA written as a table" became "From the diagram to the table": the s0 → s1 name diagram drawn above its 2-row table, cells say "✗ no arrow" / "✓ stop → ID". New slide 8 "The same table, cell by cell" explains each cell from its arrow. 41 slides.

## v48 — Session 8: context and an example on every slide (2026-12-30)
- New slides: "Same rule, two places" (Session 7 if-code vs table cell), "Where do the new cells come from?", "A bigger number DFA: 12 and 12.5" (s0→s2→s3→s4, needed for 12.x), "What is Flex?" (bread machine; scan.l → flex → lex.yy.c → gcc), "One rule, two forms" (cell vs if/goto).
- Concrete examples added to: change the language ($ in names), two parts (map/traveller on x2=), five words (For instance column), 256 columns (row s0 with a, b, c … copies), se (12abc), table size (our 4-state DFA first), ** (2**3 = 8).
- Fixed the rollback states: 12.x now uses s2 (number) and s3 (after the dot) on the ptr slide, the steps and the trace table. 46 slides.

## v49 — Session 8 slides 9 and 10 animated side by side (2026-12-30)
- New slide kind `match: { dia, cols, rows, steps: [{ hl:[x,y,w,h], ok:false|'end', cells:[[row,col,value]], cap }] }` (`match()` in s8-pptx.js): diagram left, table right starting with "?"; each click rings an arrow/state and fills the matching cells (values stay, rings leave). `PTRSTEP=k` renders up to step k.
- Slide 9 "Fill the table from the diagram, click by click" uses it. Slide 10 "Two parts: the table (map) and the driver (traveller)" is now a `look` animation on x2= with the 2-row name table.

## v50 — Session 8 side-by-side table animations (2026-12-30)
- New slide kind `grid: { tables: [{ x, y, w:[...], rh, head, rows, mono, left, fs, at, title }], steps: [{ rings:[[t,r0,c0,r1,c1,colour]], fill:[[t,r,c,text,colour]], chip:[x,y,w,h,text,colour], cap }] }` (`grid()` in s8-pptx.js; row 0 = header; colours amber/red/green/teal). s8-simple.js now defines `MX = 0.7`.
- Slide 13 (256 columns: copies ringed, small 3-column table appears), 16 (which group → which column, 5 characters), 17 (one lookup s0 + x with both tables), 21 (`match` with the 4-state DFA filling the 4-row table) and a new slide 27 "Watch the driver loop run on x2=" (code lines beside the table). 47 slides.

## v51 — Session 9 easy deck: weeks 5–8 in one (2027-01-02)
- New `tools/s9-simple.js` + `tools/s9-pptx.js` (copy of s8-pptx.js with a `tree` slide kind for parse trees: nodes [id, label, x, y, group, 'leaf'|'eps'], edges [parent, child]; ovals must not get rectRadius or PowerPoint refuses the file).
- Deck `assets/downloads/Session-09-Grammars-and-Parsing.pptx` (45 slides): parser's job and symbol table, grammars, derivation, parse tree of id + id, ambiguity, left recursion (exam Q4(a)(ii): E → T E′, E′ → + T E′ | ε, T → id), left factoring, top-down and recursive descent, FIRST/FOLLOW (exam Q4(b): FIRST(S)={a,b}, FIRST(A)={a,ε}, FOLLOW(S)={$}, FOLLOW(A)={b}), LL(1) table animation, model answer. Linked in the PPTX map as 9: (it covers site sessions 9–16).
