---
sidebar_position: 5
---

# Releases and artifact promotion

Choose the production trigger by delivery needs. All projects use the same [branching model](./branching.md); testing and release control belong in the deployment pipeline. Start with the delivery-path table, then use the relevant release gate below.

## Delivery paths

| Project type | After PR checks and review | Production trigger |
| --- | --- | --- |
| Documentation / low-risk static website | Merge to `main`; hosted preview preferred before merge | Merge to `main` when continuous publishing is chosen |
| Business-critical frontend | Merge to `main`; preview and validate against a compatible API | Approved `vX.Y.Z` GitHub Release when controlled publishing is chosen |
| Backend / SaaS | Build the merged commit, deploy to staging, run smoke / integration / E2E checks as applicable | `vX.Y.Z` tag on the tested commit, with release sign-off |
| Infrastructure | Validate and review the PR plan; review the production plan for the merged commit | Explicit approval of the production plan, then apply |
| CLI / library | Merge to `main`, verify the release artifact | `vX.Y.Z` tag, then publish |

Choose **one publishing policy per production target**: continuous-on-merge for low-risk sites or controlled releases for stateful and business-critical applications. The static publishing path applies when the repository delegates publishing to its hosting provider, as the [handbook does](../cloud/handbook-deployment.md). Business-critical frontends can use the same controlled release gate as backends, without introducing a permanent `dev` branch. If Terraform owns the assets or API image digest, use the reviewed plan/apply path even for frontend content. The existing [deployment profiles](../architecture/deployment-profiles.md) retain that ownership; this standard does not add a competing deployment mechanism. See [CI/CD release controls](../ci-cd/release-pipeline.md).

## Previews and review evidence

Prefer a hosted preview for frontend and documentation changes. Record its URL and tested commit in the PR. If previews are unavailable, build and serve locally, review the changed pages, and record commands, results, and screenshots where useful. Track hosted preview setup as `TBD`; do not claim a preview exists until verified.

For full-stack changes, validate the frontend against a compatible backend in staging or an isolated preview. Keep preview data and credentials separate from production, and do not expose production secrets to untrusted PR code.

## Controlled production release trigger

For a repository that adopts a release gate, **merge to `main` is not production authorization**. Keep CI and staging automatic, but prevent the hosting provider from also deploying the latest `main` to production. Prefer a published, versioned GitHub Release as the approval event; the production workflow can subscribe to `release.published`. Publishing a tag without a GitHub Release should not itself deploy production unless that is the repository's explicitly documented and protected alternative.

The release pipeline must resolve the tag to a fixed source SHA, ensure the release is authorized and not a draft or unapproved pre-release, verify staging evidence for that exact revision/artifact, and use the intended known-good release for rollback. The workflow file for a `release.published` event must exist on the default branch. A tag's name or the event alone is **not sufficient authorization**. [Release pipeline](../ci-cd/release-pipeline.md) provides the requirements; actual workflow and provider settings are configured and verified per repository.

Regular releases use a tested commit already in `main` history, even if `main` has advanced. For an urgent production defect while unreleased changes are present, follow the [isolated hotfix procedure](./hotfixes.md): derive the fix from the deployed production revision, validate the candidate separately, release an approved new patch version, and then forward-port the fix into `main`. Never deploy the latest `main` merely to apply an urgent fix.

## Artifact promotion

The backend/SaaS path promotes one verified artifact. Build once, test that output in staging, then deploy the same output to production after sign-off.

| Term | Meaning |
| --- | --- |
| Artifact | The built output, such as a container image or package |
| Digest / checksum | An identity derived from the artifact's contents; it identifies the exact output |
| Release tag | A version name such as `v1.4.0` pointing to the tested source commit |
| Promotion | Deploying the already verified artifact to the next environment without rebuilding it |

A release tag identifies the source version. The recorded digest identifies what production deploys. Keep both with the test evidence so the pipeline can connect the approved source to the approved output.

