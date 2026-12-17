---
sidebar_position: 4
---

# Secrets, configuration and infrastructure

Separate non-sensitive settings from credentials and keep the runtime identity limited to its job. Infrastructure configuration is part of the application's security boundary.

## Configuration and secrets

- Use typed, environment-specific settings and validate required values at startup. Fail closed when production credentials or security-critical settings are missing.
- Commit configuration schemas, placeholders and example environment files only. Ignore real environment files, credentials, private keys and generated secret material. Never provide a default production password or signing key.
- Supply production secrets from an approved secret manager or platform-managed secret binding. Use short-lived workload identities where supported. Do not pass secrets through build arguments, client bundles, logs, crash reports or AI prompts.
- Scope credentials to the environment, service and purpose; rotate with a documented procedure, including dependent sessions and rollback implications. Protect encryption and signing keys separately from encrypted data.
- Treat Terraform state and saved plans as sensitive even when outputs are marked sensitive. Encrypt and restrict access to state, enable locking where supported, and avoid leaking plans into unrestricted CI artifacts.

[profileconf](https://github.com/alonsovndev/python-config-library) illustrates typed profile configuration; it is not a secret manager. Use strict required-variable resolution for secrets and review runtime overrides.

See [configuration management](./configuration-management.md) for profile conventions, precedence and validation tests.

## Database and data access

| Identity | Allowed responsibility |
| --- | --- |
| Bootstrap administrator | Initial provisioning and controlled emergency operations |
| Migration identity | Reviewed schema changes, scoped to the application database/schema |
| Runtime application | Required queries and writes only; no administrative or schema-owner privileges |
| Read-only reporting | Explicitly approved datasets and columns |

Use separate runtime and migration credentials in deployed environments. Grant only needed schema and object privileges; account for future objects and default privileges. Do not run the application with database master, superuser or migration-owner credentials. Restrict network access, validate encrypted connections and test the actual grants. See [database migrations](../backend/database-and-migrations.md).

## Cloud and containers

- Separate production and non-production identities, secrets, data and access boundaries. Use synthetic or appropriately anonymized test data.
- Keep databases private by default; expose only required endpoints. Use narrow inbound and outbound policies, deny unnecessary access, and restrict administrative interfaces.
- Prefer temporary AWS credentials using workload roles or scoped GitHub OIDC; restrict trust to the intended repository and environment. Follow the existing [CI/CD release controls](../ci-cd/release-pipeline.md).
- Run containers as non-root where practical, drop unnecessary capabilities, avoid privileged execution and host socket mounts, and use minimal maintained images. Apply resource limits.
- Encrypt sensitive stored data and backups using managed keys where appropriate; protect key access and test restoration. Collect and retain only data justified by the product and applicable obligations.

## Security telemetry

Follow [logging rules](../backend/logging.md). Record important authentication, authorization, administrative and credential-lifecycle events with timestamps, correlation IDs and safe identifiers. Restrict access, set retention according to risk, and protect audit evidence against unauthorized alteration. Avoid logging credentials, full personal records and sensitive payloads.

## Existing profile gap

The shared enterprise Terraform profile is documented as offline-validated only and currently describes RDS master credentials for application access. A distinct runtime role and migration identity are required by the accepted baseline before declaring it production-ready. This is a follow-up implementation and verification task in the infrastructure repository, not a change made by this handbook PR.

For cloud-specific identity, network and secret rotation controls, see [cloud security and networking](../cloud/cloud-security-networking.md).

## Service identity separation

Separate conversational intake, trusted authorization, isolated execution, external publication and deployment identities when responsibilities differ. A publisher must not execute untrusted generated code; deployment-read credentials must be distinct from write credentials. Prefer a service manager establishing an unprivileged identity directly over broad privilege grants or ad hoc identity-switching workarounds. Validate the actual execution context while retaining hardening. Transfer bounded validated artifacts, not credentials or arbitrary executable scripts.
