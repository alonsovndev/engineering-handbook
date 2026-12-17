---
sidebar_position: 5
---

# Quality and DataOps

A successful job is not proof that a dataset is correct. Validate pipeline execution and consumer-visible data separately.

## Quality gates

| Dimension | Example check |
| --- | --- |
| Completeness | Expected partitions, source-to-target counts and control totals |
| Uniqueness | No duplicates at declared grain |
| Validity | Allowed types, ranges, formats and values |
| Consistency | Referential integrity and agreed business invariants |
| Freshness | Consumer-visible data available within the defined window |
| Accuracy | Reconciliation against authoritative records and sampled business validation |

Choose thresholds per dataset and document known exceptions, late arrivals and reconciliation windows. Block publication for critical failed checks; route noncritical anomalies to accountable review. Store evidence without exposing sensitive rows. Compare counts together with key coverage, aggregates and targeted samples; counts alone cannot establish equivalence.

## Delivery and orchestration

Keep pipeline code, SQL, contracts and infrastructure version-controlled. Use CI for linting, unit tests, contract compatibility, transformation tests and integration against isolated resources. Apply the existing [coverage policy](../testing/coverage-gate.md) to applicable application code; do not substitute coverage for data-quality checks. Promote reviewed artifacts/configuration and retain the release identity.

Use a scheduler or DAG with explicit dependencies, bounded concurrency, retry ownership, timeouts and missed-run detection. Make backfills use the same tested logic with explicit windows and separate capacity controls. Prevent overlapping writes or prove that concurrent runs are safe.

## Operational signals

Track dataset freshness, ingestion lag, processed/rejected counts, duplicates, checkpoint progress, runtime, dependency failures, backlog and cost. Define SLIs from consumer requirements, not job success alone. Alert on stale or missing expected data and unresolved critical validation failures. Keep IDs out of metric labels and payloads out of telemetry.

Illustrative run record:

```yaml
pipeline: example-orders
batch_id: example-run
source_window: "[start, end)"
artifact: "<approved-version>"
records_read: 1000
records_written: 990
records_quarantined: 10
quality_status: failed
publish_status: blocked
```

Counts are illustrative; updates and deduplication can make input/output counts differ legitimately.

Use [service objectives](../observability/service-objectives.md), [monitoring selection](../observability/monitoring-platforms.md) and [incident management](../observability/incident-management.md). Test replay, backfill, checkpoint recovery and downstream correction; define RTO/RPO and raw-data retention needed for recovery.
