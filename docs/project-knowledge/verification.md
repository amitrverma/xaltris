# Verification plan

Draft for owner review. The following checks are planned unless the [baseline](adoption.md) records an actual result.

## Proportionate checks

- Documentation changes. Verify local links, authority, draft status and changed-file boundaries. Preserve prior decisions and flag contradictions.
- Content and metadata. Review affected surfaces together. Compare intact source material and attribution. Challenge a clean example and an intentionally wrong one in a disposable copy. Have a fresh reviewer reconstruct who buys what, who builds and what support is available.
- UI. Use local development via `npm.cmd run dev`. Verify representative desktop, narrow phone, tablet, keyboard, reduced motion, zoom, focus and no overflow. Test links, carousel controls and mobile contact. Stub external traffic and use synthetic data.
- Behaviour. Start with a failing case at the real boundary. Verify success, malformed input, refusal, failure, retry and observable state. Test the contact API with isolated mail transport. A browser stub proves UI only. Never trigger live email or analytics during checks.
- Stable candidate. Run `npm.cmd run lint` and `node_modules\.bin\tsc.cmd --noEmit --incremental false`. Use a clean isolated copy for `npm.cmd run build` including sitemap generation and inspect generated files. Confirm the standalone artifact can start and serve deep links, metadata and downloads. Document network/font and configuration dependencies.

## Evidence and enforcement

Record revision, candidate diff, environment, actor, exact command, outcome, failure details stripped of secrets, evidence fidelity and gaps. Require independent review for material changes. Never label a static preflight, historical replay or fixture test as a website pass.

Proposed progression is local checks on affected boundaries, repeatable CI on changes, assembled journeys before release and explicit approval for any live validation. Establish a measured coverage baseline before enforcing a non-regression floor. Work towards the OS 90% target on meaningful deterministic code. No current coverage percentage is known. Amit owns residual-risk decisions. Revisit the plan after changing a boundary or discovering a missed defect.
