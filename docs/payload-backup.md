# Payload CMS Backup

This project uses Payload CMS with a local SQLite database and stores uploaded media in a volume.

## Where data lives

- SQLite database: `.data/payload.db`
- Uploaded media: `media/`
- In Docker Compose, those are persisted in volumes:
  - `blog_data`
  - `blog_media`

## Backup from a local development environment

If you run locally without Docker, just copy the files:

```bash
cp .data/payload.db backup/payload.db
cp -r media backup/media
```

If you want a timestamped backup or a single script to run, use the repository helper:

```bash
chmod +x scripts/backup-payload.sh
./scripts/backup-payload.sh
```

This creates a new timestamped backup under `backup/`, for example:

- `backup/payload-20260627-123456.db`
- `backup/media-20260627-123456`

## Backup when running with Docker Compose

If you use `docker compose up`, Payload data is stored inside the `blog_data` and `blog_media` volumes.

### 1. Backup the SQLite database

```bash
docker compose run --rm web sh -c "cp /app/.data/payload.db /tmp/payload.db"
docker cp $(docker compose ps -q web):/tmp/payload.db ./backup/payload.db
```

Or when the container is already running:

```bash
docker cp $(docker compose ps -q web):/app/.data/payload.db ./backup/payload.db
```

### 2. Backup uploaded media

```bash
docker cp $(docker compose ps -q web):/app/media ./backup/media
```

### 3. Backup both data and media together

```bash
mkdir -p backup
docker cp $(docker compose ps -q web):/app/.data/payload.db backup/payload.db
docker cp $(docker compose ps -q web):/app/media backup/media
```

## Optional: backup only Payload collections

Since Payload is using SQLite here, the safest backup is the whole database file. If you need a collection export, use Payload's REST API or GraphQL endpoints to export data manually.

## Download and restore the latest backup

If you need the latest backup file, use the newest archived file in `backup/`.

For example, to restore the latest database backup:

```bash
cp backup/$(ls -1 backup/payload-*.db | sort | tail -n 1) .data/payload.db
```

To restore the latest media backup:

```bash
LATEST_MEDIA=$(ls -1 backup/media-* | sort | tail -n 1)
rm -rf media
cp -r "$LATEST_MEDIA" media
```

To restore both data and media from the latest backups:

```bash
mkdir -p .data
cp backup/$(ls -1 backup/payload-*.db | sort | tail -n 1) .data/payload.db
rm -rf media
cp -r "$(ls -1 backup/media-* | sort | tail -n 1)" media
```

## Restore from backup

To restore the app from a specific backup, stop the app and replace the current files inside `.data` and `media`:

```bash
cp backup/payload.db .data/payload.db
rm -rf media && cp -r backup/media media
```

Or with Docker:

```bash
docker compose down
docker cp ./backup/payload.db $(docker compose ps -q web):/app/.data/payload.db
# if restoring media:
# docker cp ./backup/media $(docker compose ps -q web):/app/media
```

## Notes

- `PAYLOAD_DATABASE_URI` in `.env.local` controls the SQLite file location.
- If you change the database location, back up the file from that new path instead.
- Keep backups outside the project tree to avoid accidental deletion.
