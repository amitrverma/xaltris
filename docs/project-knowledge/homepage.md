# Xaltris homepage editorial record

18 December 2026 · Owner Amit Verma · Draft 1 for editorial review

## Resume here

On 18 December 2026 Amit requested website implementation, ending the hold on implementing Draft 1. See the [current copy](../../src/content/homepage.ts) and [section layout](../../src/app/page.tsx). The original draft below preserves the editorial history. Implementation tightens the benefit captions, clarifies support by agreement and identifies the unlinked multi-tenant example as earlier corporate work. Use the shared HomeSection for every section after the hero so the eyebrow precedes both columns and the surface comes from the approved palette. Keep later changes dated and identify what they replace.

## Owner direction

- Follow the visitor’s questions in order. What do you do? What do I gain? How can one person deliver it? How does that work in practice? What have you delivered? How can we talk?
- Keep the centred three-line hero and regular-weight supporting sentence. Below it, use consistent left-aligned eyebrows, headings, spacing and established brand colours. The current grey backgrounds are not approved design references.
- Present the five benefits under a compact, static collaboration illustration. Keep their existing wording and order. [D29](decisions.md#d29--why-xaltris-presentation-19-december-2026) replaces the puzzle. Explain OI before AI, then show the static Engineering Engine. No playback controls. Keep the illustrated stories off Home, including the booking and payment scenario.
- Later owner correction, 18 December 2026. Swap the two cards in the Engine diagram so AI agents sit in the centre and Amit’s Original Intelligence card sits at upper right. This replaces the original placement and the production feedback arrow. Show that tests and reviews guide decisions during the build.
- Close with the owner’s “An engineer first.” reference. Use an experience statement, an Explore my work link, three compact rows with right-aligned categories and a final fractional CTO invitation with a Let’s talk link. Follow this immediately with the FAQ section before the footer.
- Use About, Portfolio, Blog and Contact in that order in the desktop and mobile header. Link the logo to Home. See [D23](decisions.md#d23--header-navigation-19-december-2026) and [information architecture](information-architecture.md).

## Complete editorial draft

The following is the proposed copy in reading order. Italic placement notes describe the illustrations.

### Xaltris Technologies

**AI-Native,**<br>
**One-Person Software**<br>
**Engineering Team.**

I design, build, deploy and maintain software — independently.

**Let’s talk about your software →** · How I work →

### Why Xaltris

#### One engineer. A direct working relationship.

You work directly with me throughout the engineering lifecycle. The understanding I develop of your business stays with me through every design decision, every line of code and every release.

*Five-piece circular illustration with the following content.*

**Single-point accountability**

The same person who understands your business requirement designs, builds and takes your software live.

**No handoffs**

You communicate directly with the engineer building your software, reducing coordination overhead and communication gaps.

**Faster execution**

AI extends my engineering capacity, allowing me to execute multiple engineering activities in parallel without proportionately increasing headcount.

**Business-aligned engineering**

My understanding of your business informs the architecture, technology choices and implementation of your software.

**Production-ready from day one**

Everything required to take your software live and keep it running is considered from the very first engineering decision.

### OI + AI

#### How one engineer can do the work of a team.

**OI · Original Intelligence**

Over two decades of building and running software have shaped my engineering judgment, practices and approach to solving business problems.

I call this Original Intelligence.

**AI · Artificial Intelligence**

AI agents extend my ability to execute across the software engineering lifecycle, from requirements analysis and architecture through development, verification, deployment and operations.

I bring these two forms of intelligence together through an engineering system I have developed for building software.

### How I work

#### The Xaltris Engineering Engine.

Every software project has its own business context, constraints and engineering requirements. The Engine brings that knowledge together with my accumulated engineering practices and the execution capabilities of AI agents.

*Engineering Engine illustration.*

**Original Intelligence**

My engineering experience, judgment and understanding of your business guide the entire process.

**Project Knowledge**

Your business requirements, domain knowledge, architecture, constraints and decisions provide the context for engineering work.

**Engineering OS**

The engineering principles, standards and practices I have developed over two decades of building and operating software.

**Engineering Kit**

Reusable evaluation methods, test harnesses and guardrails that make engineering practices repeatable and verifiable.

**AI Agents**

Engineering execution across analysis, design, implementation, testing, deployment and investigation.

The Engine allows me to expand my execution capacity while retaining direct involvement in the engineering of your software.

### Experience & selected work

#### An engineer first.

**20+ years of experience** building and running software, from enterprise platforms at BNY Mellon and Capita to hands-on product engineering for early-stage businesses.

**Explore my work ↗**

**Selected work**

| Work | Category |
| --- | --- |
| B2B hiring platform | Marketplace |
| AI-enabled learning and coaching | Product engineering |
| Multi-tenant product architecture | Production engineering |

**Already have developers?** I can also work alongside them as a hands-on fractional CTO. **Let’s talk ↗**

### Footer

About · Portfolio · Blog · Contact

## Review before implementation

**Selected work attribution · 18 December 2026.** Amit confirmed that “Multi-tenant product architecture” belongs to his earlier corporate career. Make that distinction visible in the row when preparing the next draft. Do not infer an employer, sole delivery or a link to a particular case study. The wording above preserves Draft 1.

1. Read the draft as a whole. Ask a fresh reviewer to describe the offer, the benefit of working directly with Amit, why OI and AI belong together, how the Engine works, and the evidence for hiring him. Flag repetition or a missing transition. Naming sections in the right order alone is insufficient.
2. Reject a rewrite that reduces OI to deciding what to build, AI to coding assistance, or production readiness to a last-minute checklist. Check [the Engine boundaries](engineering-engine.md) and [voice](brand-and-voice.md).
3. Check the copy against [engagements](engagement-models.md) and [positioning](positioning.md). Preserve first products, existing software and bounded initiatives. Continued support is by agreement for Xaltris-built software. Keep the fractional CTO role hands-on.
4. Check claims, project destinations and attribution against [portfolio](product-portfolio.md) and [evidence](evidence-and-claims.md). Keep earlier enterprise team experience distinct from independent delivery. Confirm links before assigning individual projects to the three rows.
5. When implementation is requested, compare the rendered desktop and phone journey with the agreed copy and [design system](design-system.md). Check the diagrams, navigation, project and contact links, metadata and relevant downloads. Record deviations and review evidence separately from lint and build results.

## Decision history

- 19 December 2026 · [D41](decisions.md#d41--combined-oai-homepage-section-19-december-2026) combines the OI and AI explanations and Engineering Engine into O+AI. Amit corrected the desktop layout so the heading and prose are in the left column and the OI and AI explanations are in the right column, directly above the diagram. On phones, the explanations follow the diagram. The original fragment links continue to land on the combined section.

- 19 December 2026 · [D40](decisions.md#d40--why-xaltris-illustration-and-benefit-accents-19-december-2026) gives the collaboration illustration a stronger focal point, adds icons to the five benefit rows, and highlights production readiness with light gold. The section stays white and the benefit wording and order follow D29.

- 19 December 2026 · [D39](decisions.md#d39--split-homepage-faq-with-ruled-rows-19-december-2026) places the FAQ heading beside a ruled accordion on desktop and above it on phones. Answers open under the question text. The ten questions, answers and their order remain as approved.

- 19 December 2026 · [D38](decisions.md#d38--alternating-home-and-contact-section-colours-19-december-2026) alternates white and light gold after the pale gold hero. Why Xaltris, the Engineering Engine and the FAQ use white. OI + AI and Experience & selected work use light gold. The section order, copy, diagrams and actions stay as recorded above.

- 19 December 2026 · [D37](decisions.md#d37--consistent-primary-action-colours-19-december-2026) applies the shared primary button colours to the hero contact link and the site footer. The hero wording, layout and destination remain as recorded above.

- 19 December 2026 · [D30](decisions.md#d30--homepage-soft-gold-wash-19-december-2026) adopts Soft Gold Wash with centrally defined colours for the hero, Why Xaltris, Engine and FAQ. This changes the palette without changing the homepage copy or layout.

- 19 December 2026 · [D29](decisions.md#d29--why-xaltris-presentation-19-december-2026) replaces the Why Xaltris puzzle with a collaboration illustration and ruled benefit rows. All existing copy and the client-work link stay in place.

- 19 December 2026 · [D19](decisions.md#d19--fractional-cto-from-home-19-december-2026) sends the fractional CTO invitation in Experience & selected work to the restored service page. The general contact action stays in the hero.

- 19 December 2026 · [D17](decisions.md#d17--restore-blog-19-december-2026) restores Blog to the shared header and footer.

- 19 December 2026 · [D15](decisions.md#d15--smaller-public-site-19-december-2026) changes the header to Home, Portfolio, About and Contact, and moves the selected-work destinations to portfolio summaries. The fractional CTO invitation leads to the existing contact action. The hero, section order, Engine, FAQ and rest of the approved copy and palette stay in place.

- 18 December 2026 · Draft 1 preserves the full proposal for review, including the owner-supplied closing section. It supersedes the booking-led narrative and separate oversized contact section as the working direction. See [D11](decisions.md).

- 18 December 2026 · Amit restored FAQs immediately after Experience & selected work. This supersedes the previous last-section rule and D09’s FAQ exclusion. Preserve the experience links and selected work, and render answers and FAQPage data from the same source.

- 18 December 2026 · D12 restores the original ten questions and long explanations from f549ae3. The live source is [faqs.ts](../../src/content/faqs.ts). Keep the current scope for inherited work, AI use and hands-on technical leadership. Keep historical slides outside the accordion.

- 18 December 2026 · Keep the ten original questions and their reasoning. Amit requested answers about half the length of the restored version. Preserve the support boundary and hands-on CTO role in the shorter copy.
