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

- 21 December 2026 · Amit replaced the homepage hero tagline “Powered by AI, Shaped by OI” with “I design, build and launch software for your business — independently.”
  - Use regular body type and a single line where the sentence fits. Allow wrapping on narrow screens.

- 21 December 2026 · Amit asked the OI disclosure to match the light-gold surface of the surrounding Engine section. Let that surface show through in both disclosure states.

- 21 December 2026 · Amit moved “What is OI, by the way?” into “Powered by AI. Shaped by OI.” as a disclosure closed by default. Reuse the First Time Right interaction and retain the OI fragment, introduction, order-cancellation example and conclusion. The OI disclosure follows the Engine diagram. Continue the white and light-gold alternation across the remaining homepage chapters.
  - Chromium verified the closed fragment destination, keyboard toggling and all ten perspectives at 320, 375, 1024 and 1440 pixels. The homepage challenge detected incorrect placement and an open default.

- 21 December 2026 · Amit removed “What people say” from Home. “Still have questions?” now follows “Where have I done it?” and the shared contact invitation closes the page. Use light gold for the FAQ and white for the invitation to preserve the alternating surfaces. Portfolio retains the source testimonials.

- 21 December 2026 · Amit simplified “Where have I done it?” to the existing heading, two supplied paragraphs and the “Explore my work” link. This replaces the four project summaries on Home. Keep the shared homepage section styling and the Portfolio destination.

- 21 December 2026 · Amit supplied a new “Where have I done it?” chapter for prospective clients. Use his introduction and four outcome-led rows in order, with Veltrix, Saras AI, Better Corporate Life and Catalyser opening their corresponding Portfolio entries. Use the home section heading and ruled rows from the site’s evidence patterns. End the chapter with “Explore my work,” as shown in the reference. This supersedes the older career introduction, selected-work list and invitation in this chapter. Keep the existing section fragment, testimonial and surrounding chapters. The screenshot supplied by Amit is the source for the project summaries, including the Veltrix handover. Check the copy and each destination on phones and desktop.
  - At 375 and 1440 pixels the rendered chapter followed the reference order and the site’s ruled evidence treatment, with the shared Playfair Display heading and gold dividers. Keyboard activation opened the correct visible Portfolio panel for all four projects. Independent review confirmed the copy and order and caught an intentionally misdirected row. The homepage challenge, site layout check across 24 pages, lint and TypeScript passed.

- 21 December 2026 · Amit clarified the type scale for “Beyond engineering productivity.” Use the full section-heading size and weight along with the Playfair Display typeface, and use the standard body size for benefit descriptions.

- 21 December 2026 · Amit replaced “What you gain” with “Beyond engineering productivity,” an introduction and four revised benefits. Match the main section heading’s Playfair Display typeface while retaining the existing grid, icons and link.

- 21 December 2026 · Amit moved First Time Right from the end of OI to Why Xaltris, immediately before “What you gain.” Retain the closed default, existing fragment, prose, diagram and white background.
  - Chromium verified the white surface, placement and keyboard toggle at 375 and 1440 pixels. The homepage challenge detected incorrect placement, an open default and a gold disclosure surface.

- 21 December 2026 · Amit revised the opening of “What does it mean to you?” to explain the overheads of coordinating people, managing delivery, correcting omissions and waiting, then state what a one-person team can make possible. Keep the approved layout and the productivity and benefits copy.

- 21 December 2026 · Amit supplied a revised Why Xaltris layout and asked to retain the current copy. Keep the desktop split. Set the three productivity sources in outlined cards with connectors pointing to the existing conclusion on a dark-green panel. Use four ruled benefit columns on desktop and stack for narrow screens. Keep the existing eyebrow, link, First Time Right disclosure in OI and surrounding chapters.
  - Compared the rendered layout with the supplied reference at 375 and 1440 pixels. The existing productivity introduction remains above the cards. Independent review confirmed the desktop columns, mobile stacking, copy, collapsed First Time Right and keyboard link to Selected work. The source descriptions fit at the 1024-pixel desktop breakpoint after adjusting the panel spacing.

- 21 December 2026 · Amit moved First Time Right to the end of “What is OI, by the way?” as a disclosure that starts closed. Keep the existing fragment on its visible summary and use the About service disclosures as the interaction reference. The prose, illustration and conclusion appear on expansion. Why Xaltris keeps its cost explanation, productivity sources and benefits.
  - Chromium verified the closed fragment destination, Enter to open and Space to close at 320, 375, 1024 and 1440 pixels. The homepage challenge tests the default state, placement and missing diagram stages.

