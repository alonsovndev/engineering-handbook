---
sidebar_position: 6
---

# Secure self-hosted coding agents

This generalized architectural pattern describes delegation of small authorized software changes. It is illustrative, not a public repository audit, production certification or disclosure of a private deployment.

## Trust boundaries

Conversational intake must not gain the authority to publish arbitrary code, change deployment policy or access production secrets.

```mermaid
flowchart TD
  I[Conversational intake] --> B[Trusted authorization and queue]
  B --> E[Isolated coding and tests]
  E --> A[Bounded validated change artifact]
  A --> P[Independent scoped publisher]
  P --> R[Draft PR and independent CI]
  R --> H[Human review]
```

Validate ancestry, approved branches and changed-file limits independently of the model. The publisher does not execute generated code. The worker has no publication credentials. Human approval governs merge and deployment.

## Reliability and trade-offs

A single worker and bounded queue can suit a small personal environment. Track worker readiness separately from process liveness. Cancel queued work only; explicit replay requires current authorization, lineage and reconciliation of uncertain external effects. Retry transient read-only lookups within a deadline, not publication.

A pull-based updater avoids an inbound deploy endpoint. Use approved immutable revisions, matching validation evidence, an idle admission gate and durable recovery state. Verify runtime identity and companion configuration before resuming. Retain compatible prior releases and keep admission closed after incomplete rollback.

## Execution-context lesson

A simplified identity probe can pass while the full hardened service environment fails. Switching identity utilities may not resolve that problem. Establishing a dedicated unprivileged identity directly through a service manager can preserve least privilege and avoid runtime switching. Verify the approach using disposable files under the full service configuration. Record sanitized failure stages rather than exposing secrets or untrusted output.

## Evidence and limitations

This is a generalized design, not a claim that a particular implementation is production ready. Private infrastructure details and measurements are deliberately omitted. Verify network and filesystem restrictions, credential scope, provider behavior, busy deferral, rollback and backup restoration in the intended environment. Workflow guidance is not a security boundary.

Related: [AI-assisted development](../ai-development/ai-assisted-development.md), [CI/CD](../ci-cd/release-pipeline.md), [testing](../testing/strategy.md), [infrastructure security](../security/secrets-and-infrastructure.md), [resilience](../observability/resilience-and-recovery.md).
