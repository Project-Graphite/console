# Access

Access is the model that decides who can sign in to Graphite Console and what each person can change.

![Cloudflare Access, GitHub sign-in, role check, scope check, action](images/access-checks.png)

## Sign-in layers

1. **Cloudflare Access** admits only Project-Graphite members. The server verifies the `Cf-Access-Jwt-Assertion` header itself, using `ACCESS_TEAM` and `ACCESS_AUD`. This layer applies when `NODE_ENV=production`.
2. **GitHub sign-in** names the user. An organisation admin is an owner. Anyone else is a member.

Sessions last one hour, then the page signs in through GitHub again without a prompt. The session cookie is encrypted and holds the user's GitHub token for the role checks below.

## Roles

Every organisation member can read everything except Admin, Secrets, Backups, volume files, releases and the host shell. Owners have everything, including the root shell, and only they see Admin. What a member can change is set per member on the Admin page and stored in `access.db`.

## Scopes

| Scope | Allows |
| :--- | :--- |
| `project:<slug>` | Start, stop and restart that project's containers, redeploy it, open its containers' terminals and ports. |
| `secrets:<slug>` | Read and change that project's secrets. |
| `area:images` | Remove unused images. |
| `area:shell` | Open the operator shell on the host. |
| `*` | Everything above except secrets, which need their own grant. |

A scope must match `*`, `area:images`, `area:shell`, `project:<slug>` or `secrets:<slug>`, where the slug uses lower-case letters, digits and `-`.

## Enforcement

Every change, such as start, stop, restart, prune, a terminal, the host shell, an open port or saving access, asks GitHub for the user's role, at most once a minute, and reads the stored scopes before it runs. When the user may no longer do it, the request is refused and their open terminals for it close. Removing access on the Admin page closes those terminals at once. Open terminals are rechecked every hour.

Non-GET requests under `/api/` must be same-origin. In production, WebSocket upgrades must carry the console's own `Origin`.
