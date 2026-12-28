# Features



## Overview

The Overview page shows host CPU, memory, swap and disk, Docker usage (images, containers, build cache, volumes), the latest backup state and every project. Each project lists its containers and a redeploy hint when its secrets changed after the last rollout.

## Usage history

The server samples the host and every container every second and refreshes the container list whenever Docker reports a change. It keeps 30 days of per-minute history in `metrics.db`.

| Range | Step |
| :--- | :--- |
| `1h` | 1 minute |
| `5h` | 1 minute |
| `1d` | 5 minutes |
| `7d` | 30 minutes |
| `30d` | 2 hours |

## Containers and projects

A project groups containers by Compose project. A member with `project:<slug>` access can start, stop and restart its containers, redeploy it and open its terminals and ports.

| Action | Behaviour |
| :--- | :--- |
| Start, stop, restart | Calls the Docker Engine API for one container. |
| Redeploy | Starts a redeploy of the project. |
| Open port | Proxies `/open/<container>/<port>/` to the container's port. |

## Terminals and host shell

A container terminal is an xterm.js session over a WebSocket into a Docker exec session. The host shell runs `nsenter` into the host's PID 1 from the console container. Members with `area:shell` open an operator account with limited `sudo`. Owners can open a root shell. A guard script on the host blocks commands that could take down the VPS or the console.

## Images and volumes

The Images page shows tags, size, creation time and which containers use each image. Members with `area:images` can remove all unused images, including tagged ones, through `POST /api/prune`.

Owners can create volumes, browse a volume's files and delete a volume.

## Logs

The server collects every container's logs into the logs directory and keeps them `LOGS_KEEP_DAYS` days (default 7). The log browser filters by project, container, stream, level and text, and by time window (`15m`, `1h`, `6h`, `24h` or `7d`). `/ws/logs?container=<id>` streams live lines of one container.

## Secrets

Owners and members with `secrets:<slug>` access manage a project's secrets. The store encrypts values with AES-256-GCM and keeps every version.

| Capability | Behaviour |
| :--- | :--- |
| Create, update, delete | Changes a secret and records the version and the user. |
| Import | Reads pasted `NAME=value` lines, with a preview. |
| Reveal and restore | Shows a value, or restores an earlier version. |
| Required names | A secret that the applied `compose.yaml` still requires cannot be deleted (409). |
| Missing names | Required names that have no stored secret and no applied value are listed as missing. |

Without `SECRETS_KEY` the store answers 503.

## Backups

On the Backups page, owners can check archive verification, request a backup, restore or import an archive and edit the schedule.

| Schedule field | Default | Allowed values |
| :--- | :--- | :--- |
| `enabled` | on | on or off |
| `everyHours` | 24 | 1, 2, 3, 4, 6, 8, 12, 24, 48, 72, 168 |
| `hour` | 3 (UTC) | 0 to 23 |
| `keepDays` | 14 | 1 to 90 |

The console records a request. The host performs the backup and writes the result under `var/lib/graphite/backups` on the host.

## Releases

On a project page, owners choose an earlier image tag or disable the project in the Release panel. The console commits the change to `PLATFORM_REPO` as the platform GitHub App, so the deployment still runs through the normal Deploy workflow. This needs `PLATFORM_APP_CLIENT_ID` and `PLATFORM_APP_PRIVATE_KEY`.

## Handbook

The Docs page lists Markdown pages from `DOCS_REPO`, ordered by the links in its `README.md`, and renders them in the console. It needs the platform GitHub App variables (`PLATFORM_APP_CLIENT_ID`, `PLATFORM_APP_PRIVATE_KEY`). Links to pages outside the handbook render as plain text.

## Admin

Owners use Admin to view members, check their last sign-in and edit access scopes. See [Access](access.md).