---
sidebar_position: 1
---

# Security

**Status:** Baseline accepted in [ADR-011](../adr/adr-011-security-baseline.md). Implementation and verification are project-specific.

Security is an engineering responsibility from design through operation, not a final scan. Apply controls according to the application's exposure, data sensitivity and business impact. The existing minimum rules remain in force: no committed secrets, explicit authentication on non-public routes, validated input and security review of relevant changes.

| Page | Covers |
| --- | --- |
| [Authentication and authorization](./authentication-authorization.md) | Identity, sessions, OAuth/OIDC, passwords, roles, tenant and resource boundaries |
| [Application and API security](./application-api-security.md) | Input, output, browser controls, abuse prevention and API hardening |
| [Secrets, configuration and infrastructure](./secrets-and-infrastructure.md) | Environment isolation, secrets, database roles, encryption and cloud permissions |
| [Configuration management](./configuration-management.md) | Profiles, typed settings and configuration verification |
| [Software supply chain](./supply-chain.md) | Dependencies, CI trust, packages, containers and release integrity |
| [Security review and response](./security-review.md) | Threat modeling, evidence, review checklist and incident response |

## Apply by risk

| Project type | Baseline focus |
| --- | --- |
| Static site | Dependency and CI integrity, browser headers, no bundled secrets, safe external integrations |
| API or SaaS | All applicable baseline controls, tenant isolation, session security, abuse limits, recovery |
| Mobile app | API controls plus platform credential storage, local data protection and signed builds |
| CLI or AI tooling | Package provenance, minimal permissions, local secret handling and explicit approval for risky actions |

A control that does not apply should be marked not applicable with a reason. A missing applicable control is a gap, not evidence of compliance. Do not claim OWASP compliance, certification or a completed security audit from this checklist alone.

## External references

Use [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/) for verifiable requirements, the [OWASP Top 10](https://owasp.org/www-project-top-ten/) and [API Security Top 10](https://owasp.org/www-project-api-security/) for risk awareness, and the [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/) for implementation detail. Record the version and scope if a project adopts a formal verification target.

For native device storage, authentication, permissions and privacy, see [mobile security and privacy](../mobile-engineering/security-and-privacy.md).
