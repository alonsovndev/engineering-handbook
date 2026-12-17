---
sidebar_position: 11
---

# Spring Boot structure

Use feature-first Clean Architecture with explicit composition. Create only layers a feature needs; business rules remain framework-independent.

```text
src/main/java/com/example/app/
  Application.java
  features/
    project/
      domain/
      application/
      infrastructure/
      presentation/
  composition/
  config/
  shared/
src/main/resources/
  application.yml
  application-local.yml
  db/migration/
src/test/java/
```

```mermaid
flowchart TD
  P[Presentation] --> A[Application]
  A --> D[Domain]
  I[Infrastructure] --> A
  I --> D
  C[Composition root] --> P
  C --> A
  C --> I
```

Controllers translate requests and results. Use cases orchestrate domain rules and depend on ports. Infrastructure implements ports. Domain and application do not import Spring, Jakarta persistence, Jackson, JDBC or infrastructure; enforce boundaries with ArchUnit.

Illustrative composition, with feature types imported from their packages:

```java
@Configuration
class ProjectConfiguration {
    @Bean
    CreateProject createProject(ProjectRepository repository) {
        return new CreateProject(repository);
    }
}
```

Select adapters in the composition root using typed validated configuration. Use configuration properties rather than scattered environment reads. Follow [secrets guidance](../security/secrets-and-infrastructure.md); fail closed on missing production credentials.

## APIs and security

Follow [REST API](./rest-api.md) for versioned endpoints, camelCase JSON, pagination and explicit authorization. Validate input at presentation, enforce invariants and resource authorization in use cases. Use Spring Security or established identity integrations when needed; avoid custom cryptography. See [authentication](../security/authentication-authorization.md).

Centralize exception mapping with Spring ProblemDetail for RFC 9457 responses consistent with proposed [ADR-009](../adr/adr-009-problem-details-for-error-responses.md). Do not expose internal errors. Maintain OpenAPI and limit interactive docs exposure by environment.

## Deployment and monitoring

Use non-root containers and pinned JDK versions; verify exact release artifacts. Provide /health for process liveness and /health/ready for bounded essential dependency checks. Avoid dependency-driven liveness restarts. Select [Sentry or Datadog](../observability/monitoring-platforms.md) based on complexity; instrument boundaries, not domain code. Follow [release controls](../ci-cd/release-pipeline.md).

The [Java template](https://github.com/alonsovndev/template-api-java) demonstrates this structure but has no business authentication endpoints or declared monitoring SDK. See [Java persistence](./java-persistence.md).
