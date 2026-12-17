---
sidebar_position: 5
---

# Testing and performance

Follow the [testing strategy](../testing/strategy.md) and applicable [80% line coverage gate](../testing/coverage-gate.md). Coverage of TypeScript does not demonstrate native behavior or device compatibility.

## Test layers

| Layer | Starting point |
| --- | --- |
| Unit | Jest with an Expo-compatible preset, pure domain and synchronization tests |
| Component | React Native Testing Library, accessible user interactions |
| Integration | Real disposable SQLite databases, migrations, repository and API contracts |
| Device end-to-end | Maestro or Detox when compatible with the chosen build and CI |
| Release smoke | Installed signed candidate on supported real devices |

Mock native interfaces in unit tests where required, but test actual storage, permissions, media, notifications and network behavior on a device or emulator. Playwright remains useful for web builds, not as proof of native correctness.

## Offline and lifecycle scenarios

Exercise airplane mode, intermittent network, duplicate and reordered operations, competing device changes, expired credentials, account switching, interrupted writes and process termination. Test upgrading a database containing realistic older-version data and unsynchronized operations. Verify migrations are recoverable and no user data is silently discarded.

Test fresh install, low storage, permission denial, foreground/background transitions and critical workflows on representative Android and iOS versions where supported. Verify VoiceOver/TalkBack, text scaling, contrast and touch targets.

## Performance

Measure startup, navigation responsiveness, scrolling, JS/native memory, battery and network use on representative lower-end hardware. Virtualize large lists, resize images appropriately, bound concurrency and move expensive work away from the UI execution path when needed. For image processing, test actual memory pressure and output quality; do not assume simulator success is sufficient.

Capture release/build identity and redacted crash/error telemetry with Sentry where appropriate; follow [monitoring selection](../observability/monitoring-platforms.md). Do not collect sensitive content simply to debug a crash.

Document commands for install, lint, type-check, tests and native build verification. Match CI and local gates; platform-specific jobs may require Android SDK or macOS/Xcode runners.
