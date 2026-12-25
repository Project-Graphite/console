# Configuration

The Graphite Console server is configured through environment variables read in `app/src/server/config.ts`.

Variables marked required stop the server with `<NAME> is required` when they are missing. This page lists names and defaults only. Values never belong in the repository.

## Required

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `APP_URL` | URL | none | The public URL, for example `https://console.project-graphite.com`. |
| `SESSION_SECRET` | string | none | Protects the session cookie. Use 32 or more random bytes. |
| `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | string | none | The GitHub OAuth app for sign-in, owned by the organisation. Not required when `DEV_LOGIN` is set. |
| `ACCESS_TEAM`, `ACCESS_AUD` | string | none | The Cloudflare Zero Trust team name and the Access application's audience tag. Required when `NODE_ENV=production`. |

## Optional

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `PORT` | number | `3000` | Listening port. |
| `GITHUB_ORG` | string | `Project-Graphite` | The organisation whose members may sign in. |
| `DOCS_REPO` | string | `project-graphite/docs` | The repository the handbook is read from. |
| `ALERTS_TOKEN` | string | none | Opens and closes alert issues. |
| `ALERTS_REPO` | string | `project-graphite/platform` | The repository that receives alert issues. |
| `SMTP_URL`, `ALERTS_EMAIL`, `ALERTS_FROM` | string | none | Alert email transport, recipient and sender. |
| `DOCKER_SOCKET` | path | `/var/run/docker.sock` | The Docker socket. |
| `HOST_ROOT` | path | `/proc/1/root` | The host's filesystem as seen from the container. |
| `DATA_DIR` | path | `/data` | The SQLite databases. |
| `LOGS_DIR` | path | `/logs` | Stored container logs. |
| `LOGS_KEEP_DAYS` | number | `7` | How long stored logs are kept. |
| `SABLIER_URL` | URL | `http://sablier:10000` | The service that wakes sleeping projects. |
| `SSH_TARGET` | string | `ubuntu@localhost` | The SSH target shown to owners. |
| `SECRETS_KEY` | string | none | The key for the secret store. Without it the store answers 503. |
| `DEPLOY_REPORT_SECRET` | string | none | Signs requests to the Hub. Without it the Hub alert rules do not run. |
| `GRAPHITE_HOME` | path | `/srv/graphite` | Where applied project files live on the host. |
| `PLATFORM_REPO` | string | `project-graphite/platform` | The repository releases are written to. |
| `PLATFORM_APP_CLIENT_ID`, `PLATFORM_APP_PRIVATE_KEY` | string | none | The platform GitHub App. Both are needed for the Release panel and the handbook. |
| `NODE_ENV` | string | none | `production` turns on Cloudflare Access verification and the WebSocket origin check, and ignores `DEV_LOGIN`. |

## Development only

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `DEV_LOGIN` | string | none | The user's login. Replaces GitHub sign-in and Cloudflare Access. Ignored in production. |
| `DEV_ROLE` | string | owner | `member` shows a member's view. |
| `CONSOLE_ORIGIN` | URL | `http://localhost:3000` | For the Vite dev server: where to proxy `/api`, `/auth`, `/open` and `/ws`. |

## Files

| Path | Location | Holds |
| :--- | :--- | :--- |
| `metrics.db`, `access.db`, `alerts.db` | `DATA_DIR` | Usage history, access scopes, alerts and rules. |
| Stored logs | `LOGS_DIR` | Container logs. |
| Backups and `.schedule.json` | `var/lib/graphite/backups` under `HOST_ROOT` | Backup archives and the schedule. |
