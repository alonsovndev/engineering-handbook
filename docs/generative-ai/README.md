---
sidebar_position: 1
---

# Generative AI engineering

Build AI-enabled products with measurable quality, explicit security boundaries and controlled operational cost. This section covers the software that uses models at runtime; [AI-assisted development](../ai-development/README.md) covers tools engineers use to build software.

The baseline is accepted in [ADR-016](../adr/adr-016-generative-ai-baseline.md). It is not a claim that every reference project implements all techniques.

| Guide | Covers |
| --- | --- |
| [LLM application architecture](./llm-architecture.md) | Provider adapters, prompts, structured output, model selection and fine-tuning |
| [Retrieval-augmented generation](./rag-and-embeddings.md) | Embeddings, vector retrieval, grounding, indexing and access control |
| [Agents and interoperability](./agents-and-mcp.md) | Workflows, tools, MCP, agent-to-agent communication and approvals |
| [Evaluation and delivery](./evaluation-and-delivery.md) | Datasets, quality gates, regression tests and controlled rollout |
| [Security and responsible AI](./security-and-responsible-ai.md) | Prompt injection, data protection, tool permissions and user trust |
| [LLMOps and cost](./llmops-and-cost.md) | Telemetry, budgets, routing, latency and failure handling |

## Choose the smallest sufficient approach

| Requirement | Starting point |
| --- | --- |
| Deterministic transformation or calculation | Ordinary code, no LLM |
| Summarization or structured extraction | Single model call with validation |
| Answers grounded in changing documents | Retrieval-augmented generation (RAG) |
| Known multistep process | Explicit workflow with bounded model steps |
| Dynamic tool selection | Bounded agent with externally enforced permissions |
| Specialized behavior not achieved by prompting or retrieval | Evaluate fine-tuning with representative data |

Do not begin with multiple agents, a vector database or a framework unless the requirement justifies it. Measure quality and cost before expanding the architecture.
