#!/usr/bin/env bash
set -euo pipefail
TS=$(date +%Y%m%d-%H%M%S)
BACKUP_DIR="cleanup/removed/$TS"
mkdir -p "$BACKUP_DIR"

if [ -d "app/Contexts" ]; then
  echo "Backing up app/Contexts -> $BACKUP_DIR/Contexts"
  mv "app/Contexts" "$BACKUP_DIR/Contexts"
  echo "Moved app/Contexts to $BACKUP_DIR/Contexts"
else
  echo "No app/Contexts directory found"
fi

echo "Cleanup script completed. If you want to permanently delete the backup, remove $BACKUP_DIR." 
