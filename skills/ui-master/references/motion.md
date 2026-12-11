# Motion, gestures and materials

What to animate and why (a motion vocabulary from the product's verbs, the heartbeat, continuity, delight) is in `alive.md`. This file is how: durations, easing, springs, gestures and accessibility.

Motion exists to show what changed and to answer what the person did. An interface feels alive when motion:
- starts from the current on-screen value
- inherits the person's velocity and projects momentum forward
- can be grabbed and reversed at any moment

## Two kinds of motion
- **Answering motion** (user-triggered): opening, expanding, confirming, dragging. Welcome. It should be instant and continuous.
- **Unprompted motion** (on load, ambient), on app surfaces: spend it once. (Websites follow `motion-system.md`, where motion is a core layer.) Use one orchestrated moment, or ambient motion only when it carries live state (a working indicator, a live status). Never loop decoration.

## Durations and easing (CSS)
| Use | Duration | Notes |
|---|---|---|
| Hover, press, toggle | 100–180ms | Press feedback appears on pointer-down |
| Menu, popover, tooltip | 160–220ms | Scale or rise 6–12px from the trigger (`transform-origin` = trigger) |
| Entrance, sheet, layout change | 300–500ms | Exits run about 20–30% faster than entrances |
| Stagger | 40–60ms | At most 6 items |

- Default curve: `cubic-bezier(.22,1,.36,1)`. Entrances may use expo-out `cubic-bezier(.16,1,.3,1)`.
- Animate only `transform`, `opacity` and colours. Never width, height, top, left, margin or large blur. Name the properties (`transition: transform .16s, opacity .16s`), never `transition: all`.
- Add `will-change` only after you measure dropped frames.
- View Transitions API: cross-fade pages; a shared element (`view-transition-name`) can grow from what was tapped into what it opens.
- CSS scroll-driven animation (`animation-timeline: view()`): fine for reveals. Never hijack scrolling, and skip smooth-scroll libraries in tools.

## Fluid interaction (Apple, *Designing Fluid Interfaces*)
1. **Respond instantly.** Feedback on pointer-down, not on click. Audit every debounce, timer and wait on the input path. Drags, sliders and drawers track 1:1 the whole way, not only at the end.
2. **Direct manipulation.** Use Pointer Events with `setPointerCapture`. Keep the grab offset (never snap the element's centre to the finger). Keep a short history of positions and timestamps so you can compute release velocity.
3. **Interruptibility, the key principle.** Never block input during a transition. On interrupt, start from the presentation value, the live on-screen transform, not the target. CSS transitions and keyframes can't be grabbed mid-flight, so use springs for anything gesture-driven. When reversing, carry velocity through the re-target, never hard-cut it. Animate X and Y with separate springs.
4. **Springs, not durations, for touchable things.** Think in damping ratio (overshoot) and response (speed in seconds; this is not a duration).
   - Default: damping 1.0 (no overshoot), response 0.3–0.4.
   - Bounce (about 0.8) only when the gesture carried momentum: a flick, a throw, a drag release.
   - Values Apple ships: repositioning 1.0/0.4, rotation 0.8/0.4, drawer or sheet 0.8/0.3.
   - In Motion or Framer Motion: `{ type: 'spring', bounce: 0, duration: 0.4 }` by default, and `bounce: 0.2` after a flick.
5. **Velocity handoff.** On release, start the spring at the finger's velocity: `velocity` in px/s for Motion, or `v / (target − current)` for normalised APIs.
6. **Momentum projection.** Choose the snap point nearest to where the gesture would land, not nearest to the release point:
   ```js
   const project = (v /*px/s*/, d = 0.998) => (v / 1000) * d / (1 - d) // 0.99 = snappier
   const target = nearestSnap(current + project(releaseVelocity))
   ```
7. **Spatial consistency.** Exit along the same path you entered by. Things originate from their trigger. Intermediate frames point toward the outcome.
8. **Rubber-band at edges** instead of a hard stop:
   ```js
   const rubberband = (over, dim, c = 0.55) => (over * dim * c) / (dim + c * Math.abs(over))
   ```
9. **Gesture feel.**
   - Taps highlight on down and commit on up, with about 10px of slop, and cancel if the finger drags away.
   - Swipes need a direction threshold of about 10px, then track 1:1.
   - Recognise competing gestures in parallel and drop the losers early.
   - Pay the double-tap delay only where double-tap actually exists.

## Pointer-reactive figures and hover
These apply to anything that answers the pointer: hover lifts, cursor-following figures, "terrain" grids, magnetic buttons.
- **Hit areas don't move.** Test the pointer against the rest (or target) pose, never the moving one. Otherwise the lift carries the element away from the pointer, the hover drops, it falls back and the hover returns: a flicker loop. Put the lift on an inner child and keep the hit area on the still parent. For springs, pick using the target value, not the current position.
- **Stagger by distance, not index:** `delay = |i − pointerIndex| × 30–60ms`, so the motion spreads out from the touched item instead of running down a list.
- **Clamp the reach.** Use a falloff that reaches a floor, and clamp every lift, gap and lean. At full intensity the figure still holds together and stays inside its frame.
- **Rest is designed.** The still frame is the thumbnail. Rest values are uneven, never flat or zero, with one bright mark showing where to look first.
- **One highlight.** The active part changes stroke or surface step, and nothing else changes colour. Only one place is bright at a time, and the rest mark gives way when the pointer chooses something.
- **Two clocks.** For a discrete choice (which item), use a tween of about 700ms on `cubic-bezier(.32,.72,0,1)`. For continuous input (where the pointer is), use a spring of about stiffness 100, damping 18, mass 1, because a timed ease would always be chasing a moving target. Never linear.
- **Loops sleep.** Run the frame loop only while something is still moving or the figure is ambient and visible. Stop when it settles, pause when off-screen, and jump straight to rest under reduced motion.
- **No words inside the figure.** Geometry carries identity. If it needs a name, put it in a small read-out beside the drawing.

## Materials and depth
- Translucent chrome (`backdrop-filter: blur(20px) saturate(180%)` over a semi-transparent fill) floats over scrolling content.
- Heavier materials separate structure; lighter ones mark interactive elements. Never stack light glass on light glass.
- Larger surfaces read as thicker: more blur, deeper shadow.
- A modal gets a dimming scrim and pushes the background back. A parallel panel gets no scrim.
- Text on glass: higher contrast, slightly heavier weight, a small tracking bump.
- Fade a gradient or blur where content meets floating chrome, instead of a hard 1px divider.
- Bring glass in by animating blur and scale together, not opacity alone.
- In dashboards and tools, glass belongs on chrome only. Reading surfaces stay near-solid.

## Multimodal feedback
Keep motion, sound and haptics on the same frame (harmony), triggered by the actual cause (causality). Reserve them for meaningful moments: success, error, commit, snap (utility).

## Accessibility
- `prefers-reduced-motion: reduce`: replace slides, springs and parallax with short cross-fades, and drop overshoot. Keep colour and opacity changes that aid understanding. A global rule like `*{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}` lands every animation on its final state.
- `prefers-reduced-transparency`: make glass solid. `prefers-contrast: more`: near-solid surfaces with a defined border.
- Avoid full-viewport moving backgrounds, slow oscillations around 0.2Hz, and sudden brightness jumps. Ease theme changes.

## Review motion
Watch it in slow motion or frame by frame. Capture a filmstrip (screenshots at 50, 250, 500, 900 and 1500ms) or a short video, and check for:
- flashes of the wrong state
- jumps when an animation is interrupted
- motion that replays on every data refresh (build animated elements once, and update them in place)

---
Fluid-interface principles are adapted from Emil Kowalski's apple-design skill (MIT), which draws on Apple's WWDC talks. The pointer-reactive rules are adapted from Lucas Marques's Hairline design rules (MIT).
