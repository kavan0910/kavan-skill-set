---
name: ui-master
description: One skill for all UI and UX work: design, build or redesign a page, app screen, dashboard or component. Award-level landing pages, heroes and portfolios built from a real reference with real media; interactive "living subject" heroes (gaze-follow, hover reveal, scroll journeys, turntables, sound) and portfolio galleries; prompts for Lovable, Bolt, v0 or Cursor. Also "unslop" requests and UI that looks AI-made. Covers reviews, WCAG audits, motion and springs, type, color, spacing, layout, icons, UX copy, design systems, handoff specs, screenshot QA, the Laws of UX. Includes three.js and matter.js signature effects, 58 hero techniques (video loops, liquid glass, scroll stages, split text, 3D models), GSAP, Lenis and React Bits rules, and textured backgrounds (felt, fluted glass, grainy gradients, halftone, dither, paper, contour lines, ASCII and more). Use it whenever a task changes how something looks, moves, reads or is interacted with.
---

# UI Master

**The one rule: shape the UI around the product it shows, not around the model that built it.** AI-made UI gives itself away through defaults no one chose:
- even rhythm everywhere
- the same type scale on every product
- effects spread over the chrome

A good screen could only belong to this product. Everything below serves that rule. When the user's brief names a look, the brief wins.

## Route the request

Do only the steps the request needs. Read a reference file only when its row applies.

| Request | Do | Load |
|---|---|---|
| Build a new app screen, dashboard or component | Direction → plan → build → verify | `direction.md`, then `passes.md` |
| Build a landing page, hero, portfolio or marketing site (new or redesign) | Direction → pick a real reference → make it theirs → build → jury review | `landing.md` (+ `conversion.md` for a full page or its copy), then `techniques/INDEX.md` for any effect |
| A hero people remember and share, an interactive or "award-level" site, a creative portfolio or works gallery, tactile light product UI | One subject, one verb, quiet chrome; asset pipeline; sound; gallery shell | `living-subject.md` (with `landing.md`) |
| A prompt or spec for Lovable, Bolt, v0, Cursor, Manus or AI Studio | Landing steps 1–3, then the spec template | `builders.md` |
| Redesign, unslop, "make it look less AI" | Audit → decide how much to change → direction → passes → verify | `direction.md` (tells), `passes.md` |
| Review or critique a design | Critique format; name the UX law each problem breaks | `reviews.md`, `laws.md` |
| UX psychology: why a layout works, grouping, choices, defaults, onboarding, progress, flows | The 20 Laws of UX as checkable rules | `laws.md` |
| Accessibility audit | WCAG pass and audit format | `a11y.md`, `reviews.md` |
| Motion, animation, gestures, sheets, drag, springs; hover lifts, ripples and cursor- or pointer-reactive effects | Motion rules (pointer-reactive section for hover and cursor effects) | `motion.md` |
| A specific hero technique: background video, loops, scrims, liquid glass, premium buttons, split or scramble text, scroll stages, stacking cards, marquees, carousels, 3D model, shader backdrop | Take the tested recipe; don't improvise | `techniques/INDEX.md` |
| Smooth scroll, GSAP timelines or ScrollTrigger, SplitText, Flip, Vanta backgrounds, React Bits components; a ready component (21st.dev), a component system (Astryx) or a pointer-reactive line figure (Hairline) | Pick the library by the job; check each effect against the floor | `libraries.md` |
| A signature hero effect, a "wow" moment, or one of: particle scatter, blueprint reveal, gravity page, exploded view, jelly scroll, page road, flavor spin, photo tunnel, spiral gallery, letter portal | Choose the effect from the product, then build it with a still fallback | `signature-effects.md`, then `motion.md` |
| A textured background, or a design that feels "flat": felt, fluted glass, thermal gradients, water ripples, speckled graphite, single-hue landscapes, blueprint grids, halftone, grainy gradients, grass, dithered images, paper, contour lines, cloud sky, pixel mosaics, lens distortion, stippled gradients, square-dot grids, blurred photos, iridescent shapes, impressionist paintings, ASCII | Choose the background from the product's world, then build it with plain cards on top | `backgrounds.md` |
| UX copy: buttons, errors, empty states | Copy rules (the Copy pass) | `passes.md` §4 |
| Design system: audit, document, extend; handoff spec | Templates | `reviews.md` |
| Arabic, Hebrew, Persian or Urdu UI | RTL rules (they win over the passes) | `rtl.md` |
| Need a palette, font pairing, style, chart type or stack rules | Search the database (below) | none |

