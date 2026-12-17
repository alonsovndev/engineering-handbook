---
sidebar_position: 2
---

# Platform architecture

Separate ingestion, durable storage, transformation and consumption. Scale each layer independently only when necessary. Operational databases remain systems of record; analytical workloads should not overload them.

```mermaid
flowchart LR
  A[Databases and APIs] --> B[Batch or CDC ingestion]
  C[Files and event streams] --> B
  B --> R[Raw landing]
  R --> V[Validated and conformed data]
  V --> M[Curated analytical models]
  M --> U[BI and downstream consumers]
  Q[Orchestration and quality] -.-> B
  Q -.-> V
  G[Governance and lineage] -.-> M
```

These are logical layers, not mandatory copies, physical schemas or products. Raw data is replayable within an approved retention period; validated data conforms to contracts; curated data serves explicit business use cases. Prevent accidental access to unvalidated datasets.

## Choose by workload

| Workload | Starting point |
| --- | --- |
| Small periodic exports | Python or SQL batch job with durable checkpoint |
| Analytical warehouse | Managed warehouse and version-controlled SQL transformations |
| Large-scale file processing | Object storage and distributed compute when justified |
| Low-latency events | Durable event broker or managed streaming service |
| Lakehouse | Open table formats and catalog when interoperability or lake-native analytics justify them |

Use batch for hourly/daily freshness if sufficient. Micro-batch trades some latency for simpler processing; streaming adds continuous state, offsets, replay and operational complexity. Measure throughput, source impact and cost.

## AWS and Snowflake reference

A possible cloud architecture uses S3 for retained landing data, an ingestion connector or job, and Snowflake for analytical storage and transformation. This is an illustrative design, not a claim that a specific integration is deployed.

| Need | Options to evaluate |
| --- | --- |
| Database replication | JDBC extracts or AWS DMS for supported CDC sources |
| File ingestion | S3 and scheduled Snowflake COPY or Snowpipe for continuous file arrival |
| Event ingestion | Kafka with compatible connectors or Snowpipe Streaming |
| Transformation | Versioned SQL/dbt, Snowflake dynamic tables, streams/tasks, or Spark/Glue for justified distributed work |
| Orchestration | Simple scheduler, Step Functions or Airflow when dependency/backfill complexity warrants |
| Metadata | Warehouse catalog and/or AWS Glue Data Catalog for lake datasets |

Do not enable all services by default. Direct streaming into the warehouse can bypass a separate file landing layer when retention/replay requirements are met elsewhere. Define a single owner for each pipeline's scheduling and retry state.

Official references: [Snowflake loading](https://docs.snowflake.com/en/user-guide/data-load-overview), [AWS DMS S3 targets](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html), [AWS Glue Data Catalog](https://docs.aws.amazon.com/glue/latest/dg/catalog-and-crawler.html). Verify connector availability, workload limits and pricing before selection.
