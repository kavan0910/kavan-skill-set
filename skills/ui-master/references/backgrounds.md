# Textured backgrounds

Twenty-two backgrounds that make a flat design feel physical, taken from the reel "22 Backgrounds to Make Designs Less Flat" (@charles.unemployed, Nov 2026). Each was shown on 2–3 demo sites, both web and mobile. The pattern is always the same: **one rich surface, with plain UI cards sitting on top of it.**

A background is the page's world made visible (see `direction.md`, "world"). Use it on landing pages, heroes, story sections, onboarding, empty states and marketing screens. Keep app work surfaces (tables, forms, editors) near-neutral; at most, show a texture in their empty and loading states.

## 1. Choose from the product

Ask what material or place the product's world is made of. Pick the background that **is** that material, never one that is merely pretty.

| # | Background | The world it says | Fits | Avoid for |
|---|---|---|---|---|
| 1 | Felt texture | Handmade, soft, bedtime | Kids, crafts, stories, toys | Finance, B2B |
| 2 | Fluted glass | Premium, private, frosted | Fintech, banking, premium apps | Playful brands |
| 3 | Thermal gradients | Heat, energy, presence | Events, music line-ups, health, energy | Calm or clinical tools |
| 4 | Water ripples | Calm, clean, restorative | Spa, wellness, smart home, pools, travel | Urgent or dense UIs |
| 5 | Speckled graphite | Engineered, solid, dark | EVs, hardware, dark banking | Light, airy brands |
| 6 | Single-hue landscapes | A place, a mood in one colour | Travel, weather, outdoor | Products with no place |
| 7 | Blueprint grids | Engineering, plans, precision | Aerospace, manufacturing, dev tools, migrations | Consumer lifestyle |
| 8 | Halftone | Print, retro, posters | Streetwear, skate, gigs, zines | Serious enterprise |
| 9 | Grainy gradients | Creative, warm, analogue | Creative tools, fitness, studios | Data-dense dashboards |
| 10 | Grass texture | Outdoors, growth, turf | Gardening, golf, sport, eco | Indoor or tech products |
| 11 | Dithered images | Retro computing, signal, space | Dev tools, astronomy, terminals | Luxury, beauty |
| 12 | Paper texture | Editorial, archival, written | Museums, publishing, journaling, notes | Futuristic tech |
| 13 | Contour lines | Terrain, maps, data | Hiking, geospatial, analytics | Fashion |
| 14 | Cloud sky | Air, freedom, time off | Aviation, travel, HR leave, calm SaaS | Night or dark products |
| 15 | Pixel mosaics | Archive, history, news | Archives, newsrooms, civic | Beauty, wellness |
| 16 | Lens distortion | Optics, film, looking | Camera hire, cinema, theatre | Text-first tools |
| 17 | Stippled gradients | Ink, night, analogue print | Radio, records, zines, music | Clinical products |
| 18 | Square-dot grids | Measured, uptime, data | Status pages, infrastructure, analytics | Emotional brands |
| 19 | Blurred photos | Soft, seasonal, ambient | Plants, lifestyle, calendars | Where the photo is the point |
| 20 | Iridescent shapes | Light, gloss, optics | Beauty, serums, optics, premium tech | Utilitarian tools |
| 21 | Impressionist paintings | Calm, culture, time | Calendars, planners, wellbeing, culture | Fast or urgent work |
| 22 | ASCII and pixels | Code, generative, indie | Dev tools, generative art, terminals | Older, non-technical audiences |

**Best when it encodes data.** Contour lines can be real terrain, a square-dot grid can be real uptime (one dot per check), and a thermal blob can be real presence. When it can, build the background from the product's own data.

## 2. The designs from the reel, and how to build them

Each entry lists:
- **Look:** what the demos showed, so you can rebuild it exactly.
- **Build:** how to make it.
- **Notes**, where there are any.

### 1. Felt texture
- **Look:**
  - "Cubby" app: "The Night Ferry to Puffin Island", a felt crescent moon on navy felt.
  - "Felt animals, sewn one at a time in Frome": red felt, a felt whale, a serif headline.
  - A cobalt felt page with a row of felt flowers along the bottom.
