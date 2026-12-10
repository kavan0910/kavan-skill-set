# Meng To's skill catalogue (effects library)

About 180 single-effect skills from Meng To's open-source repo [MengTo/Skills](https://github.com/MengTo/Skills) (MIT), indexed on 2026-12-10. Each one comes from a shipped landing page, with a working implementation. Pick **one** per page (the page's signature effect), never a pile. To use one, read its `SKILL.md` at the raw URL, or copy that single folder into the project's `.claude/skills/`. Then re-skin it to the product's tokens and run it through the quality floor and reduced-motion rules. Never install the whole repo, because 285 skills would compete for every request.

Raw URL pattern: `https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/<category>/<name>/SKILL.md`

## ui (8)

| skill | what it does |
|---|---|
| `audit-ai-design-slop` | Audit websites, apps, screenshots, mockups, and design code for harmful AI-design clichés, generic generated defaults, and established UI defects. |
| `black-liquid-glass` | Build near-black, scene-refracting buttons and popovers over a live WebGL hero. |
| `design-first-ui-prompting` | Use when you need design-first, spec-driven, skimmable prompts for UI generation. |
| `moss-glass-controls` | Build Sylva-style dark glass action pills and woodland cards with an inset rim, pale icon well and a gradient that travels around the edge on hover. |
| `no-ai-design-slop` | Prevent and remove generic AI-generated design defaults, incoherent visual choices, and established UI defects while creating, revising, or reviewing websites, apps, scre |
| `refract-liquid-glass` | Build sharp, draggable liquid-glass panels that bend a live backdrop through a rounded glass lip. |
| `segmented-field-menu` | Create an inset upper-right navigation dock with compact icon-and-label segments, a pale selected segment and a matching footer dock for an editorial landing page. |
| `shade-glass-button-press` | Add fingertip-local press deformation and a refractive release wave to a glass button. |

## web-design (117)

