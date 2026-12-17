---
sidebar_position: 5
---

# Implementation backlog

The handbook defines standards; repository implementations adopt them progressively. This is a review backlog, not a declaration of defects in deployed systems. Validate each item against current source, approved ADRs and hosted settings before starting a separate implementation PR.

| Repository or area | Follow-up | Priority |
| --- | --- | --- |
| template-api-java | Review Maven wrapper integrity, main-only CI triggers, TLS certificate verification, connection concurrency, migration/runtime identity separation and PostgreSQL CI coverage; align RFC 9457 request IDs, validation errors, status mapping and headers | High |
| template-api-python | Verify portable local setup, production migration/runtime identity separation and Sentry integration; implement RFC 9457 handlers and regression tests | High |
| template-astro / template-nextjs | Verify framework-specific quality gates, production builds, deployment configuration and applicable monitoring; Next.js documents deferred auth and Sentry | High |
| python-config-library | Verify typed required-value validation, profile isolation, package artifact and registry publication status | High |
| python-auth-library | Review password hashing upgrade path, token rotation/replay atomicity, recovery verifier security, durable stores and integration tests | High |
| github-workflows | Verify approved release revision and isolated hotfix support; ensure main-only triggers and exact-artifact evidence | High |
| terraform-modules | Review least-privilege runtime/migration identities, TLS verification, secret rotation, state/backend and plan/apply ownership; validate shared profiles in an authorized real account using [readiness evidence](../cloud/cost-and-readiness.md) | High |
| Open Projects Hub | Verify Sentry event/alert delivery and recovery requirements; documented single-host deployment has no database backups; plan a compatible migration from legacy detail/code errors to RFC 9457 across API, web and docs | High |
| template-react-native | Implement and verify a working React Native/Expo starter against the [mobile baseline](../mobile-engineering/README.md); include quality gates, offline storage example and device-build evidence | Medium |

## Adoption process

1. Confirm the relevant handbook standard is approved and review the target repository.
2. Scope an implementation PR with acceptance criteria and security/release impact.
3. Verify behavior and applicable quality gates in the target repository; use disposable environments for risky tests.
4. Record the PR, evidence and remaining limitations. Close an item only when its acceptance criteria are met.

Do not block handbook expansion on unrelated repository work. No listed follow-up authorizes changes to infrastructure, publishing accounts, credentials or production environments.
