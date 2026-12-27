# Graphite Console

Graphite Console is the web console for the Project Graphite VPS: one page that shows and manages its containers, images, volumes, usage, logs and alerts.

## Capabilities

- Host CPU, memory, swap and disk, with usage charts from 1 hour to 30 days.
- Every project with its containers, images, volumes, storage and a redeploy hint.
- Start, stop and restart containers, redeploy a project, open container terminals and a host shell.
- Stored container logs with search, kept for 7 days by default.
- Twelve alert rules with GitHub issue and email delivery.
- Secrets per project, and owner-only backups, volume file browsing and member access.
- A handbook reader that renders Markdown pages from a configured repository.

## At a glance

| Item | Value |
| :--- | :--- |
| Platform | Docker container on the Project Graphite VPS |
| Stack | Node 24, TypeScript, React, Vite, SQLite, xterm.js |
| Authentication | Cloudflare Access, then GitHub sign-in |
| Licence | See `LICENSE` in the repository |
| Live address | https://console.project-graphite.com (members only) |
| Source | https://github.com/Project-Graphite/console |

## Documentation

- [Installation](installation.md): run the console locally against your own Docker.
- [Configuration](configuration.md): every environment variable the server reads.
- [Features](features.md) explains how to use the console and which permissions you need.
- [Access](access.md): the two sign-in layers, roles, scopes and how they are enforced.
- [Alerts](alerts.md): the rules, their defaults, the alert lifecycle and delivery.
- [Architecture](architecture.md): components, data sources and storage.
- [Reference](reference/README.md): the HTTP and WebSocket interface.
- [Deployment](deployment.md): the image, port, volumes and runtime requirements.
- [Development](development.md): repository layout, commands and CI.
- [Troubleshooting](troubleshooting.md): known symptoms and resolutions.
