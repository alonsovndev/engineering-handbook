# Cost and production readiness

Optimize cost against business value, security and reliability, not the smallest advertised monthly price. The reference profile budgets are unverified targets, not current provider quotes.

## Cost model

Estimate fixed and usage-based costs with current region-specific provider pricing before committing. Include compute, database, storage and backups, networking/egress, public addresses, load balancers, NAT or endpoints, observability, CI, domains and operator time. Account for credits expiring, paid minimums, peak traffic and recovery capacity.

Track actual spending and usage by project/environment where supported. Set budgets, anomaly alerts and accountable owners; alerts are not necessarily spending caps. Right-size after measuring utilization, remove approved unused resources, apply retention controls and scale down non-production environments when safe. Do not disable required backups, encryption or availability controls solely to reduce cost.

See the [AWS cost optimization pillar](https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html).

## Readiness stages

| Stage | Required evidence |
| --- | --- |
| Designed | Requirements, ADR, threat model, cost estimate and recovery objectives |
| Offline validated | Format/validate, mocked plans, build and local tests |
| Cloud verified | Approved real-account apply, workload connectivity and scoped identity tests |
| Operationally verified | Release/rollback, monitoring, recovery rehearsal, cost observation and owner sign-off |

An offline-validated module is not deployment-ready. Test a disposable environment under explicit authorization; review resources and estimated charges before creation, then clean up through an approved teardown. Never destroy persistent data or shared infrastructure as an implicit cleanup action.

## Production checklist

- [ ] Account/environment isolation, state locking, credentials and least privilege verified.
- [ ] DNS, TLS, network paths, quotas, health probes and real workload behavior verified.
- [ ] Exact release artifact, compatible migrations and approved deployment ownership recorded.
- [ ] Backup, restoration, incident response, alert delivery and recovery objectives verified.
- [ ] Cost estimate, actual usage evidence, budget alerts and responsible owner recorded.
- [ ] Remaining gaps documented and explicitly accepted by the appropriate owner.

Use the [observability baseline](../observability/README.md), [security review](../security/security-review.md) and [release controls](../ci-cd/release-pipeline.md). Readiness is workload-specific; no public template is automatically certified for production.
