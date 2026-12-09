# Alerts

Alerts are the conditions Graphite Console watches on the host, its containers, backups and the Hub, and the issues and emails it raises when one holds.

## Rules

There are twelve rules. Each has a threshold and a duration in minutes. Owners change a rule or switch it off on the Alerts page. A duration of `0` means the rule has no duration of its own.

| Rule key | Condition | Default |
| :--- | :--- | :--- |
| `host-cpu` | Host CPU above | 90% for 5 minutes |
| `host-memory` | Host memory above | 90% for 2 minutes |
| `host-swap` | Swap above | 80% for 2 minutes |
| `host-disk` | Disk above | 85% for 2 minutes |
| `container-cpu` | A container above its CPU limit by | 90% for 5 minutes |
| `container-memory` | A container above its memory limit by | 90% for 2 minutes |
| `container-down` | A container stopped | 1 minute |
| `container-unhealthy` | A container unhealthy | 1 minute |
| `container-restarts` | A container restarted in 10 minutes, times | 3 restarts |
| `backup-late` | A project without a backup for | 26 hours |
| `hub-errors` | Hub requests failing over five minutes above | 1% |
| `hub-ready` | Hub readiness failing, checks in a row | 2 checks |

Finished one-off jobs and sleeping projects are not alerts. The two Hub rules run only when `DEPLOY_REPORT_SECRET` is set, because the console signs its requests to the Hub with it.

Rule updates are validated: the threshold is 0 to 100000, the minutes are 0 to 1440, and `enabled` is a boolean.

## Lifecycle

A condition becomes an alert once it has held for its duration. It resolves after it has been clear for one minute. Active alerts show on the Overview and the Alerts page. History and rule settings are kept in `alerts.db`, with history kept for 30 days.

## Delivery

| Channel | Requires | Behaviour |
| :--- | :--- | :--- |
| GitHub issue | `ALERTS_TOKEN` | Opens an issue labelled `alert` in `ALERTS_REPO` (default `project-graphite/platform`) and closes it on recovery. |
| Email | `SMTP_URL`, `ALERTS_EMAIL`, `ALERTS_FROM` | Emails the alert. The Alerts page can send a test message. |

`ALERTS_TOKEN` is a fine-grained personal access token with Issues read and write on that repository only.

The platform repository's **Uptime** workflow raises the same kind of issue from outside the VPS, so an outage that takes the console down is still reported.
