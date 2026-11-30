# Conversion: what a landing page says and in what order

Read this for a full landing or marketing page, or its copy. `landing.md` decides how the page looks; this file decides what it argues. A landing page is not a homepage: **one offer, one audience, one primary action.**

## 1. Facts to settle first
Infer what you can from the brief and the product, then ask **one batch** only for facts you must not invent:
- **Action and offer:** the one primary action (trial, demo, buy, waitlist, download) and exactly what they get.
- **Audience:** who it's for, the problem they're solving, the top three objections, the traffic source (ads, search, social, email) and what visitors already know.
- **Proof:** logos, testimonials, numbers, case studies, screenshots or demo video, guarantee or cancellation terms.

Anything still missing: assume, say so in one line, and keep building.

## 2. Pick the page type (say why)
| Type | Use when |
|---|---|
| A. Hero plus sections | The product is clear from one screenshot. Most common. |
| B. Long-form story | Visitors need educating and skepticism has to be overcome. |
| C. Minimal conversion | High-intent traffic (known users, email), or a short offer such as a download or waitlist. |
| D. Comparison | Search intent is "X vs Y" or "best X for Y". |

## 3. Structure (the argument)
- **First screen:** headline (outcome plus audience), subhead (how and for whom, one or two sentences), primary CTA, one proof signal (logos, a stat or a short quote), and the hero visual.
- **Middle:** problem → solution, 3–5 outcome-led benefits, how it works in 3 steps, social proof. Optional: one large-type tagline statement whose words brighten one by one on scroll (`techniques/type-and-text-motion.md`). It counts as a supporting reveal, not the page's signature.
- **End:** FAQ (6–12 questions), risk reversal, then a final CTA identical to the top one.
- For high-friction offers, move the FAQ up. Proof sits beside the claim it supports, never only at the bottom.

## 4. Conversion copy
- **One primary CTA**, verb plus what they get ("Start free trial", "Book a demo", "Get the checklist"). Never "Learn more" or "Submit". No competing CTAs on the first screen.
- **Message match:** for ad traffic, mirror the ad's headline, promise and tone in the hero.
- **Benefits before features**, and specific: "Cut weekly reporting from 4 hours to 15 minutes", not "save time". Bullet form: **bold benefit** — the proof or detail.
- **Headline formulas:** "{Outcome} without {pain}" · "The {category} for {audience}" · "Ship {result} in {time}".
- **Reduce risk** with at least one of: free trial, free plan, no credit card, cancel anytime, money-back guarantee.
- **Facts:** on a real product, prices, stats, customer counts, testimonials and logos come only from the user or a real source. Mark gaps as `{{price}}` or `{{testimonial}}`; never make them up. In fictional demos, invented names and brands should fit the industry and region, and figures should avoid round numbers.
- **Pitfalls:** vague verbs ("streamline", "optimize"), a feature list with no outcomes, proof buried at the bottom, no clear next step.

## 5. Plan before code, build section by section
For a page from scratch, show this first: the outline, hero copy (headline, subhead, CTA, proof line), the benefits, the 3 steps, the FAQ, the index or noindex call with title and meta, and the page type with why. Then build in this order: hero → benefits → how it works → proof → FAQ → final CTA. Change one section per iteration; don't regenerate the whole page.

## 6. SEO and ship checks
- **Index** evergreen pages whose search intent matches the promise: a clear `<title>`, meta description, links from the homepage and feature pages, and the FAQ written as plain questions and answers (add FAQ schema where it fits). **Noindex** ad-only or time-bound campaign pages.
- **Before calling it done:** footer links to privacy and terms · a branded 404 · client-side form validation (email format, required fields) · a skip-to-content link · cookie consent where the jurisdiction requires it · a favicon · `og:image` and social tags · semantic `<nav>`, `<main>`, `<section>` · no dead `#` links (link it or show it disabled) · the current page marked in the nav · skeleton loaders shaped like the layout rather than spinners · the primary CTA visible in the first screen at 390px.

---
Adapted from landing-page-design by Elaya (github.com/elayadesign/ai-design-skills), MIT. See `CREDITS.md`.
