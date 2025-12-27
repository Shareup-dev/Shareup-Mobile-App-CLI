## Release keystore handling (automated)

This project supports an automated local release build flow for development/testing. Key points:

- If a production keystore is provided via Gradle project properties, it will be used:
  - `-PreleaseStoreFile=/path/to/keystore` 
  - `-PreleaseStorePassword=...`
  - `-PreleaseKeyAlias=...`
  - `-PreleaseKeyPassword=...`

- If no Gradle properties are provided, the build will look for `android/app/release.keystore` and use it.
  The automation will generate a local `release.keystore` when requested for convenience. **This file is not committed** and is ignored by `.gitignore`.

- If neither a release keystore nor properties are available, the build falls back to the debug keystore to allow CI/local builds.

Artifacts produced by the automated run are located at:

- `android/app/build/outputs/bundle/release/app-release.aab`
- `android/app/build/outputs/apk/release/app-release.apk`

Current automated release:

- Tag: `auto-release-20251225-1153` (released to GitHub). This release was built and signed with a locally-generated `release.keystore` for testing — it is not signed with your production Play Store keystore.

If you want a Play-Store-ready release, provide your production keystore via Gradle properties or configure your CI to inject the keystore securely; then rebuild using the instructions above.

Security notes:
- Do NOT commit production keystore or passwords to VCS. Use CI secrets or protected storage for Play Store signing.
- To produce Play Store–ready artifacts, provide your production keystore via Gradle properties or configure your CI to inject the keystore securely.

Example local build using generated `release.keystore` (no commit):

```bash
# generate a local release keystore (optional - the agent can do this automatically)
cd android/app
keytool -genkeypair -v -keystore release.keystore -storepass android -alias release -keypass android -dname "CN=ShareUp Release,O=ShareUp,C=US" -keyalg RSA -keysize 2048 -validity 10000

# build signed artifacts
cd ../
./gradlew clean assembleRelease bundleRelease
```

If you want to publish artifacts to GitHub Releases, use the `gh` CLI or your CI pipeline to upload the files above.
