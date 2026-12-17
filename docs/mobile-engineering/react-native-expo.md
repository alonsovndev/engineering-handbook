---
sidebar_position: 2
---

# React Native and Expo

Prefer React Native with Expo and strict TypeScript for cross-platform projects when the required device APIs and performance can be supported. Choose native Swift or Kotlin, or another established stack, when measured requirements or an existing codebase justify it.

## Toolchain

- Pin a compatible Expo SDK, React Native, React, Node LTS and package manager; commit the lockfile. Use Expo-compatible dependency installation and verify with Expo Doctor.
- Use Expo Router for file-based navigation when it fits; keep route files thin and feature behavior outside routing.
- Use Expo Go for compatible early experiments only. Use a development build for custom native modules, native configuration and representative testing; rebuild when native dependencies change.
- Prefer reviewed Expo modules and config plugins. Choose either generated native projects through reproducible prebuild configuration or explicitly maintained native projects; document which is authoritative.
- Keep Gradle for Android native builds and the supported Xcode toolchain for iOS. Do not apply the backend Maven standard to Android.

## Feature-first layout

```text
src/
  app/                  # Expo Router routes and layouts
  features/
    records/
      domain/           # pure business rules where needed
      application/      # use cases and ports
      infrastructure/   # SQLite, HTTP and native adapters
      components/
      hooks/
  shared/
    components/
    storage/
    network/
    theme/
  composition/
assets/
app.config.ts
```

This is illustrative, not a required folder count. Use the existing [feature-first guidance](../architecture/feature-first.md). Keep platform APIs behind adapters where that improves testability. Avoid web-only UI libraries in native screens; select native-compatible components and shared design tokens.

Use local component state for transient UI, a query cache for server-owned data, and a repository/database for durable local data. Do not copy persistent data into competing global stores. Keep app startup and navigation independent of slow optional network calls.

## Device behavior

Design for permission denial, safe areas, keyboard, accessibility, app background/foreground, orientation and different screen sizes. Use platform-specific implementations where needed; do not force identical behavior. Background scheduling is best-effort and platform-controlled, not a guaranteed periodic worker.

References: [Expo development builds](https://docs.expo.dev/develop/development-builds/introduction/), [Expo documentation](https://docs.expo.dev/) and [React Native documentation](https://reactnative.dev/docs/getting-started).
