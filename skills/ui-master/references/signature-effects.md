# Signature effects

Ten large, interactive hero effects, taken from the reel "10 website effects AI won't add unless you ASK" (@ryannaghib, Nov 2026). Each one was shown on its own demo site. The original prompt was: *"Add one of these to my site with three.js. Keep it smooth, use a still image on slow phones."*

A signature effect is the page's **headline moment** (see SKILL.md and `motion-system.md`). Use one as the hero signature, plus at most two supporting ones with different mechanisms in story sections, in the hero or one story section, never in the chrome. It has to say something true about the product. If it would fit any other product, it is decoration, so pick another one or none.

## 1. Choose the effect from the product

Write one sentence: *"This product turns ___ into ___."* Then pick the effect whose mechanism acts out that sentence.

| Effect | What the mechanism says | Fits | Avoid for |
|---|---|---|---|
| 1 Particle scatter | It's made of many parts, and it holds its shape | Data, AI, art, museums, materials, anything made of points | Tools for quick reading, dense dashboards |
| 2 Blueprint reveal | The plan underneath is the real thing (before and after, plan and built) | Architecture, migrations, refactors, redesigns, restoration, X-ray, diffs | Products with nothing behind them to show |
| 3 Gravity page | We don't take ourselves seriously (play) | Consumer brands, food and drink, portfolios, 404 pages | Finance, health, enterprise trust pages |
| 4 Exploded view | Every part is engineered and labelled | Hardware, watches, devices, layered software architecture | Services with no physical or structural parts |
| 5 Jelly scroll | Browsing feels physical and fast | Travel, galleries, catalogues, feeds of cards | Text-heavy pages, forms |
| 6 Page road | Your content is a journey (distance, days, stages) | Races, trips, onboarding stories, roadmaps, timelines | Anything people need to read top to bottom |
| 7 Flavor spin | One product comes in variants | Drinks, sauces, cosmetics, colourways, pricing tiers of one product | Many unrelated products |
| 8 Photo tunnel | Travel back through your history | Photo apps, archives, year-in-review, memory products | Products without a big image library |
| 9 Spiral gallery | A body of work, explored by hand | Photographers, studios, portfolios, lookbooks | Products whose images aren't the point |
| 10 Letter portal | Step inside the world of one word | Outdoor brands, places, events, editorial covers | Pages where the headline must be read at once |

If two effects fit, choose the one whose **layers or parts are real product content**: real code, real photos, the real product model. Write the pick and the reason into the direction's "signature" line.

## 2. The exact designs from the reel

Rebuild these exactly when the user asks for "the design from the reel". Otherwise adapt the palette, type and content to the product and keep the mechanism and its timings.

Every demo uses the same frame: a minimal top bar (wordmark on the left; 2–3 small links on the right, sometimes ending in a solid pill CTA), a full-bleed hero filling the viewport, and one headline, usually bottom-left. There are no eyebrows, no cards and no gradients. The effect is the only thing moving.

