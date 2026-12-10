# Anti-slop checks: which one, when

Three sources cover AI-made tells. They overlap on purpose, but each has one job, so run them in this order rather than all at once:

| Order | Check | Job | When |
|---|---|---|---|
| 1 | Impeccable detector (`npx impeccable detect`, offline list in `impeccable-rules.md`) | Mechanical: 31 slop and 32 quality rules a machine can measure (fonts, gradients, contrast, nesting, spacing) | Every build and redesign, before scoring |
| 2 | The tells in `../direction.md` | Product-level: defaults that don't fit *this* product's soul | Redesign audits (method step 2) and the final review |
| 3 | `no-ai-design-slop.md` (Meng To) | A passive gate while building, which keeps the chosen direction | During the build passes |

Use `audit-ai-design-slop.md` (with `no-ai-design-slop-catalog.md`) only for a full-site audit or when the user asks for one. Report each finding once, under the first check that caught it.
