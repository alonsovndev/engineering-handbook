---
sidebar_position: 4
---

# Mobile security and privacy

Apply the [security baseline](../security/README.md) and the relevant [OWASP MASVS](https://mas.owasp.org/MASVS/) controls. Treat a distributed mobile binary and device as untrusted from the backend's perspective.

## Credentials and local data

- Store small sensitive credentials using platform-backed secure storage such as Expo SecureStore where appropriate; do not use ordinary preferences or plaintext SQLite for tokens.
- Keep privileged API keys, signing secrets and database administrative credentials on the server or in controlled CI. Public build-time configuration is visible in the binary.
- SQLite is not encrypted merely because it is app-private. Assess device compromise, backup and data sensitivity; use supported encryption and key management where needed, and test recovery and migrations.
- Define account-switching, logout, revoked access, deletion and backup behavior. Isolate local data by account and prevent another account from accessing pending changes. Explain how unsynchronized edits are handled before deleting them.

## Authentication and network

Use established identity protocols with system-browser authorization and PKCE for public OAuth clients when applicable. Validate deep links, redirect destinations and incoming parameters. Enforce authorization on every protected server operation; a local biometric gate or hidden screen is not server authorization.

Require TLS and certificate verification. Never disable verification to make development endpoints work in production. Evaluate identity pinning against threat model and applicable MASVS requirements, including key rotation and recovery. Scope upload/download authorization and validate files server-side.

## Privacy and permissions

Request only necessary camera, photo, notification, location or other permissions, in context; handle denial gracefully. Keep private media outside shared storage unless the user explicitly exports it. Avoid unnecessary analytics, identifiers, raw records and sensitive images in crash reports. Review platform backup behavior, third-party SDK collection and retention.

Document data collection and deletion, user-facing privacy disclosures, store declarations and applicable obligations. Verify current platform rules before submission. Do not claim compliance from a checklist alone.

See [Expo SecureStore](https://docs.expo.dev/versions/latest/sdk/securestore/) and [authentication guidance](../security/authentication-authorization.md).
