# ADR-013: Java and Spring Boot backend baseline

- **Status**: Accepted
- **Date**: 2026-12-17

## Context

The Java template uses Maven, Spring Boot, JDBC, Flyway and ArchUnit; handbook guidance was incomplete.

## Decision

Adopt [Java standards](../backend/java-standards.md): Maven Wrapper by default, Gradle by justified exception, supported JDK LTS, Spring Boot, feature-first Clean Architecture and constructor injection. Prefer explicit JDBC mapping; permit JPA behind ports when justified. Use Flyway with explicit migration execution, JaCoCo for the existing 80% gate and ArchUnit for dependency rules. No permanent JDK version or mandatory migration of existing projects.

## Consequences

Consistent architecture and CI across backends; explicit mapping and composition require some extra wiring. Reference implementations must be aligned separately and verified before claiming readiness.

## Alternatives considered

Gradle by default adds a second default toolchain; JPA by default introduces ORM complexity without a demonstrated baseline need; per-project decisions alone reduce consistency.
