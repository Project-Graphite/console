# Alerts

![The alert rules as defined in src/server/alerts.ts](images/alert-rules.png)

## Rules

There are ten rules. Each has a threshold and a duration in minutes, and owners can change them or switch a rule off on the Alerts page.

| Rule | Default |
| :--- | :--- |
| Host CPU above | 90% for 5 minutes |
| Host memory above | 90% for 2 minutes |
| Swap above | 80% for 2 minutes |
| Disk above | 85% for 2 minutes |
| A container above its CPU limit by | 90% for 5 minutes |
| A container above its memory limit by | 90% for 2 minutes |
| A container stopped | 1 minute |
| A container unhealthy | 1 minute |
| A container restarted in 10 minutes, times | 3 restarts |
| A project without a backup for | 26 hours |

Finished one-off jobs and sleeping projects are not alerts.

## Lifecycle

A condition becomes an alert once it has held for its duration, and resolves after it has been clear for a minute. Active alerts show on the Overview and the Alerts tab, and history is kept in `alerts.db` for 30 days.

## Delivery

- **GitHub issues.** With `ALERTS_TOKEN` set, each alert also opens an issue labelled `alert` in `ALERTS_REPO` (default `project-graphite/platform`) and closes it on recovery. The token is a fine-grained personal access token with Issues read and write on that repository only.
- **Email.** With `SMTP_URL`, `ALERTS_EMAIL` and `ALERTS_FROM` set, alerts are also emailed, and the Alerts page can send a test message.

The platform repository's **Uptime** workflow raises the same kind of issue from outside the VPS, so an outage that takes the console down is still reported.
