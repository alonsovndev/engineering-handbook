---
sidebar_position: 2
---

# Code Agent Harness

[Code Agent Harness](https://github.com/alonsovndev/code-agent-harness) is an independent open-source configuration toolkit for engineers who switch between AI coding assistants.

## Problem and approach

Maintaining separate workflow instructions for multiple assistants creates duplication and inconsistent expectations. The harness provides shared first-party instructions, skills, specialist agents and workflow equivalents while retaining each assistant's native configuration and permissions.

```mermaid
flowchart TD
  H[Shared engineering playbook] --> C[Claude Code]
  H --> X[Codex CLI]
  H --> O[OpenCode]
  H --> P[Copilot CLI]
  H --> A[Antigravity CLI]
  C --> R[Project rules and reviewed changes]
  X --> R
  O --> R
  P --> R
  A --> R
```

The arrows represent alternative manually selected tools, not a simultaneous execution or orchestration pipeline.

## Evidence and trade-offs

The reviewed README documents 27 canonical workflows, macOS, Linux, WSL2 and Windows support, and native command mappings such as `/start-work` and `$start-work`. The provider matrix describes differences in command coverage and permission controls. Copilot and Antigravity do not necessarily expose the same command interface.

A shared playbook reduces duplicated configuration by design; it does not guarantee equal model outputs, secure execution, correct implementation or a measurable productivity improvement. The user installs and authenticates assistants separately and verifies the resulting changes. Package availability and platform compatibility must be checked against current release documentation.

## Lessons

Keep engineering standards independent from vendor syntax. Preserve repository-specific instructions, explicit handoffs and human approval. Treat configuration as guidance, not a sandbox.

Related: [AI-assisted development](../ai-development/ai-assisted-development.md), [engineering lifecycle](../ai-development/lifecycle.md), [ownership and delegation](../technical-leadership/ownership-and-delegation.md).

## Source snapshot

- [README](https://github.com/alonsovndev/code-agent-harness/blob/0399f442a84091526bc96f111964519b63395722/README.md)
- [Provider matrix](https://github.com/alonsovndev/code-agent-harness/blob/0399f442a84091526bc96f111964519b63395722/docs/harness-matrix.md)

Reviewed 2026-12-17. No fresh cross-platform installation, security audit or productivity benchmark was performed for this case study.
