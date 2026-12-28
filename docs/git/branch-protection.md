---
sidebar_position: 4
---

# GitHub repository protections

Protect `main` so every change follows the [pull-request rules](./pull-requests.md). Configure a ruleset or classic branch protection; documentation alone does not enforce these settings.

Branch protection controls what can enter `main`. Repository settings control how PRs merge and whether merged working branches are deleted. Configure both so the hosted behavior matches the workflow.

## Required settings

| Setting | `main` |
| --- | --- |
| Require a pull request before merging | Yes |
| Required independent approvals | 0 solo, 1 team |
| Dismiss stale approvals after reviewable changes | Yes for teams |
| Require status checks to pass | Yes; select the repository's CI checks |
| Require branches to be up to date | Yes |
| Require conversation resolution | Yes |
| Block force pushes | Yes |
| Block branch deletion | Yes |
| Apply protections to administrators | Yes; no routine bypass |
| Allowed merge method | Squash only |

Solo repositories keep the PR and CI requirements and use self-review. A team repository has multiple maintainers available to review; an occasional external contributor does not by itself make a solo repository a team. AI review does not count as the independent human approval.

Require checks that run for every PR targeting `main`; avoid workflow filters that leave required checks pending. Keep job names unique across workflows. For this handbook, retain the `Build` check.

## Repository settings

- Enable squash merging and disable merge commits and rebase merging.
- Use the PR title and description as the default squash commit message. Review the final body for sensitive or incidental review details. Check the final message and preserve breaking-change information before merging.
- Enable automatic deletion of merged head branches. Fork contributors may need to delete their own branch.
- Keep protections active for administrators and avoid bypass entries that turn the PR requirement into an optional step.

These capabilities depend on the GitHub plan and repository visibility. Verify availability and effective enforcement before reporting a repository as protected. On plans that do not support the necessary protections for private repositories, document the gap, restrict write access, require recorded human release approval, and prevent uncontrolled production publishing in deployment code. **Documented intent is not an enforceable repository rule.** See [GitHub protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches).

## Adoption and verification

For an authorized repository already using short-lived branches, the repository administrator can configure the merge settings with GitHub CLI:

```bash
gh repo edit OWNER/REPO \
  --enable-squash-merge \
  --enable-merge-commit=false \
  --enable-rebase-merge=false \
  --squash-merge-commit-message pr-title-description \
  --delete-branch-on-merge

gh api repos/OWNER/REPO --jq '{
  allow_squash_merge, allow_merge_commit, allow_rebase_merge,
  squash_merge_commit_title, squash_merge_commit_message,
  delete_branch_on_merge
}'
```

Expected values: squash enabled, merge commits and rebase disabled, title `PR_TITLE`, message `PR_BODY`, and deletion enabled. This changes repository settings only; it does not rewrite commits or configure branch protection.

Before bulk adoption, inventory owned repositories and exclude forks, archived repositories and backups. Review active long-lived branches, stacked PRs, release scripts and automation that may depend on a different merge method or on preserving branches. Migrate incompatible workflows separately; never rename a default branch, delete existing branches, or replace a ruleset as an incidental bulk operation. Apply and verify the repository-specific required checks and a linear-history rule separately, without weakening existing protections.

## Release tags and deployment permissions

For repositories with controlled production releases:

- Where supported, apply tag rulesets to `v*` release tags: restrict creation to maintainers/release automation; block updates and deletions after publication; monitor attempts to rewrite a release tag.
- Treat creating and publishing a GitHub Release as a production-sensitive operation. A `release.published` workflow must independently verify the **tag's resolved SHA**, required CI/staging evidence, recorded sign-off, and authorization for either a regular release or an [isolated hotfix](./hotfixes.md).
- Use GitHub Environments and required approval/restricted deployment refs where supported; verify availability for the repository's plan and visibility. A secret accessible to unreviewed CI is **not** an adequate production approval gate.
- Ensure deployment and rollback workflows share a production lock and use narrowly scoped tokens/secrets. Never grant an untrusted PR execution path access to production credentials.
- Verify that the hosting provider is not also automatically publishing merges from `main` when the project uses a controlled release trigger.

See [release and recovery controls](../ci-cd/release-pipeline.md) and [GitHub environments](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments).

## Handbook configuration status

The table above is the required standard. The table below records what can currently be established for this handbook.

| Item | Known status |
| --- | --- |
| CI definition | The local workflow defines `Build` for PRs targeting `main` and pushes to `main` |
| Required checks and protection enforcement | **TBD**: hosted configuration has not been verified |
| Squash-only merging and default squash subject | **Gap verified 2026-12-28**: all three merge methods were enabled; default message still unverified |
| Automatic deletion of merged working branches | **TBD**: hosted configuration has not been verified |

After configuring GitHub, check that the rules target `main`, the intended check is required, and the effective settings match this page. Record verified settings separately from requirements. A workflow file proves which checks are defined; it does not prove GitHub requires them before merge.
