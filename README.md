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
- generates the 6 service pages, the town pages and the blog posts from `content/` plus `src/templates/`
- adds breadcrumbs and structured data (business, Service, FAQPage, BlogPosting, BreadcrumbList)
- writes `sitemap.xml` and `robots.txt`
- warns about unknown tokens, long titles and meta descriptions outside 120–160 characters

## Where things live
- `site.js`: all business data, including phone, email, towns, services, projects, FAQs, reviews and feature flags. Never hard-code these in HTML.
- `src/partials/`: header, footer, forms, estimate section, owner block, value cards, process, sister band and CTA.
- `src/` pages written by hand: home, services hub, gallery, about, contact, service areas hub, blog index, privacy, thanks and 404.
- `src/templates/`: `service.html`, `town.html` and `post.html` for generated pages. `stub.html` covers any route that has no content yet.
- `content/services.js`: copy for the six service pages.
- `content/towns.js`: unique copy for each town page. A town in `site.js` with no entry here gets a stub page.
- `content/blog/*.md`: blog posts with front matter (`title`, `date`, `category`, `excerpt`). The build supports a small Markdown subset: `##` headings, lists, `**bold**`, links and HTML comments.
- `src/css/base.css`: tokens, reset, type and layout. `src/css/components.css`: the components.
- `src/js/`: `nav.js`, `form.js` and `gallery.js`, about 10 KB total.
- `docs/STRATEGY-nextjs.md`: notes ported from the old Next.js site.
- `CONFIRM.md`: every claim Myles must approve. `CREDITS.md`: photo and font sources.

## Share image
`src/og-default.jpg` is the preview image when a link is texted or shared on Facebook. To regenerate it after changing the phone number, photo or logo, run this with the local server on port 4173:
```bash
node build.js && node tools/make-og-image.js
```
Then bump the `?v=` number on `og:image` in `src/partials/head.html`, so Facebook and Messages fetch the new image instead of their cached copy.

## Prototype mode
`site.prototype = true` in `site.js` does three things:
- adds `noindex`
- makes `robots.txt` block all crawlers
- shows "Placeholder" and "Draft copy" tags

Set it to `false` at launch.

## Forms
Netlify Forms registers two forms at deploy:
- `estimate-quick`: the short form, used in the homepage hero and at the bottom of every service and town page.
- `estimate`: the full form on `/contact/`, with photo upload.

Both post to `/thanks/` and work without JavaScript. Turn on email notifications to Myles in the Netlify dashboard under Forms → Notifications.

## Deploy
Connect the repo to Netlify. `netlify.toml` sets the build command (`node build.js`), the publish directory (`dist`), redirects and headers.
