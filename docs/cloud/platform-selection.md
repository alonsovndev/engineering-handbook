# Platform selection

Start with workload requirements, not a provider preference. Document expected traffic, runtime limits, storage and networking, data residency, availability, recovery objectives, deployment ownership and operator capacity. Retain AWS and Cloudflare as the existing reference platforms.

| Workload | Starting point | Consider before adoption |
| --- | --- | --- |
| Static site | Cloudflare Workers static assets or existing static host | DNS, preview isolation, caching, build ownership |
| Intermittent HTTP API | Lambda container and API Gateway (lean reference) | Cold starts, timeouts, concurrency, database connections |
| Continuous API or workers | ECS Fargate (enterprise reference) | Task size, scaling, load balancing, network and recurring costs |
| Low-risk single-host app | VM or managed container platform | Patching, downtime, backups and operator time |
| Managed application/backend platform | Evaluate services such as Amplify, Vercel, Render, Railway or Supabase where appropriate | Runtime compatibility, data access, egress, quotas, exit path |
| Complex orchestration | Kubernetes only when requirements justify it | Cluster operations, workload identity, networking, upgrades |

These are options, not a ranked provider list or mandatory architecture. The [deployment profiles](../architecture/deployment-profiles.md) remain the reference compositions; record deviations in project ADRs. Do not force all projects into a shared root or assume a static hosting service supports arbitrary server runtimes.

## AWS and Cloudflare boundaries

```mermaid
flowchart LR
  U[Browser or mobile client] --> E[DNS and edge]
  E --> W[Static web assets]
  E --> A[API gateway or load balancer]
  A --> C[Application compute]
  C --> D[(Private database)]
  C --> O[Object storage or queue]
```

This diagram shows possible logical boundaries, not one mandatory topology. Cloudflare can provide DNS, TLS edge, static hosting or appropriate edge compute. AWS can provide workload execution, identity, networking, managed databases and storage. Protect the origin independently; edge routing is not application authorization.

Choose a database and storage lifecycle separately from compute. Prefer managed PostgreSQL for important shared relational data when feasible; use object storage for files with explicit access and retention. Serverless compute does not eliminate connection limits or data management.

Keep an exit strategy proportionate to risk: portable application artifacts, versioned schema and migrations, exportable data, documented DNS/identity dependencies and tested restoration. Avoid speculative multi-cloud infrastructure.