- **Build:**
  - A tileable felt photo (512px WebP), or SVG `feTurbulence` (baseFrequency .9, 4 octaves) lit with `feDiffuseLighting` and tinted.
  - Felt cut-outs are SVG shapes with the same texture, a 1px darker inner edge, a soft drop shadow (0 2px 4px at 25%), and an optional dashed stitch stroke inset by 4px.

### 2. Fluted glass
- **Look:**
  - "fern." fintech: "Grow every pound" on black, a lime phone and green light seen through vertical reeded glass.
  - The same effect over rainbow stripes, and over pink stripes.
- **Build:**
  - Put a bright shape (blob or product) behind a strip of N vertical ribs, 24–40px each.
  - Each rib gets `backdrop-filter: blur(6px)` plus `background: linear-gradient(90deg, rgba(255,255,255,.18), transparent 40%, rgba(0,0,0,.25))`.
  - For real refraction, use SVG `feDisplacementMap` with a horizontal sawtooth map, scale 20–40.
- **Notes:** honour `prefers-reduced-transparency` with a solid fallback. For a live WebGL version (swirl, cursor blob, refraction, grain), use `techniques/3d-and-webgl.md` §2.

### 3. Thermal gradients
- **Look:**
  - "Infrared": a line-up ("Lene Dahl, Okonkwo, Mira Vance, Halcyon Rue") on deep purple, with heat blobs going orange → pink → white-hot cores.
  - A body temperature of "36.2°".
- **Build:**
  - Several radial gradients mapped through an ironbow palette: #12063d → #4b1585 → #c2185b → #ff7a2f → #ffd36b → #fffbe6.
  - Or render a grayscale "heat" field (blurred circles) to a canvas and colour it through a 256-px palette lookup.
  - Movement only if heat is live data.

### 4. Water ripples
- **Look:**
  - A "Halcyon" smart-home dashboard ("22:40", "41%") floating on calm reflective water.
  - Turquoise pool caustics, and amber bath pebbles under water.
- **Build:**
  - A caustics photo or video loop, kept still on slow devices.
  - Or a shader: `caustic = pow(abs(sin(fbm(uv*6 + t*.1)*6.28)), 8)` added over a teal base.
  - Calm water is a still photo with a soft horizon gradient.

### 5. Speckled graphite
- **Look:** an EV page ("Rapid charging every 20 miles of the A1") and a banking app ("£1,284.60"), both on dark granite with fine white and grey speckle and a soft top-left light.
- **Build:**
  - Base #19191b.
  - SVG `feTurbulence` at baseFrequency 1.8, thresholded with `feComponentTransfer` (discrete) into sparse dots at 6–12% opacity.
  - Add `radial-gradient(at 20% 0%, rgba(255,255,255,.08), transparent 60%)`.

### 6. Single-hue landscapes
- **Look:**
  - "Erg & Dune: Eight days on foot to Erg Chigaga" in ochre dunes with a pale sun.
  - Blue layered mountains in a weather app ("2°"), and burnt-orange ridges.
- **Build:**
  - A duotone photo: SVG `feColorMatrix` to luminance, then `feComponentTransfer` table mapping from a dark shade of the hue to a light one.
  - Or `filter: grayscale(1)` plus an overlay in the hue with `mix-blend-mode: color` (or `multiply`).
  - Set text in a very light or very dark shade of the same hue.

### 7. Blueprint grids
- **Look:** "Uncrewed jets, built by the hundred" and "Tend two machines through the night", on navy #1f3a8a with a major and minor grid and white line-art jets and machines with dimension marks.
- **Build:**
  - A two-level CSS grid:
    - minor: `linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px)` at 16px;
    - major: the same at 30% and 80px.
  - Line art is a 1–1.5px white SVG stroke.
  - Add dimension lines with tick ends, and corner crosshairs.

### 8. Halftone
- **Look:**
  - "Ramp '78, €72": a skateboard in blue and pink halftone dots on cream.
  - A saxophone in black halftone ("Tonight 9:30 pm"), and a fox in halftone.
