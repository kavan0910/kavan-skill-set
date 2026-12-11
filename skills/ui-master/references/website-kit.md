# The website kit: designer, animator, library (required for every website build)

Source: Joanna Stoffregen's guide "9 Claude skills for websites that don't look AI-made" (LabsBit AI, links checked 2026-12-08), shared by the user on 2026-12-10. It's restated here in this skill's own words, and the repos were verified on GitHub on 2026-12-10. Her thesis: an unaided model gives everyone the same page (a purple gradient, a centred headline, three identical cards). So before building, give it **a designer** (taste), **an animator** (motion that feels expensive) and **a library** (effects already built). This file is how ui-master gives itself all three every time.

## 1. The nine, and how ui-master uses each one

| # | Skill (repo, licence) | Role | How it's used here |
|---|---|---|---|
| 1 | **Frontend Design** (`anthropics/skills`, Apache-2.0) | Designer, before code | Already folded into this skill's direction method. It enforces the **design plan gate** (§2) before any code. |
| 2 | **Taste** (`Leonxlnx/taste-skill`, MIT) | Designer, while building | Its rules apply during the build: real photos and real product screens (or honest placeholders), animation that is strong rather than scattered (motion density itself comes from `motion-system.md`), and the finished page opened in a browser at desktop and phone width (`scripts/shoot.py`). Not installed alongside ui-master, because two full design skills compete. |
| 3 | **Impeccable** (`pbakaus/impeccable`, Apache-2.0) | Reviewer, after building | **Required tool:** `npx impeccable detect <url>` and `npx impeccable detect <src dir>` on every build and redesign, before scoring. If the CLI can't run, walk `anti-slop/impeccable-rules.md` (all 63 rules) by hand and say so. Its steering words (*bolder, quieter, distill, polish, harden, typeset, layout, colorize, delight*) are valid requests that map onto the passes in `passes.md`. |
| 4 | **UI UX Pro Max** (`nextlevelbuilder/ui-ux-pro-max-skill`, MIT) | Designer, picking a direction | Already bundled as `scripts/search.py` + `data/` (styles, palettes, font pairs). Use it when the feeling is known but the route isn't ("calm and luxurious", "loud and playful"). |
| 5 | **GSAP skills** (`greensock/gsap-skills`, MIT; official) | Animator | **Companion skill:** before writing any GSAP code, load it so the code uses current APIs (models often write old GSAP that silently breaks). It covers scroll-revealed words, parallax, pinned sections and timelines. Rules for when to use GSAP stay in `libraries.md`. |
| 6 | **Emil Kowalski's skills** (`emilkowalski/skills`, MIT) | Animator | **Companion skill:** entrances, touch response, interruptible motion, and *when not to animate*. `apple-design` is already folded into `motion.md`. For buttons, menus, sheets, toasts and any animation review, load `animate`, `choreograph`, `gestures`, `review-animations`, `improve-animations`, `interrupt-ui` or `animation-vocabulary` as the job needs; `break-ui` joins the worst-case data tests. Install only the motion and testing skills: `emil-design-eng`, `apple-design`, `pick-ui-library` and `ask-emil` cover the same ground as ui-master as a whole and would compete with it for every UI request. |
| 7 | **Three.js skills** (`cloudai-x/threejs-skills`, MIT) | Animator | **Companion skill:** any 3D on the page (objects that follow the pointer, a turning product, floating forms). Load `threejs-fundamentals` plus the topic skill (`-interaction`, `-performance`, `-react-three-fiber`, `-shaders` …) before writing three.js. |
| 8 | **ThreeUI** (`MengTo/threeui`, MIT; browse threeui.com) | Library | **Catalogue:** 160+ ready 3D sections, backgrounds and landing pages. For a 3D hero or background, browse threeui.com, pick one, take its source (React: `npm install @designcodeio/threeui`) and fit it to the tokens. |
| 9 | **Meng To's Skills** (`MengTo/Skills`, MIT) | Library | **Catalogue:** `mengto-catalog.md` indexes about 180 single-effect skills (liquid glass, ink reveals, rain on glass, 3D scroll tours, illustration styles). Pick the one effect the page needs, never the whole repo. Its `no-ai-design-slop` gate is bundled in `anti-slop/`. |

