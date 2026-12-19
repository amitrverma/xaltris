# Design system

Baseline · [Global CSS](../../src/app/globals.css), [Engine](../../src/components/EngineeringEngine.module.css) and [examples](../../src/components/EngineExamples.module.css).

Keep the Xaltris identity. Use the existing Playfair Display and Montserrat hierarchy, deep green, sage, cream, red actions and gold accents. Verify contrast of text on actual backgrounds, especially gold on white. Use the shared type scale and layout primitives across pages.

## Section rules · 18 December 2026

- **DS01 · Eyebrow first.** In a section with an eyebrow, its top edge is the upper limit for all section content at every viewport width. This includes text, diagrams, captions, images and actions in adjacent columns. Aligning another column at the same height is fine. Keep the eyebrow in the first row of the shared layout. Avoid offsets that lift content above that row.
- **DS02 · Section backgrounds.** Apply Soft Gold Wash across the website under [D31](decisions.md#d31--soft-gold-wash-across-the-website-19-december-2026). Use white, pale gold paper (`#fffcf4`), light gold (`#fbf5e6`) and the stronger gold wash (`#f7eed6`). Use pale gold on page introductions, light gold for general tinted content, and the stronger wash for Why Xaltris and Selected work. Use the shared gold divider (`#dfcf99`) on content outlines and retain brand gold (`#d9bf69`) for accents. Reserve solid green surfaces for the header and footer. Keep artwork, ink, icons and action colours in their separate roles.

For the site-wide visual update, visitors moving between the homepage, project evidence, articles, services and enquiry form should see a consistent hierarchy. Use the shared pale gold introduction with its eyebrow above any columns. A light-on-light link or a form rising above the eyebrow fails this rule. Check narrow and wide layouts, link destinations and form readability. Preserve claims, attribution, published articles, legal text, downloads and submission behaviour. Standalone print assets retain their own design.

- **DS03 · Text colour.** Use the brand green (`#3f6759`) as the foreground on white and cream for primary headings and copy, replacing the near-black ink. Use `text-foreground` or inherit it. Keep reversed text on dark surfaces, muted supporting text and semantic or illustration accents distinct. Changing text colour must not recolour diagram backgrounds.

- **DS04 · Alignment.** Left-align page and section headings and all eyebrows. On Home, centre the three-line headline, supporting sentence and actions. Keep the Xaltris Technologies eyebrow on the same left margin as Why Xaltris. This keeps the section labels aligned at every width.

Apply these constraints when composing the section. The shared component should own positioning and map named background choices to established tokens. The [rendered check](verification.md#local-homepage-check) verifies the homepage separately. Record future site-wide visual rules here with scope, rationale and an example that violates the rule.

Preserve useful design decisions pending explicit changes. Keep the founder portrait credible, contact form beside the headline on desktop and stacked on mobile, and testimonials readable one at a time with accessible looping controls and attribution.

Illustrate relationships. The Why Xaltris relationship illustration and the Engine are static. Keep the surrounding benefit copy and all Engine labels visible. Preserve legible connectors in the Engine, keyboard access and readable labels. Test narrow screens and zoom. Promote genuine product evidence only with permission. See [D11](decisions.md) and [D29](decisions.md#d29--why-xaltris-presentation-19-december-2026).

Review desktop and mobile independently. Measure whether the first screen identifies the work and the engineer, how soon a visitor can recognise their need, and whether competing headlines or duplicated actions obscure the next step.

## Carousel controls

Use the testimonial carousel as the site reference for equivalent card carousels. Place Previous on the left and Next on the right, both vertically centred on the card, at every breakpoint. Omit visible position counters such as “1 of 6”. Use the shared [CarouselControls](../../src/components/CarouselControls.tsx) and keep keyboard focus visible. Announce the active item accessibly when needed.

The [site layout check](verification.md#site-layout) checks the rendered arrow placement and flags a visible count. A number above the card or a toolbar of arrows along the top fails the rule.

## Presenting evidence

Use [Fractional CTO](../../src/app/fractional-cto/page.tsx) as the reference for pages that explain work or show evidence. Separate the outcome, the example and the supporting detail so visitors can scan the page before reading closely. Use titled cards for distinct examples or meaningful groups of related examples. Use a sequence when the order of the work matters. Reuse the same card treatment for equivalent content and let the page purpose determine its reading order.

For shared informational cards, use the section colour as the card fill, with a thin sage outline and rounded corners. Keep the surface flat. The Vibe to Viable steps on white illustrate the accepted level of contrast. Apply the same principle on cream through [ContentCard](../../src/components/ContentCard.tsx).

On Portfolio, give each summary a distinct outcome, and use individually titled cards for the Capita products and other enterprise solutions. The Portfolio introduction remains headline-only. A single prose column with empty space beside it or a long undifferentiated list of multiple products fails this comparison even if typography, palette and overflow checks pass.

Before a significant layout change, identify the closest reference and what the candidate should share with it. Review the rendered pages side by side at desktop and phone widths. Document deliberate differences. When a refinement changes the shared pattern, record the decision and update the component and project checks together.
