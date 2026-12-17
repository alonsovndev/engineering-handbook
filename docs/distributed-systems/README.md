---
sidebar_position: 1
---

# Distributed systems

Distribution introduces independent failure, network uncertainty and cross-service consistency costs. Start with the simplest topology that meets the requirement; an asynchronous worker does not require a full microservice architecture.

This baseline is accepted in [ADR-015](../adr/adr-015-distributed-systems-baseline.md). The existing [modular monolith guidance](../architecture/monolith-or-services.md) remains governed by ADR-008.

| Guide | Covers |
| --- | --- |
| [Service boundaries and communication](./service-boundaries.md) | Ownership, REST, gRPC, asynchronous workflows and service extraction |
| [Event-driven architecture](./event-driven-architecture.md) | Commands, events, queues, Kafka, Pulsar, SQS and contracts |
| [Delivery and consistency](./delivery-and-consistency.md) | Idempotency, outbox/inbox, sagas, ordering and eventual consistency |
| [Distributed resilience](./distributed-resilience.md) | Failure modes, timeouts, retries, isolation and capacity |
| [Testing and operations](./testing-and-operations.md) | Contract tests, failure scenarios, observability, replay and releases |

## Design checklist

- Identify the business reason for a remote boundary and name the owner of its data and contract.
- Define latency, availability, throughput, ordering and consistency requirements before selecting infrastructure.
- Treat network outcomes as uncertain and repeated messages as normal.
- Preserve business invariants locally; make cross-service state transitions observable and recoverable.
- Document security, operational ownership and failure recovery before rollout.

General [security](../security/README.md), [observability](../observability/README.md), [data engineering](../data-engineering/README.md) and [release controls](../ci-cd/release-pipeline.md) still apply.
