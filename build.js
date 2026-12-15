#!/usr/bin/env node
// ---------------------------------------------------------------------------
// Zero-dependency build: node build.js
//  1. Copies src/ to dist/ (except partials/ and templates/).
//  2. Expands <!-- @include partials/x.html --> markers (nested allowed).
//  3. Replaces {{tokens}} from site.js, including generated sections.
//  4. Generates the service, town and blog pages from content/ + templates.
//  5. Writes breadcrumbs, structured data, sitemap.xml and robots.txt.
// Output is plain HTML.
// ---------------------------------------------------------------------------
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const SRC = path.join(ROOT, 'src');
const DIST = path.join(ROOT, 'dist');
const site = require('./site.js');
const serviceCopy = require('./content/services.js');
const townCopy = require('./content/towns.js');
const BLOG_DIR = path.join(ROOT, 'content', 'blog');
const PRIVACY_UPDATED = 'December 3, 2026';

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const confirm = (note) => (note ? `<!-- [CONFIRM] ${note} -->` : '');
const placeholderTag = () => (site.prototype ? '<span class="ph-tag" aria-hidden="true">Placeholder</span>' : '');

const towns = site.towns.filter((t) => !t.flag || site.flags[t.flag]);
const wiTowns = towns.filter((t) => t.state === 'WI');
const listText = (names) => names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1];
const faqText = (a) => a.replace(/\{\{townListText\}\}/g, listText(wiTowns.map((t) => t.name)));

// ---------- image helpers --------------------------------------------------
const imgWidths = (base) =>
  [480, 800, 1200].filter((w) => fs.existsSync(path.join(SRC, 'img', `${base}-${w}w.webp`)));

function img(base, { alt, sizes, w, h, lazy = true, cls = '', priority = false }) {
  const ws = imgWidths(base);
  const largest = ws[ws.length - 1];
  const fallback = ws.includes(800) ? 800 : largest;
  const srcset = ws.map((x) => `/img/${base}-${x}w.webp ${x}w`).join(', ');
  return `<img src="/img/${base}-${fallback}w.webp" srcset="${srcset}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}"${
    lazy ? ' loading="lazy" decoding="async"' : ''
  }${priority ? ' fetchpriority="high"' : ''}${cls ? ` class="${cls}"` : ''}>`;
}

// ---------- icons (thin gold line icons) ----------------------------------
const icon = {
  phone:
    '<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
  arrow:
    '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  layers:
    '<svg aria-hidden="true" viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M24 6 4 16l20 10 20-10L24 6Z"/><path d="m4 24 20 10 20-10"/><path d="m4 32 20 10 20-10"/></svg>',
  home:
    '<svg aria-hidden="true" viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M6 22 24 7l18 15"/><path d="M10 19v22h28V19"/><path d="M20 41V29h8v12"/></svg>',
  chat:
    '<svg aria-hidden="true" viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M8 10h32v22H22l-9 7v-7H8z"/><path d="M16 19h16M16 25h10"/></svg>',
  check:
    '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>',
};

// ---------- generated components ------------------------------------------
function navLinks(pagePath) {
  const cur = (href) => (pagePath === href ? ' aria-current="page"' : '');
  const sub = site.services
    .map((s) => `<li><a href="/services/${s.slug}/"${cur(`/services/${s.slug}/`)}>${esc(s.name)}</a></li>`)
    .join('');
  return `<li class="has-sub">
        <a href="/services/"${cur('/services/')}>Services</a>
        <button class="sub-toggle" type="button" aria-expanded="false" aria-controls="sub-services"><span class="visually-hidden">Show services</span><svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg></button>
        <ul class="sub" id="sub-services">${sub}<li class="sub-all"><a href="/services/">All services</a></li></ul>
      </li>
      <li><a href="/gallery/"${cur('/gallery/')}>Gallery</a></li>
      <li><a href="/about/"${cur('/about/')}>About</a></li>
      <li><a href="/service-areas/"${cur('/service-areas/')}>Service Areas</a></li>
      <li><a href="/blog/"${cur('/blog/')}>Blog</a></li>
      <li><a href="/contact/"${cur('/contact/')}>Contact</a></li>`;
}

const townOptions = () =>
  towns.map((t) => `<option value="${esc(t.name)}">${esc(t.name)}</option>`).join('') +
  '<option value="Other">Other</option>';

