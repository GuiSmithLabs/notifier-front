# Frontend docs

Decisions and conventions for `notifier-web`.

## Rules

- **Static only.** Production uses `output: "export"` (see `next.config.ts`); the build fails if a page needs a server. No SSR, route handlers, middleware, `cookies()`/`headers()` or dynamic segments (`[id]`). Detail/edit screens use query strings (e.g. `/projects/detail/?id=...`).
- **`src/app` holds only route files** (`page`, `layout`, ...). Anything else there becomes a route that renders nothing. `npm run check:routes` (part of `npm run build`) fails otherwise. Components, hooks, clients and helpers live in `src/components`, `src/hooks`, `src/clients` and `src/lib`.
- **No API calls in pages/components.** Pages use hooks (`src/hooks`), hooks use clients (`src/clients`), clients use `http-client.ts`.
- **Auth.** The JWT lives in an HttpOnly cookie set by the API on login. The front never reads it; `AuthGate` confirms the session through `GET /v1/auth/me` and redirects to `/login/` on 401.
- **API address.** Always `/api/...` on the same origin. The production proxy removes the `/api` prefix. In dev, `next.config.ts` rewrites do the same (`API_PROXY_TARGET`). `NEXT_PUBLIC_API_BASE_URL` can override the base path (default `/api`) at build time.
- **UI.** MUI, responsive (side menu becomes a drawer below `md`), breadcrumbs from the URL (`src/lib/breadcrumbs.ts`, labels in `src/lib/routes.ts`). All copy goes through i18next (`pt-BR`, `en-US`; browser language is applied after hydration).

## Adding a screen

1. Add the client in `src/clients` and a hook in `src/hooks`.
2. Add `src/app/(private)/<route>/page.tsx` using the hook.
3. Register the segment label in `SEGMENT_LABEL_KEYS` and the translations in both locale files.
