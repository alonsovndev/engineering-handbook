---
sidebar_position: 7
---

# Warehouse migration

Migrate analytical workloads incrementally, using measurable equivalence and recoverability rather than a single platform-wide cutover. The following is a generic approach, not a description of any employer or private project.

For example, a legacy Hadoop/HDFS warehouse with Sqoop batch extracts and Rundeck schedules may be migrated to object storage, managed ingestion/orchestration and a cloud warehouse such as Snowflake. Map capabilities and dependencies, not products one-to-one.

## Migration sequence

```mermaid
flowchart TD
  A[Inventory and baseline] --> B[Target contracts and architecture]
  B --> C[Historical backfill and incremental sync]
  C --> D[Parallel validation]
  D --> E{Acceptance criteria met?}
  E -->|No| C
  E -->|Yes| F[Controlled consumer cutover]
  F --> G[Observe and reconcile]
  G --> H[Retire legacy after approval]
```

1. Inventory sources, schemas, jobs, consumers, dependencies, data sensitivity, costs, retention and current SLOs. Identify undocumented jobs and manual operations.
2. Define target contracts and model semantics. Resolve dialect, timezone, numeric precision, null, partitioning and delete behavior. Prioritize migration waves by dependency and impact.
3. Backfill a consistent historical scope and synchronize new changes using a recorded handoff boundary. Throttle source reads and preserve replay capability.
4. Run old/new pipelines in parallel where feasible. Compare results on aligned snapshots/windows: counts, keys, aggregates, business metrics and targeted row samples. Validate performance, freshness, failure handling and access.
5. Obtain owner/consumer approval against agreed criteria. Switch readers in controlled waves and record routing, source positions and versions. Avoid uncoordinated dual writes.
6. Observe for a defined window and reconcile late arrivals. If rollback is necessary, restore the compatible read path and reconcile changes since cutover; do not blindly restore an old snapshot.
7. Decommission only when consumers, audit/retention obligations, replay requirements and rollback windows are satisfied. Revoke old credentials and retire schedules/resources under a reviewed plan.

## Evidence per migration wave

Record source and target identifiers, comparison window, schema and artifact versions, quality results, freshness/performance, known mismatches, cost observations, owner sign-off and rollback conditions. Use synthetic examples in public documentation and keep source data private.

Follow [release and recovery controls](../ci-cd/release-pipeline.md) and [data quality](./quality-and-dataops.md). Verify the selected architecture and actual migration evidence before claiming success.
