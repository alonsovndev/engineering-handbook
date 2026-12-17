# ADR-011: Risk-based security baseline

- **Status**: Proposed
- **Date**: 2026-12-17

## Context

The handbook requires basic input validation, explicit authentication and secret protection but does not yet define a consistent security baseline. Existing projects span static sites, APIs, infrastructure, libraries and developer tooling. Their risk and deployment constraints differ.

## Decision

Adopt the [security baseline](../security/README.md) as a risk-based design and review standard for projects that adopt this handbook.

Use explicit server-side authorization and resource isolation, secure credential lifecycle, least-privilege runtime and migration identities, dependency and release integrity checks, and evidence-based security reviews. For new password-hashing implementations prefer Argon2id; support reviewed existing bcrypt implementations with an upgrade plan. No mandatory identity provider, scanner, fixed token lifetime or compliance certification is selected.

Apply relevant controls to new work and record existing implementation gaps. Review legacy projects by risk rather than assuming compliance. In particular, the offline-validated enterprise profile must not be declared production-ready with application access using RDS master credentials.

## Consequences

### Positive

- Consistent review criteria across stacks and deployment profiles.
- Clear separation of authentication, authorization and infrastructure privileges.
- Traceable gaps and security decisions instead of implied compliance.

### Negative

- Additional design, testing, maintenance and operational effort.
- Existing templates and deployments may need follow-up changes and validation.
- Each project must choose appropriate controls, tools and accountable owners.

## Alternatives considered

1. Keep the current minimal checklist: lower effort, but leaves important controls undefined.
2. Mandate one identity provider and scanning suite: more uniform, but unsuitable for all project types and constraints.
3. Risk-based baseline (selected proposal): defines expected outcomes while allowing implementation choices.
