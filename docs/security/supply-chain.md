---
sidebar_position: 5
---

# Software supply chain

A dependency, build tool or workflow runs with the privileges available to it. Minimize that trust and make release artifacts traceable to reviewed source.

## Dependencies and packages

- Approve new dependencies based on need, maintenance, license, provenance, transitive risk and permissions. Prefer existing maintained components to unnecessary packages.
- Commit appropriate lockfiles or resolved dependency definitions and use reproducible installation modes in CI. Verify registries and package names; avoid unreviewed installation scripts.
- Scan applicable dependencies, source, secrets, containers and infrastructure changes. Example tools include Dependabot, pip-audit, npm audit, CodeQL, Semgrep, Gitleaks and Trivy; select tools per stack and repository capabilities. No particular scanner is mandated by this page.
- Triage findings by exploitability, reachability, exposure and impact, not severity alone. Fix exploitable high-risk findings before release; any exception requires a documented reason, mitigation, owner and expiration date. Treat exposed active secrets as incidents and rotate/revoke them.
- Produce a software bill of materials (SBOM) for distributable or production artifacts where applicable; retain it with release evidence.

## CI and release integrity

Follow [CI/CD release controls](../ci-cd/release-pipeline.md) for approvals, least privilege, action pinning, workload identity, untrusted PR isolation and immutable deployment artifacts.

- Keep publish permissions in dedicated jobs; use trusted publishing or short-lived scoped credentials when supported.
- Review release artifacts and their checksums or provenance, and verify those attestations against the expected repository, revision and build identity before relying on them. A checksum alone does not authenticate an artifact if its source is untrusted.
- Sign distributable artifacts or attest provenance when the platform supports it and the risk warrants it. For CLI and mobile distribution, review package manifests, platform signing and upgrade/uninstall behavior.
- Track security updates for base images, GitHub Actions and transitive packages. Rebuild and redeploy when a security fix requires it.

## AI tools and third-party skills

Treat agents, MCP servers, skills and plugins as executable trust boundaries, not merely text. Review source, maintainer and requested capabilities; limit filesystem, network and credential access; isolate untrusted work. Instructions are not a sandbox. Require explicit approval for privileged or externally visible actions.

See [agent conventions](../ai-development/agents-md-conventions.md) and [Code Agent Harness](../ai-development/ai-assisted-development.md) for existing workflow guidance. Avoid copying third-party assets without verifying license and provenance.

## Evidence

Record the source revision, scan scope, relevant findings and dispositions, artifact identity and release approval. If a scan is unavailable, state the missing coverage and risk decision instead of reporting a pass.
