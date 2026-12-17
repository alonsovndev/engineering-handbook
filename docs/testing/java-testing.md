# Java testing

Follow [testing strategy](./strategy.md) and the existing [80% line coverage gate](./coverage-gate.md).

| Test | Tools and scope |
| --- | --- |
| Unit | JUnit, AssertJ; fakes or Mockito at boundaries |
| HTTP / integration | MockMvc, focused slices or SpringBootTest for real wiring |
| Persistence | Disposable PostgreSQL, real migrations, repository contracts |
| Architecture | ArchUnit dependency rules |
| Coverage | JaCoCo check at Maven verify |

Do not start Spring for pure business tests. Run the same repository contract against supported adapters. Test transactional rollback, unauthorized access, error responses and dependency outages. Guard destructive fixtures against non-test databases.

```bash
./mvnw -B verify
./mvnw test -Dtest=ArchitectureRulesTest
make test-postgres
make ci
```

The last two commands are from the reference template; its PostgreSQL suite requires Docker. Ensure applicable database checks run in CI and document coverage aggregation across suites. Do not lower thresholds to pass. See the [template testing guide](https://github.com/alonsovndev/template-api-java/blob/main/docs/testing.md).
