# Library catalog: every studied item on one page

Pick from this page; open the source file only for the items you pick, and then only their section. Each source file has the full recipe, values and code. Every pick must come from the product's world (the soul brief), never because it looks impressive.

**Library picks table** (full work, `SKILL.md` § Size the work first): one row per item you use (catalogue → item → where it goes → why it fits the soul). Skip catalogues this job has no place for.

## 1. Textured backgrounds → `backgrounds.md` §2 (one per page or section; never behind dense app work)

| # | Background | World it says | Fits |
|---|---|---|---|
| 1 | Felt | handmade, soft | kids, crafts, toys |
| 2 | Fluted glass | premium, private | fintech, banking |
| 3 | Thermal gradients | heat, energy, presence | events, music, energy |
| 4 | Water ripples | calm, restorative | spa, wellness, travel, water |
| 5 | Speckled graphite | engineered, solid, dark | EVs, hardware |
| 6 | Single-hue landscape | a place, one mood | travel, weather, outdoor |
| 7 | Blueprint grid | plans, precision | engineering, dev tools, migrations |
| 8 | Halftone | print, retro | streetwear, gigs, zines |
| 9 | Grainy gradient | warm, analogue | creative tools, fitness, studios |
| 10 | Grass | outdoors, growth | garden, golf, eco |
| 11 | Dithered image | retro computing, signal | dev tools, space, terminals |
| 12 | Paper | editorial, archival | publishing, journaling, notes, ledgers |
| 13 | Contour lines | terrain, data | hiking, maps, tides, analytics |
| 14 | Cloud sky | air, time off | aviation, travel, leave |
| 15 | Pixel mosaic | archive, news | archives, civic |
| 16 | Lens distortion | optics, film | cinema, cameras |
| 17 | Stippled gradient | ink, night | radio, records |
| 18 | Square-dot grid | measured, uptime | status pages, infra |
| 19 | Blurred photo | soft, seasonal | plants, lifestyle |
| 20 | Iridescent shapes | light, gloss | beauty, premium tech |
| 21 | Impressionist painting | calm, culture | planners, wellbeing |
| 22 | ASCII and pixels | code, generative | dev tools, terminals |

Best when it encodes real data (contour lines = real terrain or tide, dot grid = real uptime).

## 2. Hero openings → `hero-reveals.md` (landing pages and marketing heroes: pick one)

| # | Opening | Says | Fits |
|---|---|---|---|
| 1 | Expanding frame | "this is the real place" | footage of a real place or work: travel, architecture, industry |
| 2 | Shrinking hero | "the picture is the promise" | consumer brands with one strong photo |
| 3 | Minimal mark and swipe | "precision, nothing extra" | deep tech, engineering, hardware |
| 4 | Bold type reveal | "we have a voice" | studios, agencies, one-word offers |
| 5 | Abstract-shape video | "calm, crafted" | studios, beauty, editorial |
| 6 | Animated logo reveal | "our name is the identity" | wordmark-led firms |
| 7 | Circular reveal | "a world opens from one point" | networks and journeys: logistics, travel, maps |

Openings 1, 3, 4, 6 and 7 need the file's safety harness (skip on input, once per session, visible without JS).

## 3. Signature effects → `signature-effects.md` (at most one per page; "This product turns ___ into ___")

| # | Effect | Mechanism says | Fits |
|---|---|---|---|
| 1 | Particle scatter | made of many parts, holds its shape | data, AI, materials |
| 2 | Blueprint reveal | the plan underneath is real | architecture, migrations, diffs |
| 3 | Gravity page | play | consumer, food, 404s |
| 4 | Exploded view | every part engineered | hardware, layered systems |
| 5 | Jelly scroll | browsing feels physical | galleries, catalogues |
| 6 | Page road | a journey in stages | trips, timelines, roadmaps |
| 7 | Flavor spin | one product, variants | drinks, colourways, tiers |
| 8 | Photo tunnel | travel back through history | archives, year-in-review |
| 9 | Spiral gallery | a body of work | photographers, lookbooks |
| 10 | Letter portal | step into one word | outdoor brands, places |

## 4. Living subject and tactile UI → `living-subject.md`

- §1–2 **One subject, one verb** for award-level heroes. Verbs: look, reveal, transform, change the time, travel into, assemble, rotate, follow the specimen, living world, touch something physical, light it, use your body, type to make.
- §6 **Tactile light UI** for apps and SaaS: lit edges, pressed states, material controls. The usual pick for app screens.
- §7 **Gallery shell** for portfolios and works grids.

## 5. Hero and section techniques → `techniques/INDEX.md` (58 recipes; read its table, then only the recipe you pick)

Pick one type or text motion and one scroll or section reveal for a landing page. Common picks: staggered blur-rise entrance, split-text lines, viewport-triggered staggered reveal (every section below a hero), sticky stacking cards (3–5 steps), in-page product UI mockup (SaaS and dev tools), desktop grid → mobile scroll-snap rail (pricing, plans), count-up stats.

## 6. Finished designs → `examples/INDEX.md` (16 designs; a landing page starts from the closest one)

`examples/` and `media/` are an optional install (MotionSites, see the repo README). If they're missing, say so in the Library picks and start from the closest technique recipe instead.

Shelf (VHS portfolio) · Honey Bee (3D studio) · Reelmark (creator marketplace) · Runway Lookbook (fashion) · Orvante (agency) · AXON (research, particles) · Facet Glass (WebGL material) · Moss Island (climate SaaS) · Solar Fog (solar) · Freight Scroll (logistics) · Laptop Portfolio · Agent Wave (AI infra) · Wild Pil (travel rental) · Bookshop (3D books) · Smoothie Slider (food and drink) · 3D Jack (React portfolio).

## 7. Real media → `media/MEDIA.md` + `media/sheet-*.jpg`

Hosted background videos, cut-outs and images with exact URLs. Look at the contact sheets to choose by eye; open MEDIA.md only to copy the URL of the item you picked. Never invent a media URL.

## 8. Themes → `python3 scripts/theme.py "<soul words>"` (51 Hallmark themes in `themes/`)

Read only the top three it returns; adapt one as starting material or reject all three with a reason (`themes/README.md`).

## 9. Libraries, components and plugins → `libraries.md`

| Tool | Use it for | Check |
|---|---|---|
| GSAP (+ ScrollTrigger, SplitText, Flip) | timelines, scroll scenes | landing pages, not app chrome |
| Lenis | smooth scroll | landing pages only |
| Vanta, React Bits | ready animated backdrops and components | restyle to tokens |
| 21st.dev MCP | ready common components (pricing, nav, command menu) | if `mcp__21st*` tools exist, search before hand-building; else say "not connected" |
| Astryx | accessible component system, React 19+ apps | decide used or not for apps and dashboards |
| Hairline | one pointer-reactive line figure | dev tools, infra, hardware products |
| Spline | designed interactive 3D scene | lazy-load, poster fallback |
| Stageshow skill | faux product UI, bento grids, cursor demos | product shots on landing pages |
| **web-motion-stack** skill | one tool per motion or 3D job (Three.js, GSAP, Lenis, Motion, OGL, Spline, Rive, Lottie and more), tested recipes, `qa.py` | required on any website with motion or 3D: load it before choosing an approach |

Full work: give the status of 21st.dev, Astryx and Hairline in one short line of the report (for example "21st.dev: not connected; Astryx, Hairline: not needed").

More effects: `signature-effects.md` above, `mengto-catalog.md` (~180) and threeui.com (3D sections). Video, demos and audio-synced motion: `motion-designer.md`.
