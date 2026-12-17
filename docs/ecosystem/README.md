---
sidebar_position: 1
---

# Engineering ecosystem

The handbook explains the practices and reasoning behind engineering decisions. The [alonsovndev open-source engineering lab](https://github.com/alonsovndev) provides independent tools, templates, libraries and applications that illustrate or implement those practices.

These projects can be adopted independently. They are not a single installed platform, and inclusion here does not imply production readiness, mandatory adoption or verified compliance with every handbook standard.

## How the pieces fit

```mermaid
flowchart TD
  H[Engineering handbook] --> T[Application templates]
  H --> A[AI-assisted development]
  H --> C[CI/CD and infrastructure]
  T --> P[Application repositories]
  A --> P
  L[Shared libraries] --> P
  W[Work-item tooling] -. optional .-> P
  C --> P
  P --> E[Evidence and lessons learned]
  E --> H
```

The arrows describe conceptual relationships, not runtime dependencies or automatic integrations. Project-specific instructions and approved decisions remain with the relevant repository.

## Find a project

| Need | Start here |
| --- | --- |
| Understand the engineering standards | [Handbook introduction](../intro.md) |
| Configure repeatable AI coding workflows | [Code Agent Harness guide](../ai-development/ai-assisted-development.md) |
| Start a new application or documentation site | [Repository catalog](./repositories.md#application-templates) |
| Reuse CI/CD, infrastructure or Python libraries | [Repository catalog](./repositories.md#delivery-and-infrastructure) |
| Explore an example application | [Open Projects Hub](./repositories.md#reference-applications) |
| Explore implementation lessons | [Case studies](../case-studies/README.md) |
| Read technical articles | [Engineering notes](/blog/) |
| Learn about the author | [About the author](./about.md) |

Read the [repository catalog](./repositories.md) for current entry points and known limitations. Each project's own README, release notes and documentation are the source of truth for its availability and implementation details.

## Adoption and follow-up

See [shared libraries](./shared-libraries.md) for reuse and release guidance and the [implementation backlog](./implementation-backlog.md) for repository alignment work. Define and approve handbook standards first; implement changes in separate repository pull requests.

## Learn through feedback

Start with the smallest approach that solves the problem. Validate it in the relevant project, record its trade-offs and feed reusable lessons back into the handbook. A proposed change to an established standard follows the existing [ADR process](../adr/README.md).

For a broader view of the author's work, visit the [portfolio](https://alonsovndev.com).
