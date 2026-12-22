# Animation libraries: Lenis, GSAP, Vanta, React Bits

> **The full 20-tool motion and 3D stack (Three.js, GSAP, Spline, Rive, Motion, React Three Fiber, Lenis, Lottie, WebGL, shaders, OGL, Theatre.js, React Bits, Aceternity UI, Magic UI, shadcn/ui, PixiJS, p5.js, Babylon.js, Anime.js) lives in the `web-motion-stack` skill: `~/.claude/skills/web-motion-stack/`. Load it with the Skill tool on every website with motion. This file keeps the quality-floor view of Lenis, GSAP, Vanta and React Bits; that skill picks the tool per job, gives tested recipes and a QA script.**

Four free GitHub libraries cover most premium web motion. Pick by the job, not by the demo, and run every result through the quality floor in `SKILL.md`. A library effect that breaks a rule is still a tell.

| Job | Use | Not for |
|---|---|---|
| Smooth, inertial page scroll | **Lenis** | Apps, dashboards, long forms, anything with nested scroll areas |
| Timelines, scroll choreography, text splitting, FLIP layout moves, SVG morphs, drag | **GSAP** | A single hover or fade (CSS does that) |
| An animated 3D background in minutes | **Vanta** (prototypes only) | Production heroes (build your own, see below) |
| Ready-made animated React components | **React Bits** | Copying in unchanged; check each one against the floor |

Don't stack them for the same job: Lenis scroll plus GSAP ScrollSmoother, or a React Bits background behind a Vanta one, never both.

## Lenis: smooth scroll

