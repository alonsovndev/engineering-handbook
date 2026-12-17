---
sidebar_position: 12
---

# Java persistence

Use PostgreSQL for relational storage and keep persistence behind ports. Domain objects do not carry persistence annotations.

| Approach | Use when |
| --- | --- |
| Spring JDBC / JdbcClient | Default for explicit SQL and predictable mapping |
| JPA / Hibernate | Rich ORM relationships justify additional complexity |
| Spring Data JDBC | Aggregate mapping fits; framework coupling stays in adapters |

Use parameterized SQL and explicit mappings. Avoid generic repository abstractions. With JPA keep persistence entities separate, manage fetching and test for N+1 queries; never serialize ORM entities directly.

## Transactions

The use case defines the atomic operation; infrastructure executes the transaction using a transaction port or composition-layer decorator backed by Spring TransactionTemplate or equivalent. Ensure participating repositories share a transaction-bound connection; do not independently commit inside adapters. Test rollback and concurrency. Self-invoked methods do not automatically receive proxy-based transaction interception.

## Flyway

Use versioned SQL in src/main/resources/db/migration. Review changes with the application code, never edit applied migrations, and execute migrations once as an explicit deployment step. Separate migration and runtime identities; use direct/session-mode connections where required. Keep changes compatible with previous application versions when rollback is needed.

Follow [database conventions](./database-and-migrations.md), [least-privilege access](../security/secrets-and-infrastructure.md#database-and-data-access) and [release recovery](../ci-cd/release-pipeline.md#data-and-migration-safety). Python Alembic [ADR-003](../adr/adr-003-alembic-for-migrations.md) remains unchanged.

The reference template uses JDBC and Flyway; its docs identify TLS certificate verification and real deployment validation as pending. Verify trusted CA and hostname in production. Benchmark pool settings and avoid sharing mutable JDBC connections across concurrent requests without safe isolation.
