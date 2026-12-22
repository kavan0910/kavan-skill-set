---
name: web-motion-stack
description: The motion, 3D, shader and animated-component stack for websites, in one place. Picks the right tool from the "20 tools to make your website s-tier, not slop" list (Three.js, GSAP, Spline, Rive, Motion, React Three Fiber, Lenis, Lottie, WebGL, shaders, OGL, Theatre.js, React Bits, Aceternity UI, Magic UI, shadcn/ui, PixiJS, p5.js, Babylon.js, Anime.js) for each job, says which companion skill to load, gives tested recipes (smooth scroll on one clock, pinned scroll stories, split-text headings, a lazy three.js hero, a shader backdrop, shared-layout nav pills, border beams) and a QA script. Use for any landing page, portfolio, marketing site or hero that needs scroll motion, 3D, WebGL, page transitions, animated components or "make it feel alive". Pair it with ui-master, which owns the design direction.
---

# Web motion stack

ui-master decides **what the site should feel like** (soul, direction, tokens, scoring). This skill decides **what to build the motion and 3D with**, and how to build it without the usual failures. Use both on every website: ui-master first for the direction, this one when you reach motion, 3D, shaders or animated components.

Source of the tool list: a reel, "20 tools to make your website s-tier not slop" (screenshot shared by the user, 2026-12-22). Tested on a real build: the Software Factory landing page (`factory/console-web/src/overview/`), whose files are named in `references/recipes.md`.

## 1. Pick by the job, one tool per job

Never stack two tools for the same job (GSAP and Anime.js, three.js and Babylon, Lenis and a second smooth scroller).

| Job | Use | Load the companion skill first |
|---|---|---|
| Scroll choreography, pinning, scrub, text splitting, timelines | **GSAP** (ScrollTrigger, SplitText, Flip, Observer; all free) | `gsap-core`, `gsap-scrolltrigger`, `gsap-timeline`, `gsap-plugins`, `gsap-react`, `gsap-performance`, `gsap-utils` |
| Inertial page scroll | **Lenis**, on one clock with GSAP | `gsap-scrolltrigger` |
| Shared-layout moves, springs, gestures, mount/unmount in React (sliding nav pill, switches, accordions) | **Motion** (`motion/react`) | `animate`, `interrupt-ui`, `gestures` |
| A 3D object or scene in code | **Three.js** (default) | `threejs-fundamentals`, then `-geometry`, `-materials`, `-lighting`, `-interaction`, `-animation`, `-performance` |
| The same, in a React app with many 3D components | **React Three Fiber** (+ drei) | `threejs-react-three-fiber` |
| A full-screen shader background or a small 2D/3D effect at low weight | **OGL** (about 29 KB) or a three.js `ShaderMaterial` | `threejs-shaders` |
| WebGL itself, GLSL fragment and vertex shaders | via OGL, three.js or Pixi; never hand-roll the context | `threejs-shaders`, `threejs-postprocessing` |
| Compressed models and textures | glTF + Draco/meshopt + KTX2 | `threejs-asset-pipeline`, `threejs-loaders` |
| Scenes designed in an editor and embedded | **Spline** (`@splinetool/react-spline`) | needs a `.splinecode` the user makes |
| Interactive vector animation with state machines (toggles, characters, loaders) | **Rive** (`@rive-app/react-canvas`) | needs a `.riv` the user makes |
| After Effects style icon and illustration loops | **Lottie** (`lottie-web`, `@lottiefiles/dotlottie-react`) | needs a `.json` or `.lottie` file |
| Timelines a designer edits visually, synced to 3D or DOM | **Theatre.js** | only when a person will tune the timeline in its studio |
| Ready-made animated React components to adapt | **React Bits**, **Aceternity UI**, **Magic UI** | check each against the quality floor (see §3) |
| Accessible UI primitives (dialog, menu, tabs, accordion) | **shadcn/ui** (Radix) | for app screens more than marketing pages |
| Pointer-reactive line figure as a product moment | **Hairline** (`@lucasmarkes/hairline`), see ui-master `libraries.md` | none |
| 2D sprites, particles, game-like canvas | **PixiJS** | only if the page is a game or a particle art piece |
| Generative art on a canvas | **p5.js** | only if the page is creative coding |
| A different full 3D engine (scene editor, physics, game) | **Babylon.js** | only for game-like products; three.js otherwise |
| Light tweening when GSAP is not on the page | **Anime.js** | never alongside GSAP |

Full table with install lines, weight, licences and "used / not used on the reference build" is in `references/tools.md`.

## 2. How to use this skill

1. Read the soul brief and plan from ui-master (method steps 1 to 3).
2. In the **Library picks** table, add a **Motion stack** block: for each job above that the page needs, name the tool you chose and why, and for every row you skipped write one line (for example "Spline: no authored scene").
3. Load the companion skills named in §1 before writing code with that tool.
4. Build from `references/recipes.md`. Each recipe is tested and carries the failure modes found in practice. Do not improvise a pinned story, a Lenis setup or a three.js lifecycle.
5. Run `python3 scripts/qa.py <url>` before scoring (see §4). Fix what it reports.
6. In the final report, add a **Motion stack used** line: tools and skills actually loaded, tools skipped with a reason, and the qa.py result.

## 3. The quality floor still wins

A library effect that breaks a rule is a tell (ui-master `SKILL.md` and `direction.md`). In particular:

- Animate transform, opacity, clip-path and filters only. Never width, height, top or left.
- Everything has a `prefers-reduced-motion` branch that shows the finished page: use `gsap.matchMedia()`, Motion's `MotionConfig reducedMotion="user"`, and skip Lenis.
- Content is visible without JavaScript. Reveals start from the visible state and JS adds the hidden state.
- 3D and shaders: lazy-load after first paint, cap DPR at 1.75 to 2, pause off screen and in a hidden tab, fall back to a still for save-data, no WebGL and weak touch devices. The DOM stays the truth (headline, copy, controls), the canvas is `aria-hidden` with a visually hidden caption.
- Pointer effects only on `(hover: hover) and (pointer: fine)`. Touch gets press feedback.
- Copy-paste component libraries (React Bits, Aceternity, Magic UI): swap their colours and fonts for the project's tokens, remove default glows and gradients, add the reduced-motion branch, and never redistribute the components inside a skill or template pack (React Bits is MIT plus Commons Clause).
- Don't pile effects up. One signature, two or three supporting effects with different mechanisms, quiet chrome. Count motion layers with `ui-master/references/motion-system.md`.

## 4. QA, always

```bash
python3 ~/.claude/skills/web-motion-stack/scripts/qa.py http://127.0.0.1:5174/
```

It creates its own Python venv on first run, then: shoots the page at 2560, 1440, 768 and 390 in both themes with axe (via ui-master `shoot.py`), runs the Impeccable slop detector on the URL, measures frame rate and long frames while scrolling, loads the page with reduced motion and reports anything still hidden, and lists console errors. It prints one summary and exits non-zero on any axe violation, console error, horizontal overflow or hidden content under reduced motion. Add `--src <dir>` to also scan source files with Impeccable.

## 5. Where the other material is

- `references/tools.md`: the 20 tools, per tool.
- `references/recipes.md`: tested code and the gotchas.
- ui-master: `libraries.md`, `signature-effects.md`, `hero-reveals.md`, `techniques/`, `motion-system.md`, `scoring.md`.