const projectTypeOptions = () =>
  [...(site.extraProjectTypes || []), ...site.services.map((s) => s.formLabel)]
    .map((label) => `<option value="${esc(label)}">${esc(label)}</option>`)
    .join('') + '<option value="Other">Other</option>';

const hoursList = () =>
  (site.hours || []).map((h) => `<li><span>${esc(h.days)}</span> <span>${esc(h.label)}</span></li>`).join('');

// Sister company: linked once its site is live, plain text until then.
const sisterName = (cls = '') =>
  site.sister.url
    ? `<a${cls ? ` class="${cls}"` : ''} href="${esc(site.sister.url)}" rel="noopener">${esc(site.sister.name)}</a>`
    : `<strong>${esc(site.sister.name)}</strong>`;

const timelineOptions = () => site.timelines.map((t) => `<option value="${esc(t)}">${esc(t)}</option>`).join('');

const townLinks = (cls = '') =>
  towns.map((t) => `<li><a${cls ? ` class="${cls}"` : ''} href="/service-areas/${t.slug}/">${esc(t.name)}</a></li>`).join('');

const serviceLinks = () => site.services.map((s) => `<li><a href="/services/${s.slug}/">${esc(s.name)}</a></li>`).join('');

function serviceCards() {
  return site.services
    .map(
      (s) => `<li class="card service-card"${s.placeholder ? ' data-placeholder' : ''}>
          ${confirm(s.confirm)}
          <div class="card-media ratio-4x3">${img(s.image, { alt: s.alt, sizes: '(min-width: 900px) 360px, (min-width: 640px) 45vw, 92vw', w: 800, h: 600 })}${s.placeholder ? placeholderTag() : ''}</div>
          <div class="card-body">
            <h3 class="card-title"><a class="card-link" href="/services/${s.slug}/">${esc(s.name)}</a></h3>
            <p>${esc(s.blurb)}</p>
            <span class="text-link" aria-hidden="true">Learn more ${icon.arrow}</span>
          </div>
        </li>`
    )
    .join('\n        ');
}

const GALLERY_SIZES = '(min-width: 1200px) 280px, (min-width: 640px) 30vw, 46vw';
function galleryItem(p, { withCategory = false } = {}) {
  return `<li class="gallery-item"${withCategory ? ` data-category="${p.category}"` : ''}>
          <a class="gallery-link" href="/img/${p.image}-${imgWidths(p.image).slice(-1)[0]}w.webp" data-lightbox data-caption="${esc(`${p.type} · ${p.town}`)}">
            ${img(p.image, { alt: p.alt, sizes: GALLERY_SIZES, w: 480, h: 600 })}
          </a>
          <p class="gallery-caption">${esc(p.type)} <span aria-hidden="true">·</span> ${esc(p.town)}</p>
        </li>`;
}
const galleryList = (list, opts) => list.map((p) => galleryItem(p, opts)).join('\n        ');
const featuredProjects = () => galleryList(site.projects.filter((p) => p.featured));

function galleryChips() {
  const used = new Set(site.projects.map((p) => p.category));
  const cats = site.galleryCategories.filter((c) => used.has(c.id));
  return [`<button class="chip" type="button" data-filter="all" aria-pressed="true">All</button>`]
    .concat(cats.map((c) => `<button class="chip" type="button" data-filter="${c.id}" aria-pressed="false">${esc(c.label)}</button>`))
    .join('\n          ');
}

const faqList = (items) => items.map((f) => (typeof f === 'string' ? site.faqs.find((x) => x.id === f) : f)).map((f) => {
  if (!f) throw new Error('Unknown FAQ id');
  return f;
});

function faqItems(items) {
  return faqList(items)
    .map(
      (f) => `<details class="faq-item">
          <summary>${esc(f.q)}</summary>
          ${confirm(f.confirm)}
          <div class="faq-answer"><p>${esc(faqText(f.a))}</p></div>
        </details>`
    )
    .join('\n        ');
}

