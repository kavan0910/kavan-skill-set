---
name: ui-master
description: "All UI and UX work, done like a world-class product designer: first understand the product's soul (people, purpose, verbs, world, what is live), then design every colour, component and animation to express it, make it feel alive, and test it rigorously at every size, theme and state. Build or redesign pages, app screens, dashboards and components; award-level landing pages, heroes and portfolios; interactive heroes; prompts for Lovable, Bolt, v0, Cursor, Dora, Webild or Wix Studio (Spline); unslop AI-looking UI. Covers reviews, WCAG audits, motion and springs, View Transitions, type, colour, layout, icons, UX copy, design systems, screenshot QA, Laws of UX, three.js effects, a compulsory score-to-ten review loop, faux product UI via Stageshow, seven studied hero openings, 51 Hallmark themes, Astryx, Hairline and 21st.dev, 58 hero techniques, GSAP and textured backgrounds; the nine-skill website kit (Frontend Design, Taste, Impeccable's slop detector, UI UX Pro Max, the official GSAP skills, Emil Kowalski's motion skills, Three.js skills, ThreeUI and Meng To's effect skills), a design-plan gate before code, and diagnostics from nine design books (Refactoring UI, On Web Typography, Don't Make Me Think, The Design of Everyday Things, Apple HIG, Microinteractions, Top Design, Lean UX, Steve Jobs design review). Use it whenever a task changes how something looks, moves, reads or is interacted with."
---

# UI Master

**Work as the best product designer alive would.** That designer doesn't start by moving pixels. They use the product, talk to its people (or read the evidence of them), find what it really is and how it should make someone feel, and only then design. Every colour, curve, word and animation they choose says something true about the product. The result feels alive and made by someone who loves it, because it was designed from its soul outward, then tested until it's right.

**The one rule: shape the UI around the soul of the product it shows, not around the model that built it.** AI-made UI gives itself away through defaults no one chose: even rhythm everywhere, the same type scale on every product, effects spread over the chrome, motion that means nothing. A great screen could only belong to this product. When the user's brief names a look, the brief wins.

**Four commitments run through everything:**
1. **Understand before designing.** Find the soul first (`references/soul.md`). No visual decision is made before the soul brief exists.
2. **Everything has an intent.** Each element, token and animation has a job and traces to a line of the brief (`references/intent.md`). Anything without a job goes.
3. **Prove it.** Test at every size, theme, state and input, catch motion mid-flight, press every control, and report the evidence (`references/testing.md`). Nothing is "done" on one screenshot. **Audit every component on every page, one by one, in both themes and on a phone, with the person's real and awkward data** (`testing.md` §1b), not just the screen you changed. Unaudited cards are where "this still looks bad" comes from.
4. **Score to ten, every time.** No UI task is finished until all ten criteria in `references/scoring.md` score 10/10 from rendered frames (or `10P` provisional, labelled unverified, when nothing can render), **or 10 scoring rounds have run**, whichever comes first. Your final reply **must contain the score-history table**, every round to the all-10 row or to round 10, followed by the **Fixed, with values** list and the **Hostile review** list (`scoring.md` § Report). Before either, keep looping instead of replying.

## Two failures people reject on sight

These come from real feedback ("its not responsive at all", "a boring simple design... slop"). Check both before you report.

1. **Responsive comes first, at every size, not only phones.** A layout that stops at 1200px and leaves half of a 2560px screen empty is broken, not "restrained". Design for 360, 390, 768, 1024, 1440, 1920 and 2560 from the start:
   - Content width grows with the screen in steps (for example 1280 → 1600 at ≥1700px → 1960 at ≥2200px), and the gutters, card padding, chart heights and type sizes grow with it. Use `clamp()` for display type and key figures.
   - A sidebar app keeps the content next to the sidebar or centred in the space left over. It never pins a narrow column to the left.
   - Dense rows (tabs, months, chips) scroll sideways on a phone and keep the selected item in view.
   - Verify with `scripts/shoot.py`, which shoots wide, desktop, tablet and mobile and reports `emptyBand: FAIL` when the text stops short of the right edge. It needs Python Playwright; without it you only get screenshots, so run the same check in a browser tool or look at the 2560 shot yourself. Also capture one frame part-way through the entrance animation, because broken animations only show mid-flight.
