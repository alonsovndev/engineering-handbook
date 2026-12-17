---
sidebar_position: 3
---

# Event-driven architecture

Use asynchronous messages when delayed processing, buffering, fan-out or independent consumers provide a concrete benefit. A command requests an action; an event records a fact that has occurred. Keep domain events separate from public integration contracts.

## Select a broker

| Option | Suitable workloads | Considerations |
| --- | --- | --- |
| Amazon SQS | Managed AWS work queues, background processing | Standard queues can duplicate or reorder; FIFO orders within message groups |
| SNS / EventBridge | AWS fan-out or event routing | Verify target delivery, retry, filtering and replay behavior |
| Apache Kafka | Retained partitioned event streams, multiple consumer groups, replay and data integration | Partition-key ordering, retention, offset management and operational cost |
| Apache Pulsar | Retained messaging and varied subscription patterns | Select subscription, acknowledgment and ordering semantics deliberately |
| RabbitMQ | Queue-based routing and work distribution | Verify routing, durability, acknowledgment and recovery configuration |

No broker is mandatory. Prefer managed queues for ordinary background jobs when their guarantees suffice. Use a retained event stream when independent replay, sustained streaming or multiple consumer groups justify it. Evaluate throughput, retention, ordering scope, latency, quotas, security, cost and ownership.

Official references: [SQS standard queues](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues.html), [SQS queue types](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-queue-types.html), [Kafka design](https://kafka.apache.org/design/) and [Pulsar messaging](https://pulsar.apache.org/docs/5.0.x/concepts-messaging/). Verify the selected deployed version and configuration; broker guarantees do not automatically extend to external side effects.

## Event contracts

Use a versioned schema with stable identity, event type, occurrence time, producer, correlation/causation identifiers when useful and a minimal domain payload. Define ordering scope, partition key, retention, compatibility rules and ownership. Prefer documented JSON Schema, Avro or Protobuf when appropriate; evaluate a registry and AsyncAPI when multiple teams or consumers benefit.

Illustrative envelope:

```json
{
  "id": "example-event-001",
  "type": "order.created",
  "schemaVersion": 1,
  "source": "orders",
  "occurredAt": "2026-01-01T12:00:00Z",
  "correlationId": "example-request",
  "data": {
    "orderId": "example-order",
    "version": 1
  }
}
```

Use past-tense fact names for events. Do not place credentials or unnecessary personal data in messages. Validate payloads at the consumer boundary; authenticate producers and scope permissions per queue/topic. Treat additive schema changes as compatible only when consumers actually tolerate them. Maintain compatibility during rolling deployments and replay of retained older events.

## Routing and processing

Use separate subscriptions or consumer groups for independent reactions and competing consumers within a work-sharing group. Preserve ordering only where required by business invariants; avoid one global ordered partition unless justified. Design for hot keys and rebalancing.

Acknowledge only after required durable work completes. Set visibility/acknowledgment deadlines and heartbeat behavior for the selected broker. Bound retries, quarantine poison messages and document authorized redrive. See [delivery and consistency](./delivery-and-consistency.md).
