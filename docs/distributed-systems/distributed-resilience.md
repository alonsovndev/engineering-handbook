---
sidebar_position: 5
---

# Distributed resilience

Apply the existing [resilience and recovery rules](../observability/resilience-and-recovery.md) at every remote boundary. Design for partial failure: some components may be healthy while another dependency is slow, unreachable or returning stale data.

## Failure controls

| Pattern | Purpose |
| --- | --- |
| Deadline and timeout | Bound waiting and propagate remaining request budget |
| Retry with jitter | Recover from transient failures of repeat-safe operations |
| Circuit breaker | Reduce pressure on a failing dependency |
| Bulkhead | Limit resource competition between unrelated workloads |
| Backpressure | Slow intake or reject work when downstream capacity is exceeded |
| Rate limiting | Bound demand and protect critical dependencies |
| Load shedding | Preserve critical work by rejecting lower-priority load |

Choose controls according to measured failure modes. Do not retry validation or authorization failures, multiply retries at every layer, or use a fallback that weakens security or invents data. Respect provider retry instructions. Configure circuit breaker recovery and concurrency limits explicitly; test them under load.

## Asynchronous capacity

Track arrival rate, successful processing rate, queue age, backlog and downstream capacity. If sustained arrival exceeds completion, the backlog grows even when workers are healthy. Scale consumers only within partition/group limits and downstream budgets. Bound per-worker concurrency, batch size and prefetch; extend message leases safely for long tasks.

Dead-letter queues need owners, alerts, access controls and a redrive procedure. Correct the cause before replaying; preserve event identity and ordering requirements. Replaying a failed payment or notification is a business operation, not an automatic cleanup step.

## Recovery and isolation

Design graceful shutdown, draining and readiness behavior. Document zone/region dependencies and failure domains when high availability is required. Verify recovery of broker, database, offsets, deduplication state and encryption keys; backups alone cannot guarantee a consistent multi-service restore.

Use [service objectives](../observability/service-objectives.md) to define acceptable latency, availability, queue age and recovery targets. Do not prescribe multi-region infrastructure without business evidence.
