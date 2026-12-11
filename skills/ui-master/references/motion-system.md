# The website motion system (required for every website, landing page, portfolio and marketing site)

Real feedback: "the sites are good but there is very less animation… visual effects are the core of any modern website, so that is missing." On the web, motion and effects aren't decoration added at the end. They're how a premium site feels alive, guides the eye and tells the story while the visitor scrolls. A website with one entrance and static sections reads as a template, however good its type and colour.

So **on websites, motion is a full design layer, planned with the tokens and built with the same care as the layout.** App screens and dashboards keep the restraint rules in `alive.md` and `motion.md`, because people work in them for hours and motion there must answer a state. The difference is the surface, not taste.

## Contents
1. The six layers (all required) · 2. Motion inventory (plan and report) · 3. Engine and defaults · 4. Choosing effects from the product's world · 5. Performance and accessibility floor · 6. Verify

## 1. The six layers (all required)

| Layer | What it means | Minimum | Where to take it from |
|---|---|---|---|
| **1. Hero signature** | The opening the visitor remembers: an intro or opening reveal plus a hero that moves, either interactive (pointer, drag) or scroll-driven | one, from the product's world | `hero-reveals.md`, `signature-effects.md`, `living-subject.md`, `mengto-catalog.md`, threeui.com |
| **2. Section entrances** | Every section arrives with choreography, not a plain fade: split-line or word reveals on headings, masked or clip-path image reveals, staggered items (40–80ms) | every section | `techniques/type-and-text-motion.md`, `techniques/scroll.md` §1, Emil's `choreograph` skill |
| **3. Scroll-linked story** | Motion tied to scroll position: parallax depth layers, a pinned section whose content changes while it holds, scrubbed sequences (image, SVG, 3D or video), horizontal scroll, sticky stacking cards, counters, progress lines that draw | at least one pinned or scrubbed story moment, and scroll-linked depth or progress in at least half the sections | `techniques/scroll.md`, `techniques/video-and-media.md`, GSAP skills (`gsap-scrolltrigger`) |
| **4. Pointer layer** | The page answers the cursor: magnetic primary buttons, cursor-following light or tilt on cards and media, hover reveals on images, a custom cursor only if it carries meaning | buttons, cards and media on hover-capable devices | `techniques/depth-and-interaction.md`, `techniques/surfaces-and-buttons.md`, `motion.md` § pointer-reactive |
| **5. Atmosphere** | A living background drawn from the product's world: shader gradient, particles, drifting grain, water, light, slow 3D, ambient video | one, behind the hero or a story section | `backgrounds.md`, `techniques/3d-and-webgl.md`, threejs skills |
| **6. Micro-interactions** | Every control responds: press, hover, focus, toggles, form validation, add-to-basket, menu open, copy confirmation, number tweens, page or section transitions | every interactive element | Emil's `animate`, `gestures`, `interrupt-ui` skills; `alive.md` |

A supporting signature effect may also appear in up to two story sections, besides the hero. Each one must act out something the product does, and no two may use the same mechanism.

## 2. Motion inventory (plan and report)

Write this table in the plan (method step 3), build to it, and include it in the report with a frame for each row:

| Section | Entrance | Scroll-linked | Pointer | Atmosphere / signature |
|---|---|---|---|---|
| Hero | wordmark mask reveal, 900ms | hero image parallax 0.3× | magnetic CTA | sea shader behind |
| … | … | … | … | … |

A section with an empty Entrance cell, or a page where fewer than half the rows have a Scroll-linked effect, isn't finished.

## 3. Engine and defaults

- **Engine:** GSAP with ScrollTrigger for scroll choreography, plus Lenis smooth scroll on editorial and marketing pages (`libraries.md` for the one-clock setup). Load the **GSAP skills** before writing it. Use CSS scroll-driven animations (`animation-timeline: view()`) for simple reveals when there's no GSAP on the page. Three.js (with the **Three.js skills**) or a ThreeUI section for real 3D.
- **Timing defaults:** entrances 600–900ms; micro-interactions 120–220ms; stagger 40–80ms; scrubbed sections map to 100–300vh of scroll.
- **Curves:** entrances `expo.out` or `cubic-bezier(0.16, 1, 0.3, 1)`; scrubbed motion `none` (linear, the scroll is the easing); pointer follow with a lerp of 0.1–0.15; springs critically damped unless a gesture threw it.
- **Distances:** reveal travel 24–64px, masked lines 100% of their height, parallax 0.1×–0.4× of scroll.
- Prefer one shared timeline per section over many independent tweens, so the section reads as one gesture.

## 4. Choosing effects from the product's world

Richness doesn't mean random effects. Pick each one so its *mechanism* says something true. For a salt maker: crystals forming as a heading resolves, a tide line that draws as you scroll, flakes settling on the pointer, water parallax under the product. For a deploy tool: a pipeline that lights stage by stage as the section pins. Write one line per effect in the inventory: effect → what it says about the product. An effect you can't justify that way gets swapped, not dropped: the layer is still required.

## 5. Performance and accessibility floor

- Animate transform, opacity, clip-path and filters only; never layout properties. Hold 60fps on a mid-range laptop and a recent phone, and check frames mid-scroll.
- Pause canvas, WebGL and video off-screen (`IntersectionObserver`), and cap device pixel ratio at 2.
- Content is visible without JavaScript: reveals start from the visible state and JavaScript adds the start state (`hero-reveals.md` harness).
- `prefers-reduced-motion: reduce` swaps every layer for its calm version: no parallax, no scrub, no smooth scroll and no pointer follow. Entrances become short fades and the end states show. The page must still be complete and beautiful.
- On touch devices, the pointer layer becomes press and tap feedback; heavy 3D gets a poster image on low-end phones and save-data.

## 6. Verify

- Record or capture frames at 10 evenly spaced scroll positions on desktop and phone. Each one should show something in motion or freshly arrived. A static stretch longer than one screen is a finding.
- Capture each pinned or scrubbed section at its start, middle and end.
- Hover every button, card and image, and capture the pointer layer.
- Repeat with reduced motion on, and confirm the calm version is complete.
- Score it under criterion 7 in `scoring.md`.