| skill | what it does |
|---|---|
| `add-mouse-driven-orbit` | Add restrained mouse-driven orbit and parallax depth to a Three.js hero by damping one pointer target and splitting it across camera translation, look-at, and small objec |
| `add-shader-cursor-trail` | Add the Shaders WebGPU mouse effect used for the Tidal Commons hero: a white twinkling halftone cursor trail driven by ChromaFlow, masked through a DotGrid, finished with |
| `agency-grid-layout-minimal` | Create a minimal agency design system with a disciplined editorial grid, oversized typography, quiet uppercase utility labels, restrained image blocks, and subtle structu |
| `align-diagonal-guides` | Align vertical guide lines to responsive content edges. |
| `ambient-section-particles` | Add a restrained particle atmosphere inside one section with configurable shapes, density, gravity, wind, sway, rotation, recycling or settling, pointer disturbance, visi |
| `animate-ink-landscapes` | Reveal a landscape drawing in irregular brush passes on scroll, then settle into the finished wash. |
| `animation-on-scroll` | Create an on-scroll animation trigger using IntersectionObserver with Tailwind-friendly animation classes and keyframes. |
| `animation-systems` | Use when designing or implementing product-grade web motion like Stripe, Linear, Apple, and Vercel. |
| `atmosphere-background` | Create a dark atmospheric background with drifting vertical light folds, screen-blended glow, and a concentrated luminous corner or lower-edge bloom. |
| `background-grid-webgl` | Create a perspective WebGL background grid with fading lines, subtle particle haze, slow forward drift, and gentle camera parallax. |
| `beam-glow-states` | Create React loading, processing, selected, current, focus, and pressed states with the border-beam package's animated edge glow. |
| `beautiful-shadows` | Apply exact Tailwind arbitrary shadow utilities for polished, layered neutral elevation. |
| `blue-cloudy-clean-modern` | Create a clean modern design system with a luminous blue sky atmosphere, soft drifting cloud light, minimal white framing, and serene premium typography. |
| `blue-laser-clean-glass-layout` | Create a clean dark glass layout system with a thin blue laser atmosphere, frosted premium shells, and polished dashboard structure. |
| `book-serif-index` | Create an archival book-reader design system with serif-led pages, mono index navigation, aged paper surfaces, margin notes, and a premium catalog frame. |
| `bright-green-tech-system-webgl` | Create a bright-green technical design system with structured split layouts, hard-framed dark surfaces, mono utility labels, and a prominent WebGL visualization zone. |
| `build-awwwards-quality-sites` | Art-direct and implement distinctive, motion-rich marketing, editorial, portfolio, and landing websites with original reference-inspired imagery, standout heroes, GSAP ch |
| `build-interactive-particle-trail` | Build a cursor or touch particle interaction that emits by distance along the traveled segment into a recycled GPU point pool, with optional keyboard-triggered bursts. |
| `build-threejs-scroll-worlds` | Build rich, scroll-controlled real-time Three.js experiences as one persistent 3D world whose camera, lighting, atmosphere, materials, objects, DOM story, and interaction |
| `build-wireframe-scan-reveal` | Reveal Three.js geometry with an expanding world-space scan whose wire cage leads the solid surface, then burns away. |
| `cinematic-gsap-lenis-motion-system` | Create premium cinematic web motion systems with GSAP, ScrollTrigger, and Lenis. |
| `cinematic-scroll-storytelling` | Create cinematic scroll-driven landing pages with Lenis smooth scrolling, GSAP ScrollTrigger, scroll-linked progression, staggered text reveals, sticky card stacks, paral |
| `clean-minimal-beige-light-mode` | Create a clean minimal beige light-mode design system with warm neutral shells, quiet process grids, restrained accent color, and elegant low-contrast structure. |
| `cobejs` | Use when adding a lightweight interactive globe with cobe (canvas setup, markers, interaction, performance, integration with React/Next.js). |
| `company-logos` | Use Iconify Simple Icons logos (64x64) instead of text logos. |
| `compose-a-woodland-landing-page` | Compose a Sylva-style botanical landing page as a six-chapter field guide, alternating light editorial spreads, dark participation cards and live woodland views. |
| `container-lines` | Add vertical container-size guide lines with mini corner squares for precise, structured web layouts. |
| `corner-diagonals` | Apply diagonal-cut corners and chamfered edges to buttons, cards, panels, and container shells. |
| `corner-lasers` | Create a corner-anchored laser composition with thin beams, a bright emitter node, bloom, and atmospheric glow or fog. |
| `create-photo-grid-ripples` | Give a flat photograph a 3D appearance using a depth-warped triangular grid, hover highlights and a click or tap that scatters dots and refracts the photograph. |
| `css-alpha-masking` | Apply CSS alpha masking with linear-gradient for horizontal or vertical edge fades (mask-image and -webkit-mask-image). |
| `css-border-gradient` | Apply subtle gradient-border treatments for premium web surfaces. |
| `dark-blue-contrasting-clean` | Create a dark-blue clean design system with strong contrast, cobalt gradient feature blocks, crisp framed structure, and restrained premium glow. |
| `dark-glass-clean-layout` | Create a dark glass layout system with frosted premium shells, clean multi-column workspace structure, floating data cards, and restrained atmospheric depth. |
| `design-neoclassical-pages` | Translate painted and engraved references into responsive neoclassical landing pages with paper surfaces, editorial type and working HTML controls. |
| `dither-ascii-ink-hover` | Reveal warm dither dots and ASCII marks beneath the pointer on an illustration using intersecting CSS masks. |
| `dither-background` | Create a dark monochrome procedural background with enlarged square pixels and visible Bayer-style ordered dithering. |
| `dither-laser-dark-mode` | Create a dark premium design system that combines near-black surfaces, subtle ordered-dither texture, and a thin accent-colored laser atmosphere. |
| `documentary-brutalist-agency` | Create or redesign creative agency, production studio, architecture, culture, and portfolio websites with billboard typography, hard black-and-white chapters, exposed gri |
| `editorial-portfolio-chapters` | Create or redesign creative-studio, agency, photographer, artist, and portfolio websites where project work leads the story. |
| `editorial-service-booking` | Create or redesign appointment-based service websites for salons, barbers, spas, wellness studios, clinics, and hospitality brands. |
| `editorial-tech` | Blend editorial magazine composition with precision product-tech detailing using asymmetrical grids, cinematic media bands, mono utility labels, and restrained accent col |
| `falling-leaves` | Build falling leaves that read as leaves, with each one tumbling on its own axis so it presents a face, thins to an edge, and opens out again, and with its sideways slip  |
| `fire-paper-loader` | Build a burning-paper ring loader whose GLSL flame is drawn by a Worker on an OffscreenCanvas started from the head, so a main thread blocked by the page build cannot fre |
| `fold-origami-lettering` | Turn a supplied hero title into folded-paper lettering and animate selected facets around real creases. |
| `framed-grid-layout` | Create minimal framed grid layouts with thin visible boundary lines, L-shaped corner brackets, subtle diagonal line texture, and strict section alignment. |
| `framed-tech-dark-border-gradient` | Create a framed dark technical design system with border-gradient shells, asymmetrical grid panels, mono utility labeling, and restrained monochrome atmosphere. |
| `funky-purple-container-tech` | Create a dark container-led technical design system with fuchsia-purple accents, layered rounded shells, crisp frame lines, and playful futuristic focal objects. |
| `generate-ledger-logo-register` | Generate a family of original fictional wordmarks on a Seedream contact sheet, extract transparent assets, and present them as a partner or studio logo register. |
| `glass-dark-mode-clock` | Create a dark glass design system with frosted shells, soft beam grids, circular clock-like calibration dials, and precise sci-fi instrument framing. |
| `glass-dark-ui` | Build dark-mode glassmorphism interfaces with readable contrast, frosted surfaces, and gradient borders using a pseudo-element mask. |
| `globe-gl` | Use when implementing globe.gl (Globe.GL) for 3D globe data visualization with WebGL/ThreeJS, including setup, data layers (points, arcs, polygons, labels), and integrati |
| `globe-particles` | Create a globe-like 3D particle visualization with a dense luminous spherical core and thinner orbital ring or flattened disc. |
| `gooey-blob-system` | Create a gooey blob system using SVG filters where multiple shapes merge into a single fluid form. |
| `gradient-border-flashlight` | Add a pointer-driven flashlight across card groups that lights both the surface and the nearest segment of each gradient border, including adjacent cards across gutters. |
| `gsap` | Use when you need to add or debug professional web animations with GSAP (timelines, ScrollTrigger, stagger, transforms) in HTML/CSS/JS/React. |
| `gsap-scrolltrigger-storytelling` | Build cinematic sticky product storytelling with GSAP ScrollTrigger, progressive UI reveals, scroll-synced animation, smooth interpolation, and immersive section transiti |
| `high-contrast-skeuomorphic-clean` | Create a high-contrast clean skeuomorphic design system with molded dark surfaces, crisp light separation, tactile inset depth, and restrained signal accents. |
| `horizontal-scroll-scenes` | Build scene-by-scene chapters that advance left to right on one fixed stage while the user scrolls vertically, with native scroll as the only input. |
| `html-demo` | Show an app working on a web page by drawing it live in HTML instead of recording it. |
| `image-first-grid-layout` | Create an image-led grid design system with full-bleed photography, structural guide lines, anchored content blocks, and restrained technical overlays. |
| `image-to-code` | Elite website image-to-code skill for Codex. |
| `ink-brush-heading` | >- |
| `landing-page` | Use when designing or rewriting a high-converting landing page (single-offer page) for SaaS/apps/services. |
| `light-mode-paper-technical` | Create a light-mode technical design system with warm paper surfaces, dark outer framing, subtle diagonal texture, precise bracketed geometry, and restrained accent signa |
| `light-threejs-backgrounds` | Build a real Three.js background with directional light, atmospheric depth and restrained pointer parallax while keeping live foreground headings and controls readable. |
| `liquid-metal-border` | Add and tune animated liquid-metal WebGL borders with the React `metal-fx` package. |
| `marquee-loop` | Apply seamless infinite marquee loops using duplicated items. |
| `masked-reveal` | Create masked staggered word reveals on scroll with GSAP ScrollTrigger. |
| `matterjs` | Use when implementing 2D physics interactions with Matter.js, including Engine/World setup, Render/Runner configuration, adding bodies and constraints, and scroll/interac |
| `mesh-gradient-dark-blue-clean` | Create a futuristic, premium, clean dark-blue mesh-gradient design system across background rendering, hero shell, navigation, floating nodes, framed sections, CTAs, and  |
| `neoclassical-ledger-ui` | Design parchment editorial interfaces with neoclassical object paintings, ledger typography and printed rules. |
| `nested-container-clean-agency` | Create a clean agency design system built from nested containers, with an outer editorial shell, inset dark feature blocks, rounded premium cards, and restrained accent c |
| `nested-container-frames` | Create a container-in-container layout system using nested frames. |
| `number-details` | Add decorative 01, 02, 03 numeric detail markers. |
| `operational-enterprise-ai` | Create or redesign enterprise AI, automation, security, and operations product pages that explain system boundaries, approvals, auditability, exceptions, and rollback. |
| `orange-clean-paper-saas` | Create a clean paper-toned SaaS design system with warm neutrals, orange accent signals, rounded premium forms, and polished product illustration surfaces. |
| `paint-ink-on-scroll` | Animate a transparent background drawing as it first enters the viewport. |
| `painted-product-showcase` | Build interactive HTML product demos over expansive painted landscapes, with translucent neutral panels, sample data, and stateful charts, invoices or budgets. |
| `paper-cinder-transition` | Change between pages, chapters or scenes with a paper-burn transition, a ragged ember line that sweeps across the frame, chars the old page ahead of it and reveals the ne |
| `pointer-trail-emitter` | Build a cursor trail whose spacing stays constant at any hand speed, by emitting motes per unit of distance travelled rather than on a timer, so a flick draws the same co |
| `pollen-pointer-trail` | Emit a sparse, distance-spaced trail of airborne pollen from the pointer over a woodland scene, with depth drift, short lives and bounded particles. |
| `pricing-page` | Use when designing or rewriting a high-converting SaaS pricing page (structure, plan design, copywriting, SEO/AEO, FAQs, layout patterns, experiments). |
| `product-proof-saas` | Create or redesign SaaS and AI product landing pages where a real workflow, interface, or deterministic demo is the central proof. |
| `progressive-blur` | Create a layered CSS progressive blur (top or bottom) using multiple backdrop-filter masks for depth and softness. |
| `project-scan-ui` | Animate a laser-like optical scan from a Three.js subject into a glass UI, with a shared reveal edge, directional motion blur, timed words and rules, and a usable held st |
| `rain-on-controls` | Make rain visibly hit buttons, pills and navigation, gather on curved edges and release as moving drops. |
| `refract-rain-glass` | Build liquid glass buttons and panels over a moving scene with wet edges, chromatic refraction, press response and legible HTML labels. |
| `relight-windblown-portraits` | Create a portrait with Seedream 5.5, isolate a true transparent PNG, relight it on pointer movement and animate windblown strands with anchored roots. |
| `render-depth-snow` | Build small, windblown Three.js snow with optical depth, irregular translucent ice, bokeh and shutter trails. |
| `reveal-hover-effect` | Build cursor-following spotlight reveals that expose a second aligned image through a soft radial mask. |
| `reveal-ink-on-hover` | Build a local ink-proof reveal under the pointer on a painting or transparent cutout, with aligned artwork, soft brush edges, touch interaction and a keyboard alternative |
| `scroll-mesh-survey` | Scrub a narrow topology scan across a visible 3D object and its companion editorial figures. |
| `scroll-progress-timeline` | Turn any ordered process into a data-driven vertical or horizontal scroll story with a base line, progress fill, active step states, responsive collapse, semantic fallbac |
| `scroll-scrubbed-object-handoff` | Choreograph a reversible scroll handoff between layered illustrations, transforming a held object into multiple moving pieces that land in a second scene. |
| `scroll-scrubbed-visual-sequence` | Build reversible scroll-controlled visual transformations with a pinned or sticky stage, normalized progress, and video, image-sequence, canvas, SVG, or DOM renderers. |
| `scroll-scrubbed-word-reveal` | Reveal marked-up text word by word as scroll progress advances, while preserving semantic inline links, emphasis, responsive line wrapping, and reduced-motion readability |
| `scroll-world-storytelling` | Turn an article, case study, brand narrative, product journey, or long-form story into a cinematic scroll-driven landing page using one of three renderers: scrubbed video |
| `shaders-cursor-ripples` | Add cursor-following fluid WebGPU distortion over an existing image with the Shaders library's ImageTexture and CursorRipples components. |
| `skeuomorphic-ui` | Create skeuomorphic web UI surfaces with layered gradients, stacked inner and outer shadows, reflective gradient borders, micro texture, and embossed text or icon details |
| `solar-duotone-bold` | Use Iconify Solar Duotone Bold icon style. |
| `split-layout-technical` | Create a technical split-screen design system with dual panels, fine frame lines, mono metadata, quiet editorial typography, and premium inset surfaces. |
| `staggered-word-reveal` | Create subtle editorial word-by-word text reveal animations where each word fades and rises into place once it enters the viewport. |
| `sylva-field-guide-layout` | Lay out a botanical editorial UI with continuous vertical rules, sparse diagonal guides, large lightweight typography and aligned chapter labels and specimen captions. |
| `tailwindcss` | Use when designing/implementing UI with Tailwind CSS (layout, typography, responsive, theming, component patterns). |
| `tech-green-dark-mode-modern` | Create a modern dark-mode technical design system with matte-black surfaces, emerald signal accents, mono system labeling, framed dashboard cards, and restrained glow. |
| `technical-wireframe-info-layout` | Create a monochrome technical wireframe design system with exploded 3D structure, connector annotations, sparse information labels, and precise dark diagnostic framing. |
| `thinking-orbs` | Add accessible animated AI loading and agent-status indicators with the React thinking-orbs library. |
| `threejs` | Use when building or debugging interactive 3D scenes on the web with Three.js (scene/camera/renderer, lights/materials, GLTF loading, controls, performance). |
| `threejs-landscape` | Build a live Three.js landscape that stays quiet behind a subject — a noise heightfield on a polar grid so resolution follows the lens, ground coloured by slope and moist |
| `threejs-towers` | Generate architecture procedurally in Three.js and film it assembling — a small geometry vocabulary that builds pagodas, castles, domes and spires from parameters instead |
| `threejs-weather` | Put weather into a Three.js scene that reads as weather — rain anchored inside the frustum, a storm that is the rain leaned on rather than a second system, lightning on i |
| `unicorn-studio` | Use when embedding and customizing Unicorn Studio interactive animations on the web (embed, responsive sizing, performance, layering with UI, fallbacks). |
| `vantajs` | Use when adding animated WebGL background effects with Vanta.js (setup, parameters, resizing, performance, integration in React/Next.js). |
| `webgl-3d-object` | Create a real 3D WebGL object with geometric mesh depth, physically based material, directional and ambient lighting, perspective camera, subtle rotation, and floating mo |
| `webgl-landing-steering` | Use when creating or refining WebGL-heavy landing pages and you need to steer toward a specific visual outcome (premium, technical, playful, cinematic) while balancing co |
| `webgl-laser` | Create a fixed full-screen WebGL laser background effect with a thin white-hot vertical core, restrained brand-colored halo, and soft smoky fog around the beam. |

