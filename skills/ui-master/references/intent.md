# Intent: every element earns its place

A master designer can explain every pixel. Nothing is there "because dashboards have it". For each element on the screen you should be able to say what it is for, who it is for, and why it looks and moves the way it does, and point to the line of the soul brief (`soul.md`) it serves.

## The intent ledger

While planning, keep a short ledger: one line per component or token decision. Include it in the report (a condensed form is fine).

```
<element>  |  job (what the person gets from it)  |  why this form  |  why this motion  |  brief line
Hero total |  "am I okay this month?" in 1 second | big mono figure, verdict headline | counts up once: reconciling | Value moment, Truth
Sync dot   |  trust the data is fresh             | small, beside the time           | pulses only while syncing  | Heartbeat
Bar chart  |  compare months, drill in            | bars (comparison), one accent    | tapped bar grows into view | Verbs: drill in
```

Rules:
- **No job, no element.** If you can't write the job, remove it, or merge it into something that has one.
- **Form follows the job.** Choose the shape, size and position for the job: the most important thing is biggest or first; things used together sit together (proximity); related things look alike (similarity).
- **Motion follows a verb or a state change.** Every animation names its trigger, what it tells the person, its duration and easing, and its reduced-motion version. Decorative motion with no meaning is removed.
- **Colour has a meaning.** Each colour role is written down ("green = reconciled/positive, used for nothing else"). A colour used for two meanings is a bug.
- **Copy carries the personality.** Each label, button and message is in the product's voice, specific, and says what happens next.

## Questions to ask of each kind of component

- **Navigation.** Does it answer: where am I, where can I go, how do I get back? Are the destinations named by what the person wants (their nouns), not by internal structure?
- **Primary action.** Is there exactly one per view? Does its label say the outcome ("Add statement", not "Submit")? Does pressing it feel physical (press state, immediate feedback, progress, a result you can see)?
- **Numbers.** What is the reference: vs last month, vs goal, vs budget? Are they formatted for this person (currency, locale, precision that matters)? Do changed numbers tween from the old value so the change is visible?
- **Charts.** What single question does the chart answer? Is the type right for it (trend → line, compare → bar, share → list or stacked bar, progress to goal → bar or ring)? Is the one series that matters highlighted, and can you interact (hover, tap, drill in)?
- **Cards.** Is this group really one thing? Would it be clearer without the box? (Not everything needs a card; space can group too.)
- **Lists and tables.** What will people scan for? Make that column the easiest to read. Is it sortable or searchable when it's long? Does it become cards or rows on a phone, not a sideways scroll?
- **Forms.** Does each field earn its place? Are good defaults filled in? Is the error inline, specific and kind, and does it appear as soon as it's knowable but not while the person is typing?
- **Empty state.** It's a first impression: does it show what this will look like, and give one clear way to start?
- **Loading.** Is the skeleton shaped like the real content? Does optimistic UI show the result at once where it's safe? Is there progress for anything over a second?
- **Errors.** Does it say what happened, in plain words, whether data is safe, and the one thing to do? Does it keep what the person typed?
- **Success.** Is the feedback proportional? A save gets a quiet tick; a real milestone (first goal reached) may earn a moment. Nothing celebrates routine actions.
- **Notifications and toasts.** Is it worth interrupting for? Can it be undone right there?
- **Settings.** Are the defaults right, so most people never need this?

## Meaningful details (the craft layer)

The details people never consciously notice, but feel:
- The focus ring matches the shape of the control and uses the accent.
- The cursor changes over things that can be dragged or clicked.
- Numbers use tabular figures so columns don't jiggle while they count.
- Long text truncates in the middle where the end matters (file names, account numbers).
- Tooltips appear after a short delay, and the next one appears instantly while you're scanning.
- The selection, hover, active and focus states each look distinct.
- Destructive actions are separated from safe ones, and ask once, specifically ("Delete 3 transactions?").
- On a phone, the main action sits in thumb reach, and the keyboard type matches the field (numeric, email).
- Times are relative when recent ("2 min ago") and exact on hover.
- Everything you can click looks clickable, and nothing that looks clickable isn't.