## The method

1. **See it first.** Find the files that render the screen. Run it and screenshot it so you judge what people see, not only the code. If you only have a live URL, save it with `node scripts/snapshot.mjs <url> out/original.html` (add `--dark` or `--light`). If you only have a screenshot, rebuild it as one static HTML file first.
2. **Direction before pixels.** Write the five-line direction from `direction.md`: product, character, world, moments, signature. Derive it from what the product does and who uses it, never from trends. For a redesign, show the audit and the direction and wait for a yes before editing, unless the user said "just do it".
3. **Plan the tokens.** 4–6 named colours, type roles and scale, spacing scale, radius, one easing curve. Then ask: would I produce this same plan for any similar product? Revise whatever would, and say what you changed.
4. **Build in passes.** The order is spacing → color → icons → copy → type → layout → details → visuals → motion (`passes.md`). Each law in `laws.md` names the pass where it is checked. Finish each pass across the whole screen before starting the next. Keep the product's features, content and section order.
5. **Verify.** Render and screenshot both themes, desktop and phone (at most three render rounds). `python3 scripts/shoot.py <file-or-url> shots/` takes desktop, mobile and first-paint shots and prints a QA report (console errors, failed requests, overflow, fonts, media). For motion, capture a few frames over time or a short video. Then run the quality floor below and the template check.
6. **Report.** Give the direction, what changed per pass, what you checked and how, and what you didn't check.

## Decisions that are already made

These settle conflicts between the source skills, so don't re-debate them:
- **Richness goes in one or two product moments, never in the chrome.** Chrome stays quiet: tinted neutrals, one accent covering a few percent of the screen.
- **App surfaces stay near-neutral.** The world shows through the accent, the charts and the moments. Landing pages may tint their surfaces.
- **Structure is information.** Numbering only for real sequences. Mono only for figures and meta. No ALL-CAPS tracked eyebrows, no "A · B · C" meta strings, no "→" on every link. Use one of these only when it encodes something true for this product.
- **Landing pages start from a real reference.** A finished design (MotionSites MCP or `examples/`) plus real media beats a blank page. Keep its structure and precision; replace its copy, tokens and tells (`landing.md`).
- **Heroes may break the app rules, once.** Parallax, cursor effects, mega type or a scrubbed video are allowed as the page's single signature on a landing page. They are never allowed in chrome or on app surfaces.
- **Signature effects are the one moment.** For a landing page, pick the effect from `signature-effects.md` (or a hero technique from `techniques/`) whose mechanism acts out what the product does, and use at most one per page. The user can name one; otherwise choose it yourself and say why. Server-rendered HTML shows a still, and slow phones keep it.
- **Textured backgrounds show the world.** Pick the one from `backgrounds.md` that is the product's own material, building it from real data where you can. Use one per page or section, on landing, hero, onboarding and empty states, never behind dense app work. Text sits on solid cards or is measured against the busiest point.
- **Motion answers people.** At most one orchestrated moment on load. No loops on things that aren't live. Ambient motion only when it carries real state.
- **Springs: no overshoot by default** (critically damped). Allow a little bounce only after a gesture that carried momentum, such as a flick or a throw.
- **Interruptible beats scripted** for anything a person can touch. Animate from the current on-screen value.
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
- Responsive to 360px with no horizontal scroll: `overflow-x: clip` on `html` and `body` (never `hidden`, never `100vw` widths), `minmax(0, 1fr)` on grid tracks that hold media, and `min-width: 0; overflow-wrap: break-word` on display headings. No card inside a card. Empty, loading and error states are designed, not left blank.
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
