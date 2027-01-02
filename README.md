# the-dev

The source of [the-dev-five.vercel.app](https://the-dev-five.vercel.app).

Next.js (App Router), React and TypeScript. No UI or animation libraries.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # type-checks and pre-renders every page
```

Needs Node 20.9 or newer. Use `localhost` rather than `127.0.0.1` in development, because Next.js blocks the latter.

## Where to change things

| To change | Edit |
|---|---|
| Bio, stack, writing, experience, contact links, site URL | `content/site.ts` |
| Projects, case studies, which cards fly in the intro | `content/projects.ts` |
| Resume | `public/resume.pdf` |
| Colors, spacing, type | the tokens at the top of `app/globals.css` |
| Intro speed and path | `FLY_MS`, `GAP_MS` and `PATH` in `lib/flight.ts` |
| Hover orbit speed | `LAP_MS` in `lib/orbit.ts` |

To add a project, follow the three steps at the top of `content/projects.ts`.

## How the intro works

`<html data-intro>` moves through `wait`, `fly` and `type`, then is removed. A small inline script in
`app/layout.tsx` sets `wait` before first paint, `components/intro.tsx` runs the sequence, and the CSS
does the text wipe. It is skipped for visitors who prefer reduced motion, and the page still shows in
full if JavaScript is off.

## Deploying

Vercel deploys `main` to production, and every other branch to its own preview. If the address ever
changes, update `site.url` in `content/site.ts`, since link previews, the sitemap and the feed use it.

Vercel Analytics and Speed Insights are on. Google Analytics loads only if
`NEXT_PUBLIC_GOOGLE_ANALYTICS_ID` is set.

## Other addresses

`/rss` and `/llms.txt` are built from `content/`. Addresses from the previous version of the site
(`/projects/...`, `/blog`, `/og`) redirect; see `next.config.ts`.

## Credit

Layout and motion are modeled on [jackhillery.com](https://www.jackhillery.com/). The code, writing and images are original
to this project, apart from the patent figures, which come from public-domain US design patents.

The previous version was built on the MIT-licensed portfolio by
[Sagar Tamang](https://github.com/SAGAR-TAMANG/sagartamang.com). The feed and `/llms.txt` are adapted from it, so its
notice stays in [`license.txt`](license.txt).
