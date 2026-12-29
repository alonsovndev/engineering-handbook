---
sidebar_position: 2
---

# Monitoring platform selection

Start with Sentry for application monitoring in personal, freelance, mobile and small-to-medium SaaS applications. Complement it with Prometheus and Grafana as self-hosted infrastructure needs grow. Reserve Datadog for complex distributed or enterprise workloads where a unified observability platform is justified. This staged approach is recorded in [ADR-020](../adr/adr-020-staged-observability-adoption.md). Evaluate the actual plan, available integrations, retention, data residency, access controls and expected ingestion cost before enabling a service.

## Decision guide

| Adoption tier | Trigger | Tooling |
| --- | --- | --- |
| Application-first | Unexpected application errors, release regressions or performance issues need diagnosis | Sentry, structured logs, health checks and existing platform metrics |
| Growing self-hosted infrastructure | Native metrics no longer provide sufficient historical visibility, capacity planning or actionable host/service alerts | Keep Sentry; add Prometheus and Grafana |
| Integrated enterprise observability | Cross-service and infrastructure diagnosis, shared operational ownership or contractual requirements justify the total cost | Datadog capabilities selected to meet the documented need |

These are options, not mandatory sequential migrations. A managed workload can keep using native infrastructure metrics; a complex workload can select Datadog directly.

| Capability or need | Sentry-first | Datadog |
| --- | --- | --- |
| Application errors and stack traces | Default | Available through relevant products |
| Application performance and release regressions | Default when needed | APM and related products |
| Distributed service dependencies | Use tracing if sufficient | Prefer for complex multi-service systems |
| Infrastructure, containers and Kubernetes | Use platform-native metrics where sufficient; add Prometheus and Grafana for growing self-hosted workloads | Prefer for integrated infrastructure monitoring when justified |
| Centralized logs, metrics and enterprise operations | Add only what the workload requires | Prefer when integrated operations justify cost |

Complexity is not measured by traffic alone. Consider multiple teams, services, clusters, asynchronous dependencies, on-call coverage and cross-service incident diagnosis. A small workload with a contractual monitoring requirement may also justify Datadog. Record the selection and rationale in the project's architecture documentation; review migration and cost implications before switching.

## Sentry default integration

- Initialize the supported SDK once at the application boundary or composition root; avoid SDK dependencies in domain logic. Enable it explicitly per environment. Do not report local/test events to production.
- Supply the DSN through configuration. A DSN identifies an ingestion destination and is not equivalent to an administrative API token. Keep privileged upload/API tokens in the secret manager or CI secrets; do not embed them in clients.
- Identify the service, environment and actual deployed release/build. Upload source maps or native debug symbols through an authorized release workflow; avoid publishing sensitive source maps unintentionally.
- Capture unexpected exceptions with useful stack traces; classify expected validation and business rejections rather than reporting all of them as errors. Avoid double-reporting an exception through multiple handlers.
- Use performance tracing selectively. Set sample rates by traffic, diagnostic need and budget. Exclude or sample repetitive health traffic where appropriate.
- Disable unnecessary personal data, scrub headers, cookies, URLs, request bodies, local variables, breadcrumbs and exception messages as applicable. Test redaction with synthetic sensitive values before enabling reporting. Keep session replay off unless justified and privacy-reviewed.
- Validate that a controlled test event and release identifier arrive in the intended project, and that the intended alert reaches its owner. Do not deliberately trigger failures in production user flows.

The [Open Projects Hub Sentry implementation](https://github.com/alonsovndev/open-projects-hub-api/blob/main/src/app/shared/infrastructure/observability/sentry.py) demonstrates environment/release configuration, URL/header scrubbing and health-trace filtering. Its exact settings are not universal defaults.

## Prometheus and Grafana for growing infrastructure

- Prometheus owns infrastructure and operational metrics; use appropriate host, container and service exporters or existing metrics endpoints. Start with availability, CPU, memory, disk capacity, restart counts and workload-specific signals such as queue age. Grafana queries the metrics source for shared dashboards and actionable alerts; Sentry remains responsible for application error reporting and selected traces.
- Keep scrape targets, exporters, metrics endpoints and dashboards on restricted networks with appropriate authentication and least-privilege access. Do not expose them publicly by default or give exporters unnecessary privileges. Use bounded metric labels; never include credentials, patient information, raw request data or personal identifiers.
- Size collection intervals, retention, storage and resources by workload and budget. Persist the required data and version dashboard and alert definitions where practical; document backup/restore, upgrades and ownership.
- Choose one alert routing path per condition (for example, Grafana alerting or Prometheus rules with Alertmanager) and avoid duplicate alerts with Sentry. Keep an independent availability check or heartbeat outside the monitored host when detecting host/network outages matters.
- Verify a safe test metric, dashboard, missing-target condition and alert delivery; validate recovery after host restart. Track monitoring overhead and availability. Add the stack only when someone can operate it and the benefits justify its maintenance cost.

See [self-hosting](../cloud/self-hosting.md) for infrastructure boundaries and [service objectives](./service-objectives.md) for alert design. This is not a replacement for logs, health checks, recovery or incident management.

## Datadog for complex systems

- Establish service, environment and version tags consistently across application and infrastructure telemetry. Use bounded tag cardinality and a shared service ownership catalog.
- Choose the required products: infrastructure/container monitoring, APM, log management, synthetic monitoring or other capabilities based on operational needs. Do not enable every product automatically.
- Deploy the Agent, supported cloud integrations or collector topology as appropriate. Scope credentials, review agent permissions and network egress, and isolate production from non-production access.
- Correlate request traces, logs and infrastructure metrics; verify propagation across asynchronous boundaries. Define collection, sampling, retention and index/filter policies before enabling high-volume sources.
- Build service dashboards and alerts from [service objectives](./service-objectives.md), not just infrastructure utilization. Test the actual notification and escalation path.
- Monitor ingestion, indexed data and usage against the project's budget; review unexpected growth and unused integrations.

## OpenTelemetry and avoiding duplication

Use [OpenTelemetry](https://opentelemetry.io/docs/) when vendor-neutral instrumentation, a collector or distributed-context propagation provides a concrete benefit. Confirm supported exporters, signal coverage and SDK compatibility with the selected backend. Keep a single owner for instrumentation and export of each signal; do not run overlapping automatic instrumentation without verifying behavior.

Overlapping monitoring platforms may coexist only for a documented reason with clear signal ownership, incident routing and budget controls. The complementary Sentry and Prometheus/Grafana setup should separate application error/trace reporting from infrastructure metrics rather than collect the same signals twice. For example, an existing Sentry application-error workflow may remain while Datadog owns infrastructure monitoring. Avoid duplicate error capture, trace instrumentation, billing and paging.

## Documentation

- [Sentry documentation](https://docs.sentry.io/)
- [Prometheus documentation](https://prometheus.io/docs/)
- [Grafana documentation](https://grafana.com/docs/grafana/latest/)
- [Datadog documentation](https://docs.datadoghq.com/)
- [OpenTelemetry documentation](https://opentelemetry.io/docs/)
