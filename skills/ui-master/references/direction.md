# Direction and the tells of AI-made UI

## The five-line direction

Write the soul brief first (`soul.md`); the direction is its translation into design. Derive each line from what the product does and who uses it, and point each line back to the brief.

- **Product.** What it does and for whom, in one plain sentence. If the brief doesn't say, propose one subject, audience and main job, and confirm it.
- **Character.** Two or three concrete words, such as `calm, exact, a little warm`. Banned: clean, modern, sleek, minimal, premium. They describe every template.
- **World.** The place or material the product belongs to: notes near paper and ink, monitoring near instruments and night shifts, travel near maps and window light. The world sets the neutral tint, the accent and the visual.
- **Moments.** One or two places that get rich colour, material and detail, taken from what the product actually shows: a carefully drawn chart, a rendered object, a live status.
- **Signature.** One small detail only this product would have, used consistently, such as keycaps for a developer tool or a route line for a delivery app. One detail, not five.

Ask "what is this, really?" and let the answer become the interface. A tool that runs your laptop's sessions while you're away can show them as a house with lit windows. A metaphor that comes from the product's truth beats a fashionable style every time. Keep a real brand (logo, colour, typeface) and build the direction around it. A violet-to-blue gradient, sparkles or glow is not a brand, even if it's in the logo.

## How much to change (redesigns)

Audit first, using the tells below. List each one with where it lives.
- **Heavy:** many tells across colour, type, icons and copy. Run every pass.
- **Light:** mostly designed, with a few tells. Fix only what the audit found, keep the existing palette, type and layout, and suggest bigger ideas without applying them.
- **None:** say so. Offer two or three refinements with exact values, and apply them only if asked. Never change a good screen just to make it different.

## The tells (sign → fix)

**Defaults that cluster across AI output.** Fine when the brief asks for them, but they read as unchosen otherwise:
1. Cream (#F4F1EA) with a high-contrast serif and a terracotta accent (#D97757, which is Claude's own accent, so it reads as a tell).
2. Near-black with one acid-green or vermilion accent.
3. Broadsheet hairlines, zero radius, newspaper columns.
4. The SaaS card kit: identical rounded cards, one radius everywhere, a soft grey shadow, gradient washes.
5. Template chrome: tracked ALL-CAPS eyebrows, "A · B · C" meta, "WORD — fragment" labels, #0B0B0B used as black, a mono face for every small label, "→" on every button.

**Rhythm.** This is the single strongest tell.
- Uniform spacing everywhere, with groups no tighter than the gaps between them → tighter gaps inside a group, larger between groups.
- One-off values like `mt-[13px]` → steps on the 4px scale.
- Rows of uneven heights, or sibling cards with uneven padding → one height, one padding.
- The same type scale on every project → a scale chosen for this content.

**Surfaces and colour**
- Hue gradients on surfaces, buttons or the active nav item; gradient text; coloured glows or shadows; radial blobs; neon borders → remove them. Depth comes from surface steps and hairlines. This is about the chrome (nav, buttons, every card at once). The hero moment may use a single-hue accent aurora, a faint glow on the one series that matters, and a pointer light; that is the budgeted richness, not a tell.
- Five near-identical text tints → three text roles from one ramp.
- Everything highlighted → one accent, used once or twice per screen.
- Glass cards with a coloured shadow → a plain raised surface with a hairline.

**Type**
- Headings at 800–900 weight → 400–600, with size and colour carrying hierarchy.
- Uppercase tracked labels → sentence case.
- Mixed number formats → one format, `tabular-nums`.
- Negative tracking on small text → 0.
- Italic, bold or colour on one word of a headline → let the whole type treatment do the work.

**Icons**
- Emoji as icons, status or decoration; ✨ for anything AI → one line set (the project's own, else lucide), 16–18px, stroke 1.5, coloured like the text role.

**Copy**
- Greeting headlines ("Welcome back! 👋") → name the page or period.
- Exclamation marks, hype words (supercharge, seamless, unlock, magic), "AI-powered" everywhere → plain statements.
- `+12%!!` → `+12% vs last month`.
- `Search anything...` → `Search`.
- Fake data (`$123,456`, `[X]`) → plausible values.
- Unsourced social proof → ask, then make it specific or remove it.

**Components**
- Glowing pills for counts or shortcuts → quiet mono text or a keycap.
- `PRO`, `New ✨`, `Beta 🚀` everywhere → remove, or keep one quiet text badge.
- Everything a pill → radius by size.
- Sparklines stuffed into every stat card → number, label, change.
- Equal cards side by side → varied widths, with one main chart.
- Gradient logo tile → the wordmark plus a flat mark.

**Heroes**
- The AI hero: a big headline, one line of text, two buttons and a row of logos, all on the first frame → one of the seven openings in `hero-reveals.md`, chosen from the product's world.
- A pill badge above the headline, everything centred, three or more buttons, avatar rows, floating orbs or grids → one primary and one secondary action, an asymmetric split or a scene, and one real visual.

**Motion**
- `animate-pulse` on things that aren't live, shimmer on headings, parallax, `transition-all`, `hover:scale` on cards, everything flying in from different sides → see `motion.md`.

**Template look after cleanup.** A grey #161616 page, Inter, white text and the old brand colour on one button is clean but generic. Tint the ramp toward the world, take the accent from it, and add the signature.
