---
sidebar_position: 6
---

# Incident management

An incident is a disruption or material degradation requiring coordinated response. Establish an owner and response path before a service becomes business-critical.

## Response

```mermaid
flowchart TD
  A[Detect and assess] --> B[Assign ownership and severity]
  B --> C[Contain and mitigate]
  C --> D[Verify recovery]
  D --> E[Review and follow up]
```

1. Confirm the symptom and impact using the selected platform, user reports and independent checks. Record the start time and affected scope.
2. Assign a coordinator and technical responder appropriate to team size. Stop risky changes and establish a communication channel.
3. Mitigate safely: disable an affected feature, reduce load, roll back a compatible artifact or fix forward as appropriate. Use the [release controls](../ci-cd/release-pipeline.md) and approved access procedures.
4. Verify critical user journeys, telemetry, data integrity and deployed identity. Continue observation for a suitable interval before declaring recovery.
5. Communicate status and residual impact to the responsible stakeholders; record decisions, evidence and timeline.

For suspected credential exposure or unauthorized access, follow [security incident response](../security/security-review.md#incident-response) and applicable reporting requirements. Restrict sensitive evidence.

## Runbook essentials

| Section | Content |
| --- | --- |
| Ownership | Service owner, escalation and contact route |
| Detection | Relevant SLOs, alerts, dashboards and safe diagnostic checks |
| Mitigation | Approved actions, prerequisites, risks and rollback path |
| Recovery | Critical journey verification, data integrity and recovery objectives |
| Communication | Status channel, affected audience, escalation triggers |

Keep runbooks near the project and link them from alerts. Rehearse important procedures in non-production. Do not include actual credentials in runbooks.

## Post-incident review

Use a blameless review focusing on contributing conditions and system improvements. Record impact, timeline, detection and recovery gaps, what worked, and corrective actions with owners and due dates. Add regression checks where feasible. Review action completion and whether objectives were met.

## Operational readiness checklist

- [ ] Monitoring platform and signal ownership documented.
- [ ] Environment, service and release identity verified.
- [ ] Telemetry redaction and access controls reviewed.
- [ ] Health checks and critical journeys tested.
- [ ] Alert routing and responder availability verified.
- [ ] Recovery objectives and backup/restore evidence documented where applicable.
- [ ] Runbooks, safe rollback path and escalation contacts available.

Mark non-applicable items with reasons and unverified controls as gaps. This checklist does not establish continuous support or production readiness on its own.

## Preserve evidence and reproduce safely

Preserve sanitized failure evidence before cleanup or retries. Compare actual runtime revision and state with the expected build, and use narrow reproduction probes in the real service context. Restore availability safely before changing unrelated infrastructure. Separate observations, hypotheses and unresolved causes. Do not declare rollback complete merely because an older artifact is active; verify all affected components and admission.
