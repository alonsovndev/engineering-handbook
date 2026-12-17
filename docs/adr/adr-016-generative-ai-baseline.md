# ADR-016: Evaluation-driven generative AI engineering

- **Status**: Accepted
- **Accepted on**: 2026-12-17
- **Date**: 2026-12-17

## Context

AI-enabled applications differ from coding assistants and require measurable quality, controlled external actions and data protection. Provider and model capabilities change, and a single mandatory framework would add unnecessary coupling.

## Decision

Adopt the [generative AI baseline](../generative-ai/README.md). Prefer ordinary code or bounded workflows over unnecessary agents; isolate provider adapters, version prompts and contracts, validate outputs, enforce authorization outside models, and evaluate task quality, security, latency and cost before release. Use RAG, MCP, agent-to-agent communication or fine-tuning only when justified by requirements and evidence. No provider, framework, vector database or numerical evaluation threshold is mandatory.

## Consequences

- Consistent quality, safety and operational expectations across AI applications.
- Evaluation datasets, policy enforcement and release evidence require additional work.
- Project-specific models, tooling and data policies remain separate decisions.

## Alternatives considered

1. Agent-first architecture: unnecessary autonomy and complexity for many tasks.
2. Mandatory provider or framework: faster initial standardization but avoidable lock-in.
3. Evaluation-driven, bounded architecture: selected proposal.
