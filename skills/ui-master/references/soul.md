# The soul of the product

Design starts with understanding, not pixels. A great designer spends the first hour with the product, its people and its data. Only then can every colour, curve and animation say something true about it. Skipping this step is what makes AI-made design feel like labour: competent but meaningless.

Do this before any visual decision. It costs a few minutes of reading and clicking, and it decides everything after.

## 1. Immerse: use it like its person would

Gather evidence, not impressions. Look at each of these that exists:

- **Use it.** Run the app and walk the main job end to end with real or realistic data: sign up, add the first thing, reach the moment of value, come back the next day. Screenshot each step. Note where you hesitated, what delighted you and what felt like work.
- **Read what it is made of.** The data model (types, schema, API) shows its nouns. The functions and routes show its verbs. The README, docs, commit messages, comments and existing copy show its voice and what its makers care about.
- **Read what it shows.** Real numbers and their ranges, the states the data can be in (empty, one item, a thousand, stale, failing, live), how often it changes, what is private.
- **Read who uses it.** Their context: phone on a commute or a desk with two monitors; glancing for two seconds or working for two hours; calm or anxious; expert or first-timer. Their stakes: money, health, reputation, fun.
- **Read its neighbours.** The two or three best products doing the same job, and one great product from a different field that shares its feeling (see `benchmarks.md`). Note what they do well and where this product should be different.

If the product doesn't exist yet, interview the brief: ask about (or propose and confirm) the person, the job, the moment of value and the feeling.

## 2. Find the soul

Answer these in plain sentences, from the evidence above. Don't move on until each answer is specific enough that it couldn't belong to a competitor.

1. **Essence.** What it really is, in one sentence of everyday words, without the category name. Not "a personal finance dashboard" but "a private statement that tells you, honestly and without judgement, where your money went and whether you're okay".
2. **The person and their before → after.** How they feel when they open it, and how they should feel when they close it. ("A little anxious and curious" → "in control, nothing hidden".) The whole design is the path between those two feelings.
3. **The verbs.** The three to five things the product *does*, as verbs: reconcile, sync, grow, alert, settle. These become the motion vocabulary.
4. **The nouns and their material.** What the main objects would be if you could hold them: a statement on paper, a ticket, a plant, a map, a vinyl record, an instrument panel. This is the world, and it sets the palette, texture and type.
5. **The heartbeat.** What is genuinely live or changing in it (a sync, a price, a timer, a streak, someone typing), and how often. Only these things may move on their own. This is what "alive" means for this product.
6. **The moment of value.** The single screen or second where the person gets what they came for. It earns the richest design, the signature moment.
7. **Personality as a person.** If the product walked in, who would it be? Three adjectives and a sentence of behaviour ("a calm accountant friend who never lectures, notices things before you do and shows the receipts"). The banned adjectives from `direction.md` apply.
8. **What it must never feel like.** Two or three anti-goals that rule things out: "never a casino" (for a trading app: no confetti on a buy), "never clinical" (for therapy), "never a toy" (for medical data).
9. **The truth to dramatise.** The one honest fact about the product that the design can act out. A sync app reconciles: things slide into agreement. A budgeting app has limits: shapes fill toward an edge. A weather app is about the sky: light and colour follow the real forecast.

## 3. Write the soul brief

Put it at the top of your plan and show it to the user before building (unless they said "just do it"). Keep it to about 10 lines:

```
Essence:      <one sentence>
Person:       <who, where, how long, stakes>  ·  feels <before> → <after>
Verbs:        <3–5 verbs>
World:        <material>  →  palette <how>, type <how>, texture <how>
Heartbeat:    <what is live, how often>  →  the only ambient motion
Value moment: <screen/second>  →  the signature
Personality:  <3 words>; <one sentence of behaviour>
Never:        <2–3 anti-goals>
Truth:        <the fact the design dramatises>  →  <how>
```

## 4. Translate the soul into every layer

Each design decision should trace back to a line of the brief. Use this table to do the translation, and write the reason down next to each token:

| Layer | Ask | Example (private finance ledger) |
|---|---|---|
| Colour | What colour is this world, and what does the accent *mean*? | Paper and ink neutrals; ledger green means "reconciled / in the black", used only for that. Red only for real overspend. |
| Type | How does this personality speak? What do its numbers look like? | A calm humanist sans for words; figures in a tabular mono, like a printed statement. |
| Shape | Is this world soft, sharp, folded, machined? | Paper: small radii, hairline rules, a ruled margin. |
| Texture and depth | What is the material's surface? | A faint ruled grid that fades, the lit edge of paper on a desk. |
| Motion | How does each verb move? | Reconcile: figures count and settle, no bounce. Sync: a quiet line sweeps once. Drill in: the bar you tapped grows into the next view. |
| Sound and haptics | Would this world make a sound? | A soft tick when a sync completes (off by default). |
| Copy | How does the personality talk? | Plain, specific, non-judgemental: "You spent more than you earned" rather than "Uh oh!". |
| Empty, loading and error states | What does the personality do when there's nothing yet, or something's wrong? | Empty shows a sample statement and one way in; an error says what failed and what to do. |

## 5. Soul check (repeat at the end)

- Read the brief, then look at the screen. Can a stranger guess the essence and the personality from the screenshot alone, with the logo hidden?
- Point at any element. Can you say which line of the brief it serves? If not, change it or remove it.
- Does the person's "after" feeling come true at the value moment?
- Is anything on the "never" list present?
- Swap in a competitor's name. If the screen still fits, the soul isn't in it yet.

## Worked examples of soul → design

- **A meditation timer.** Essence: "a quiet room you step into for ten minutes". Heartbeat: the breath and the timer. Motion: a single shape expands and contracts at the breathing rate you set. Nothing else moves. Palette from dusk light. No numbers on screen until the end.
- **A developer deploy tool.** Essence: "a launch pad that tells you it worked before you have to ask". Verbs: build, ship, roll back. Heartbeat: build logs and deploy status. Motion: logs stream, and a status line runs to the edge and resolves into a check. Palette: dark (where developers live), with one signal colour meaning "live". Mono where it is real code.
- **A kids' reading app.** Essence: "a friend who is delighted when you finish a page". Verbs: read, earn, collect. Motion: springy, with overshoot (play is the point here), and celebrations at real milestones only. Palette from picture books. Big touch targets.
- **A trading app.** Essence: "a calm instrument for decisions with real money". Never: a casino. Heartbeat: live prices, so numbers tick with a brief tint toward up or down that fades. Value moment: the position and its P&L, set large. No confetti, no streaks.
- **A recipe site.** Essence: "a kitchen companion with flour on its hands". World: kitchen materials and real food photography. Motion: steps advance like turning a card; the timer is the only live thing. Readable at arm's length, with big type in cook mode.
