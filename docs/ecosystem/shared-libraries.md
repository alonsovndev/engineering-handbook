---
sidebar_position: 4
---

# Shared libraries

A shared library is a reusable, versioned capability with a small public contract. Extract one when multiple real consumers need the same behavior and the cost of coordinating its releases is justified. Prefer local code over premature abstractions.

## Design and adoption

- Keep the public API narrow and typed. Document supported versions, errors, extension points and examples.
- Separate core logic from framework integrations; expose optional dependencies where appropriate.
- Accept dependencies and configuration explicitly. Avoid hidden I/O, import-time side effects and process-wide state by default.
- Let applications own business rules, resource authorization, persistence decisions and operational configuration.
- Evaluate license, provenance, maintainability and security under the [supply-chain guidance](../security/supply-chain.md). Do not require a custom library merely because it exists in the ecosystem.

## Release and maintenance

Use semantic versioning for public compatibility, a changelog, reviewed release artifacts and reproducible build/test steps. Test supported runtime versions, public contracts and relevant adapters. Apply the existing [coverage gate](../testing/coverage-gate.md) to library code; validate installation from the actual package artifact before claiming publication readiness.

Pin or constrain dependencies according to the consuming application's policy. Publish through scoped credentials or trusted publishing where supported; verify artifact provenance. Define deprecation and upgrade guidance before removing a public contract. Prefer explicit migration notes and consumer regression tests to coordinated breaking changes.

## Reference projects

| Library | Role | Adoption considerations |
| --- | --- | --- |
| [profileconf](https://github.com/alonsovndev/python-config-library) | Typed Python configuration | Optional; verify packaging status, required values and profile isolation |
| [pyauthkit](https://github.com/alonsovndev/python-auth-library) | Authentication building blocks | Optional; application owns identity persistence, policy and resource authorization |

Use [configuration management](../security/configuration-management.md) for settings and the [authentication guidance](../security/authentication-authorization.md) for identity. Review token lifecycle, durable security stores, concurrency and password-hashing choices before adopting an authentication library. A library does not establish application security or certification.

## Verification before adoption

Record the actual library version and source, test representative consumer integration, review security and compatibility requirements, and define a rollback or upgrade path. Where the reference library is not yet published, do not imply registry installation is available; use the documented source/artifact workflow and verify it.
