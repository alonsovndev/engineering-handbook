# Cloud and platform engineering

Use the smallest infrastructure that meets the workload's security, reliability, performance and budget requirements. Prefer managed capabilities when they reduce total operational burden. The accepted [ADR-018](../adr/adr-018-cloud-platform-baseline.md) extends the existing [deployment profiles](../architecture/deployment-profiles.md); it does not replace their architecture or publishing ownership.

| Guide | Covers |
| --- | --- |
| [Platform selection](./platform-selection.md) | AWS, Cloudflare, managed platforms and deployment trade-offs |
| [Infrastructure as code](./infrastructure-as-code.md) | Terraform modules, state, plans, approvals and drift |
| [Containers and orchestration](./containers-and-orchestration.md) | Docker, Compose, Lambda, ECS and Kubernetes |
| [Cloud security and networking](./cloud-security-networking.md) | IAM, network boundaries, DNS, TLS and credentials |
| [Self-hosting and development platforms](./self-hosting.md) | Local servers, CI runners, isolation and recovery |
| [Cost and production readiness](./cost-and-readiness.md) | FinOps, verification evidence and operational ownership |
| [Handbook deployment](./handbook-deployment.md) | Repository-specific Cloudflare publishing |

## Existing implementation evidence

The [terraform-modules](https://github.com/alonsovndev/terraform-modules) repository contains AWS and Cloudflare modules and static, lean and enterprise composition roots. Its documented validation remains offline only; real-account applies, runtime behavior, costs and recovery are not verified. The enterprise profile's initial use of RDS master credentials remains a production-readiness gap.

[Open Projects Hub infrastructure](https://github.com/alonsovndev/open-projects-hub-infra) documents a separate single-host AWS deployment with Cloudflare hosting/edge, EC2, Caddy and PostgreSQL on EBS. Its README records a live deployment as of 2026-10-27, not a current live verification or validation of the shared profiles. Its documented backup gap and manual deployment constraints must be evaluated before reuse for critical data.

The handbook uses Cloudflare Workers Builds as a repository-specific exception ([ADR-006](../adr/adr-006-cloudflare-handbook-hosting.md)). Do not change this ownership as part of general platform guidance.
