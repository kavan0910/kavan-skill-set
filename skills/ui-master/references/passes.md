# The nine passes, with starting values

Finish each pass across the whole screen before starting the next. These values are starting points: keep a project's existing good system and fix only how it's used. When nearly every line changes, plan all the passes, then write the screen once.

## 1. Spacing
- Scale: 4 8 12 16 20 24 32 40 48 64 80 96 128. Any multiple of 4 is fine. Use 2px only for nudges inside controls.
- Inside a control 4–12. Related items 2–8. Between groups 12–24. Between sections 32–64 (80–128 on landing pages).
- Rows: 32 compact, 36 default, 40–44 touch. Navigation rows 32–36 with a 2–4 gap. A section label sits 24 below the previous group and 8 above its own items.
- Padding follows density: panels 16, cards 20–24, page edges 24–32.
- Equal things get equal sizes. Icons, labels and numbers (right-aligned) each sit in one column.
- App shell: sidebar 240–280, top bar 56–64, content fluid up to about 1440–1600. Never squeeze an app into a narrow centred column.

## 2. Colour
- Use one neutral ramp tinted toward the world, for background, surfaces, hairlines and text. App surfaces stay near-grey; landing pages may tint further.

| Dark | Graphite | Warm | Ink | Light | Graphite | Warm | Ink |
|---|---|---|---|---|---|---|---|
| deepest | #0f0f10 | #12110f | #07080d | page | #fafafa | #f7f4ee | #f5f7fa |
| page | #141415 | #161513 | #0b0d14 | card | #ffffff | #fdfbf7 | #ffffff |
| card | #19191b | #1c1a18 | #11141c | raised | #f4f4f5 | #efe9df | #eceff4 |
| raised | #232325 | #262421 | #1a1e28 | text 1 | #171717 | #1f1b16 | #111827 |
| text 1 | #ededed | #efe9de | #eef0f5 | text 2 | #525252 | #5e554a | #4b5565 |
| text 2 | #a1a1a6 | #aaa398 | #a3a9b8 | muted | #737373 | #7b7266 | #6b7487 |
| muted | #85858b | #8a847a | #7a8296 | | | | |

- Hairlines are text-1 at 6–10% opacity. Use three text roles; muted is for meta only.
- **One accent** covering a few percent of the screen: the primary action, the selection, one key figure. Take it from the brand, or else from the world (warm: amber, coral or ember; cool: cobalt, teal or sky; natural: moss or sage). Avoid purple-to-blue unless the brand really is purple.
- Text on the accent needs ≥ 4.5:1. Accent used as text on light surfaces needs a darker shade.
- On dark themes, an off-white primary button with dark text often reads as more deliberate than a coloured one.
- Semantic colours carry meaning only, toned into the palette: positive #4cc38a / #16a34a, negative #e5484d / #dc2626.
- Depth: on dark, surface steps plus hairlines, with an optional `inset 0 1px 0 rgba(255,255,255,.12)`. On light, `0 1px 2px rgba(0,0,0,.05)` for small elements and `0 8px 24px rgba(0,0,0,.06)` for floating ones.
- Gradients only as a small tone shift within one neutral, never hue to hue.
- Tokens are semantic (`--surface`, `--text-2`, `--accent`), mapped per theme. No raw hex in components.

