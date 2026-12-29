---
sidebar_position: 1
---

# Observability and reliability

**Status:** Baseline accepted in [ADR-012](../adr/adr-012-observability-and-reliability.md), extended by [ADR-020](../adr/adr-020-staged-observability-adoption.md). Tool selection is intentional; implementation and operational verification remain project-specific.

Observability explains what a system is doing and why. Reliability measures whether it delivers the expected user outcome over time.

| Guide | Covers |
| --- | --- |
| [Monitoring platform selection](./monitoring-platforms.md) | Sentry first, Prometheus and Grafana as infrastructure grows, Datadog when justified, OpenTelemetry |
| [Telemetry and health](./telemetry-and-health.md) | Logs, metrics, traces, health checks and synthetic monitoring |
| [Service objectives and alerting](./service-objectives.md) | SLIs, SLOs, error budgets and actionable alerts |
| [Resilience and recovery](./resilience-and-recovery.md) | Timeouts, retries, degradation, backups and restoration |
| [Incident management](./incident-management.md) | Runbooks, triage, communications and postmortems |

## Choose the smallest sufficient setup

| Project | Starting point |
| --- | --- |
| Static documentation or portfolio | External availability and critical page checks; Sentry browser reporting if client-side behavior warrants it |
| Lean API or SaaS | Sentry, structured logs, health checks, user-journey checks and recovery evidence |
| Mobile | Sentry crash/error reporting, build identity and offline failure handling |
| Scheduled job or CLI | Structured completion/error events and missed-run alerts; Sentry for deployed jobs if useful |
| Growing self-hosted infrastructure | Complement application monitoring with Prometheus metrics and Grafana dashboards when native metrics are insufficient |
| Complex distributed or enterprise system | Datadog when integrated APM, infrastructure, logs, metrics and service dependencies justify cost and complexity |

Monitoring platforms are not substitutes for resilient architecture or tested recovery. OpenTelemetry is an optional vendor-neutral instrumentation layer, not an additional mandatory monitoring platform. Do not instrument or ingest the same signal twice by default.

## Existing evidence and gaps

- The Python and Java API templates provide liveness/readiness endpoints; their reviewed dependency manifests do not currently include Sentry or OpenTelemetry SDKs. Integration is a follow-up, not an existing default.
- [Open Projects Hub API](https://github.com/alonsovndev/open-projects-hub-api) contains a Sentry integration with release and environment metadata, event scrubbing and configurable tracing. This is source-level evidence, not verification of production alerts.
- Its infrastructure documentation describes a low-cost single-host deployment without database backups. That is a documented recovery gap for important production data, not a recommended production baseline.

Follow the [security baseline](../security/README.md) when collecting or exporting telemetry and the [release controls](../ci-cd/release-pipeline.md) when validating production changes.
