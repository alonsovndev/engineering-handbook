# ADR-010: Controlled production releases and isolated hotfixes

- **Status**: Accepted
- **Date**: 2026-12-08
- **Amends**: [ADR-007](./adr-007-main-only-git-workflow.md) (release origin and production controls; main-only collaboration remains)

## Context

A single permanent `main` branch and short-lived feature branches avoid the extra promotion PRs and back-sync required by permanent `dev` branches. Once a project serves real users, however, merging code and deploying it must be independently controlled. A production incident can occur while `main` contains tested but not-yet-released features and changes still under evaluation. Releasing the tip of `main` for a hotfix would unintentionally include those changes.

The earlier release standard required every production tag to be reachable from `main`. That requirement prevents isolated hotfixes based on the deployed production revision when `main` has advanced. Different project types also need different deployment frequencies: a documentation site can publish on merge while a stateful SaaS system may need a deliberate production release.

## Decision

- Retain `main` as the only **permanent** development branch. Ordinary feature, fix, and documentation PRs target `main` and follow [ADR-007](./adr-007-main-only-git-workflow.md).
- Separate merge from production deployment for applications with an explicit release gate. Each repository documents either an **automatic-on-merge** path (suitable for lower-risk static content) or a **controlled** path. Do not enable competing publishers for one production target.
- For controlled releases, publish a versioned GitHub Release (for example `v1.4.0`) on a specific, verified source commit. An authorized release workflow may use `release.published` as its trigger, but it must independently verify tag identity, evidence, and approval.
- Regular release tags point to tested commits already in `main` history, including commits older than its current tip.
- Exception for **production hotfixes**: create a short-lived `hotfix/*` branch from the exact deployed production tag/commit, validate it in isolation, and release a new patch tag from the approved hotfix commit **even when it is not yet in `main` history**. Verify the hotfix derives from the currently deployed production commit and does not include unreleased changes.
- After a hotfix deploys, forward-port its fix via a separate reviewed `fix/*` PR into `main` (cherry-pick with provenance or an equivalent carefully reviewed patch). Never reset or force-push `main`, and do not leave a permanent hotfix or release branch.
- Staging and production deploy known artifacts or exact source revisions, never an implicitly moving branch tip. Prefer immutable artifact digest promotion; when a platform rebuilds environment-specific assets, record that distinction and verify the resulting production artifact.
- Every production deployment and rollback must serialize access to the production target, retain release metadata, check compatibility, and have a tested recovery path. For stateful applications, application rollback does **not** mean restoring a database backup by default.
- Use the strongest repository, tag, environment, and credential protection available to the project's plan and risk; document gaps rather than claiming an unenforced gate.

Detailed procedures live in [releases](../git/releases.md), [hotfixes](../git/hotfixes.md), and [CI/CD release controls](../ci-cd/release-pipeline.md).

## Consequences

### Positive

- Urgent production fixes can ship independently of unfinished changes while keeping development history intact.
- A single permanent branch remains viable for both rapid iteration and controlled deployment.
- Releases and rollbacks are auditable by source, artifact, database revision, approval, and environment.
- Different applications can choose appropriate deployment gates without duplicating the whole Git branching model.

### Negative

- Repositories need explicit deployment ownership, release records, staging evidence, and an operational hotfix runbook.
- A temporary hotfix line diverges from `main` and requires a mandatory forward-port to avoid regression.
- Deployment approvals, tag protections, and isolated test infrastructure may be constrained by budget or GitHub plan.
- Rebuilding a frontend or other environment-specific artifact may prevent strict byte-for-byte promotion.

## Alternatives considered

1. **Permanent `dev` and `main` with promotion PRs**: rejected as the default because recurring synchronization adds overhead without guaranteeing release safety.
2. **Hotfix on latest `main` and release immediately**: rejected because it may deploy unapproved features.
3. **Direct changes to the deployed version without a recorded release**: rejected because reproducibility and rollback evidence would be lost.
