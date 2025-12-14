Clean React Native repository bootstrap
=====================================

Goal
----
Provide a clean, minimal React Native native project (Android/iOS) while keeping the existing JS app code and documentation. This repository will keep `app/` and docs; native directories are removed so teams can bootstrap a fresh native project and avoid old/broken native configs.

What I changed
--------------
- Created branch `clean-rn`.
- Removed old native `android/` and `ios/` directories from the branch to avoid build failures caused by legacy artefacts.
- Added `scripts/bootstrap_new_rn.sh` which bootstraps a fresh RN native project locally and copies `android/` and `ios/` into this repo.

How to restore a working native project locally
----------------------------------------------
1. Ensure you have Node (>=20), Java (JDK 11+), Android SDK and Xcode (macOS) installed.
2. From the repository root run:

```bash
chmod +x scripts/bootstrap_new_rn.sh
./scripts/bootstrap_new_rn.sh
```

3. Install JS deps:

```bash
npm ci --legacy-peer-deps
```

4. Android build (example):

```bash
cd android
./gradlew assembleDebug -x lint
```

Notes and migration tips
------------------------
- Your previous native build artifacts and configuration are available in the backup tarball created before cleanup (`/tmp/shareup-backup-*.tar.gz`). Use it to copy native module configuration (keystore, native manifests, custom gradle snippets) if needed.
- After bootstrapping, you may need to re-integrate native third-party libraries (e.g. custom camera or video modules). Prefer adding them via npm and following their current docs for RN 0.82+.
- Keep README/docs in place; they do NOT change in this cleanup.

If you want, I will now run the bootstrap script here to recreate `android/` and `ios/` locally and attempt a build. Say "run bootstrap" to proceed.
