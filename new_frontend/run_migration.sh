#!/usr/bin/env bash
set -euo pipefail

# run_migration.sh
# Usage: Run this from /workspaces/Shareup-Mobile-App-CLI/new_frontend after you've run ./bootstrap.sh

if [ ! -d "ShareupFrontend" ]; then
  echo "ShareupFrontend project not found. Run ./bootstrap.sh first to create the new RN app." >&2
  exit 1
fi

echo "Running migration helper to copy components, screens and assets into ShareupFrontend/app ..."
node migrate_components.js ..

echo "Migration complete. Review migration-report.json inside new_frontend and then open ShareupFrontend in your editor." 
