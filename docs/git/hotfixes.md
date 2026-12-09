---
sidebar_position: 6
---

# Production hotfixes

A production hotfix must restore service **without shipping unrelated changes from `main`**. Keep `main` as the sole permanent development branch; use a temporary `hotfix/*` branch from the *exact deployed production version*. [ADR-010](../adr/adr-010-controlled-releases-and-hotfixes.md) permits an approved hotfix release tag outside `main` history.

## When to use this procedure

Use it for urgent production defects when the latest `main` contains changes that are not approved for release. For nonurgent bugs, use an ordinary `fix/*` branch from `main` and follow the [regular release process](./releases.md).

Before editing, identify the affected service, incident severity, last known-good version, deployed source SHA, artifact digest/version, database revision, and owner of the incident. Capture this in an incident/release record. A Git tag alone is not proof of what was deployed: verify it against the provider's deployment record.

## Example history

```text
main:                  P -- A -- B -- C         (A/B tested; C still testing)
                         \
hotfix/v1.2.1:            H                    (only production fix)
                          \
production:           v1.2.0 -> v1.2.1         (P + H, not A/B/C)
main after forward-port: P -- A -- B -- C -- H' (cherry-picked fix)
```

`P` is the deployed `v1.2.0` source commit. `H` is the isolated hotfix commit; `H'` is the equivalent fix incorporated into `main`. The two branches need not share the same final SHA.

## Procedure

### 1. Capture and verify the production baseline

- Confirm the actually deployed production tag/SHA and associated artifact; do not assume the newest release or newest `main` is live.
- Check for environment or schema drift; identify an appropriate isolated test environment and synthetic database.
- Freeze or serialize production deployments and rollbacks so an in-flight release cannot overwrite the hotfix.

### 2. Create the short-lived branch

Example when the deployed version is tagged `v1.2.0`:

```bash
git fetch origin --tags
git switch -c hotfix/v1.2.1-appointment-validation v1.2.0
# Make the smallest safe change, add a regression test, and commit.
git push -u origin hotfix/v1.2.1-appointment-validation
```

Confirm the branch ancestry and review the exact delta from `v1.2.0`. Do not merge `main` into this hotfix branch; doing so could introduce unreleased features. If the deployed version lacks a reliable tag, resolve the true source SHA and record it before branching.

### 3. Review and validate in isolation

- Run the complete affected CI checks and regression test against the hotfix commit.
- Deploy the candidate to an **isolated hotfix environment** matching production's compatible configuration, not to shared staging that has newer features.
- Verify critical workflows and old client compatibility, and review the exact production diff.
- Obtain the normal human review/sign-off. If a pull request is required, a **short-lived release-review target branch** based on the deployed commit can be used to review and merge the candidate; do not target `main` if that would accidentally incorporate unreleased changes. Remove temporary branches after release and forward-port.
- Confirm migration safety. Prefer a compatible fix-forward if the old and new database revisions cannot coexist.

Record evidence for the *actual release commit* after any squash/merge; checks on the earlier branch head do not automatically cover a new resulting SHA. Do not bypass release validation merely because the incident is urgent.

### 4. Release only the hotfix commit

- Assign a new patch version (for example `v1.2.1`) to the verified hotfix commit; never retarget or reuse an existing published tag.
- Publish the GitHub Release with incident reference, release SHA, affected component, checks, compatibility notes, and recovery plan.
- The release workflow must classify the change as a hotfix, prove its ancestry from the documented deployed baseline, validate the exact SHA and approval, and deploy **that revision**. A blanket `tag must be ancestor of main` rule is valid for regular releases only.
- Verify production health, critical user workflows, alerts, and actual deployed identity. If the fix fails, apply the documented [recovery procedure](../ci-cd/release-pipeline.md#rollback-and-recovery).

### 5. Forward-port to main (mandatory)

Once production is stable:

```bash
git fetch origin
git switch main
git merge --ff-only origin/main
git switch -c fix/forward-port-v1.2.1
git cherry-pick -x <hotfix-fix-commit-sha>
git push -u origin fix/forward-port-v1.2.1
```

Open a regular PR targeting `main`. If the hotfix has multiple commits, cherry-pick only the necessary changes in order (or produce an equivalent reviewed patch). If the fix is already present on `main`, verify equivalence and document it rather than duplicating it. Resolve conflicts with later development work, rerun tests, and merge normally. Do not force-push, reset, or overwrite `main`.

### 6. Close the incident

- Confirm the forward-port PR merged and a regression test remains in `main`.
- Record both production and `main` SHAs, deployment identifiers, any customer impact, the recovery decision, and follow-up improvements.
- Delete temporary hotfix/review branches only after verifying no unmerged work remains.

## Coordinated frontend/backend incidents

Version each repository independently. If only one component needs a fix, deploy only that component. If both are affected, record a compatible release pair and deployment order; validate older mobile/API clients where applicable. A frontend rollback cannot necessarily undo backend or schema changes.

## Things not to do

- Do not release the newest `main` just to ship an urgent fix.
- Do not merge `main` into the hotfix branch.
- Do not deploy a moving tag or branch name without resolving and recording its exact commit/artifact identity.
- Do not restore an old database backup as a routine application rollback: it can discard newer transactions.
- Do not forget the forward-port; otherwise a later normal release can reintroduce the production bug.

See also [release policies](./releases.md) and [CI/CD release controls](../ci-cd/release-pipeline.md).
