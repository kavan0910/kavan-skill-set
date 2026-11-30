---
name: ui-master
description: One skill for all UI and UX work. Use it to design or build a page, app screen, dashboard or component, or redesign one. Also for "unslop" requests, or UI that looks AI-made or templated. Covers reviews and critiques, accessibility audits (WCAG), motion, animation, gestures and springs (Apple-style fluid interfaces), typography, color, spacing, layout, icons, UX copy, design systems and tokens, and developer handoff specs. Also signature hero effects in three.js or matter.js: particle scatter, blueprint/liquid reveal, gravity page, exploded view, jelly scroll, page road, flavor spin, photo tunnel, spiral gallery, letter portal. Also textured backgrounds that make designs less flat (felt, fluted glass, thermal or grainy gradients, water, graphite, blueprint grids, halftone, dither, paper, contour lines, sky, mosaics, stipple, dot grids, iridescence, paintings, ASCII). Use it whenever a task changes how something looks, moves, reads or is interacted with.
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
| Build a new page, screen or component | Direction → plan → build → verify | `direction.md`, then `passes.md` |
| Redesign, unslop, "make it look less AI" | Audit → decide how much to change → direction → passes → verify | `direction.md` (tells), `passes.md` |
| Review or critique a design | Critique format | `reviews.md` |
| Accessibility audit | WCAG pass and audit format | `a11y.md`, `reviews.md` |
| Motion, animation, gestures, sheets, drag, springs | Motion rules | `motion.md` |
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
4. **Build in passes.** The order is spacing → color → icons → copy → type → layout → details → visuals → motion (`passes.md`). Finish each pass across the whole screen before starting the next. Keep the product's features, content and section order.
5. **Verify.** Render and screenshot both themes, desktop and phone (at most three render rounds). For motion, capture a few frames over time or a short video. Then run the quality floor below and the template check.
6. **Report.** Give the direction, what changed per pass, what you checked and how, and what you didn't check.

## Decisions that are already made

These settle conflicts between the source skills, so don't re-debate them:
- **Richness goes in one or two product moments, never in the chrome.** Chrome stays quiet: tinted neutrals, one accent covering a few percent of the screen.
- **App surfaces stay near-neutral.** The world shows through the accent, the charts and the moments. Landing pages may tint their surfaces.
- **Structure is information.** Numbering only for real sequences. Mono only for figures and meta. No ALL-CAPS tracked eyebrows, no "A · B · C" meta strings, no "→" on every link. Use one of these only when it encodes something true for this product.
- **Signature effects are the one moment.** For a landing page, pick the effect from `signature-effects.md` whose mechanism acts out what the product does, and use at most one per page. The user can name one; otherwise choose it yourself and say why. Server-rendered HTML shows a still, and slow phones keep it.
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
- Animate only transform and opacity. Honour `prefers-reduced-motion` (cross-fade instead of slide), and `prefers-reduced-transparency` and `prefers-contrast` where you use glass.
- Responsive to 360px with no horizontal scroll. Empty, loading and error states are designed, not left blank.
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
