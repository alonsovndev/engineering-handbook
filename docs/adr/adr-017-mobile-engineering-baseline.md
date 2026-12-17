# ADR-017: React Native and Expo mobile baseline

- **Status**: Accepted
- **Accepted on**: 2026-12-17
- **Date**: 2026-12-17

## Context

Mobile applications need platform-specific development, local data protection, intermittent-network behavior and signed release workflows. The public mobile template is currently a placeholder.

## Decision

Use [mobile engineering standards](../mobile-engineering/README.md) for new cross-platform applications where appropriate. Prefer React Native, Expo and TypeScript; use development builds for native capabilities and representative verification. Use SQLite for durable structured local data when needed, and require an explicit recoverable synchronization protocol only for shared offline-capable applications. Local-only apps need no backend. Apply platform security, device testing and controlled signed releases. Native alternatives, remote backend selection, EAS and OTA delivery remain project-specific decisions.

## Consequences

- Shared tooling and feature organization across mobile projects.
- Device testing, native compatibility and offline recovery require dedicated effort.
- A working template must be implemented and verified separately.

## Alternatives considered

1. Native-only by default: full platform control but greater duplication for cross-platform projects.
2. Web-only by default: lower distribution complexity but may not meet native device or offline requirements.
3. React Native with Expo where suitable: selected proposal, preserving native escape hatches.
