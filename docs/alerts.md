# Alerts

Graphite Console monitors the host, containers, backups and Hub. Alerts can open GitHub issues and send email.

## Rules

Owners can edit or disable twelve rules on the Alerts page. Usage and container health rules can require a condition to last a set number of minutes. Set the duration to `0` for no delay.

| Rule key | Condition | Default |
| :--- | :--- | :--- |
| `host-cpu` | Host CPU above | 90% for 5 minutes |
| `host-memory` | Host memory above | 90% for 2 minutes |
| `host-swap` | Swap above | 80% for 2 minutes |
| `host-disk` | Disk above | 85% for 2 minutes |
| `container-cpu` | Container CPU usage above | 90% for 5 minutes |
| `container-memory` | Container memory usage above | 90% for 2 minutes |
| `container-down` | Container stopped | 1 minute |
| `container-unhealthy` | Container unhealthy | 1 minute |
| `container-restarts` | Container restarts in 10 minutes | 3 restarts |
| `backup-late` | A project without a backup for | 26 hours |
| `hub-errors` | Hub error rate over 5 minutes above | 1% |
| `hub-ready` | Consecutive failed Hub checks | 2 checks |

Finished one-off jobs are not alerts. The two Hub rules run only when `DEPLOY_REPORT_SECRET` is set, because the console signs its requests to the Hub with it.

Rule updates are validated: the threshold is 0 to 100000, the minutes are 0 to 1440, and `enabled` is a boolean.

## Lifecycle

An alert opens when its condition and any required duration are met. It resolves after one minute without the condition. Overview and Alerts show active alerts. `alerts.db` stores rule settings and 30 days of history.

## Delivery

| Channel | Requires | Behaviour |
| :--- | :--- | :--- |
| GitHub issue | `ALERTS_TOKEN` | Opens an issue labelled `alert` in `ALERTS_REPO` (default `project-graphite/platform`) and closes it on recovery. |
| Email | `SMTP_URL`, `ALERTS_EMAIL`, `ALERTS_FROM` | Emails the alert. The Alerts page can send a test message. |

`ALERTS_TOKEN` is a fine-grained personal access token with Issues read and write on that repository only.

The platform repository's **Uptime** workflow raises the same kind of issue from outside the VPS, so an outage that takes the console down is still reported.
