# ADR-018: Evidence-driven cloud and platform engineering

- **Status**: Accepted
- **Accepted on**: 2026-12-17
- **Date**: 2026-12-17

## Context

The existing static, lean and enterprise reference profiles have offline validation, not real-account deployment evidence. Workloads may also use managed application platforms or self-hosted development infrastructure.

## Decision

Adopt the [cloud and platform baseline](../cloud/README.md). Preserve AWS, Cloudflare and Terraform reference profiles and existing release ownership. Choose the simplest runtime that meets requirements; prefer ECS over Kubernetes for ordinary AWS container workloads, and evaluate alternatives by measured needs. Require controlled infrastructure changes, protected state, scoped identity, validated networking, recovery and cost evidence before declaring production readiness. Self-hosted platforms require explicit isolation and operational ownership.

No new deployment profile, mandatory hosting provider, Kubernetes cluster or paid subscription is selected. ADR-005, ADR-006 and ADR-010 remain unchanged.

## Consequences

- Clearer distinction between documented, offline-validated and operationally verified infrastructure.
- Real-account validation, recovery exercises and cost observation require separate approval and effort.
- Existing modules and application repositories must be aligned separately.

## Alternatives considered

1. Kubernetes or a single managed platform for all workloads: unnecessary operational or vendor coupling.
2. Select by advertised price only: ignores reliability, recovery and ownership.
3. Evidence-driven workload-specific selection: proposed baseline.
