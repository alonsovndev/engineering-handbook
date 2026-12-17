---
sidebar_position: 5
---

# Evaluation and delivery

A successful API response does not prove model output is useful or safe. Establish task-specific acceptance criteria before choosing a provider, prompt or retrieval system.

## Evaluation design

Build a versioned representative dataset with expected outcomes or scoring rubrics. Include ordinary, difficult, ambiguous, multilingual and adversarial cases as appropriate. Use synthetic or approved data, protect sensitive labels and separate tuning examples from held-out tests.

| Dimension | Example evidence |
| --- | --- |
| Task quality | Correctness, completeness, extraction precision/recall |
| Grounding | Evidence support, citation correctness, abstention |
| Safety | Unauthorized tool attempts blocked, disclosure and injection cases |
| Reliability | Valid output, timeout handling, repeat-run variability |
| Efficiency | Latency, token usage and cost per successful task |

Use deterministic checks for schemas and exact requirements, qualified human review for subjective/high-impact outputs, and model-based graders only with calibration against human judgments. Record grader model/version and evaluate bias and disagreement. Repeat stochastic cases when variance matters; report sample size and limitations.

## Release gates

- Unit test application rules with fake providers; integration test adapters and schema/error handling.
- Run a representative offline evaluation before prompt, model, retrieval or tool-policy changes. Compare with the approved baseline using predefined thresholds.
- Block material safety regressions even when aggregate quality improves. Do not reuse a tuning set as the only release gate.
- Record source revision, prompt, model identifier, retrieval/index version, configuration, dataset version, metrics and review.
- Use controlled staging, shadow or canary rollout where justified; prevent shadow workflows from creating real side effects.
- Roll back compatible prompt/model/configuration changes or disable the feature. Reconcile already executed actions separately.

Use the [definition of done](../ai-development/definition-of-done.md) and [release controls](../ci-cd/release-pipeline.md). The existing code coverage gate applies to application code; it does not measure model quality. No universal evaluation score is imposed.

## Production feedback

Collect consented feedback and sampled outcomes with privacy safeguards. Review drift, failures and user-reported errors; add sanitized regression cases. Avoid automatically treating user feedback or generated content as trusted training data.
