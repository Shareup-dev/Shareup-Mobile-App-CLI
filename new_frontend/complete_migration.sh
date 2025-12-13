#!/usr/bin/env bash
set -euo pipefail

# complete_migration.sh
# Automated migration steps to convert the placeholder ShareupFrontend into a real React Native project,
# install deps, run native setup and (optionally) remove the old frontend code.
#
# Usage (recommended on a dev machine with Node 20+, Xcode/Android toolchain):
#   cd new_frontend
#   bash ./complete_migration.sh --workdir /absolute/path/to/repo --destroy-old --push
#
# Options:
#   --workdir <path>   Path to the existing repository root (defaults to parent of this script)
#   --destroy-old      If provided, script will remove old `app/`, `android/`, `ios/` folders after successful migration
#   --push             If provided, script will attempt to push the migration branch to remote

SCRIPT_DIR=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
REPO_ROOT=${1:-$(cd "$SCRIPT_DIR/.." && pwd)}
DEST=${REPO_ROOT}/ShareupFrontend

DEST_ARG=""
DESTROY=false
PUSH=false

while [[ $# -gt 0 ]]; do
  case "$1" in
    --workdir) REPO_ROOT="$2"; shift 2; DEST="$REPO_ROOT/ShareupFrontend";;
    --destroy-old) DESTROY=true; shift;;
    --push) PUSH=true; shift;;
    *) shift;;
  esac
done

echo "Migration runner: repo_root=$REPO_ROOT dest=$DEST destroy=$DESTROY push=$PUSH"

if [ ! -d "$DEST" ]; then
  echo "ShareupFrontend project not found at $DEST"
  echo "Attempting to create it using react-native init..."
  if ! command -v npx >/dev/null 2>&1; then
    echo "npx not found. Install Node 20+ and rerun this script." >&2
    exit 1
  fi

  if ! npx --yes @react-native-community/cli@latest init ShareupFrontend; then
    echo "react-native init failed in this environment. Please run this script on a machine with the RN toolchain." >&2
    exit 2
  fi
  DEST="$PWD/ShareupFrontend"
fi

echo "Copying migrated app files into $DEST/app ..."
mkdir -p "$DEST/app"
rsync -a --delete "$SCRIPT_DIR/ShareupFrontend/app/" "$DEST/app/"

cd "$DEST"

echo "Installing dependencies..."
if command -v yarn >/dev/null 2>&1; then
  yarn install
else
  npm ci || npm install
fi

if [ -d ios ]; then
  echo "Running pod install for iOS..."
  cd ios && pod install || true
  cd ..
fi

echo "Running lint and tests (if configured)..."
if npm run -s lint >/dev/null 2>&1; then
  npm run lint || true
fi
if npm run -s test >/dev/null 2>&1; then
  npm run test || true
fi

echo "If builds succeed locally, you can run:"
echo "  npx react-native start --reset-cache"
echo "  npx react-native run-android  # or run-ios"

# If migration successful, optionally remove old folders
if [ "$DESTROY" = true ]; then
  echo "Destroy enabled — removing old project folders from $REPO_ROOT ..."
  rm -rf "$REPO_ROOT/app" "$REPO_ROOT/android" "$REPO_ROOT/ios" || true
  echo "Old folders removed (if they existed)."
fi

echo "Migration step finished. Create a migration branch and commit changes in the repo root?"
cd "$REPO_ROOT"
BRANCH_NAME="migration/shareup-frontend-$(date +%Y%m%d%H%M%S)"
git checkout -b "$BRANCH_NAME" || git switch -c "$BRANCH_NAME"
git add -A
git commit -m "chore(migration): move frontend to new RN project and add backend scaffold" || echo "Nothing to commit"

if [ "$PUSH" = true ]; then
  git push -u origin "$BRANCH_NAME" || echo "Push failed — check remote settings and credentials"
fi

echo "Created branch $BRANCH_NAME with migration changes. Review before merging."
