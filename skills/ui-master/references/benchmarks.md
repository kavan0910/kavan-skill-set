# What the best teams do (take the principle, not the look)

These are lessons from products and design systems widely regarded as the best. Copying their look is a tell; taking their *reasoning* and applying it to this product's soul is the job. When a product's neighbour is listed here, study what makes it right for its people, then decide where this product should be the same and where it should differ.

If you need current details (a recent redesign, a new guideline), look them up: the Apple Human Interface Guidelines at developer.apple.com/design, Material 3 at m3.material.io, Meta's design writing at meta.com/design-at-meta, and the live sites themselves. Treat third-party "design system inspired by X" files as unverified.

## Apple (Human Interface Guidelines)
- **Clarity, deference, depth.** Content is the hero; the interface steps back; layers and motion explain hierarchy and where things come from.
- **Motion is purposeful and optional.** Add motion only where it supports the experience, never for its own sake. Don't make motion the only way to convey information. Feedback motion follows the gesture and feels physically real. Minimise motion in peripheral vision. (HIG, Motion.)
- **Materials and motion are designed together.** Liquid Glass (2025) combines the optics of glass with fluidity. Apple warns against overusing it: use it for controls and navigation that float above content, sparingly, and respect the reduce-transparency and reduce-motion settings.
- **Fluid interfaces** (WWDC 2018, *Designing Fluid Interfaces*): respond instantly, move 1:1 with the finger, keep momentum, allow interruption and reversal at any point, use springs.
- **Typography and layout** respect Dynamic Type and safe areas; touch targets are at least 44pt.
- **Take away:** a calm interface where content leads, motion explains and responds, and materials are reserved for the layer that floats.

## Meta (Facebook, Instagram, WhatsApp, Threads)
- **Familiarity and trust at scale.** Billions of people across abilities, devices and connections: patterns stay familiar, so people never have to relearn.
- **Systems, not screens.** Each design system is built from foundations (tokens), components and principles: rules for applying them consistently. Meta runs more than 20 such systems.
- **Content first, chrome recedes.** Photos, video and people's words get the space. The interface is a neutral frame.
- **Performance is UX.** Fast on low-end phones and slow networks; skeletons and optimistic UI everywhere; data-light defaults.
- **Research-led.** Decisions come from how people actually behave, tested and measured, not from taste alone.
- **Designing AI products** (Meta GenAI design principles): create familiarity, design for trust (show what the system did and why, let people correct it), and stay open and collaborative.
- **Take away:** design the system, test with real behaviour, and make it fast and trustworthy for everyone, not only on a designer's MacBook.

## Linear
- **Speed is the feeling.** Instant interactions, keyboard-first (Cmd-K for everything), optimistic updates. The product feels like a precise instrument.
- **Show the real product.** The homepage leads with the actual interface at full width; a screenshot that survives full width proves more than any adjective.
- **Restraint with one flourish:** dark, precise type, subtle gradients of light, motion tied to scroll.
- **Take away:** make the main path fast and keyboardable, and let the real product be the hero.

## Stripe
- **Precision as brand.** Exact copy, beautiful documentation with live code, every detail considered.
- **Explain by showing.** Live, interactive demos of the product in the page (cards that animate, code that runs).
- **A signature you can recognise from a thumbnail:** the angled, multi-colour gradient became the brand. Its lesson is "own one unmistakable motif", not "use a gradient".
- **Take away:** demonstrate rather than describe, and own one motif.

## Vercel
- **Dark by default where its people live;** a black-and-white system with almost no colour, so the one signal colour means "live".
- **Live previews and real-time status** as the hero: the product working is the marketing.
- **Take away:** match the environment of the person, and make the live state the moment.

## Airbnb
- **Trust through people and places.** Real photography, faces and reviews carry the design. The system (DLS) keeps it consistent across platforms.
- **Illustrated motion** (Lottie was born there) for onboarding and empty states, never in the way of booking.
- **Take away:** real content builds trust; motion supports the job.

## Spotify
- **Colour comes from the content:** album art tints the player and backgrounds.
- **Take away:** let the product's own data colour the interface.

## Duolingo
- **A character with a soul** (the owl) and celebration at real milestones; streaks with stakes. Sound and haptics reinforce progress.
- **Take away:** when delight fits the soul, commit to it fully and earn every celebration.

## Things, Raycast, Arc and Notion
- **Things:** calm, tactile, beautiful spacing; motion makes tasks feel light. **Raycast:** keyboard speed, a command palette as the product. **Arc:** the browser reimagined around how people actually use it; playful details. **Notion:** blocks as the core metaphor; a quiet canvas.
- **Take away:** a single strong metaphor, executed consistently, beats a pile of features.

## Award-level web (Awwwards, FWA, Godly, Land-book)
- Sites that win pick one big idea that acts out the product (a scroll journey through the product, a 3D object you can turn, type that reacts) and execute it perfectly, with fast load times and a still fallback.
- **Take away:** one idea, perfectly built, tied to the product. See `signature-effects.md`, `living-subject.md` and `techniques/INDEX.md`.

## Universal principles behind all of them
1. Understand people first (research, observation, use).
2. Content and the main job lead; chrome recedes.
3. One clear motif or idea, consistently applied.
4. Respond instantly; motion explains and responds.
5. Systems over one-off screens.
6. Accessible and fast for everyone.
7. Test with real behaviour and measure, then iterate.
