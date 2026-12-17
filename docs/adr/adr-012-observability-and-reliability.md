# ADR-012: Sentry-first observability; Datadog for complex systems

- **Status**: Proposed
- **Date**: 2026-12-17

## Context

Projects range from static sites and lean APIs to distributed or enterprise services. They need a consistent reliability approach without forcing a large monitoring stack on small applications. The previous observability page was planned and overstated the API template integrations.

## Decision

Use Sentry as the default application error and performance monitoring platform for personal, freelance, mobile and small-to-medium applications when applicable. Prefer Datadog for complex distributed systems or enterprise environments that need integrated application and infrastructure observability. Select capabilities according to workload, operational need, privacy and cost.

OpenTelemetry is optional vendor-neutral instrumentation. Avoid duplicate collection, instrumentation and alerting; document exceptions. Use the [observability and reliability baseline](../observability/README.md) for health, telemetry, service objectives, recovery and incident management.

No fixed sampling percentage, numerical SLO, retention period, subscription plan or on-call coverage is mandated. Verify integrations per project and keep current implementation gaps visible.

## Consequences

- Small projects can begin with focused application monitoring.
- Complex environments can use integrated service and infrastructure diagnosis.
- Consistent signal conventions support portability and cross-service correlation.
- Vendor costs, access, retention, configuration and operational ownership require project-specific review.
- Templates need follow-up work to offer the selected integrations; documentation does not establish live monitoring.

## Alternatives considered

1. Datadog for all projects: broader centralized capabilities but potentially excessive cost and complexity.
2. Sentry for all projects: simpler, but may not meet integrated enterprise infrastructure needs.
3. Sentry-first, Datadog for complex systems: selected tiered approach.
