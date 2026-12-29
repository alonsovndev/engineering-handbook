# ADR-020: Staged observability adoption

- **Status**: Accepted
- **Date**: 2026-12-28
- Amends [ADR-012](./adr-012-observability-and-reliability.md) by defining the complementary infrastructure monitoring tier. Its application monitoring decision remains in effect.

## Context

Application error reporting is often sufficient initially, alongside health checks, structured logs and existing platform metrics. As self-hosted infrastructure grows, operators may need retained host and container metrics, shared dashboards and actionable alerts without adopting an entire commercial observability suite.

## Decision

- Start with Sentry for application error and performance monitoring where applicable, following ADR-012. Keep the existing health, logging and recovery baseline.
- Complement Sentry with Prometheus for metrics collection and Grafana for dashboards and, where appropriate, alerting when self-hosted infrastructure needs justify operating them. Use existing platform-native metrics while sufficient.
- Reserve Datadog for complex distributed or enterprise workloads where integrated application and infrastructure observability meets a documented operational or contractual requirement and its total cost is justified.
- Keep OpenTelemetry optional; assign ownership of collection, export and alerting for each signal. Do not introduce duplicate instrumentation or paging by default.

Use the [monitoring platform selection guide](../observability/monitoring-platforms.md) to decide when to move between tiers and verify the controls. These are adoption choices, not new mandatory components of every deployment profile.

## Consequences

### Positive

- Small projects retain a low-complexity starting point.
- Growing self-hosted workloads gain a path to infrastructure visibility without replacing application error tracking.
- Enterprise workloads can adopt unified observability based on evidence rather than project size alone.

### Negative

- Self-hosted metrics and dashboards add storage, upgrades, access control, backup and operational ownership.
- Separate platforms require clear signal ownership and correlation conventions; the monitoring stack can share a failure domain with the workloads it monitors.
- Managed observability requires ongoing review of ingestion costs, retention and data handling.

## Alternatives considered

1. Sentry alone with platform-native metrics indefinitely: appropriate while those signals remain adequate, but not a complete strategy for growing self-hosted infrastructure.
2. Prometheus and Grafana for every project: unnecessary operational burden for static sites, small managed workloads and libraries.
3. Datadog for all workloads: unified capabilities, but cost and complexity may exceed the operational need.
