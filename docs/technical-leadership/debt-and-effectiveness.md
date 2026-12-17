---
sidebar_position: 6
---

# Technical debt and engineering effectiveness

Manage technical debt as a trade-off with a visible cost. Not every imperfect abstraction is debt worth repaying. Prioritize debt that causes measurable risk, repeated work, incidents or slower delivery.

## Technical debt register

Record the problem, observed impact, affected systems, proposed remediation, owner, urgency and verification criteria. Link the evidence and relevant ADR or incident.

| Example | Evidence | Possible response |
| --- | --- | --- |
| Production uses excessive database privileges | Access review identifies unnecessary grants | Prioritize least-privilege migration |
| Repeated deployment failures | Release logs and incident records | Stabilize release workflow and add regression checks |
| Duplicate feature implementations | Frequent inconsistent fixes | Extract shared behavior after validating the abstraction |
| Cosmetic naming inconsistency | No material delivery impact | Fix when touching the code, or defer |

Use severity, frequency, effort and opportunity cost to prioritize. Escalate material security, data-loss or availability risks rather than treating them as ordinary cleanup. Agree on capacity for debt with product stakeholders; avoid an arbitrary universal allocation.

## Engineering effectiveness

Measure outcomes and system constraints, not individual output counts. Useful team-level signals include:

| Signal | Question |
| --- | --- |
| Change lead time | How long does a change take to reach production? |
| Deployment frequency | Can the team deliver valuable changes when needed? |
| Change failure rate | How often does a deployment require remediation? |
| Failed deployment recovery time | How quickly can service be restored after a failed deployment? |
| Review wait and blocked work | Where does work spend time waiting? |
| Quality, reliability and developer feedback | Is the delivery system sustainable and serving users? |

The first four are commonly used delivery measures; consult [DORA research and guidance](https://dora.dev/) for current definitions and additional measures. Define scope, time window, denominator and data quality before comparing trends. Use contextual baselines and team discussion, not universal numeric targets. For example, low deployment frequency may be appropriate for a stable library or a store-distributed mobile app.

Avoid ranking engineers by lines of code, commits, PR count, ticket points, hours online or AI token usage. Such measures ignore collaboration, task complexity, mentoring and prevention work. Do not collect intrusive individual telemetry to improve delivery metrics.

## Improvement loop

Review a small number of recurring constraints, select one actionable improvement, name an owner and verify whether the change helped. Keep experiments reversible and record unintended effects. Use [blameless incident reviews](../observability/incident-management.md#post-incident-review) for reliability learning and the [implementation backlog](../ecosystem/implementation-backlog.md) for shared repository improvements.

Retire metrics and processes that no longer support decisions. The goal is a capable team and reliable outcomes, not a reporting system.
