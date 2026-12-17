---
sidebar_position: 4
---

# Java API template

[template-api-java](https://github.com/alonsovndev/template-api-java) illustrates a Spring Boot backend with feature-first Clean Architecture and framework-independent business code.

## Problem and approach

A reusable starter should make the desired dependency direction visible and testable, without requiring a complete business domain or binding it to persistence technology.

```mermaid
flowchart LR
  P[Presentation] --> A[Application]
  A --> D[Domain]
  I[Infrastructure] --> A
  I --> D
  C[Composition root] --> I
  C --> A
```

The template uses Maven, Spring Boot, explicit constructor injection and a composition root. Its repository adapters use Spring JDBC with explicit mapping; Flyway migrations execute separately from startup. ArchUnit checks layer dependencies and uses deliberately invalid test fixtures to verify that the rules detect violations.

## Evidence and trade-offs

The reviewed README documents Java 17, Maven, an 80% JaCoCo gate, PostgreSQL integration tests and a non-root container. The example business feature is test-only; the template includes no business authentication endpoints. Java 17 describes this snapshot, not a permanent handbook requirement.

JDBC makes SQL and mapping explicit, with more handwritten SQL than an ORM. JPA may be a reasonable alternative for another workload behind the same architecture boundaries. The documented cloud targets have not been validated on a real account.

## Lessons

Enforce architecture through tests rather than diagrams alone. Select persistence according to the workload. Keep the starter small and distinguish its quality gates from operational verification.

Related: [Java standards](../backend/java-standards.md), [Java persistence](../backend/java-persistence.md), [Java testing](../testing/java-testing.md).

## Source snapshot

- [README](https://github.com/alonsovndev/template-api-java/blob/f6e6dc4bab0ea334ce3733cbad129c3bec238c1d/README.md)
- [Architecture](https://github.com/alonsovndev/template-api-java/blob/f6e6dc4bab0ea334ce3733cbad129c3bec238c1d/docs/architecture.md)
- [JDBC decision](https://github.com/alonsovndev/template-api-java/blob/f6e6dc4bab0ea334ce3733cbad129c3bec238c1d/docs/adr/adr-003-jdbc-over-jpa.md)

Reviewed 2026-12-17. The template tests and native/cloud deployments were not rerun for this case study.
