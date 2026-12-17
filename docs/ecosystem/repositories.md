---
sidebar_position: 2
---

# Repository catalog

A curated catalog of public projects. This is a navigation guide, not a compatibility matrix or a certification of production readiness. Check the linked repository for supported versions, installation requirements, licenses and known limitations before adopting it.

## Developer tools

| Repository | Purpose | Adoption notes |
| --- | --- | --- |
| [Engineering Handbook](https://github.com/alonsovndev/engineering-handbook) | Engineering practices, conventions and decisions | Living reference; section maturity varies |
| [Code Agent Harness](https://github.com/alonsovndev/code-agent-harness) | Portable first-party instructions, skills, specialist agents and workflows for AI coding assistants | Optional; use its current installation guide and provider matrix |
| [DevWorkWire](https://github.com/alonsovndev/dev-work-wire) | Validate, preview and import structured work items into a project tracker | Alpha; Jira is the documented provider |

The harness does not orchestrate AI providers. DevWorkWire addresses work-item operations, not autonomous implementation or deployment. See [AI-assisted development](../ai-development/ai-assisted-development.md) for the boundary between tools and engineering ownership.

## Application templates

| Repository | Use when |
| --- | --- |
| [template-api-python](https://github.com/alonsovndev/template-api-python) | Building a Python/FastAPI backend |
| [template-api-java](https://github.com/alonsovndev/template-api-java) | Building a Java/Spring Boot backend |
| [template-react-vite](https://github.com/alonsovndev/template-react-vite) | Building a React SPA, dashboard or SaaS frontend |
| [template-astro](https://github.com/alonsovndev/template-astro) | Building a portfolio, landing page or content site |
| [template-nextjs](https://github.com/alonsovndev/template-nextjs) | SSR or Next.js-specific capabilities justify it |
| [template-react-native](https://github.com/alonsovndev/template-react-native) | Exploring a mobile application foundation |
| [template-docs](https://github.com/alonsovndev/template-docs) | Creating a Docusaurus project documentation site |

The Java, Astro and Next.js templates are reference implementations; check the linked handbook sections and [implementation backlog](./implementation-backlog.md) for alignment status. The React Native repository is an early placeholder with minimal documentation; do not treat it as a ready-to-use starter.

See [Backend](../backend/README.md), [Frontend](../frontend/README.md) and [Testing](../testing/README.md) for the existing standards.

## Delivery and infrastructure

| Repository | Purpose | Adoption notes |
| --- | --- | --- |
| [github-workflows](https://github.com/alonsovndev/github-workflows) | Reusable GitHub Actions for quality checks, builds and delivery | Verify that the chosen workflow implements the project's release policy |
| [terraform-modules](https://github.com/alonsovndev/terraform-modules) | Reusable AWS and Cloudflare modules and deployment profile roots | Shared profiles validated offline only; real-account validation remains pending |

See [CI/CD](../ci-cd/README.md), [Cloud](../cloud/README.md) and [deployment profiles](../architecture/deployment-profiles.md). A documented policy does not establish that every repository already enforces it.

## Shared libraries

| Repository | Purpose | Adoption notes |
| --- | --- | --- |
| [python-auth-library](https://github.com/alonsovndev/python-auth-library) (pyauthkit) | Authentication building blocks: tokens, password hashing, lockout and optional FastAPI/SQLAlchemy adapters | Applications own their user model and persistence; perform an application-specific security review |
| [python-config-library](https://github.com/alonsovndev/python-config-library) (profileconf) | Typed profile-based Python configuration | Consult the README for installation and publication status |

See the [authentication standards](../security/authentication-authorization.md) and [configuration and secrets guidance](../security/secrets-and-infrastructure.md) when evaluating these libraries.

See [shared library standards](./shared-libraries.md) for adoption, compatibility and release practices.

## Reference applications

[Open Projects Hub](https://github.com/alonsovndev/open-projects-hub-docs) is an open-source project for requirements refinement, backlogs and client review. It illustrates application architecture, AI integration and deployment trade-offs across several repositories.

| Repository | Responsibility |
| --- | --- |
| [open-projects-hub-api](https://github.com/alonsovndev/open-projects-hub-api) | FastAPI backend, business logic, authentication and API contracts |
| [open-projects-hub-web](https://github.com/alonsovndev/open-projects-hub-web) | React and TypeScript frontend |
| [open-projects-hub-infra](https://github.com/alonsovndev/open-projects-hub-infra) | Project-specific Terraform infrastructure and deployment |
| [open-projects-hub-docs](https://github.com/alonsovndev/open-projects-hub-docs) | Project documentation and architecture decisions |

Its documented infrastructure uses a single EC2 host and Cloudflare rather than the shared Terraform deployment profiles. Treat this as a project-specific implementation, not proof that those profiles have been deployed.

See [case studies](../case-studies/README.md) for source-grounded examples and limitations.

## Maintain this catalog

Update this page when a listed project changes its purpose or adoption status. Keep release-specific details in the linked repositories rather than duplicating them here. Only include public projects and information intended for publication.
