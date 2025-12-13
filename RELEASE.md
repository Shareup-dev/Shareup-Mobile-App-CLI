# Release & CI Guide

This document explains how releases are created and how to configure CI for building the app.

1) GitHub Actions
- `ci.yml` — runs on push/PR for `main`: runs lint, prettier, and tests, plus Android/iOS builds.
- `release.yml` — runs when a `v*` tag is pushed: runs lint/tests, builds Android assembleRelease and iOS simulator build (macOS runner), uploads APK artifact, and creates a GitHub Release.

2) Signing and Secrets
- For Android signing (uploadable signed APK/AAB) add these repository secrets:
  - `ANDROID_KEYSTORE_BASE64` — base64 of keystore file
  - `ANDROID_KEYSTORE_PASSWORD`
  - `ANDROID_KEY_ALIAS`
  - `ANDROID_KEY_PASSWORD`

- For iOS code signing add these secrets and set up certificates/profiles:
  - `IOS_CERT_BASE64`
  - `IOS_CERT_PASSWORD`
  - `MATCH_PASSWORD` (if using match)

3) Fastlane
- A minimal `fastlane/Fastfile` is provided. Configure your environment and use `fastlane android build_release` locally or in CI.

4) Creating a GitHub Release (manual)
- Tag a commit locally and push, for example:
```bash
git tag -a v1.0.0-migration -m "v1.0.0-migration"
git push origin v1.0.0-migration
```
The `release.yml` workflow will run and create a release.

5) Recommended CI runners
- Use macOS runner for iOS builds and signing steps.
- Use ubuntu-latest for Android builds, with JDK 11.
