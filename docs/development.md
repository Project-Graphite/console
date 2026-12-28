# Development



## Repository layout

| Path | Purpose |
| :--- | :--- |
| `app/src/server/` | HTTP and WebSocket server, Docker client, auth, sampling, history, access, alerts, backups, secrets, logs, volumes, terminals and the shell. |
| `app/src/web/` | The React page: `pages/` for each screen, `components/` for shared pieces. |
| `app/test/` | Vitest unit tests. |
| `app/Dockerfile` | The production image. |
| `compose.yaml` | Local run against your own Docker. |
| `.github/workflows/pipeline.yml` | CI pipeline. |
| `docs/` | This documentation, also read by the hub. |

## Commands

Run these in `app/`.

| Command | Description |
| :--- | :--- |
| `npm ci` | Install dependencies. |
| `npm run dev` | Serve the page with Vite and hot reload, proxying to the running console. |
| `npm run build` | Type-check the server and the page, build the server to `dist/server` and the page to `dist/web`. |
| `npm start` | Run the built server. |
| `npm test` | Run the Vitest unit tests. |
| `npm run lint` | Run oxlint over `src` and `test`. |

To run one spec file:

```bash
npx vitest run test/alerts.spec.ts
```

## Tests

The `app/test/` unit tests cover server access, alerts, authentication, backups, Docker, docs, history, host and Hub data, inventory, live updates, log storage, releases, secrets, shells, terminals and volumes.

## Continuous integration

`.github/workflows/pipeline.yml` runs the organisation's reusable pipeline on pushes to `main` and on pull requests.
