# Backend

Python with FastAPI is the default for new personal, freelance, SaaS, and open-source projects. Java with Spring Boot is the JVM alternative; see the proposed Java baseline.

| Page | Covers |
| --- | --- |
| [Python standards](./python-standards.md) | Version, tooling, typing, naming, environments |
| [FastAPI structure](./fastapi-structure.md) | Feature layout, layers, composition root, Docker |
| [Dependency injection](./dependency-injection.md) | Constructor injection, composition root, `Depends`, testing with fakes |
| [REST API](./rest-api.md) | Versioning, JSON, errors, pagination |
| [Error handling](./error-handling.md) | Errors by layer, status mapping, problem details, exception handlers |
| [Database and migrations](./database-and-migrations.md) | PostgreSQL, SQLAlchemy, Alembic |
| [Persistence patterns](./persistence-patterns.md) | Repository adapters, mappers, constraint errors, loading, pagination |
| [Logging](./logging.md) | Structured logs, correlation IDs, PII |
| [Java standards](./java-standards.md) | Maven, JDK, conventions |
| [Spring Boot structure](./spring-boot-structure.md) | Architecture, DI, APIs, deployment |
| [Java persistence](./java-persistence.md) | JDBC, JPA, transactions and Flyway |

Do not impose these on Flask or Django projects, small scripts, notebooks, or legacy code that follows another established architecture.
