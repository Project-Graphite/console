<p align="center"><img src=".images/icon.png" width="96" alt="Graphite Console"></p>

<h1 align="center">Graphite Console</h1>

<p align="center">One page for the server that runs Project Graphite.<br>Only members can open it, but anyone can read the code.</p>

<p align="center">
  <img src=".images/overview.svg" width="900" alt="A drawing of the Overview page with sample data: processor, memory, swap and disk, a chart of the last day and a list of projects">
</p>

Once I was running our server myself, every question about it meant another SSH session. What's using all the memory?
What did that container say before it stopped? Was last night's backup any good?

So this is the page I wanted instead. It says how the server is doing, and the team can restart a container, redeploy a
project or open a terminal from the same place.

It runs at [console.project-graphite.com](https://console.project-graphite.com) behind Cloudflare Access. The picture
above is a drawing with sample data, not the app. The details are in [the docs](docs/README.md), and there's more about it on
[project-graphite.com/console](https://project-graphite.com/console).

## What it does

- Shows host CPU, memory, swap and disk, with usage charts from 1 hour to 30 days.
- Lists every project with its containers, images, volumes, storage and a **needs redeploy** hint.
- Starts, stops and restarts containers, redeploys a project, and opens terminals and a host shell.
- Collects every container's logs and keeps them for 7 days, with search.
- Raises alerts on host load, stopped or unhealthy containers, missing backups and the Hub's health.
- Keeps secrets per project, for owners and the members given access to them.
- Owners also manage backups, browse volume files, and set what each member may change.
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

The server reads Docker and the host, samples host and containers every second, refreshes the container list whenever Docker reports a change, and keeps 30 days of per-minute history in SQLite under `/data`. The React page is built with `@project-graphite/ui`. Cloudflare Access admits only organisation members, and GitHub sign-in names the user. Organisation admins are owners, and every other member can only change what an owner granted them on the Admin page.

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
