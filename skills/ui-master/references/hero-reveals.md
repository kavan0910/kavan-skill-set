# Hero openings: seven studied reveals that don't read as AI

The AI hero is always the same: a big headline, one line of text, two buttons and a row of logos, all on the first frame. These seven openings come from award-recognised studio sites. Each one was opened in a browser on 2026-12-04, filmed for its first 3.6 seconds and while scrolling, and measured (clip-paths, easing, type, libraries).

**Pick one for every landing page or marketing hero, from the product's world (see the table). If none fits, write why.** App screens don't get an intro: they get the value-moment entrance from `alive.md`. Use at most one opening per page, and it replaces the generic "fade-up everything" entrance.

## Choose by the product, not the effect

| Opening | Studied on | It says | Fits | Cost |
|---|---|---|---|---|
| 1. Expanding frame | CoMinVi (mining, Webflow) | "Look closer: this is the real place." | Products with footage of a real place or work: mining, travel, architecture, hospitality, manufacturing | medium |
| 2. Shrinking hero | Lassie (pet insurance) | "The picture is the promise; now the details." | Consumer and lifestyle brands with one strong photo, where the content must arrive fast | light |
| 3. Minimal mark and swipe | ICOMAT (composites, Lenis) | "Precision. Nothing extra." | Deep tech, engineering, science, premium hardware | light |
| 4. Bold type reveal | Better Off Studio | "We have a voice." | Studios, agencies and subscription brands whose offer is one word | medium |
| 5. Abstract-shape video | Orchid (studio template) | "Calm, crafted, editorial." | Creative studios, beauty, wellness, editorial brands; no intro at all | light |
| 6. Animated logo reveal | Telha Clarke (architecture) | "Our name is the identity." | Firms whose wordmark carries the brand: architects, fashion, studios, law | medium |
| 7. Circular reveal | United Carriers (freight, Webflow + Lenis) | "A world opens from one point." | Networks and journeys: logistics, travel, maps, telecoms, anything global | medium |

Adapt the opening to the product, not the other way round. Take the circle's origin from something real (the shipping port, the user's city), the frame's footage from the actual work, and the shape in 5 from the product's world (an arch for architects, a petal for florists, a drop for water).

## The safety harness (required for 1, 3, 4, 6 and 7)

An intro must never hide content, block the person or replay every visit:

```html
<script>/* in <head>, before CSS paints */
(() => {
  const d = document.documentElement, seen = sessionStorage.getItem('intro');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!seen && !calm && !location.hash) d.classList.add('intro');   // the start state exists only with JS
  addEventListener('load', () => sessionStorage.setItem('intro', '1'));
  setTimeout(() => d.classList.remove('intro'), 3500);             // failsafe: never stuck
  const skip = () => { d.classList.add('intro-skip'); d.classList.remove('intro'); };     // any input ends the intro at once
  ['keydown','pointerdown','wheel','touchstart'].forEach(t => addEventListener(t, skip, { once: true, passive: true }));
})();
</script>
<style>.intro-skip *, .intro-skip *::before, .intro-skip *::after { transition: none !important; animation: none !important; } /* 'none' cancels running transitions and jumps to the end; zero durations don't */</style>
```
- **Play it:** after first paint, remove `.intro` and the recipe's transitions run from the start state to the finished page:
  ```js
  const play = (hold = 0) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(() => document.documentElement.classList.remove('intro'), hold)));
  play();      // recipes 1, 6, 7 (their delays are in the CSS)
  // play(1200) for recipe 4 (the logo draws first); play(1500) for recipe 3 (the curtain closes first)
  ```

- Every start state is written under `.intro` (for example `.intro .hero-media { clip-path: … }`). With scripts off or failing, the page renders finished.
- Any key, click, scroll or touch removes `.intro` and adds `.intro-skip`, which jumps every intro animation to its finished state at once. Setting zero durations is not enough: running transitions keep going.
- The whole sequence is ≤ 2.2s before the headline is readable (1.2–1.6s is ideal). There's no fake loading percentage, and the hero media is preloaded (`<link rel="preload" as="image">` or a poster), so the reveal never waits on the network.
- Animate only `clip-path`, `transform` and `opacity`. Under reduced motion, show a 200ms cross-fade or nothing.
- Measured curves to use: expo-out `cubic-bezier(.19,1,.22,1)` for panels and type (Better Off), `cubic-bezier(.23,1,.32,1)` for rising reveals (Telha Clarke, Better Off), `cubic-bezier(.5,0,0,1)` for the expanding frame (CoMinVi), and `cubic-bezier(.22,1,.36,1)` for the circle (United Carriers).

## 1. Expanding frame (CoMinVi)