function trustBadges() {
  const items = [];
  if (site.flags.showRating && site.rating) {
    const r = site.rating;
    const stars = '★'.repeat(Math.round(r.value)) + '☆'.repeat(5 - Math.round(r.value));
    items.push(
      `<li class="trust-badge trust-rating"><a href="${esc(r.url)}" rel="noopener" target="_blank"><strong>${r.value.toFixed(1)}</strong> <span class="stars" aria-hidden="true">${stars}</span> <span class="rating-count">${r.count} ${esc(r.source)} reviews</span><span class="visually-hidden"> (opens in new tab)</span></a></li>`
    );
  }
  const badge = (label, url) =>
    url
      ? `<li class="trust-badge"><a href="${esc(url)}" rel="noopener" target="_blank">${label}<span class="visually-hidden"> (opens in new tab)</span></a></li>`
      : `<li class="trust-badge" data-placeholder>${label}</li>`;
  items.push(badge('Facebook', site.socials.facebook));
  items.push(badge('Houzz', site.socials.houzz));
  items.push(badge('BBB', site.socials.bbb));
  items.push(badge('Yelp', site.socials.yelp));
  items.push(`<li class="trust-badge trust-licensed">${icon.check} ${esc(site.licenseText)}</li>`);
  return items.join('\n        ');
}

function testimonialsSection(limit = 3, moreLink = true) {
  if (!site.flags.showReviews || !site.reviews.length) {
    return '<!-- Testimonials hidden: showReviews is false or site.reviews is empty. Add real reviews in site.js. -->';
  }
  const cards = site.reviews
    .slice(0, limit)
    .map(
      (r) => `<li class="card testimonial">
          <blockquote><p>“${esc(r.quote)}”</p></blockquote>
          <p class="testimonial-meta"><strong>${esc(r.name)}</strong><br>${[r.project, r.town, r.source && r.source + ' review'].filter(Boolean).map(esc).join(' · ')}</p>
        </li>`
    )
    .join('');
  const more = moreLink ? `\n      <p class="section-foot"><a class="text-link" href="/about/#reviews">Read more reviews ${icon.arrow}</a></p>` : '';
  return `<section class="section" aria-labelledby="reviews-title">
    <div class="container">
      <div class="section-head">
        <h2 id="reviews-title">What homeowners say</h2>
      </div>
      <ul class="grid grid-3" role="list">${cards}</ul>${more}
    </div>
  </section>`;
}

function footerSocials() {
  const s = site.socials;
  return [
    ['Google', s.google],
    ['Facebook', s.facebook],
    ['Houzz', s.houzz],
    ['Yelp', s.yelp],
    ['BBB', s.bbb],
  ]
    .map(([label, url]) =>
      url
        ? `<li><a href="${esc(url)}" rel="noopener" target="_blank">${label}<span class="visually-hidden"> (opens in new tab)</span></a></li>`
        : `<li><span class="muted-link" data-placeholder>${label}</span></li>`
    )
    .join('');
}

function microTrust() {
  return (
    site.microTrust.map((m) => `<li>${esc(m)}</li>`).join('') + confirm('Locally owned; free in-home estimates')
  );
}

function businessJsonLd() {
  const sameAs = Object.entries(site.socials)
    .filter(([k, v]) => v && k !== 'googleReview')
    .map(([, v]) => v);
  const data = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': site.url + '/#business',
    name: site.name,
    legalName: site.legalName,
    url: site.url + '/',
    telephone: site.phoneHref.replace('tel:', ''),
    email: site.email,
    image: site.url + '/og-default.jpg',
    logo: site.url + '/img/logo-black-600.png',
    description: site.description,
    founder: { '@type': 'Person', name: site.owner.name },
    areaServed: areaServed(),
    sameAs,
    openingHoursSpecification: (site.hours || [])
      .filter((h) => h.open)
      .map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.dayCodes, opens: h.open, closes: h.close })),
  };
  if (site.flags.showRating && site.rating && site.flags.showReviews && site.reviews.length) {
    data.aggregateRating = { '@type': 'AggregateRating', ratingValue: site.rating.value, reviewCount: site.rating.count };
  }
  return ld(data);
}

const ld = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

function faqJsonLd(items) {
  return ld({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqList(items).map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: faqText(f.a) } })),
  });
}

const businessRef = () => ({ '@type': 'HomeAndConstructionBusiness', '@id': site.url + '/#business', name: site.name, url: site.url + '/', telephone: site.phoneHref.replace('tel:', '') });
const areaServed = () =>
  towns.map((t) => (t.state === 'IL' ? { '@type': 'AdministrativeArea', name: 'Lake County, IL' } : { '@type': 'City', name: `${t.name}, ${t.state}` }));