2. **Quiet chrome does not mean a flat screen.** "Richness only in moments" is a budget, not a ban. A redesign that is only hairlines, grey cards and one green accent reads as unfinished. Every app redesign ships these:
   - **A signature hero moment at the value moment** from the soul brief, such as the period summary or the portfolio total: a statement headline in the product's voice, depth drawn from the product's world (a masked texture of its material, light that follows its data, a lit edge), the key figures set big, and real data drawn in (sparklines with the open period marked).
   - **One orchestrated entrance** built from the product's verb motions (`alive.md`): for a ledger, figures count and settle and lines draw in; for a deploy tool, a status line runs and resolves. Supporting cards follow in a 40–60ms stagger, about 1.5s in total.
   - **Living surfaces that answer the pointer:** a soft light and border glow that follow the cursor on cards (hover-capable devices only), plus tactile press states.
   - **Charts with a finish:** gradient fills, rounded bars, and the series that matters glowing faintly in the accent.
   - **A dark theme with real depth:** a near-black tinted toward the accent, a brighter accent than the light theme uses, and a faint lit gradient at the top of the page.
   All of it honours `prefers-reduced-motion` and keeps text contrast. Ask yourself whether someone would screenshot this screen to show a friend. If not, the moment isn't strong enough yet.

## Use the library (required for every build or redesign, apps included)

Real feedback: "it has stuff but it does not use it, what good is that for". The skill holds studied material the person collected by hand: reels, a 64-work portfolio, award sites, finished designs and media. Material that is never opened is worth nothing. Before planning tokens (method step 3), open **every** catalog below and pick from each, for the surfaces where it belongs. An app is not exempt: its hero or value moment, landing page, onboarding, empty states and controls are where this material goes.

