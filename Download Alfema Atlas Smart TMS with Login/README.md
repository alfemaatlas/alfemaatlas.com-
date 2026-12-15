# Alfema Atlas Smart TMS — standalone V1.1

This is a deployable **pilot**, not a completed production-grade transport management system. It contains a browser-local quoting interface and a server-side TomTom/Geoapify route endpoint.

## Deploy as a separate Vercel project
1. Create a new private GitHub repository and upload the contents of this folder (not the ZIP itself).
2. In Vercel, **Add New → Project → Import** the repository. Choose Framework Preset **Other**, leave Build Command blank and Output Directory as `public` if prompted. Set the Root Directory to repository root.
3. Set the environment variables `TOMTOM_API_KEY` and `GEOAPIFY_API_KEY` in **this project's** settings (or link existing shared secrets). Rotate previously shared credentials. Never use a `NEXT_PUBLIC_` prefix.
4. Deploy. Visit the new `*.vercel.app` URL and test a UK postcode-to-postcode route. Only connect to alfemaatlas.com after acceptance testing.

## Functional pilot features
- CX text extraction with editable fields; manual quote and configurable rate tables.
- Route and dead-mile lookup via `/api/route`, primary TomTom, fallback Geoapify.
- Saved jobs in browser localStorage; JSON/CSV export.

## Known limitations / production blockers
- No authentication or role-based access. Do not put confidential customer data into a public deployment.
- Browser-local job history is **not** a multi-user database; clearing browser storage loses records.
- No dispatch workflow, customer/driver accounts, POD, invoicing, audit log, multi-stop routing, toll calculation or SLA monitoring.
- No API quotas, per-user rate limits or abuse protection. Restrict access before public use.
- Route provider API errors surface as generic failures; automatic fallback depends on Geoapify availability.
- TomTom car routing does not guarantee commercial vehicle restrictions; validate vehicle route suitability independently.
- Initial rate settings are provisional and must be approved before commercial use.

## Registered-user login (Supabase Auth)
- Create a Supabase project at https://supabase.com/dashboard, then in **Authentication → Providers → Email** enable email/password sign-in and **disable public signups**.
- In Supabase **Authentication → Users**, invite each approved employee by email. Require confirmation/invitation completion; do not share passwords. Supabase may require configuring SMTP for reliable invitation email delivery.
- Add `SUPABASE_URL` and `SUPABASE_ANON_KEY` to the standalone Vercel project's server-side environment variables, alongside TomTom/Geoapify keys. Supabase calls this the publishable/anon key depending on project generation; **never use the service-role key** here.
- Login is `/`; the protected TMS is `/tms`. The backend checks the Supabase user endpoint before serving the TMS or routing API.
- Sessions expire after approximately 1 hour; staff sign in again. Sign out clears the session cookie.
- This pilot has **no user roles, MFA enforcement, durable rate limiting, database, or server-side quote storage**. Enable MFA and server-side rate limiting and replace localStorage before using with real customer information. The UI's localStorage data remains on the device after sign-out.
