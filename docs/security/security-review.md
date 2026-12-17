---
sidebar_position: 6
---

# Security review and response

Perform security review early enough to change the design, and again when changes alter a trust boundary. Use the existing [definition of done](../ai-development/definition-of-done.md) and [release controls](../ci-cd/release-pipeline.md).

## Threat modeling

For a new service or significant change, identify assets, actors, entry points, data flows, trust boundaries and privileged actions. Consider spoofing, tampering, repudiation, information disclosure, denial of service and elevation of privilege (STRIDE). Record credible threats, mitigations, remaining risk and verification tasks.

```mermaid
flowchart LR
  A[Assets and actors] --> B[Data flows and trust boundaries]
  B --> C[Threats and abuse cases]
  C --> D[Controls and tests]
  D --> E[Review residual risk]
```

## Review triggers

Review changes to authentication, sessions, authorization, tenant boundaries, input handling, sensitive data, secrets, infrastructure permissions, external integrations, dependencies and agent/tool permissions. Changes to publicly exposed endpoints or privileged release workflows also warrant review.

## Pull request checklist

Mark each relevant item passed, failed, not applicable (with reason), or not run. Attach safe evidence and avoid including credentials or real sensitive data.

- [ ] Public routes are intentional; protected routes authenticate and enforce resource-level permissions.
- [ ] Cross-tenant access, privilege escalation and token misuse are covered by negative tests where relevant.
- [ ] Input, output, file and outbound-network boundaries are validated.
- [ ] Secrets and sensitive data are absent from source, client bundles, logs and artifacts.
- [ ] Runtime identities, database roles and infrastructure permissions are appropriately scoped.
- [ ] Dependencies and build artifacts have been reviewed and applicable scans have run.
- [ ] Abuse limits, relevant browser protections and security audit events are verified.
- [ ] Release compatibility, recovery and any residual risks are documented.

Use [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/) to map relevant requirements for higher-assurance projects. A green scanner does not establish that authorization or business logic is safe.

Block unresolved findings that allow material unauthorized access, credential exposure or comparable unacceptable risk. Record a time-limited exception for lower or mitigated risks only with explicit accountable approval. Never label an unexecuted check as passed.

## Incident response

1. Identify and assess: establish affected assets, identities, data and time window; preserve relevant evidence with restricted access.
2. Contain: revoke or rotate affected credentials, isolate compromised components and stop unsafe releases as appropriate.
3. Eradicate and recover: correct the root cause, validate clean artifacts, restore safely and monitor for recurrence.
4. Communicate: involve the responsible project owner and applicable security/privacy contacts; follow legal and contractual notification requirements when applicable.
5. Learn: document impact, decisions, corrective actions and verification. Update controls and regression tests.

Provide a private vulnerability reporting route in each applicable public repository (for example GitHub private vulnerability reporting or a documented security contact). Do not publish exploit details or sensitive incident evidence in public issues before coordinated remediation.

For deployment recovery, follow [release and recovery controls](../ci-cd/release-pipeline.md). The project must define its own contacts, escalation path and recovery targets rather than assuming this handbook supplies an operational response team.