**Observed:** a dark screen (#151515). The logo mark appears at about 1.2s and the wordmark writes out beside it by about 2.6s. A small framed card (about 18% of the width, 8px radius) holds the hero footage at the centre, then grows to the full viewport. A 56px bold headline ("Your trusted partner in underground mining") sits bottom-left over the film. On scroll the film tucks under the next section.

```css
.hero-media { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } /* replaced elements don't stretch to inset alone */
.intro .hero-media { clip-path: inset(calc(50% - 9vw) calc(50% - 14vw) round 8px); }
.hero-media { clip-path: inset(0 round 0); transition: clip-path 1.1s cubic-bezier(.5,0,0,1) .9s; }
.intro .hero-copy { opacity: 0; transform: translateY(24px); }
.hero-copy { transition: opacity .7s ease 1.7s, transform .9s cubic-bezier(.19,1,.22,1) 1.7s; }
.intro .brand-mark { opacity: 0; } .brand-mark { transition: opacity .4s ease .2s; }
```
- **Mobile:** start the frame at about 56% of the width (`inset(calc(50% - 20vw) calc(50% - 28vw) round 8px)`).
- **Reduced motion:** the harness never adds `.intro`, so the film shows full-bleed.

## 2. Shrinking hero (Lassie)

**Observed:** a classic full-bleed photo hero (people and dogs on a beach), with a 56px headline in the brand face (Eina) on the left and a pill CTA. There's no intro. As you scroll, the photo pulls in from the edges into an inset rounded card while the next section rises over it.

```css
.hero { height: 100svh; position: relative; }
.hero-media { position: sticky; top: 0; height: 100svh; object-fit: cover; }
@supports (animation-timeline: scroll()) {
  .hero-media { animation: shrink linear both; animation-timeline: view(); animation-range: exit 0% exit 60%; }
  @keyframes shrink { to { clip-path: inset(4vh 3vw round 24px); transform: scale(.96); } }
}
```
- **Fallback (Safari before 26):** set a `--p` (0–1) from `scrollY / innerHeight` in a passive scroll listener with `requestAnimationFrame`, and drive the same `clip-path` from it.
- **Reduced motion:** no shrink; the next section simply scrolls over the hero.

## 3. Minimal mark and swipe (ICOMAT)

**Observed:** a paper-white screen (#f8f8f8). A tiny grey mark fades in at the centre around 0.5s. A dark vignette closes in from the corners (about 0.8s) until the screen is black. The hero fades in: dark carbon-fibre product footage with "Engineer Without Limits™" (Lay Grotesk, about 60px, tracking −0.015em) bottom-left. Lenis smooth scroll.

```css
.curtain { position: fixed; inset: 0; z-index: 50; background: #f8f8f8; display: grid; place-items: center; pointer-events: none; }
.curtain::after { content: ""; position: absolute; inset: 0; background: radial-gradient(circle at 50% 50%, transparent 0 var(--hole, 120%), #0a0a0a calc(var(--hole, 120%) + 1%)); }
html:not(.intro) .curtain { opacity: 0; visibility: hidden; transition: opacity .6s ease .1s, visibility 0s .7s; }
.intro .curtain::after { animation: close .8s cubic-bezier(.645,.045,.355,1) .6s forwards; }
@property --hole { syntax: "<percentage>"; inherits: false; initial-value: 120%; }
@keyframes close { to { --hole: 0%; } }
.intro .mark { opacity: 0; animation: in .4s ease .2s forwards; } @keyframes in { to { opacity: 1; } }
```
- Call `play(1500)`; the hero is already painted under the curtain.
- **Mobile:** identical.
- **Reduced motion:** no curtain.

## 4. Bold type reveal (Better Off Studio)

**Observed:** a dark loader (#1e1e1e) with the logo (a globe ring around "BO®S") drawn dim. Its strokes brighten to white over about 1s. A light panel (#e8e6df) slides up and replaces the loader (about 0.4s). The page shows a 48px statement and a giant marquee word ("SUBSCRIBE" in Founders Grotesk, 456px) bleeding off both edges, with an image tile riding in it. Clips are `inset(100% 19px 0 round 7px 7px 0 0)` panels on `cubic-bezier(.19,1,.22,1)`.

```css
.loader { position: fixed; inset: 0; z-index: 50; background: #1e1e1e; display: grid; place-items: center; }
.loader svg path { stroke: currentColor; color: #555; stroke-dasharray: 1; stroke-dashoffset: 0; }
.intro .loader svg path { stroke-dashoffset: 1; }
.intro .loader svg path { animation: draw 1s cubic-bezier(.19,1,.22,1) .1s forwards, lit .3s ease .9s forwards; }
@keyframes draw { to { stroke-dashoffset: 0; } } @keyframes lit { to { color: #fff; } }
html:not(.intro) .loader { transform: translateY(-100%); transition: transform .9s cubic-bezier(.19,1,.22,1); }
.display-word { font-size: clamp(120px, 24vw, 480px); line-height: .9; white-space: nowrap; letter-spacing: -.02em; }
.intro .display-word { transform: translateY(40%); clip-path: inset(0 0 100% 0); }
.display-word { transition: transform 1.1s cubic-bezier(.19,1,.22,1) .2s, clip-path 1.1s cubic-bezier(.19,1,.22,1) .2s; }
```
- Add `pathLength="1"` on each SVG path for the draw.
- The marquee runs only while in view and pauses on hover and under reduced motion.
- **Mobile:** use a 32vw word and let it scroll sideways.

## 5. Abstract-shape video (Orchid)

**Observed on the Orchid template:** a quiet white page with a left-aligned 63px headline (Inter Display, tracking −0.04em), a small "Start project ↗" link, and media in rounded 312×438 cards (12px radius) playing video. There's no intro. The reel's version puts one video inside an abstract shape on the right. This is the cheapest of the seven: the shape is the signature.

```html
<svg width="0" height="0" aria-hidden="true"><clipPath id="shape" clipPathUnits="objectBoundingBox">
  <path d="M.5 0C.78 0 1 .2 1 .46c0 .3-.17.54-.5.54S0 .76 0 .46C0 .2.22 0 .5 0Z"/></clipPath></svg>
<video class="shape-video" src="hero.mp4" poster="hero.webp" muted autoplay loop playsinline style="clip-path:url(#shape)"></video>
```
```css
.hero { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); align-items: center; gap: clamp(24px, 4vw, 64px); }
.shape-video { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; }
```
- Draw the path from the product's world (an arch, petal, pebble or drop), never a random blob.
- Pause the video off-screen and under reduced motion (show the poster).
- **Mobile:** stack the shape under the text at 80% width.

## 6. Animated logo reveal (Telha Clarke)

**Observed:** a short loading bar (a thin white line on grey). Then the custom wordmark "TELHA CLARKE" appears huge and white on black. Codrops' case study notes it's revealed in two steps, one per founder. The wordmark settles at the top as a full-width masthead while the page rises beneath it on a white panel, with the hero image opening through a rising `inset()` clip on `cubic-bezier(.23,1,.32,1)`. Body type is Europa Grotesk 72px.

```css
.wordmark { display: flex; font-size: clamp(48px, 9vw, 160px); line-height: .9; overflow: hidden; }
.wordmark span { display: inline-block; }
.intro .wordmark span { transform: translateY(105%); }
.wordmark span { transition: transform .8s cubic-bezier(.23,1,.32,1); transition-delay: calc(var(--i) * 45ms); }
.intro .page { transform: translateY(100vh); }
.page { transition: transform 1s cubic-bezier(.23,1,.32,1) 1.1s; }
.intro .hero-img { clip-path: inset(100% 0 0 0); }
.hero-img { transition: clip-path 1.1s cubic-bezier(.23,1,.32,1) 1.4s; }
```
- Wrap each letter in `<span style="--i:n" aria-hidden="true">`, with the full name in `aria-label` on the wordmark.
- Two halves (the "two steps") work best when the name has two parts, so stagger the second word after the first.
- **Reduced motion:** the masthead and page are simply there.

## 7. Circular reveal (United Carriers)

**Observed:** black. A dotted world map with blinking port dots (`world-wide-dot` 3s) and small labels fades in. On scroll, a glowing globe and orbit lines open behind "EVERY LEG OF THE JOURNEY" (BT Steinhart, 80px bold). The reveal clip is `circle(0%)` growing open, on `cubic-bezier(.22,1,.36,1)`. Webflow + Lenis; a slow `wave` loop (15s) and a marquee (8s).

```css
.reveal { clip-path: circle(150% at var(--x, 50%) var(--y, 50%)); transition: clip-path 1.2s cubic-bezier(.22,1,.36,1); }
.intro .reveal { clip-path: circle(0% at var(--x, 50%) var(--y, 50%)); }
.hero-title span { display: inline-block; }
.intro .hero-title span { opacity: 0; transform: translateY(.4em); }
.hero-title span { transition: opacity .6s ease, transform .8s cubic-bezier(.22,1,.36,1); transition-delay: calc(.9s + var(--i) * 60ms); }
```
- Set `--x/--y` to a meaningful point: the logo, the user's city on the map, or the button that was clicked. The circle says "from here".
- A scroll-driven version, `animation-timeline: view()` from `circle(0%)` to `circle(150%)`, suits a second section.
- Pick a distinctive display face (the source uses a wide grotesk), because the text animation is subtle.
- **Reduced motion:** no circle; the content is visible.

## Verify (add to `testing.md`'s run)

- Capture frames at 0, 300, 700, 1200, 2000 and 3500ms (`scripts/shoot.py` takes a first-paint shot; add mid-intro shots).
- Confirm: the headline is readable by 2.2s; any key or click skips; a reload in the same tab doesn't replay; with scripts disabled the page is complete; under reduced motion there's no movement.

---
Studied on the live sites (cominvi.com.mx, lassie.co, icomat.co.uk, betteroff.studio, orchid-template.framer.website, telhaclarke.com.au, unitedcarriers.com) on 2026-12-04, from a reel by @kopp (2026-12-03). Patterns and values are described in this skill's own words; no site code or assets were copied.
