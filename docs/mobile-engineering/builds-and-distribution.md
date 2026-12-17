---
sidebar_position: 6
---

# Builds and distribution

Mobile releases have two independent compatibility boundaries: the installed native binary and the application's data/API contracts. A Git merge is not authorization to publish a store build or over-the-air update.

## Build profiles

| Profile | Purpose |
| --- | --- |
| Development | Debuggable development client with required native modules |
| Preview/internal | Installable candidate for controlled device testing |
| Production | Signed artifact intended for store distribution |

Use Expo Application Services (EAS) when useful, or reproducible local/native CI builds. Record source SHA, dependency lockfile, toolchain, app version, platform build number, signing identity, runtime version where applicable and artifact identifier. Keep signing material and publishing permissions scoped and protected. Document recovery and rotation procedures.

For Android, APKs are suitable for controlled direct installation; use an Android App Bundle for normal Google Play release workflows. For iOS, use the appropriate provisioning and TestFlight/App Store workflow. Verify current account, platform, target SDK, review and privacy requirements directly with the store before release.

## Release process

1. Validate the exact release candidate on supported devices and confirm server/API and local-schema compatibility.
2. Build and sign from the approved revision. Record checksums or provider artifact IDs; keep production credentials out of untrusted PR jobs.
3. Distribute to the selected internal/beta track and verify installation, upgrades, critical workflows and crash telemetry.
4. Obtain explicit release approval; promote the verified artifact through the store's supported rollout mechanism when possible.
5. Monitor crashes, failed upgrades, synchronization and user impact. Pause rollout or fix forward when necessary.

Use the [controlled release policy](../ci-cd/release-pipeline.md). Store submission is not equivalent to review approval or public availability. Keep the backend compatible with older installed clients during an agreed support window.

## Over-the-air updates

Expo Updates/EAS Update is optional. Use a compatible runtime version and explicit preview/production channels. Native library, permission or native configuration changes require a compatible new binary rather than an incompatible JavaScript-only update. Test against the intended runtime and data schema before promotion; respect store policies. Protect update publishing credentials and consider supported update signing controls.

An OTA rollback is not a database rollback. A store rollback cannot reliably downgrade already installed apps. Plan forward-compatible migrations, safe feature disablement and a fix-forward release; test recovery from incompatible updates and retained pending operations.

References: [Expo build setup](https://docs.expo.dev/build/setup/), [runtime versions](https://docs.expo.dev/eas-update/runtime-versions/), [update deployment](https://docs.expo.dev/eas-update/deployment/), [Google Play Console Help](https://support.google.com/googleplay/android-developer/) and [App Store Connect Help](https://developer.apple.com/help/app-store-connect/).