- **Build:**
  - Draw the image to a canvas and sample it on a grid of 6–10px.
  - Draw a dot whose radius follows darkness: `r = cell/2 * sqrt(1 - luma)`.
  - For a two-ink look, draw two grids rotated 15° and 75° in different colours.
  - Pre-render it to SVG or PNG for production.

### 9. Grainy gradients
- **Look:**
  - "For ideas taking shape": teal and orange liquid swirls with heavy grain.
  - An orange-to-pink grain behind a big serif "V", and a run tracker ("10.42 km") over a red-on-navy flame.
- **Build:**
  - A mesh of 3–5 large blurred blobs (`filter: blur(80px)`) or a shader fbm swirl.
  - On top, an SVG noise layer (`feTurbulence` at baseFrequency .65, `stitchTiles`) with `mix-blend-mode: overlay` at 25–40%.

### 10. Grass texture
- **Look:**
  - "Clover & Rye: Lawn seed that stays green through a dry August", top-down lawn with a white form card.
  - Golf tee time "07:56" on mown stripes, and a green "ottilie" profile.
- **Build:**
  - A top-down grass photo (WebP, tileable).
  - For mown stripes, alternate bands with `linear-gradient(90deg, rgba(255,255,255,.06) 50%, transparent 50%)` at about 120px.
  - Cards sit on solid white.

### 11. Dithered images
- **Look:**
  - A "Hydra" mission dashboard on near-black, with an ordered-dither sunset band in orange, blue and black.
  - A dithered moon ("Waxing gibbous"), and teal dither behind a "…pwright" logo.
- **Build:**
  - In canvas or a shader: `out = luma > bayer8[x%8][y%8] / 64 ? colorA : colorB`.
  - For several colours, quantise to a 3–4 colour palette with the Bayer offset.
  - Use `image-rendering: pixelated` when scaling up.

### 12. Paper texture
- **Look:**
  - "Seen through glass": an old engraving of a flea on aged, foxed paper with a serif headline.
  - Torn paper notes, and a lined notebook ("Daily journal").
