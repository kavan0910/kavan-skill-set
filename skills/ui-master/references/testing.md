# Rigorous testing: prove it, don't assume it

A design isn't done when it looks good in one screenshot. It's done when it has been seen at every size, in both themes, with motion on and off, by keyboard and by screen reader, with empty, huge and broken data, and every control has been pressed. Run this protocol before reporting. Fix what it finds and re-run the failing parts. Report the evidence.

Use the tools you have: `scripts/shoot.py` (screenshots + QA report), a Playwright or browser tool (interaction, frames, emulation), the project's own tests, linters and type checker. If a check couldn't be run, say so in the report; never imply it passed.

## 1. The matrix (see it everywhere)

| Axis | Values to check |
|---|---|
| Width | 360, 390 (phone), 768 (tablet portrait), 1024, 1440 (laptop), 1920, 2560 (big monitor) |
| Theme | light and dark (and the system default on first load) |
| Motion | full motion; `prefers-reduced-motion: reduce` |
| Input | mouse, touch (no hover), keyboard only |
| Zoom and text | browser zoom 200%; larger default text size |
| Network and CPU | slow 4G and 4× CPU throttle on the main screen (first paint, skeletons, no layout shift) |

At each width: no horizontal scroll; no empty band on big screens (`contentSpan.emptyBand` in shoot.py); nothing overlaps or truncates badly; the type scale and spacing step up on big screens and down on phones; touch targets are at least 44px on touch widths.

## 1b. Every component, one by one (the step that gets skipped)

A full-page screenshot hides bad cards: an empty ring, a chart with no legend, a card that is 70% blank, a number like "−1496%". Real feedback: "this still does not look good, how is this monitoring and testing all the component". So:

- **Screenshot each card or component on its own** (`locator.screenshot()`), on every page and every tab or section, in both themes and at phone width. Open and look at every image. Don't stop at the screen you changed.
- **Judge each one against these questions:**
  - Does it answer its question (`intent.md`)?
  - Does every colour have a key or legend?
  - Does every bar or point have a readable figure or tooltip?
  - Is it more than about a third empty? If so, fill the space with something meaningful (context, what's usual, what's missing, the latest items), or resize it. Never pad it.
  - Are the numbers human? Raw ISO dates (2026-12-02), percentages beyond about 300% or decimals like "$275.8" are bugs. Write the sentence a person would say instead.
  - Does a visual (ring, bar, gauge) show nothing for zero, negative or missing values? Then it needs a designed state: a target marker, a hatched "below zero" track, or a plain sentence.
  - Is the copy consistent with the visual (no "amber days" where the bars are green)?
  - Is anything cut off or scrolling horizontally inside its card (table actions, long names)?
- **Test with the person's real, awkward data,** such as a month that has only just started, a tiny income or one category, not only a full and healthy month.
- **Re-run the whole audit after every round of changes.** A new hook placed after an early return crashed every other page; only clicking through all pages again caught it.
- **Press every new control end to end.** For example: edit the value with the keyboard the way a person would, check that it saved, and check that it synced.

## 1c. Finish checks AI builds forget

Walk these on every page. Each one is a small fix, but together they decide whether the page feels made or generated.
- **Alignment that holds:**
  - CTAs pinned to the bottom of each card, so a row of cards ends on one line.
  - Feature lists in pricing or comparison columns start at the same height (fixed title and price blocks).
  - Titles, figures and buttons line up across side-by-side items.
  - One or two pixels of optical correction where maths looks wrong: an icon beside text, a play glyph in a circle, text in a button.
- **Viewport and type:**
  - `min-height: 100dvh` on full-screen sections, never `100vh` (iOS Safari jumps).
  - `text-wrap: balance` on headings and `pretty` on body, so no single word sits alone on a line.
- **Content realism:**
  - Real-sounding, specific names with a different face for each person.
  - Numbers with odd final digits rather than suspiciously round ones.
  - Varied dates.
  - Proof (logos, quotes, figures) placed next to the claim it supports, not stacked at the bottom.
  - No invented facts.
- **Wiring:**
  - No button or link pointing at `#`: link it or visibly disable it.
  - The current page is marked in the nav.
  - Inline, specific errors, never `window.alert()`.
  - A skip-to-content link.
  - A branded 404.
  - A way back from every page.
- **Code:**
  - Semantic landmarks (`nav`, `main`, `section`, `article`), no div soup.
  - A z-index scale in the theme, not 9999.
  - Every import exists in the project's dependencies.
  - No inline styles mixed with classes.
  - No commented-out dead code.
  - `<title>`, description and `og:image` present.

## 2. Data states (break it on purpose)

Render the main screens with:
- **empty** (a new user), **one item**, a **typical** amount, and **a lot** (1,000 rows; 12+ categories);
- **extreme values** (zero, negative, 9-digit totals, 300% changes, very long names, emoji in names, unbroken strings);
- **loading** (slow response), **error** (failed request, offline), **stale** (last sync hours ago), **partial** (some sources failed);
- **permissions and locale:** a different currency, a long-word language and, if supported, right-to-left.

Each must look designed, keep the layout and give the person a next step.

## 3. Interaction (press everything)

