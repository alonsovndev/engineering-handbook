---
sidebar_position: 3
---

# Ingestion and data contracts

An ingestion pipeline moves records from an owned source to a durable destination with a documented recovery boundary. Separate extraction from downstream business transformation where replay or source protection matters.

## Source patterns

| Source | Checkpoint and controls |
| --- | --- |
| JDBC / relational | Consistent snapshot, stable key or composite watermark, bounded query and source load |
| CDC | Source log position, initial snapshot boundary, operation type and delete semantics |
| Kafka / event broker | Topic, partition, offset, schema identifier and consumer progress |
| Flat files / object storage | Object version or immutable identity, checksum, manifest and file validation |
| REST / SaaS API | Cursor, page token or incremental window; rate limits, pagination and retries |

Timestamp-based extraction can miss concurrent updates or deletes; use overlap plus deterministic deduplication or CDC where correctness requires it. Verify snapshot/CDC handoff with the selected connector. Do not advance a durable checkpoint before its corresponding destination writes are committed or otherwise recoverable.

## Contracts

Define dataset owner, schema and types, nullability, keys, grain, operation semantics, time zone, event time versus ingestion time, freshness, permitted schema changes, retention, and consumer expectations. Version contracts and review breaking changes with consumers. Additive changes are not automatically safe; test readers and default/null behavior.

Illustrative contract (not a runtime schema):

```yaml
dataset: orders
contract_version: 1
grain: one record per order
key: [order_id]
event_time: updated_at
freshness_target: 60m
delete_semantics: explicit_tombstone
owner: example-data-team
```

## Reliability

- Record source coordinates, batch ID, input identity and schema version; avoid copying sensitive payloads into logs.
- Assume retries and duplicate delivery are possible. Use stable business/event keys, source sequence and deterministic merge logic; define ordering scope and conflict resolution.
- Use bounded retries, backoff, timeouts and concurrency. Persist failed records in a restricted quarantine with reason and replay procedure; do not silently drop them.
- Handle late arrivals, updates and deletes explicitly. Test interrupted writes, checkpoint restoration, replay, duplicate delivery and schema drift.
- Use restricted, immutable or versioned landing storage where appropriate, with lifecycle/deletion controls. Do not retain raw personal data indefinitely.

Prefer idempotent destination writes and a durable recovery protocol rather than relying on an exactly-once claim from one component.
