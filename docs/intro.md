---
sidebar_position: 0
---

# Introduction

This handbook documents a personal approach to software engineering, built on practical experience and lessons learned across personal, freelance, SaaS, and open-source projects. It brings together practices, patterns, and the reasoning behind engineering decisions, offering a practical reference others can learn from and adapt to their own context.

For projects that adopt these standards, templates, CI workflows, Terraform modules, and `AGENTS.md` files link here to keep the guidance in one place.

## Principle

The approach used here is one engineering platform with multiple deployment profiles.

Within this approach, application architecture, testing, documentation, AI tooling, CI/CD, and development conventions stay consistent across projects. Infrastructure varies with scale and budget. See [deployment profiles](./architecture/deployment-profiles.md).

## How to use this handbook

- Exploring ideas: use the practices and their reasoning as a starting point, then adapt them to your project's needs and constraints.
- Starting a project that adopts these standards: read the guidance for your stack, then use the matching template when available. Find one in the [repository catalog](./ecosystem/repositories.md).
- Making a change in a project that adopts these standards: follow the standards for the area you touch. If a standard needs to change, propose it through an [ADR](./adr/README.md) so the reasoning is recorded.
- Briefing an AI agent: link the relevant page from the repository's AGENTS.md. See [AGENTS.md conventions](./ai-development/agents-md-conventions.md).

## Contents

| Section | Covers | Status |
| --- | --- | --- |
| [Architecture](./architecture/README.md) | Design principles, design patterns, clean architecture, domain modeling, feature-first organization, monolith or services, documenting architecture, deployment profiles | Draft |
| [Backend](./backend/README.md) | Python, FastAPI, Java, Spring Boot, dependency injection, REST, error handling, database, persistence patterns, logging | Draft |
| [Frontend](./frontend/README.md) | TypeScript, React + Vite, Ant Design, data fetching | Draft |
| [Testing](./testing/README.md) | Strategy, layout, coverage gate | Draft |
| [Git and GitHub](./git/README.md) | Branches, commits, pull requests, protections, releases, hotfixes | Draft |
| [AI development](./ai-development/README.md) | AGENTS.md, lifecycle, definition of done | Draft |
| [CI/CD](./ci-cd/README.md) | Reusable workflows, production release controls, and rollback | Draft |
| [Cloud and platform engineering](./cloud/README.md) | AWS, Cloudflare, Terraform, containers, self-hosting, cost and readiness | Accepted baseline |
| [Security](./security/README.md) | Identity, API security, secrets, infrastructure, supply chain and security review | Accepted baseline |
| [Observability](./observability/README.md) | Sentry, Prometheus, Grafana, Datadog, telemetry, health, service objectives, recovery and incidents | Accepted baseline |
| [Data engineering](./data-engineering/README.md) | Ingestion, contracts, modeling, DataOps, governance and warehouse migration | Accepted baseline |
| [Distributed systems](./distributed-systems/README.md) | Messaging, service boundaries, consistency, resilience and operations | Accepted baseline |
| [Generative AI engineering](./generative-ai/README.md) | LLM applications, RAG, agents, MCP, evaluation, security and LLMOps | Accepted baseline |
| [Mobile engineering](./mobile-engineering/README.md) | React Native, Expo, offline storage, synchronization, security and distribution | Accepted baseline |
| [Technical leadership](./technical-leadership/README.md) | Ownership, delegation, decisions, delivery, mentoring and effectiveness | Accepted baseline |
| [Case studies](./case-studies/README.md) | Public project architecture, trade-offs and evidence | Reference |
| [Engineering ecosystem](./ecosystem/README.md) | Public projects, templates, libraries, infrastructure and author profile | Catalog |
| [Decisions](./adr/README.md) | Architecture decision records | Active |

An accepted baseline describes the intended standard, not deployment or adoption status. Architecture and backend contain accepted decisions and project-specific details; see the [decision log](./adr/README.md).

## Writing rules

- State the rule, then the reason. A rule without a reason gets ignored or cargo-culted.
- Keep a rule here once. Other repositories link to it.
- Mark undecided items `TBD` rather than guessing.
- Use Mermaid for diagrams.

Read [Engineering notes](/blog/) for practical articles distinct from handbook standards.
