# HTTP and WebSocket interface

The Graphite Console server exposes JSON routes under `/api/`, WebSocket routes under `/ws/`, a port proxy under `/open/`, sign-in routes under `/auth/` and a health route.

Every route except `/healthz` and `/auth/*` requires a signed-in user. Unauthenticated `/api/` requests receive `401`. Unauthenticated page requests redirect to `/auth/login`. Non-GET requests under `/api/` must be same-origin, otherwise the server answers `403`. Errors are returned with the status and a plain message.

## Access levels

| Level | Meaning |
| :--- | :--- |
| Anyone | No sign-in. |
| Member | Any signed-in organisation member. |
| Project | The `project:<slug>` scope of the container's project. |
| Secrets | The `secrets:<slug>` scope. |
| Images | The `area:images` scope. |
| Shell | The `area:shell` scope (root mode needs an owner). |
| Owner | An organisation owner. |

Project, Secrets, Images and Shell routes also accept `*` and owners. See [Access](../access.md).

## Routes

| Method | Path | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/healthz` | Anyone | Answers `200` with `ok`. |
| `GET` | `/auth/login`, `/auth/callback`, `/auth/logout` | Anyone | GitHub sign-in flow (not served when `DEV_LOGIN` is set). |
| `GET` | `/api/me` | Member | The user, their grants and, for owners, `SSH_TARGET`. |
| `GET` | `/api/overview` | Member | Host snapshot, Docker usage, backup summary and every project. |
| `GET` | `/api/projects/<slug>` | Member | One project with its images, volumes and redeploy reasons. |
| `GET` | `/api/history` | Member | Usage series. Parameters below. |
| `GET` | `/api/images` | Member | Images with tags, size, creation time and users. |
| `GET` | `/api/disk` | Member | Docker disk usage. |
| `GET` | `/api/alerts` | Member | Active and recent alerts, delivery state and rules. |
| `GET` | `/api/logs` | Member | Stored logs. Parameters below. |
| `GET` | `/api/logs/sources` | Member | Log sources, statistics and `keepDays`. |
| `GET` | `/api/containers/<id>/logs` | Member | Downloads a container's stored logs. |
| `GET` | `/api/docs` | Member | The handbook pages. |
| `GET` | `/api/live` | Member | Server-sent events with live state. |
| `POST` | `/api/containers/<id>/start`, `stop`, `restart` | Project | Calls the Docker action. |
| `POST` | `/api/projects/<slug>/wake` | Project | Wakes the project through Sablier. |
| `GET` | `/api/projects/<slug>/redeploy` | Member | Redeploy status. |
| `POST` | `/api/projects/<slug>/redeploy` | Project | Starts a redeploy. |
| `GET`, `POST` | `/api/projects/<slug>/release` | Owner | Reads releases, or sets the image tag (`tag`). |
| `POST` | `/api/projects/<slug>/enabled` | Owner | Enables or disables the project (`enabled`). |
| `ANY` | `/open/<container>/<port>/` | Project | Proxies to a container port. |
| `POST` | `/api/prune` | Images | Removes dangling images. |
| `POST` | `/api/volumes` | Owner | Creates a volume (`name`). |
| `GET` | `/api/volumes/<name>/files` | Owner | Lists files (`path`). |
| `GET` | `/api/volumes/<name>/file` | Owner | Downloads a file (`path`). |
| `POST` | `/api/volumes/<name>/delete` | Owner | Deletes the volume. |
| `GET` | `/api/admin/members` | Owner | Organisation members with scopes and last sign-in. |
| `POST` | `/api/admin/members/<login>` | Owner | Sets a member's `scopes`. |
| `POST` | `/api/alerts/rules/<kind>` | Owner | Sets `threshold`, `minutes` and `enabled` for a rule. |
| `POST` | `/api/alerts/test` | Owner | Sends a test email. |
| `GET` | `/api/backups` | Owner | Archives, schedule, next run and recent requests. |
| `POST` | `/api/backups/schedule` | Owner | Sets `enabled`, `everyHours`, `hour` and `keepDays`. |
| `POST` | `/api/backups/<project>/run` | Owner | Requests a backup. |
| `POST` | `/api/backups/<project>/<stamp>/restore` | Owner | Requests a restore. |
| `POST` | `/api/backups/<project>/import` | Owner | Uploads an archive. |
| `GET` | `/api/backups/<project>/<stamp>.tar` | Owner | Downloads an archive. |
| `GET` | `/api/secrets` | Owner | Projects with missing names, and all secrets. |
| `GET` | `/api/secrets/<project>` | Secrets | The project's secrets. |
| `GET` | `/api/secrets/<project>/<NAME>` | Secrets | A secret's detail and where `compose.yaml` uses it. |
| `POST` | `/api/secrets/<project>` | Secrets | Creates a secret. |
| `POST` | `/api/secrets/<project>/<NAME>` | Secrets | Updates a secret. |
| `POST` | `/api/secrets/<project>/<NAME>/reveal` | Secrets | Returns the value. |
| `POST` | `/api/secrets/<project>/<NAME>/restore` | Secrets | Restores a `version`. |
| `POST` | `/api/secrets/<project>/import` | Secrets | Imports `NAME=value` `text`, with `preview`. |
| `POST` | `/api/secrets/<project>/delete` | Secrets | Deletes `names`. |

## Parameters

### `GET /api/history`

| Parameter | Values | Description |
| :--- | :--- | :--- |
| `target` | `host` or a container name | The series to return. |
| `project` | a project slug | Returns one series per container. Takes precedence over `target`. |
| `range` | `1h`, `5h`, `1d`, `7d`, `30d` | The time range. Other values return `400`. |
| `breakdown` | `projects` | With `target=host`, adds per-project totals. |

### `GET /api/logs`

| Parameter | Description |
| :--- | :--- |
| `projects`, `containers`, `streams`, `levels` | Comma-separated filters. |
| `q` | Text search. |
| `since` | `15m`, `1h`, `6h`, `24h` or `7d`. |
| `before`, `after` | Timestamp cursors. |
| `limit` | Maximum number of lines. |

## WebSocket routes

| Path | Access | Description |
| :--- | :--- | :--- |
| `/ws/terminal?container=<id>` | Project | Terminal in a container. |
| `/ws/host?mode=operator` | Shell | Operator shell on the host. |
| `/ws/host?mode=root` | Owner | Root shell on the host. |
| `/ws/logs?container=<id>` | Member | Live container logs. |

In production the `Origin` header must match `APP_URL`. Open sockets are rechecked every hour and close when the user loses access.
