---
sidebar_position: 2
---

# LLM application architecture

Keep model interaction behind an application-owned port. Business rules, authorization, validation and persistence remain ordinary application responsibilities; the model generates candidate content or action requests.

```mermaid
flowchart LR
  U[User] --> A[API and authorization]
  A --> W[Use case]
  W --> P[Model adapter]
  P --> M[Selected model provider]
  M --> P
  P --> V[Schema and business validation]
  V --> H[Review or authorized result]
```

Use existing [Clean Architecture](../architecture/clean-architecture.md). A provider adapter handles request translation, capabilities, error mapping and usage metadata. Do not hide important model differences behind an abstraction that pretends all providers are interchangeable.

## Model selection

Evaluate hosted models (for example OpenAI, Anthropic, Gemini or cloud-managed offerings) and local/open-weight models using task-specific quality, latency, privacy, licensing, context limits, operational cost and supported modalities. Local inference is not inherently private if telemetry or external tools send data elsewhere. Pin model versions where supported, document rolling aliases and evaluate changes.

Start with a capable baseline, then measure whether a smaller model meets the same acceptance criteria. Escalate to stronger models for demonstrably harder cases; never route sensitive data to an unapproved provider. Use provider SDKs directly for simple features; consider frameworks such as LangChain or LlamaIndex only when their abstractions reduce real complexity.

## Prompts and output contracts

- Version prompts with code or a controlled prompt registry. Separate task instructions, user content and retrieved context; delimiters help clarity but do not enforce trust.
- Specify expected output, constraints, examples and what to do when evidence is insufficient.
- Use native structured output or tool schemas where supported. Validate the returned value independently with typed schemas and business rules; valid JSON is not necessarily correct or authorized.
- Handle refusals, truncation, incomplete streams, unsupported capabilities and malformed output explicitly.
- Keep non-determinism out of tests that require exact business behavior; use fixtures for model adapters and separate live evaluations.

## Fine-tuning

Use prompting for instructions and examples, RAG for changing external knowledge, and fine-tuning for measured persistent behavior or formatting gaps. Fine-tuning does not guarantee factual recall or security. Document rights to training data, isolate evaluation sets, review privacy and model licensing, and compare tuned results with the untuned baseline.

## Reference application

[Open Projects Hub API](https://github.com/alonsovndev/open-projects-hub-api) contains a requirement-refinement feature with provider adapters, prompt construction and mock model support. Its source tree illustrates a provider boundary, not evidence of RAG, fine-tuning, autonomous agents or a completed evaluation audit.
