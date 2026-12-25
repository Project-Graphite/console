# Graphite Console

A web console for the Project Graphite VPS. It shows containers, images, volumes, usage, logs and alerts, and lets the team start, stop, redeploy and open terminals, all from one page. It runs at https://console.project-graphite.com behind Cloudflare Access.

![The Overview page, drawn with sample data](.images/overview.svg)

## What it does

- Shows host CPU, memory, swap and disk, with usage charts from 1 hour to 30 days.
- Lists every project with its containers, images, volumes, storage and a **needs redeploy** hint.
- Starts, stops and restarts containers, redeploys a project, and opens terminals and a host shell.
- Collects every container's logs and keeps them for 7 days, with search.
- Raises alerts on host load, stopped or unhealthy containers, missing backups and the Hub's health.
- Owners also manage secrets and backups, browse volume files, and set what each member may change.
- Shows the handbook from the `docs` repository.

## How it works

```mermaid
flowchart LR
    Browser -->|Cloudflare Access + GitHub sign-in| Server[Node server]
    Server -->|Docker socket| Docker[Docker Engine]
    Server --> Host[Host usage and files]
    Server --> Stores[(SQLite: metrics, logs, alerts, secrets, access)]
    Server --> GitHub[GitHub: docs, releases, alert issues]
```

The server reads Docker and the host, samples host and containers every second, refreshes the container list every 5 seconds, and keeps 30 days of per-minute history in SQLite under `/data`. The React page is built with `@project-graphite/ui`. Cloudflare Access admits only organisation members, and GitHub sign-in names the user. Organisation admins are owners, and every other member can only change what an owner granted them on the Admin page.

## Run it

```sh
docker compose up --build
```

Open http://localhost:3000. Only this machine can reach it, because locally there is no sign-in: `DEV_LOGIN` names the user and `DEV_ROLE=member` shows a member's view. The container is privileged and talks to your own Docker, so its actions affect your machine.

For hot reload, keep that container running and serve the page from your machine:

```sh
cd app
npm ci
npm run dev
```

Other commands, from `app`: `npm run build`, `npm test`, `npm run lint`.

## Project layout

| Path | What is in it |
| :--- | :--- |
| `app/src/server/` | HTTP and WebSocket server, Docker client, auth, alerts, secrets, backups, logs |
| `app/src/web/` | the React page |
| `app/test/` | unit tests |
| `compose.yaml` | local run against your own Docker |

Part of [Project Graphite](https://project-graphite.com).

