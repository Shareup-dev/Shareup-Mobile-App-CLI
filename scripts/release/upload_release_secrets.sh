#!/usr/bin/env bash
set -euo pipefail

# Safe release secret upload helper
# - Generates a keystore if one isn't provided
# - Base64-encodes the keystore to a temp file
# - Attempts to upload Action secrets with `gh` (requires repo-admin auth)
# - Pushes a timestamped test tag to trigger CI

REPO="Shareup-dev/Shareup-Mobile-App-CLI"
KEY_PATH="${PWD}/release.keystore"
KEY_ALIAS="shareup_release"

usage() {
  cat <<'USAGE'
Usage: upload_release_secrets.sh [--have-key PATH]

Options:
  --have-key PATH   Use existing keystore at PATH (won't generate a new keystore)
  --repo OWNER/REPO Override repo (default Shareup-dev/Shareup-Mobile-App-CLI)
  -h, --help        Show this help
USAGE
}

while [ $# -gt 0 ]; do
  case "$1" in
    --have-key)
      KEY_PATH="$2"; shift 2;;
    --repo)
      REPO="$2"; shift 2;;
    -h|--help)
      usage; exit 0;;
    *)
      echo "Unknown arg: $1" >&2; usage; exit 2;;
  esac
done

if [ -f "$KEY_PATH" ]; then
  echo "Using existing keystore: $KEY_PATH"
  printf "Enter keystore password: " >&2
  stty -echo; read -r KEY_PASS; stty echo; printf "\n" >&2
else
  printf "No existing keystore found. Generating new keystore at %s\n" "$KEY_PATH"
  printf "Enter a secure password for the new keystore: " >&2
  stty -echo; read -r KEY_PASS; stty echo; printf "\n" >&2
  keytool -genkeypair -keystore "$KEY_PATH" -alias "$KEY_ALIAS" \
    -storepass "$KEY_PASS" -keypass "$KEY_PASS" \
    -dname "CN=ShareUp,OU=Engineering,O=Shareup,L=Unknown,S=Unknown,C=US" \
    -keyalg RSA -keysize 2048 -validity 10000
  echo "Generated keystore at $KEY_PATH"
fi

TMP_BASE64=$(mktemp -t release_keystore.XXXXXX.b64)
trap 'rm -f "$TMP_BASE64"' EXIT
base64 -w0 "$KEY_PATH" > "$TMP_BASE64"
echo "Wrote base64 to $TMP_BASE64"

if ! command -v gh >/dev/null 2>&1; then
  echo "gh CLI not found. Please install and authenticate gh, then re-run this script." >&2
  exit 3
fi

echo "Checking gh auth status..."
if ! gh auth status >/dev/null 2>&1; then
  echo "gh is not authenticated. Run 'gh auth login' as a repo admin and try again." >&2
  exit 4
fi

echo "Attempting to upload secrets to repo $REPO (may fail if account lacks permissions)"
set +e
gh secret set RELEASE_KEYSTORE_BASE64 -R "$REPO" < "$TMP_BASE64"
res1=$?
gh secret set RELEASE_KEYSTORE_PASSWORD --body "$KEY_PASS" -R "$REPO"
res2=$?
gh secret set RELEASE_KEY_ALIAS --body "$KEY_ALIAS" -R "$REPO"
res3=$?
gh secret set RELEASE_KEY_PASSWORD --body "$KEY_PASS" -R "$REPO"
res4=$?
set -e

if [ $res1 -ne 0 ] || [ $res2 -ne 0 ] || [ $res3 -ne 0 ] || [ $res4 -ne 0 ]; then
  echo "One or more gh secret set operations failed. Check that your gh user has admin permissions on $REPO." >&2
  echo "You can add secrets manually in GitHub: Settings → Secrets and variables → Actions." >&2
  exit 5
fi

echo "Secrets uploaded successfully. Creating and pushing test tag to trigger CI."
ts=$(date -u +%Y%m%d%H%M%S)
tag=auto-release-test-$ts
git tag -a "$tag" -m "Test release $tag" || true
git push origin "$tag"

echo "Done. Watch Actions for workflow triggered by tag $tag"
