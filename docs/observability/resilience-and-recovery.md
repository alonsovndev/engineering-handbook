---
sidebar_position: 5
---

# Resilience and recovery

Design failure behavior before depending on a remote service or a deployment rollback. Choose controls according to business impact rather than adding unnecessary distributed-system complexity.

## Dependency failures

- Set bounded connect/read/operation deadlines and propagate cancellation where supported. Budget downstream calls within the overall request deadline.
- Retry only transient failures for operations that are safe to repeat, using bounded exponential backoff with jitter; honor provider retry guidance. Avoid retry multiplication across layers.
- Use idempotency keys or durable deduplication for retried side effects, and ensure acknowledgments occur after the required durable work. Do not assume exactly-once delivery.
- Apply concurrency limits, backpressure and circuit breakers when justified. Define safe fallback behavior; do not silently invent data or bypass authorization.
- For asynchronous workloads, bound retries and inspect dead-letter messages through an approved replay procedure. Reconcile uncertain outcomes before retrying externally visible operations.
- Gracefully stop accepting new work during shutdown and drain in-flight work within the platform's termination window.

Test dependency timeouts, duplicate delivery, unavailable providers, queue buildup and recovery with synthetic or isolated workloads.

## Recovery objectives and backups

RTO is the target time to restore service; RPO is the tolerable data loss measured relative to the disruption. Derive both from business needs and test whether the architecture can meet them.

- Inventory persistent data, configuration, keys and dependencies required for recovery.
- For important data, configure automated backups or point-in-time recovery with appropriate retention, encryption and access controls. Keep recovery copies independent of the failing instance and protect against unauthorized deletion.
- Verify restoration in an isolated environment, including schema compatibility and data integrity; record actual elapsed recovery time and recoverable data point.
- Define recovery ownership and a schedule for rehearsals. A successful backup job is not proof of a usable restore.
- Preserve newer transactions and assess impact before restoring production data. Do not treat backup restoration as ordinary application rollback.

Use the established [release and rollback controls](../ci-cd/release-pipeline.md) for compatible artifact rollback, deployment locks and migration safety. Document recovery gaps explicitly rather than implying that a low-cost hosting profile supplies high availability or backups.

## Trade-offs

Single-host or lean architectures may be appropriate for low-risk workloads with explicitly accepted downtime and data-loss exposure. Add redundancy, multi-zone deployment or managed recovery only where objectives justify operational complexity and cost.

For messaging and remote-service failure patterns, see [distributed resilience](../distributed-systems/distributed-resilience.md).

## Separate transport retries from task replay

Classify transient read-only lookup failures conservatively and bound retries by an overall deadline; do not retry authorization failures or malformed responses. For task replay, persist lineage, deduplicate requests, revalidate authorization and reconcile uncertain external effects before creating replacement work. Queued cancellation is not running cancellation. If rollback cannot restore every required component, retain a recovery record and keep admission closed until verified administrator recovery.
