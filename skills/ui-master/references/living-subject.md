# Living-subject heroes, tactile product UI and creative portfolios

Studied from Marina Budarina's 64 works (works.budarina.design, viewed 2026-11-30): live demos, preview videos and source. Use it with `landing.md` when the brief asks for a site people remember and share, an "award-level" or creative-developer hero, or a portfolio or gallery of work. It covers what the rest of the skill doesn't: **the subject *is* the interface.**

## 1. The formula: one subject, one verb, quiet chrome

Every memorable piece in that body of work is the same three decisions:
1. **One subject that fills the world.** A character, creature, person, product or building, rendered photoreal, 3D or painterly, usually AI-generated and art-directed. It is full-bleed, and the page background *is* its scene.
2. **One verb the visitor does to it.** Look, reveal, fold, augment, change the time, travel into, assemble, rotate, feed, play. The interaction changes the subject itself, not the UI around it.
3. **Chrome that almost disappears:**
   - 13–14px nav in a dark or glass pill;
   - mono micro-copy (`// hidden gems all around you`, `01 / 64`);
   - 2–3 corner stats with superscript units (`10⁺`, `95%`);
   - one small pill CTA.
   The contrast between a huge subject and tiny UI is the look.

Write the verb into the direction's signature line: *"Visitors [verb] the [subject] by [input]."* If you can't fill it with something true to the product, use a quieter hero (`landing.md`) instead.

## 2. The verbs, and how to build each

Pick **one** per page. Where a tested recipe already exists, use it; the notes say only what to add.

