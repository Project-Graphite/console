# Configuration

The server reads these environment variables in `app/src/server/config.ts`. This page lists names and defaults only.

## Required

| Name | What it is |
| :--- | :--- |
| `APP_URL` | the public URL, for example `https://console.project-graphite.com` |
| `SESSION_SECRET` | protects the session cookie; 32 or more random bytes |
| `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | the GitHub OAuth app for sign-in, owned by the organisation |
| `ACCESS_TEAM`, `ACCESS_AUD` | the Cloudflare Zero Trust team name and the Access application's audience tag; required in production |

## Optional

| Name | Default | What it is |
| :--- | :--- | :--- |
| `PORT` | `3000` | listening port |
| `GITHUB_ORG` | `Project-Graphite` | the organisation whose members may sign in |
| `DOCS_REPO` | `project-graphite/docs` | where the handbook is read from |
| `ALERTS_TOKEN` | none | opens and closes alert issues |
| `ALERTS_REPO` | `project-graphite/platform` | where alert issues go |
| `SMTP_URL`, `ALERTS_EMAIL`, `ALERTS_FROM` | none | alert email |
| `DOCKER_SOCKET` | `/var/run/docker.sock` | the Docker socket |
| `HOST_ROOT` | `/proc/1/root` | the host's filesystem as seen from the container |
| `DATA_DIR` | `/data` | the SQLite databases |
| `LOGS_DIR`, `LOGS_KEEP_DAYS` | `/logs`, `7` | stored container logs and how long they are kept |
| `SABLIER_URL` | `http://sablier:10000` | the service that wakes sleeping projects |
| `SSH_TARGET` | `ubuntu@localhost` | the SSH target shown to owners |
| `SECRETS_KEY` | none | the key for the secret store; without it the store answers 503 |
| `GRAPHITE_HOME` | `/srv/graphite` | where applied project files live on the host |
| `PLATFORM_REPO` | `project-graphite/platform` | the repository releases are written to |
| `PLATFORM_APP_CLIENT_ID`, `PLATFORM_APP_PRIVATE_KEY` | none | the platform GitHub App, needed for the Release panel |

## Development only

| Name | What it is |
| :--- | :--- |
| `DEV_LOGIN` | the user's login; replaces GitHub sign-in and Cloudflare Access |
| `DEV_ROLE` | `member` to see a member's view |
| `CONSOLE_ORIGIN` | for the Vite dev server: where to proxy `/api`, `/auth`, `/open` and `/ws` |
