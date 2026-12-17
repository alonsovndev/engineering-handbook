---
sidebar_position: 2
---

# Authentication and authorization

Authentication establishes identity; authorization decides whether that identity may perform an operation on a particular resource. Keep the decisions separate and enforce both on the server.

## Choose an identity approach

| Context | Recommended approach |
| --- | --- |
| First-party web application | Server-managed session or reviewed access/refresh-token design |
| External identity provider or SSO | OpenID Connect for identity, OAuth 2.0 for delegated API access |
| Service-to-service | Workload identity or narrowly scoped short-lived credentials |
| Native mobile | System browser for federated sign-in; platform secure storage for credentials |

Prefer a maintained identity provider or well-reviewed library rather than creating cryptographic protocols. For OAuth public clients use authorization code with PKCE, exact registered redirect URIs and appropriate state/nonce validation; avoid implicit and resource-owner password grants. See [RFC 9700](https://www.rfc-editor.org/rfc/rfc9700.html).

## Sessions and credentials

- Use HTTPS throughout authenticated flows. Keep credentials out of URLs and logs.
- If using JWTs, verify signature with an explicit algorithm allowlist and trusted keys, expected issuer and audience, expiry and token purpose. Reject refresh tokens as access tokens. Never trust decoded but unverified claims.
- Keep access tokens short-lived; choose lifetimes based on risk. Store refresh-token state securely, rotate single-use refresh tokens atomically or use an appropriate sender-constrained design, detect replay and revoke the affected session family. Handle simultaneous refresh requests without accepting replay.
- Define logout, password change, account disablement and role-change semantics. A self-contained access token may remain valid until expiry unless the resource server performs a revocation or version check; document that window.
- For a browser SPA, prefer keeping access tokens in memory and using a Secure, HttpOnly refresh cookie with a deliberately selected SameSite policy and narrow domain/path. An HttpOnly cookie does not eliminate CSRF: protect cookie-authenticated state changes with origin validation and suitable CSRF defenses. Cross-origin credentialed requests require a specific origin allowlist. Do not persist bearer or refresh tokens in localStorage by default.
- On mobile, use Keychain/Keystore-backed storage rather than plain preferences or SQLite for credentials. Never embed a confidential client secret in a distributed app.

## Passwords and account recovery

- Prefer Argon2id for new password-hashing implementations. Existing bcrypt systems require reviewed work factors, explicit handling of its input-length limit and an upgrade plan. Use an established implementation and unique salts; never store plaintext or reversibly encrypted passwords.
- Accept long passphrases, support password managers and reject common or compromised passwords. Do not impose periodic resets without evidence of compromise. Apply MFA for privileged accounts and other high-risk flows; prefer phishing-resistant methods where feasible.
- Limit authentication and recovery attempts with shared, bounded state. Avoid account enumeration through messages, status behavior and material timing differences; design lockouts to limit denial-of-service risk.
- Generate recovery and verification secrets using a cryptographically secure random generator. Make them purpose-bound, expiring and single-use; store only protected verifiers (for low-entropy codes use a keyed verifier), cap attempts and rate-limit issuance. Do not reveal whether an account exists.

## Authorization and tenant isolation

```mermaid
flowchart TD
  R[Request] --> I{Valid identity?}
  I -->|No| U[Reject unauthenticated]
  I -->|Yes| A{Allowed action and resource?}
  A -->|No| F[Deny without exposing data]
  A -->|Yes| B[Execute scoped use case]
```

- Deny by default. Explicitly declare public endpoints and authentication requirements on all other routes.
- Enforce role or permission checks at the application boundary; evaluate ownership, workspace membership and resource access in the use case or policy layer. A role alone does not prove access to a specific record.
- Scope reads, writes, lists, exports and background jobs to the authorized tenant. Derive tenant context from verified identity and membership, not a client-supplied ID alone. Treat database row-level security as defense in depth when used.
- Allowlist writable and readable properties by use case. Do not let request fields set privileged roles, tenant ownership or internal flags.
- Return the appropriate 401 or 403; use a consistent 404 policy if revealing a resource's existence would leak information. Follow [REST API conventions](../backend/rest-api.md).

## Reference implementation

[pyauthkit](https://github.com/alonsovndev/python-auth-library) documents JWT rotation, bcrypt, lockout, recovery codes and FastAPI guards. [Open Projects Hub Web](https://github.com/alonsovndev/open-projects-hub-web) documents in-memory access tokens and HttpOnly refresh cookies. These are examples, not audited implementations or mandatory dependencies. Review their actual storage, algorithms, concurrency, revocation and tenant checks before adoption; in-memory security stores are unsuitable for multi-instance enforcement.

Test expired, malformed and wrong-purpose tokens; disabled accounts; replay and logout; missing roles; cross-tenant reads and writes; privilege escalation; and recovery abuse. See [security review](./security-review.md).

Further reading: [OWASP Password Storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) and [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/).
