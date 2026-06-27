#!/usr/bin/env sh

set -e

BACKUP_DIR="backup"
TIMESTAMP=$(date +"%Y%m%d-%H%M%S")
DB_SOURCE=".data/payload.db"
MEDIA_SOURCE="media"
DB_DEST="$BACKUP_DIR/payload-$TIMESTAMP.db"
MEDIA_DEST="$BACKUP_DIR/media-$TIMESTAMP"

mkdir -p "$BACKUP_DIR"

if [ ! -f "$DB_SOURCE" ]; then
  echo "Payload DB not found at $DB_SOURCE"
  exit 1
fi

cp "$DB_SOURCE" "$DB_DEST"

echo "Database backup created: $DB_DEST"

if [ -d "$MEDIA_SOURCE" ]; then
  cp -r "$MEDIA_SOURCE" "$MEDIA_DEST"
  echo "Media backup created: $MEDIA_DEST"
else
  echo "Media directory not found at $MEDIA_SOURCE, skipping media backup."
fi

echo "Backup complete."
