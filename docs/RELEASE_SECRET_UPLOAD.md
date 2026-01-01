# Release keystore secret upload

This doc explains how to upload the Android release keystore to GitHub Actions secrets.

Recommended: run the helper script `scripts/release/upload_release_secrets.sh` from a machine
where `gh` is authenticated as a repo admin.

Manual steps (GitHub UI):

1. Go to <https://github.com/Shareup-dev/Shareup-Mobile-App-CLI>
2. Settings → Secrets and variables → Actions → New repository secret
3. Add these secrets:
   - `RELEASE_KEYSTORE_BASE64`: base64 content of your keystore file (one-line)
   - `RELEASE_KEYSTORE_PASSWORD`: keystore password
   - `RELEASE_KEY_ALIAS`: key alias (e.g. `shareup_release`)
   - `RELEASE_KEY_PASSWORD`: key password (often same as keystore password)

How to create `release_keystore.b64` locally:

```bash
# from the folder with release.keystore
base64 -w0 release.keystore > release_keystore.b64
# open release_keystore.b64 and copy/paste into the GitHub UI value field
```

After secrets are set, push a test tag to trigger CI:

```bash
ts=$(date -u +%Y%m%d%H%M%S)
tag=auto-release-test-$ts
git tag -a "$tag" -m "test $tag"
git push origin "$tag"
```

If you want me to monitor the Actions run and fetch artifacts, either run the helper script on a machine with `gh` or add the secrets via UI and tell me to watch the run.
