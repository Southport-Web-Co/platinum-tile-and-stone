# CONFIRM — claims Myles needs to approve

Every item below is draft copy or a placeholder on the prototype. Each one is also marked `<!-- [CONFIRM] -->` in the HTML or `// [CONFIRM]` in `site.js`. Nothing here is a fact until Myles confirms it.

## Business details (`site.js`)
- [ ] **Domain**: `platinumtileandstone.com` is assumed. It drives canonical URLs, the sitemap and structured data.
- [ ] **Form notification email**: `platinumtileandstonellc@gmail.com`. Set it in the Netlify dashboard under Forms → Notifications.
- [ ] **Typical response time**: "1 business day". Shown on the closing CTA and `/thanks/`.
- [ ] **Hours**: not shown yet (needed for `/contact/`).
- [ ] **License and insurance wording**: "Licensed & insured" (trust strip, footer, FAQ).
- [ ] **Micro-trust line** under the hero buttons: "Locally owned · Licensed & insured · Free in-home estimates". Confirm each claim.
- [ ] **Social profile URLs**: Houzz, Yelp and BBB are missing; only Facebook is linked. Missing ones show greyed out.
- [ ] **Google Business Profile**: the brief says there isn't one yet, but the old site linked `share.google/ANRjQtS8aokTaI82J`. Which is right? Once it exists, set `socials.googleReview` and point the `/review` redirect at it.
- [ ] **Sister company URL**: Platinum Restoration & Remediation. Links show `#` until it's set.
- [ ] **Berea Local URL** in the footer credit (`builtBy.url`).

## Brand
- [ ] **Logo**: the header uses a placeholder "P" wordmark. Need a transparent SVG or large PNG.
- [ ] **Owner portrait**: placeholder monogram. Need a 4:5 portrait of Myles and a few on-the-job photos.

## Homepage copy
- [ ] **Owner story** ("Meet the owner"): draft in Myles's voice. Needs his answers to the interview prompts: how he got into tile, years in the trade, what he does that others skip, why he started the company. Also confirm "I'm on every job myself."
- [ ] **Value card, "Prep you never see"**: walls flattened, floors leveled, and every shower pan waterproofed and flood-tested before tile goes on.
- [ ] **Value card, "A clean, respected home"**: floor protection, dust containment, daily cleanup.
- [ ] **Value card, "Straight answers"**: written estimates, realistic timelines, change discussed before price changes.
- [ ] **Five-step process**, especially the **dry-lay walkthrough** before setting.
- [ ] **Project captions**: town and project type for all 8 featured photos. These were carried over from the old site and Lake Geneva and Mount Pleasant aren't in the listed service area.

## Services
- [ ] **Service list**: are all six right? Anything he doesn't want to do?
- [ ] **Tile flooring**: heated floor systems offered?
- [ ] **Natural stone**: marble, travertine, slate?
- [ ] **Tile repair & regrouting**: does he want small jobs? The card uses a placeholder photo.

## FAQ answers
- [ ] **Cost**: add honest price ranges only if Myles provides them. It currently explains what drives cost.
- [ ] **Timeline**: typical durations, if he wants to state them.
- [ ] **Customer-supplied tile**: OK to install tile the homeowner buys?
- [ ] **Demolition and disposal** included?
- [ ] **Waterproofing system** (e.g. Schluter KERDI or RedGard) and the **24-hour flood test**.
- [ ] **License and insurance**, and whether a certificate of insurance can be provided.
- [ ] **Warranty terms** (not on the homepage yet; needed before any warranty claim appears).

## Reviews
- [ ] **No reviews are shown.** The old site's testimonials were placeholders attributed to "Homeowner", so they were dropped. Collect 3–6 real reviews (Facebook, Yelp, Houzz, BBB) with permission, add them to `site.reviews`, and set `flags.showReviews = true`.
- [ ] **Rating**: hidden until a real Google rating exists (`flags.showRating`).
