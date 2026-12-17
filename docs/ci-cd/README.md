# CI/CD

**Status:** Implemented in [github-workflows](https://github.com/alonsovndev/github-workflows); first runs on GitHub passed for the self-test, AWS-facing workflows not yet exercised

Reusable GitHub Actions in a central workflow repository: Python CI, frontend CI, Docker build, Terraform validate and plan, AWS deployment. Projects call the reusable workflows instead of copying them, so one fix improves every repository.

Principles already decided:

- Use GitHub OIDC to authenticate to AWS instead of permanent access keys.
- `make ci` locally runs what CI runs.
- Required checks gate merges to `main` (see [branch protection](../git/branch-protection.md)).
- Environments and immutable artifacts control [project-specific release paths](../git/releases.md); there is no permanent integration branch or release-promotion PR.
- Controlled production release workflows must verify the approved exact revision, serialize deployments and rollbacks, and support [isolated hotfixes](../git/hotfixes.md).
- A provider's automatic publication on `main` is an intentional project policy, not a universal default for production applications.

## Release and recovery standard

Follow [CI/CD release and recovery controls](./release-pipeline.md) when establishing or reviewing a project's delivery system. It covers pull-request checks, staging, GitHub Release triggers, artifact identity, deployment locks, credentials, backups, rollback, incident recovery, and hosted-protection limitations. Use the [Git release standard](../git/releases.md) to choose a continuous or controlled path, and [production hotfixes](../git/hotfixes.md) when `main` contains unreleased changes. These are standards to implement **per repository**, not verified claims about existing deployment settings.

## Handbook pipeline

This repository keeps the GitHub Actions `Build` check for pull requests targeting `main` and pushes to `main`, following [ADR-007](../adr/adr-007-main-only-git-workflow.md). It runs `npm ci`, `npm run typecheck`, and `npm run build` with Node 22 and read-only repository permissions. npm's download cache is keyed by `package-lock.json` through `actions/setup-node`.

Cloudflare Workers Builds handles publishing from `main` and runs the same typecheck and build before deploying. GitHub Actions neither publishes the site nor needs Cloudflare credentials. This repository-specific exception is recorded in [ADR-006](../adr/adr-006-cloudflare-handbook-hosting.md); setup and rollback are in [Handbook deployment](../cloud/handbook-deployment.md).

Hosted protection settings, the publishing connection, and previews remain `TBD` until verified. Until a preview exists, record local build and review evidence in the PR. This documentation update does not establish that the reusable workflows in other repositories implement the new release paths.
