# Recipes (tested on a real build)

Reference files: `factory/console-web/src/overview/` in the software-factory repo: `Overview.tsx` (page, GSAP, Lenis), `Line3D.tsx` (three.js), `Aurora.tsx` (OGL), `SiteHeader.tsx` (Motion), `Route.tsx`, `Guardrails.tsx`, `overview.css`.

## 1. Lenis and GSAP on one clock (only without reduced motion)

```ts
const mm = gsap.matchMedia()
mm.add('(prefers-reduced-motion: no-preference)', () => {
  const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -96 } })   // offset = sticky header height
  ;(window as any).__lenis = lenis
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (t: number) => lenis.raf(t * 1000)
  gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0)
  return () => { gsap.ticker.remove(tick); lenis.destroy() }
})
```
CSS: `html.lenis, html.lenis body { height: auto } html.lenis.lenis-smooth { scroll-behavior: auto !important }`. Programmatic jumps: `lenis.scrollTo(y)`, not `window.scrollTo({behavior:'smooth'})`.

## 2. A pinned scroll story driving React state

```ts
ScrollTrigger.create({ trigger: storyRef.current, start: 'top 88px', end: () => `+=${innerHeight * 3.2}`, pin: true, anticipatePin: 1,
  onUpdate: (s) => setAt(Math.min(N - 1, Math.floor(s.progress * N))) })
```
- Create the pin **first**, before any trigger below it (spacing is added once), and `ScrollTrigger.refresh()` after fonts, SplitText and late-rendered figures (`document.fonts.ready`, `load`, and two timeouts).
- Pin only at `(min-width: 960px) and (prefers-reduced-motion: no-preference)`; below that the story is a normal stack.
- The pinned section must fit `100dvh - header`. Test at 1280x800.

## 3. SplitText headings

```ts
SplitText.create(h, { type: 'lines,words', mask: 'lines', autoSplit: true,
  onSplit: (self) => gsap.from(self.words, { yPercent: 118, rotate: 7, transformOrigin: '0% 100%', duration: 1.1, ease: 'expo.out', stagger: 0.055,
    scrollTrigger: { trigger: h, start: 'top 88%', once: true } }) })
```
- Return the animation from `onSplit` so re-splits (font load, resize) do not replay it.
- On a `<p>` pass `aria: 'none'` (an `aria-label` on a paragraph fails axe `aria-prohibited-attr`). Headings may keep the default.
- Do it inside `mm.add('(prefers-reduced-motion: no-preference)')`; the text is plain and visible otherwise.

## 4. A three.js hero that behaves

Lifecycle (see `Line3D.tsx`):
1. `canRun()`: skip on `connection.saveData`, no WebGL, or `(pointer: coarse)` with low memory or cores. The DOM carries the page without it.
2. `import('three')` inside `requestIdleCallback`, after first paint.
3. `WebGLRenderer({ antialias: true, alpha: true })`, `setPixelRatio(min(dpr, 1.75))`, ACES tone mapping, `RoomEnvironment` via PMREM for soft reflections, one shadow-casting directional light (1024 map), `ShadowMaterial` ground.
4. Loop with `renderer.setAnimationLoop`, started and stopped by an `IntersectionObserver` and `visibilitychange`. Reduced motion: draw one frame, never loop.
5. After 40 frames, if more than 24 were slower than 26 ms: DPR 1, shadows off.
6. Theme: a `MutationObserver` on `data-theme` swaps palette and repaints canvas textures.
7. Cleanup: dispose geometries, materials, textures, env, pmrem, renderer; remove the canvas.
8. Keep the DOM the truth: canvas `aria-hidden`, a `<figcaption class="sr-only">` describing it.

Driving it from the page: dispatch a `CustomEvent('sf:station', { detail: index })` from the DOM timeline and let the scene ease toward it (`pos += (target - pos) * (1 - exp(-dt * 6))`, critically damped, no overshoot). Scroll effects read `scrollY / innerHeight` in the loop (explode, rotate, rise).

Failure modes met: camera framing cut the model (fit by aspect, test 2560/1440/390), model overlapped the headline (give the canvas its own box and z-index -1), ticket hidden behind blocks (lower the camera, raise the ticket), `NaN` station index crashed texture painting (clamp and ignore non-finite input).

