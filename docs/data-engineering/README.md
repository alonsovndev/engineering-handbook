---
sidebar_position: 1
---

# Data engineering

Reliable data platforms deliver trustworthy, timely, governed data to consumers. Apply the same engineering discipline to pipelines as to application services: explicit contracts, tests, versioned releases, observable behavior and recoverable failures.

This is an accepted baseline ([ADR-014](../adr/adr-014-data-engineering-baseline.md)), not a deployed architecture or a mandatory cloud stack.

| Guide | Covers |
| --- | --- |
| [Platform architecture](./platform-architecture.md) | Data warehouse, lake, batch/streaming, AWS and Snowflake |
| [Ingestion and data contracts](./ingestion-and-contracts.md) | JDBC, CDC, Kafka, files, APIs, checkpoints and replay |
| [Transformation and modeling](./transformation-and-modeling.md) | ETL/ELT, incremental SQL, facts and dimensions |
| [Quality and DataOps](./quality-and-dataops.md) | Tests, orchestration, pipeline SLOs, reconciliation and recovery |
| [Governance and security](./governance-and-security.md) | Catalog, lineage, classification, access and cost |
| [Warehouse migration](./warehouse-migration.md) | Inventory, coexistence, validation, cutover and rollback |

## Design principles

- Define consumer requirements, grain, source ownership, freshness and acceptable data loss before selecting technology.
- Prefer the simplest pipeline that meets the freshness and scale requirements. Use streaming only when its benefits justify its operating cost.
- Preserve source identity, processing boundaries and reproducibility; do not claim exactly-once processing without end-to-end evidence.
- Treat schema evolution, late data, duplicates, deletions and partial failures as normal scenarios.
- Publish only validated data; preserve recoverability and least privilege throughout the lifecycle.

Start with the [platform architecture](./platform-architecture.md). General [security](../security/README.md), [observability](../observability/README.md) and [release controls](../ci-cd/release-pipeline.md) also apply.
