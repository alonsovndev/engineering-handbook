---
sidebar_position: 3
---

# Telemetry and health

Use signals that answer operational questions. Follow the existing [logging conventions](../backend/logging.md); this page adds signal correlation and service health guidance.

## Signals

| Signal | Purpose | Examples |
| --- | --- | --- |
| Logs | Explain individual events | Request outcome, job completion, business event |
| Metrics | Measure trends and aggregate behavior | Request rate, error ratio, latency distribution, saturation |
| Traces | Explain a request across boundaries | HTTP, database, queue and external-provider spans |
| Error reports | Group unexpected failures | Exception type, stack trace, release regression |

Use stable service/environment/version metadata, timestamps and correlation identifiers. Propagate trace context using supported standard instrumentation across trusted boundaries, including queues where applicable. Validate untrusted request IDs; generate a safe replacement when necessary. Never use user IDs, raw URLs or trace IDs as metric labels. Treat telemetry as sensitive data; apply access, retention and redaction controls from [Security](../security/README.md).

Instrument at presentation/infrastructure boundaries, not by coupling domain entities to a vendor. Prefer asynchronous, bounded export; telemetry outages should not ordinarily block business requests. Monitor exporter failures and dropped signals without recursive logging.

## Health checks

| Probe | Meaning | Expected behavior |
| --- | --- | --- |
| Liveness | Process can respond | Cheap, no dependency checks; return failure only for a genuinely unhealthy process |
| Readiness | Instance can serve the intended workload | Check essential dependencies with bounded timeouts; return 503 when unable to serve |
| Startup | Initialization completed | Allow an appropriate startup grace period when the platform supports it |
| Synthetic check | User-visible service works | Safe, externally initiated critical journey with bounded side effects |

The API templates use `GET /health` and `GET /health/ready`. Keep responses minimal; do not expose dependency credentials, internal topology or exception details. Define which dependencies are essential for readiness rather than making every optional provider an outage trigger.

Map probes to platform behavior deliberately: a health failure may cause routing removal or task replacement. Follow the documented [deployment profiles](../architecture/deployment-profiles.md); do not blindly wire a dependency-sensitive check to a restart policy. Health alone does not prove that login, booking, payment or data ingestion succeeds.

## Monitoring by workload

- HTTP services: request rate, error ratio, latency percentiles, dependency failures and resource saturation.
- Queues and workers: oldest message age, backlog, processing latency, retry/dead-letter counts and successful completion.
- Data pipelines: freshness, lag, expected versus actual volume, quality failures, retries and checkpoint progress.
- LLM features: provider latency, failures, rate limits, token/cost usage and application-level quality indicators; never record raw sensitive prompts by default.
- Frontend/mobile: crashes, failed journeys and performance by release; avoid collecting sensitive session content.

Verify signals using safe test traffic, known failures and deployment identity. Treat missing telemetry as unknown, not healthy. Choose the [monitoring tools](./monitoring-platforms.md) according to workload and operational needs.

For model-specific usage, quality and cost controls, see [LLMOps and cost](../generative-ai/llmops-and-cost.md).

## Worker readiness

A responding control process does not prove that its background worker is alive. Readiness must account for worker availability, admission state, maintenance and unresolved recovery. Expose safe build identity and queue signals to authorized operators. Unexpected worker exit should stop new admission and trigger diagnosis; process restarts must not silently replay externally visible actions.
