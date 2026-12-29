# Architecture decisions

An Architecture Decision Record (ADR) captures a significant decision, the context behind it, and its consequences. Change a handbook standard by adding or superseding an ADR.

## Decision log

| ADR | Title | Status |
| --- | --- | --- |
| [ADR-001](./adr-001-handbook-as-source-of-truth.md) | Handbook as source of truth | Accepted |
| [ADR-002](./adr-002-git-branching-model.md) | Git branching model | Superseded by [ADR-007](./adr-007-main-only-git-workflow.md) |
| [ADR-003](./adr-003-alembic-for-migrations.md) | Alembic for database migrations | Accepted |
| [ADR-004](./adr-004-enforced-coverage-gate.md) | Enforced 80% coverage gate | Accepted |
| [ADR-005](./adr-005-lean-profile-lambda-container.md) | Lambda container image for the lean profile API | Accepted |
| [ADR-006](./adr-006-cloudflare-handbook-hosting.md) | Cloudflare static hosting for the engineering handbook | Accepted; CI branch targets amended by [ADR-007](./adr-007-main-only-git-workflow.md) |
| [ADR-007](./adr-007-main-only-git-workflow.md) | Main-only Git workflow and project-specific releases | Accepted |
| [ADR-008](./adr-008-modular-monolith-by-default.md) | Modular monolith by default | Accepted |
| [ADR-009](./adr-009-problem-details-for-error-responses.md) | Problem details for error responses | Accepted |
| [ADR-010](./adr-010-controlled-releases-and-hotfixes.md) | Controlled production releases and isolated hotfixes | Accepted; amends [ADR-007](./adr-007-main-only-git-workflow.md) release rules |
| [ADR-011](./adr-011-security-baseline.md) | Risk-based security baseline | Accepted |
| [ADR-012](./adr-012-observability-and-reliability.md) | Sentry-first observability; Datadog for complex systems | Accepted; extended by [ADR-020](./adr-020-staged-observability-adoption.md) |
| [ADR-013](./adr-013-java-backend-baseline.md) | Java and Spring Boot backend baseline | Accepted |
| [ADR-014](./adr-014-data-engineering-baseline.md) | Contract-driven data engineering baseline | Accepted |
| [ADR-015](./adr-015-distributed-systems-baseline.md) | Recoverable distributed communication | Accepted |
| [ADR-016](./adr-016-generative-ai-baseline.md) | Evaluation-driven generative AI engineering | Accepted |
| [ADR-017](./adr-017-mobile-engineering-baseline.md) | React Native and Expo mobile baseline | Accepted |
| [ADR-018](./adr-018-cloud-platform-baseline.md) | Evidence-driven cloud and platform engineering | Accepted |
| [ADR-019](./adr-019-technical-leadership-baseline.md) | Outcome-oriented technical leadership | Accepted |
| [ADR-020](./adr-020-staged-observability-adoption.md) | Staged observability adoption | Accepted; amends [ADR-012](./adr-012-observability-and-reliability.md) |

## Process

- Name files `adr-NNN-short-slug.md`, numbered sequentially.
- Use the [template](./adr-template.md).
- Status lifecycle: `Proposed` → `Accepted` → `Superseded by ADR-NNN` or `Deprecated`.
- Never rewrite an accepted ADR's decision. Add a new ADR that supersedes it.

- Acceptance establishes the intended standard, not proof of implementation or production readiness. Track adoption and compatibility gaps in the [implementation backlog](../ecosystem/implementation-backlog.md).
