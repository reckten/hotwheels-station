# OrangeTrackMap

A free, community-run locator for Hot Wheels "take one, leave one" boxes and other
informal lending stations. Static site, mobile-first, installable as a PWA.

**This is an unofficial, fan-run project. It is not affiliated with, endorsed by, or
sponsored by Mattel, Inc.** See [about.html](about.html) for the full disclaimer.

## What's here (v1 MVP)

- `index.html` — homepage explaining the concept
- `stations.html` — searchable/filterable list of stations
- `station.html` — station detail view (`station.html?slug=...`)
- `submit.html` — submission form (validates client-side, hands off via `mailto:`
  since there's no backend yet)
- `about.html` — about, disclaimer, and support placeholder
- `data/stations.json` — real, sourced station data compiled from news coverage and public records (each entry has a `source` URL; not yet physically verified)
- `manifest.json`, `service-worker.js`, `icons/` — PWA install + basic offline support
- `css/style.css`, `js/*.js` — plain CSS and vanilla JS, no build step, no framework

This is intentionally a plain HTML/CSS/JS site — no framework or bundler — because
that's the simplest thing that can deploy cleanly to GitHub Pages with zero config.

## Running locally

Because pages fetch `data/stations.json` with `fetch()`, opening the HTML files
directly from disk (`file://`) will fail in most browsers due to CORS restrictions.
Serve the folder over HTTP instead:

```bash
# Python
python -m http.server 8080

# or Node
npx serve .
```

Then visit `http://localhost:8080`.

## Deploying to GitHub Pages

1. Push this repository to GitHub (public repo, free tier is enough).
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Pick the `main` branch and `/ (root)` folder, then **Save**.
5. GitHub will publish the site at `https://<username>.github.io/<repo-name>/`
   within a minute or two.

The `.nojekyll` file is included so GitHub Pages serves the site as-is without
running it through Jekyll.

### Using a custom domain later

1. Add a `CNAME` file at the repo root containing just your domain
   (e.g. `orangetrackmap.com`).
2. Point your domain's DNS at GitHub Pages (an `ALIAS`/`ANAME` or `A` records to
   GitHub's IPs for an apex domain, or a `CNAME` record for a subdomain).
3. Set the custom domain in **Settings → Pages** and enable "Enforce HTTPS" once
   it's available.
4. Update the `og:url` / `canonical` links in the HTML `<head>` tags to match the
   new domain.

## How station submissions are handled today

There's no backend yet, and no public contact email configured yet either. The
`/submit` form validates input in the browser, then shows the submitter a copy
of their details to hold onto (with a "Copy details" button) instead of a
`mailto:` link. Once a contact channel exists, swap the copy-to-clipboard step
in `js/submit.js` back to a `mailto:` link or a real form backend. This is the
placeholder moderation workflow for v1:

1. Someone fills out the form and copies their submission details.
2. They send it to a maintainer once a contact channel is published (see the
   About page).
3. A maintainer reviews it for accuracy/appropriateness and manually adds an
   approved entry to `data/stations.json`, then pushes the change (or opens a PR).

## Upgrading later (by design, not yet built)

The site is structured so these upgrades don't require a rewrite:

- **Real submissions + moderation queue**: swap the copy-to-clipboard stub in
  `js/submit.js` for a `mailto:` link (once a contact email exists) or a POST to
  a form backend (e.g. Formspree, a Cloudflare Worker, or a small serverless
  function) that writes to a moderation queue instead of `stations.json` directly.
- **Database**: replace the static `fetch('data/stations.json')` calls in
  `js/stations.js` and `js/station-detail.js` with calls to a real API — the
  rendering code already expects the same `{ stations: [...] }` shape.
- **Map view**: `data/stations.json` doesn't yet include lat/lng, but each station
  object can take new fields without breaking existing pages.
- **Custom domain**: see above.

## Browser support & PWA notes

- Works without JavaScript for structure/reading; station list, detail, and form
  behavior require JS (no backend to render them server-side yet).
- `manifest.json` + `service-worker.js` allow "Add to Home Screen" / install on
  supported browsers, plus basic offline access to previously visited pages.
- Icons live in `icons/` — `icon.svg` is the source mark; PNGs are generated at
  the standard PWA sizes (192, 512, maskable 512, apple-touch 180, favicons).

## Brand & trademark note

The visual identity (an orange "loop track" mark standing in for the O in
OrangeTrackMap, paired with navy) is original to this project and does not use
Mattel's Hot Wheels logo, flame trade dress, or other official assets. Hot Wheels®
is a registered trademark of Mattel, Inc.
