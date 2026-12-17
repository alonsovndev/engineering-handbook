---
sidebar_position: 6
---

# Governance and security

Every shared dataset needs an accountable owner and a documented purpose. Apply the [security baseline](../security/README.md) to storage, compute, credentials and data access.

## Governance

- Catalog datasets with owner, schema/contract, grain, purpose, classification, freshness, retention and permitted consumers.
- Capture source-to-target lineage, transformation version and publishing runs. Distinguish automatically collected lineage from manually documented dependencies.
- Classify sensitive data before ingestion. Minimize collection, separate environments and use synthetic or approved anonymized data in tests.
- Apply role-based least privilege, workload identity, scoped service roles and controlled privileged operations. Review access periodically; use row/column restrictions or masking where required.
- Encrypt transport, storage and backups; manage keys and secrets separately. Limit raw, quarantine, export and telemetry access.
- Define retention, deletion, legal hold and downstream propagation according to applicable obligations. Include backups and replay sources in the design; do not promise immediate physical deletion where platform constraints require a documented process.

## Cost and ownership

Track consumption by pipeline, warehouse, service and dataset where supported. Choose sensible compute sizing, suspend idle resources where appropriate, bound backfills and monitor ingestion, storage, query, egress and monitoring costs. Set budgets and usage alerts; an alert is not necessarily a hard spending cap.

Establish data owners for semantics and access, engineering owners for pipeline behavior, and an escalation contact for freshness/quality incidents. Tooling can include a managed catalog such as AWS Glue Data Catalog or warehouse-native metadata; select and verify platform capabilities per project.

## Release checklist

- [ ] Contract, owner and consumer impact documented.
- [ ] Classification, access and retention reviewed.
- [ ] Lineage and deployment version traceable.
- [ ] Quality, replay and recovery tested.
- [ ] Operational ownership, cost and alerts verified.

Record gaps and accepted risk explicitly. This is not a regulatory compliance certification.
