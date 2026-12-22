# Score to ten: the review loop for full work

This loop is for full work as `SKILL.md` § Size the work first defines it. A small edit gets one check and one fix pass, with no scores.

Every new build, redesign, new component, landing page or product scene is scored, fixed and re-scored **until every criterion is 10 out of 10, or for 10 rounds at most**, whichever comes first. Before either, the work is not done and must not be reported as done. This replaces any "good enough" threshold elsewhere in this skill.

Why full work needs it: telling the agent "get it to 10 out of 10" makes it check its own work instead of stopping at the first plausible result (Meng To's workflow). A 10 only counts when someone hunting for faults finds nothing in the frames (Stageshow's review rule).

## The ten criteria and what a 10 means

| # | Criterion | 10 means (all of it) |
|---|---|---|
| 1 | **First glance** | In 3 seconds a stranger can say what this is, for whom, and what to do next. Their eye lands on the one thing that matters first. |
| 2 | **Soul and signature** | It could only be this product: one memorable moment drawn from its world (`soul.md`, `direction.md`). Swap in another product's name and it no longer fits. |
| 3 | **Typography** | Deliberate faces and a real scale, size-specific tracking, balanced line breaks (no single word alone on a line), comfortable line length, tabular figures where numbers align. |
| 4 | **Composition and space** | Clear hierarchy, rhythm on the 4px grid with tighter gaps inside groups than between them, aligned edges, and focal content filling its frame. It holds at 360, 390, 768, 1024, 1440, 1920 and 2560 with no empty band and no overflow. |
| 5 | **Colour and light** | Every colour has one meaning. Every text token passes contrast in both themes (computed, not guessed). The dark theme has real depth. The richness is budgeted to the moment. |
| 6 | **Content and media** | Real, specific copy in the product's voice. Plausible data with odd final digits. Media that loads, plays and is framed well. No placeholder text, no invented facts. |
| 7 | **Motion** | Every animation answers a verb or a state. It's clean mid-flight (frames prove it), interruptible, transform and opacity only, with a working reduced-motion version. Any intro passes `hero-reveals.md` § Verify. **On websites it is also rich:** all six layers of `motion-system.md` are present, every section has an entrance, at least one pinned or scrubbed story moment exists, the pointer layer answers on hover, and no static stretch is longer than one screen (frames at 10 scroll positions prove it). A sparse website is at most 7 here, however clean. |
| 8 | **Interaction and states** | Every control has been pressed and works, with hover, focus, active and disabled states. Data states (empty, one, many, extreme, loading, error) are designed. No dead links. |
| 9 | **Accessibility** | axe reports zero violations on every page and section. Everything works by keyboard and screen reader, at 200% zoom, with motion off, with visible focus. |
| 10 | **Polish** | Every finish check in `testing.md` §1c holds and no tell from `direction.md` remains: the CTAs line up, optical alignment, nested radii, no stray pixels. Nothing a demanding designer would screenshot and send back with "what is this?". |

For a Stageshow product scene, criteria 2, 4, 7 and 10 are judged against Stageshow's own `references/verify.md` (framing first, then hierarchy and density, then motion, then polish), and the closest gold example.

## Scoring rules

- **Score from frames, not code.** Render first with `scripts/shoot.py` (wide, desktop, tablet, mobile, first paint, `--axe`, both themes), plus mid-animation frames and per-component shots (`testing.md` §1b). A score with no frame behind it doesn't count.
- **Any score under 10 lists its findings.** Each finding names what you'd screenshot, the frame file, and the fix in one line with exact values.
- **Every criterion gets a recommendation card, including the 10s** (format in § Recommendation cards). The card says why the score is what it is, exactly what would make it a 10, and what must be protected because it is already earning points.
- **A 10 needs zero findings and names the frames that prove it.**
- **Blockers cap the criterion at 5** until they're fixed: console errors, failed requests, horizontal overflow, an axe violation, placeholder copy, a broken layout at any width, text that fails contrast, a control that doesn't work.
- **Use a fresh eye.** When the Agent tool is available, the score comes from a subagent. Give it only the frames, this file, `testing.md` §1c, the quality floor in `SKILL.md`, and a one-line brief. Never give it your plan or reasons. It sees last round's ledger only after its blind score, to reconcile drops (§ No score drops without a cause). When no subagent is available, before scoring each criterion, write the three things a hostile reviewer would screenshot, and score only after checking each in a frame.
- **Never inflate.** Don't lower the bar, redefine a criterion, call a flaw "intentional" without re-judging it in a frame, hide a finding, or round 9.5 up. A fabricated 10 is worse than an honest 8.

## Recommendation cards

The reviewer returns one card per criterion, every round:

```
### 4 Composition and space: 8/10 (round 3 was 9)
Why:      the cut-off console card (r4/zd-run.png); "Review" label touches the edge at 768 (r4/w768-top.png)
To reach 10: show the whole card with 64px below it; clamp labels 16px inside the stage
Protect:  two-column hero from 1280; no empty band at 2560 (r4/hero-w.png) — these earn the current points
Drop:     regression — this round's stage-height change cut the card (was whole in r3/zd-run.png)
```

