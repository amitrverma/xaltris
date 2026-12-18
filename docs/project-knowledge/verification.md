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

## Site layout

The site check also verifies that “How I work” targets the homepage Engineering Engine. For each project it checks the illustration, compares full study headings and fragment IDs against the source, and checks the layout with the disclosure closed and open. When changing a study, compare the complete expanded text against the JSON and follow a direct section link. When changing a profile download, verify the actual PDF links and rendered pages separately.

Run `py -3.13 -B scripts/check_site_layout.py` with the local preview on 127.0.0.1 port 3176. It visits the sitemap routes plus Privacy and Terms in Chromium at 320, 375, 768, 1024 and 1440 pixels. It checks the primary heading colour and flags green content backgrounds, unapproved painted section surfaces, horizontal overflow and content above the first visible eyebrow. It does not inspect text contrast over photos, pseudo-elements, or every interactive state. Review those separately. The homepage challenge includes a green section as a negative control.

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
