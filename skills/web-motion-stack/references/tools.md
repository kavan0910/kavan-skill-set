# The 20 tools, per tool

Source: "20 tools to make your website s-tier not slop" (reel screenshot). Status column = what the Software Factory landing page (the reference build) did with it. Licences and weights are from memory of the public projects; check the repo before you ship.

| # | Tool | What it is | Use it when | Do not use it when | Install | Reference build |
|---|---|---|---|---|---|---|
| 1 | **Three.js** | The standard WebGL 3D engine | A 3D object or scene in code, a hero model, a staircase, a product | A 3D thing you can fake with CSS transforms | `npm i three` (`@types/three`) | **Used**: the hero staircase (`Line3D.tsx`) |
| 2 | **GSAP** | Animation engine. Free including ScrollTrigger, SplitText, Flip, Observer, MotionPath | Scroll choreography, pinning, scrub, split text, timelines | One hover or fade (CSS) | `npm i gsap @gsap/react` | **Used**: ScrollTrigger, SplitText, quickTo, matchMedia |
| 3 | **Spline** | Visual 3D editor with a web runtime | The user has a designed scene (`.splinecode`) to embed | You have no authored scene | `npm i @splinetool/react-spline` | Not used: no authored scene; three.js built in code |
| 4 | **Rive** | Interactive vector animation with state machines | A character, toggle or loader that reacts to state | You have no `.riv` file | `npm i @rive-app/react-canvas` | Not used: no authored file |
| 5 | **Motion** (motion.dev, formerly Framer Motion) | Springs, gestures, layout animation, mount/unmount | Shared-layout moves (a pill gliding between links), accordions, switches, page transitions in React | Long scroll timelines (GSAP) | `npm i motion` then `import { motion } from 'motion/react'` | **Used**: nav pill and guardrail switch via `layoutId` |
| 6 | **React Three Fiber** | three.js as React components (+ drei helpers) | A React app with several 3D components and state-driven scenes | One imperative hero (plain three.js is lighter) | `npm i @react-three/fiber @react-three/drei` | Not used: one imperative scene |
| 7 | **Lenis** | Smooth inertial scroll | Editorial, portfolio and cinematic marketing pages | Apps, dashboards, nested scrollers | `npm i lenis` | **Used**: on one clock with GSAP |
| 8 | **Lottie** | After Effects animations as JSON | Icon and illustration loops authored in AE | You have no file | `npm i lottie-web` or `@lottiefiles/dotlottie-react` | Not used: no authored file |
| 9 | **WebGL** | The browser API under all of this | Never directly: go through three.js, OGL or Pixi | Hand-written contexts | built in | Used through three.js and OGL |
| 10 | **Shaders (GLSL)** | Programs that run per pixel or vertex | Flowing backgrounds, distortion, glass, grain | Anything CSS can do | via OGL or `ShaderMaterial` | **Used**: hero backdrop (`Aurora.tsx`) |
| 11 | **OGL** | Tiny WebGL library (about 29 KB) | A full-screen shader or a light 3D effect | A big scene with models and lighting (three.js) | `npm i ogl` | **Used**: the shader backdrop |
| 12 | **Theatre.js** | Animation sequencing with a visual studio | A designer will edit timelines by hand, synced to 3D or DOM | Code-only choreography (GSAP) | `npm i @theatre/core @theatre/studio` | Not used: GSAP timelines cover it |
| 13 | **React Bits** | 100+ copy-paste animated React components (MIT + Commons Clause) | SplitText, BlurText, CountUp, ScrollReveal, backgrounds; adapt to tokens | Chrome effects (glows, cursor gimmicks) | copy from the site or its CLI | **Idea used**: BlurText and CountUp written by hand |
| 14 | **Aceternity UI** | Copy-paste animated components (Tailwind + Motion) | Hero blocks, cards, spotlight and beam effects | A page that already has a design system | copy from the site | Not used |
| 15 | **Magic UI** | Animated components (Tailwind + Motion): marquee, border beam, number ticker | Marquees, beams, tickers | Same | copy from the site | **Idea used**: border beam, marquee |
| 16 | **shadcn/ui** | Accessible primitives (Radix) copied into your repo | Dialogs, menus, tabs, accordions in an app | A marketing page with native `<details>` | `npx shadcn@latest init` | Not used |
| 17 | **PixiJS** | 2D WebGL renderer | Sprites, particles, 2D games | 3D, or simple effects | `npm i pixi.js` | Not used |
| 18 | **p5.js** | Creative-coding canvas | Generative art pieces | Product sites | `npm i p5` | Not used |
| 19 | **Babylon.js** | Full 3D engine with editor, physics | Game-like products, heavy scenes | Marketing heroes (three.js is lighter) | `npm i @babylonjs/core` | Not used |
| 20 | **Anime.js** | Light tweening library | Small pages without GSAP | Alongside GSAP | `npm i animejs` | Not used |

Also from ui-master, used with this stack: **Hairline** (`@lucasmarkes/hairline`, pointer-reactive line figures; the reference build used `Sieve` and `Vault`), **Vanta** (prototypes only), **Meng To's catalogue** and **threeui.com** (ready 3D sections).

## Combinations that work

- Marketing page: Lenis + GSAP (ScrollTrigger, SplitText) + one three.js or OGL signature + Motion for the header and switches.
- React app landing: the same, with R3F if there are several 3D components.
- Portfolio with authored assets: Spline or Rive or Lottie for the asset, GSAP for the page.
- Prototype fast: Vanta or React Bits backgrounds, then replace with your own shader before shipping.

## Combinations that do not

- GSAP + Anime.js, Lenis + GSAP ScrollSmoother, three.js + Babylon on one page.
- Two backgrounds (Vanta + a shader).
- A copy-paste library's default colours, glows and gradient text left in.
