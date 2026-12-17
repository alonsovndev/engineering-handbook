# ADR-015: Recoverable distributed communication

- **Status**: Accepted
- **Accepted on**: 2026-12-17
- **Date**: 2026-12-17

## Context

Remote service calls and asynchronous messaging introduce partial failures, uncertain outcomes and data consistency challenges. A single mandatory broker or microservice topology would not fit all projects.

## Decision

Adopt the [distributed systems baseline](../distributed-systems/README.md) when remote boundaries or asynchronous delivery are justified. Keep local ownership and transactions explicit; prefer at-least-once messaging with idempotent effects for durable work. Use a transactional outbox/inbox or an equivalent verified recovery protocol for database/message consistency, and sagas only for justified cross-service workflows. Define contracts, ordering, retry limits, observability and replay before deployment.

No universal broker, service mesh or event-sourcing architecture is selected. Existing ADR-008 governs the modular-monolith default.

## Consequences

- Explicit failure and delivery expectations across projects.
- Additional state, integration tests and operational ownership for distributed workflows.
- Broker and topology decisions remain workload-specific.

## Alternatives considered

1. Microservices and a single broker by default: unnecessary complexity for smaller applications.
2. Trust broker-level exactly-once claims: insufficient for arbitrary external effects.
3. Recoverable, workload-specific communication: selected proposal.
