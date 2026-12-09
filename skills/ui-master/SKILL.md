---
name: ui-master
description: "Product-designer workflow for any UI or UX work: build or redesign pages, app screens, dashboards, components, landing pages and heroes; design reviews and WCAG audits; motion, micro-interactions and springs; type, colour, layout, UX copy and design systems; unslop AI-looking UI; specs for AI site builders (Lovable, v0, Bolt, Cursor). Designs from the product's purpose, tests at every size and theme, and scores the result. Use it whenever a task changes how an interface looks, moves or reads, even a small fix: it scales its process to the task."
compatibility: "Python 3 for scripts/ (search, theme, shoot). Screenshot QA needs Python Playwright (a throwaway venv works) or a browser tool. Optional: the stageshow skill (faux product UI), the 21st.dev MCP."
---

# UI Master

Design like the best product designer alive: understand what the product is and who it's for, then make every colour, word and motion say something true about it, then prove it works. AI-made UI gives itself away through defaults nobody chose (even rhythm everywhere, the same type scale on every product, glows on the chrome, motion that means nothing). A great screen could only belong to this product. When the user's brief names a look, the brief wins.

## 1. Size the task first

The process exists to catch real problems, so its weight should match the work. Running the full method on a one-line fix wastes the person's time and tokens; running a quick check on a new landing page ships slop. Decide the tier before anything else, and say it in one line ("Tier: focused").

