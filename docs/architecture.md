# Architecture

Graphite Console is a single Node server that serves a React page, reads Docker and the host, and stores history in SQLite.

![The console container and what it talks to](images/architecture.png)

## Components

| Component | Technology | Responsibility |
| :--- | :--- | :--- |
| Server (`app/src/server/main.ts`) | Node 24, `node:http`, `ws` | Serves `/api/`, `/ws/`, `/open/`, `/auth/`, `/healthz` and the built page. |
| Page (`app/src/web/`) | React, MUI, `@project-graphite/ui`, Vite, Tailwind | Renders every screen. |
| Terminals | xterm.js, WebSocket, Docker exec | Container terminals and the host shell. |
| Stores | SQLite (`node:sqlite`) | Metrics, access and alerts. |
| Secret store | AES-256-GCM | Project secrets with every version. |
| Docker client | Docker Engine API over a Unix socket | Containers, images, volumes, networks, logs, exec and disk usage. |

## Data sources

| Source | Used for |
| :--- | :--- |
| Docker Engine API over `DOCKER_SOCKET` | Containers, images, volumes, networks, logs, exec sessions, disk usage. |
| `/proc` | Host CPU, memory, swap and disk. |
| `HOST_ROOT` (`/proc/1/root`) | Each project's applied `compose.yaml` and values, volume contents and backup files. |
| GitHub | Sign-in, organisation roles and members, the handbook, platform releases and alert issues. |
| Sablier (`SABLIER_URL`) | Waking a sleeping project. |
| The Hub | Readiness and request metrics for the Hub alert rules. |

## Storage

| Store | Holds |
| :--- | :--- |
| `metrics.db` in `DATA_DIR` | 30 days of per-minute usage history for the host and every container. |
| `access.db` in `DATA_DIR` | Each member's access scopes and last sign-in. |
| `alerts.db` in `DATA_DIR` | Alert history (30 days) and the alert rules. |
| The secret store | Project secrets, encrypted with AES-256-GCM, with every version. |
| `LOGS_DIR` | Stored container logs, kept `LOGS_KEEP_DAYS` days. |

## Data flow

1. The browser reaches the server through Cloudflare Access.
2. The server verifies the Access token, then the GitHub session.
3. The server samples the host and every container every second and refreshes the container list every 5 seconds.
4. Per-minute samples go to `metrics.db`. Container logs go to `LOGS_DIR`.
5. The alert engine evaluates the rules against the samples and delivers alerts to GitHub and email.
6. The page reads state from `/api/` and live updates from `/api/live`.

## Host shell

The host shell is an exec into the console's own container that runs `nsenter` into the host's PID 1. That is why the container runs privileged with `pid: host`.

## Redeploy hints

When a secret changes after a project was last deployed, the console lists the changes as a redeploy reason on the Overview and the project page.