[![Artifact promotion: build an immutable artifact from a merged commit, deploy its digest to staging, record tests and sign-off, tag the tested commit, and promote the same digest to production without rebuilding.](../../static/img/git/artifact-promotion.png)](pathname:///img/git/artifact-promotion.png)

The diagram's “Digest A” represents the same immutable artifact throughout. Solid arrows show artifact movement; dashed arrows show the verification and approval gate. Select the diagram to open it at full size.

1. Build the merged `main` commit once. Give the artifact an immutable identity: use the image digest for containers, or a checksum for a package. A commit-based image tag helps discovery but does not replace the digest.
2. Deploy that artifact to staging with environment-specific configuration. Record the commit, artifact digest, and smoke / integration / E2E results together.
3. Sign off the tested version and create `vX.Y.Z` on that exact commit. The tested commit may be older than the current `main` tip. A tag alone does not prove staging passed; the production pipeline must verify the recorded evidence and artifact identity.
4. Promote the recorded artifact to production without rebuilding or resolving a moving branch or image tag. A new commit on `main` must not change a pending release. Revalidate if its artifact or relevant deployment configuration changes.

For SaaS spanning repositories, record the compatible frontend and backend versions in the release evidence. If a frontend build embeds environment values, it is a different artifact when rebuilt for production; use runtime configuration for promotion or explicitly verify the production artifact rather than claiming it is the staged artifact.

Use a protected deployment environment approval where supported. Otherwise require a recorded maintainer sign-off for the exact version before triggering production; do not silently replace approval with an automatic deploy. GitHub environment approval availability depends on the repository visibility and plan. See [GitHub environments](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments).

### Example: main advances during staging

The following is a hypothetical release record. Replace angle-bracket placeholders with actual identities and evidence in a project's release process.

| Record | Example |
| --- | --- |
| Tested source commit | `<tested-commit>`, reachable from `main` |
| Container artifact | `sha256:<artifact-digest>`; “Digest A” in the diagram |
| Staging checks | Required smoke / integration / E2E checks passed for that commit and digest |
| Sign-off | Recorded approval for that version and digest |
| Release tag | `v1.4.0` points to `<tested-commit>` |
| Production artifact | The same `sha256:<artifact-digest>` |

Suppose another PR merges while staging checks run, so `main` now points to `<newer-commit>`. Release `v1.4.0` still targets `<tested-commit>` and its recorded digest. Building the latest `main` or deploying a moving image tag could select untested output. If the staging checks fail, stop the release; a later fix produces a new artifact that must pass verification before promotion.

## Infrastructure approvals

Run formatting checks, validation, and a plan for infrastructure PRs. After merge, generate the production plan for the intended commit, target, and inputs; review and approve that plan, then apply the saved plan. If it becomes stale or inputs change, re-plan and obtain approval again. A merge or an application release tag does not authorize production infrastructure changes.

## Versioning and tags

Use [Semantic Versioning](https://semver.org/) for versioned releases: breaking public-contract changes increment major, backward-compatible features increment minor, and backward-compatible fixes increment patch. Preserve `!` and `BREAKING CHANGE:` information in the [squash commit](./pull-requests.md) so release notes and version selection reflect the actual change.

- For a **regular release**, tag a verified commit reachable from `main`; it need not be the latest tip. For an **isolated hotfix**, an approved patch tag can instead reference a verified hotfix commit based on the deployed production version, even before it is forward-ported to `main`; see [ADR-010](../adr/adr-010-controlled-releases-and-hotfixes.md).
- Verify source SHA, release type, checks, and human sign-off before production deployment. A published GitHub Release is the trigger, not evidence of successful validation by itself.
- Never move or delete a published version tag; protect release tag patterns where available and detect unexpected tag movement. Correct it with a new version.
- Use tags for backend, SaaS, CLI, and library releases. Routine documentation and portfolio deployments do not need a tag.
- Document whether a tag triggers deployment or publication in each repository. These paths are standards to implement, not a claim that every project's pipeline already exists.

## Rollback and urgent fixes

Restore the previous **compatible** verified deployment or immutable artifact when production is unhealthy. First check database schema, configuration, and client/API compatibility; an application rollback does not undo schema migrations. Do not restore a database backup as a routine application rollback because new transactions could be lost. If restoring the old app would be unsafe, fix forward. Production rollback and regular deployment must use the **same per-service lock** to prevent races. Infrastructure rollback requires a new reviewed plan and approved apply.

An urgent production fix should follow the [isolated hotfix procedure](./hotfixes.md) when `main` contains unreleased work. Release only the corrected production baseline, then forward-port the hotfix through a reviewed `fix/*` PR into `main` so future versions cannot reintroduce the bug. Preserve the regression test, release identity, rollback decision, and incident record. Never bypass validation, rewrite release tags, or maintain a permanent hotfix branch. For operational checks, backups, telemetry and recovery objectives see [release and recovery controls](../ci-cd/release-pipeline.md).
