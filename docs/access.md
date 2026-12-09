# Access

![Cloudflare Access, GitHub sign-in, role check, scope check, action](images/access-checks.png)

## Two sign-in layers

1. **Cloudflare Access** admits only Project-Graphite members. The server verifies the `Cf-Access-Jwt-Assertion` header itself, using `ACCESS_TEAM` and `ACCESS_AUD`.
2. **GitHub sign-in** names the user. An organisation admin is an owner, and anyone else is a member.

Sessions last one hour, then the page signs in again through GitHub without a prompt. The session cookie is encrypted and holds the user's GitHub token for the role checks below.

## What members and owners can do

Every organisation member can read everything except Admin, Secrets and Backups. What a member can change is set per member on the Admin page.

| Scope | Lets them |
| :--- | :--- |
| `project:<slug>` | start, stop and restart that project's containers, wake it, open its containers' terminals and ports |
| `secrets:<slug>` | read and change that project's secrets |
| `area:images` | remove dangling images |
| `area:shell` | open the operator shell on the host |
| `*` | all of the above, for every project |

Organisation owners have everything, including the root shell, and only they see Admin. Access is kept in `access.db`.

## How a change is enforced

Every change, such as start, stop, restart, wake, prune, a terminal, the host shell, an open port or saving access, asks GitHub for the user's role, at most once a minute, and reads their stored scopes before it runs. When they may no longer do it, the request is refused and their open terminals for it close. Removing access on the Admin page closes those terminals at once. Open terminals are rechecked every hour.

## API

| Route | Who |
| :--- | :--- |
| `GET /api/me`, `/api/overview`, `/api/projects/<slug>`, `/api/history`, `/api/images`, `/api/disk`, `/api/alerts`, `/api/logs`, `/api/docs`, `/ws/logs` | every member |
| `POST /api/containers/<id>/start`, `stop`, `restart`, `POST /api/projects/<slug>/wake`, `/open/<container>/<port>/`, `/ws/terminal` | access to the project |
| `POST /api/prune` | access to images |
| `/ws/host` | access to the host shell |
| `GET /api/admin/members`, `POST /api/admin/members/<login>` | owners |
| `/healthz` | anyone |

`/api/history` takes `target=<container>|host` or `project=<slug>`, and `range` of `1h`, `5h`, `1d`, `7d` or `30d`.