[darkroomengineering/lenis](https://github.com/darkroomengineering/lenis), MIT, actively maintained.
- **When:** editorial, portfolio and cinematic landing pages where scroll drives the story (scroll stages, scrubbed video, parallax columns in `techniques/scroll.md`).
- **Never** on app surfaces. People expect native scroll there, and smoothing makes dense content feel laggy.
- Settings: keep the defaults (lerp about 0.1). Never make the page feel heavy, because heavy reads as broken.
- Accessibility: don't initialise Lenis under `prefers-reduced-motion: reduce`. Keep native keyboard, anchor-link and find-in-page behaviour working. Add `data-lenis-prevent` on modals, menus and any inner scroll area.
- Include its CSS (`lenis/dist/lenis.css`) so `html.lenis` sizing is correct.
- With GSAP, drive both from one clock:
```js
const lenis = new Lenis({ autoRaf: false });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
```

## GSAP: the animation engine

[greensock/GSAP](https://github.com/greensock/GSAP). Since Webflow's acquisition it is 100% free, including every former paid plugin, even for commercial use.
- **Plugins worth knowing:** ScrollTrigger (scroll-linked timelines, pinning, scrub), SplitText (lines, words and characters, now with masking and screen-reader-safe output), Flip (animate layout changes), Observer (unified wheel, touch and pointer input), MorphSVG, MotionPath, Draggable. Register each with `gsap.registerPlugin(...)`.
- **Version:** pin a current 3.x release (3.13 or later has the free plugins and the rewritten SplitText). Older pins in `techniques/` (`gsap@3.12.5`) work but lack those.
- **Official GSAP skills (companion, load before writing GSAP):** `greensock/gsap-skills` (gsap-core, -timeline, -scrolltrigger, -plugins, -react, -frameworks, -performance, -utils) teach the current API, because models often write old GSAP that silently breaks. Install with `npx skills add greensock/gsap-skills`. For three.js, the companion is `cloudai-x/threejs-skills` (see `website-kit.md`).
- **Presets:** `python3 scripts/search.py "<intent>" --domain gsap` returns tuned durations, eases and snippets from the database. Use it before writing tweens by hand.
- **Rules:**
  - Animate transforms and opacity only (the floor).
  - Use `gsap.matchMedia()` for breakpoints and for `(prefers-reduced-motion: reduce)`; the reduced branch shows the end state.
  - In React, use `useGSAP()` from `@gsap/react` (or `gsap.context()`) so everything is reverted on unmount.
  - Interruptible beats scripted: for anything a person touches, tween from the current value (`overwrite: 'auto'`) and never queue full timelines on hover.
  - SplitText headlines: split once, revert after the entrance, and keep the real text in the DOM.

## Vanta: animated 3D backgrounds

[tengbao/vanta](https://github.com/tengbao/vanta), MIT. Effects include waves, fog, clouds, birds, net, cells, globe, halo, rings, dots, topology and trunk, on three.js or p5.js.
- **Status:** not updated since early 2024 and tied to an old three.js (r134). Fine for a prototype or a quick concept; risky for production.
- **For production,** build the same idea yourself: `backgrounds.md` (contour lines for *topology*, water for *waves*, cloud sky for *clouds*) or the shader backdrop in `techniques/3d-and-webgl.md` §2. You control weight, palette and pausing.
- **If you ship it anyway:**
  - only when the effect *is* the product's world (topology for a mapping product, birds for an outdoor brand), never as generic "tech" decoration;
  - colours from the token ramp, slow speeds;
  - text on a solid card or measured contrast;
  - call `effect.destroy()` on unmount, pause when off-screen, and show a still under reduced motion, save-data or no WebGL (the engineering rules in `signature-effects.md` §3).

## React Bits: animated React components

[DavidHDev/react-bits](https://github.com/DavidHDev/react-bits): 100+ components in five groups (text animations, animations, components, backgrounds, micro-interactions), each in JS/TS and CSS/Tailwind variants.
- **Licence: MIT + Commons Clause.** Use it in any app, site or product, including commercial ones. Never resell or redistribute the components themselves (alone, bundled or ported). That means **don't copy them into this skill, a template pack or a component kit**. Copy each one into the user's project as needed, from the site or the CLI command it gives.
- **Treat each component as a starting point:** swap its colours and fonts for the project's tokens, remove default glows, and add a reduced-motion branch where missing.

**Which ones fit the rules:**

| Fits (use when the job matches) | Only as the page's one signature, matched to the world | Never as chrome (classic AI tells) |
|---|---|---|
| SplitText, BlurText, TextType (one hero entrance); CountUp (numbers that really change); ScrollReveal, AnimatedContent, FadeContent (section reveals); Stepper, Masonry, Dock, Carousel; micro-interactions such as SpringCheck, HoldButton, SwipeRow and SwipeToast (check them against `motion.md`'s spring and gesture rules) | Dither, DotGrid, Topography, Iridescence, GradientASCII, Grainient (these match `backgrounds.md` entries); CircularGallery, DomeGallery, ModelViewer, ScrollStack; TextPressure, VariableProximity; ImageTrail | Aurora and SoftAurora, Particles, Galaxy, Hyperspeed, Orb, Plasma, LightRays, BlobCursor, SplashCursor, GlowCursor, ClickSpark, GradientText, ShinyText, GlitchText, StarBorder, ElectricBorder, BorderGlow |

The right column is exactly what `direction.md` lists as tells: glows, gradient text, orbs and cursor effects with no meaning. Use one only if the brief explicitly asks for it.

## Components, design systems and figures (sources, not substitutes for direction)

| Need | Use | Rules |
|---|---|---|
| A ready React/Tailwind component to adapt (pricing table, command menu, hero block) | **21st.dev MCP** ([21st-dev/magic-mcp](https://github.com/21st-dev/magic-mcp), ISC; `npx @21st-dev/cli@latest init --client claude`, needs a 21st.dev API key) | Search it before hand-building a common component. Then restyle it to the project's tokens, strip default glows and gradients, and run it through the floor. Never paste a component unchanged. |
| A full, themable component system for app UI (React 19+) | **Astryx** ([meta/astryx](https://github.com/meta/astryx), MIT, beta; 150+ accessible components; `npx @astryxdesign/cli init` writes its agent guide into CLAUDE.md or AGENTS.md) | Choose it for an app or dashboard that needs breadth and accessibility fast. Theme it through its CSS custom properties from your direction's tokens, never its default look. Don't mix it with a second component system. |
| A pointer-reactive line figure as a product moment (developer tools, infra, hardware: terminal, commit graph, rack, keyboard, phone exploded view) | **Hairline** ([lucasmarkes/hairline](https://github.com/lucasmarkes/hairline), MIT; `npm i @lucasmarkes/hairline`, no dependencies; 33 figures, React or any DOM) | One figure per screen, as the moment, picked from what the product actually is. Theme its six `--hairline-*` variables from the ramp, and set `label` for its accessible name. Its rules are in `motion.md` (pointer-reactive figures). |
| An interactive 3D scene designed visually (the product, an object, a character) that a code build embeds | **Spline** ([spline.design](https://spline.design); web: `<spline-viewer url="…/scene.splinecode">` from `@splinetool/viewer`, React `@splinetool/react-spline`, or `@splinetool/runtime` on a canvas) | One scene, as the page's signature, from the product's world. The viewer script alone is about 3.6MB (measured 2026-12-04), so load the script and the scene only when the section nears the viewport (`IntersectionObserver` plus a dynamic `import()`), and show a poster image until it's ready. Pause it off-screen, and show the poster under reduced motion, save-data or no WebGL, and on low-end phones. Keep the scene file small (aim for under about 2MB) with few lights. Take its materials from the tokens. Give every interaction a button or keyboard path. |

**Hallmark** ([Nutlope/hallmark](https://github.com/Nutlope/hallmark), MIT) is a complete design skill of its own, built around themes it deals. Don't install it alongside this one, because two design skills compete for every UI request. Its floor rules that add to this skill (content visible without scripts, `overflow-x: clip`, `minmax(0, 1fr)` tracks, no card inside a card, the 1280×800 fold, the wide-screen cap) are folded into `SKILL.md` and `landing.md`.

---
Source: the four repositories featured in a reel by Fiona (@fifbuilds, 2026-09-20). Licences and status checked on GitHub on 2026-11-30: Lenis MIT (v1.3.29), GSAP free under its standard licence, Vanta MIT (last push 2024-03), React Bits MIT + Commons Clause. Component, system and figure sources are from a reel by @agi_point (2026-12-02); 21st.dev MCP (ISC), Astryx (MIT, beta), Hairline (MIT) and Hallmark (MIT) were checked on GitHub on 2026-12-03.
