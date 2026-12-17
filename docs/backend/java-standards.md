---
sidebar_position: 10
---

# Java standards

Java and Spring Boot are the preferred JVM backend stack. Python and FastAPI remain the default for personal APIs and AI/data-oriented projects when their ecosystem fits. Choose Java when JVM libraries, enterprise integrations, team skills or operational requirements justify it. Do not migrate established services without measurable benefit.

| Concern | Default |
| --- | --- |
| JDK | Supported LTS compatible with framework and target |
| Framework | Supported Spring Boot release |
| Build | Maven with Maven Wrapper |
| Lint and format | Checkstyle and Spotless |
| Tests | JUnit, AssertJ, Mockito when appropriate |
| Architecture checks | ArchUnit |
| Coverage | JaCoCo; existing 80% line gate |

The reference template targets Java 17; this is not a permanent version mandate. Align local, CI and container JDKs, enforce compiler release and record exact versions per project.

## Maven by default

Maven provides a conventional lifecycle and predictable CI. Commit Unix and Windows wrappers and configuration, pin the distribution and verify its checksum. Use Spring Boot parent or BOM dependency management; explicitly manage other dependencies and plugins. Avoid floating versions and production snapshots.

Gradle is an alternative for Android, existing Gradle projects or demonstrated build requirements. Record the rationale, use the Gradle Wrapper and equivalent quality gates.

```bash
./mvnw -B verify
./mvnw spring-boot:run
./mvnw -B package
```

On PowerShell use `./mvnw.cmd`. Keep the common make install, dev, lint, format, test and ci targets; document wrapper equivalents where Make is unavailable. Local and CI verification must cover the same gates.

## Coding conventions

- Lower-case packages, PascalCase types, camelCase members and UPPER_SNAKE_CASE constants; use descriptive domain names.
- Prefer immutable value objects and records for commands and DTOs; enforce domain invariants in constructors or factories.
- Use constructor injection and interfaces at meaningful boundaries, not for every class.
- Prefer precise types, generics and explicit absence handling. Use Optional for appropriate return values rather than universally.
- Use BigDecimal with explicit rounding for money and java.time types for timestamps; use Instant for event time.
- Preserve exception causes; avoid swallowing failures, unnecessary code generation and dependencies.

See [Spring Boot structure](./spring-boot-structure.md), [Java persistence](./java-persistence.md), [Java testing](../testing/java-testing.md) and proposed [ADR-013](../adr/adr-013-java-backend-baseline.md).
