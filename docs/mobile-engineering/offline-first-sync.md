---
sidebar_position: 3
---

# Offline-first and synchronization

Offline-first means the required user workflows remain usable without connectivity, not merely that the last server response is cached. Define which workflows work offline, how pending changes are displayed and what must wait for server confirmation.

## Local persistence

Use SQLite for durable structured local records and transactions when needed. Expo SQLite is an option; use parameterized statements and explicit, versioned migrations. Store media in appropriate private file storage and keep durable references in the database; coordinate file/database changes and clean orphaned files safely. Small non-sensitive preferences can use a key-value store.

The UI reads from the local repository for offline-first workflows. Local changes and a pending synchronization operation should be committed atomically when remote synchronization is required.

```mermaid
flowchart LR
  U[Mobile UI] --> R[Local repository]
  R --> D[(SQLite)]
  D --> O[Pending operations]
  O --> S[Sync coordinator]
  S --> A[Authorized remote API]
  A --> S
  S --> D
```

For local-only applications, omit the remote API and pending synchronization mechanism.

## Synchronization protocol

1. Generate stable record and operation IDs locally. Commit the local update and outbox entry in one transaction.
2. When connectivity and authentication permit, send pending operations with idempotency keys, expected versions and bounded retries.
3. The server validates authorization and invariants, deduplicates operations and returns durable results or explicit conflicts.
4. Apply confirmed server state and mark acknowledged operations in a local transaction. Preserve pending edits.
5. Pull remote changes with a server-issued cursor or a documented ordered change feed; apply a page and advance its checkpoint atomically.

Use an initial snapshot with a consistent change-feed boundary. Include deletions/tombstones and define retention; if a cursor expires, perform a controlled resync without losing pending local work. Recheck authorization when memberships change. A device clock alone is not a reliable ordering or conflict authority.

## Conflict policy

| Data | Example policy |
| --- | --- |
| Append-only activity | Stable event IDs and deduplication |
| Independently editable fields | Merge only if domain semantics allow |
| Shared mutable record | Optimistic version check, conflict review or explicit merge |
| Critical invariant | Server-authoritative decision; pending state until confirmed |

Last-write-wins is a deliberate policy for low-risk data, not a universal default. Never silently discard meaningful edits. Handle app termination, network changes, expired credentials and revoked access; resume from durable state. Sync on foreground/reconnect and offer a manual retry; background work is opportunistic.

## Remote implementation

Use an existing API with PostgreSQL, or evaluate a managed backend such as Supabase when its capabilities, access control, cost and operational constraints fit. A managed database or realtime notification channel is not an offline synchronization engine. Implement or select a verified sync protocol, enforce server authorization (including row-level policies where applicable), and test multiple devices, duplicate requests and conflicting edits.

Use [distributed delivery and consistency](../distributed-systems/delivery-and-consistency.md) for idempotency and [Expo SQLite](https://docs.expo.dev/versions/latest/sdk/sqlite/) for the installed SDK's capabilities.