- 21 December 2026 · Amit rejected the one-column presentation of the combined Why Xaltris chapter. Keep the approved text and sequence. Use the shared desktop split for the cost explanation and productivity, then pair the First Time Right explanation with an icon-led diagram based on the Engine’s node and connector treatment. Use the OI example’s outlined card and ruled rows for the productivity sources. Stack each split in reading order on phones. Preserve the First Time Right fragment, client-work link and surrounding page. Check the two desktop splits, all diagram labels and icons, and the complete copy on phones.
  - Compared the rendered chapter with the adjacent OI and Engine sections at 375 and 1440 pixels. The comparison uses the Engine’s outlined nodes and dark-green emphasis, with a red return path and a green forward path. The two splits stack below 1024 pixels. Independent Chromium review confirmed the six stage icons, three productivity icons, the First Time Right fragment and keyboard access to Selected work. The homepage challenge detected a forced single-column desktop layout. The site layout check passed on 24 pages at five widths, and lint and TypeScript passed.

- 21 December 2026 · Amit combined First Time Right and “What does it mean to you?” for prospective clients. Use the supplied screenshots as the final copy and order, beginning with the cost of delivery, then the three sources of productivity, First Time Right, the iteration comparison and “What you gain.” This supersedes the standalone First Time Right chapter, its earlier process illustration and the earlier Why Xaltris copy and illustration. Preserve the OI example, method diagram, existing fragments and client-work link. Apply the shared styles for ruled lists and outlined cards. Check the exact wording and order, the two distinct paths, and the link on narrow and wide screens. The main risks are losing a legacy fragment, implying that all iteration is rework, or changing an approved claim. This change applies to the landing page.
  - Compared the rendered chapter with the supplied reference and the Fractional CTO example at 375 and 1440 pixels. Used the shared cream surface, type and rules. The comparison uses red for the return path and green for forward progress. The steps stack on phones, where a return icon accompanies the rework caption. Independent Chromium review matched the full reference copy at five widths and verified the existing First Time Right fragment and keyboard access to Selected work. The homepage challenge detected misplaced content, a missing diagram step and a changed client-work destination.

- 21 December 2026 · Amit clarified that “The Xaltris Engineering Engine” belongs in the diagram column, below the diagram’s existing feedback caption. This supersedes the full-width placement beneath the method introduction and diagram. Use the same red as the section eyebrow.

- 21 December 2026 · Amit revised the shared Engine diagram caption to describe continuous testing, review and learning throughout development. The caption appears on Home and the web Profile.

- 21 December 2026 · Amit removed the standalone Original Intelligence and Artificial Intelligence explanations from “How do I do it?” The updated introduction and Engine diagram stay in the shared split layout. This supersedes the instruction below to retain the explanations.

- 21 December 2026 · Amit supplied “Powered by AI. Shaped by OI.” and three replacement paragraphs for “How do I do it?” They explain how his 24 years of experience, AI capacity and the Xaltris Engineering Engine support one-person delivery. Keep the OI and AI explanations, Engine diagram and existing section links alongside the new introduction.

- 21 December 2026 · Amit replaced the closing description after the order-cancellation example with two paragraphs explaining how decisions across disciplines affect one another. Keep the “Cross-functional engineering thinking” heading and its bold lead.

- 21 December 2026 · Amit added an explanatory paragraph inside “OI in action” between the highlighted order-cancellation requirement and the questions from each discipline, following his reference.

- 21 December 2026 · Amit supplied two replacement paragraphs for “What is OI, by the way?” They connect the need for multiple engineering perspectives with his 24 years of building software and leading teams. The order-cancellation example follows the revised introduction.

- 21 December 2026 · Amit moved “How do I do it?” immediately after “What do I do?”, with “What does it mean to you?” following the full method group. This supersedes the earlier order of the method and benefits chapters. Preserve the three method subsections, existing links and the white and light-gold alternation.
  - The homepage challenge verified the new order and detected the previous order. Keyboard activation of “How I work” reached the Engine at 375 and 1440 pixels. Lint and the layout check across 24 pages at five widths passed.

- 21 December 2026 · Amit requested brand gold across the full “Powered by AI, Shaped by OI” tagline. This supersedes the green text and red initials while retaining the italic type treatment.
  - Chromium confirmed the brand gold across the full tagline at 375 and 1440 pixels. It measures 1.76:1 against the pale-gold hero.

- 21 December 2026 · Amit supplied the replacement “What do I do?” copy for prospective clients. Use the new heading and three paragraphs in the existing split layout, with the link to About’s working-together section. This supersedes the previous first-release copy and light-gold opening surface. Follow About and Portfolio by starting on white after the pale-gold hero, then alternating white and light gold through each rendered section, including the three method sections and contact invitation. Keep the page’s reading order, existing layouts and inset diagram colours. Check the exact copy, section colours and link at phone and desktop widths.
  - Chromium at 375 and 1440 pixels confirmed the exact copy, the white opening surface shared with About and Portfolio, the stacked and split layouts, and keyboard navigation to About’s working-together section. The homepage challenge verified the full colour sequence and detected a light-gold opening section. The site layout check passed on 24 pages at five widths. Lint passed.

