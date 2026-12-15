# alfemaatlas.com: website + Smart TMS (one Vercel project)

## Folder layout
- `public/`: the public website (index, about, services, ...) and `tms-login.html` (staff sign-in page)
- `api/`: serverless functions (login session, protected TMS page, route lookup)
- `private/app.html`: the TMS app. It is not public and is only served through `/tms` after sign-in.
- `vercel.json`: serves `public/` as the site and maps `/tms` to the protected TMS

## How the pages connect
- Every website page has a **Smart TMS** link in the menu that goes to `/tms`.
- `/tms` shows the TMS to signed-in staff. Anyone else is sent to `/tms-login.html`.
- The login page and the TMS sidebar both link back to the website home page.

## Deploy
1. Push this folder (its contents, not a ZIP) to the GitHub repo connected to alfemaatlas.com on Vercel.
2. In Vercel → Project → Settings → Environment Variables, add:
   `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `TOMTOM_API_KEY`, `GEOAPIFY_API_KEY`
3. In Supabase: enable email/password sign-in, disable public signups, and invite each staff member.
4. Redeploy and test: website → Smart TMS → sign in → TMS → Sign out.

Until the Supabase variables are set, `/tms` and sign-in report "unavailable". This is expected.
