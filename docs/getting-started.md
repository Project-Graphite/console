# Getting started

## Run the whole stack

```sh
docker compose up --build
```

Then open `http://localhost:3000`. `compose.yaml` builds `app/`, mounts `/var/run/docker.sock` and a `data` volume, and runs the container privileged with `pid: host`, as in production.

Locally there is no Cloudflare Access or GitHub sign-in. `DEV_LOGIN` (default `local-owner`) names the user, and `DEV_ROLE=member` shows a member's view instead of an owner's.

The local console talks to your own Docker, so its shells and actions act on your machine. Be careful with the host shell.

## Work on the page with hot reload

Keep the container running and serve the page from your machine:

```sh
cd app
npm ci
npm run dev
```

Vite proxies `/api`, `/auth`, `/open` and `/ws` to the container on port 3000, or to `CONSOLE_ORIGIN` when it is set.

## Commands

Run these in `app/`.

| Command | What it does |
| :--- | :--- |
| `npm run build` | type-check the server and the page, build the server to `dist/server` and the page to `dist/web` |
| `npm test` | Vitest unit tests |
| `npm run lint` | oxlint over `src` and `test` |

## Layout

| Path | Purpose |
| :--- | :--- |
| `app/src/server/` | the HTTP and WebSocket server, Docker client, auth, sampling, history, access, alerts, backups, secrets, logs, volumes, terminals and the shell |
| `app/src/web/` | the React page: `pages/` for each screen, `components/` for shared pieces |
| `app/test/` | unit tests |
| `compose.yaml` | local run against your own Docker |
