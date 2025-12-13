#!/usr/bin/env bash
set -euo pipefail

# run_lint_fix.sh — run eslint and auto-fix

if ! command -v npx >/dev/null 2>&1; then
  echo "npx not found. Install Node 20+" >&2
  exit 1
fi

# Run in the ShareupFrontend project
if [ ! -d "ShareupFrontend" ]; then
  echo "ShareupFrontend project not found. Run bootstrap.sh first." >&2
  exit 1
fi

cd ShareupFrontend
npx eslint "app/**" --fix || true
npx prettier --write "app/**" || true

echo "Lint and format complete. Review fixes before commit."
