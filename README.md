# Notifier Front

Static web UI (Next.js 16 App Router, React 19, MUI, i18next) for the Notifier API. Pages are 100% static (`output: "export"`), served by nginx in production. The API lives in a separate repository (`notifier-api`).

See `docs/README.md` for the rules and conventions.

## Setup

```bash
cp .env.example .env   # adjust WEB_PORT and API_URL
```

| Variable   | Purpose                                                                                      |
| ---------- | -------------------------------------------------------------------------------------------- |
| `WEB_PORT` | Host port where the front answers (dev and production container)                             |
| `API_URL`  | API address without the `/api` prefix (e.g. `http://host.docker.internal:3001` in local dev) |

The browser always calls `/api/...` on the front's own origin. In dev, the Next dev server rewrites it to `API_URL`; in production the server's proxy does it (the container's nginx does it too when run isolated). The login cookie is set by the API and is HttpOnly, so the front and the API must share the origin through this `/api` path.

## Commands

| Command                    | What it does                                                          |
| -------------------------- | --------------------------------------------------------------------- |
| `make dev-up`              | Installs dependencies if needed and starts `notifier-web-dev` (watch) |
| `make dev-restart`         | Restarts the dev container                                            |
| `make build` / `make push` | Builds / pushes `guismith/notifier-web:latest`                        |
| `make up`                  | Pulls and starts the production container `notifier-web`              |
| `make restart`             | Restarts the production container                                     |
| `make down`                | Removes the containers                                                |

Local checks (without Docker): `npm ci`, `npm run lint`, `npx tsc --noEmit`, `npm test`, `npm run build`.

## Third-party assets

- `src/app/icon.png`: "bell ringing" from [Tabler Icons](https://tabler.io/icons), recolored. MIT license, see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
