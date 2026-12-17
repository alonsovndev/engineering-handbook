---
sidebar_position: 3
---

# Application and API security

Treat every external input, including integration responses and AI-generated content, as untrusted. Validate at trust boundaries and enforce business invariants inside the application.

## Input and output

- Use typed request schemas, length and range limits, allowlisted fields and domain validation. Reject unexpected values before executing expensive work.
- Use parameterized database queries and safe library APIs; do not concatenate untrusted data into SQL, shell commands or templates.
- Encode output for its actual rendering context. Avoid raw HTML and unsafe DOM sinks; sanitize deliberately supported rich text with a maintained library.
- Return only authorized response fields. Use the shared [error handling](../backend/error-handling.md) conventions without exposing stack traces, internal paths or secrets.
- Limit upload size and count; validate content and file type, generate server-side names, keep untrusted files outside executable/public paths and scan or quarantine where appropriate. Do not trust a filename or MIME header alone.
- For outbound URLs or webhooks, allowlist expected destinations when possible, restrict network egress, block private/link-local/metadata targets unless specifically authorized, and revalidate redirects and resolved destinations. Treat remote responses as untrusted.

## Browser and transport controls

| Control | Guidance |
| --- | --- |
| TLS | HTTPS for public and service connections; validate certificate and hostname |
| CORS | Allow exact trusted origins, methods and headers; never treat CORS as authorization |
| CSRF | Protect ambient-cookie state changes as described in [session guidance](./authentication-authorization.md) |
| CSP | Start with a restrictive policy suited to the app; test in report-only mode if necessary, then enforce |
| Framing and content | Use CSP frame-ancestors or equivalent, nosniff and an appropriate referrer policy |
| HSTS | Enable after confirming HTTPS readiness for the selected domain scope |

Do not rely on frontend route guards to protect backend data. Public build-time values such as Vite environment variables are visible to users.

## Abuse and integrations

- Enforce bounded pagination, request sizes, deadlines, concurrency and rate limits. Apply per-identity and per-resource controls to costly operations such as email, exports and model calls.
- Verify webhook signatures over the expected raw payload using the provider's documented scheme, enforce replay protection and process retries idempotently.
- Use narrowly scoped outbound credentials; avoid forwarding user authorization headers to arbitrary destinations.
- Treat LLM output and tool requests as data, not permission. Enforce tool and resource authorization outside the model, validate structured output and require approval for consequential operations. Follow [AI application security](../generative-ai/security-and-responsible-ai.md) for runtime models and [AI-assisted development](../ai-development/ai-assisted-development.md) for engineering-agent boundaries.
- Maintain an inventory of exposed endpoints and integrations. Remove obsolete versions, debug routes and unnecessary public documentation where risk requires it.

## Verification examples

Test malformed and oversized requests, unauthorized property changes, cross-tenant object access, unsafe rendering, disallowed origins, CSRF, upload rejection, rate-limit behavior and outbound URL restrictions. Verify production configuration independently of local defaults.

Use the [OWASP API Security Top 10](https://owasp.org/www-project-api-security/) as a risk checklist and the applicable ASVS requirements as verification guidance.