- **Build:**
  - A paper photo (warm #efe6d2, with fibres and foxing).
  - Or `feTurbulence` at .04 for large stains plus .8 for fibre, lit with `feDiffuseLighting`.
  - Engravings use `mix-blend-mode: multiply`. Torn edges are a clip path with a jagged polyline.

### 13. Contour lines
- **Look:**
  - "Everything in one place" over green and teal gradients with faint topographic lines.
  - An aerial coast, and "Mount Whitney Trail" with white contours over rock.
- **Build:**
  - Make a noise heightfield and extract isolines with marching squares (`d3-contour`) at 10–14 levels.
  - Stroke them at 1px, 15–25% opacity, and give every fifth line 40%.
  - Use real elevation data when the product has it.

### 14. Cloud sky
- **Look:**
  - "Climb 3,000 ft without an engine" (gliding): blue sky with cumulus, and a booking bar with an orange CTA.
  - "Book time off" in white cloud, and "Over the Outer Hebrides".
- **Build:**
  - A sky photo.
  - Or a shader: fbm clouds `smoothstep(.45, .75, fbm(uv*3 + t*.01))` over a vertical gradient from #3d7bc4 to #b9d6f2.
  - Keep the text on the clear part of the sky.

### 15. Pixel mosaics
- **Look:**
  - "Civic Archive": black-and-white city photos broken into large pixel blocks of different sizes.
  - A "Dispatch" newspaper ("Rail strike called at 3 a.m."), and a red-brick building.
- **Build:**
  - Draw the photo to a small canvas with `imageSmoothingEnabled = false`, then scale it up.
  - For mixed block sizes, use a quadtree: split a cell while its colour variance is above a threshold.

### 16. Lens distortion
- **Look:**
  - "Vintage lenses for hire, from £9 a day" over a greenhouse dome with swirly bokeh and barrel bulge.
  - A theatre auditorium ("Five nights of shows").
- **Build:**
  - A WebGL barrel shader: `uv = c + (uv-c)*(1 + k*dot(uv-c, uv-c))` with k ≈ .2.
  - Add a swirl `angle += s * (1 - r)`, chromatic aberration (sample R, G and B at 1.00, 1.01 and 1.02), and a vignette.
  - Or use a photo shot on a real vintage lens.

### 17. Stippled gradients
- **Look:**
  - "Red Thread": saffron to black across a grainy stipple edge.
  - "Radio for the hours after midnight" in deep purple, and "Press 300 records" with a pink and purple stippled blob.
- **Build:**
  - Two or three flat inks. Threshold a smooth gradient against a blue-noise texture: `ink = gradient > blueNoise(uv) ? A : B`.
  - Pre-render a 1024px PNG. No soft blends; every pixel is one ink.

### 18. Square-dot grids
- **Look:**
  - "99.989% uptime over the last 90 days": a mint page filled with tiny square dots, each one a check, with failures as darker dots.
  - "Apeldoorn" tulips seen through a square-dot screen.
- **Build:**
  - Data version: a CSS grid of 4–6px squares with a 2px gap, one per datum, coloured by state (pair colour with a legend and a tooltip).
  - Decorative version: `radial-gradient` swapped for `linear-gradient` squares, repeated at 8px, or a canvas mask over a photo.

### 19. Blurred photos
- **Look:**
  - "Bare-root cherry trees, dug the week you order": pink blossom against blue sky, heavily blurred, with a serif headline.
  - Warm "30" calendar tiles, and an orange-to-violet blur.
- **Build:**
  - A tiny (64px) version of the photo scaled up with `filter: blur(40px)` and `transform: scale(1.15)` to hide the edges. This is cheaper than blurring a large image.
  - Text contrast is usually fine on the blur; check the brightest area.

### 20. Iridescent shapes
- **Look:**
  - "Thin Film": a glossy chrome torus ring shifting blue → gold → pink on warm grey.
  - "Clear Light serum" with pearlescent waves, and an abalone shell.
- **Build:**
  - Real 3D: three.js `MeshPhysicalMaterial({ iridescence: 1, iridescenceIOR: 1.3, metalness: 1, roughness: .15 })` with an HDR environment.
  - Or pre-render it to WebP.
  - The CSS approximation is a conic gradient with blur and a white specular streak.

### 21. Impressionist paintings
- **Look:**
  - A planner ("Sunday 8 November") with white cards and a red, navy and pink schedule grid over Monet-style water lilies.
  - A Gantt chart over a Van Gogh-style cypress and sky.
- **Build:**
  - Use **public-domain** paintings only (Monet, Van Gogh, Cézanne; museum open-access images).
  - Cards stay solid white with a soft shadow, so the painting never sits behind text.

### 22. ASCII and pixels
- **Look:**
  - "Trot" (Plotter Club): a galloping horse made of ASCII characters in blue on cream, with a bold condensed headline.
  - Leaves in ASCII on teal, and waves in ASCII.
- **Build:**
  - Sample the image into a grid of cells the size of one monospace character.
  - Map luminance to the ramp `" .:-=+*#%@"`, either to a `<pre>` (selectable) or drawn on a canvas.
  - Keep one character size; colour by ink or by sampled pixel.

## 3. Rules for all of them

- **Text never sits on texture without help.** Either put the copy on a solid or near-solid card (as every demo does), or measure contrast at the busiest point of the background: ≥4.5:1 for text, ≥3:1 for large text.
- **One background per page, or per section at most.** The UI on top stays plain: flat cards, one accent, quiet type.
- **Stay still unless the background is live.** Animate a texture only when it carries state, such as heat, water level or uptime. Otherwise stop at one slow entrance.
- **Weight:**
  - Images: AVIF or WebP, ≤200KB, sized to the viewport.
  - SVG filters (`feTurbulence`, `feDisplacementMap`) are expensive over large areas. Rasterise them to a tile once, or keep them small.
- **Dark and light:** give each background a version for both themes, or keep it inside its own section.
- **Licensing:** use your own photos or illustrations, CC0 or public-domain images, or generated textures. Never use a brand's assets.
- **Accessibility:**
  - Backgrounds are decorative: CSS backgrounds, or `alt=""` on an image.
  - Glass needs a `prefers-reduced-transparency` fallback, and `prefers-contrast: more` swaps in a solid surface.
