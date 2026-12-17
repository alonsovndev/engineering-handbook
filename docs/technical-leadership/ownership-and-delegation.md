---
sidebar_position: 2
---

# Ownership and delegation

Assign ownership of outcomes, not just tickets. An owner coordinates delivery, verifies the result and raises risks; ownership does not mean doing all the work alone.

## Responsibilities

| Responsibility | Accountable role or group |
| --- | --- |
| Product outcome and priority | Product owner or authorized stakeholder |
| Technical direction and cross-cutting risks | Technical lead or designated technical decision owner |
| Scoped implementation and verification | Assigned engineer or delivery owner |
| Service operations and recovery | Designated service owner and responders |
| People development and formal performance decisions | Designated manager |

These are example roles. A small team may combine them; record who actually has authority for the decision. Consult security, platform, data and other owners when a change crosses their boundaries.

## Delegate with context

Specify the problem and desired result, acceptance criteria, constraints, dependencies, decision authority and verification evidence. Let the engineer choose implementation details within approved boundaries. Agree on a checkpoint based on risk and uncertainty, not constant status reporting.

```markdown
Goal: Prevent duplicate processing of imported records.
Acceptance: Retrying the same operation produces one durable effect.
Constraints: Preserve the current API and approved data access boundaries.
Owner: Assigned engineer.
Decision authority: Choose implementation inside existing architecture.
Escalate: Contract changes, cross-service ownership or data-loss risk.
Evidence: Regression test, concurrency test and reviewed PR.
```

The example is illustrative. See [delivery and consistency](../distributed-systems/delivery-and-consistency.md) for technical implementation patterns.

Increase autonomy as context and experience grow; provide pairing or review for unfamiliar or high-risk work. Transfer ownership with documentation, runbooks and a verified handoff, not just a meeting.

## Escalation and AI delegation

Escalate blocked dependencies, material scope changes, security concerns, incompatible releases and risks that exceed delegated authority. State the impact, evidence, options and requested decision.

AI assistants can draft, investigate, implement scoped changes and perform a first review under approved permissions. They do not own business outcomes, approve their own high-risk actions or replace required human review. Apply the [engineering lifecycle](../ai-development/lifecycle.md) and [agent guidance](../ai-development/ai-assisted-development.md). Do not expose confidential team or customer information to unapproved tools.
