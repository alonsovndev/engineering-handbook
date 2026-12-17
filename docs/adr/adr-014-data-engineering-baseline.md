# ADR-014: Contract-driven data engineering baseline

- **Status**: Accepted
- **Accepted on**: 2026-12-17
- **Date**: 2026-12-17

## Context

The handbook defines application engineering but lacks a consistent approach for data ingestion, analytical transformation, quality and warehouse migration. Workloads vary from periodic files to distributed CDC and streaming.

## Decision

Adopt the [data engineering baseline](../data-engineering/README.md): explicit contracts and ownership, batch-first when sufficient, recoverable ingestion, deterministic processing, data-quality publication gates, lineage and least privilege. Define consumer freshness and recovery objectives. Use AWS and Snowflake as illustrative reference technologies, not mandatory vendors. Choose orchestration, transformation and streaming tools per workload, and validate migration equivalence before cutover.

## Consequences

- Consistent requirements across data platforms and workload types.
- Additional contract, reconciliation and recovery evidence is needed.
- Project-specific choices and implementation readiness remain separate decisions.

## Alternatives considered

1. Vendor-specific default stack: simplifies setup but risks forcing unnecessary services and cost.
2. Streaming-first: lower latency potential but unnecessary complexity for periodic workloads.
3. Contract-driven and batch-first when sufficient: selected proposal, preserving flexibility.
