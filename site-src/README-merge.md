# Public website source (Next.js)

The public pages in `public/` are a static export of this folder.
To change the website: edit here, run `npm ci && npx next build`, then copy `out/` into `public/`
(keeping `tms-login.html`, `tms-set-password.html`, `robots.txt`, `sitemap.xml` and the icons).
The Smart TMS (`private/`, `api/`) is separate and is not part of this build.
