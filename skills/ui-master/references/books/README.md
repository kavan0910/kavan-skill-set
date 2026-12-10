# Design book frameworks (required diagnostics)

Nine UI/UX frameworks from the **Wondel.ai Skills** library ([wondelai/skills](https://github.com/wondelai/skills), MIT, © 2025 Wondel.ai sp. z o.o.; licence in `LICENSE-wondelai`), shared by the user from AI Builder Space on 2026-12-10. They're bundled unchanged: each `GUIDE.md` is the upstream `SKILL.md` (renamed so it isn't loaded as a separate skill), with its `references/` beside it. They're short summaries; the books themselves go deeper.

Almost every guide ends with a **Quick Diagnostic** scored out of 10. Running the diagnostics is how this skill checks itself against the canon.

| Framework | Book | Use it to | Run it when |
|---|---|---|---|
| `refactoring-ui/` | Refactoring UI (Wathan & Schoger) | fix spacing, hierarchy and colour | **every build and redesign** (the plan step and the final review) |
| `web-typography/` | On Web Typography (Santa Maria) | choose and pair fonts, set the scale, measure and rhythm | **every build** (picking the two fonts in the design plan) |
| `ux-heuristics/` | Don't Make Me Think (Krug) + Nielsen | audit usability | **every test pass** (alongside `laws.md`) |
| `design-everyday-things/` | The Design of Everyday Things (Norman) | affordances, signifiers, feedback, mapping, constraints | any interactive control, form or flow |
| `microinteractions/` | Microinteractions (Saffer) | triggers, rules, feedback, loops and modes | any "make it feel alive" work, buttons, toggles, loading and empty states (with `alive.md`) |
| `ios-hig-design/` | Apple's Human Interface Guidelines | native-feeling iPhone/iPad UI | any iOS, SwiftUI or mobile-app screen |
| `top-design/` | award-level web design (Awwwards practice) | push toward Site-of-the-Day quality | **every landing page, hero or portfolio** |
| `lean-ux/` | Lean UX (Gothelf & Seiden) | turn design changes into testable hypotheses | redesigns, A/B ideas, "should we change X" |
| `steve-jobs-design-review/` | Apple's design-review culture | a ruthless simplify-this review | **every final review** (before scoring) |

## How to use them

1. In the **plan** step, open the guides marked "every build" plus any that match the surface, and apply their rules to the tokens and layout.
2. In the **review**, run each relevant guide's Quick Diagnostic on the work. Record the score and the failed checks in the report's **Frameworks** table: framework → score/10 → failed checks → fix.
3. Any diagnostic below 8/10 is a scoring finding (`scoring.md`). Fix it and re-run before the loop can reach 10.
4. When a framework conflicts with the soul brief (for example, a playful product breaking a "calm" rule), the product wins. Write the reason down.
