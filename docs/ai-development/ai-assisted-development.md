---
sidebar_position: 4
---

# AI-assisted development and coding agents

AI coding assistants are engineering tools, not substitutes for engineering ownership. Use them to accelerate discovery, implementation, testing and review while keeping requirements, architecture, repository rules and approval boundaries explicit.

## Separate standards, workflows and tools

Keep project-specific rules in [AGENTS.md](./agents-md-conventions.md), shared engineering standards in this handbook, and reusable agent workflows in a compatible configuration toolkit. This avoids maintaining conflicting copies of the same instructions for different assistants.

```mermaid
flowchart TD
  H[Engineering handbook] --> R[Repository AGENTS.md]
  H --> W[Reusable workflow guidance]
  R --> A[Selected AI coding assistant]
  W --> A
  A --> C[Scoped code changes and checks]
  C --> V[Human review and CI]
```

The selected assistant must honor repository-specific requirements and its actual permissions. Shared prompts guide behavior; they do not enforce security controls or guarantee equivalent results across models.

## Optional toolkit: Code Agent Harness

[Code Agent Harness](https://github.com/alonsovndev/code-agent-harness) is an independent, MIT-licensed open-source project that supplies reusable first-party instructions, skills, specialist agents and engineering workflows for Claude Code, Codex CLI, OpenCode, GitHub Copilot CLI and Antigravity. It supports macOS, Linux, WSL2 and native Windows 11.

It is an optional implementation aid, not a required handbook dependency. Projects can follow the same practices with their own agent configurations. The harness does not install or authenticate AI providers, automatically route models, synchronize chat history or replace human approval.

Install and authenticate the chosen AI assistant separately. Follow the [harness installation guide](https://github.com/alonsovndev/code-agent-harness#quickstart--install-without-cloning) for the supported installation channel and current availability. For a package-managed installation, configure and verify the selected tools:

```bash
cah setup
cah status
cah doctor
cah verify
```

Restart the assistant after configuration and open the application repository, not the harness repository. Inspect existing configuration and follow the migration guidance before changing installation channels.

## Apply a repeatable workflow

Follow the existing [engineering lifecycle](./lifecycle.md) and [definition of done](./definition-of-done.md). For a small, well-defined change, establish acceptance criteria and inspect the working tree before requesting implementation. Larger or ambiguous changes need a reviewed plan before editing.

Example in Claude Code or OpenCode:

```text
/start-work Reject empty or whitespace-only task titles.
Follow existing patterns and add regression tests.
Do not commit or push.
```

In Codex CLI, the equivalent workflow is invoked as `$start-work`. Copilot uses named prompts and Antigravity provides related skills; consult the [provider matrix](https://github.com/alonsovndev/code-agent-harness/blob/main/docs/harness-matrix.md) for exact mappings.

| Engineering activity | Example workflow in Claude Code or OpenCode |
| --- | --- |
| Recover context | `/resume-work` |
| Assess change impact | `/impact-analysis` |
| Plan or implement a scoped requirement | `/start-work` |
| Run quality gates | `/verify-changes` |
| Review a pull request | `/review-pr` |
| Investigate a failed pipeline | `/debug-ci` |
| Transfer context to another session | `/handoff-work` |

These are examples of workflow entry points, not automatic guarantees. Inspect the actual diff, tests, command results and unresolved risks before accepting work. If changing assistants, review an explicit handoff against the repository state; chat history and credentials do not transfer.

## Human control and verification

Apply the existing [agent safety rules](./agents-md-conventions.md#agent-safety-rules-to-include) and [definition of done](./definition-of-done.md). Use the provider's permission settings, least-privilege access and repository protections; instructions alone are not a sandbox. Do not pass secrets or sensitive data to an assistant unless authorized by the applicable policy.

The engineer remains responsible for the final result, regardless of which assistant generated the changes. Use the toolkit's [third-party skills guidance](https://github.com/alonsovndev/code-agent-harness/blob/main/docs/third-party-skills.md) before installing optional community skills.

## Further reading

- [Code Agent Harness quickstart](https://github.com/alonsovndev/code-agent-harness/blob/main/docs/quickstart.md)
- [Real engineering workflow examples](https://github.com/alonsovndev/code-agent-harness/blob/main/docs/example-workflows.md)
- [Switching AI coding assistants](https://github.com/alonsovndev/code-agent-harness/blob/main/docs/switching-ai-tools.md)

## Delegated coding execution

For unattended coding tasks, submit typed, bounded requests to a trusted broker rather than executing arbitrary privileged commands. Independently authorize the repository, base, agent, allowed files and test profile. Run coding and tests in isolation without publisher or deployment credentials. Validate changes independently of the model, then publish a draft PR with a separate scoped identity for human review and independent CI.

Treat prompts, repository instructions and agent output as untrusted for security decisions. Pin and review workflow configuration; native skills and prompts are not enforcement boundaries. Verify interactive workflow compatibility before using it in a noninteractive broker. Conversational intent does not authorize merging, deployment or retrying uncertain publication.

See [secure self-hosted coding agents](../case-studies/secure-self-hosted-ai-agents.md).
