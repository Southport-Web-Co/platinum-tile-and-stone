# CONFIRM: open questions and decisions

Draft claims on the prototype are marked `<!-- [CONFIRM] -->` in the HTML or `// [CONFIRM]` in `site.js`. Nothing marked that way is a fact until Myles confirms it.

## Decided
- [x] **Business name**: "Platinum Tile & Stone" everywhere, with "&" and not "and".
- [x] **Domain**: `platinumtileandstone.com` is bought.
- [x] **Footer credit**: removed; there is no "Site by" line.
- [x] **Services**: he does full bathroom and kitchen remodels, fireplaces, small repair and regrout jobs, and heated floors. Service 1 is now "Bathroom Remodels & Showers," and the forms offer "Full bathroom remodel" and "Kitchen remodel."
- [x] **Service area**: the 12 towns from the old site plus Bristol. Lake County, IL stays off.
- [x] **Crew**: owner-operated. Myles is at every job, with a small crew when needed.
- [x] **Hours**: taken from the Google Business Profile. Mon–Wed and Fri 7am–5pm, Thu 7am–7pm, Sat 9am–5pm, Sun closed.
- [x] **Google rating**: 5.0 from 17 Google reviews (checked Dec 3, 2026), shown in the trust strip and linked to the profile.
- [x] **Reviews**: Myles OK'd quoting Google reviews (Dec 8, 2026). Six are on the site: three on Home, all six on About. Names are shortened to first name and last initial.
- [x] **No veteran mention**: Myles prefers it not be on the site. It isn't anywhere, and should stay off.
- [x] **Response time**: 1–3 business days. Larger jobs with designers or project managers are case by case; the contact page says so.
- [x] **Insurance**: "Fully insured & bonded." Proof of insurance (POI) on request, and a COI that can name outside contractors, designers or GCs. The site no longer says "licensed," because he didn't. Add it back only if he confirms a license.
- [x] **Warranty**: one year on all installation and coatings. He also favors brands with lifetime product warranties. On the Natural Stone FAQ and the About credentials.
- [x] **Full remodels**: his own team handles all remodel and construction work, plumbing and electrical included, in Wisconsin and Illinois. The heated-floor and lit-niche copy now says "our remodel team" instead of "a licensed electrician."
- [x] **Logo**: the real logo (Logo_Black.png and Logo_White.png in the repo root) is in the header, footer, favicon, Apple touch icon and share image.

## Listings cleanup (off-site)
Google wants the name, phone and web address to match exactly everywhere. A search on Dec 3, 2026 found:
- [ ] **Google Business Profile** name is "Platinum Tile & Stone **.LLC**", with a stray ". " and "LLC". Rename it to "Platinum Tile & Stone".
- [ ] **Facebook** page name is "Platinum Tile & Stone .LLC". Rename it the same way.
- [ ] **Houzz** lists the phone as **(292)** 945-7568; it should be (262).
- [ ] **BBB** lists "Platinum Tile and Stone, LLC". Change it to "&".
- [ ] **Street address**: Houzz shows 3416 59th St. The site shows no address, per the brief. Decide whether Google should show it or the profile should be set as a service-area business with the address hidden.
- [ ] **Look-alike business**: `platinumtilestonecare.com` ("Platinum Tile & Stone care": tile cleaning, sealing, stone polishing) shows up in the same search. Is it Myles's? If not, it competes for the same name and is worth knowing about.
- [ ] Add the new website address to every listing once the site is live.

## Still needed from Michael
- [x] **Houzz, Yelp and BBB profile URLs**: added to `site.js`.
- [ ] **GBP "write a review" link** (GBP dashboard → Ask for reviews) for the `/review` short link. It currently opens the profile.
- [x] **Old Next.js site**: taken down.
- [ ] **Sister company URL** once Platinum Restoration & Remediation is live. Until then its name shows without a link.

## Still needed from Myles
- [ ] **Process claims**: which waterproofing system he uses (e.g. Schluter KERDI or RedGard), whether he flood-tests every pan for 24 hours, and whether he does a dry-lay walkthrough before setting. These appear in the value cards, the process steps and two FAQs.
- [ ] **Value cards**: confirm floor protection, dust control, daily cleanup and written estimates.
- [ ] **Micro-trust line**: "Locally owned" and "Free in-home estimates". He gave the turnaround but didn't say whether estimates are always free, in-home and written.
- [ ] **FAQ answers**: price ranges (only if he wants them public), typical timelines, customer-supplied tile, and demolition and disposal.
- [ ] **Owner story**: answers to the five prompts in the brief. The current story is a draft in his voice.
- [ ] **Photos**:
  - town and project type for each featured photo
  - originals of the three flyer shots: the freestanding tub, the herringbone shower and the log-cabin bath
  - a repair or regrout photo
  - a 4:5 portrait of Myles
- [ ] **Flyer services**: does "Custom Solutions" (backlit niches, feature details) need its own name on the site?

## New pages: claims to confirm with Myles
These came with the service, town, about, contact and blog pages. Each is marked `<!-- [CONFIRM] -->` in the built HTML.
- [ ] **Installation methods** on the service pages:
  - uncoupling membranes under floors
  - testing floor heat before tile goes on
  - mitered corners on feature walls
  - white mortar under light marble
  - sealing stone before grouting
- [ ] **Backsplash timeline**: "set on one day, grouted the next."
- [ ] **Free in-home visit and written estimate**: stated on the contact page and in the estimate section on every service and town page.
- [ ] **About page credentials**:
  - Wisconsin LLC based in Kenosha
  - BBB listing (whether it's accredited or just listed)
- [ ] **About page story**: a draft in his voice, about 330 words. It should be replaced with his answers to the five owner-story prompts.
- [ ] **Town pages**: read each one for anything that doesn't match his experience. They describe local housing and the projects that come up there, and use phrases like "one of our most common projects."
- [ ] **Blog prices**: the bathroom-remodel cost post (ported from the old site) gives rough ranges such as "low five figures" and "mid five figures." He has to confirm them or they come out. A "fifteen years" claim in the shower-tile post was removed.
- [ ] **Privacy page**: a plain-language draft for him to review before launch.

## Photos still missing
- [ ] **Towns with no photos yet**: Bristol, Paddock Lake, Salem Lakes, Twin Lakes, Sturtevant, Union Grove and Burlington. Their pages show work from nearby towns, and say so.
- [ ] **Repair or regrout photos**: the repair page shows recent bathrooms instead, and says so.
- [ ] **More backsplash, floor, fireplace and stone photos**: each gallery category has only one or two right now.

## Launch checklist
- [ ] Set `prototype: false` in `site.js`. That removes noindex, opens `robots.txt` and hides the Placeholder and Draft tags.
- [ ] Resolve or remove every `[CONFIRM]` item above.
- [ ] Submit `https://platinumtileandstone.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
- [ ] Put the website address on the Google Business Profile and every listing.

