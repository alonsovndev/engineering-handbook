---
sidebar_position: 1
---

# Mobile engineering

Build mobile applications for real device conditions: intermittent connectivity, process termination, restricted background execution, limited storage and platform-specific permissions.

The accepted [ADR-017](../adr/adr-017-mobile-engineering-baseline.md) selects React Native with Expo and TypeScript as the starting point for new cross-platform applications when suitable. Native development remains an alternative for demonstrated platform requirements.

| Guide | Covers |
| --- | --- |
| [React Native and Expo](./react-native-expo.md) | Toolchain, architecture, navigation, native capabilities |
| [Offline-first and synchronization](./offline-first-sync.md) | SQLite, local writes, sync outbox, conflicts and recovery |
| [Mobile security and privacy](./security-and-privacy.md) | Credentials, local data, permissions and API authorization |
| [Testing and performance](./testing-and-performance.md) | Unit, component, device and upgrade testing |
| [Builds and distribution](./builds-and-distribution.md) | Signing, Android/iOS stores, EAS, OTA updates and release controls |

## Select persistence by requirement

| Application | Starting point |
| --- | --- |
| Connected application | API with an appropriate cache and explicit offline behavior |
| Private local utility | Local files or SQLite, no backend unless required |
| Shared offline-capable application | SQLite plus a scoped synchronization API or managed backend |
| Native-heavy media or device integration | Expo development build; evaluate native modules or native-only implementation |

Do not require accounts, cloud synchronization or a backend for purely local applications. Choose Android, iOS or both according to actual users and test every supported platform.

The [React Native template](https://github.com/alonsovndev/template-react-native) currently contains a README and license only. It is not a working starter; its implementation is tracked separately in the [implementation backlog](../ecosystem/implementation-backlog.md).
