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

## 8. Regression (don't break the product)

- Every feature, piece of content and flow that existed before still exists and works.
- The project's tests, type checker and linter pass (run them; report the counts).
- Nothing was published, deployed or overwritten that the user didn't ask for.

## Report format

```
Soul:        <essence in one line> → how the design expresses it (2–3 points)
Changed:     <per pass, short>
Tested:      widths <list> · themes <list> · reduced motion <y/n> · keyboard <y/n> · states <list>
             interaction <what was pressed> · motion frames <when> · a11y <tool/result> · perf <numbers if measured>
             project tests <n passed> · type check <ok>
Found+fixed: <issues the testing caught and how they were fixed>
Not checked: <honest list>
```
