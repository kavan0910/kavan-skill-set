# Review and documentation formats

General rules:
- Be specific ("the CTA competes with the nav", not "confusing").
- Explain why, tied to a principle or a user need.
- Propose a fix with exact values.
- Say what works.
- Match the feedback to the stage: exploration needs direction, final polish needs pixel-level notes.

Severity: **Critical** blocks a task or fails AA · **Major** causes real friction · **Minor** is polish. Skip any section that has nothing in it.

## Design critique
```
## Critique: <name>  (stage: exploration | refinement | final)
First impression (2s): what draws the eye first, whether that's right, whether the purpose is clear
Usability: | Finding | Law it breaks (laws.md) | Severity | Fix |
Hierarchy: reading order · emphasis · whitespace · type
Consistency: | Element | Issue | Fix |   (spacing, colour, type, behaviour of like elements)
Accessibility: contrast · targets · readability · alt text
AI tells / template check: <from direction.md, or "none">
Works well: …
Top 3 changes: 1. <change> (why, how) …
```

## Accessibility audit
```
## Accessibility audit: <name>  (WCAG 2.2 AA · <date> · methods: <scan / keyboard / SR / contrast>)
Summary: <n> issues (<c> critical, <m> major, <n> minor)
| # | Issue | Criterion | Severity | Fix |   grouped Perceivable / Operable / Understandable / Robust
Contrast: | Element | FG | BG | Ratio | Needs | Pass |
Keyboard: | Element | Tab | Enter/Space | Esc | Arrows |
Screen reader: | Element | Announced as | Problem |
Priority fixes: who each one affects, and what it blocks
```

## Design system
- **Audit:** naming consistency (issue, components, standard to adopt), token coverage (hard-coded colour, spacing and type counts), component completeness (states, variants, docs, score), top actions.
- **Document a component:** purpose and when to use it · variants (when to use each) · props (name, type, default, description) · states (default, hover, active, focus, disabled, loading, error) · accessibility (role, keyboard, announcement) · do and don't · code example.
- **Extend:** problem · existing patterns and why they fall short · proposed API, variants and states · tokens used · accessibility · open questions.
- Principles: consistency over novelty, composable over rigid, versioned with migration paths.

## Developer handoff spec
```
## Handoff: <screen>
Overview: what it does, user context
Layout: grid, breakpoints (desktop >1024 · tablet 768–1024 · mobile <768) and what changes at each
Tokens: | Token | Value | Usage |   (reference tokens, not raw values)
Components: | Component | Variant | Props | Notes |
States & interactions: | Element | State | Behaviour |   (default, hover, active, focus, disabled, loading, error, empty)
Motion: | Element | Trigger | Animation | Duration | Easing |
Content: character limits, truncation, long and international strings, empty, loading and error copy
Edge cases: min/max content, slow network, missing data
Accessibility: focus order, names and roles, keyboard, announcements
Why: the reasoning behind any non-obvious decision
```

**External audit of a live public page (optional):** SlopScan (slopscan.co, by Elaya) checks a published page against anti-slop rules and returns a fix prompt. Use it only on public URLs, never on private or unreleased work, and treat its findings as input to this skill's critique, not as the verdict.

## Test and verification report
Whenever you verify UI, report: what was tested · how (tool or method per item, with the evidence) · results · what was **not** tested. Screenshots beat descriptions.
