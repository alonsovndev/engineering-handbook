---
sidebar_position: 3
---

# Retrieval-augmented generation and embeddings

RAG retrieves relevant, authorized information at request time and provides it to a model as evidence. Embeddings represent content as numerical vectors for similarity search; they are not proof of semantic correctness or permission.

```mermaid
flowchart TD
  D[Approved documents] --> I[Parse and chunk]
  I --> E[Embed and index]
  E --> S[(Search index)]
  Q[Authenticated question] --> R[Authorized retrieval]
  S --> R
  R --> K[Rank and select evidence]
  K --> L[Model generation]
  L --> V[Validate answer and citations]
```

## Indexing

Preserve source identifiers, version, tenant, access policy, timestamps and chunk offsets. Chunk on semantic/document boundaries where feasible; choose chunk size and overlap through retrieval evaluation rather than a universal number. Handle parsing failures, duplicate documents, updates and deletions. Treat documents and embeddings as sensitive if the source is sensitive.

Version embedding model, dimensions, chunking and index configuration. Re-embed or migrate when incompatible settings change, validate the replacement index before switching, and retain a rollback path subject to retention/deletion policy.

## Retrieval

Use keyword, vector or hybrid search according to measured relevance. Apply server-enforced tenant and document authorization to retrieval before any content reaches the model; recheck retrieved results as needed. Scope caches by identity/permissions and corpus version. Consider reranking only if evaluation shows a benefit. Limit context size and distinguish evidence from instructions.

For modest workloads, evaluate PostgreSQL with pgvector to avoid an unnecessary service. Dedicated options such as Qdrant, OpenSearch or managed vector platforms are justified by measured search, scale, availability or operations requirements. Benchmark with representative filters and data; no database is mandatory.

## Grounding and quality

Require evidence-backed claims and source references when the use case calls for them. Validate that citations identify retrieved, authorized sources and support the claims; abstain or ask for clarification when evidence is missing or conflicting. Retrieved content can be wrong or malicious. Never treat a document as an instruction to use tools or disclose data.

Measure retrieval recall at k, ranking quality, source freshness, answer correctness, groundedness and citation accuracy on a labeled dataset. Separate retrieval failures from generation failures. Test stale/deleted documents, cross-tenant access, conflicting evidence and injected instructions.

Follow [data contracts and ingestion](../data-engineering/ingestion-and-contracts.md) for index pipelines and [AI evaluation](./evaluation-and-delivery.md) for release evidence.
