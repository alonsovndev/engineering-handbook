---
sidebar_position: 5
---

# Implementation backlog

The handbook defines standards; repository implementations adopt them progressively. This is a review backlog, not a declaration of defects in deployed systems. Validate each item against current source, approved ADRs and hosted settings before starting a separate implementation PR.

## Delivery sequence

All items begin as open review work. The sequence favors shared release controls and protection of existing data, then reusable foundations and new capabilities. Within a wave, independent PRs may proceed in parallel; urgent security or recovery work must not wait for unrelated template changes.

| ID | Repository or area | Scope and completion evidence |
| --- | --- | --- |
| A1 | [github-workflows](https://github.com/alonsovndev/github-workflows) | Align main-only CI/docs. Separate legacy tag-driven build/release from controlled production promotion; validate approved immutable revision/artifact, hotfix ancestry and authorization. Test rejected and accepted release cases. Do not move published tags without approval. |
| A2 | [Open Projects Hub infrastructure](https://github.com/alonsovndev/open-projects-hub-infra) | Review documented backup gap, agree recovery objectives, implement and rehearse restore in an authorized isolated environment. Verify monitoring and alert delivery. Production changes require separate approval. |
| A3 | [terraform-modules](https://github.com/alonsovndev/terraform-modules) | Separate migration/runtime identities, verify TLS and secret rotation, document backend/plan/apply ownership. Demonstrate least-privilege grants and recovery behavior. Real-account validation requires approved cost and teardown scope. |
| A4 | [python-auth-library](https://github.com/alonsovndev/python-auth-library) | Review hashing upgrade path, token rotation/replay atomicity, durable security stores and recovery verifier security. Add concurrent/replay/expiry regression coverage where needed. |
| B1 | [template-api-python](https://github.com/alonsovndev/template-api-python) | Portable setup, TLS verification, separate migration/runtime identity, RFC 9457 handlers and Sentry integration. Verify framework errors, request IDs, safe validation payloads, health probes and real PostgreSQL tests. |
| B2 | [template-api-java](https://github.com/alonsovndev/template-api-java) | Maven wrapper integrity, main-only CI, TLS, connection concurrency, migration/runtime identities, RFC 9457 extensions and Sentry. Verify architecture rules, coverage and real PostgreSQL suite. |
| B3 | [python-config-library](https://github.com/alonsovndev/python-config-library) | Verify typed required-value validation, precedence and profile isolation; test installation from built artifact and document actual registry availability. |
| C1 | [template-astro](https://github.com/alonsovndev/template-astro), [template-nextjs](https://github.com/alonsovndev/template-nextjs), [template-react-vite](https://github.com/alonsovndev/template-react-vite) | Review each separately: quality gates, production builds, deployment ownership and applicable monitoring. Verify server/client boundaries and deferred Next.js capabilities where relevant. |
| C2 | [Open Projects Hub API](https://github.com/alonsovndev/open-projects-hub-api), [web](https://github.com/alonsovndev/open-projects-hub-web), [docs](https://github.com/alonsovndev/open-projects-hub-docs) | Coordinate backward-compatible or versioned migration from legacy detail/code responses to RFC 9457. Prove client compatibility, error mapping and rollback; do not switch an existing production contract unilaterally. |
| D1 | [template-react-native](https://github.com/alonsovndev/template-react-native) | Build and verify a working Expo/TypeScript starter against the [mobile baseline](../mobile-engineering/README.md), including quality gates, offline storage example and supported-device build evidence. |

### Wave dependencies

- **A — Release safety and security:** A1–A4; prioritize actual risk to existing workloads. A2 does not depend on A1.
- **B — Backend foundations:** B1–B3; consume release workflow changes only after they are reviewed, published and compatible. Security fixes can proceed independently.
- **C — Frontend and application adoption:** C1–C2; the Open Projects Hub migration should follow an agreed API contract and validated client compatibility.
- **D — New template:** D1; no need to block risk-reduction work on a new starter.

### First implementation target

The shared workflow repository is the first planned reusable-foundation change. A source review on 2026-12-17 found only the main branch, but CI still targets main and dev, and its repository instructions still describe dev. The ECS caller example deploys on a tag push before creating a GitHub release; validate-tag only checks main ancestry. These differ from the handbook's [controlled releases](../ci-cd/release-pipeline.md) and [isolated hotfix](../git/hotfixes.md) policy. Align branch conventions first, then introduce a tested controlled-promotion path without silently changing existing reusable workflow contracts. Audit consumers before migration.

## Adoption process

1. Confirm the relevant handbook standard is approved and review the target repository.
2. Scope an implementation PR with acceptance criteria and security/release impact.
3. Verify behavior and applicable quality gates in the target repository; use disposable environments for risky tests.
4. Record the PR, evidence and remaining limitations under the item ID. Close an item only when its acceptance criteria are met. Distinguish source changes, passing CI, published artifacts and live verification.

Do not block handbook expansion on unrelated repository work. No listed follow-up authorizes changes to infrastructure, publishing accounts, credentials or production environments.
