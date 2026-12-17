---
sidebar_position: 4
---

# Delivery and consistency

A network timeout leaves the result uncertain. A successful broker acknowledgment does not prove a downstream database or external provider completed the business operation. Design for repeated attempts, not just the happy path.

## Delivery semantics

| Semantics | Meaning within a specified boundary |
| --- | --- |
| At most once | A message may be lost but is not intentionally redelivered |
| At least once | Delivery may repeat; a durable processing strategy is required |
| Exactly once | A defined effect occurs once under explicitly supported assumptions |

Prefer at-least-once delivery with idempotent effects when losing work is unacceptable. State the actual guarantee boundary; Kafka transactions or FIFO deduplication do not make arbitrary external writes exactly once.

For an idempotent command, scope the key to the caller/tenant and operation, bind it to the request fingerprint, enforce uniqueness atomically, and preserve the outcome for the documented retry window. Reject conflicting reuse of the same key. Do not let deduplication expire before possible redelivery without another safety mechanism.

## Transactional outbox and inbox

Persist business changes and an outbox row in the same local database transaction. A relay publishes committed outbox records through polling or CDC, then records progress. It may publish more than once if it crashes after sending but before recording success.

```mermaid
sequenceDiagram
  participant A as Producer
  participant D as Producer database
  participant R as Outbox relay
  participant B as Broker
  participant C as Consumer
  participant T as Consumer database
  A->>D: Commit business change and outbox row
  R->>D: Read committed outbox
  R->>B: Publish event
  B-->>R: Broker acknowledgment
  R->>D: Record publication progress
  B->>C: Deliver event
  C->>T: Commit inbox key and business effect
  C-->>B: Acknowledge after commit
```

The consumer stores a stable message ID in an inbox/deduplication table with a uniqueness constraint in the same transaction as its local effect. Duplicate deliveries become no-ops. Test concurrent claims, crash windows and retention. Preserve aggregate sequence when required; polling workers must not accidentally reorder related events.

For external effects that cannot share this transaction, use provider idempotency keys, durable intent/result records and reconciliation. Do not mark work complete merely because the remote call was attempted. Retain outbox/inbox state according to replay and recovery requirements.

## Cross-service workflows

Prefer local ACID transactions for local invariants. A saga coordinates separate transactions when a workflow spans service owners.

- Orchestration: an explicit workflow coordinator records state and commands.
- Choreography: participants react to events; useful for simple flows, but hidden cycles and dependencies can become hard to reason about.
- Compensation: an explicit business action that mitigates a completed step; not necessarily a perfect rollback.

Model pending, completed, failed, compensating and manual-review states where appropriate. Bound timeouts, retry safely, reconcile ambiguous outcomes and expose progress to users. Do not promise compensation for irreversible operations.

## Consistency and ordering

Strong consistency and availability trade-offs become unavoidable during network partitions. Define which operations must reject or wait rather than serve stale data, and which tolerate eventual consistency. CAP does not mean selecting any two properties for every ordinary operation.

Use versions or sequence numbers to reject stale updates, handle gaps, and rebuild projections with controlled replay. Treat cache invalidation and read-your-writes behavior explicitly. Event sourcing is not required by event-driven architecture; adopt it only when the authoritative event history and replay model justify the additional design burden.