- **Why** names the frames. **To reach 10** gives fixes with exact values. A 10 still gets a card: its **Protect** line is what keeps it a 10.
- **Drop** appears only when the score is lower than last round (see the next section).

## No score drops without a cause

Scores that fall between rounds for the same criterion usually mean a fix broke something, or the reviewer judged differently. Neither is acceptable. Keep a **review ledger** for the task (`review-ledger.md` next to the frames): per round, the ten scores, each card's **Protect** and **To reach 10** lines, and the frames.

1. **Fix inside the protect lines.** Before changing anything, read the ledger. A fix that touches a protected item must say so and re-check that item in a new frame before the round is scored.
2. **Protect check before re-scoring.** After fixing, re-render and confirm every **Protect** line from last round still holds, frame by frame. Anything that broke is repaired, or its change reverted, before the reviewer sees the round.
3. **Score blind, then reconcile.** The fresh reviewer scores from the frames first, without the ledger. Then it gets last round's scores and cards, and every drop must be explained with one of:
   - **Regression:** a change this round broke it. Name the frame before and after. It becomes the first fix next round, ahead of every other finding.
   - **Late find:** the flaw was already in last round's frame. Name that frame. The new score stands, and last round's score is marked as misjudged in the ledger.
   - No frame-backed cause means it was judging noise: the criterion keeps last round's score, and the reviewer notes what it was unsure about.
4. **Same checklist every round.** The reviewer judges each criterion against the full "10 means" row above and the card's previous **To reach 10** items, so the same things are checked each round and the bar doesn't shift.

## The loop

1. **Render** everything above.
2. **Score** all ten criteria, with findings and a recommendation card for each.
3. **Fix** regressions first, then every other finding, lowest score first. Each fix uses exact values and stays inside the protect lines.
4. **Run the protect check, then re-render and re-score all ten,** not only the ones you touched, and reconcile any drop against the ledger.
5. **Repeat until all ten are 10, capped at 10 rounds.** Count rounds from the first scored render of this task. If round 10 ends with any criterion below 10, stop anyway: report the score history, the latest scores as they are (never inflated) and the open findings as a short list the person can choose to continue on. The person can lift the cap for a task by asking for more rounds.

- **When a score stalls:** if a criterion hasn't risen in two consecutive rounds, stop tweaking. Change the approach for it: a different composition, typeface pairing, technique from the library, or reference.
- **The only valid pause:** a missing input only the person can provide, such as a real photo, a true number, a brand asset or a decision between two good directions. Ask for exactly that, mark the criterion "waiting on: …", and keep improving everything else. The loop resumes when the input arrives. Effort, time or difficulty is never a reason to stop.
- **Pictures before building (Meng To):** for each new section, sketch two or three options first (ASCII wireframes, quick renders or reference stills), pick one and say why. A loop that starts from a weak composition takes far more rounds.

## When you truly can't render

First try every route: the `shoot.py` fallbacks, a browser tool, Python Playwright in a throwaway venv, or system Chrome. If nothing can render (a sandbox blocking browsers or package installs), the loop **still runs**. It doesn't get skipped:
- Score every criterion **provisionally** from what can be checked without pixels:
  - computed contrast for every token pair in both themes;
  - structure (tags, IDs, ARIA references, landmarks);
  - CSS rules against the quality floor and `testing.md` §1c;
  - copy against the tells;
  - a hostile line-by-line read of the markup at each breakpoint.
- Mark each provisional score `P` (for example `9P`). Loop exactly as above until every criterion is `10P`.
- Report it as **provisional, unverified**: list what pixels must still confirm, and give the exact commands for the person to render and finish the check (`shoot.py … --axe`, light and `--dark`). Never call provisional scores verified, and never report the work as finished without saying it's unverified.

## Report (full work)

Start with the short summary (`SKILL.md` step 8): what changed, the final scores, what is still open or unverified. Then show the score history and the evidence:

| Round | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | Fixed this round |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 8 | 6 | 9 | 7 | 9 | 8 | 7 | 9 | 8 | 7 | (findings, one line each) |
| … | | | | | | | | | | | |
| final | 10 | 10 | 10 | 10 | 10 | 10 | 10 | 10 | 10 | 10 | the frames that prove each 10 |

Under the table, two required lists. Without them the history doesn't count:
- **Fixed, with values:** one line per fix in the form `what → from → to`, for example `H1 tracking → 0 → −0.03em`, `muted text → #8a8f98 (3.9:1) → #6b7079 (5.2:1)`, `card gap → 22px → 24px`.
- **Hostile review:** who reviewed (a subagent, or yourself in hostile mode when no subagent is available). For each criterion that started below 10, the screenshots a hostile reviewer would have sent back, each with its frame file or code line and what was done about it.

Then:
- **Recommendation cards** for the final round, so the person sees why each criterion scored what it did and how to take it to 10.
- **Drops:** each drop in the history with its cause (regression or late find).
- **Who scored:** a subagent or a self-review, and which frames were used.
- **Reusable patterns:** offer to add any pattern that reached 10 and could be reused to the library (`examples/` or the right catalogue), with the person's OK. Meng To: "when something works, turn it into a skill".
