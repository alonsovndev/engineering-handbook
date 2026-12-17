---
sidebar_position: 6
---

# Testing and operations

Test the behavior of services and their contracts under realistic failure, not only whether each process starts. Apply the existing [testing strategy](../testing/strategy.md) and [release controls](../ci-cd/release-pipeline.md).

## Verification layers

| Test | Example |
| --- | --- |
| Unit | Domain invariants, message mapping, idempotent decisions |
| Contract | Producer/consumer schema compatibility and HTTP behavior |
| Integration | Real disposable broker/database, outbox and inbox transactions |
| End-to-end | Critical cross-service journey and visible eventual result |
| Failure and load | Duplicate, late and out-of-order messages; timeout, crash and overload |

Use Testcontainers or Docker Compose when suitable for repeatable integration environments. Keep tests isolated from real accounts and production topics. Prefer deterministic fault injection and bounded polling over arbitrary sleeps. Test mixed producer/consumer versions and replay of historical schemas.

Exercise the critical crash windows: after database commit before publish; after publish before relay progress; after consumer commit before acknowledgment; during uncertain external calls. Verify no lost required effect, no duplicate irreversible effect, and recoverable progress under the documented assumptions.

## Operations

- Correlate structured logs, metrics and traces across HTTP and messaging boundaries using safe trace propagation. Do not put unique event IDs in metric labels.
- Track queue age, lag, retry/dead-letter counts, throughput, outbox age and business workflow completion. Alert on stuck work, not just process crashes.
- Use the [monitoring platform guidance](../observability/monitoring-platforms.md): Sentry for simpler applications, Datadog for integrated complex systems, OpenTelemetry when justified.
- Roll out additive contracts before dependent consumers; remove old behavior only after compatible deployments and the required replay/retention window. Check schema and data compatibility before rollback.
- Document replay authorization, deduplication retention, incident ownership and reconciliation. Verify recovery using isolated or safely controlled workloads.

## Readiness checklist

- [ ] Boundary and broker selection justified.
- [ ] Contracts, ownership, security and ordering documented.
- [ ] Delivery, duplicate handling and transaction boundaries tested.
- [ ] Timeouts, retry budgets, backlog and dead-letter procedures verified.
- [ ] Compatible deployment, replay and recovery demonstrated.
- [ ] Alerts, runbooks and on-call expectations documented.

A proposed architecture or green unit test suite is not evidence of live distributed-system readiness.
