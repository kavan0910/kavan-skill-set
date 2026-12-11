# Making it feel alive

"Alive" doesn't mean everything moves. A living thing is still most of the time and responds when something happens: it breathes, notices you, reacts, remembers. An interface feels alive when it:

1. **Responds instantly** to every touch, as if it were physical.
2. **Moves only for a reason:** a person's action, or a real change in state.
3. **Has continuity:** things don't teleport; they come from somewhere and go somewhere.
4. **Has a heartbeat:** the genuinely live parts show that they're live.
5. **Has character:** its motion has a consistent personality that matches the product's soul.
6. **Notices context:** the time, the data, the device, the person's preferences.

Read `soul.md` first. The verbs and the heartbeat in the soul brief decide everything here. Technical rules (durations, springs, accessibility) are in `motion.md`.

## 1. A motion vocabulary from the product's verbs

Give each verb in the soul brief one motion, and reuse it everywhere that verb appears. That consistency is what makes motion feel designed rather than sprinkled.

| Verb | Motion idea | Personality knob |
|---|---|---|
| reconcile, settle, total | figures count up from the old value and settle; no overshoot | calm: 600–900ms, ease-out |
| sync, refresh, fetch | a single sweep along an edge, or an icon turning once; a quiet tick on done | quiet: one pass, never a loop after done |
| grow, progress, save up | a bar or ring fills from the current value; a line draws left to right | patient: slower fill, ease-in-out |
| alert, warn | a tint fades in and stays still; one nudge at most | serious: no bounce, no shaking for routine things |
| complete, achieve | a check draws; a milestone gets one celebration proportional to its rarity | joyful only where the soul allows it |
| drill in, open, focus | the thing you tapped grows into the next view (shared element) | spatial: the new view comes from the tap point |
| remove, archive | the item shrinks and its neighbours close the gap; undo is offered | gentle, with the space visibly closing |
| create, add | the new item appears where it will live, briefly highlighted | welcoming |
| play, stream, live | a subtle ambient motion tied to real data (a level meter, a ticking price) | only while it is actually live |

Personality changes the same verb: a kids' app completes with a springy pop and overshoot; a bank completes with a check that draws and a 1px settle. Write down the personality once (curve, typical duration, whether overshoot is allowed) and apply it everywhere.

## 2. The heartbeat: ambient motion that carries real state

Only things that are really live may move without being touched:
- **Live status:** a sync in progress, a recording, a collaborator present. The motion stops the moment the state ends.
- **Changing values:** a price ticks with a brief up or down tint that fades back; a counter rolls its digits.
- **Time:** a progress ring for a timer; a "now" line on a calendar that creeps forward.
- **Atmosphere tied to data:** a hero gradient whose hue follows the real weather, the time of day, or whether the month is in the black. Keep it very slow (20s or more) and confined to the hero background.

Everything else is still. A pulsing dot on something that isn't live is a lie.

## 3. Response: the interface answers touch

- **Press:** scale to 0.97–0.98 and darken one surface step within 50ms. It must feel immediate.
- **Hover (pointer devices only):** a surface step, a light that follows the cursor on large surfaces, or a preview of what a click will do. Never scale whole cards.
- **Direct manipulation:** drags, sheets and sliders follow the finger 1:1, carry their velocity into the release, and can be interrupted mid-flight (springs from the current value; see `motion.md`).
- **Optimistic UI:** show the result at once and reconcile with the server quietly. Roll back visibly if it fails.
- **Feedback for every action within 100ms;** progress for anything over a second; a skeleton shaped like the content for anything over 300ms.

## 4. Continuity: things come from somewhere

