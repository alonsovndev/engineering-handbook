---
sidebar_position: 2
---

# Service boundaries and communication

Use the existing [monolith or services guidance](../architecture/monolith-or-services.md) to evaluate extraction. Distribution is an operational choice, not a requirement for Clean Architecture or domain modeling.

## Ownership

Define boundaries by business capability and invariants, not tables or technical layers. Each independently deployed service owns its write model and public contract. Other services must not update its tables directly. A shared physical database may be acceptable during migration if schema ownership, credentials and dependencies are explicit; it is not independent data ownership by itself.

Use APIs or events for cross-service access. Duplicate read projections deliberately when required, with freshness and reconciliation rules. Keep strong consistency for invariants that belong in the same transaction. Do not split a tightly coupled aggregate across services just to create smaller deployables.

## Communication choices

| Pattern | Use when | Trade-off |
| --- | --- | --- |
| In-process call | Same deployable and boundary permits it | Lowest network and operational overhead |
| REST/HTTP | Immediate result, interoperable contract | Caller depends on remote availability and latency |
| gRPC | Typed internal RPC or streaming has a demonstrated benefit | Requires compatible clients, infrastructure and schema discipline |
| Work queue | Background task, buffering or independent worker scaling | Completion is asynchronous; duplicate handling required |
| Published event | Independent consumers react to a completed business fact | Eventual consistency, schema evolution and replay responsibilities |

Prefer synchronous calls when a caller genuinely needs the result now. Avoid long chains of blocking calls; budget deadlines across dependencies. For long operations, return an accepted response with a durable operation identifier and an authorized status endpoint when appropriate. Acknowledging receipt is not proof of completion.

## Example: incremental extraction

```mermaid
flowchart LR
  U[Client] --> A[Application API]
  A --> D[(Owned database)]
  A --> Q[Work queue]
  Q --> W[Independent worker]
  W --> X[External provider]
```

This is illustrative. If a database update and message must be atomic, use the [transactional outbox](./delivery-and-consistency.md#transactional-outbox-and-inbox) rather than treating the two arrows as a safe dual write. Keep the worker in the same codebase initially if independent deployment is not justified.

Record service ownership, supported contract versions, dependencies, scaling assumptions and exit criteria in a project ADR. Use [REST API conventions](../backend/rest-api.md) and [architecture documentation](../architecture/documenting-architecture.md).