## 3. Icons
Use one set (the project's own, else lucide) at 16 or 18px with stroke 1.5. Icons take the text role's colour, never their own. Keep a fixed icon box width and an 8–10px gap to the label. Drop icons that add nothing; for categories, use a small status dot.

Decorative icons next to text get `aria-hidden`. A meaningful standalone icon needs a text alternative. Icon buttons need an accessible name.

## 4. Copy
Words exist to make the interface easier to understand and use. Write from the user's side: "notifications", not "webhook config".
- **Headlines** say what the product does for whom, using the facts already on the page. Name the page or period instead of greeting.
- **Buttons** are verb plus object and say exactly what happens: "Save changes", "Create account". An action keeps its name through the whole flow: "Publish" → "Published".
- **Errors:** what happened, why, how to fix it. No apologies, never vague.
- **Empty states:** what this is, why it's empty, how to start. An empty screen is an invitation to act.
- **Confirmations:** "Delete 3 files?", the consequence ("This can't be undone"), and buttons named for the action ("Delete files" / "Keep files").
- **Loading text** sets expectations. Tooltips never state the obvious. Onboarding brings in one concept at a time.
- Sentence case. No exclamation marks. No trailing period on labels, buttons or headings. No hype words.
- Changes say what they compare to. Numbers use one format.
- Mock data is plausible. Never invent features, claims or data.

## 5. Type
- Choose type for the character. One family for the interface, plus at most one clearly different partner: a mono for figures and meta, or a display face for large headlines. Default to the platform's system font unless the character asks for something else. Swap out a default nobody chose (such as Inter) when a better fit exists.

| Character | Interface | Partner |
|---|---|---|
| precise, technical | Geist, Inter, IBM Plex Sans | Geist Mono, JetBrains Mono (figures) |
| warm, human | Instrument Sans, DM Sans, Figtree | Instrument Serif or Newsreader (hero only) |
| editorial | Inter or Instrument Sans | Newsreader, Fraunces |
| playful, bold | Space Grotesk, Bricolage Grotesque | a mono for small labels |

- For more options, run `python3 scripts/search.py "<mood>" --domain typography` (pairings) or `--domain google-fonts`.
- Scale: meta 12/16 · captions 13–14/20 · body 14–15 (app) or 16+ (reading)/1.5 · card figures 28–32 · page title 28–36/1.15 · hero 56–72 desktop, 36–44 mobile/1.02–1.08.
- Weights: 400–500, with 600 only for rare emphasis. Hierarchy comes from size, colour and leading working together.
- **Tracking varies with size:** 0 under 16px (small muted text may go to +0.01em), −0.02em from 40px, −0.03em from 56px. Leading runs inversely: tight on display, about 1.5 on body. Keep lines under 80 characters.
- Use `tabular-nums` for figures. No italic for emphasis. Respect the user's text size: use rem/em, so larger text doesn't break the layout.

## 6. Layout
- Keep the sections and their order. Proportions and alignment inside a section may change.
- Hero options: (a) a scene, meaning one wide image from the world with the headline on its calm area and the product view rising from the bottom edge; (b) an asymmetric split with the visual taking at least half the width; (c) text over a large product view. Stacked and centred is only for a short hero with no visual.
- Long headlines align left. One primary action and at most one secondary. Navigation: logo, links, one button, and a quiet "Log in" text link.
- Compose the first screen as a whole, with no dead empty band, at 1440 **and** at 2560. A fixed `max-width` around 1200px is the most common big-screen failure: step the content width up at ≥1700px and ≥2200px, and scale gutters, padding, chart heights and display type with it.
- On mobile, stack in reading order with the visual after the actions, and simplify dense previews rather than shrinking them (text ≥ 11px).
- Navigation: ≤ 5 bottom tabs on phone, predictable Back, deep links. Every screen answers: where am I, where can I go, how do I get out.

## 7. Details
- **Radius:** keycaps and tags 4–6, controls 8–10, cards 12–16, panels 14–20. Nested: inner = outer − padding, never below 4.
- **Buttons:** hero 44–48 tall, navigation 32–36, side padding 16–20. Secondary buttons use the raised surface plus a hairline.
- Counts and meta are quiet text. Shortcuts are keycaps.
- **Stat cards:** label, figure, change with its reference.
- **Charts:** pick the type for the data (trend → line, comparison → bars, share → stacked bar or list, goal → progress). One main chart, two-thirds width and 280–360 tall. Supporting data in a smaller form of a different kind. Muted grid, mono labels, one accent on the series that matters. Use `--domain chart` to choose.
- **States:** hover and focus stay inside the palette, with a visible focus ring. Active is a small surface step plus a hairline. Disabled is clearly disabled. Table header, current value, selection and focus each look distinct.
- **Stock patterns get a considered alternative, unless the content truly needs them:**
  - Accordion FAQ → a side-by-side question list or searchable help.
  - A three-card testimonial carousel with dots → a masonry wall or one strong quote.
  - Three-tower pricing → the recommended tier marked by colour and weight, not extra height.
  - Modals for simple edits → inline editing or a slide-over.
  - A sun-and-moon theme switch → follow the system setting, with a choice in settings.
  - A four-column link-farm footer → the main paths plus the legal links.
  - A single coloured border on one side of a card → all round or none.
- The signature detail appears where it belongs and nowhere else.

## 8. Visuals
- Remove filler: blobs, orbs, nebulas, floating cubes, robots, brains, and any texture that isn't from the product's world.
- Then add the moment back on purpose. A texture from the product's world (a ruled ledger grid for finance, a contour map for travel), masked so it fades out, plus a slow accent aurora behind the hero summary, gives depth without becoming filler. Filler is decoration with no meaning; a world texture says what the product is. An app with no visual moment at all fails, just as one covered in blobs does.
- Apps and dashboards rarely need generated images. Their moments come from the product: a carefully drawn chart, beautifully set figures, real content, a live status, or a physical object built in code (a payment card with a chip and a number).
- Landing heroes get something true. With an image tool, use a wide scene from the world with calm space reserved for the text. Without one, build a product preview in code with plausible data and one moment inside it.
- **Image prompt recipe:** subject from the world · composition (subject on one side, calm negative space where the text goes) · light and material · palette matching the ramp and accent · "no text, no logos, no UI". Match the image background to the page and mask its edges softly.
- No tool available? Write the prompt and leave a slot of the right size, not a labelled placeholder.

## 9. Motion
Decide what moves and why from `alive.md` (each soul verb gets one motion; only live things move on their own). Technical details are in `motion.md`. In short:
- Remove: looping motion on things that aren't live, `transition-all`, card `hover:scale`, bounce on simple UI, parallax.
- Keep: hover as a colour or surface change, press at scale 0.97–0.98, menus that fade and rise 6–12px from their trigger, changed numbers that tween.
- Add (required on a redesign): one entrance choreography (the hero rises out of a slight blur, figures count up, sparklines draw in left to right with a `clip-path: inset(0 100% 0 0)` → `inset(0)` wipe (the dash trick breaks with `vector-effect: non-scaling-stroke`), cards stagger in at 40–60ms each); a pointer-following light on cards (a radial gradient at `--mx`/`--my`, with a matching masked border glow, behind `@media (hover: hover)`); and slow ambient drift (20s or longer) only inside the hero's background. All of it sits behind `prefers-reduced-motion: no-preference`.
- One curve, `cubic-bezier(.22,1,.36,1)`. Durations: feedback 120–180ms, menus 160–220ms, entrances and sheets 300–500ms, stagger 40–60ms across at most 6 items.
- At most one entrance on load.

---
Passes, tokens and tells are adapted from unslop by Damir Sokolovsky (@heydamir), CC BY 4.0.
