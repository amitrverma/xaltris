# Working on the Xaltris website

Check Git status and the actual revision. Respect work in progress. Use [the project guide](docs/project-knowledge/README.md) as an index. Read the [decisions](docs/project-knowledge/decisions.md) and relevant [lessons](docs/project-knowledge/lessons.md) for material work. Keep private engagement records, customer information, secrets and raw evidence outside this checkout.

Respect the [Engineering Engine boundaries](docs/project-knowledge/engineering-engine.md). Preserve the full Engineering OS practice set. Extend it only where a general engineering practice warrants it. The Kit guides repeatable execution and evaluation. Keep business rules, decisions, project-specific checks and results with the project, even when shared tooling runs those checks.

For small, reversible changes, use the shortest workflow that verifies the requested result and satisfies explicit project requirements. For a local copy or style tweak, inspect the affected area, make the edit, check the result, run any explicitly required checks, and stop. Reserve Engineering OS and Kit workflows, independent review and broader checks for material changes or cases where the project or user explicitly requires them.

## Before a material change

- Before composing or changing a UI section, apply the [section rules](docs/project-knowledge/design-system.md#section-rules--18-december-2026) to every column and breakpoint. Keep website-wide visual rules in that record and page-specific content decisions in the relevant page record.
- Reuse the closest established UI component for equivalent interactions and verify the rendered result against it. For card carousels, apply the [carousel controls rule](docs/project-knowledge/design-system.md#carousel-controls) on phone and desktop.
- For material changes to how work is explained or evidenced, follow the [evidence presentation reference](docs/project-knowledge/design-system.md#presenting-evidence). Review the rendered candidate and reference side by side at desktop and phone widths, and record any deliberate differences.
- For homepage work, read the [homepage editorial record](docs/project-knowledge/homepage.md) first. Check the whole reading order against it, including when changing a single section. Keep the review draft separate from permission to implement. Record later owner corrections and what they supersede in the same record.
- Before the first homepage edit, identify the authorised change, untouched copy and layout, existing components and palette choices, and the source for any claim. Keep copy edits in the content layer where available. Reuse the shared section layout and established colour tokens. Do not invent a new colour, example, attribution or claim to fill a gap. Keep an unresolved choice out of the implementation and continue the supported work.
- Follow the current owner request and the accepted decisions. Draft copy, existing site text and inferred claims do not confer approval. During discovery the website stays frozen until Amit authorises implementation.
- Load only records relevant to the affected outcome. For new pages and UI changes start with the [design references](docs/project-knowledge/design-system.md). Compare the rendered journey with its closest equivalent and report any deviations. Consult the Engine record when its meaning or behaviour is affected.
- For service or positioning changes check the business, audience, engagement and voice records. For project or testimonial changes check the portfolio and evidence records.
- Use Xaltris Engineering to resolve this exact checkout and run preflight. Use Engineering OS for the applicable risk level. If the private tooling is unavailable, say which assurance is missing and continue safe repository checks. Never claim a Kit pass from inventory alone.
- Record the requested outcome, affected audiences and surfaces, exclusions, acceptance examples and risks before material work. Separate editorial choices from verified facts. Keep a record of decisions that supersede earlier ones.

## Preserve meaning across surfaces

Protect zero-to-one creation, existing product work and bounded business initiatives. Keep the two engagement models distinct. Ongoing support is by agreement for Xaltris-built software. Preserve approved case-study substance, quotes and attribution. Check shared components, FAQ and schema, metadata, social cards, contact prompts, standalone profile, PDF sources and actual downloads together.

## Verify and hand off

- For website layout or palette changes run the [site layout check](docs/project-knowledge/verification.md#site-layout) on the current checkout. Use PageIntro for inner-page introductions and SiteCta for shared contact prompts.

- Before handing off homepage changes, run the [local homepage check](docs/project-knowledge/verification.md#local-homepage-check) against this checkout. Report any failures separately from lint and preflight. Keep editorial review independent and do not change the website solely to clear a check while implementation is on hold.
Use [the verification plan](docs/project-knowledge/verification.md). Verify a representative success and a counterexample for each changed promise. For material work seek a fresh independent review of the exact candidate under the approved contract. Report unavailable checks honestly. Preserve source and task boundaries. Never send real enquiries, publish or deploy as a verification shortcut.

At handoff record what changed, evidence, outstanding risks and decisions. Update knowledge when a correction changes policy. Keep proposals for shared learning private pending owner review.
