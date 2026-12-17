---
sidebar_position: 3
---

# Technical decisions

Make the problem, constraints and decision owner explicit before debating technologies. Use the [design principles](../architecture/design-principles.md) and [ADR process](../adr/README.md).

## Decision scope

| Decision | Suggested handling |
| --- | --- |
| Local reversible implementation | Engineer decides within repository standards; review the PR |
| Shared convention or dependency | Consult affected owners; document rationale |
| Architecture, data contract or platform change | Record alternatives, evidence, migration and recovery in an ADR |
| Security, compliance or material cost exception | Obtain approval from the authorized risk or budget owner |

Consult people with relevant knowledge, not everyone by default. Set a decision deadline appropriate to risk; unresolved disagreement is not a reason to bypass approval.

```mermaid
flowchart TD
  P[Problem and constraints] --> O[Options and trade-offs]
  O --> E{Evidence sufficient?}
  E -->|No| X[Time-boxed experiment]
  X --> O
  E -->|Yes| D[Authorized decision]
  D --> R[Record rationale and review triggers]
  R --> V[Verify outcomes]
  V -->|Material change| P
```

## Decision record

A useful ADR explains why the choice fits the current constraints, what alternatives were rejected, the expected benefits and downsides, and what evidence would cause reconsideration. Include ownership, compatibility, security, operational burden and cost when relevant.

Use a spike for uncertainty that matters. Define the question, experiment, representative workload, success criteria and time limit. A prototype is not production code merely because it works.

Communicate the accepted direction and dissenting risks respectfully. Revisit decisions when assumptions change, not on every preference change. Supersede accepted ADRs rather than rewriting history.