| Verb (example from the body of work) | Input | Build | Existing recipe |
|---|---|---|---|
| **Look:** a character's eyes and head follow you (furry creature in a meadow) | pointer x/y | A grid of renders: 5–9 head positions horizontally × 3 vertically, all from one locked camera. Pick the nearest frame from pointer position, lerped 0.12. Idle: drift back to centre after 2s | `techniques/video-and-media.md` §6 for scrub mechanics |
| **Reveal:** what's underneath (portrait → chrome augmentation, photo → X-ray, day → night) | hover or pointer | Two pixel-aligned stills, the top one masked by a soft spotlight that trails the cursor (lerp 0.1, radius about 22vmin, gradient stops 1 / 1 / .75 / .4 / .12 / 0 at 0 / .4 / .6 / .75 / .88 / 1) | `techniques/depth-and-interaction.md` §4. Improve on it: drive a CSS `mask-image: radial-gradient(circle at var(--x) var(--y), …)` with custom properties instead of re-encoding a canvas to a data URL every frame |
| **Transform:** the subject changes state (face folds into an origami ball, flower blooms) | hover | One A→B clip from a locked camera. On enter, play forward; on leave, play *backward from the current time* (step `currentTime` in rAF, since `playbackRate < 0` isn't reliable), so it's interruptible mid-way. Two still frames for reduced motion | new |
| **Change the time:** day → night, lights on → off (watchtower, sleeping pod) | a toggle in the nav, or a hand gesture | Two aligned renders crossfaded over 700–900ms with `cubic-bezier(.22,1,.36,1)`, plus 1–3 small details that only exist in one state (a moon, lit windows, fireflies) fading in 200ms later | new |
| **Travel into:** the camera flies through the scene (through a porthole → over a landscape → into the room) | scroll | A scroll-scrubbed sequence in 3–5 chapters. Each chapter gets a mono caption and 1–3 hotspot labels pinned to the subject. Labels fade in only while their chapter is on screen | `techniques/video-and-media.md` §7 |
| **Assemble / explode:** a product separates into parts (delivery robot body lifts off its chassis) | scroll | Clip-driven, or a real model (`signature-effects.md` §4). Specs count up as parts separate (`180 km · 120 kg · 35 km/h`) | `signature-effects.md` §4 |
| **Rotate:** inspect it from every side (drone and jet airframe) | drag | 36–72 frame turntable; drag delta → frame, with inertia (velocity × 0.92 per frame) and wrap-around. A mono `DRAG TO EXPLORE` label that fades after the first drag. Arrow keys step frames | `techniques/video-and-media.md` §6 |
| **Follow the specimen:** one subject travels and re-poses down an editorial page (tarantula, crab, beetle series) | scroll | The subject is fixed in a layer and moves to a new position, scale and rotation per section (lerp between section keyframes). Copy alternates sides around it. Optional smoke or particle trail | `techniques/scroll.md` §2 |
| **Play with a living world:** creatures that react (koi that swim and chase a dropped coin) | click, pointer | Real-time 2D/WebGL sprites cut from generated art (generate → cut out → fit), with boids-style steering, water ripples at the pointer, and a click that drops food. Ambient loop plus a "plop" sound | new (§5) |
| **Touch something physical:** strings, cloth or chimes that sway (rooftop hung with strings of glyphs) | pointer | Verlet chains (8–14 points, gravity, damping .98, 3 constraint passes) hung from a cut-out, pushed by pointer velocity. Each collision rings a synthesized chime (§5) | new |
| **Light it:** a studio light follows the pointer over relief (beaded cards, embossed art) | pointer, tilt | A precomputed normal map plus Lambert diffuse and a Blinn specular toward a pointer-placed light; the card tilts ±8°. Ambient accents at 25fps, tilt at display rate | new |
| **Use your body:** open or close your hands to loop and expand a gallery, or switch lights | webcam (MediaPipe Hands) | Ask first with one line saying why, and show a small picture-in-picture preview. **Always** offer a mouse or keyboard equivalent and a no-camera mode. Never upload frames | new |
| **Type to make:** a phrase becomes glowing ink | keyboard | Hidden input → WebGL blur-glow. A shutter sound at the morph midpoint. State in the URL (`?w=`) so it can be shared; a "copy embed" button | new |

## 3. Composition that makes it read as a studio piece

- **The type sandwich.** Put giant display type *between* layers of the subject: some parts in front (koi fins, octopus arms, cactus spines), the rest behind. You need a cut-out foreground layer and the scene behind. It is the single strongest "designed" signal in the body of work.
- **Pick one hero type family per page** (the floor's weight and caps rules apply everywhere except this one hero line):
  - condensed high-contrast serif poster, 14–22vw, tight leading ("CREATE DAILY");
  - editorial serif with an indented italic second line ("Silken / *Hunters*", "Horned / *Giants*");
  - mono for a technical or playful voice, at most 3 short lines, as the hero line only, never as eyebrow labels ("YOUR IMAGINATION, BUT UNHINGED");
  - a tight grotesk for product and SaaS (Inter 500–600, −0.04 to −0.06em).
- **Corners hold the meta:** logo top-left, nav or CTA top-right, mono caption bottom-left, stats or a scroll cue bottom-right. The centre belongs to the subject.
- **Series consistency:** a set of pages (an "Arachnida" series) shares lens, light, background and type, and changes only the subject and its colour.

## 4. The asset pipeline (the real secret)

The level comes from art-directed media made *for* the interaction, not from code alone. `landing.md` §6 covers sourcing and web export; add these:
- **Lock the camera.** Anything scrubbed (gaze, turntable, transform) needs one fixed camera and constant light. Any drift reads as jitter.
- **Two-state renders must be pixel-aligned:** the same seed or composition with only the change prompted (day/night, plain/augmented). Check by flicking between them at 100%.
- **A→B clips:** generate the start still, then the end still from it, then image-to-video with *both* frames as start and end, 3–5s, no camera move.
- **Gaze grids and turntables:** render one subject on a seamless backdrop, and ask for exact angles per frame ("head turned 20° left, eyes to camera-left").
- **Cut-outs** for the type sandwich and living worlds: generate on flat chroma, remove the background, and export WebP with alpha.
- **Frame sequences:**
```bash
ffmpeg -i clip.mp4 -vf "fps=24,scale=1600:-2" -c:v libwebp -quality 78 frames/f_%03d.webp   # scrub frames
ffmpeg -i clip.mp4 -vf "select='not(mod(n\,4))',scale=1600:-2" -vsync vfr -c:v libwebp -quality 78 turntable/t_%02d.webp  # every 4th frame
```
  Load the first frame eagerly. Stream the rest after first paint with `IntersectionObserver` and `decode()`, and draw to a canvas.
- **Budget:** under 1.5MB before first paint (poster + chrome); the full sequence under 8MB (60–120 frames at 1600px WebP). Phones get 960px frames or a plain autoplay clip.

## 5. The sound layer (optional, never on by default)

Sound is what turns a demo into an experience in this work: ambient koi water, country-tuned chimes, a camera shutter on a morph. These rules add to the multimodal rules in `motion.md`:
- **Off until the person acts.** Start on the first click or key, with a visible mute toggle in the chrome. Remember the choice.
- **Synthesize interaction sounds with Web Audio** rather than shipping samples. A chime is a few sine partials (ratios like 1, 2.76, 5.4 for metal) with a fast attack (5–15ms), an exponential decay (0.8–2.5s) and a short band-passed noise burst for the strike. Vary pitch slightly per hit, and rate-limit (`minInterval` about 90ms) so a fast drag doesn't machine-gun.
- **Tie sound to the visual frame:** a shutter at the morph midpoint, a plop when the coin touches water, never on hover.
- **Levels:** ambient at 0.2–0.35, effects at 0.4–0.6. Fade in over 1s, and stop when the tab is hidden.

## 6. Tactile light UI (the product and SaaS pages)

The quieter client and course pages use a soft physical kit on a light grey canvas. Values:
```css
:root{--canvas:#f1f1f1;--ink:#101012;--ink-2:rgb(16 16 18/.4);--hairline:rgb(0 0 0/.08)}
.btn-soft{background:linear-gradient(#fff,#f4f4f4);border:1px solid #fff;border-radius:8px;height:28px;padding:8px 16px;
  font:500 11px/12px Inter,sans-serif;letter-spacing:-.05em;color:var(--ink);
  box-shadow:0 0 1px #00000012,0 2px 2px #0000000f,0 4px 2px #0000000a,0 7px 3px #00000003;transition:box-shadow .16s}
.btn-soft:hover{box-shadow:0 0 1px #0000000d,0 1px 1px #0000000a,0 2px 2px #00000008}      /* hover flattens: it presses in */
.btn-ink{background:#0e0e10f2;color:#fff;border:1px solid #ffffff1a;border-radius:8px;
  box-shadow:0 1px 2px #0000003b,0 3px 3px #0003,0 7px 4px #0000001f,0 12px 5px #0000000a}
.media{border-radius:8px;position:relative;overflow:hidden}
.media::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1px var(--hairline);pointer-events:none} /* hairline drawn over the image, so edges never bleed */
.segmented{background:#101012;border-radius:10px;padding:4px;display:inline-flex;gap:2px}
.segmented button{color:#ffffffb3;border-radius:6px;height:31px;padding:9px 15px;font:400 13px/13px Inter,sans-serif;letter-spacing:-.05em}
.segmented [aria-pressed=true]{background:linear-gradient(#fff,#f4f4f4);color:var(--ink)}
```
- **Type:** 13px/16px at 500 and −0.05em for nav and wordmark. Use the two-tone wordmark "Marina / Budarina" (secondary at 40% ink). A 48px/700 title at −0.08em with a 24px/300 superscript count ("Works ⁽⁶⁴⁾").
- **Shadows** are layered and very low-alpha (4–5 stacked layers), never one big blur. Hover *reduces* them, so the element presses in.
- **Timing:** 160ms colour and shadow; 280ms `cubic-bezier(.2,.72,.2,1)` for moving panels.
- **The kit's own "moments":** tactile vector devices (radios, walkie-talkies, music players drawn in vector with real shadows), product UI floating as cards, and one interactive card per section. That is the `direction.md` "moments" idea applied.

## 7. The portfolio and gallery shell

The gallery itself is a pattern worth reusing for any portfolio, case-study index or media library:
- **Masonry without a library:** `grid-template-columns: repeat(3, minmax(0,1fr)); grid-auto-rows: 1px; gap: 0 14px`. Each card spans `round(width / aspectRatio + 14)` rows, computed from its stored aspect ratio, so there's no layout shift. Use 2 columns under 768px and 1 under 500px.
- **Cards** show the poster image. Muted preview video plays only on hover (desktop) or while in view (touch), and pauses off-screen. The hairline is drawn over the media (§6).
- **Filter** with the dark segmented control. Categories with no items are `aria-disabled` and dimmed, not hidden. Add a "Live" filter for works with a working URL.
- **Detail overlay:**
  - a full-viewport light canvas over the grid, animated in over 180ms;
  - media on the left and an info card on the right (owner avatar, title in 16px with a bold name, description, "Live" button, related links);
  - fixed mono counters `01 / 64` top-left, signature bottom-right.
- **Navigation:**
  - arrow keys and swipe move between works;
  - neighbours wait in a `perspective: 1000px` stage and rotate in at 280ms `cubic-bezier(.2,.72,.2,1)`;
  - drag follows the finger with no transition, then snaps;
  - on desktop, a small "Open" chip follows the cursor over the media to open the live site.
- **Better than the original:**
  - keep the system cursor visible (custom cursors may *add* a chip, never hide the pointer);
  - give the close action a real button with `Esc`;
  - trap focus in the overlay and return it to the card on close;
  - honour reduced motion: no 3D swipe, plain crossfade.

## 8. Going beyond the reference

To make work *better* than the reference, not just like it, hold these, which the originals sometimes skip:
- **The still state is designed.** With JS off, reduced motion or save-data, the hero is a composed poster with readable copy, not a blank canvas.
- **Every verb has a keyboard and touch equivalent:** buttons for reveal and toggle, arrow keys for rotate and gaze, a visible "Play" for transforms.
- **Performance is part of the craft.** Lazy-load sequences after first paint, pause everything off-screen and in hidden tabs, cap DPR at 2, and avoid per-frame data-URL masks and multi-megabyte autoplay previews (hover-play instead).
- **The verb is the product's truth** (template check): a koi pond for a calm creative studio, a turntable for hardware, a day/night toggle for a hospitality brand. Swap in another product: if the verb still fits, it's decoration.
- **Run the jury review** (`landing.md` §7). The "Signature" score now asks: is there one verb, does it change the subject, and would someone screen-record it to share?