- 21 December 2026 · Amit requested a livelier treatment for the hero tagline. Give “Powered by AI, Shaped by OI” a larger italic Playfair Display setting and pick out the two initials in brand red. This supersedes the earlier visual treatment of the supporting line. The change applies to prospective clients reading the homepage hero. The headline, actions and reading order are outside its scope. Check the phrase, contrast and fit on narrow phones and wide screens so the tagline supports the headline.
  - Compared the previous and revised hero at 375 and 1440 pixels. Chromium verified the exact phrase on one line from 320 to 1440 pixels and keyboard access to Contact at both review widths. The green and red text measured 6.21:1 and 6.04:1 against the hero background. The homepage challenge, 24-page layout check and lint passed.

- 21 December 2026 · Amit approved the final landing-page sequence for prospective clients. Hero introduces Xaltris, What do I do explains the new-software offer, What does it mean to you explains the benefit, How do I do it groups the Engine, OI example and First Time Right, and Where have I done it shows selected work. Follow with What people say using the approved Sushant Sehra excerpt and the Better Corporate Life portfolio link, then Still more questions and a shared Let’s talk invitation. Keep project attribution, approved benefit copy, all FAQ answers and existing fragments. This supersedes the previous closing sequence. Verify the eight chapters, quote and project attribution, FAQ access, and the contact destination on phone and desktop.
  - Compared the new close at phone and desktop widths with the Portfolio testimonial and contact patterns. Home uses one static excerpt with a direct project link and a light-gold contact invitation. Chromium at five widths verified the eight chapters, quote and attribution. Keyboard navigation reached the selected Better Corporate Life project and Contact. Independent review verified all three method fragments and FAQ expansion. The homepage challenge catches misplaced chapters and incorrect project or contact links. The site layout check passed on 24 pages at five widths.

- 20 December 2026 · Amit approved a presentation pass after the homepage review and held copy and content changes for a later review. Give the four Why Xaltris benefits equal width in a two-by-two desktop grid and keep their single-column order on phones. Reduce the space used by the order-cancellation example and First Time Right flow on phones while keeping every question, stage and connector visible. Preserve the exact wording, links and section sequence. The proposed Sushant Sehra proof remains an editorial draft. Compare the rendered text and destinations with the baseline and check both narrow and wide layouts.
  - The rendered text, destinations and section IDs matched the baseline at seven widths from 320 to 1440 pixels. At 375 pixels the three affected sections together used 387 fewer vertical pixels. Side-by-side review at 375 and 1440 pixels confirmed the more compact flow and equal benefit columns.

- 20 December 2026 · Amit clarified that the new-software offer belongs in a standalone section immediately below the hero and before Why Xaltris. This supersedes the hero placement below. Use the shared split homepage layout and light-gold surface for the section. Address prospective clients launching a first product, solving an internal problem or building software for their customers. Explain how Amit defines a first release with the client and takes it into production. Move the About link into this section. Preserve the hero tagline and actions and the remainder of the homepage reading order. Check placement, reflow and the About destination on phone and desktop.
  - Rendered comparison with the First Time Right introduction at 375 and 1440 pixels confirmed the shared stacked and split layouts. Independent Chromium review verified the section order and the keyboard path to the visible About heading at five widths. The homepage challenge detects a link that loses the section fragment.

- 20 December 2026 · Amit asked the homepage to make building new software the primary offer. Add one plain-language sentence in the hero below the tagline, with examples that include a first product, an internal tool and a new customer-facing system. Add a link to About’s “You work with the engineer who builds it” section at `/about#working` for visitors who need a different kind of help. Keep the hero headline, tagline, contact action, Engine link and Why Xaltris opening. Check that visitors see the new offer early and that the link lands on the named section on phone and desktop.
  - Chromium showed the offer within the first 800 pixels at 320, 375, 768 and 1440 pixels wide. Keyboard activation exposed the named About heading below the site header at each width.