| Tier | What it covers | Do | Reply |
|---|---|---|---|
| **Small** | A tweak or fix to existing UI, a quick question, a single rule or value | Answer directly. Apply the **quality floor** (§6) to whatever you touch, and compute any contrast you change. No soul brief, catalogs or scoring loop. | The fix and its reason, briefly. Before/after values where they matter. |
| **Focused** | One component or section, a motion or interaction recipe, a review or audit, a visual direction without code | Load only the references the route (§2) names. Short soul read (product, person, world, one signature). Floor plus template check. If you built something renderable, one scored review round (§5). | The work, the key decisions with values, and how it was checked (or what couldn't be). |
| **Full** | A new page, screen, landing page or app, a redesign, or anything the person calls production, polished or award-level | The whole method (§3), library picks from `references/catalog.md`, the bundled tools (§4) and the score-to-ten loop (`references/scoring.md`). | The `testing.md` report: score history, fixes with values, hostile review, library picks, tools used. |

When unsure between two tiers, take the larger one only if the result will ship to real users.

## 2. Route the request

Read a reference only when its row applies, and only the sections you need (long files have a contents list).

| Request | Load |
|---|---|
| New app screen, dashboard or component | `soul.md`, `direction.md`, `intent.md`, `passes.md`, `alive.md`, `testing.md` |
| Redesign, unslop, "make it look less AI" | `soul.md`, `direction.md` (the tells), `passes.md`, `alive.md`, `testing.md` |
| Landing page, hero, portfolio or marketing site | `landing.md` (+ `conversion.md` for a full page or its copy), `hero-reveals.md`, `catalog.md` |
| Award-level or interactive hero, creative portfolio, tactile light product UI | `living-subject.md` with `landing.md` |
| Intro, preloader or hero reveal | `hero-reveals.md` (use its safety harness) |
| A named hero technique (background video, liquid glass, split text, stacking cards, marquee, 3D model, shader) | `techniques/INDEX.md`, then only that recipe |
| Signature "wow" effect (particle scatter, exploded view, page road and the rest) | `signature-effects.md`, then `motion.md` |
| Textured background, or a design that feels flat | `backgrounds.md` |
| "Make it feel alive", meaningful animation, transitions | `alive.md`, then `motion.md` |
| Motion, gestures, sheets, drag, springs, hover and pointer effects | `motion.md` |
| GSAP, Lenis, Vanta, React Bits, 21st.dev, Astryx, Hairline, Spline | `libraries.md` |
| Faux product UI: product shots, bento grids, cursor demos | the **stageshow** skill (if missing: `npx skills add benjitaylor/skills --skill stageshow`), then `scoring.md` with its `verify.md` |
| Spec or prompt for Lovable, Bolt, v0, Cursor, Manus, AI Studio, or Dora, Webild, Wix Studio/Spline | `builders.md` |
| "Like Apple / Linear / Stripe", learning from the best | `benchmarks.md` |
| Review or critique | `reviews.md`, `laws.md` |
| UX psychology, flows, onboarding, choices | `laws.md` |
| Accessibility audit | `a11y.md`, `reviews.md` |
| Test, QA, "make sure it's perfect" | `testing.md`, `scoring.md` |
| Score or "get it to 10/10" | `scoring.md` |
| UX copy (buttons, errors, empty states) | `passes.md` §4 |
| Design system audit, documentation, handoff | `reviews.md` |
| Arabic, Hebrew, Persian or Urdu UI | `rtl.md` (wins over the passes) |
| Palette, font pairing, style, chart type or stack rules | the design database (§7) |

## 3. The method (full tier; focused work uses the steps its route needs)

1. **Find the soul** (`soul.md`). Use the product as its person would, with real data. Read its data model, routes, README and copy for its nouns, verbs and voice. Write the soul brief: essence, person (before → after feeling), verbs, world, heartbeat (what is genuinely live), value moment, personality, "never" list. Without this, every later choice defaults to generic. With only a URL, save it with `node scripts/snapshot.mjs <url> out/original.html`.
2. **Direction** (`direction.md`). Turn the brief into the five-line direction (product, character, world, moments, signature) and the soul → layer table (colour meaning, type voice, shape, texture, one motion per verb, copy voice). For a redesign, audit the current screen against the tells. If the redesign changes a live product's look a lot, show the brief and direction and wait for a yes; for a new build, keep going and show them in the report.
3. **Library picks, then plan with intent** (`catalog.md`, `intent.md`). Choose from the catalog index and open only the recipes you pick; write the Library picks table. The library exists because hand-collected, tested material beats what a model invents from scratch, so a pick of "none" needs a named reason. Plan tokens: 4–6 colours, each with one meaning; type roles and scale; spacing; radius; motion personality; one motion per verb. Keep the intent ledger (one line per component: job, form, motion, brief line), then ask whether this plan would fit any similar product, and revise what would. Sketch two or three options for each new section before building, and say why you chose one.
4. **Build in passes** (`passes.md`): spacing → colour → icons → copy → type → layout → details → visuals → motion, each across the whole screen before the next. Keep the product's features, content and order. Build responsive from the first line.
5. **Make it alive** (`alive.md`, rules in `motion.md`): verb motions, a heartbeat only on what is live, instant press and hover response, continuity (shared elements, View Transitions, tweened numbers), one entrance on the value moment, earned delight.
6. **Test** (`testing.md`): 360 to 2560, both themes, reduced motion, keyboard, touch, 200% zoom; data states (empty, one, many, extreme, loading, error, stale); press every control; catch motion mid-flight; audit each component on its own, in both themes and at phone width, with real and awkward data. One full-page screenshot hides broken cards.
7. **Score to ten** (`scoring.md`) from rendered frames, fix, re-score; up to 10 rounds. Report honestly; never inflate.
8. **Report** in the `testing.md` format.

### Two failures people reject on sight (check both on full-tier work)

- **Not responsive at every size.** A layout that stops at 1200px and leaves half of a 2560px screen empty is broken, not restrained. Content width grows in steps (for example 1280 → 1600 at ≥1700px → 1960 at ≥2200px) along with gutters, padding, chart heights and `clamp()` display type. Sidebar apps keep content beside the sidebar or centred in the remaining space. Dense rows (tabs, chips) scroll sideways on phones with the selected item in view. `scripts/shoot.py` flags `emptyBand: FAIL`.
- **Quiet chrome read as a flat screen.** Restraint is a budget, not a ban: hairlines, grey cards and one accent read as unfinished. An app redesign needs a signature moment at the value moment (statement headline, depth from the product's world, key figures set big, real data drawn in), one orchestrated entrance from its verb motions (40–60ms stagger, about 1.5s total), surfaces that answer the pointer on hover-capable devices, charts with a finish, and a dark theme with real depth (near-black tinted toward the accent, a brighter accent). All of it honours reduced motion and keeps contrast. Test: would someone screenshot this to show a friend?

## 4. Bundled tools (full tier; focused when they fit)

Hand checks miss things these catch: on their first run they found big screens broken in the light theme and 13 unlabelled dropdowns every manual check had passed. Run from this skill's folder or with absolute paths, and name each in the report's **Tools used** line with what it found.

- **Design database:** `python3 scripts/search.py "<query>" --domain product|color|typography|chart|ux` plus `--stack <detected stack>`, before planning tokens. Note where you follow or deliberately deviate, and why.
- **Theme picker:** `python3 scripts/theme.py "<soul words>"`, then read the top three themes.
- **Screenshot QA:** `python3 scripts/shoot.py <file-or-url> shots --axe`, once light and once `--dark` (wide, desktop, tablet, phone; overflow, empty band, console and axe). Behind a login, add `--mock '<glob>=<json>'` rather than changing real settings. If `import playwright` fails, make a throwaway venv (`python3 -m venv <scratch>/pw && <scratch>/pw/bin/pip install playwright`); system Chrome avoids a browser download. A screenshot-only fallback is not a test.
- **axe on every page and section**, not just the first screen. axe marks contrast over gradients "incomplete", so also compute every text token on every surface in both themes.
- **Plugins** (21st.dev, Astryx, Hairline): decide per `catalog.md` §9.
- **Unslop audit:** the tells in `direction.md` then the passes, on every redesign and on your own build before scoring.

## 5. Scoring by tier

- **Full:** the complete loop in `scoring.md`: ten criteria scored from frames, a fresh-eye subagent reviewer when available, fix and re-score until all ten are 10 or 10 rounds have run. The final reply carries the score-history table, **Fixed, with values** and **Hostile review**. If nothing can render, score provisionally (`9P`) and say it's unverified.
- **Focused, renderable work:** one round of the ten criteria with a hostile-reviewer list, fix what it finds, re-score once. Report the two rows.
- **Small, questions, and no-code directions:** no scoring table. Check against the quality floor and say what you couldn't verify.

## 6. Decisions already made, and the quality floor

These settle conflicts between the source skills; don't re-debate them.

- **Richness goes in one or two product moments, never the chrome.** Chrome stays quiet: tinted neutrals, one accent on a few percent of the screen. App surfaces stay near-neutral; the world shows through the accent, charts and moments. Landing pages may tint surfaces.
- **Structure is information.** Numbering only for real sequences, mono only for figures and meta, no ALL-CAPS tracked eyebrows, no "A · B · C" meta strings, no "→" on every link, unless it encodes something true.
- **Landing pages start from a real reference** (`examples/` or MotionSites) plus real media, then replace its copy, tokens and tells (`landing.md`).
- **Heroes may break the app rules, once.** Parallax, cursor effects, mega type or a scrubbed video, as the page's single signature, never in chrome or app surfaces. A signature effect is the page's **one orchestrated moment**, chosen because its mechanism acts out what the product does, with a still fallback.
- **Textured backgrounds show the world**: one per page or section, on landing, hero, onboarding and empty states, never behind dense work; text sits on solid cards.
- **Motion answers people.** One orchestrated moment on load (never zero on a redesign), no loops on things that aren't live, ambient motion only for real state. Springs critically damped by default; a little bounce only after a flick or throw. Interruptible beats scripted: animate from the current on-screen value.
- **The soul decides; trends serve it.** View Transitions, scroll-driven animation, shaders and glass only when they express this product.
- **Meaning over decoration.** Every colour has one meaning, every motion a trigger, every element a job. An effect that encodes nothing (a progress bar that's always full) goes.
- **Real content.** Plausible data, no invented claims or features; ask before keeping unverifiable claims such as "10,000+ teams".

**Quality floor** (every tier, every time):

- **No tells:** hue-to-hue gradients, gradient text or glows on chrome · emoji as icons · greeting headlines ("Welcome back, Sam"; name the page or period) · exclamation marks or hype words (supercharge, seamless, unlock, AI-powered) · ALL-CAPS tracked labels · 800–900 heading weights · mixed number formats · `transition: all` or `hover:scale` on cards · off-grid spacing (13px, 22px).
- Text contrast ≥ 4.5:1 (≥ 3:1 for large text, icons and control borders) in both themes, computed, not guessed.
- Visible keyboard focus on everything interactive; tab order matches the visual order; every icon-only button has a label. Status never by colour alone.
- Touch targets ≥ 44×44 (48dp Android), ≥ 8px apart; safe areas respected; inputs ≥ 16px on iOS.
- 4px spacing grid; equal things get equal sizes; icons, labels and numbers align in columns; tabular figures where numbers compare. One icon set, one size and stroke.
- Animate only transform and opacity. Honour `prefers-reduced-motion` (cross-fade instead of slide), and `prefers-reduced-transparency` and `prefers-contrast` where you use glass. Content is visible with scripts off: never ship `opacity:0` that only JavaScript undoes.
- No empty band at 1920 and 2560; no horizontal scroll down to 360 (`overflow-x: clip` on `html` and `body`, never `hidden` or `100vw` widths; `minmax(0, 1fr)` on tracks holding media; `min-width: 0; overflow-wrap: break-word` on display headings). No card inside a card. Empty, loading and error states are designed.
- **Template check:** swap in another product's name. If the screen still fits, push the copy, visual and signature harder.

## 7. Design database (search, don't read)

`scripts/search.py` queries a local database (80 styles, 194 product profiles, 74 font pairings, 141 UX rules, icons, GSAP presets, 25 chart types, 23 stack guides). Each query returns about 500 tokens; never read `data/` directly.

```bash
python3 scripts/search.py "<2-5 words, one intent>" --domain <ux|style|color|typography|google-fonts|product|landing|chart|icons|gsap|react|web>
python3 scripts/search.py "<keyword>" --stack <react|nextjs|vue|svelte|astro|swiftui|react-native|flutter|html-tailwind|shadcn|threejs|...>
python3 scripts/search.py "<product type + keywords>" --design-system [-p "Name"] [--variance 1-10 --motion 1-10 --density 1-10] [--tokens css|dtcg]
```

Check the top result fits the product and platform; retry once with a narrower query; if nothing fits, say the guidance is a fallback. Detect the stack from the project (package.json, pubspec.yaml, Package.swift); never assume it.

Sources, licences and credits: `CREDITS.md`.
