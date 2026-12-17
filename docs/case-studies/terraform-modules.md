---
sidebar_position: 5
---

# Terraform modules

[terraform-modules](https://github.com/alonsovndev/terraform-modules) supplies reusable AWS and Cloudflare modules and example static, lean and enterprise composition roots.

## Problem and approach

Different workloads need different operational commitments. Reusing small infrastructure modules and composing them per project avoids prescribing one topology or duplicating every resource definition.

| Profile | Reference architecture |
| --- | --- |
| Static | Cloudflare Workers static assets |
| Lean | Cloudflare web, Lambda container API, Supabase PostgreSQL |
| Enterprise | S3/CloudFront web, ECS Fargate API, RDS PostgreSQL |

The consuming project owns provider configuration, protected state, deployment credentials and the decision to apply. API container images are built separately and identified by digest; Terraform controls the referenced release where it owns the resource.

## Evidence and trade-offs

The reviewed profile documentation records offline validation, mocked provider plans and local reference-application builds. No shared profile is documented as applied to a real account. The enterprise profile uses master database credentials initially, and the project-specific state backend and plan/apply roles require implementation. Cost targets are unverified.

Reuse reduces configuration duplication by design but creates a dependency on module compatibility and lifecycle changes. Mocked plans cannot establish cloud permissions, network connectivity, availability, recovery or actual cost.

## Lessons

Separate reusable modules from environment ownership. Review immutable artifacts and infrastructure plans together, and require real-account and operational evidence before declaring a profile ready.

Related: [deployment profiles](../architecture/deployment-profiles.md), [infrastructure as code](../cloud/infrastructure-as-code.md), [cost and readiness](../cloud/cost-and-readiness.md).

## Source snapshot

- [Profile index](https://github.com/alonsovndev/terraform-modules/blob/ef6cb30445f6c67d9d64b9be3ac7a0fb40c322d9/profiles/README.md)
- [Enterprise profile](https://github.com/alonsovndev/terraform-modules/blob/ef6cb30445f6c67d9d64b9be3ac7a0fb40c322d9/profiles/enterprise/README.md)

Reviewed 2026-12-17. No Terraform apply, cost measurement or restore test was performed for this case study.
