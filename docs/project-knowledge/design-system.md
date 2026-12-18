# Design system

Baseline · [Global CSS](../../src/app/globals.css), [Engine](../../src/components/EngineeringEngine.module.css) and [examples](../../src/components/EngineExamples.module.css).

Keep the Xaltris identity. Use the existing Playfair Display and Montserrat hierarchy, deep green, sage, cream, red actions and gold accents. Verify contrast of text on actual backgrounds, especially gold on white. Use the shared type scale and layout primitives across pages.

## Section rules · 18 December 2026

- **DS01 · Eyebrow first.** In a section with an eyebrow, its top edge is the upper limit for all section content at every viewport width. This includes text, diagrams, captions, images and actions in adjacent columns. Aligning another column at the same height is fine. Keep the eyebrow in the first row of the shared layout. Avoid offsets that lift content above that row.
- **DS02 · Section backgrounds.** On 18 December 2026 Amit reserved green backgrounds for the site header and footer, superseding the earlier allowance for green sections. Use white and brand cream (`#f7f2ea`) throughout page content, including article headers and contact panels. Transparent sections may inherit either. No tinted, mixed or gradient alternatives. Preserve artwork, ink, icons and action colours in their separate roles.

For the site-wide visual update, visitors moving between the homepage, project evidence, articles, services and enquiry form should see a consistent hierarchy. Use a shared white introduction with its eyebrow above any columns. A light-on-light link or a form rising above the eyebrow fails this rule. Check narrow and wide layouts, link destinations and form readability. Preserve claims, attribution, published articles, legal text, downloads and submission behaviour. Standalone print assets retain their own design.

- **DS03 · Text colour.** Use the brand green (`#3f6759`) as the foreground on white and cream for primary headings and copy, replacing the near-black ink. Use `text-foreground` or inherit it. Keep reversed text on dark surfaces, muted supporting text and semantic or illustration accents distinct. Changing text colour must not recolour diagram backgrounds.

- **DS04 · Alignment.** Left-align page and section headings and all eyebrows. On Home, centre the three-line headline, supporting sentence and actions. Keep the Xaltris Technologies eyebrow on the same left margin as Why Xaltris. This keeps the section labels aligned at every width.

Apply these constraints when composing the section. The shared component should own positioning and map named background choices to established tokens. The [rendered check](verification.md#local-homepage-check) verifies the homepage separately. Record future site-wide visual rules here with scope, rationale and an example that violates the rule.

Preserve useful design decisions pending explicit changes. Keep the founder portrait credible, contact form beside the headline on desktop and stacked on mobile, and testimonials readable one at a time with accessible looping controls and attribution.

Illustrate relationships. Under [D11](decisions.md), the homepage puzzle and Engine are static, with all labels visible and no playback controls. Preserve legible connectors in the Engine, keyboard access and readable labels. Test narrow screens and zoom. Promote genuine product evidence only with permission.

Review desktop and mobile independently. Measure whether the first screen identifies the work and the engineer, how soon a visitor can recognise their need, and whether competing headlines or duplicated actions obscure the next step.
