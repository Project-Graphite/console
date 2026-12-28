<p align="center"><img src=".images/icon.png" width="96" alt="Graphite Console"></p>

<h1 align="center">Graphite Console</h1>

<p align="center">One page for the server that runs Project Graphite.<br>Only members can open it, but anyone can read the code.</p>

<p align="center">
  <img src=".images/tour.webp" width="900" alt="A tour of the console with sample data: live usage charts, the page of a project and a search through live logs">
</p>

Check server usage, search container logs and verify the status of recent backups.

With the right permissions, you can restart containers, redeploy projects and open terminals here.

[Graphite Console](https://console.project-graphite.com) runs behind Cloudflare Access. The clip shows sample data. See [the docs](docs/README.md) or [project-graphite.com/console](https://project-graphite.com/console).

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

The server samples host and container usage every second. It keeps 30 days of per-minute history in SQLite under `/data` and refreshes the container list on Docker events.

The React interface uses `@project-graphite/ui`. Cloudflare Access checks membership and GitHub identifies the user. Organisation admins are owners. They grant other members access on the Admin page.

## Run it

```sh
docker compose up --build
```

Open http://localhost:3000 on this machine only. Local sign-in is disabled. `DEV_LOGIN` sets the user and `DEV_ROLE=member` shows the member view.

The privileged container uses your Docker Engine. Actions affect your machine.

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
