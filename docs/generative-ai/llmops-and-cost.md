---
sidebar_position: 7
---

# LLMOps and cost

Operate model-backed features as remote dependencies with uncertain outcomes and variable usage. Apply [observability](../observability/README.md) and [distributed resilience](../distributed-systems/distributed-resilience.md).

## Telemetry

Record service/environment/release, approved provider and model identifiers, prompt version, request correlation, token usage when available, latency, outcome, retries and quality signals. Avoid sensitive prompts, completions and tool arguments in logs by default. Restrict any approved diagnostic samples and set retention limits.

Track time to first token for streamed responses, end-to-end latency, schema failures, refusals, tool failures, retrieval quality and cost per successful task. Use Sentry for simpler application monitoring and Datadog for complex integrated systems; add specialized evaluation/trace tooling only if justified. Do not duplicate collection.

## Cost controls

Estimate cost using current provider prices for the selected model, input/output tokens and other billed features (cached tokens, reasoning, images, tool calls, storage or retrieval where applicable). Track actual usage rather than treating an estimate as an invoice.

For illustration, at hypothetical rates of $1 per million input tokens and $4 per million output tokens, a request with 2,000 input and 500 output tokens costs $0.004 for those two components. At 10,000 such requests the subtotal is $40, excluding additional charges. These are not live provider prices.

- Enforce input/output bounds, per-user/project budgets, concurrency and maximum agent steps before issuing calls.
- Use smaller models when evaluation supports them; cache only permitted results with tenant, prompt/model and data-version isolation.
- Apply bounded retries to transient failures. Do not switch providers silently if data policy, capability or output behavior differs.
- Track usage alerts and implement application-side spending controls; provider alerts may not be hard caps.

## Reliability

Set deadlines and handle streaming interruptions explicitly. Never treat partial output as validated structured data. Use circuit breakers, safe fallbacks and graceful degradation; return an honest unavailable or pending state when necessary. Record uncertain side effects and reconcile before retry. Preserve reproducibility with release and model configuration metadata, without assuming provider inference is deterministic.

Define quality and cost objectives per feature and review them alongside availability. See [service objectives](../observability/service-objectives.md) and [evaluation](./evaluation-and-delivery.md).
