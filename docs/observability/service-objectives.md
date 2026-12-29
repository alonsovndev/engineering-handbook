---
sidebar_position: 4
---

# Service objectives and alerting

Measure reliability from the user's perspective rather than assuming healthy infrastructure means a healthy product.

## SLI, SLO and SLA

| Term | Meaning |
| --- | --- |
| SLI | Measured indicator, such as successful eligible requests divided by all eligible requests |
| SLO | Internal target for an SLI over a defined window |
| SLA | External commitment and its agreed consequences, if applicable |

Choose critical journeys, define eligible events and exclusions, source of truth, measurement window and ownership. Separate latency and availability objectives where useful. Exclude client errors only when they genuinely do not indicate a service failure; missing measurements must be tracked.

Example: a 99.9% successful-request SLO permits 0.1% unsuccessful eligible requests over the chosen window. For 100,000 eligible requests, that is an error budget of 100. A time-based availability objective at 99.9% permits about 43.2 minutes of unavailability in a 30-day window; this is not interchangeable with request-based measurement. These are examples, not mandatory targets.

Burn rate is the observed bad-event fraction divided by the allowed fraction. A sustained 1% error rate burns a 0.1% budget ten times faster than planned. Use short and long windows together where supported to detect meaningful sustained consumption without paging on every transient spike.

## Alerting

- Page only for urgent, actionable impact with an available responder. Send lower-priority trends to a ticket or review channel.
- Include service, environment, symptom, severity, time window, dashboard/runbook and owner. Avoid secrets and sensitive payloads.
- Prefer user-visible failures, sustained error-budget burn, missed critical jobs and data freshness violations. Use saturation metrics as supporting signals or early warnings where action is clear.
- Deduplicate and group correlated failures. Establish explicit alert ownership, fallback contact and maintenance behavior. Do not promise round-the-clock response unless staffed.
- Monitor missing data and alert-delivery failures. Test notifications and escalation with a controlled event.
- Review noisy alerts and budget consumption regularly; adjust release risk or reliability work when the budget is exhausted.

Configure alerts in the chosen monitoring platform where supported and document any complementary platform-native alarms. Do not duplicate notifications across monitoring platforms by default.

## Operational objectives

Document availability/freshness and latency targets, measurement windows, error budget policy and response expectations per project. Recovery objectives (RTO/RPO) are separate; see [resilience and recovery](./resilience-and-recovery.md). No universal numerical target is imposed.
