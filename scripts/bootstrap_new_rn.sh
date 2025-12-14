#!/usr/bin/env bash
set -euo pipefail

# Bootstrap a fresh React Native android/ios native projects locally
# Usage: ./scripts/bootstrap_new_rn.sh

ROOT=$(cd "$(dirname "$0")/.." && pwd)
TMPDIR="$ROOT/.rn_tmp"
RN_VERSION="0.82.1"

if ! command -v npx >/dev/null 2>&1; then
  echo "npx is required. Install Node/npm or run this script on a machine with npx."
  exit 1
fi

echo "Creating temporary RN project (this may take a few minutes)..."
npx react-native@${RN_VERSION} init TempRNProject --version ${RN_VERSION} --directory "$TMPDIR"

echo "Copying native projects into repository..."
cp -a "$TMPDIR/android" "$ROOT/android"
cp -a "$TMPDIR/ios" "$ROOT/ios"

echo "Cleaning up temporary files..."
rm -rf "$TMPDIR"

echo "Done. You should now:"
echo "  1) Inspect and merge any native config you need (AndroidManifest, Info.plist, gradle settings)."
echo "  2) Copy or merge native third-party module setup from backup if needed (see /tmp/shareup-backup-*.tar.gz)."
echo "  3) Run: npm ci --legacy-peer-deps"
echo "  4) For Android: cd android && ./gradlew assembleDebug -x lint"

exit 0
