# Verification plan

Draft for owner review. The following checks are planned unless the [baseline](adoption.md) records an actual result.

## Proportionate checks

- Documentation changes. Verify local links, authority, draft status and changed-file boundaries. Preserve prior decisions and flag contradictions.
- Content and metadata. Review affected surfaces together. Compare intact source material and attribution. Challenge a clean example and an intentionally wrong one in a disposable copy. Have a fresh reviewer reconstruct who buys what, who builds and what support is available.
- UI. Use local development via `npm.cmd run dev`. Verify representative desktop, narrow phone, tablet, keyboard, reduced motion, zoom, focus and no overflow. Test links, carousel controls and mobile contact. Stub external traffic and use synthetic data.
- Behaviour. Start with a failing case at the real boundary. Verify success, malformed input, refusal, failure, retry and observable state. Test the contact API with isolated mail transport. A browser stub proves UI only. Never trigger live email or analytics during checks.
- Stable candidate. Run `npm.cmd run lint` and `node_modules\.bin\tsc.cmd --noEmit --incremental false`. Use a clean isolated copy for `npm.cmd run build` including sitemap generation and inspect generated files. Confirm the standalone artifact can start and serve deep links, metadata and downloads. Document network/font and configuration dependencies.

## Local homepage check

Start the local site with `npm.cmd run dev -- --hostname 127.0.0.1 --port 3176` unless it is already running from this checkout. Run `py -3.13 -B scripts/check_homepage.py --challenge` with Python Playwright and Chromium installed. Supply `--port` if needed.

The [browser check](../../scripts/check_homepage.py) reports rendered findings at four widths and exits nonzero on failure. The challenge uses a separate synthetic document to check that known defects are detected. A passing control does not clear a failing homepage. This is a local check, with no CI or branch protection configured.

Coverage includes the [section rules](design-system.md) for visible content above the eyebrow and permitted section backgrounds, section order, missing closing content, two known editorial regressions and motion active at inspection time. It cannot evaluate the quality of new prose, validate every nested surface or pseudo-element, detect all delayed motion or verify attribution. Use the [homepage record](homepage.md) for the separate editorial review. D11 sets the intended direction. A failure on the current site does not grant approval to implement the draft.

