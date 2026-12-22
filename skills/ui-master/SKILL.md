---
name: ui-master
description: "Designs, builds, redesigns, reviews and tests user interfaces like a world-class product designer: it finds the product's soul first, shapes every colour, type choice, component and animation to express it, then proves it at every size, theme and state and scores the work to 10/10. Use it for any task that changes how something looks, moves, reads or is interacted with: app screens, dashboards, components, landing pages, heroes, portfolios and marketing sites; making UI feel alive, premium or less AI-made; motion, GSAP, three.js and scroll effects; design reviews, critiques, UX and WCAG audits, design systems and UX copy; and prompts for website builders such as Lovable, v0 or Bolt. Use it even when the user only says 'make it look better', 'fix the design' or 'build me a site'."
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

## Required resources and tools (every build, redesign or review)

Real feedback shaped this section: "it has stuff but it does not use it, what good is that for" and "you are not using any tools that was recommended". The material below was collected by hand from reels, award sites, design books and finished work, and each tool has caught problems hand checks missed. Material that is never opened is worth nothing, so open every catalogue and run every tool that applies. Apps aren't exempt: their value moment, onboarding, empty states and controls are where this material goes.

**Catalogues: pick from each** in method step 3 and record a **Library picks** table (catalogue → item → where it goes → why it fits the soul, or why every option was rejected, by name):

