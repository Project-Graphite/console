# Architecture

![The console container and what it talks to](images/architecture.png)

## The server

`app/src/server/main.ts` starts a Node 24 HTTP server and a WebSocket server. Routes under `/api/` return JSON, `/ws/` carries terminals, logs and the host shell, `/open/<container>/<port>/` proxies to a container's port, and `/healthz` answers anyone. Everything else serves the built React page.

## What it reads

| Source | Used for |
| :--- | :--- |
| Docker Engine API over `/var/run/docker.sock` | containers, images, volumes, networks, logs, exec sessions and disk usage |
| `/proc` | host CPU, memory, swap and disk |
| The host's files under `HOST_ROOT` (`/proc/1/root`) | each project's applied `compose.yaml` and values, and volume contents |
| GitHub | sign-in, organisation roles and members, the handbook from the docs repository, platform releases |
| Sablier | waking a sleeping project |

## What it stores

| File | Holds |
| :--- | :--- |
| `metrics.db` | 30 days of per-minute usage history for the host and every container |
| `access.db` | each member's access scopes and when they last signed in |
| `alerts.db` | alert history, kept 30 days, and the alert rules |
| the secret store | project secrets, encrypted with AES-256-GCM, with every version |
| the logs directory | stored container logs, kept `LOGS_KEEP_DAYS` days |

## Terminals and the host shell

A container terminal is an xterm.js session over a WebSocket into a Docker exec session. The host shell is an exec into the console's own container that runs `nsenter` into the host's PID 1. That is why the container runs privileged with `pid: host`. A guard script on the host blocks commands that could take down the VPS or the console. Members with shell access get an operator account with limited `sudo`; owners can open a root shell.

## Releases and the platform

The Release panel on a project page lets an owner pick an earlier image tag or disable the project. The console does this by committing to the platform repository as the platform GitHub App, so the deployment still goes through the normal Deploy workflow.

## Redeploys

When a secret changes after a project was last deployed, the console lists the changes as a redeploy reason on the Overview and the project page, so nobody forgets to roll it out.
