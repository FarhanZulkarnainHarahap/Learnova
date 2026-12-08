# Frontend security scope

Phase 1 updates dependencies and validation/CI only; it does not redesign pages or wire authentication. The existing dashboards still render demo data publicly. Do not place private user data there or represent this frontend as a production LMS until authenticated server-side integration is implemented.

No payment, database, email or JWT signing credentials belong in this repository or any `NEXT_PUBLIC_*` variable. No browser-side payment callback may grant enrollment. The backend is the authority for current account roles, enrollment and payment state.

The backend repository's `SECURITY.md` documents lesson access, versioned JWT sessions, signed/verified webhooks, idempotency and refunds. Deployment must use the corresponding migration and backend version. Future authenticated browser integration must select secure token storage and address CSRF; it must not rely on hiding links or client-side role checks.

Run `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build` and `npm audit`. Security regressions for API authorization and transactions live in Learnova-Api.
