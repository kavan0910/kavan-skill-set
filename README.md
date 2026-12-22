# kavan-skill-set

My Claude Code skill set, including the light **Memorable** (memorable.sh) Lavish theme,
so any machine gets the same behaviour.

## What's in here

| Skill | What it does | Source |
|---|---|---|
| `grill-me` | Slash-command entry point (`/grill-me`). Just calls `grilling`. | mine |
| `grilling` | Interviews you in rounds over a decision tree, each question with a recommended answer. Each round is delivered as a Lavish page. | mine |
| `lavish` | Renders plans/comparisons/reports as annotatable HTML via `lavish-axi`, always in the Memorable light theme. | mine |
| `staff-architect` | Staff-level architecture review: maps the system, then reviews security, scalability, performance, reliability and cost. | mine |
| `ui-master` | One skill for all UI/UX work, done like a world-class product designer, scaled to the task (a small edit gets one check and one fix pass; full builds and redesigns get the whole method and the score-to-ten loop): it first finds the soul of the product (people, purpose, verbs, world, what is live), gives every component and animation an intent, makes the interface feel alive, and tests it at every size from 360 to 2560, both themes, reduced motion, keyboard and data states. Build or redesign screens, "unslop" AI-looking UI, reviews, WCAG audits, motion and springs, type, color, layout, UX copy, design systems and handoff specs. Cinematic landing pages built from a real reference design (58 tested hero techniques, a jury review with `shoot.py` screenshot QA, prompt specs for Lovable/Bolt/v0), signature three.js effects, textured backgrounds, the 20 Laws of UX as checkable rules, when to use Lenis, GSAP, Vanta and React Bits, and "living subject" heroes (gaze-follow, hover reveal, scroll journeys, turntables, sound), tactile light UI and a portfolio gallery shell. Bundles the searchable design database. Needs Python 3 (Playwright optional). For the MotionSites example designs and media shelf, copy `examples/` and `media/` from [Motionsites-AI/claude-skill](https://github.com/Motionsites-AI/claude-skill) into the skill folder (not redistributed here). | mine, built from unslop (CC BY 4.0), apple-design (MIT), frontend-design, ui-ux-pro-max and MotionSites Web Builder (MIT) and landing-page-design by Elaya (MIT) (see its `CREDITS.md`) |
| `video-shotcraft` | Cinematic product videos from web pages with Remotion: shot cards, Ink Press template, beat sync, sound design. | [Vincentwei1021/video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) (Apache-2.0) |
| `web-motion-stack` | The motion, 3D, shader and animated-component stack for websites: one tool per job from Three.js, GSAP, Lenis, Motion, OGL, Spline, Rive, Lottie and more, tested recipes (smooth scroll on one clock, pinned scroll stories, split-text headings, a lazy three.js hero, a shader backdrop), and `scripts/qa.py` (axe at four widths in both themes, the Impeccable slop check, frame times, reduced motion). Pairs with `ui-master`, which owns the direction. | mine |
| `find-skills` | Helps discover and install more agent skills. | [vercel-labs/skills](https://github.com/vercel-labs/skills) |

Third-party skills are vendored copies; check their upstream repos for updates.

`ui-master` also works with **Stageshow** (faux product UI, by Benji Taylor), which isn't vendored here because it bundles third-party app icons and brand artwork. Install it from upstream:

```sh
npx skills add benjitaylor/skills --skill stageshow
```
`video-shotcraft` ships without `node_modules`: after installing, run `npm install` in
`~/.claude/skills/video-shotcraft/workbench` before rendering videos.

The Lavish template lives in `skills/lavish/`:

- `memorable-theme.css`: v2 light theme (warm off-white, Geist / Geist Mono / Instrument Serif, amber + emerald accents)
- Light is the default; a floating **Light / Dark** toggle (snippet in `SKILL.md`) switches to a dark palette via `<html data-theme="dark">` and remembers the choice
- `memorable-fun.js`: optional playful layer (scroll progress, card spotlight, reveals, confetti, copy buttons)

`SKILL.md` tells the agent to inline both files into each artifact so every page is a single portable HTML file.

## Subagents

| Subagent | What it does |
|---|---|
| `website-builder` | Builds or redesigns a whole website and tests it: finds the product's soul, sets the direction, picks the motion and 3D tools per job, builds responsive and accessible, runs `qa.py`, scores to ten and reports which skills it used. Use it with "use the website-builder agent to…". |

It preloads only `ui-master` and `web-motion-stack` (about 10k tokens) and loads every other skill on demand, so a run costs about 32k tokens to start instead of the ~250k it took when it preloaded the whole library. The companion skills it loads when a build needs them come from elsewhere: GSAP (`greensock/gsap-skills`), three.js, Emil Kowalski's animation skills (`animate`, `choreograph`, `gestures`, `review-animations`, …), `stageshow` and `unslop`. Missing ones are skipped and named in its report.

## Install

Requires Node 16.7 or newer (Lavish itself runs through `npx -y lavish-axi`; no global install needed).

```bash
# straight from GitHub, no publish needed
npx github:kavan0910/kavan-skill-set                 # global: ~/.claude/skills
npx github:kavan0910/kavan-skill-set --project       # this project: ./.claude/skills
npx github:kavan0910/kavan-skill-set --agents        # also .agents/skills (Codex-style agents)
npx github:kavan0910/kavan-skill-set --only lavish   # just one skill
```

Once the package is published to npm, the same works as `npx kavan-skill-set`.
The repo also follows the `skills/<name>/SKILL.md` layout, so `npx skills add kavan0910/kavan-skill-set` works too.

Prefer a clone? `./install.sh` does the same as the npx command (`--project DIR`, `--agents`).

Subagents in `agents/` are installed to `~/.claude/agents` (skipped with `--only`).

Restart Claude Code, then use `/grill-me` or `/lavish`.

## Optional: save location

On my machine Lavish pages are saved to `~/Downloads/Code/.lavish/` rather than the working directory.
That was a personal preference stored in Claude's memory, not part of the skills. To get the same,
tell Claude: "save Lavish artifacts to ~/Downloads/Code/.lavish/ by default".

## Updating

Edit the files in `skills/`, commit, and re-run `./install.sh` on each machine after `git pull`.
