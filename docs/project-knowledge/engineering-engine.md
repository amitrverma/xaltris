# Xaltris Engineering Engine

Authority · [Owner clarification D08](decisions.md) takes precedence over the original allocation in brief §8. Describe only the level of practice demonstrated for an engagement.

| Capability | Contribution |
| --- | --- |
| Engineering OS | What good engineering requires. Amit’s accumulated practices include shifting quality and security checks earlier, architecture, unit and integration testing, performance, review, audit, release, recovery and learning from production. |
| Engineering Kit | How to make execution and verification repeatable. Reusable guidance covers how to design evals, run tasks in harnesses, apply guardrails, compare outcomes and retain evidence for review. |
| AI agents | Carry out bounded analysis, implementation, testing, investigation and documentation under the applicable practices and controls. |
| Project knowledge | What is true for this engagement. The project owns its requirements, business rules, architecture, decisions, history, constraints, specific acceptance criteria and evidence. |

Amit governs all four. OI means Original Intelligence, including the judgment to simplify, reject a feature or delay release. All four contribute to engineering work together. A sequence of four gates would misrepresent the relationship.

## Where a change belongs

Preserve the full OS, including practices that predate AI. The examples above are illustrative. Extend the OS when a lesson adds a generally useful engineering practice. A limitation in current automation is a gap to address in tooling, never a reason to weaken the practice.

The Kit describes repeatable methods. A harness controls how a task runs, an eval judges its result against criteria, and a guardrail constrains what can proceed. The project supplies its own inputs, expected outcomes and exceptions. Using a shared runner or registry leaves ownership of those records with the project.

## Example for review

A person can teach one course and study another. The project specifies that she may grade her physics students and must never edit her own maths grade.

- The OS calls for examining access boundaries during design, testing allowed and denied actions at the enforcement point, and reviewing the evidence before release.
- The Kit describes how to run paired cases in a controlled harness, compare actual results and resulting data with expectations, and flag a failed check for review.
- The project supplies the universities, roles, actions and expected outcomes. Its tests and run records stay with the engagement.
- Agents can implement the permission check and exercise both cases. Amit checks that a denied request left the grade unchanged and decides whether to release.

Keep project history within its engagement. Test failures, independent review, evaluations and production behaviour can lead to changes in local rules. Remove identifying context and review transfer rights before promoting a general lesson into a reusable method, asset or agent workflow.