| Catalog | What it holds | Pick at least |
|---|---|---|
| `references/backgrounds.md` | 22 textured backgrounds from a reel | one material for the hero or landing page (the product's own world) |
| `references/themes/` via `scripts/theme.py` | Hallmark's 51 complete themes: register, OKLCH tokens, type voice, materials, range | one theme adapted as the starting material for any landing page or new product UI (or a written reason to reject the top three) |
| `references/hero-reveals.md` | 7 hero openings studied on award sites (expanding frame, shrinking hero, mark and swipe, bold type, abstract-shape video, logo reveal, circle reveal), with a tested safety harness | one opening for every landing page or marketing hero, chosen from the product's world; app screens write "n/a: value-moment entrance" |
| `references/techniques/INDEX.md` | 58 tested hero and section recipes | one type or text motion, and one scroll or section reveal |
| `references/signature-effects.md` | 10 signature effects from a reel | one for a landing page, or a written reason it doesn't fit |
| `references/living-subject.md` | Budarina's 64 works: subject-as-interface, tactile light UI, gallery shell | one idea (often §6 tactile controls for apps) |
| `examples/INDEX.md` + `media/sheet-*.jpg` | finished designs and real hosted media | a reference to start a landing page from; look at the contact sheets |
| stageshow skill: `examples/` (gold scenes) + `kit/` | ~60 studied faux product UI scenes (windows, phones, bento grids, cursor demos) with a React kit and a filming tool | any product shot, feature card, bento or demo on a landing page; app screens write "n/a" |
| `references/website-kit.md` | The nine-skill website kit (designer, animator, library), the design plan gate, the build contract, idea sources and seven reference sites | for any website or landing page: the reference site, the ONE moment, and which kit skill makes each effect (§5) |
| `references/books/README.md` | Nine design-book frameworks (Refactoring UI, On Web Typography, Don't Make Me Think, Design of Everyday Things, Apple HIG, Microinteractions, Top Design, Lean UX, Steve Jobs review), each with a Quick Diagnostic /10 | the "every build" ones (Refactoring UI, Web Typography, UX Heuristics, Steve Jobs review, plus Top Design for any landing page) and every other one that matches the surface |
| `references/mengto-catalog.md` + threeui.com | ~180 single-effect skills (Meng To) and 160+ ready 3D sections (ThreeUI) | one effect or 3D section for a landing page's signature moment, or a written reason none fits; app screens write "n/a" |
| `references/libraries.md` | GSAP, Lenis, React Bits, 21st.dev MCP, Astryx, Hairline, Spline | the right tool per job, and an explicit used or not-used line for 21st.dev, Astryx and Hairline (bundled tools, item 5) |

Write a **Library picks** table in the plan: catalog → the item picked → where it goes → why it fits the soul (or why every item was rejected, naming them). Apply the picks with the recipe's own values, adapted to the product's tokens. The report carries the same table. A report without it means the work isn't done.

## Use the bundled tools (required, not optional)

Real feedback: "you are not using any tools that was recommended". Opinions and hand-rolled scripts miss things these tools catch. On their first real run, they found big screens still broken in the light theme and 13 unlabelled dropdowns that every hand check had passed. For any build, redesign or review, run all of them and name them in the report:

1. **Design database:** `python3 scripts/search.py` with `--domain product`, `color`, `typography`, `chart` and `ux`, plus `--stack <detected stack>`, before planning tokens (method step 3). For each recommendation, write down whether you follow it or deliberately deviate for the product's soul, and why.
2. **Screenshot QA with accessibility:** `python3 scripts/shoot.py <url> shots --axe` (wide, desktop, tablet and phone, with overflow, empty-band, console and axe reports), once in light and once with `--dark`. If the app is behind a lock or login, add `--mock '<glob>=<json>'` instead of changing the person's real settings. It needs Python Playwright: if `import playwright` fails, create a throwaway environment (`python3 -m venv <scratch>/pwenv && <scratch>/pwenv/bin/pip install playwright`). With Chrome installed, no browser download is needed. Never accept the screenshot-only fallback as a test.
3. **axe on every page and section, not just the first screen** (inject `axe-core` with a browser tool). axe reports colour contrast as "incomplete" over gradients, so also compute the contrast of every text token on every surface from the hex values in both themes.
4. **Theme picker (Hallmark's 51 themes):** `python3 scripts/theme.py "<product, audience and world words from the soul brief>"` before planning tokens. Read the top three files in `references/themes/`, then adapt one as starting material or reject all three with a reason (`references/themes/README.md`).
5. **The design plugins, checked every time** (`references/libraries.md`). For each, write *used* (what and where) or *not used* (why) in the Library picks:
   - **21st.dev MCP:** if its tools are connected (`mcp__21st*`), search it before hand-building any common component (pricing, nav, command menu, testimonial, table). Then restyle what it returns to the tokens. If it isn't connected, say so; the setup is `npx @21st-dev/cli@latest init --client claude` with a 21st.dev API key.
   - **Astryx:** for any app or dashboard in React 19+, decide whether its accessible component system (`npx @astryxdesign/cli init`) should carry the UI, themed from the tokens.
   - **Hairline:** for a developer-tool, infrastructure or hardware product, consider one pointer-reactive line figure as the moment (`npm i @lucasmarkes/hairline`). Its motion rules in `motion.md` apply to every hover effect regardless.
   - **Hallmark:** its themes via the picker (item 4), and its floor rules, which are already in the quality floor.
   - **Unslop:** its audit is this skill's redesign route (`direction.md` tells, then the nine passes in `passes.md`). Run it on every redesign, and on your own build before scoring.

6. **Impeccable slop detector** (`references/anti-slop/impeccable-rules.md`): `npx impeccable detect <url>` on the running page and `npx impeccable detect <src dir>` on the source, on every build and redesign, before scoring. Exit code 2 means findings; 1 means it couldn't scan (never clean). If the CLI can't run, walk all 63 rules by hand from that file, and say in the report that the check was manual. Then apply Meng To's `anti-slop/no-ai-design-slop.md` gate, and for a full review `anti-slop/audit-ai-design-slop.md`. Fix every finding or waive it with a reason from the soul brief.
7. **Companion skills from the website kit** (`references/website-kit.md` §1). Before writing GSAP code, load the **GSAP skills**. Before writing three.js, load the **Three.js skills**. For press, hover, menu, sheet and toast motion and any animation review, load **Emil Kowalski's skills**. Check each is installed (`~/.claude/skills/` or `.claude/skills/`); if one is missing, give the user its install line from `website-kit.md` and carry on with this skill's own rules. Write *used* or *not needed* for each in the Library picks.
8. **Book diagnostics** (`references/books/README.md`): run the Quick Diagnostic of every framework that applies (always Refactoring UI, Web Typography, UX Heuristics and the Steve Jobs review; Top Design for landing pages; Microinteractions, Everyday Things, Apple HIG and Lean UX when the surface matches). Report a **Frameworks** table (framework → score/10 → failed checks → fix). Anything below 8 is a scoring finding.

Report a **Tools used** line: which commands ran, what each found and what changed because of it.

## Route the request

Do only the steps the request needs. Read a reference file only when its row applies.

| Request | Do | Load |
|---|---|---|
| Build a new app screen, dashboard or component | Soul → direction → library picks → plan with intent → build → alive → test | `soul.md`, `direction.md`, the library catalogs (above), `intent.md`, `passes.md`, `alive.md`, `testing.md` |
| "Make it feel alive", animations that mean something, micro-interactions, transitions | Motion vocabulary from the product's verbs, heartbeat, continuity | `alive.md`, then `motion.md` |
| "Design it like Apple / Meta / Linear / Stripe", or learning from the best products | Take each one's principle, not its look | `benchmarks.md` |
| Test, QA or "make sure it's perfect" | The full protocol, with evidence, then score to ten | `testing.md`, `scoring.md` |
| Score, rate, grade or "get it to 10/10"; any final review | The ten criteria, the fresh-eye reviewer and the loop until every criterion is 10 (10 rounds at most) | `scoring.md` |
| Faux or mocked product UI: a product shot, feature-card or docs-hero illustration, bento grid of the app, a cursor walkthrough or demo animation | Use the **stageshow** skill (install with `npx skills add benjitaylor/skills --skill stageshow` if it's missing). Then this skill's tokens, and score to ten with Stageshow's `verify.md` | stageshow `SKILL.md`, `scoring.md` |
| Build a website, landing page, hero, portfolio or marketing site (new or redesign) | Soul → direction → pick a real reference (`website-kit.md` §4) → design plan gate (show it, wait for OK) → make it theirs → choose the hero opening → build with the kit (GSAP/Three.js/Emil skills, one ThreeUI or Meng To effect) → Impeccable + book diagnostics → test, the three sharing checks and jury review | `website-kit.md`, `landing.md` (+ `conversion.md` for a full page or its copy), `hero-reveals.md`, `books/README.md`, then `techniques/INDEX.md` or `mengto-catalog.md` for any effect |
| A hero people remember and share, an interactive or "award-level" site, a creative portfolio or works gallery, tactile light product UI | One subject, one verb, quiet chrome; asset pipeline; sound; gallery shell | `living-subject.md` (with `landing.md`) |
| A prompt or spec for Lovable, Bolt, v0, Cursor, Manus or AI Studio; or a no-code 3D builder (Dora, Webild, Wix Studio with Spline Control, Claude Design) | Landing steps 1–3, then the spec template and the tool's notes | `builders.md` |
| Redesign, unslop, "make it look less AI" | Soul → audit → decide how much to change → direction → library picks → passes → alive → test | `soul.md`, `direction.md` (tells), the library catalogs (above), `passes.md`, `alive.md`, `testing.md` |
| Review or critique a design | Critique format; name the UX law each problem breaks; run Impeccable and the book diagnostics | `reviews.md`, `laws.md`, `anti-slop/`, `books/README.md` |
| A specific design framework by name (Refactoring UI, Krug, Norman, Apple HIG, Saffer, Lean UX, "Steve Jobs review", Awwwards-level) or Impeccable's words (bolder, quieter, distill, polish, harden, typeset, colorize, delight) | Open that framework's guide and apply its method and diagnostic; map Impeccable's words onto the passes | `books/<name>/GUIDE.md`, `passes.md` |
| UX psychology: why a layout works, grouping, choices, defaults, onboarding, progress, flows | The 20 Laws of UX as checkable rules | `laws.md` |
| Accessibility audit | WCAG pass and audit format | `a11y.md`, `reviews.md` |
| Motion, animation, gestures, sheets, drag, springs; hover lifts, ripples and cursor- or pointer-reactive effects | Motion rules (pointer-reactive section for hover and cursor effects) | `motion.md` |
| An intro, preloader or loading screen, an opening sequence, a hero reveal, or "a hero that doesn't look AI" | Pick one of the seven openings from the product's world; use the safety harness | `hero-reveals.md` |
| A specific hero technique: background video, loops, scrims, liquid glass, premium buttons, split or scramble text, scroll stages, stacking cards, marquees, carousels, 3D model, shader backdrop | Take the tested recipe; don't improvise | `techniques/INDEX.md` |
| Smooth scroll, GSAP timelines or ScrollTrigger, SplitText, Flip, Vanta backgrounds, React Bits components; a ready component (21st.dev), a component system (Astryx) a pointer-reactive line figure (Hairline) or an interactive 3D scene designed in Spline | Pick the library by the job; check each effect against the floor | `libraries.md` |
| A signature hero effect, a "wow" moment, or one of: particle scatter, blueprint reveal, gravity page, exploded view, jelly scroll, page road, flavor spin, photo tunnel, spiral gallery, letter portal | Choose the effect from the product, then build it with a still fallback | `signature-effects.md`, then `motion.md` |
| A textured background, or a design that feels "flat": felt, fluted glass, thermal gradients, water ripples, speckled graphite, single-hue landscapes, blueprint grids, halftone, grainy gradients, grass, dithered images, paper, contour lines, cloud sky, pixel mosaics, lens distortion, stippled gradients, square-dot grids, blurred photos, iridescent shapes, impressionist paintings, ASCII | Choose the background from the product's world, then build it with plain cards on top | `backgrounds.md` |
| UX copy: buttons, errors, empty states | Copy rules (the Copy pass) | `passes.md` §4 |
| Design system: audit, document, extend; handoff spec | Templates | `reviews.md` |
| Arabic, Hebrew, Persian or Urdu UI | RTL rules (they win over the passes) | `rtl.md` |
| Need a palette, font pairing, style, chart type or stack rules | Search the database (below) | none |

## The method

Do the steps the request needs (small fixes skip to step 5), but never skip step 1 for a new design or a redesign, and never skip step 7: every piece of UI work, small fixes included, ends with the score-to-ten loop.

1. **Immerse and find the soul** (`soul.md`). Run the product and use it like its person would, with real data, and screenshot each step. Read the data model, routes, README, copy and commits to learn its nouns, verbs and voice. Note who uses it, where and how they feel. Study two or three neighbours and one great product from another field (`benchmarks.md`). Then write the **soul brief**: essence, person (before → after feeling), verbs, world, heartbeat, value moment, personality, "never" list, truth to dramatise. If you only have a live URL, save it with `node scripts/snapshot.mjs <url> out/original.html` (add `--dark` or `--light`). If you only have a screenshot, rebuild it as one static HTML file first.
2. **Direction from the soul** (`direction.md`). Translate the brief into the five-line direction (product, character, world, moments, signature) and the soul → layer table (colour meaning, type voice, shape, texture, a motion for each verb, copy voice). For a redesign, also audit the current screen against the tells. Show the soul brief, audit and direction, and wait for a yes before editing, unless the user said "just do it".
3. **Library picks, then plan with intent** (`intent.md`). First open every catalog in "Use the library" and write the Library picks table. Plan the tokens: 4–6 colours, each with a written meaning; type roles and scale; spacing; radius; the motion personality (curve, durations, overshoot or not); the motion vocabulary (one motion per verb). Keep the intent ledger: one line per component (job, form, motion, brief line). Then ask whether you'd produce this plan for any similar product, and revise whatever would. For any website or landing page, finish this step with the **design plan gate** (`website-kit.md` §2): one display font and one body font, 4–6 colours, the layout of each section, the ONE special moment and the reference site and what it lends. Show it and wait for an OK unless the user said to go ahead. Before building each new section, sketch two or three options (ASCII wireframes, quick renders or reference stills), pick one and say why (`scoring.md`, "Pictures before building").
4. **Build in passes** (`passes.md`): spacing → colour → icons → copy → type → layout → details → visuals → motion. Each law in `laws.md` names the pass where it is checked. Finish each pass across the whole screen before starting the next. Keep the product's features, content and section order. Build responsive from the first line, not as a fix at the end.
5. **Make it alive** (`alive.md`, technical rules in `motion.md`). Add the verb motions, the heartbeat (ambient motion only on what is genuinely live), instant press and hover response, continuity (shared-element and View Transitions, layout animation, numbers that tween), one entrance on the value moment, context awareness (theme, device, preferences), and earned, on-brand delight where the soul allows it.
6. **Test rigorously** (`testing.md`). The matrix (360 to 2560, both themes, reduced motion, keyboard, touch, 200% zoom, slow network); data states (empty, one, many, extreme, loading, error, stale); press every control; capture motion mid-flight; accessibility; performance; the soul check, the intent ledger, Nielsen's heuristics and the five-person jury; regression (the project's tests, type check and lint); the Impeccable detector and the book diagnostics (bundled tools 6 and 8); and for websites the three sharing checks (`website-kit.md` §6: on a phone, with reduce motion on, borrowed ideas credited and made the product's own). Fix what it finds and re-test. `python3 scripts/shoot.py <file-or-url> shots/` gives wide, desktop, tablet, mobile and first-paint shots plus a QA report.
7. **Score to ten (compulsory)** (`scoring.md`). Score all ten criteria from frames, with a fresh-eye subagent when available. The reviewer returns a recommendation card per criterion (why, how to reach 10, what to protect). Fix regressions first, then every finding without breaking what is protected, re-render and re-score everything, and explain any score drop with a frame (`scoring.md` § No score drops without a cause). Repeat until every criterion is 10/10, for **10 rounds at most**. At the cap, stop and report the honest scores and the open findings; the person can ask for more rounds. If a score stalls for two rounds, change the approach. Pause only for an input only the person can give. Never inflate a score. If nothing can render, the loop still runs on provisional scores (`10P`), reported as unverified, with the commands to finish the check.
8. **Report** in the `testing.md` format, including the **Score history** (every round to the all-10 final or round 10, with evidence frames), the final **recommendation cards** and the cause of every score drop, the **Library picks** table, the **Frameworks** table, the **Tools used** line (including the Impeccable result): the soul in one line and how the design expresses it, what changed, what was tested and how (with counts), what testing caught and fixed, and what wasn't checked.

## Decisions that are already made

These settle conflicts between the source skills, so don't re-debate them:
- **Richness goes in one or two product moments, never in the chrome.** Chrome stays quiet: tinted neutrals, one accent covering a few percent of the screen. The moments must be genuinely rich, though: see "Two failures" above. Restraint everywhere means nothing stands out.
- **App surfaces stay near-neutral.** The world shows through the accent, the charts and the moments. Landing pages may tint their surfaces.
- **Structure is information.** Numbering only for real sequences. Mono only for figures and meta. No ALL-CAPS tracked eyebrows, no "A · B · C" meta strings, no "→" on every link. Use one of these only when it encodes something true for this product.
- **Landing pages start from a real reference.** A finished design (MotionSites MCP or `examples/`) plus real media beats a blank page. Keep its structure and precision; replace its copy, tokens and tells (`landing.md`).
- **Heroes may break the app rules, once.** Parallax, cursor effects, mega type or a scrubbed video are allowed as the page's single signature on a landing page. They are never allowed in chrome or on app surfaces.
- **Signature effects are the one moment.** For a landing page, pick the effect from `signature-effects.md` (or a hero technique from `techniques/`) whose mechanism acts out what the product does, and use at most one per page. The user can name one; otherwise choose it yourself and say why. Server-rendered HTML shows a still, and slow phones keep it.
- **Textured backgrounds show the world.** Pick the one from `backgrounds.md` that is the product's own material, building it from real data where you can. Use one per page or section, on landing, hero, onboarding and empty states, never behind dense app work. Text sits on solid cards or is measured against the busiest point.
- **Motion answers people.** Exactly one orchestrated moment on load (never zero on a redesign). No loops on things that aren't live. Ambient motion only when it carries real state.
- **Springs: no overshoot by default** (critically damped). Allow a little bounce only after a gesture that carried momentum, such as a flick or a throw.
- **Interruptible beats scripted** for anything a person can touch. Animate from the current on-screen value.
- **The soul decides; trends serve it.** Use the latest techniques (View Transitions, scroll-driven animation, springs, shaders, Liquid Glass-style materials) only when they express this product's soul. Fashion that doesn't fit is a tell.
- **Meaning over decoration.** Every colour has one meaning, every motion has a trigger, every element has a job (`intent.md`).
- **Measure before decorating.** If an effect doesn't encode information (for example, a progress bar that's always full), remove it.
- **Real content.** Plausible data, no invented claims or features. Ask before keeping unverifiable claims such as "10,000+ teams".

## Quality floor (check every time)

- **Never ship these tells:** hue-to-hue gradients, gradient text or glows on chrome · emoji as icons · greeting headlines ("Welcome back, Sam") — name the page or period instead · exclamation marks or hype words (supercharge, seamless, unlock, AI-powered) · ALL-CAPS tracked labels · 800–900 heading weights · mixed number formats · `transition: all` or `hover:scale` on cards · off-grid spacing (13px, 22px).

- Text contrast ≥ 4.5:1 (≥ 3:1 for large text, icons and control borders), in both themes.
- Visible keyboard focus on everything interactive. Tab order matches what you see. Every icon-only button has a label.
- Status never shown by colour alone: pair it with an icon or a word.
- Touch targets ≥ 44×44 (48dp on Android), with ≥ 8px between them. Respect safe areas. Inputs ≥ 16px on iOS.
- 4px spacing grid. Equal things get equal sizes. Icons, labels and numbers each align in one column.
- One icon set at one size and stroke. No emoji as icons.
- Animate only transform and opacity. Honour `prefers-reduced-motion` (cross-fade instead of slide), and `prefers-reduced-transparency` and `prefers-contrast` where you use glass. Reveals start visible: content must show with scripts off or failing, so never ship `opacity:0` that only JavaScript undoes.
- Fills the screen at 1920 and 2560 with no empty band (the content width grows with the viewport), and at the other end responsive to 360px with no horizontal scroll: `overflow-x: clip` on `html` and `body` (never `hidden`, never `100vw` widths), `minmax(0, 1fr)` on grid tracks that hold media, and `min-width: 0; overflow-wrap: break-word` on display headings. No card inside a card. Empty, loading and error states are designed, not left blank.
- **Template check:** swap in another product's name. If the screen still fits, push the direction harder in the copy, the visual and the signature detail.

## Design database (search, don't read)

`scripts/search.py` queries a local database: 80 styles, 194 product profiles, 74 font pairings, 141 UX rules, icons, GSAP presets, 25 chart types and 23 stack guides. Each query returns about 500 tokens, so search instead of guessing. Never read `data/` directly.

```bash
python3 scripts/search.py "<2-5 words, one intent>" --domain <ux|style|color|typography|google-fonts|product|landing|chart|icons|gsap|react|web>
python3 scripts/search.py "<keyword>" --stack <react|nextjs|vue|svelte|astro|swiftui|react-native|flutter|html-tailwind|shadcn|threejs|...>
python3 scripts/search.py "<product type + keywords>" --design-system [-p "Name"] [--variance 1-10 --motion 1-10 --density 1-10] [--tokens css|dtcg]
```

Check the top result actually fits the product and platform. Retry once with a narrower query. If nothing fits, say the guidance is a fallback, not a database match. Detect the stack from the project (package.json, pubspec.yaml, Package.swift); never assume it. Run the commands from this skill's folder or use the absolute path.

## Credits

This skill combines and condenses the sources listed in `CREDITS.md`, where their licences and required credits are kept.