// ---------- blog (tiny markdown subset: ## headings, lists, **bold**, [links](/x)) ----
function inlineMd(text) {
  return esc(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, label, href) => {
      // Internal links get the trailing slash our folder-per-page URLs use.
      const h = href.startsWith('/') && !/[/#?]$/.test(href) && !href.includes('#') && !path.extname(href) ? href + '/' : href;
      return `<a href="${h}">${label}</a>`;
    });
}
function markdown(md) {
  return md
    .trim()
    .split(/\n\s*\n/)
    .map((block) => {
      const b = block.trim();
      if (b.startsWith('<!--')) return b;
      if (b.startsWith('### ')) return `<h3>${inlineMd(b.slice(4))}</h3>`;
      if (b.startsWith('## ')) return `<h2>${inlineMd(b.slice(3))}</h2>`;
      const lines = b.split('\n');
      if (lines.every((l) => /^[-*] /.test(l))) return `<ul>${lines.map((l) => `<li>${inlineMd(l.slice(2))}</li>`).join('')}</ul>`;
      // A paragraph may start with a [CONFIRM] comment line.
      const lead = [];
      while (lines.length && lines[0].trim().startsWith('<!--')) lead.push(lines.shift().trim());
      return lead.join('\n') + (lead.length ? '\n' : '') + `<p>${inlineMd(lines.join(' '))}</p>`;
    })
    .join('\n          ');
}
function loadPosts() {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const raw = fs.readFileSync(path.join(BLOG_DIR, f), 'utf8');
      const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
      if (!m) throw new Error(`Missing front matter in ${f}`);
      const meta = {};
      for (const line of m[1].split('\n')) {
        const kv = line.match(/^(\w+):\s*"?(.*?)"?\s*$/);
        if (kv) meta[kv[1]] = kv[2];
      }
      const words = m[2].replace(/<!--[\s\S]*?-->/g, '').split(/\s+/).filter(Boolean).length;
      return { ...meta, slug: f.replace(/\.md$/, ''), body: markdown(m[2]), minutes: Math.max(1, Math.round(words / 220)) };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}
const posts = loadPosts();
const dateLabel = (iso) =>
  new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

function postCard(p) {
  return `<li class="card post-card">
          <div class="card-body">
            <p class="eyebrow">${esc(p.category)}</p>
            <h3 class="card-title"><a class="card-link" href="/blog/${p.slug}/">${esc(p.title)}</a></h3>
            <p>${esc(p.excerpt)}</p>
            <p class="post-card-meta"><time datetime="${p.date}">${dateLabel(p.date)}</time> · ${p.minutes} min read</p>
          </div>
        </li>`;
}

// ---------- breadcrumbs (visible trail + BreadcrumbList) ---------------------
const pageNames = {
  '/services/': 'Services',
  '/gallery/': 'Gallery',
  '/about/': 'About',
  '/contact/': 'Contact',
  '/service-areas/': 'Service Areas',
  '/blog/': 'Blog',
  '/privacy/': 'Privacy',
};
site.services.forEach((s) => (pageNames[`/services/${s.slug}/`] = s.name));
towns.forEach((t) => (pageNames[`/service-areas/${t.slug}/`] = t.name));
posts.forEach((p) => (pageNames[`/blog/${p.slug}/`] = p.title));

function crumbsFor(pagePath) {
  if (pagePath === '/' || !pageNames[pagePath]) return null;
  const parts = pagePath.split('/').filter(Boolean);
  const trail = [{ name: 'Home', path: '/' }];
  parts.forEach((_, i) => {
    const p = '/' + parts.slice(0, i + 1).join('/') + '/';
    if (pageNames[p]) trail.push({ name: pageNames[p], path: p });
  });
  return trail;
}
function breadcrumbs(pagePath) {
  const trail = crumbsFor(pagePath);
  if (!trail) return { html: '', json: '' };
  const html = `<nav class="breadcrumbs" aria-label="Breadcrumb"><ol>${trail
    .map((c, i) =>
      i === trail.length - 1 ? `<li><span aria-current="page">${esc(c.name)}</span></li>` : `<li><a href="${c.path}">${esc(c.name)}</a></li>`
    )
    .join('')}</ol></nav>`;
  const json = ld({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: site.url + c.path })),
  });
  return { html, json };
}

