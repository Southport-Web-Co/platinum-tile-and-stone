#!/usr/bin/env node
// ---------------------------------------------------------------------------
// Zero-dependency build: node build.js
//  1. Copies src/ to dist/ (except partials/ and templates/).
//  2. Expands <!-- @include partials/x.html --> markers (nested allowed).
//  3. Replaces {{tokens}} from site.js, including generated sections.
//  4. Generates stub pages for routes not built yet, sitemap.xml, robots.txt.
// Output is plain HTML.
// ---------------------------------------------------------------------------
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const SRC = path.join(ROOT, 'src');
const DIST = path.join(ROOT, 'dist');
const site = require('./site.js');

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const confirm = (note) => (note ? `<!-- [CONFIRM] ${note} -->` : '');
const placeholderTag = () => (site.prototype ? '<span class="ph-tag" aria-hidden="true">Placeholder</span>' : '');
const draftTag = () => (site.prototype ? '<span class="ph-tag inline-tag" aria-hidden="true">Draft copy</span>' : '');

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

function featuredProjects() {
  return site.projects
    .map(
      (p, i) => `<li class="gallery-item">
          <a class="gallery-link" href="/img/${p.image}-${imgWidths(p.image).slice(-1)[0]}w.webp" data-lightbox data-index="${i}" data-caption="${esc(`${p.type} · ${p.town}`)}">
            ${img(p.image, { alt: p.alt, sizes: '(min-width: 1200px) 280px, (min-width: 640px) 30vw, 46vw', w: 480, h: 600 })}
          </a>
          <p class="gallery-caption">${esc(p.type)} <span aria-hidden="true">·</span> ${esc(p.town)}</p>
        </li>`
    )
    .join('\n        ');
}

function faqItems(ids) {
  return ids
    .map((id) => site.faqs.find((f) => f.id === id))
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
  items.push(`<li class="trust-badge trust-licensed">${icon.check} ${esc(site.licenseText)} ${confirm('License/insurance wording')}</li>`);
  return items.join('\n        ');
}

function testimonialsSection() {
  if (!site.flags.showReviews || !site.reviews.length) {
    return '<!-- Testimonials hidden: showReviews is false or site.reviews is empty. Add real reviews in site.js. -->';
  }
  const cards = site.reviews
    .slice(0, 3)
    .map(
      (r) => `<li class="card testimonial">
          <blockquote><p>“${esc(r.quote)}”</p></blockquote>
          <p class="testimonial-meta"><strong>${esc(r.name)}</strong><br>${esc(r.town)} · ${esc(r.project)}</p>
        </li>`
    )
    .join('');
  return `<section class="section" aria-labelledby="reviews-title">
    <div class="container">
      <div class="section-head">
        <p class="eyebrow">Reviews</p>
        <h2 id="reviews-title">What homeowners say</h2>
      </div>
      <ul class="grid grid-3" role="list">${cards}</ul>
      <p class="section-foot"><a class="text-link" href="/about/#reviews">Read more reviews ${icon.arrow}</a></p>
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
    site.microTrust.map((m) => `<li>${esc(m)}</li>`).join('') + confirm('Each micro-trust claim: ' + site.microTrust.join(' / '))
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
    logo: site.url + '/apple-touch-icon.png',
    description: site.description,
    founder: { '@type': 'Person', name: site.owner.name },
    areaServed: towns.map((t) =>
      t.state === 'IL'
        ? { '@type': 'AdministrativeArea', name: 'Lake County, IL' }
        : { '@type': 'City', name: `${t.name}, ${t.state}` }
    ),
    sameAs,
    openingHoursSpecification: (site.hours || [])
      .filter((h) => h.open)
      .map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.dayCodes, opens: h.open, closes: h.close })),
  };
  if (site.flags.showRating && site.rating && site.flags.showReviews && site.reviews.length) {
    data.aggregateRating = { '@type': 'AggregateRating', ratingValue: site.rating.value, reviewCount: site.rating.count };
  }
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

function faqJsonLd(ids) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: ids
      .map((id) => site.faqs.find((f) => f.id === id))
      .map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: faqText(f.a) } })),
  };
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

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
  draftTag: draftTag(),
  robotsMeta: site.prototype ? '<meta name="robots" content="noindex, nofollow">' : '',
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
  footerSocials: footerSocials(),
  microTrust: microTrust(),
  ownerPortrait: site.owner.photo
    ? `<img src="/${site.owner.photo}" width="800" height="1000" alt="${esc(site.owner.name)}, owner of ${esc(site.name)}" loading="lazy">`
    : `<div class="portrait-placeholder" data-placeholder role="img" aria-label="Portrait of ${esc(site.owner.name)} coming soon"><span>MP</span>${placeholderTag()}</div>`,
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
  const out = fill(html, {
    path: pagePath,
    canonical: site.url + pagePath,
    navLinks: navLinks(pagePath),
    // Estimate links jump to this page's form when it has one, else to /contact/.
    estimateHref: hasForm ? '#estimate' : '/contact/',
    ...extra,
  });
  return pagePath === '/contact/' ? out.replace(/ has-action-bar/, '') : out;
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

// Stub pages for routes later phases will build, so the prototype has no broken links.
const stubTemplate = fs.readFileSync(path.join(SRC, 'templates', 'stub.html'), 'utf8');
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
  // /contact/ gets the full form so Netlify registers the "estimate" form at deploy.
  const form = r.path === '/contact/' ? 'estimate-form.html' : 'estimate-form-short.html';
  const tpl = stubTemplate.replace('partials/STUBFORM', `partials/${form}`);
  fs.writeFileSync(out, renderPage(tpl, r.path, { stubTitle: esc(r.title), stubPhase: String(r.phase) }));
  stubCount++;
}

// sitemap.xml: real pages only (no stubs, thanks or 404).
const today = new Date().toISOString().slice(0, 10);
const indexable = pages.filter((p) => !['/thanks/', '/404.html'].includes(p.path));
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