## 3d (41)

| skill | what it does |
|---|---|
| `3d-cloth-material` | Build convincing woven cloth in Three.js, with a thread-level weave normal map, sheen and anisotropic highlights, folds that never stretch the texture, hems with thicknes |
| `3d-construction-sequence` | Animate existing Three.js architecture or equipment assembling from a structural wireframe into finished solids. |
| `3d-falling-leaves` | Build recognizable falling leaves in world space using instanced geometry, independent tumble, coupled sideways drift, shared wind, scene occlusion, and camera-aware recy |
| `3d-feature-objects` | Build a responsive feature grid with individual lit 3D objects that turn on hover and ease back into their composed poses. |
| `3d-floorplan-intro` | >- |
| `3d-four-seasons` | Add coordinated spring, summer, fall, and winter states to a 3D scene, blending foliage, sunlight, sky, ground materials, snow, and particles without rebuilding the world |
| `3d-harbour-water` | Build sheltered waterfronts in Three.js with depth-aware reflections of docks and signs, rain rings, boats that ride the swell, and wakes that follow turns. |
| `3d-high-poly-models` | Create or integrate highly detailed 3D models with smooth silhouettes, shaped surfaces, believable bevels, and close-up geometry, then prepare suitable runtime LODs and l |
| `3d-high-resolution-textures` | Build sharp, physically coherent high-resolution materials for 3D rendering with appropriate PBR maps, texel density, UV direction, mipmaps, anisotropic filtering, and pr |
| `3d-kasumidera-ultra-realism` | Build or art-direct walkable Three.js environments in Kasumidera’s painterly ultra-realism style. |
| `3d-metal-material` | Build hyperrealistic PBR metal in Three.js: steel, brass, gold, copper and iron as true conductors (metalness 1, measured F0 tint, no albedo) with roughness-varied finish |
| `3d-modular-buildings` | Model human-scale buildings for a real-time 3D environment. |
| `3d-orbit-inspect-demo` | Make a 3D object lean around on hover and open a full inspect view on click. |
| `3d-paper-material` | Build a paper sheet in Three.js that reads as paper up close — washi, cotton rag or kraft with baked fibre and tooth relief, laid and chain lines, a torn deckle edge with |
| `3d-retina-resolution` | Render a 3D canvas sharply on Retina and HiDPI displays, including explicit 200 percent resolution, synchronized renderer and post-processing sizes, correct pointer coord |
| `3d-sky-background` | Create a camera-correct sky background for a 3D scene with a procedural atmosphere or panorama, horizon haze, aligned sunlight, and coherent environment lighting. |
| `3d-sky-rays` | Add sun shafts and crepuscular rays to a Three.js or equivalent 3D scene, using scene occlusion, a projected sun position, controlled foreground spill, and scalable post- |
| `3d-survey-scan` | Add a replayable world-space survey pulse to an existing Three.js scene. |
| `3d-ultra-realistic-water` | Build an ultra-realistic open ocean in Three.js with a deep-water Gerstner spectrum shaded per pixel from analytic derivatives, each wave faded at its own pixel footprint |
| `3d-underwater-god-rays` | Add volumetric underwater god rays to a Three.js scene, marching one drifting swell field along every view ray at half resolution so the light shafts converge on the sun, |
| `3d-virtual-tour` | Build guided and interactive virtual tours through a 3D environment with authored camera paths, room and floor-plan navigation, orbit inspection, smooth mode handoffs, an |
| `3d-wood-lighting-scorecard` | Light carved wood in a dark room in three.js, with procedural grain and pores, one warm key through a window, soft shadows that touch, light shafts, background rays and d |
| `3d-wood-material` | Build convincing timber for Three.js as one procedural MeshPhysicalMaterial with growth rings, cathedral figure, pores, medullary rays, checks, tool marks, end grain, and |
| `animate-procedural-birds` | Build and animate a small bird in Three.js with a recognizable species silhouette, folding wings, independent head and tail motion, grounded toes and a shadow that holds  |
| `control-camera-lenses` | Add photographic focal length, sensor fit, subject tracking and depth-aware shallow focus to a Three.js scene. |
| `endless-riding-parallax` | Use for motorcycle rides and endless runners that need nearby ground to pass quickly while a distant castle or mountain range moves slowly. |
| `forest-floor-specimen` | Model an animated 3D botanical study with fern fronds, folded pinnae, a moss cushion and grounded stones for a light editorial Journey section. |
| `hover-particle-dissolve` | Make a hovered 3D surface break into grains around the actual pointer hit and reassemble when the pointer leaves. |
| `interactive-topography` | Create thin elevation contours for a historical map and a raised relief view with interactive years, localized hover highlights and a press-triggered seismic particle wav |
| `light-a-threejs-workspace` | Construct a procedural Three.js desk interior with textured furniture, a window and blinds, shadowed volumetric daylight, and coupled lighting presets. |
| `light-shallow-focus-groves` | Compose a three-dimensional woodland behind a portrait or product hero. |
| `model-threejs-control-icons` | Model and light detailed Three.js icons for small interface controls. |
| `perching-butterfly` | Animate a small 3D butterfly that banks in flight, approaches an actual plant surface, settles with hinged wings and takes off when disturbed. |
| `relight-painted-surfaces` | Add pointer-driven lighting to a 2D painting, sprite, or holographic card using separate depth, normal, and roughness maps. |
| `ride-particles-and-clouds` | Use for forward motion through pollen, seeds or rain below moving 3D cloud layers. |
| `rig-modular-characters` | Turn an existing character design into a modular, animated 3D character with separate face and hair, fitted armor, a Blender control rig, baked hair and cloth, a Three.js |
| `scroll-3d-scene-tour` | >- |
| `scroll-fisheye-dolly-zoom` | Use for a scroll or pinch camera that widens from a normal lens into a mild fisheye while the rider, vehicle or portrait stays framed. |
| `sculpt-wax-seals` | Make a floating, hand-pressed wax logo in Three.js with an incised mark, rolled edges, subtle morphs and thickness-dependent sunlight. |
| `stage-3d-portraits` | Fit and light an interactive, shoulder-cropped 3D portrait in Blender and Three.js. |
| `woodland-chapter-cameras` | Stage a live Three.js valley with a creek, instanced trees and layered fog across a hero, story chapter and footer using distinct scroll-driven camera poses. |

