# Platinum Tile & Stone: website

Plain HTML, CSS and vanilla JS. The site has no framework and ships no npm dependencies. The brief is in `webbrief.md`, which is actually a PDF.

## Build and preview
```bash
node build.js
python3 -m http.server 4173 --directory dist
```
`build.js` uses only Node's built-in modules. It:
- copies `src/` to `dist/`
- expands `<!-- @include partials/x.html -->` markers
- fills `{{tokens}}` from `site.js`
- writes stub pages for routes not built yet
- writes `sitemap.xml` and `robots.txt`

## Where things live
- `site.js`: all business data, including phone, email, towns, services, projects, FAQs, reviews and feature flags. Never hard-code these in HTML.
- `src/partials/`: header, footer, forms, owner block, sister band and CTA.
- `src/templates/stub.html`: placeholder page for routes built in later phases.
- `src/css/base.css`: tokens, reset, type and layout. `src/css/components.css`: the components.
- `src/js/`: `nav.js`, `form.js` and `gallery.js`, about 10 KB total.
- `content/blog/` and `docs/STRATEGY-nextjs.md`: ported from the old Next.js site, ready for phase 3.
- `CONFIRM.md`: every claim Myles must approve. `CREDITS.md`: photo and font sources.

## Prototype mode
`site.prototype = true` in `site.js` does three things:
- adds `noindex`
- makes `robots.txt` block all crawlers
- shows "Placeholder" and "Draft copy" tags

Set it to `false` at launch.

## Forms
Netlify Forms registers two forms at deploy:
- `estimate-quick`: the short hero form and the form on stub pages.
- `estimate`: the full form, currently on the `/contact/` stub.

Both post to `/thanks/` and work without JavaScript. Turn on email notifications to Myles in the Netlify dashboard under Forms → Notifications.

## Deploy
Connect the repo to Netlify. `netlify.toml` sets the build command (`node build.js`), the publish directory (`dist`), redirects and headers.
