---
sidebar_position: 3
---

# Open Projects Hub

[Open Projects Hub](https://github.com/alonsovndev/open-projects-hub-docs) is an open-source product for refining requirements, organizing backlogs and supporting client review.

## Problem and approach

The project separates the web interface, backend application, infrastructure and documentation into independent repositories. Its AI-assisted refinement capability belongs to the product, not the coding assistant workflow. The infrastructure takes a cost-conscious single-host approach rather than claiming that the shared enterprise profile is necessary for every workload.

```mermaid
flowchart LR
  U[Browser] --> W[Cloudflare static web]
  U --> E[Cloudflare API edge]
  E --> C[Caddy on EC2]
  C --> A[FastAPI container]
  A --> D[(PostgreSQL on EBS)]
```

The diagram represents the documented topology, not current service availability.

## Evidence and trade-offs

The infrastructure README records a live deployment as of 2026-10-27, with Cloudflare-hosted web assets, a single EC2 host and PostgreSQL on persistent EBS storage. It describes restricted host ingress, SSM administration and a manually initiated API deployment because the account does not permit the intended GitHub OIDC flow.

This design reduces the number of infrastructure components but concentrates failure in one host. Persistent storage is not a backup strategy. The handbook's [implementation backlog](../ecosystem/implementation-backlog.md) records the documented backup gap and the need to verify monitoring and recovery. Reassess these before using the topology for important data. No current availability, cost, recovery or security claim is made here.

## Lessons

Design for the actual workload and account restrictions; record exceptions instead of quietly weakening security. Keep application architecture independent of hosting and make operational limitations visible.

Related: [platform selection](../cloud/platform-selection.md), [cost and readiness](../cloud/cost-and-readiness.md), [LLM application architecture](../generative-ai/llm-architecture.md).

## Source snapshot

- [Infrastructure README](https://github.com/alonsovndev/open-projects-hub-infra/blob/9cf0dde7e5f4cd37af8d0ed6b290585b6ac8690f/README.md)
- [API repository](https://github.com/alonsovndev/open-projects-hub-api)
- [Web repository](https://github.com/alonsovndev/open-projects-hub-web)

Reviewed 2026-12-17. No deployment, live endpoint check or recovery rehearsal was performed for this case study.
