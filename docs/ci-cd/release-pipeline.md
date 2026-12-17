---
sidebar_position: 1
---

# CI/CD release and recovery controls

This is a reusable **policy and implementation checklist**, not a claim that a particular repository is already deployed this way. The default Git workflow is [main-only](../git/branching.md), with project-specific [release paths](../git/releases.md) and an isolated [production hotfix](../git/hotfixes.md) exception.

## Select a delivery policy per production target

| Project / component | Recommended default | Example release trigger |
| --- | --- | --- |
| Documentation or low-risk static content | Continuous deployment | Accepted merge into `main` |
| Production frontend with business-critical workflows | Controlled release | Published versioned GitHub Release |
| Stateful backend / SaaS | Controlled release | Published versioned GitHub Release |
| CLI / library | Controlled publication | Verified release tag / GitHub Release |
| Infrastructure managed as code | Approved apply | Reviewed, saved production plan and approval |
| Mobile apps | Store/release-channel workflow | Explicit signed build and distribution approval |

Do not equate an environment with a branch: a staging target may run a newer verified revision from `main` while production remains on an earlier approved revision. Exactly **one deployment owner** should control a given target. Disable or reconfigure provider autodeploy before enabling a separate release workflow; otherwise a merge may bypass the intended gate.

The handbook's own documentation site deliberately **continues to publish on `main` merges**; its existing [Cloudflare ownership](../cloud/handbook-deployment.md) is not changed by this policy.

## Pipeline gates

| Event | Validation | Delivery |
| --- | --- | --- |
| Feature or fix PR → `main` | Lint, types, unit/integration/security checks as relevant; review | No production deploy under controlled policy |
| Merge to `main` | Verify exact merged SHA, build/version artifact, scan, smoke test | Stage or preview automatically if configured |
| Publish approved `vX.Y.Z` GitHub Release | Verify tag target, provenance, test evidence, sign-off, compatibility | Deploy **approved version only** |
| Production rollout | Check readiness, core user journeys, monitoring and deployed identity | Mark successful only after checks |
| Rollback or hotfix | Verify known-good target, compatibility, approval, and deployment lock | Restore safe version or fix forward |

For a controlled GitHub Release trigger, use the GitHub Actions event `release.published`. It is **not a security boundary by itself**: the production job must resolve the tag to a fixed commit SHA, reject missing/moved/unapproved releases, and check the exact candidate's validation and promotion evidence. Release workflows must exist on the default branch to run for this event. Distinguish regular releases (tested commit reachable from `main`) from explicitly approved [hotfixes](../git/hotfixes.md) (tested commit based on deployed production). Do not use an unreviewed tag push as automatic production authorization.

## Build, staging, and production identity

- Prefer **build once, test in staging, promote the same immutable artifact digest** (container digest, signed package, checksum) to production.
- Commit-based image tags and SemVer names help discovery but are not substitutes for immutable digests.
- Check staging tests against the **exact artifact and configuration class** intended for production; record the tested commit, digest/version ID, deployment ID, and test results.
- When the provider must rebuild from source or embeds environment-specific values (for example `VITE_*` in a frontend), record that production has a distinct artifact. Rebuild the **approved source commit**, run production-artifact checks, and do not claim byte-identical promotion.
- For coordinated services, maintain a compatibility manifest: backend version, frontend version, database migration revision, required client/API compatibility, and deployment order.
- Prefer backward-compatible changes and feature flags rather than releasing partially implemented behavior. A merge does not necessarily enable or deploy a feature.

## Deploy permissions and GitHub Actions security

- Apply least-privilege `permissions` to every workflow/job. Limit `GITHUB_TOKEN` scope, use short-lived identity/OIDC where supported, and scope external credentials to the single target environment.
- Avoid exposing production secrets or self-hosted runners to untrusted pull-request code. Never execute arbitrary PR scripts with a privileged `pull_request_target` context.
- Pin third-party actions to reviewed immutable commit SHAs where feasible, and keep dependencies/actions current.
- Use GitHub Environments and required reviewers/branch/tag restrictions **when the repository's plan and visibility support them**. Otherwise record explicit human release sign-off and use gated deployment credentials; a workflow setting alone cannot enforce unavailable protection features.
- Protect `main` and release tag patterns against force pushes, rewrites, and deletion wherever supported. Maintain a release registry/audit record so a deleted/moved tag is detectable; on a weakly protected repo, release publishing is a privileged operation.
- Serialize **deploys and rollbacks for the same production service using a shared concurrency/lock key**. GitHub concurrency and provider locks should prevent overlapping mutating jobs; do not allow an older queued run to overwrite a newer approved deployment. Check state again immediately before deployment.
- Prefer separated deploy identities for staging and production, with separate secrets and environment variables; never log patient data, tokens, or credential values.

See [repository protections](../git/branch-protection.md).

## Data and migration safety