## illustration (14)

| skill | what it does |
|---|---|
| `illustration-bold-pop` | Draws hand-authored SVG spot illustrations in a bold pop-geometric style for design and coding scenes. |
| `illustration-flat` | Draws flat vector illustrations as SVG cards (480x360): slim, long-limbed people acting out one design or coding moment with one hero prop. |
| `illustration-flat-with-black` | Draws flat vector spot illustrations of tall, long-legged people doing design and coding things, with solid black as a main colour. |
| `illustration-framed-panel` | Draws original design-and-coding scenes as SVG cards (480x360) in a framed-panel cartoon style. |
| `illustration-grainy-gouache` | Draws original cosy animal scenes as hand-authored SVG cards (480x360) in a grainy gouache, risograph-like style. |
| `illustration-halftone-line` | Draws hand-authored SVG spot illustrations in a halftone line style for design and coding scenes. |
| `illustration-ink-sketch` | Draws hand-inked cartoon critters and living objects as SVG cards (480x360), each acting out a coding or design idea. |
| `illustration-isometric-mono` | Draws true-isometric diorama illustrations of developer and design workspaces in one green ramp, generated as SVG with a bundled scene kit. |
| `illustration-line-interior` | Draws original hand-written SVG spot scenes in the Line interior style, wide airy rooms or terraces where slim, realistic people do design and coding work. |
| `illustration-one-line` | Draws original hand-written SVG spot illustrations in the One-line style, joyful action figures doing design and coding work. |
| `illustration-outlined-cartoon` | Draws original hand-authored SVG spot illustrations in an outlined cartoon style for design and coding subjects. |
| `illustration-teal-spot` | Draws original spot illustrations of one hero object as SVG cards (480x360) in a teal-on-white style. |
| `illustration-two-colour-brush` | Draws original design and coding scenes as hand-authored SVG cards (480x360) in a two-colour brush-marker style. |
| `illustration-vintage-emblem` | Draws original hand-authored SVG badge illustrations in a vintage emblem style for design and coding subjects. |

