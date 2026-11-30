# Animation libraries: Lenis, GSAP, Vanta, React Bits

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

---
Source: the four repositories featured in a reel by Fiona (@fifbuilds, 2026-09-20). Licences and status checked on GitHub on 2026-11-30: Lenis MIT (v1.3.29), GSAP free under its standard licence, Vanta MIT (last push 2024-03), React Bits MIT + Commons Clause.
