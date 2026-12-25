# Troubleshooting

This page lists known symptoms of Graphite Console, their causes and their resolutions.

| Symptom | Cause | Resolution |
| :--- | :--- | :--- |
| The server exits with `<NAME> is required`. | A required variable is missing. | Set the named variable. In development, set `DEV_LOGIN` to skip the GitHub variables. |
| Secrets answer `503` with "The secret store needs SECRETS_KEY". | `SECRETS_KEY` is not set. | Set `SECRETS_KEY` in the console's environment and restart. |
| `/api/` answers `401`. | No valid session or Access token. | Reload the page to sign in again. Sessions last one hour. |
| Sign-in answers `403` with "is not a member of". | The user is not in `GITHUB_ORG`. | Add the user to the organisation. |
| A change answers `403` "You do not have write access to <name>". | The user lacks the scope. | An owner grants the scope on the Admin page. |
| A change answers `403` "You are no longer an organisation member". | GitHub no longer reports the user as a member. | Sign in again. |
| A change answers `403` "Cross-origin requests are refused". | A non-GET request came from another origin. | Send the request from the console page at `APP_URL`. |
| A WebSocket is refused with `403` in production. | The `Origin` header differs from `APP_URL`. | Open the console at `APP_URL`. |
| Waking a project answers `502` "Sablier answered <status>". | Sablier rejected the request or is unreachable at `SABLIER_URL`. | Check that Sablier runs and that `SABLIER_URL` points at it. |
| Deleting a secret answers `409`. | The applied `compose.yaml` still requires it. | Remove the reference from `compose.yaml` and redeploy, then delete the secret. |
| The alert "The console cannot read the hub metrics" is open. | `DEPLOY_REPORT_SECRET` differs between the console and the Hub. | Set the same value in both environments. |
| No alert issues appear on GitHub. | `ALERTS_TOKEN` is not set. | Set `ALERTS_TOKEN` with Issues read and write on `ALERTS_REPO`. |
| Releases or the handbook answer `503` "need PLATFORM_APP_CLIENT_ID and PLATFORM_APP_PRIVATE_KEY". | The platform GitHub App variables are not set. | Set `PLATFORM_APP_CLIENT_ID` and `PLATFORM_APP_PRIVATE_KEY`. |