// ---------- hub page pieces --------------------------------------------------
function countyGroups() {
  const groups = [];
  for (const t of towns) {
    let g = groups.find((x) => x.county === t.county);
    if (!g) groups.push((g = { county: t.county, state: t.state, towns: [] }));
    g.towns.push(t);
  }
  return groups
    .map(
      (g) => `<section class="county-group" aria-labelledby="county-${slugify(g.county)}">
          <h2 id="county-${slugify(g.county)}" class="h3-size">${esc(g.county)}, ${g.state}</h2>
          <ul class="town-cards" role="list">${g.towns
            .map(
              (t) => `<li><a class="town-card" href="/service-areas/${t.slug}/"><span class="town-card-name">${esc(t.name)}</span><span class="town-card-blurb">${esc(
                (townCopy[t.slug] || {}).blurb || ''
              )}</span></a></li>`
            )
            .join('')}</ul>
        </section>`
    )
    .join('\n        ');
}
function slugify(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

const arrowLink = (href, label) => `<li><a href="${href}">${esc(label)} ${icon.arrow}</a></li>`;
const serviceLinksArrow = () => site.services.map((s) => arrowLink(`/services/${s.slug}/`, s.name)).join('');

function reviewLinks() {
  const s = site.socials;
  const items = [];
  if (s.google) {
    const label = site.flags.showRating && site.rating ? `Google: ${site.rating.value.toFixed(1)} from ${site.rating.count} reviews` : 'Google';
    items.push([label, s.google]);
  }
  items.push(['Facebook', s.facebook], ['Houzz', s.houzz], ['Yelp', s.yelp], ['BBB', s.bbb]);
  return items
    .filter(([, url]) => url)
    .map(([label, url]) => `<li><a href="${esc(url)}" rel="noopener" target="_blank">${esc(label)}<span class="visually-hidden"> (opens in new tab)</span> ${icon.arrow}</a></li>`)
    .join('');
}
const ratingLine = () =>
  site.flags.showRating && site.rating
    ? `<strong>${site.rating.value.toFixed(1)}-star rating on ${esc(site.rating.source)}</strong> from ${site.rating.count} reviews. <a href="${esc(site.rating.url)}" rel="noopener" target="_blank">Read them<span class="visually-hidden"> on ${esc(site.rating.source)} (opens in new tab)</span></a>.`
    : '<strong>Reviews on Google, Houzz, Yelp and Facebook.</strong>';

const lakeCountyNote = () =>
  site.flags.showLakeCounty
    ? `<p class="area-note">We also take on select projects in Lake County, Illinois, just across the state line. <!-- [CONFIRM] Lake County, IL wording --></p>`
    : '';

// ---------- tokens -----------------------------------------------------------
const baseTokens = {
  name: esc(site.name),
  legalName: esc(site.legalName),
  phone: esc(site.phone),
  phoneHref: site.phoneHref,
  email: esc(site.email),
  year: String(new Date().getFullYear()),
  url: site.url,
  description: esc(site.description),
  shortDescription: esc(site.shortDescription),
  ownerName: esc(site.owner.name),
  ownerFirstName: esc(site.owner.firstName),
  ownerTitle: esc(site.owner.title),
  responseTime: esc(site.responseTime),
  licenseText: esc(site.licenseText),
  sisterName: sisterName(),
  sisterVisit: site.sister.url
    ? `<a class="text-link" href="${esc(site.sister.url)}" rel="noopener">Visit ${esc(site.sister.name)} ${icon.arrow}</a>`
    : '',
  sisterCard: site.sister.url
    ? `<li><a href="${esc(site.sister.url)}" rel="noopener">Water damage? ${esc(site.sister.name)} ${icon.arrow}</a></li>`
    : '',
  hoursList: hoursList(),
  townListText: esc(listText(wiTowns.map((t) => t.name))),
  placeholderTag: placeholderTag(),
  robotsMeta: site.prototype ? '<meta name="robots" content="noindex, nofollow">' : '',
  analyticsScript:
    site.analytics && site.analytics.cloudflareToken && !site.prototype
      ? `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='${JSON.stringify({ token: site.analytics.cloudflareToken })}'></script>`
      : '',
  privacyAnalytics:
    site.analytics && site.analytics.cloudflareToken
      ? 'This site does not use advertising cookies. We use Cloudflare Web Analytics to count visits and see which pages are popular. It does not set cookies, does not track you across other sites, and does not collect personal information.'
      : 'This site does not use advertising cookies or third-party tracking. If we add basic, privacy-friendly visitor statistics in the future, we will update this page.',
  city: esc(site.city),
  state: esc(site.state),
  houzzUrl: esc(site.socials.houzz || '#'),
  facebookUrl: esc(site.socials.facebook || '#'),
  ratingLine: ratingLine(),
  reviewLinks: reviewLinks(),
  galleryChips: galleryChips(),
  galleryAll: galleryList(site.projects, { withCategory: true }),
  countyGroups: countyGroups(),
  lakeCountyNote: lakeCountyNote(),
  postCards: posts.map(postCard).join('\n        '),
  privacyUpdated: PRIVACY_UPDATED,
  serviceLinksArrow: serviceLinksArrow(),
  formHeading: 'Get a free estimate',
  townOptions: townOptions(),
  projectTypeOptions: projectTypeOptions(),
  timelineOptions: timelineOptions(),
  townLinks: townLinks(),
  serviceLinks: serviceLinks(),
  serviceCards: serviceCards(),
  featuredProjects: featuredProjects(),
  homeFaqs: faqItems(site.homeFaqs),
  homeFaqJsonLd: faqJsonLd(site.homeFaqs),
  businessJsonLd: businessJsonLd(),
  trustBadges: trustBadges(),
  testimonialsSection: testimonialsSection(),
  testimonialsAll: testimonialsSection(6, false),
  footerSocials: footerSocials(),
  microTrust: microTrust(),
  // The big portrait column only shows once a real 4:5 photo is in site.owner.photo.
  ownerPortraitBlock: site.owner.photo
    ? `<div class="owner-portrait"><img src="/${site.owner.photo}" width="800" height="1000" alt="${esc(site.owner.name)}, owner of ${esc(site.name)}" loading="lazy"></div>`
    : '',
  ownerClass: site.owner.photo ? '' : ' owner-solo',
  ownerAvatar: site.owner.avatar
    ? `<img class="signoff-avatar" src="/${site.owner.avatar}" width="104" height="104" alt="${esc(site.owner.name)}" loading="lazy">`
    : '',
  'icon.phone': icon.phone,
  'icon.arrow': icon.arrow,
  'icon.layers': icon.layers,
  'icon.home': icon.home,
  'icon.chat': icon.chat,
  'icon.check': icon.check,
};

function fill(html, extra = {}) {
  const tokens = { ...baseTokens, ...extra };
  return html.replace(/\{\{([\w.]+)\}\}/g, (m, key) => {
    if (key in tokens) return tokens[key];
    console.warn(`  ! unknown token ${m}`);
    return m;
  });
}

// ---------- includes -------------------------------------------------------
function includes(html, depth = 0) {
  if (depth > 5) throw new Error('Include depth exceeded');
  return html.replace(/<!--\s*@include\s+([\w./-]+)\s*-->/g, (m, rel) => {
    const file = path.join(SRC, rel);
    if (!fs.existsSync(file)) throw new Error(`Missing partial: ${rel}`);
    return includes(fs.readFileSync(file, 'utf8'), depth + 1);
  });
}

// ---------- build -------------------------------------------------------------
const SKIP_DIRS = new Set(['partials', 'templates']);
const pages = [];

function pagePathFor(rel) {
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'index.html'.length);
  return '/' + rel;
}

