# Cloud security and networking

Apply the accepted [secrets and infrastructure controls](../security/secrets-and-infrastructure.md). Separate administrative, deployment, workload and database identities. Infrastructure provisioning is not authorization to access application data.

## Identity

| Identity | Responsibility |
| --- | --- |
| Human administrator | Controlled interactive administration, MFA and emergency access |
| CI build/publish | Build and push approved artifacts to scoped destinations |
| Terraform plan/apply | Reviewed infrastructure reads and changes; separate permissions where practical |
| Workload | Only runtime resources required by the application |
| Database migration/runtime | Separate schema-change and application data privileges |

Use short-lived federation such as GitHub OIDC where permitted. Scope audience, repository and subject; for environment-based subjects, enforce allowed refs and required approvals in the GitHub environment because the subject alone does not identify the branch. If federation is unavailable, document a controlled manual or approved alternative path; do not silently introduce permanent keys.

For ECS, separate the task execution role used by the platform (for example image pulls and configured secret injection) from the application task role. See [ECS IAM roles](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-iam-role-overview.html).

## Network and edge

Expose only intended public endpoints. Restrict administrative access through an approved private or identity-aware channel, such as Session Manager or a managed VPN. Do not publish database or Docker daemon ports to the Internet. Segment workloads and restrict east-west access and egress according to the threat model.

Validate TLS certificates and hostnames end to end, including edge-to-origin. Configure DNS, certificates and origin routing with one accountable owner. Cloudflare proxying does not automatically prevent direct origin access; restrict the origin using suitable verified controls. Keep private task/database networking and required outbound dependencies explicit; evaluate NAT and VPC endpoints together with their cost and reachability.

## Secrets and rotation

Use managed secret stores and scoped access. Avoid reading secret values into Terraform state when references suffice. Verify rotation with actual workload behavior; secret values injected at startup may require a controlled restart or refresh. Test database TLS verification and least-privilege grants.

The shared enterprise profile documents master-credential use and restart requirements after secret rotation. These are follow-up implementation items, not accepted production defaults. See [implementation backlog](../ecosystem/implementation-backlog.md).