For [D29](decisions.md#d29--why-xaltris-presentation-19-december-2026), the rendered headings, paragraphs, benefit order and client-work URL matched the captured pre-change section at 320, 375, 1020 and 1440 pixels. A disposable version with a missing benefit description failed the comparison. The wide layout follows the reference’s two columns, with a wordless collaboration graphic below the existing eyebrow. Phones stack the benefit rows in reading order. Keyboard activation reached the existing client-work destination, and the local homepage challenge passed at all four of its widths.

For [D31](decisions.md#d31--soft-gold-wash-across-the-website-19-december-2026), the local homepage check expects each approved tone on its assigned section. The site check accepts only the shared white and gold content surfaces and checks the green header and footer. Compare About, Portfolio, Blog and an article, Contact, both services, For Good and the legal pages on desktop and phone. The palette and divider values are defined in `src/app/globals.css`.

On the working tree based on `a82288f`, the site layout check passed on 23 pages at five widths. Independent Chromium review checked the exact surfaces and green navigation at 1440 and 375 pixels across 11 representative routes, including the mobile contact bar. The homepage challenge, lint and TypeScript also passed.

## Site layout

The site check verifies that “How I work” targets the homepage Engineering Engine. It checks the six Portfolio tabs and summaries, exercises direct links and keyboard navigation, and checks control placement on the two testimonial carousels. It rejects visible position counters and includes a temporary carousel variant with top-aligned arrows and a counter to prove both defects are detected. When changing a profile download, verify its actual PDF links and rendered pages separately.

Run `py -3.13 -B scripts/check_site_layout.py` with the local preview on 127.0.0.1 port 3176. It visits the sitemap routes plus Privacy and Terms in Chromium at 320, 375, 768, 1024 and 1440 pixels. It checks the primary heading colour and flags green content backgrounds, unapproved painted section surfaces, horizontal overflow and content above the first visible eyebrow. It does not inspect text contrast over photos, pseudo-elements, or every interactive state. Review those separately. The homepage challenge includes a green section as a negative control.

For [evidence presentation](design-system.md#presenting-evidence), capture the Fractional CTO reference before work starts, recording the revision and phone and desktop widths. Compare the candidate at those same widths. Ask a fresh reviewer to find the outcome, the example and the supporting detail before reading all the copy. Record what reads consistently and any intentional difference driven by the page's purpose. When proposing a revision to the reference itself, compare the previous and proposed versions before accepting the new standard. The site check verifies the outcome treatment and flat, low-contrast evidence cards. Its negative control keeps the same copy, strips the outcome treatment and gives a cream-section card a contrasting white fill. It must report both findings. The rendered comparison supplies the judgment about reading order and density.

For [D24](decisions.md#d24--fractional-cto-responsibilities-19-december-2026), the rendered responsibility rows and homepage selected-work list share full-width sage dividers at 1440 and 375 pixels. The responsibilities put labels first, keep longer descriptions under each action headline and stack labels on phones. On the working tree based on `44f1943`, the Fractional CTO audit passed at all five widths. A synthetic variant with numbering and side-by-side rows failed as intended. Keyboard navigation to the section and Contact passed at 1440 and 375 pixels. A fresh checker independently verified the row layout and section link. The full-site check timed out on the Portfolio Panoptic deep link. A focused retry reproduced the timeout at 375 pixels, where the carousel stayed on Veltrix. The same link worked at 1440 pixels.

For [D25](decisions.md#d25--vibe-to-viable-launch-checks-19-december-2026), the rendered comparison at 1440 and 375 pixels confirmed that the launch checks share the Fractional CTO section’s cream surface and sage rules. The launch checks place the order example above three question groups with vertical dividers from 1024 pixels and horizontal dividers below that width. On the working tree based on `44f1943`, the Vibe to Viable audit and independent Chromium review passed at 320, 375, 768, 1023, 1024 and 1440 pixels. Keyboard navigation to the section and Contact passed at 375 and 1440 pixels. A synthetic variant with hidden copy and stacked desktop groups failed as intended.

For [D26](decisions.md#d26--enterprise-portfolio-presentation-19-december-2026), compare the Portfolio corporate section with the supplied HTML at 1440 and 375 pixels. The website keeps the count, illustrated lifecycle, expandable application groups and platform tiles in the reference order. It adds the site eyebrow, uses the site typography and replaces the dark platforms panel with white. On the working tree based on `44f1943`, the site layout check passed on 23 pages at five widths. Focused Chromium checks verified all eight keyboard-operable disclosures and reduced motion from 320 through 1440 pixels. The lifecycle played on entry and replayed by keyboard without closing an open disclosure. The two Portfolio fragments and legacy corporate study and PDF redirects resolved. A disposable version with a missing disclosure failed the audit as intended.

The D26 icon and colour refinement was checked in Chromium at 1440 and 375 pixels. Each lifecycle stage has a decorative icon beside its visible label, and the red accent meets 4.5:1 contrast on cream. The gold connectors are decorative.

For [D27](decisions.md#d27--selected-work-presentation-19-december-2026), compare the Selected work section with the supplied HTML at 1440 and 375 pixels. The site uses all six existing projects, a red outline for the selected tab and the existing illustrated diagrams on cream. Visitors replay diagrams on request. On the working tree based on `44f1943`, the site layout check passed on 23 pages at five widths. Focused Chromium checks exercised every panel from 320 through 1440 pixels, direct and same-page fragments, keyboard tab selection and disclosures, reduced motion, replay and native project links with JavaScript disabled. The audit rejected a project diagram with a missing label.

The compact Selected work figures in D27 reduced rendered height by 41–46% at 375 pixels and 42–54% at 1440 pixels. All six illustrations passed the layout check at five widths. Independent Chromium review checked labels, room icons and sequence connectors for clipping or overlap.

For [D28](decisions.md#d28--about-page-presentation-19-december-2026), compare About with the supplied HTML at 1440 and 375 pixels. The website keeps the arch portrait, credentials, three timeline chapters, service disclosures and compact closing action. The mobile eyebrow stays above the portrait, and the closing action leads to Contact. On the working tree based on `44f1943`, the site layout check passed on 23 pages at five widths. The focused Chromium checks verified both disclosures and the story jump by keyboard, the two service destinations, Contact, the portrait and the profile PDF response. The About social metadata and PNG use the new headline. A synthetic variant with a missing service link failed the audit.

## Evidence and enforcement

Record revision, candidate diff, environment, actor, exact command, outcome, failure details stripped of secrets, evidence fidelity and gaps. Require independent review for material changes. Never label a static preflight, historical replay or fixture test as a website pass.

Proposed progression is local checks on affected boundaries, repeatable CI on changes, assembled journeys before release and explicit approval for any live validation. Establish a measured coverage baseline before enforcing a non-regression floor. Work towards the OS 90% target on meaningful deterministic code. No current coverage percentage is known. Amit owns residual-risk decisions. Revisit the plan after changing a boundary or discovering a missed defect.

## Search and sharing, 18 December 2026

Readers and crawlers should get the same canonical public URL, meaningful title and branded preview for each page, including the standalone profile. Articles and case studies should be easy to share without forwarding query strings or fragments. Check a long essay title, a client study, an unknown preview and clipboard failure. Prevent arbitrary branded copy and drift between the sitemap, metadata and visible content. No live submissions, external posts, publication or changes to service scope.

Run `py -3.13 -B scripts/check_seo.py 3188` against a production preview on loopback, substituting its port. The check reads the sitemap, legal pages, crawler HTML, structured data and PNG responses. The app routes own robots and sitemap generation. Page metadata lives in `src/lib/pages.ts`, project entries and article front matter. Check native sharing with a simulated share target, a cancelled request and a denied clipboard. Inspect the LinkedIn destination without sending anything.

The December candidate passed the isolated production build, 32 sitemap entries, 34 distinct 1200 × 630 previews and all 34 layouts at five widths. Browser checks covered two essays and Veltrix with simulated sharing, cancellation and copy failure. The legacy generic card now serves the homepage preview. Live crawl results and social platform caches remain unverified until publication.

## Release alignment · D12

The figures above describe the earlier review candidate. After retiring How I Help, expect 31 sitemap entries plus Privacy and Terms. The build now runs [a local output check](../../scripts/check-built-site.mjs) for missing routes, retired links, reachability and PNG previews. It consumes the production files and never writes a sitemap. The project owns the routes and expected behaviour.

- Run `node --test scripts/check-contact.cjs` to exercise validation, malformed input, size limits, mail failure and retry with the actual handler and a fake transport. Keep production credentials out of this test.
- Run `py -3.13 -B scripts/render_profiles.py` to regenerate both PDFs from the same HTML source. Verify the Veltrix diagram, client-first order, support qualification, current Better Corporate Life work, hands-on CTO role and links in the downloaded files.
- Run the layout, homepage challenge and SEO checks on the same candidate. Compare the profile at 1024 pixels and on a narrow phone. Check all ten FAQ disclosures by keyboard and compare visible answers with FAQPage data.
