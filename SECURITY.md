# Frontend security scope

## Authentication (connected)

Login, student registration, instructor registration and logout call Learnova-Api from **Server Actions** (`app/auth/actions.ts`). The browser never sees the API token.

- **Token storage:** the API's JWT is kept in the `learnova_session` cookie: `HttpOnly`, `SameSite=Lax`, `Path=/`, `Secure` in production, lifetime taken from the token's `exp` (max 7 days). Scripts in the page cannot read it.
- **CSRF:** mutations are Server Actions only (POST), and Next.js rejects a Server Action whose `Origin` does not match the `Host`. Together with `SameSite=Lax` this covers cross-site form posts. Do not add GET routes that change state, and do not set `serverActions.allowedOrigins` without review.
- **Verification:** every dashboard request calls `GET /auth/me`, which checks signature, expiry, account status and session version. The web app never decodes the token to make access decisions (it reads `exp` only to size the cookie).
- **Authorization:** each dashboard page calls `requireRole()` (`lib/server/session.ts`). Signed-out visitors go to login; other roles go to their own dashboard. This is a page gate, not data protection: when dashboards load real data, every API endpoint must still authorize the request itself.
- **Logout** deletes the cookie. The API has no revoke endpoint, so a copied token stays valid until it expires (`JWT_EXPIRES_IN`, default 1h). Changing password, role or status revokes it server-side.
- **Auth rate limit:** the API sees every login from this server's address. With `LEARNOVA_WEB_KEY` set (same value as the API's `WEB_PROXY_KEY`), the app forwards the visitor's IP in `X-Learnova-Client-IP`, and the API trusts it only together with that key. The visitor IP is the **rightmost** `X-Forwarded-For` entry, so this app must run behind a proxy that sets that header (Vercel, or nginx with `proxy_add_x_forwarded_for`). Exposed directly, a visitor could send their own `X-Forwarded-For` and spread attempts across fake addresses.
- `LEARNOVA_API_URL` and `LEARNOVA_WEB_KEY` are server-only. Never expose them as `NEXT_PUBLIC_*`.

## Still demo

Dashboard **content** is labelled demo data: the API has no endpoints yet for enrollments, progress, instructor course management, moderation, users or payments lists. Do not place private user data in `data/` or represent this frontend as a production LMS.

No payment, database, email or JWT signing credentials belong in this repository or any `NEXT_PUBLIC_*` variable. No browser-side payment callback may grant enrollment. The backend is the authority for current account roles, enrollment and payment state.

The backend repository's `SECURITY.md` documents lesson access, versioned JWT sessions, signed/verified webhooks, idempotency and refunds. Deployment must use the corresponding migration and backend version. Authorization must never rely on hiding links or client-side role checks.

Run `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm audit` and `npm test` (e2e runs against a local stub of the API, `tests/support/stub-api.mjs`, not the real one). Security regressions for API authorization and transactions live in Learnova-Api.
