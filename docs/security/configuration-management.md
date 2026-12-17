# Configuration management

This guide elaborates the accepted [security baseline](./secrets-and-infrastructure.md). Separate configuration from code and credentials from non-sensitive configuration. Validate typed settings once at startup and pass required settings explicitly to components.

## Profiles and precedence

| Profile | Purpose |
| --- | --- |
| local | Developer workstation, disposable resources |
| dev | Shared development where applicable |
| test | Isolated, deterministic test resources |
| container | Local container development |
| prod | Production; explicit settings and scoped secrets |

These names are ecosystem conventions, not mandatory infrastructure environments. Staging may be added when required. A Git branch is not an environment.

Document the actual configuration precedence and test it. Prefer explicit profile selection in deployed environments, environment-provided overrides over local defaults, and local environment files only in approved non-production contexts. Reject unknown profiles and missing, blank or invalid required settings. Never fall back from missing production credentials to local values. Treat a secret manager binding as a controlled input; do not silently override it with an unsafe default.

## Stack-specific configuration

| Stack | Recommended approach |
| --- | --- |
| Python | Typed settings object, profile YAML or equivalent, validated environment inputs |
| Spring Boot | Configuration properties and profile-specific settings with validation |
| Vite / Astro / Next.js | Public build-time configuration separated from server-only runtime settings |
| Infrastructure | Validated Terraform inputs, environment-specific composition, scoped credentials |
| Mobile / CLI | Non-sensitive local preferences; secure credential storage suited to the platform |

Use the framework's established configuration mechanisms before introducing a shared dependency. Keep application-layer settings free of environment lookup and global mutable registries. Do not couple domain entities to configuration frameworks.

## Contract and verification

Document each variable's purpose, type, required environments, safe default (if any) and whether it is sensitive. Commit placeholders in .env.example, not actual .env files. Use explicit conversion for booleans, durations and lists; distinguish unset values from empty strings. Validate URLs, bounds and cross-field constraints. Do not dump entire settings objects to logs.

Test precedence, missing required settings, invalid types, unknown profiles, secret redaction and production fail-closed behavior. Use isolated configuration instances in tests. Verify that client bundles and generated static output contain no secrets.

Build-time public settings may change artifact identity; follow [release controls](../ci-cd/release-pipeline.md). For secret storage, rotation and runtime identity use [secrets guidance](./secrets-and-infrastructure.md).

## Reference library

[profileconf](https://github.com/alonsovndev/python-config-library) illustrates typed profile loading for Python. Its README documents complete profile files (no base-overlay merge), environment precedence and an unpublished PyPI status. Empty values require application-level validation; redacted representation does not guarantee that all logging paths are safe. Prefer explicit instances over optional process-wide access when isolation matters. This is an optional library, not an approved secret manager or a mandatory dependency.
