# Access

Cloudflare Access and GitHub verify membership. Roles and scopes determine what you can do.

![Cloudflare Access, GitHub sign-in, role check, scope check, action](images/access-checks.png)

## Sign-in layers

1. **Cloudflare Access** admits only Project-Graphite members. The server verifies the `Cf-Access-Jwt-Assertion` header itself, using `ACCESS_TEAM` and `ACCESS_AUD`. This layer applies when `NODE_ENV=production`.
2. **GitHub sign-in** names the user. An organisation admin is an owner. Anyone else is a member.

Sessions last one hour, then the page signs in through GitHub again without a prompt. The session cookie is encrypted and holds the user's GitHub token for the role checks below.

## Roles

Members can view most pages by default. Owners have full access, including Admin, backups, volume files, releases and the root shell.

Only owners can use Admin to grant project, image, operator shell and secret access. Grants are stored in `access.db`.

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

Before allowing an action, the console checks stored scopes and verifies the GitHub role at most once a minute. This covers container controls, image removal, terminals, the host shell, ports and access changes.

If access expires, the console refuses the action and closes affected terminals. Revoking access in Admin closes them immediately. Open terminals are also checked hourly.

Non-GET requests under `/api/` must be same-origin. In production, WebSocket upgrades must carry the console's own `Origin`.