- Click or tap every button, tab, link, menu item and chart element on the screens you changed. Each one responds within 100ms, does what its label says, and shows its result.
- Exercise every state: hover, focus, active, selected, disabled, loading, success, error.
- Forms: submit empty, submit invalid, submit valid; the errors are inline and kind, and the typed input survives.
- Overlays (menus, dialogs, drawers, sheets): open, close by button, Escape, outside click and Back; focus moves in and returns to the trigger; nothing behind scrolls.
- Destructive actions confirm specifically and can be undone where possible.
- Keyboard: Tab through the page. The order matches the visual order, focus is always visible, every action is reachable, and shortcuts work.

## 4. Motion (catch it mid-flight)

- Capture frames during the entrance (for example at 0.3s, 0.7s and 1.2s) and during key transitions. Broken animations (lines drawing in pieces, elements jumping, a flash of unstyled content) only show mid-flight.
- Check smoothness: animations use transform, opacity, filter or clip-path only; there are no long tasks during them (Performance panel or `PerformanceObserver`).
- Interrupt: click again mid-transition, drag a sheet and reverse. Nothing snaps or gets stuck.
- Reduced motion: everything is still usable, transitions become cross-fades, and ambient motion stops.
- Ambient motion appears only on genuinely live elements and stops when the state ends.
- An intro or hero opening: run the checks in `hero-reveals.md` § Verify. The headline is readable by 2.2s; any key, click or scroll skips; a same-tab reload doesn't replay; the page is complete with scripts off and under reduced motion.

## 5. Accessibility (WCAG 2.2 AA)

Run the `a11y.md` pass. At minimum: text contrast 4.5:1 (3:1 for large text, icons and control borders) in both themes; every control has an accessible name (check the accessibility tree or snapshot); landmarks and headings make sense; status is never colour alone; target size at least 24px (44px on touch); and focus is not obscured by sticky bars. If axe-core is available, run it and fix every serious and critical issue.

## 6. Performance (UX you can measure)

Targets on a mid-range phone profile: LCP under 2.5s, CLS under 0.1, INP under 200ms. Fonts are preloaded or `font-display: swap` with metric-matched fallbacks; images are sized and lazy below the fold; heavy libraries (3D, charts) load only where used. Nothing jumps as data arrives: reserve space with skeletons.

## 7. Expert review (judge it like the best)

- **Soul check** (`soul.md` §5): can a stranger name the essence and personality from a logo-less screenshot? Does every element trace to the brief? Is anything on the "never" list?
- **Intent ledger** (`intent.md`): any element without a job? Any colour with two meanings? Any motion without a trigger?
- **Nielsen's 10 heuristics and the Laws of UX** (`laws.md`): name any rule broken, with the element.
- **Quality floor and template check** in `SKILL.md`.
- **The jury:** review the screens as five people would, and write one honest line from each:
  1. *The person it's for*, on their real device in their real context: is my main job fast and clear? How do I feel at the end?
  2. *A first-time visitor:* do I understand what this is in five seconds?
  3. *An Apple HIG reviewer:* is it clear, deferent and responsive; is motion purposeful and optional?
  4. *An accessibility auditor:* can I use it by keyboard and screen reader, at 200% zoom, with motion off?
  5. *An award juror:* is there one memorable, well-executed idea that belongs to this product? Would someone screenshot it to show a friend?
- Fix anything a juror would mark down, then re-check that part.
- **Then score to ten** (`scoring.md`): the ten criteria from frames, the fresh-eye reviewer with a recommendation card per criterion, the review ledger with its protect check before every re-score, and the loop until every one is 10 (10 rounds at most). Any score drop needs a frame-backed cause. Full work isn't done before it. A small edit skips the scoring (`SKILL.md` § Size the work first).

## 8. Regression (don't break the product)

- Every feature, piece of content and flow that existed before still exists and works.
- The project's tests, type checker and linter pass (run them; report the counts).
- Nothing was published, deployed or overwritten that the user didn't ask for.

## Report format

**Small edit:** a few lines, no template: what changed, what you checked and at which sizes, what you didn't check.

**Full work:** the summary comes first, so the person can stop there. Leave out any line that has nothing in it.

```
Summary:     <2–4 lines: what changed, final scores, what is still open or unverified>
Soul:        <essence in one line> → how the design expresses it (2–3 points)
Changed:     <per pass, short>
Tested:      widths <list> · themes <list> · reduced motion <y/n> · keyboard <y/n> · states <list>
             interaction <what was pressed> · motion frames <when> · a11y <tool/result> · perf <numbers if measured>
             project tests <n passed> · type check <ok>
Found+fixed: <issues the testing caught and how they were fixed>
Score:       <round-by-round table of the ten criteria from scoring.md, ending with the all-10 row or round 10, with evidence frames; who scored>
Cards:       <final round's recommendation card per criterion: why, to reach 10, protect>
Drops:       <every score that fell between rounds, with its cause: regression (fixed first) or late find; or "none">
Library:     <catalog → item → where → why, one row per item used>
Tools used:  search.py <domains> → <followed / deviated, why> · shoot.py --axe (light + --dark) → <findings> · axe on <n> pages → <findings>
Not checked: <honest list>
```