### 1. Particle scatter: "Musée Alba"
- **Look:**
  - Near-black background (#0b0b0b).
  - Off-white serif display type, set bottom-left in two lines: "Nothing is / set in *stone*". The last word is italic.
  - A tiny right-aligned caption, bottom-right: "90,000 points of light. Move through her and watch her come back."
  - Nav: "Collection · Visit · Journal", with "Tickets" in white.
- **Mechanism:**
  - Sample a marble bust image or model into about 90k points (`THREE.Points`). Each point's colour comes from its pixel, so it looks like a stippled sculpture.
  - In the vertex shader, push each point away from the cursor ray, with an `exp(-d²/r²)` falloff and r ≈ 12% of the viewport.
  - Store the offset in a GPGPU texture or as per-point velocity, and spring it back to home with stiffness 0.06 and damping 0.88 per frame. It heals in about 1s.
  - A slight idle rotation of ±4° keeps it alive.
- **Still:** a stippled render of the bust.

### 2. Blueprint reveal: "Lindqvist & Moe"
- **Look:**
  - Blueprint blue (#2a4a9b, with a 24–32px grid in rgba(255,255,255,.12)).
  - A white line drawing of the house, with a 1–1.5px stroke.
  - Bold white grotesk headline, bottom-left: "We draw it. / You live in it."
  - Nav: "Houses · Studio", with "Start a build" as a white box button.
- **Mechanism:**
  - The pointer paints into a mask render target, ping-ponged at half resolution.
  - Each frame does `mask = prev * decay + brush`:
    - decay is about 0.965 per frame, so the reveal heals in about 1.5–2s;
    - the brush is a soft capsule from the last pointer position to the current one, radius about 9–11% of the viewport's short side.
  - The composite shader does `edge = smoothstep(.42, .5, mask + (fbm(uv*3 + t*.15) - .5) * .35)` for a liquid, wobbling edge, then `mix(blueprint, photo, edge)`.
  - The photo underneath is the same house in the same framing, so the drawing and the built thing line up.
- **Still:** the blueprint with one fixed blob already revealing the photo.

### 3. Gravity page: "pulp."
- **Look:**
  - Cream background (#fdf5e4).
  - Huge black "Fresh" with orange (#f26b1d) "squeezed" in a heavy grotesk.
  - Pill buttons "Order a crate" (black, filled) and "See flavours" (outlined); a black circular "20% off" sticker.
  - Citrus slice illustrations, and product tiles (Orange, Lime, Grapefruit, Lemon) priced at $6.50.
- **Mechanism:**
  - On the first click, measure every element with `getBoundingClientRect`.
  - Create a matter.js body for each: a rectangle, or a circle for round things. Each headline letter is its own body.
  - Switch the elements to absolutely positioned and drive each one with `transform: translate() rotate()` from its body every frame.
  - Floor and walls are the viewport. Use a `MouseConstraint` so people can throw things; restitution about 0.3.
  - Give the user a way back ("Put it back"), and reset on resize.
- **Still:** the normal page, with no fall.

### 4. Exploded view: "ORRERY"
- **Look:**
  - Dark slate background (#14181b), centred thin serif or sans heading "Every part, on show".
  - A realistic watch model, with thin leader lines to small labels: Solid case back, Automatic movement, Blued hands, Steel bezel, Steel case, Enamel dial, Sapphire glass.
  - A slim scroll indicator on the right edge.
- **Mechanism:**
  - Pin the section for about 200vh, with scroll progress `p` running from 0 to 1.
  - Each layer moves to `basePos + axis * spread * ease(p)`, with the layers staggered. The model also turns from face-on to a 3/4 view.
  - Labels fade in once their layer has separated, and their leader lines are projected from 3D to screen positions.
  - The last 15% of scroll rejoins the layers with a quick snap (expo-out).
- **Still:** an image of the model already exploded, with its labels.

### 5. Jelly scroll: "Faraway"
- **Look:**
  - Warm off-white background (#efeeea), a two-column masonry of photo cards.
  - Each card has its name, a subtitle and a price per night, for example "Santorini, Blue dome, $310 / night" and "Sahara, Dune camp, $180 / night".
- **Mechanism:**
  - Track smoothed scroll velocity: `v += (raw - v) * .1`.
  - Each card mesh, or its CSS transform, bends along Y: vertex `y += sin(uv.x * π) * v * k`, or use `skewY`, a barrel distortion and a small `rotateX` in CSS.
  - The bend changes direction with scroll direction. When scrolling stops it springs back to flat, critically damped in about 400ms.
  - Never hijack the scroll itself.
- **Still:** flat cards.

### 6. Page road: "DUNE/9"
- **Look:**
  - Sand-cream page, with a huge condensed black "NINE DAYS" and orange (#e5531a) "OF SAND".
  - A desert photo strip, the meta line "1,240 km from the coast to the last dune", and a black "Reserve a seat" button.
- **Mechanism:**
  - Render the page to a texture, either with html-to-canvas or by drawing the sections onto a canvas.
  - On scroll, a plane holding the page rotates from facing the camera down to `rotateX(-90°)`, so it lies flat as a road.
  - The camera then drives forward along it, past stage panels ("01 The start" and so on), toward a low sun over the dunes (a gradient sky from #f3b58a to #b36a8a, and dune meshes).
  - Scroll drives camera Z.
- **Still:** the normal page.

### 7. Flavor spin: "SCORCH"
- **Look:**
  - The whole background is the flavour colour:
    - MILD: #f9bf1c
    - HOT: #ff5a1f
    - REAPER: #6e0a14
  - A giant flavour word sits behind the bottle in a tone a little darker than the background (or lighter, on the darkest one).
  - Chilies float around. The Scoville count sits bottom-left ("1,000", "50,000", "1,600,000"), and flavour dots sit bottom-right.
- **Mechanism:**
  - Pin the section; each scroll step is one flavour.
  - The bottle turns 360° around Y, and its label texture is swapped when the bottle faces away, at 90° of the turn.
  - The new background colour spreads from behind the bottle as a growing circle (`clip-path: circle()`, from 0 to 150%), and the giant word swaps at the same time.
  - The count runs up to the new figure, and the chilies change colour and drift.
- **Still:** one flavour per section, with no spin.

### 8. Photo tunnel: "rewind"
- **Look:**
  - Black page, with the white bold headline "Every photo / you ever took" bottom-left and a large year bottom-right (2026 → 2022).
  - Photos are tiled as ring segments, forming a tunnel that shrinks toward a vanishing point.
- **Mechanism:**
  - Make rings of photo quads on a cylinder, with radius fixed and z spaced along the tunnel. Scroll moves the camera along -Z.
  - Speed comes from scroll velocity. At high speed add radial blur, or streak lines in a post pass with strength tied to speed.
  - The year label follows how deep the camera is.
- **Still:** a single frame of the tunnel.

### 9. Spiral gallery: "Odette Varga"
- **Look:**
  - Pale mint background (#dfeee2), a large dark-green serif title "Field notes" behind the spiral.
  - Bent photo planes along a helix, and a "Drag to spin" hint bottom-right.
- **Mechanism:**
  - Place N bent planes along a helix: angle `i * 0.5`, y `i * step`, each plane curved to the cylinder radius.
  - Dragging sets angular velocity; on release it keeps spinning with friction 0.95.
  - The title sits between the back and front planes, so the photos pass both in front of it and behind it.
- **Still:** a single frame of the spiral.

### 10. Letter portal: "outer"
- **Look:**
  - Bone background (#f1efe7), the giant black-weight word "OUTSIDE" with a landscape photo clipped inside the letters, and a small "Scroll to step in" at the bottom centre.
- **Mechanism:**
  - Pin the section, then scale the word around the centre of one chosen letter (a counter or stem) from 1 to about 60.
  - Use `transform-origin` at that letter, or an SVG mask with a scaled `<text>`.
  - Past about 40× the letter fills the viewport; cross-fade to the full photo section, which carries on scrolling.
- **Still:** the word with the photo inside it, without the zoom.

## 3. Engineering rules (all ten)

- **Load lazily.** `import("three")` (or matter.js) inside an effect hook, after first paint. Server-rendered HTML must already show the still, so the page works without JS.
- **The DOM is the truth.** The headline, copy and buttons stay real DOM above the canvas. The canvas is `aria-hidden`; describe what it shows in a visually hidden figcaption.
- **Use a still on slow devices.** Skip WebGL and keep the still when any of these is true:
  - `prefers-reduced-motion: reduce`;
  - `navigator.connection?.saveData`;
  - no WebGL2 or WebGL;
  - `(pointer: coarse)` and `(navigator.deviceMemory ?? 8) <= 4`, or `hardwareConcurrency <= 4`;
  - the first 30 frames average under 45fps (check it at run time, then fade back to the still).
- **Budget:**
  - Cap DPR at 1.5–2 and run the simulation at half resolution.
  - Render only while the effect is on screen (IntersectionObserver) and while it is active. Stop the loop once it has settled.
  - Pause when `document.hidden`.
- **Interaction:**
  - Use Pointer Events, mouse and touch alike. Use `touch-action: pan-y` on the stage so scrolling still works.
  - Effects you can touch respond on pointer-down or move and are never scripted; anything reversible can be interrupted.
- **Keyboard and touch:** give anything that only works on hover a real control. For example, a "Show the new version" toggle for the reveal, "Drop the page" or "Put it back" for gravity, and flavour dots that are buttons.
- **One moment:**
  - On load the effect may play itself once to teach the interaction: an auto brush stroke, a single scatter pulse, or a half-turn spin. It then waits for the user.
  - No idle loops, apart from a tiny ±4° drift on 3D objects that are already rendering.
- **Resize:** rebuild the textures with a 150ms debounce, keep the simulation state where you can, and dispose of GPU resources on unmount.

## 4. Verify

- Capture frames at 0, 0.4, 0.8 and 1.6s after load, plus mid-interaction (drive the pointer with Playwright `page.mouse.move` in steps). Compare them with the look above.
- Emulate reduced motion and check that the still renders with no canvas.
- At 360px: no horizontal scroll, the headline is readable, and the still or touch version works.
- Check the console for WebGL errors, and that frame time stays under 16ms in a performance trace on the target machine.
