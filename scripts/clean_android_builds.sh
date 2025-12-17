#!/usr/bin/env bash
# Lists large Android build output directories and prints safe deletion commands.
# This script does NOT delete anything by default; it only shows suggestions.
# Usage: ./clean_android_builds.sh
set -euo pipefail
REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
declare -a DIRS=(
  "$REPO_ROOT/android/.gradle"
  "$REPO_ROOT/android/app/build"
  "$REPO_ROOT/android/build"
  "$REPO_ROOT/android/.cxx"
  "$REPO_ROOT/node_modules"
)
echo "Scanning common build directories (sizes):"
for d in "${DIRS[@]}"; do
  if [ -d "$d" ]; then
    du -sh "$d" || true
  else
    echo "Not found: $d"
  fi
done

cat <<'EOF'

To remove a directory, run (example):
rm -rf android/app/build

If you want an automated interactive cleaner, run with: (UNSAFE - confirm before running)
# ./clean_android_builds.sh --delete

EOF

if [ "${1:-}" = "--delete" ]; then
  echo "--delete flag provided; prompting for final confirmation"
  read -p "Type YES to permanently delete listed build dirs: " CONF
  if [ "$CONF" = "YES" ]; then
    for d in "${DIRS[@]}"; do
      if [ -d "$d" ]; then
        echo "Deleting $d"
        rm -rf "$d"
      fi
    done
    echo "Deletion complete. Consider running 'git clean -fdx' only if you know what you're removing."
  else
    echo "Aborted by user"
  fi
fi