function renderPage(rawHtml, pagePath, extra = {}) {
  // The action bar is hidden on /contact/; expand it before tokens so its own tokens fill.
  const actionBar = pagePath === '/contact/' ? '' : '<!-- @include partials/action-bar.html -->';
  const html = includes(includes(rawHtml).replace('{{actionBar}}', actionBar));
  const hasForm = html.includes('id="estimate"');
  const crumbs = breadcrumbs(pagePath);
  const tokens = {
    path: pagePath,
    canonical: site.url + pagePath,
    navLinks: navLinks(pagePath),
    // Estimate links jump to this page's form when it has one, else to /contact/.
    estimateHref: hasForm ? '#estimate' : '/contact/',
    breadcrumbs: crumbs.html,
    breadcrumbJsonLd: crumbs.json,
    ...extra,
  };
  // Two passes: page-specific copy may itself contain {{tokens}}.
  let out = fill(html, tokens);
  if (/\{\{[\w.]+\}\}/.test(out)) out = fill(out, tokens);
  return pagePath === '/contact/' ? out.replace(/ has-action-bar/, '') : out;
}

function writePage(pagePath, html) {
  const out = path.join(DIST, pagePath, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  pages.push({ path: pagePath });
}

function checkMeta(pagePath, title, desc) {
  const t = title.replace(/&amp;/g, '&');
  const d = desc.replace(/&amp;/g, '&');
  if (t.length > 70) console.warn(`  ! long title (${t.length}) on ${pagePath}`);
  if (d.length < 120 || d.length > 160) console.warn(`  ! meta description is ${d.length} chars on ${pagePath}`);
}

function walk(dir, relBase = '') {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const rel = path.join(relBase, entry.name);
    const from = path.join(dir, entry.name);
    const to = path.join(DIST, rel);
    if (entry.isDirectory()) {
      if (!relBase && SKIP_DIRS.has(entry.name)) continue;
      fs.mkdirSync(to, { recursive: true });
      walk(from, rel);
    } else if (entry.name.endsWith('.html')) {
      const pagePath = pagePathFor(rel.split(path.sep).join('/'));
      fs.writeFileSync(to, renderPage(fs.readFileSync(from, 'utf8'), pagePath));
      pages.push({ path: pagePath, rel });
    } else {
      fs.copyFileSync(from, to);
    }
  }
}

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });
walk(SRC);

