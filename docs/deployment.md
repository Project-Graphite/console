# Deployment

This page describes how Graphite Console is built and run in production.

## Image

`app/Dockerfile` builds the image in two stages on `node:24-slim`. The build stage runs `npm ci`, `npm run build` and `npm prune --omit=dev`. The runtime stage sets `NODE_ENV=production` and starts `node --disable-warning=ExperimentalWarning dist/server/main.js`.

The CI pipeline (`.github/workflows/pipeline.yml`) calls the organisation's reusable pipeline on pushes to `main` and on pull requests. The project is deployed through the platform repository's Deploy workflow.

## Runtime

| Item | Value |
| :--- | :--- |
| Port | `3000` (`PORT`) |
| Health check | `GET /healthz` answers `200` with `ok`. The Dockerfile defines no `HEALTHCHECK`. |
| Privilege | Privileged, with `pid: host`. |
| Public address | https://console.project-graphite.com, behind Cloudflare Access |

## Mounts

| Mount | Purpose |
| :--- | :--- |
| `/var/run/docker.sock` | The Docker Engine API. |
| `DATA_DIR` (`/data`) | `metrics.db`, `access.db`, `alerts.db`. |
| `LOGS_DIR` (`/logs`) | Stored container logs. |
| The host root, through `/proc/1/root` | Applied project files, volume contents and backups. |

## Required configuration

Production needs `APP_URL`, `SESSION_SECRET`, `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, `ACCESS_TEAM` and `ACCESS_AUD`. See [Configuration](configuration.md) for optional features.

## Backups

The console does not run backups itself. It records backup requests and reads results under `var/lib/graphite/backups` on the host. The schedule defaults to every 24 hours at 03:00 UTC, keeping 14 days. See [Features](features.md#backups).

## Alerting from outside

The platform repository's **Uptime** workflow reports an outage that takes the console down. See [Alerts](alerts.md#delivery).
