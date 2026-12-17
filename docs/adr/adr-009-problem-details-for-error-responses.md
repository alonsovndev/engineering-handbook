# ADR-009: Problem details for error responses

- **Status**: Accepted
- **Accepted on**: 2026-12-17
- **Date**: 2026-10-22

## Context

[REST API](../backend/rest-api.md#errors) requires one error shape from every endpoint but leaves the schema `TBD`, with RFC 9457 problem details as the candidate. Without a decision, each service invents its own shape. FastAPI's defaults also differ from each other: an `HTTPException` returns a `detail` string, while a validation failure returns a `detail` list, so clients cannot parse errors the same way across endpoints.

## Decision

Return application-generated HTTP API errors, including framework-generated errors, as [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457.html) problem details with media type `application/problem+json`. Health probes may retain their documented operational status bodies, including readiness 503. Responses generated before the application (for example by an edge proxy) are outside this guarantee; document them and normalize where feasible.

- Require `type`, `title`, `status` and `requestId`. Status matches the HTTP status; requestId correlates with logs.
- Use stable absolute HTTPS type URIs under a service-controlled namespace, such as `https://example.com/problems/order-already-confirmed`, with meaning, status and extensions documented in the API contract. Prefer resolvable documentation. Do not include tenant or record IDs in type URIs.
- Use `about:blank` and the standard HTTP reason phrase for generic status-only errors. Use specific types for machine-distinguishable conditions. Clients branch on type and status, never title or detail text.
- Optional `detail` contains client-safe text, not raw exception messages, rejected values, credentials, SQL or internal paths. Omit `instance` by default; if needed, use a non-sensitive occurrence URI reference, not a raw URL containing query values.
- Field-validation problems include an `errors` array with `location` (body, query, path, header or cookie), `path` (array of wire field names and zero-based indexes; empty for whole-input errors), `code` (stable application-defined identifier), and `message` (safe text). Never serialize raw framework error objects. Non-field business invariants may use a specific problem type without a field list.
- Use 400 for malformed syntax including invalid JSON, 422 for well-formed input failing schema or business validation, 409 for current-state conflicts. Preserve protocol-specific statuses and required headers such as Allow, WWW-Authenticate and Retry-After.
- Centralize translation at the HTTP boundary, preserve correlation for unexpected errors, and document the schema in OpenAPI.

See [Error handling](../backend/error-handling.md). Coordinate or version breaking changes for existing clients.

## Adoption evidence

The [Java template](https://github.com/alonsovndev/template-api-java/blob/main/docs/adr/adr-004-problem-details-errors.md) accepts RFC 9457 and preserves probe bodies, but complete request-ID, validation-extension and status mapping alignment remains to be verified. The [Python template](https://github.com/alonsovndev/template-api-python) has not established the contract, and [Open Projects Hub](https://github.com/alonsovndev/open-projects-hub-api/blob/main/src/app/shared/presentation/exception_handlers.py) uses legacy detail/code responses. Track adoption separately; this decision does not certify implementation.

## Consequences

### Positive

- One parseable shape for every endpoint, including framework-generated errors.
- A published standard that client libraries and API tooling can recognize.
- The request ID in every error shortens support and debugging loops.

### Negative

- FastAPI's default handlers must be replaced or overridden, which is extra code to maintain and test.
- Clients that expect FastAPI's default `detail` field must change.
- Extension members (`requestId`, `errors`) are handbook conventions, not part of the RFC, so generic tooling ignores them.

## Alternatives Considered

1. **Custom envelope, for example `{"error": {"code": "...", "message": "..."}}`**
   - Why it was considered: simple, and common in public APIs.
   - Why it was not selected: it is a bespoke format with no standard media type or tooling support, and it solves the same problem the RFC already defines.
2. **FastAPI defaults**
   - Why it was considered: no code to write.
   - Why it was not selected: the shapes differ between error kinds, and `detail` carries free text that clients end up parsing.
3. **RFC 7807**
   - Why it was considered: it is the widely known earlier version of problem details.
   - Why it was not selected: RFC 9457 obsoletes it with the same core members.
