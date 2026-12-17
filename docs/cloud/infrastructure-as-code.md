# Infrastructure as code

Use Terraform for repeatable infrastructure in projects adopting the shared profiles. Keep reusable modules small, with typed inputs, documented outputs, validation and examples. A consuming root owns environment configuration, credentials, provider selection, state and release ownership.

```text
infra/
  modules/             # project-specific reusable components
  environments/
    dev/
    prod/
```

Pin module sources to reviewed immutable revisions or controlled releases. Constrain Terraform and provider versions and commit root dependency lockfiles. Do not commit state, credentials, saved plans or sensitive variable files. Reusable modules should not configure a consuming root's backend.

## State and access

Use an encrypted, access-controlled remote backend with locking and versioned recovery where supported. Separate state by environment and meaningful lifecycle/blast radius; a workspace alone is not an access boundary. Bootstrap state storage and access under a documented, separately controlled procedure. Restrict plan, apply and backend roles; never expose state or plan artifacts to untrusted PR jobs.

For an S3 backend, evaluate native state locking with use_lockfile on a compatible Terraform version, versioning, encryption and narrow bucket/object permissions. Follow [Terraform S3 backend documentation](https://developer.hashicorp.com/terraform/language/backend/s3). Verify recovery and locking rather than assuming configuration is enough.

## Delivery

1. Format, validate and test modules with mocked or disposable providers as appropriate; scan security-sensitive configuration.
2. Create an environment-specific plan using the approved revision and expected state. Review replacements, deletions, IAM changes, data impact and costs.
3. Protect the exact saved plan as a sensitive, short-lived artifact. Obtain explicit production approval and apply only the reviewed candidate using scoped credentials and state locking.
4. If state, configuration or the candidate changes, replan and review; do not bypass stale-plan or destructive-plan guards.
5. Verify deployed identity, endpoints, permissions, recovery prerequisites and expected behavior. Record evidence and reconcile drift.

Use normal planning rather than routine targeted applies; bootstrap/import/recovery exceptions need a documented scope and subsequent full-plan review. Treat resource replacement separately from deletion of persistent data. Never assume reversing a Terraform commit safely restores destroyed resources.

Follow [release controls](../ci-cd/release-pipeline.md). Exactly one deployment owner controls a resource: if Terraform owns the image digest or static assets, do not also update them through an independent deploy workflow.

## Shared modules

The [terraform-modules](https://github.com/alonsovndev/terraform-modules) roots do not supply a project backend or plan/apply role. Their plan-only tests are useful contract evidence, not proof of cloud permissions or deployment success. Verify consuming-root state, IAM and lifecycle controls in an authorized disposable account before production.
