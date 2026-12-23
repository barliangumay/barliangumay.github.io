# barliangumay.com

Interactive portfolio, original CV and project pages. React, TypeScript, Vite and Tailwind, prerendered to static HTML.

## Run

    npm install
    npm run dev        # development (/cv exists only after a build)
    npm run build      # type check, build and prerender into dist/
    npm run lint
    npx playwright install chromium   # once
    npm test           # browser checks against dist/

Set the contact address in `web/.env.local` (ignored by git) or in the hosting settings:

    VITE_CONTACT_EMAIL=you@example.com

Without it the contact section shows LinkedIn, GitHub and the CV link only.

## Content

All text and facts live in `src/content/`, each string in English and German.

- `/cv` is generated from `../index.html`. Edit that file to change the CV. The build fails if the parts it patches disappear.
- `../index.html` and `../src/` stay as they are: GitHub Pages serves them, and the current live site loads its images from there.
- Projects are published only with `published: true` in `src/content/projects.ts`.

## Motion

- `src/lib/shapes.ts` holds the six point clouds, `src/lib/scene.ts` draws them with WebGL2. No 3D library. Loaded after the page text, paused when off screen.
- `prefers-reduced-motion` gets still images of the same stages. Without WebGL2 the text stays complete.
- Drawings on the project pages are illustrations and labelled as such.

## Open content questions

Facts follow the LinkedIn export of December 2026. The CV in `../index.html` was aligned with it: Siemens Energy added, GONSTERS (co-founder, still active, confirmed by the owner; the export says until September 2026), Maxxtec from April 2018, Siemens until April 2018.

- The GONSTERS pages (Heptgon, Pentagon, Hexagon, Octagon, automotive) follow gonsters.com and the Heptgon README. The automotive figures come from the case published there.
- Nexus, Industrial AI Experiments and KAMI are drafts until ownership, maturity and permission to disclose are confirmed.
- The dashboard demo is hidden because `/dashboard` returned 502 on 2026-12-23. Set `published: true` once it is back.

## Deployment

The site is on Cloudflare Pages (project `barliangumay`, https://barliangumay.pages.dev). It is a direct upload, so a `git push` does not deploy:

    npm run build && npm test && npx wrangler pages deploy dist --project-name barliangumay --branch main

`.env.local` must hold `VITE_CONTACT_EMAIL`, or the Contact section has no email address. `DASHBOARD_ORIGIN` is not set, so `/dashboard` answers 503. `barliangumay.com` and `www` are registered on the project; they go live when their DNS records are a proxied CNAME to `barliangumay.pages.dev`.

The options below are kept for reference.

### A. Keep the current server

Copy `dist/` to the nginx web root and leave the existing `/dashboard` configuration untouched.

    location / {
      try_files $uri $uri.html $uri/index.html =404;
    }
    error_page 404 /404.html;

`/cv`, `/projects` and the project pages are `.html` files, so `$uri.html` is required. `_headers` and `functions/` are ignored by nginx.

### B. Move to Cloudflare Pages

1. Give the existing server a second hostname (for example `origin.barliangumay.com`) and check that the dashboard works there.
2. Create a Pages project from the repository: root directory `web`, build command `npm run build`, output directory `dist`.
3. Set `NODE_VERSION=22`, `VITE_CONTACT_EMAIL` and `DASHBOARD_ORIGIN=https://origin.barliangumay.com`.
4. Test the `*.pages.dev` preview, including `/cv` and `/dashboard/` with a login and live data.
5. Only then add `barliangumay.com` as the custom domain. HTTPS is issued by Cloudflare.

`functions/dashboard/[[path]].js` forwards `/dashboard*` to the origin. If the dashboard loads files from other paths (such as `/uibuilder/`), add a matching function or a Worker route for them. This could not be checked while the dashboard was returning 502.

## Test results (2026-12-23, local build)

- TypeScript, ESLint and production build: pass.
- Playwright: all routes at 1440, 820 and 360 px in English and German; no console errors, no horizontal overflow, internal links and anchors resolve, language carries over to `/cv`, the 3D scene animates and marks each stage.
- axe: no violations on the portfolio and project pages. `/cv` is excluded because its markup is preserved as written.
- Lighthouse, home page: performance 92 mobile and 100 desktop; accessibility, best practices and SEO 100; CLS 0. The other pages were last measured before the redesign.
- Not tested: real devices, Safari, Firefox, the Cloudflare build and the dashboard behind the proxy.
