---
sidebar_position: 4
---

# Transformation and modeling

Use ELT when the analytical engine can efficiently execute transformations and raw retention is allowed. Use ETL when data must be filtered, redacted, normalized or reduced before reaching the destination. Choose based on privacy, cost and workload rather than ideology.

## Modeling

- Define each model's grain before keys and joins. Avoid fan-out and ambiguous aggregations.
- Separate source-aligned models from conformed business models and consumer-facing marts.
- For dimensional models, distinguish facts (events or measurements) from dimensions (descriptive attributes). Choose natural and surrogate keys deliberately.
- Use type 1 dimension updates for current-state attributes and type 2 history when point-in-time analysis requires it. Define effective dates and non-overlapping versions.
- Distinguish null from zero or unknown. Document units, precision, currency, timezone, and business definitions. Centralize important metric definitions.

## Incremental transformations

Make processing deterministic for a declared input window or source position. Deduplicate using stable keys and ordering; propagate deletes. For late records, use an explicit lookback or correction policy. Test full-refresh equivalence on representative data and avoid destructive rebuilds against live consumer tables without a controlled publish step.

Version SQL and transformation dependencies. Use a staging or isolated target for validation and promote only verified outputs; choose atomic swap, transaction or versioned view mechanisms supported by the engine.

## Snowflake and alternatives

Use versioned SQL and evaluate dbt when model dependencies, tests and documentation justify it. Consider dynamic tables for supported declarative transformations with freshness targets, or streams and tasks for explicitly controlled change processing and procedural workloads. Verify refresh semantics, supported SQL, change retention and cost. Use external distributed computation when data or processing requirements justify it.

See the [Snowflake pipeline guide](https://docs.snowflake.com/en/user-guide/data-pipelines-intro) and [dynamic table decision guide](https://docs.snowflake.com/en/user-guide/dynamic-tables/decision-guide).

The [ingestion contract](./ingestion-and-contracts.md) and [quality checks](./quality-and-dataops.md) apply regardless of transformation tool.