| Catalogue | Pick at least |
|---|---|
| `references/themes/` via `scripts/theme.py` (Hallmark's 51 themes) | one theme adapted as starting material, or a reason to reject the top three |
| `references/backgrounds.md` (22 textured materials) | one material for the hero or landing page, from the product's own world |
| `references/hero-reveals.md` (7 studied openings, safety harness) | one opening per landing page or marketing hero; apps write "n/a: value-moment entrance" |
| `references/techniques/INDEX.md` (58 tested recipes) | one type or text motion and one scroll or section reveal |
| `references/signature-effects.md` (10 effects) + `references/mengto-catalog.md` (~180 effects) + threeui.com (160+ 3D sections) | one hero signature plus up to two supporting effects in story sections (websites), each acting out the product |
| `references/living-subject.md` (Budarina's 64 works) | one idea (often §6 tactile controls for apps) |
| `examples/INDEX.md` + `media/sheet-*.jpg` | a finished design to start a landing page from (local copies only) |
| the **stageshow** skill (`examples/`, `kit/`) | any product shot, feature card, bento or demo; apps write "n/a" |
| `references/website-kit.md` + `references/motion-system.md` | for websites: the reference site, the design plan, and an effect for each of the six motion layers |
| `references/libraries.md` | the library per job; a used or not-used line for 21st.dev, Astryx and Hairline |
| **the `web-motion-stack` skill** (`~/.claude/skills/web-motion-stack/`, load it with the Skill tool) | **required on every website, landing page or hero with motion, 3D, shaders or animated components.** The 20-tool stack (Three.js, GSAP, Spline, Rive, Motion, React Three Fiber, Lenis, Lottie, WebGL, shaders, OGL, Theatre.js, React Bits, Aceternity UI, Magic UI, shadcn/ui, PixiJS, p5.js, Babylon.js, Anime.js): pick one tool per job, load its companion skill, build from its tested recipes. Write a **Motion stack** block in the Library picks: the tool for each job and one line for every tool skipped |
| `references/motion-designer.md` | Claude Motion Designer toolkit: cinetic, reanimate, motionmaxxing, librosa, WhisperX | **always read on any task with motion, a hero, an intro, a demo or video**; write a used or not-used line for each tool in the Library picks |

**Tools: run each one and name it** in the report's **Tools used** line. Commands, flags and fallbacks are in `references/toolkit.md`.

**Always-on: Claude Motion Designer toolkit.** On every task with motion, a hero, an intro, a demo or a video, read `references/motion-designer.md` (cinetic, reanimate, motionmaxxing, librosa, WhisperX) and put a used or not-used line for each in the report. Never skip it.

| # | Tool | When |
|---|---|---|
| 1 | Design database: `scripts/search.py` (product, color, typography, chart, ux, `--stack`) | before planning tokens; note what you follow or deliberately deviate from |
| 2 | Screenshot QA: `scripts/shoot.py <url> shots --axe`, light and `--dark` | every test pass |
| 3 | axe on every page and section, plus computed contrast of every text token in both themes | every test pass |
| 4 | Theme picker: `scripts/theme.py "<soul words>"` | before planning tokens |
| 5 | Design plugins: 21st.dev MCP, Astryx, Hairline, Hallmark, Unslop | used or not-used line for each |
| 6 | Impeccable slop detector: `npx impeccable detect <url>` and `<src>` (offline list and check order: `references/anti-slop/README.md`) | every build and redesign, before scoring |
| 7 | Companion skills: GSAP skills, Three.js skills, Emil Kowalski's motion skills | before writing GSAP, three.js or interaction motion |
| 9 | Motion-stack QA: `python3 ~/.claude/skills/web-motion-stack/scripts/qa.py <url>` (axe at four widths in both themes, Impeccable, frame times while scrolling, console errors, reduced-motion visibility) | every website with motion, after the build and again after every fix, before scoring |
| 8 | Book diagnostics (`references/books/README.md`): Refactoring UI, Web Typography, UX Heuristics and the Steve Jobs review always; Top Design for landing pages; the rest when the surface matches | in the review; report a **Frameworks** table; below 8/10 is a scoring finding |

## Route the request

Do only the steps the request needs. Read a reference file only when its row applies.

| Request | Do | Load |
|---|---|---|
| Build a new app screen, dashboard or component | The method, steps 1–8 | `soul.md`, `direction.md`, `intent.md`, `passes.md`, `alive.md`, `testing.md` |
| "Make it feel alive", animations that mean something, micro-interactions, transitions | Motion vocabulary from the product's verbs, heartbeat, continuity | `alive.md`, then `motion.md` |
| "Design it like Apple / Meta / Linear / Stripe", or learning from the best products | Take each one's principle, not its look | `benchmarks.md` |
| Test, QA or "make sure it's perfect" | The full protocol, with evidence, then score to ten | `testing.md`, `scoring.md` |
| Score, rate, grade or "get it to 10/10"; any final review | The ten criteria, the fresh-eye reviewer and the loop until every criterion is 10 (10 rounds at most) | `scoring.md` |
| Faux or mocked product UI: a product shot, feature-card or docs-hero illustration, bento grid of the app, a cursor walkthrough or demo animation | Use the **stageshow** skill (install with `npx skills add benjitaylor/skills --skill stageshow` if it's missing). Then this skill's tokens, and score to ten with Stageshow's `verify.md` | stageshow `SKILL.md`, `scoring.md` |
| Build a website, landing page, hero, portfolio or marketing site (new or redesign) | The method, starting from a real reference site; plan the motion inventory; build all six motion layers with the website kit; finish with the three sharing checks and the jury review | `website-kit.md`, `motion-system.md`, `landing.md` (+ `conversion.md` for a full page or its copy), `hero-reveals.md` |
| A hero people remember and share, an interactive or "award-level" site, a creative portfolio or works gallery, tactile light product UI | One subject, one verb, quiet chrome; asset pipeline; sound; gallery shell | `living-subject.md` (with `landing.md`) |
| A prompt or spec for Lovable, Bolt, v0, Cursor, Manus or AI Studio; or a no-code 3D builder (Dora, Webild, Wix Studio with Spline Control, Claude Design) | Landing steps 1–3, then the spec template and the tool's notes | `builders.md` |
| Redesign, unslop, "make it look less AI" | The method, with the audit against the tells in step 2 and Impeccable (tool 6) before and after | `soul.md`, `direction.md`, `passes.md`, `alive.md`, `testing.md` |
| Review or critique a design | Critique format; name the UX law each problem breaks; tools 6 and 8 | `reviews.md`, `laws.md` |
| A specific design framework by name (Refactoring UI, Krug, Norman, Apple HIG, Saffer, Lean UX, "Steve Jobs review", Awwwards-level) or Impeccable's words (bolder, quieter, distill, polish, harden, typeset, colorize, delight) | Open that framework's guide and apply its method and diagnostic; map Impeccable's words onto the passes | `books/<name>/GUIDE.md`, `passes.md` |
| UX psychology: why a layout works, grouping, choices, defaults, onboarding, progress, flows | The Laws of UX (29) as checkable rules | `laws.md` |
| Accessibility audit | WCAG pass and audit format | `a11y.md`, `reviews.md` |
| Motion, animation, gestures, sheets, drag, springs; hover lifts, ripples and cursor- or pointer-reactive effects | Motion rules (pointer-reactive section for hover and cursor effects) | `motion.md` |
| An intro, preloader or loading screen, an opening sequence, a hero reveal, or "a hero that doesn't look AI" | Pick one of the seven openings from the product's world; use the safety harness | `hero-reveals.md` |
| A specific hero technique: background video, loops, scrims, liquid glass, premium buttons, split or scramble text, scroll stages, stacking cards, marquees, carousels, 3D model, shader backdrop | Take the tested recipe; don't improvise | `techniques/INDEX.md` |
| Anything with motion, 3D, shaders, scroll choreography or animated components on a website ("make it feel alive", "add 3D", "scroll effects", a library question about Three.js, GSAP, Motion, Lenis, OGL, Spline, Rive, Lottie, Theatre.js, React Bits, Aceternity, Magic UI, shadcn, Pixi, p5, Babylon or Anime.js) | Load the **web-motion-stack** skill, pick the tool per job, build from its recipes, run its `qa.py` | `web-motion-stack` (SKILL.md, then `references/tools.md`, `recipes.md`) |
| Smooth scroll, GSAP timelines or ScrollTrigger, SplitText, Flip, Vanta backgrounds, React Bits components; a ready component (21st.dev), a component system (Astryx), a pointer-reactive line figure (Hairline) or an interactive 3D scene designed in Spline | Pick the library by the job; check each effect against the floor | `libraries.md` |
| A signature hero effect, a "wow" moment, or one of: particle scatter, blueprint reveal, gravity page, exploded view, jelly scroll, page road, flavor spin, photo tunnel, spiral gallery, letter portal | Choose the effect from the product, then build it with a still fallback | `signature-effects.md`, then `motion.md` |
| A textured background, or a design that feels "flat": felt, fluted glass, thermal gradients, water ripples, speckled graphite, single-hue landscapes, blueprint grids, halftone, grainy gradients, grass, dithered images, paper, contour lines, cloud sky, pixel mosaics, lens distortion, stippled gradients, square-dot grids, blurred photos, iridescent shapes, impressionist paintings, ASCII | Choose the background from the product's world, then build it with plain cards on top | `backgrounds.md` |
| UX copy: buttons, errors, empty states | Copy rules (the Copy pass) | `passes.md` §4 |
| Design system: audit, document, extend; handoff spec | Templates | `reviews.md` |
| Arabic, Hebrew, Persian or Urdu UI | RTL rules (they win over the passes) | `rtl.md` |
| Need a palette, font pairing, style, chart type or stack rules | Search the database (below) | none |

## The method

Do the steps the request needs (small fixes skip to step 5), but never skip step 1 for a new design or a redesign, and never skip step 7: every piece of UI work, small fixes included, ends with the score-to-ten loop.

1. **Immerse and find the soul** (`soul.md`). Run the product and use it like its person would, with real data, and screenshot each step. Read the data model, routes, README, copy and commits to learn its nouns, verbs and voice. Note who uses it, where and how they feel. Study two or three neighbours and one great product from another field (`benchmarks.md`). Then write the **soul brief**: essence, person (before → after feeling), verbs, world, heartbeat, value moment, personality, "never" list, truth to dramatise. If you only have a live URL, save it with `node scripts/snapshot.mjs <url> out/original.html` (add `--dark` or `--light`). If you only have a screenshot, rebuild it as one static HTML file first.
2. **Direction from the soul** (`direction.md`). Translate the brief into the five-line direction (product, character, world, moments, signature) and the soul → layer table (colour meaning, type voice, shape, texture, a motion for each verb, copy voice). For a redesign, also audit the current screen against the tells.
3. **Library picks, then plan with intent** (`intent.md`). Open every catalogue in "Required resources and tools" (including the **web-motion-stack** skill: load it now, before choosing any motion or 3D approach), run tools 1 and 4, and write the Library picks table with its Motion stack block. Plan the tokens: 4–6 colours, each with a written meaning; type roles and scale; spacing; radius; the motion personality (curve, durations, overshoot or not); the motion vocabulary (one motion per verb). Keep the intent ledger: one line per component (job, form, motion, brief line). For a website, also write the **motion inventory** (`motion-system.md` §2). Then ask whether you'd produce this plan for any similar product, and revise whatever would. **One approval gate:** show the soul brief, the direction (with the redesign audit) and the plan together, and wait for a yes before building, unless the user said to go ahead. For a website, the plan takes the one-screen form in `website-kit.md` §2 (two fonts, 4–6 colours, each section's layout, the ONE moment, the reference site and what it lends). Before building each new section, sketch two or three options (ASCII wireframes, quick renders or reference stills), pick one and say why (`scoring.md`, "Pictures before building").
4. **Build in passes** (`passes.md`): spacing → colour → icons → copy → type → layout → details → visuals → motion. Each law in `laws.md` names the pass where it is checked. Finish each pass across the whole screen before starting the next. Keep the product's features, content and section order. Build responsive from the first line, not as a fix at the end.
5. **Make it alive** (`alive.md`, technical rules in `motion.md`). Add the verb motions, the heartbeat (ambient motion only on what is genuinely live), instant press and hover response, continuity (shared-element and View Transitions, layout animation, numbers that tween), one entrance on the value moment, context awareness (theme, device, preferences), and earned, on-brand delight where the soul allows it.
6. **Test rigorously** (`testing.md`). The matrix (360 to 2560, both themes, reduced motion, keyboard, touch, 200% zoom, slow network); data states (empty, one, many, extreme, loading, error, stale); press every control; capture motion mid-flight; accessibility; performance; the soul check, the intent ledger, Nielsen's heuristics and the five-person jury; regression (the project's tests, type check and lint); tools 2, 3, 6, 8 and 9 (run `web-motion-stack/scripts/qa.py` on every website with motion, and again after every fix); and for websites the three sharing checks (`website-kit.md` §6). Fix what it finds and re-test.
7. **Score to ten (compulsory)** (`scoring.md`). Score all ten criteria from frames, with a fresh-eye subagent when available. The reviewer returns a recommendation card per criterion (why, how to reach 10, what to protect). Fix regressions first, then every finding without breaking what is protected, re-render and re-score everything, and explain any score drop with a frame (`scoring.md` § No score drops without a cause). Repeat until every criterion is 10/10, for **10 rounds at most**. At the cap, stop and report the honest scores and the open findings; the person can ask for more rounds. If a score stalls for two rounds, change the approach. Pause only for an input only the person can give. Never inflate a score. If nothing can render, the loop still runs on provisional scores (`10P`), reported as unverified, with the commands to finish the check.
8. **Report** in the `testing.md` format, including the **Score history** (every round to the all-10 final or round 10, with evidence frames), the final **recommendation cards** and the cause of every score drop, the **Library picks** table, the **Frameworks** table, the **motion inventory** (websites), the **Motion stack used** line (tools and skills actually loaded, tools skipped with a reason, the qa.py result) and the **Tools used** line, plus: the soul in one line and how the design expresses it, what changed, what was tested and how (with counts), what testing caught and fixed, and what wasn't checked.

## Decisions that are already made

These settle conflicts between the source skills, so don't re-debate them:
- **Websites move; apps stay calm.** On websites, landing pages, portfolios and marketing sites, motion and visual effects are a core layer: build all six layers of `references/motion-system.md` (hero signature, section entrances, scroll-linked story, pointer layer, atmosphere, micro-interactions) and write the motion inventory. On app surfaces, richness goes in one or two product moments and the chrome stays quiet: tinted neutrals, one accent covering a few percent of the screen. Those moments must still be genuinely rich (see "Two failures" above).
- **App surfaces stay near-neutral.** The world shows through the accent, the charts and the moments. Landing pages may tint their surfaces.
- **Structure is information.** Numbering only for real sequences. Mono only for figures and meta. No ALL-CAPS tracked eyebrows, no "A · B · C" meta strings, no "→" on every link. Use one of these only when it encodes something true for this product.
- **Landing pages start from a real reference.** A finished design (MotionSites MCP or `examples/`) plus real media beats a blank page. Keep its structure and precision; replace its copy, tokens and tells (`landing.md`).
- **Website effects are allowed everywhere except the chrome.** Parallax, pinned and scrubbed sections, cursor-reactive media, mega type, shaders and scrubbed video belong on websites, in the hero and in the story sections. They are never allowed in app chrome or on app surfaces.
- **Every effect acts out the product.** Pick the hero signature from `signature-effects.md`, `hero-reveals.md` or a technique in `techniques/` whose mechanism says what the product does, plus up to two supporting effects in story sections with different mechanisms. The user can name them; otherwise choose and say why. Server-rendered HTML shows a still, and slow phones keep it.
- **Textured backgrounds show the world.** Pick the one from `backgrounds.md` that is the product's own material, building it from real data where you can. Use one per page or section, on landing, hero, onboarding and empty states, never behind dense app work. Text sits on solid cards or is measured against the busiest point.
- **Motion answers people.** On app surfaces: exactly one orchestrated moment on load (never zero on a redesign), no loops on things that aren't live, and ambient motion only when it carries real state. On websites, follow the motion system, and keep every loop slow, meaningful and paused off-screen.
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
