---
sidebar_position: 4
---

# Agents and interoperability

Prefer deterministic workflows when steps are known. An agent is useful when a model must select a bounded next action based on changing context. The application, not the model, owns the allowed capabilities and execution policy.

## Execution boundary

```mermaid
flowchart TD
  U[User goal] --> W[Workflow controller]
  W --> M[Model proposes next action]
  M --> P{Policy and argument validation}
  P -->|Denied| S[Stop or revise]
  P -->|Approval required| H[Human approval]
  P -->|Allowed| T[Scoped tool execution]
  H -->|Approved| T
  H -->|Rejected| S
  T --> R[Record result and progress]
  R --> W
  W --> F[Complete or reach limit]
```

Bind approvals to the exact action, target, arguments and scope; revalidate before execution. Persist operation IDs and state for retries, enforce time/step/token/tool budgets, and provide cancellation. Use idempotency and reconciliation for external side effects. Stop or escalate if the agent cannot make safe progress.

## Model Context Protocol (MCP)

MCP standardizes communication between a host/client and servers exposing capabilities such as tools, resources and prompts. It is not an authorization engine or a model provider. Use supported SDKs and a negotiated protocol version. Select local or remote transport according to deployment and trust requirements.

- Allowlist servers and tools, verify provenance, review capability changes and scope access to the user and operation.
- Validate tool inputs and outputs; treat descriptions, returned resources and tool responses as untrusted.
- Authenticate remote connections and implement authorization according to the applicable specification. Do not pass unrelated bearer tokens through to downstream services.
- Use isolated execution, explicit egress policy, least-privilege credentials and approval for consequential actions.

See the [MCP specification](https://modelcontextprotocol.io/specification/) and its version-specific security guidance. Do not assume all clients or servers support the same protocol features.

## Multi-agent and A2A

Use specialized agents only when task separation, parallel work or independent capabilities improve measured outcomes. Agent-to-agent protocols such as [A2A](https://a2a-protocol.org/) can support collaboration across independently operated agents; they do not replace tool-level MCP or application authorization. Verify protocol support and identity delegation, scope context sharing and prevent recursive delegation or unbounded retries.

A multi-agent design needs explicit ownership of workflow state, approvals and final results. Treat every agent response as untrusted. Do not add agent orchestration simply to invoke multiple models.

The existing [Code Agent Harness guide](../ai-development/ai-assisted-development.md) concerns coding-assistant workflows; it is not a runtime multi-agent orchestration framework. See [distributed consistency](../distributed-systems/delivery-and-consistency.md) for durable execution patterns.