const tpl = (name) => fs.readFileSync(path.join(SRC, 'templates', name), 'utf8');
const paras = (list, firstClass = '') =>
  list.map((t, i) => `<p${i === 0 && firstClass ? ` class="${firstClass}"` : ''}>${t}</p>`).join('\n          ');

// ---------- service pages ----------------------------------------------------
const serviceTpl = tpl('service.html');
for (const svc of site.services) {
  const c = serviceCopy.find((x) => x.slug === svc.slug);
  if (!c) {
    console.warn(`  ! no copy for service ${svc.slug}; it gets a stub`);
    continue;
  }
  const pagePath = `/services/${svc.slug}/`;
  let strip = site.projects.filter((p) => p.services.includes(svc.slug));
  if (strip.length < 3) strip = site.projects.filter((p) => p.category === 'showers');
  const heroProject = site.projects.find((p) => p.image === svc.image);
  const serviceLd = ld({
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: svc.name,
    serviceType: svc.name,
    description: c.metaDescription,
    url: site.url + pagePath,
    provider: businessRef(),
    areaServed: areaServed(),
  });
  checkMeta(pagePath, c.title, c.metaDescription);
  writePage(
    pagePath,
    renderPage(serviceTpl, pagePath, {
      pageTitle: esc(c.title),
      metaDescription: esc(c.metaDescription),
      h1: esc(c.h1),
      serviceName: esc(svc.name),
      introHtml: paras(c.intro, 'lead'),
      heroImage:
        img(svc.image, {
          alt: svc.alt,
          sizes: '(min-width: 900px) 520px, 92vw',
          w: heroProject ? heroProject.w : 800,
          h: heroProject ? heroProject.h : 600,
          lazy: false,
          priority: true,
        }) + (svc.placeholder ? placeholderTag() : ''),
      includedList: c.included.map((i) => `<li>${i}</li>`).join(''),
      includedConfirm: confirm(c.includedConfirm || svc.confirm),
      optionsIntro: c.optionsIntro,
      optionsHtml: c.options.map((o) => `<li class="option-card"><h3>${o.h}</h3><p>${o.p}</p></li>`).join(''),
      stepsHtml: c.steps
        .map((st, i) => `<li class="process-step"><span class="process-num" aria-hidden="true">${i + 1}</span><h3>${st.h}</h3><p>${st.p}</p></li>`)
        .join(''),
      stepsConfirm: confirm(c.stepsConfirm),
      whyTitle: c.why.title,
      whyHtml: paras(c.why.paragraphs),
      whyConfirm: confirm(c.why.confirm),
      galleryStrip: galleryList(strip.slice(0, 6)),
      galleryNote: c.galleryNote ? `<p>${c.galleryNote}</p>` : '',
      faqItems: faqItems(c.faqs),
      faqJsonLd: faqJsonLd(c.faqs),
      serviceJsonLd: serviceLd,
      otherServices: site.services.filter((x) => x.slug !== svc.slug).map((x) => arrowLink(`/services/${x.slug}/`, x.name)).join(''),
    })
  );
}