**Companion skills: check they're installed** (`~/.claude/skills/` or the project's `.claude/skills/`). If one is missing, give the user the install line and continue with this skill's own rules in the meantime:

```bash
npx skills add greensock/gsap-skills -g -a claude-code -y
npx skills@latest add emilkowalski/skills -g -a claude-code -y
npx skills remove emil-design-eng apple-design pick-ui-library ask-emil -g -a claude-code -y   # keep ui-master the one design skill
npx skills add cloudai-x/threejs-skills -g -a claude-code -y
```

Install order when several are missing: designer first, then animator, then library, so a break is traceable.

Optional and paid, never required: Scrolltide (whole scroll-animated site prompts, components and shader backgrounds; it has its own MCP). Mention it only if the user asks for paid sources.

## 2. The design plan gate (before any code)

Before writing code for a website or landing page, show a short design plan:

- **one display font and one body font** (checked against the overused-font rule);
- **4–6 colours** from the brand or product world, each with a meaning;
- **the layout of each section**, in order;
- **the ONE moment** on the page that should feel special (this becomes the hero opening or the signature effect);
- **the reference site** it learns from and what exactly it takes (fonts, colours, spacing or motion), never its content or brand.

When the user is in the loop on a new site, **show the plan and wait for an OK** before building, unless they've said to go ahead without stopping. The plan doesn't replace the soul brief or the Library picks table; it's their one-screen summary.

## 3. Build contract (applies to every website)

- Real images only, or clearly labelled placeholders the user can swap.
- No invented logos, numbers, customer names or reviews.
- Motion is a core layer: all six layers of `motion-system.md`, each effect acting out the product; respect `prefers-reduced-motion` (the reduced branch shows the end state).
- It must look good on a phone first; heavy 3D gets a still fallback on phones, save-data and no WebGL.
- Motion: GSAP for scroll animation (with Lenis when the page is editorial, per `libraries.md`); Three.js or a ThreeUI section only when a section truly needs 3D.
- Finish with the Impeccable review (§1, #3), fix what it finds, then show screenshots at desktop and phone width.

## 4. Where ideas come from (pick a real reference before planning)

Always start from a website the user loves, or pick one for them. It's the biggest single lever. Then name what makes it feel premium (fonts, colours, spacing or motion) and learn only that.

| Source | Good for |
|---|---|
| Details.so | The best web sections by type (hero, scroll animation, 3D), updated weekly |
| Awwwards | One award-winning site a day, with the tools it was built with |
| recent.design | Motion and interaction studies |
| Codrops | Tutorials with free demo code for the effects you see |
| Hover States | Unusual, experimental sites |
| SiteInspire | Calm, curated sites by category |
| Pinterest | Search "website animation" or "scroll animation" and save a board |

Seven reference sites worth studying (all live as of 2026-12-08):

| Site | What to learn |
|---|---|
| premotio.com | Awwwards Site of the Day; finished work flying across the page as the hero |
| emblematica.agency | Agency-grade type and motion |
| agrumeafarm.it | Products (jars) that float and turn as you scroll |
| casamomo.at | One bold font and colours taken from the place itself |
| seasats.com | Layered depth that moves with scroll (an ocean-drone product) |
| 100yearsmonet.com | Art-led storytelling |
| landonorris.com | Personality-driven motion |

Also `santalarch.com`, where words appear one by one on scroll (the GSAP scroll-text pattern).

## 5. Which skill makes which effect

| Effect | Ask for | Skill |
|---|---|---|
| Words that appear as you scroll | a scroll text reveal | GSAP skills (+ `techniques/` recipe) |
| Pictures moving at different speeds | parallax | GSAP skills |
| A section that holds while the story moves past | a pinned section | GSAP skills |
| An object that follows the pointer | a 3D object turning with the mouse | Three.js skills (or a ThreeUI section) |
| One premium effect (ink, rain on glass, liquid glass) | the named effect | one Meng To skill from `mengto-catalog.md` |
| Small moments people click | press, hover and menu motion | Emil Kowalski's skills |

## 6. Three checks before sharing (add to the test report)

1. **Open it on a phone** (or the 360px shot). Most visitors arrive there, and heavy 3D is slow there.
2. **Turn on reduce motion** and reload. The site must still fully work.
3. **Credit what you borrow.** If an idea came from a reference site, make it the product's own, and list the reference in the report.