- **Shared-element transitions:** the list row expands into the detail page; the thumbnail becomes the hero image. On the web, use the View Transitions API (`document.startViewTransition`, `view-transition-name`), which works for same-document and cross-document navigation, with a cross-fade fallback.
- **Spatial consistency:** sheets come from the edge they live at; menus grow from their trigger (`transform-origin` at the trigger); going deeper moves forward, going back moves back.
- **Layout animation:** when items reorder, filter or are removed, animate their positions (FLIP, or Motion's `layout` prop) so the eye can follow.
- **Numbers morph:** a changed value tweens from the old to the new number, rather than swapping.
- **Enter from nothing:** `@starting-style` lets CSS animate elements (and popovers and dialogs) as they appear, with no JavaScript.

## 5. One entrance, then quiet

(App surfaces. Websites build the full motion system in `motion-system.md`.) On the first load of the main screen, one orchestrated entrance introduces the value moment: about 1–1.5s in total, the hero first, then supporting content in a 40–60ms stagger. Figures count, lines draw, the background texture fades up. After that the screen is still, and motion only answers people and real state. Never replay the entrance on every tab switch. Use a short cross-fade instead.

## 6. Context awareness

- **Theme follows the person:** system light or dark by default, remembered once chosen. The dark theme is designed, not inverted: deeper tinted neutrals, a brighter accent, more depth.
- **Time and data can colour the moment:** a gentle shift at night, a warmer tint when goals are met. Keep it subtle, and never the only signal.
- **Device-appropriate:** hover effects only on hover-capable devices; bigger targets and bottom navigation on touch; keyboard shortcuts on desktop, discoverable from a menu or `?`.
- **Preferences respected:** `prefers-reduced-motion` (cross-fade instead of movement, no ambient motion), `prefers-reduced-transparency`, `prefers-contrast`, the person's text size.
- **Memory:** it remembers the last tab, filter and scroll position, so coming back feels like returning to a room you left.

## 7. Celebration and delight (rare, earned, on-brand)

- Celebrate real, infrequent achievements: a first goal reached, a streak milestone, a successful launch. Never routine actions.
- Make the celebration from the product's world (coins settle into a jar for savings; a rocket lifts off for a deploy), not generic confetti, unless confetti is the soul (a party app).
- Hidden delights are allowed when they fit the personality: a pull-to-refresh with its own small animation, an empty state with a little character, a 404 in the product's voice.
- Check the soul brief's "never" list first. A trading app does not celebrate buys.

## 8. Sound and haptics (optional, multimodal)

- Off by default on the web; a soft, short sound may confirm a rare important event (a completed sync, a sent payment) if the person turns sound on.
- On mobile, haptics pair with the visual: a light tap for selection, success and warning patterns for outcomes. Never alone.

## 9. The modern toolbox (use the right tool for the job)

Prefer the platform first, then libraries:
- **CSS:** transitions and keyframes; `@starting-style`; scroll-driven animations (`animation-timeline: scroll()` / `view()`) for reveals and progress tied to scroll position; `linear()` easing for spring-like curves without JavaScript; `@property` to animate custom properties (gradient angles, numbers); container queries and `:has()` for components that adapt to their space; `color-mix()` and OKLCH for perceptually even palettes and tints; anchor positioning and the `popover` attribute for menus and tooltips; the View Transitions API.
- **JavaScript:** Motion (motion.dev, formerly Framer Motion) for springs, layout and gesture animation in React; GSAP (free since 2025, including ScrollTrigger, SplitText and Flip) for timelines and scroll stages; Lenis for smooth scroll on landing pages (never in dense apps); Rive or Lottie for illustrated or character animation; three.js, React Three Fiber or WebGPU shaders for a real 3D or shader signature moment.
- **Rules:** animate only transform, opacity, filter and clip-path; keep 60fps (check a frame mid-flight); load heavy libraries lazily and only where used; every effect has a still fallback and a reduced-motion version. See `libraries.md` and `techniques/INDEX.md` for tested recipes.

## Alive checklist

- [ ] Each soul verb has one motion, reused consistently.
- [ ] Only genuinely live things move on their own, and they stop when the state ends.
- [ ] Every interactive element responds to press within 50–100ms.
- [ ] Navigation and drill-ins have spatial continuity (shared elements or origin-aware transitions).
- [ ] Changed numbers tween; reorders and removals animate their layout.
- [ ] One entrance on first load, about 1–1.5s, then quiet.
- [ ] Reduced motion gives cross-fades and no ambient motion; everything is still usable with motion off.
- [ ] Any celebration is rare, earned and drawn from the product's world.