- 20 December 2026 · Amit asked for a more visual treatment of the two new sections and supplied a First Time Right reference. Highlight the order-cancellation requirement and use icons to help prospective clients scan its ten perspectives. Expand First Time Right with a three-stage flow from engineering judgement to AI inputs and execution, followed by a learning loop and the three productivity sources. The flow uses the established white and gold surfaces and stays static, following the homepage diagram pattern. Stack the stages with downward arrows below 1024 pixels and keep the learning loop visible. At 1024 pixels and wider, place the connectors in the gaps between cards. Preserve the supplied explanations and existing Engine section. Check stage order, labels, contrast and reflow on phone and desktop. The new flow copy comes from Amit’s reference and describes the engineering method.
  - Compared the rendered sections with the Fractional CTO example at 375 and 1440 pixels. First Time Right uses connected cards and a return path to show how the stages inform each other. Chromium checks at six widths verified connector placement, card reflow and the accessible feedback destination. Independent review confirmed the final connector placement at the desktop breakpoint.

- 20 December 2026 · Amit approved two homepage sections immediately after the Engineering Engine and before Experience & selected work. For prospective clients, “What is OI, by the way?” explains how Amit’s 24 years of experience inform cross-functional decisions. Its illustrative order-cancellation requirement raises ten questions across disciplines. “First Time Right” shows how that thinking guides AI execution, gives three sources of productivity and preserves iteration. Use the supplied copy and the shared homepage section layout, with white followed by light gold. Use the requested numbers as eyebrows. Follow the Fractional CTO example’s split layout, with one outlined card for the illustrative requirement and an unnumbered list for its parallel perspectives. Preserve the existing Engine content, fragment links and remaining page sequence. Check that all ten perspectives and three productivity sources remain visible, in order and readable at phone and desktop widths. The experience figure comes from Amit’s supplied copy and the December 2026 owner brief.
  - Chromium checks verified the sequence and reflow at five widths. The rendered comparison at 375 and 1440 pixels used the Fractional CTO release-delay example. The homepage groups parallel questions in a same-surface card and stacks them on phones. Independent review verified the supplied copy and heading order. The homepage challenge rejects a swap of the two sections.

- 20 December 2026 · Amit approved the cost-led Why Xaltris copy for prospective clients, followed by his first-person introduction and four benefits in this order: Production-ready from day one, Business-aligned engineering, Nothing lost in translation, and Faster execution. This supersedes the earlier body copy and five-benefit sequence in D29 and D40. Keep the existing two-column section, collaboration illustration, benefit grid, final-row inset and client-work link. Preserve the agreed limits on ongoing support in the FAQ. Check the exact copy and order on phone and desktop, including the longer text’s reflow and the client-work destination.

- 20 December 2026 · Amit changed the Why Xaltris heading to “What does it mean to you?” This supersedes the heading in Draft 1.

- 20 December 2026 · Amit replaced the homepage hero supporting sentence with “Powerd by AI, Shaped by OI*” in italics. This supersedes the supporting sentence in Draft 1.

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

- 22 December 2026 - The [AI & OI explainer](ai-oi.md) supersedes the two inline disclosures. Keep #original-intelligence after the Engine and #first-time-right between productivity and the wider benefits as links to /ai-oi and /ai-oi#ftr respectively.

- 22 December 2026 - Amit approved one mention of 24 years per page. Keep it in How do I do it?, the Original Intelligence heading and the About statistic. The hands-on benefit now describes direct involvement.

- 22 December 2026 - The [experience and judgement guidance](brand-and-voice.md#experience-expertise-and-judgement--22-december-2026) extends that rule to approximate durations. It supersedes the “two decades” wording in the Engineering OS diagram and FAQ. Describe what Amit decides and checks. Keep the reading order and existing illustrations.

- 22 December 2026 - Amit replaced the two explainer invitations with conversational questions. Keep "What is OI, by the way?" and "What do I mean by First Time Right?" in their existing positions with the same destinations.

- 22 December 2026 - Amit replaced the hero’s “How I work” link to the Engine with “Work with me” linking to the Working with me section at `/about#working`. Use the same destination in the article invitation and the new “Work With Me” menu item. Remove right arrows from CTAs. Keep the Engine section and its existing direct links.

- 22 December 2026 - Amit asked for a transition between the productivity explanation and the First Time Right question. The homepage now uses the illustrative cancellation rule from src/content/ai-oi.ts to explain avoidable rework. The question and its destination remain unchanged.

- 22 December 2026 - Amit supplied four paragraphs for What does it mean to you? These supersede the cancellation example and standalone question above. Link First Time Right within the third paragraph to /ai-oi#ftr and follow it with the business outcome. Keep the productivity illustration and benefits.

- 22 December 2026 - Amit clarified that the closing sentence beginning with Ultimately stays. Move it from the left column to the top of the right column above the productivity illustration. On phones it follows the First Time Right paragraph and precedes the illustration.

- 24 December 2026 - Amit replaced the 22 December "Work with me" invitation with "See ways to work together" in the hero and article links. Keep the menu label and `/about#working` destination.
