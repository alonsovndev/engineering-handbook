---
sidebar_position: 6
---

# Security and responsible AI

Treat model outputs, user prompts, retrieved documents and tool responses as untrusted. Prompt instructions and model refusals are not security boundaries. Apply the existing [security baseline](../security/README.md).

## Threats and controls

| Risk | Control |
| --- | --- |
| Direct or indirect prompt injection | Separate untrusted context, minimize privileges and enforce action policy outside the model |
| Sensitive disclosure | Data minimization, approved providers, scoped retrieval, output checks and redacted telemetry |
| Excessive agency | Narrow tools, explicit approvals, step/time limits and kill switch |
| Improper output handling | Typed validation, safe rendering, parameterized queries; no arbitrary execution |
| Poisoned knowledge or dependencies | Trusted ingestion, provenance, versioning and reviewed model/tool supply chain |
| Unbounded consumption | Rate limits, token and tool-call budgets, concurrency limits and cancellation |
| Misinformation and harmful reliance | Evidence, uncertainty handling, review and escalation proportional to risk |

Review provider retention, training-use terms, region, access controls, licensing and deletion capabilities before transmitting real data. Never include secrets in prompts unless a specifically approved architecture requires it; normally tools hold scoped credentials outside the model context. Do not use raw customer content in evaluation logs by default.

## Human control

Make AI-generated suggestions distinguishable where users may rely on them. Require qualified review for high-impact decisions; do not present unsupported outputs as verified facts. Preserve the user's ability to reject or correct generated content. Document intended use, known limitations and escalation routes.

## Verification

Threat-model model, data and tool boundaries. Test cross-tenant retrieval, malicious document instructions, unauthorized tool targets, malformed output, cost exhaustion and attempted disclosure. Validate denial at the actual execution boundary, not only the wording of a model response. Use isolated test resources and synthetic secrets. Review [OWASP GenAI Security Project](https://genai.owasp.org/) and applicable [NIST AI RMF](https://www.nist.gov/itl/ai-risk-management-framework) guidance. Record residual risks without claiming certification.
