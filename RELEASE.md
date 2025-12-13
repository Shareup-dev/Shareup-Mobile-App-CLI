# Release Instructions

This document describes how to create a release locally and via CI.

1) Verify tests and lint pass

```bash
yarn install
yarn lint
yarn test
```

2) Tag the release (already created for migration):

```bash
git tag -a v1.0.0-migration -m "v1.0.0-migration: finalized frontend migration and cleanup"
git push origin v1.0.0-migration
```

3) Create a GitHub Release from the tag (local alternative to CI)

```bash
awk '/## \[v1.0.0-migration\]/,/^## \[/{print}' CHANGELOG.md > release_notes.md
gh release create v1.0.0-migration --notes-file release_notes.md
```

4) Build artifacts (optional) and upload to Release

- Android: `cd android && ./gradlew assembleRelease` or use `fastlane android assemble_debug`
- iOS: build with Xcode or use `fastlane ios build_simulator` for simulator builds

5) CI will create a Release automatically when the tag is pushed (see `.github/workflows/release.yml`).

Notes:
- Replace placeholders in `fastlane/Appfile` with your app identifiers and Apple ID before using Fastlane.
 - Replace placeholders in `fastlane/Appfile` with your app identifiers and Apple ID before using Fastlane.
 - Add `GH_PAT`, keystore, and Apple credentials to GitHub Secrets for full CI automation.

Required repository secrets for automated publish workflows (set in GitHub Settings → Secrets):

 - `ANDROID_KEYSTORE_BASE64` — base64-encoded keystore file (used by Fastlane/gradle)
 - `ANDROID_KEYSTORE_PASSWORD`
 - `ANDROID_KEY_ALIAS`
 - `ANDROID_KEY_PASSWORD`
 - `FASTLANE_USER` — Apple developer account email
 - `FASTLANE_APPLE_APPLICATION_SPECIFIC_PASSWORD` — app-specific password for uploading
 - `MATCH_PASSWORD` — if using `match` to manage certificates

How to add the keystore (example):

 ```bash
 # base64 encode keystore
 base64 my-release-key.jks > keystore.base64
 # copy the contents and add to GitHub Secrets as ANDROID_KEYSTORE_BASE64
 ```

Triggering full publish (example):

 ```bash
 git tag -a v1.0.0 -m "release v1.0.0"
 git push origin v1.0.0
 # GitHub Actions publish.yml will run and attempt to publish when secrets are configured
 ```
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
