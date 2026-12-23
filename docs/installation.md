# Installation

This page describes how to run Graphite Console locally against your own Docker Engine.

> [!WARNING]
> The local console runs privileged and talks to your own Docker. Its container actions, terminals and host shell act on your machine.

## Requirements

| Component | Version |
| :--- | :--- |
| Docker Engine with Compose | current release |
| Node.js (only for hot reload) | 24 |
| npm (only for hot reload) | bundled with Node.js 24 |

## Install

1. Clone the repository.

   ```bash
   git clone https://github.com/Project-Graphite/console.git
   cd console
   ```

2. Build and start the container.

   ```bash
   docker compose up --build
   ```

3. Open `http://localhost:3000`.

`compose.yaml` builds `app/`, mounts `/var/run/docker.sock` and a `data` volume, publishes port 3000 on `127.0.0.1` only and runs the container privileged with `pid: host`, as in production. It sets `NODE_ENV=development`, so Cloudflare Access and GitHub sign-in are off. `DEV_LOGIN` (default `local-owner`) names the user. `DEV_ROLE=member` shows a member's view instead of an owner's.

```bash
DEV_ROLE=member docker compose up --build
```

## Hot reload

Keep the container running and serve the page from the host:

```bash
cd app
npm ci
npm run dev
```

Vite proxies `/api`, `/auth`, `/open` and `/ws` to port 3000, or to `CONSOLE_ORIGIN` when it is set.

## Verify

```bash
curl http://localhost:3000/healthz
```

The endpoint answers `200` with the body `ok`.

## Stop

```bash
docker compose down
```

Add `-v` to delete the `data` volume with the local databases.
