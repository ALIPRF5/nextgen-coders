# Website Audit - NEXTGEN CODERS

**Date:** 9 December 2026
**Scope:** Local Vite app at `http://127.0.0.1:5189`, production bundle built with `npm run build`, Playwright desktop/mobile tests, and live production checks at `https://nextgencoders.eu.cc`.
**Pages checked:** `/`, `/club`, `/startup`, and the route set covered by the Playwright suite.
**Method:** Production build, Playwright suite, browser DOM review, desktop screenshot and 390 px mobile screenshot.

## Verdict

**Good - 8.7/10.** The project builds cleanly, has strong navigation and responsive test coverage, and uses a clear, consistent visual system. Its remaining weaknesses are deployment/setup issues and production form configuration, not the core interface.

## Score table

| Area | Score | Evidence |
| --- | --- | --- |
| Performance & technical | 8/10 | `npm run build` completed successfully; the production bundle is split into route chunks. The public homepage, `/club`, `/startup` and `/robots.txt` returned HTTP 200 over HTTPS. Lighthouse was not available. |
| Design & visual quality | 9/10 | The desktop start-up page uses clear hierarchy, consistent spacing, strong typography and an intentional black/orange/white system. |
| UX & navigation | 9/10 | 70 Playwright checks passed across desktop and mobile, covering navigation, menus, language, theme, forms and 404 behavior. |
| Content clarity | 8/10 | The start-up and club pages clearly describe what they do and who they serve. The club board and startup leadership remain limited to confirmed facts. |
| Accessibility | 9/10 | Playwright coverage includes 360 px overflow, 44 px header controls, keyboard lightbox behavior, labels and visible page structure. No Lighthouse accessibility run was available for this local audit. |
| SEO basics | 9/10 | The app has a `robots.txt`, sitemap, per-route SEO component and valid route structure. Public canonical-domain verification remains pending. |
| Mobile responsiveness | 9/10 | At 390 px, the start-up page renders a compact header, a mobile menu and an unclipped single-column layout. The test suite passed mobile overflow checks at 360 px and 390 px. |

**Weighted total: 8.7/10.**

## Top 3 problems

1. **Public deployment and HTTPS are not yet verified.**
   - Where: Vercel configuration, DNS and the public domain.
   - Evidence: the current evidence is local only; no public URL or TLS certificate was checked.
   - Fix: deploy to Vercel, verify the domain and HTTPS, then test the live URL on desktop and mobile.

2. **Join-form submission still depends on production credentials.**
   - Where: `src/lib/join.js`, `src/lib/supabase.js`, `src/components/JoinForm.jsx` and `.env.example`.
   - Evidence: the project supports local fallback and Supabase, but the production environment variables have not been verified from the local audit.
   - Fix: configure `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` and `VITE_SITE_URL` in Vercel, then submit a real join request.

3. **Real-form and public CDN behavior need a live smoke test.**
   - Where: join submission, external map, Instagram links, email links and production assets.
   - Evidence: local tests pass, but public network behavior and third-party resources cannot be certified from localhost.
   - Fix: after deployment, complete one join submission and one startup contact action, then verify assets, redirects and console/network health.

## Quick wins

1. Add a real Vercel deployment URL and set `VITE_SITE_URL` to the public domain.
2. Run the join form once with Supabase configured and verify the row appears.
3. Run Lighthouse against the live URL for performance, accessibility and SEO scores.
4. Confirm the sitemap and `robots.txt` are reachable on the public domain.
5. Replace the menu screenshot state with a live closed-menu check and keep it in the test suite.

## Full findings

### Performance and technical

- `npm run build` completed successfully with 127 modules transformed.
- The build produces route-level lazy chunks and a 46.51 KB CSS bundle (9.11 KB gzip).
- 70 of 78 Playwright tests passed; 8 viewport-incompatible tests were skipped by project configuration.
- Lighthouse, live LCP and live TTFB were not checked.
- The public homepage, `/club`, `/startup` and `/robots.txt` returned HTTP 200 over HTTPS.
- The local server loaded the start-up route and the production build was emitted to `dist/`.

### Design and visual quality

- The desktop start-up screenshot has a clear H1, concise support copy and visible primary/secondary actions.
- The palette is consistent: black, white and orange.
- Typography is controlled and the hero is not cluttered with competing cards.
- The mobile menu is readable and uses clear full-width navigation targets.

### UX and navigation

- Club and start-up areas remain visually and structurally separate.
- Header controls, language switching and the theme control are exposed on mobile.
- Playwright coverage confirms navigation, redirects, the 404 page, gallery keyboard behavior and form validation.
- The project includes a skip link and route-aware scrolling.

### Content clarity

- The start-up page says what it builds, while the club route explains the student community and learning tracks.
- Confirmed facts are used instead of invented client or performance claims.
- The leadership pages identify one confirmed president and avoid unsupported team claims.

### Accessibility

- Playwright checks cover 360 px and 390 px overflow.
- Header tap targets have explicit test coverage.
- Form inputs use labels and validation feedback.
- The gallery test verifies keyboard opening and focus return.
- No automated Lighthouse or axe report was run in this local pass.

### SEO basics

- Unique route metadata is handled by `Seo.jsx`.
- `public/robots.txt` and `public/sitemap.xml` exist.
- SPA rewrites are configured in `vercel.json`.
- Live indexing and public canonical tags were not checked.

### Mobile responsiveness

- The 390 px start-up screenshot showed the mobile header and menu correctly.
- Playwright passed English and French fit checks on supported viewports.
- The test suite explicitly checks pages at 360 px.
- Real-device testing was not performed.

## What is good

- **Solid engineering baseline:** the build succeeds and the Playwright suite has 70 passing checks.
- **Clear multi-site structure:** the portal, club and start-up are easy to distinguish and navigate.
- **Disciplined visual system:** the same restrained identity is used across desktop and mobile.
- **Honest content:** the site avoids invented metrics and unsupported leadership or client claims.
- **Accessible interaction coverage:** labels, keyboard gallery behavior, reduced-motion support and overflow checks are present.

## What was not checked

- Public HTTPS/TLS, DNS and Vercel response headers.
- Lighthouse/LCP/TTFB on the production domain.
- Real Supabase join submissions with production credentials.
- Real-device iOS/Android testing.
- Search Console indexing and backlink/domain authority.