## 5. An OGL shader backdrop

`Aurora.tsx`: `Renderer({ alpha: true, premultipliedAlpha: true, dpr: 0.5 })`, a `Triangle` geometry, a fragment shader with `fbm` noise warped toward a smoothed pointer uniform, premultiplied alpha output, a bottom fade. Pause off screen, one still frame under reduced motion, `loseContext()` on cleanup, CSS glow underneath as the no-WebGL fallback (`.aurora[data-gl] i { opacity: .25 }`).

## 6. Motion shared-layout pill (header and switches)

```tsx
<MotionConfig reducedMotion="user"><LayoutGroup id="site-nav">
  {items.map(n => <a key={n.href} aria-current={on ? 'location' : undefined}>
    {on && <motion.span layoutId="nav-pill" className="nav-pill" transition={{ type: 'spring', stiffness: 420, damping: 36, mass: 0.8 }} />}
    <span className="lbl">{n.label}</span></a>)}
</LayoutGroup></MotionConfig>
```
CSS: the link is `position: relative; isolation: isolate`; the pill is `position: absolute; inset: 0; z-index: -1; border-radius: 999px; background: var(--ink)`; the active link's text takes `--on-ink`. Give each `LayoutGroup` its own `id` so two pills never swap.

## 7. Several effects on one element without fighting

- GSAP owns `transform`. Anything else that must move uses a CSS **individual property**: `translate: 0 var(--py)` for parallax (tween the variable with `gsap.fromTo(el, {'--py': '70px'}, {'--py': '-70px', scrollTrigger: {...}})`).
- CSS reveals (`.rv` with `transition: transform`) fight GSAP tilt on the same element: once revealed, remove the class (`setTimeout(() => el.classList.remove('rv'), 1300)`) and take `transform` off every `transition` list on that element.
- Set `gsap.set(c, { transformPerspective: 900 })` lazily on first pointer move, not at setup, or it replaces the CSS hidden state.

## 8. Marquee that reacts to scroll speed

Two rows in opposite directions (`gsap.fromTo(track, { xPercent: rev ? -50 : 0 }, { xPercent: rev ? 0 : -50, duration: 64, repeat: -1, ease: 'none' })`), content duplicated once for a seamless loop; in a ticker, `loop.timeScale(1 + |velocity| * 0.7)` and `quickTo(track, 'skewX')` from Lenis velocity, velocity decaying by 0.9 per tick. Keep text at 3:1 contrast or more (it is large type) even though it is `aria-hidden`: contrast checkers still read it.

## 9. Small pieces

- **Roll button**: two copies of the label in a one-cell grid, `overflow: clip`; the second sits at `translateY(125%)`; on `:hover` they swap. Hide the twin under reduced motion.
- **Border beam**: `@property --beam { syntax: '<angle>' }`, a `conic-gradient(from var(--beam), transparent 0 78%, accent 90%, transparent)` on `::after` with a content-box mask, animated 7 s linear. Reserve it for something that is live.
- **Counters**: `gsap.fromTo(el, { textContent: 0 }, { textContent: n, snap: { textContent: 1 } })`.
- **Hairline**: `<Sieve play intensity={0.7} />` from `@lucasmarkes/hairline/react`; one figure per section, picked from what the section is about (a sieve for data masking, a vault for safety), in a `<figure aria-label>`.
- **Page progress**: a fixed 2 px bar, `gsap.to('.progress i', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.2 } })`.

## 10. Gotchas that cost time

- A grid track holding a wide child grows the page on phones: `grid-template-columns: minmax(0, 1fr)` and `min-width: 0` on children; a canvas inside needs `position: absolute; inset: 0`.
- Dimmed "unread" text in a scroll reveal fails contrast: start at about 50% opacity, not 16%.
- A sticky floating header changes every pin offset and scroll-padding: define the header height once and use it in the pin `start`, `scroll-padding-top`, Lenis anchor offset and the pinned section's height.
- `details::details-content` with `interpolate-size: allow-keywords` animates accordion height in current Chrome; elsewhere it just opens.
- Node and dev-server previews: set Vite `server.allowedHosts` for a Tailscale host, and proxy `/api` to the real server.
