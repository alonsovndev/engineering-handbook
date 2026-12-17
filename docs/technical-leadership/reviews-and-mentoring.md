---
sidebar_position: 5
---

# Reviews and mentoring

Review code to improve correctness and maintainability, while helping engineers build judgment. Follow the existing [pull request review policy](../git/pull-requests.md#review) and [definition of done](../ai-development/definition-of-done.md); this guide adds coaching practices, not new merge requirements.

## Useful review feedback

| Level | Meaning |
| --- | --- |
| Blocker | Correctness, security, unmet requirement, missing required evidence or material regression |
| Suggestion | Improvement worth considering; not required to merge unless an existing rule applies |
| Question | Clarify intent, constraint or trade-off |
| Nit | Minor nonblocking preference; prefer automated enforcement |

Explain the observed issue, why it matters and what outcome would resolve it. Avoid personal judgments, unnecessary rewrites and feedback on style already handled by tooling.

Example: "Blocker: the retry writes a second record if acknowledgment is lost. Can we enforce operation-ID uniqueness and test the retry after commit?" This is more useful than "This is wrong; rewrite it."

Authors should review their own diff, explain trade-offs and respond to findings with evidence. Reviewers should prioritize substantive issues and avoid blocking unrelated improvements. Use a separate follow-up item when an improvement falls outside the PR scope and does not invalidate its acceptance criteria.

## Mentoring and knowledge transfer

- Ask engineers to explain the problem and their reasoning before offering a solution.
- Pair on unfamiliar, risky or blocked work; allow the learner to drive.
- Delegate progressively broader outcomes and provide feedback on decisions, verification and communication.
- Rotate ownership of reviews, documentation, incident follow-ups and presentations where practical.
- Capture reusable learning in project docs, templates or the handbook without exposing confidential details.

Provide specific, timely feedback in an appropriate setting. Recognize progress and good judgment. Use one-to-one conversations to learn goals and support needs; do not substitute public review comments for sensitive performance discussions.

AI review can help identify issues or draft explanations. Verify its findings against the code and existing standards, and retain human accountability.