- Isolate staging resources: database, credentials, volumes, queues, external integration tokens, and domains; use synthetic or properly anonymized data.
- Review database migrations for **expand/contract compatibility**: first add new schema safely, deploy compatible app versions, and remove old schema only after older versions no longer need it.
- Run migrations as a controlled, idempotent one-off step. Consider locks, long-running operations, preflight capacity, and failure behavior. Take backups before risky migrations and verify a recovery point exists.
- Configure backups and/or point-in-time recovery suitable to the data. Keep recovery copies independent of the failing instance and periodically rehearse restoration.
- Define **RTO** (target recovery time) and **RPO** (tolerable data loss); do not promise zero loss or instant restore without tested capability.
- An application rollback does not reverse database migrations; restoring a backup can erase new transactions. Prefer a compatible app rollback or safe fix-forward. Treat data restoration as an incident decision with explicit impact assessment.

For schema conventions see [database and migrations](../backend/database-and-migrations.md).

## Release record and approval checklist

Keep a durable record for each production rollout, for example:

```yaml
release: v1.4.0
component: example-api
kind: regular # or approved-hotfix
source_commit: "<full-sha>"
artifact_digest: "sha256:<digest-or-provider-version-id>"
staging_evidence: "<url-or-run-id>"
approval: "<reviewer-and-record>"
production_deployment: "<provider-deployment-id>"
schema_revision: "<database-revision-or-na>"
compatible_frontend: "<version-or-na>"
previous_good_release: "<release-id>"
```

These are illustrative placeholders, not values to copy into production.

Before the production deployment: confirm a verified source and artifact, complete checks, approval, compatible DB/API contract, known-good rollback target, and backup/recovery posture. After: verify deployment identity, readiness, auth, critical transactions, frontend smoke tests when applicable, metrics/alerts, and release notes.

## Rollback and recovery

1. Detect and classify failure with telemetry and a bounded post-deploy observation period; stop additional releases.
2. Identify the last **compatible** known-good application artifact, frontend version and schema revision. Acquire the same deployment lock used by normal releases.
3. Roll back only affected application components when schema and client/API contracts allow. Otherwise fix forward and explicitly document why rollback is unsafe.
4. Verify health, core business workflow, data integrity, and the actually deployed version.
5. Record incident timeline, impact, changes, recovery time, remediation, and a regression test.
6. For corrupt or lost data, use the independently rehearsed restoration procedure with an approved RPO/data-loss assessment; do not overwrite newer production data without authorization.

Monitor both availability and critical **user journeys**. Health endpoint success alone does not prove that a booking, purchase, login, or payment flow works. See [observability and reliability](../observability/README.md) for platform selection, alerting, incident management and recovery evidence.

## Rollout checklist for a new repository

- [ ] Document service ownership and choose continuous vs controlled production publishing.
- [ ] Configure PR checks and actually verify hosted branch/tag/environment protections; note plan limitations.
- [ ] Configure one deploy owner and prove a `main` merge cannot bypass controlled production release.
- [ ] Establish isolated staging and deployment validation for exact build/version.
- [ ] Create explicit release approvals and a SHA-pinned production rollout path.
- [ ] Store a complete release manifest and identify a known-good rollback target.
- [ ] Configure database backup/recovery requirements, migration checks, and restoration drills.
- [ ] Test failed deploy and rollback; test isolated [hotfix](../git/hotfixes.md) when `main` is ahead.
- [ ] Document alerts, incident escalation, and RTO/RPO.

## Platform notes (examples, not defaults)

- **Cloudflare Workers:** Workers Builds may publish on `main` for continuous delivery; controlled apps can configure it to upload inactive versions (for example with `wrangler versions upload`) and promote a verified version on approval. Avoid two independently configured systems deploying the same Worker. Frontends with build-time environment variables require separate staging/production validation.
- **Railway:** An app requiring a release gate should disable GitHub autodeploy and deploy a specific tested source revision or artifact; never rely on the provider's "deploy latest commit" action to reproduce an older tag. Verify rollback retention/limitations and database backup arrangements.
- **Terraform:** If Terraform owns the deployed resource or image digest, use a reviewed plan and approved apply; do not add a competing imperative publisher.

Authoritative references: [GitHub release events](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows), [GitHub environments](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments), [Cloudflare Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/), [Railway autodeploy](https://docs.railway.com/deployments/github-autodeploys).

## Pull-based delivery for private infrastructure

For low-risk self-hosted services, a trusted local controller can poll approved immutable revisions using a narrowly scoped read-only identity, without an inbound deployment endpoint. Preserve the target's existing approval policy; passing main CI is not production release approval where explicit promotion is required.

- Verify the exact candidate, validation evidence, provenance and allowed ancestry; recheck eligibility before activation.
- Serialize administrative changes, deployment and rollback. Reserve an idle worker or drain traffic, and persist a pending recovery record before switching.
- Retain a compatible prior release; verify running build identity, readiness and required companion configuration before reopening admission. Restore and reverify every affected component on rollback.
- Keep privileged controllers, service definitions and incompatible data migrations outside unattended application upgrades.
- Verify real upgrades, polling, busy deferral and rollback in representative environments; record fixture-only coverage and residual risk.

See [secure self-hosted coding agents](../case-studies/secure-self-hosted-ai-agents.md).