// ---------- town pages ---------------------------------------------------------
const townTpl = tpl('town.html');
for (const t of towns) {
  const c = townCopy[t.slug];
  if (!c) {
    console.warn(`  ! no copy for town ${t.slug}; it gets a stub`);
    continue;
  }
  const pagePath = `/service-areas/${t.slug}/`;
  const own = site.projects.filter((p) => p.town === t.name);
  const strip = own.length ? own : site.projects.filter((p) => (c.nearbyPhotos || []).includes(p.town));
  const title = `Tile Installer in ${t.name}, ${t.state} | ${site.name}`;
  const desc = `Tile showers, bathroom remodels, backsplashes and floors in ${t.name}, ${t.state}, from a local, owner-run installer. Request your free estimate today.`;
  checkMeta(pagePath, title, desc);
  writePage(
    pagePath,
    renderPage(townTpl, pagePath, {
      pageTitle: esc(title),
      metaDescription: esc(desc),
      townName: esc(t.name),
      townState: t.state,
      county: esc(t.county),
      intro: esc(c.intro),
      homesHtml: paras(c.homes.map(esc)),
      projectsText: esc(c.projects),
      workHeading: own.length ? `Projects in ${esc(t.name)}` : `Recent work near ${esc(t.name)}`,
      galleryStrip: galleryList(strip.slice(0, 4)),
      faqItems: faqItems(c.faqs),
      faqJsonLd: faqJsonLd(c.faqs),
      nearbyLinks: c.nearby
        .map((slug) => towns.find((x) => x.slug === slug))
        .filter(Boolean)
        .map((x) => `<li><a href="/service-areas/${x.slug}/">${esc(x.name)}</a></li>`)
        .join(''),
    })
  );
}

// ---------- blog posts ---------------------------------------------------------
const postTpl = tpl('post.html');
for (const p of posts) {
  const pagePath = `/blog/${p.slug}/`;
  const title = `${p.title} | ${site.name}`;
  checkMeta(pagePath, p.title, p.excerpt);
  writePage(
    pagePath,
    renderPage(postTpl, pagePath, {
      pageTitle: esc(title),
      metaDescription: esc(p.excerpt),
      postTitle: esc(p.title),
      postCategory: esc(p.category),
      postDate: p.date,
      postDateLabel: dateLabel(p.date),
      readingTime: String(p.minutes),
      postBody: p.body,
      morePosts: posts.filter((x) => x.slug !== p.slug).slice(0, 2).map(postCard).join(''),
      postJsonLd: ld({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: p.title,
        description: p.excerpt,
        datePublished: p.date,
        dateModified: p.date,
        author: { '@type': 'Person', name: site.owner.name, jobTitle: site.owner.title },
        publisher: businessRef(),
        image: site.url + '/og-default.jpg',
        mainEntityOfPage: site.url + pagePath,
      }),
    })
  );
}

// Stub pages for any route still missing (e.g. a town with no copy yet), so there are no broken links.
const stubTemplate = tpl('stub.html');
const stubRoutes = [
  ...site.stubs,
  ...site.services.map((s) => ({ path: `/services/${s.slug}/`, title: `${s.name} in Kenosha & Racine County`, phase: 2 })),
  ...towns.map((t) => ({ path: `/service-areas/${t.slug}/`, title: `Tile Installation in ${t.name}${t.state === 'WI' ? ', WI' : ''}`, phase: 3 })),
];
let stubCount = 0;
for (const r of stubRoutes) {
  const out = path.join(DIST, r.path, 'index.html');
  if (fs.existsSync(out)) continue;
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const form = r.path === '/contact/' ? 'estimate-form.html' : 'estimate-form-short.html';
  const html = stubTemplate.replace('partials/STUBFORM', `partials/${form}`);
  fs.writeFileSync(out, renderPage(html, r.path, { stubTitle: esc(r.title), stubPhase: String(r.phase) }));
  stubCount++;
}

// sitemap.xml: real pages only (no stubs, thanks or 404).
const today = new Date().toISOString().slice(0, 10);
const indexable = pages.filter((p) => !['/thanks/', '/404.html'].includes(p.path)).sort((a, b) => a.path.localeCompare(b.path));
fs.writeFileSync(
  path.join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexable
    .map((p) => `  <url><loc>${site.url}${p.path}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`
);
fs.writeFileSync(
  path.join(DIST, 'robots.txt'),
  site.prototype
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`
);

console.log(`Built ${pages.length} pages + ${stubCount} stubs into dist/`);
