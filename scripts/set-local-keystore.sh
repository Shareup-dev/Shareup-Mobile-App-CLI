#!/usr/bin/env bash
set -euo pipefail

# Usage: ./scripts/set-local-keystore.sh <PASSWORD>
# This script will safely add or update the local keystore password properties
# in android/gradle.properties for local development only. It will also mark
# the file as assume-unchanged in git to avoid accidental commits.

if [ "$#" -lt 1 ]; then
  echo "Usage: $0 <MYAPP_UPLOAD_STORE_PASSWORD> [MYAPP_UPLOAD_KEY_PASSWORD]"
  exit 1
fi

STORE_PASS="$1"
KEY_PASS="${2:-$1}"

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
GRADLE_PROPS="$ROOT_DIR/android/gradle.properties"

if [ ! -f "$GRADLE_PROPS" ]; then
  echo "Cannot find $GRADLE_PROPS"
  exit 1
fi

# Backup if not present
BACKUP="$GRADLE_PROPS.bak"
if [ ! -f "$BACKUP" ]; then
  cp "$GRADLE_PROPS" "$BACKUP"
  echo "Backup created at $BACKUP"
fi

echo "Setting local keystore passwords in $GRADLE_PROPS (local only)"

# Helper to replace or append a property
set_or_append() {
  local file="$1" key="$2" value="$3"
  if grep -qE "^${key}=" "$file"; then
    # replace existing line
    sed -i.bak -E "s#^${key}=.*#${key}=${value}#" "$file"
  else
    echo "${key}=${value}" >> "$file"
  fi
}

set_or_append "$GRADLE_PROPS" "MYAPP_UPLOAD_STORE_PASSWORD" "$STORE_PASS"
set_or_append "$GRADLE_PROPS" "MYAPP_UPLOAD_KEY_PASSWORD" "$KEY_PASS"

echo "Passwords written. Marking $GRADLE_PROPS as assume-unchanged in git to avoid accidental commits."

# Mark assume-unchanged so local changes are not accidentally committed.
if git ls-files --error-unmatch "$GRADLE_PROPS" > /dev/null 2>&1; then
  git update-index --assume-unchanged "$GRADLE_PROPS" || true
  echo "git update-index --assume-unchanged applied to $GRADLE_PROPS"
else
  echo "$GRADLE_PROPS not tracked by git; no assume-unchanged applied"
fi

echo "Done. To undo the assume-unchanged: git update-index --no-assume-unchanged android/gradle.properties"
