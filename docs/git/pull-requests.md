---
sidebar_position: 3
---

# Pull requests

Use a pull request (PR) to explain one change, collect verification evidence, and review the diff before it reaches `main`.

## From draft to merge

1. Push the working branch to `origin` and open a draft PR against the [correct repository](./branching.md#repository-topologies).
2. Write the title and body below. Review your own diff, run local checks, and record the tested commit and results.
3. Wait for CI to pass, then mark the PR ready for review. Follow the [review policy](#review).
4. Address feedback and [update the branch](./branching.md#updating-a-working-branch) as needed. Rerun affected checks and renew approval after reviewable changes.
5. Confirm the [merge requirements](#rules), inspect the final squash message, and squash merge. Delete the merged working branch; follow [releases](./releases.md) for delivery.

## Targets

| Source branch | Target |
| --- | --- |
| `feat/*`, `fix/*`, `docs/*`, `chore/*`, `refactor/*`, `test/*` | `main` |

Use the owning repository's `main` in both direct and fork mode for **normal changes and forward-ports**. There is no routine release-promotion PR. For an isolated production [hotfix](./hotfixes.md), do not merge the hotfix branch into an advanced `main` before releasing; review the exact hotfix diff independently (or with a short-lived review target based on the deployed production commit), then open a separate `fix/*` forward-port PR into `main` after the hotfix is safe.

## Title

Use the Conventional Commits format so the title can be validated in CI:

```text
feat(export): add CSV export endpoint
```

When a ticket tracker exists, append the reference: `feat(export): add CSV export endpoint (#42)`. Keep the Conventional Commits prefix so the title stays machine-checkable.

The title becomes the squash commit subject. Mark breaking changes with `!` or a `BREAKING CHANGE:` footer as described in [commits](./commits.md). Inspect the final squash message and preserve the breaking-change explanation and relevant issue references; do not assume GitHub copies the PR body into it.

## Body

Use this template. Replace every placeholder; write `N/A` where a section does not apply.

```markdown
# Summary

- {what changed}
- {why it matters}

## Verification

- {command run and result}
- {manual check, or "Not run: {reason}"}

## Risk

- {deployment, migration, compatibility, or rollback risk — or "None identified"}

## Screenshots / Evidence

- {screenshot, recording, or log output for UI/behavior changes — or "N/A"}

## Checklist

- [ ] Tests added/updated where applicable
- [ ] Docs updated where applicable
- [ ] No secrets or credentials included

## Related

- Closes #{issue}
```

### Completed example

This illustrative body accompanies `docs(git): explain artifact promotion`. Its results are examples; report only checks actually run for your PR. No issue is linked because this example has none.

```markdown
# Summary

Explain how a tested commit, release tag, and artifact digest identify one release.
Add a diagram showing the same artifact in staging and production.

## Verification

- npm run typecheck — passed
- npm run build — passed
- Reviewed the release page locally in light and dark modes at desktop and mobile widths.

## Risk

Documentation only; release automation and deployment settings are unchanged.

## Screenshots / Evidence

Screenshots of the revised diagram attached to this PR.

## Checklist

- [x] Tests added/updated where applicable (N/A: documentation only)
- [x] Docs updated where applicable
- [x] No secrets or credentials included

## Related

N/A
```

## Rules

- Keep a PR to one concern. Reviewers approve what they can hold in their head.
- Open the PR as a draft until CI passes and you have reviewed your own diff.
- CI must be green before merge. Never bypass failing checks.
- Squash and merge so each PR contributes one Conventional Commit to `main`. See [ADR-007](../adr/adr-007-main-only-git-workflow.md).
- Resolve review conversations and bring the branch up to date before merging. Rerun affected verification after changes.
- Delete the head branch after merge.

## Review

- Reviewers check correctness, security, regressions, missing tests, and convention violations, in that order. Style that a linter can enforce is not a review comment.
- Apply the approval policy in [branch protection](./branch-protection.md#required-settings): solo repositories self-review; teams require one independent human approval. New reviewable changes require renewed approval.
- AI review is a first pass, not a replacement for a human review where one is required.
- Record preview or local review evidence for frontend and documentation changes; see [releases](./releases.md#previews-and-review-evidence).

See [reviews and mentoring](../technical-leadership/reviews-and-mentoring.md) for constructive feedback and coaching practices; the approval policy above is unchanged.
