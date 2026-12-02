# Platinum Tile & Stone — site plan, copy notes, and local SEO

## 1. Sitemap

```
/                    Home — hero, services index, selected work, process,
                     designer/builder pitch, service area, quote CTA
/services            All five services, anchored (#custom-tile-work, etc.)
/gallery             Project grid with lightbox
/about               Story, four standards, trade positioning
/blog                Journal index
/blog/[slug]         Individual posts
/contact             Quote form, direct contact, service area
/sitemap.xml         Generated
/robots.txt          Generated
```

**What's deliberately missing, and when to add it:**

- **Individual service pages** (`/services/bathroom-remodeling`). Right now the
  five services are anchored sections on one page. Split them into real pages
  once there are 3+ project photos per service — a thin page ranks worse than a
  strong anchor. The data is already structured to make the split trivial.
- **Location pages** (`/tile-installer-pleasant-prairie`). Only worth building
  when you can write something genuinely specific about each town — housing
  stock, common bathroom sizes, actual jobs done there. Templated location
  pages with the town name swapped are the fastest way to get filtered.
- **Reviews section.** Blocked on having real reviews. See below.

## 2. Where the copy came from

Straight from the flyer, unchanged:

- "Beautiful Spaces. Built to Last." → the hero
- "Expert Tile. Exceptional Results." → hero subhead
- "Kitchen & Bathroom Remodeling" → hero eyebrow
- "Local. Reliable. Detail-Driven." → the light bar under the hero
- "Let's Build Your Dream Space." → the CTA band on every page
- "Get Your Free Quote Today!" → primary button text throughout
- "Elevate Your Home / With Quality Craftsmanship" → the trade section
- "From modern luxury to timeless classic, we bring your vision to life with
  precision, care, and premium materials." → hero body paragraph
- The five service names → the services grid, verbatim

From the Facebook page:

- "Tile, stone, flooring, kitchens and bathrooms are only the tip of the
  iceberg in our specialties" → paraphrased into the About page opening
- "We work closely with designers and local builders" → the entire
  designer/builder section on the home page. This is the most underused thing
  in their existing marketing. Most competitors only speak to homeowners, and
  trade referrals are higher-value and more repeatable than one-off jobs.

Written new, and **needs the owner's sign-off before launch**:

- The four-step process (walkthrough → quote → set-out → build)
- The four standards on the About page
- All the technical detail in the service descriptions — flood testing,
  dry-lay approval, absorption ratings, Schluter profiles
- "Family-run" on the About page
- The three blog posts

None of this is invented out of nothing — it's standard practice for a
detail-oriented tile contractor, which is exactly how the flyer positions them.
But it's stated as fact about *their* process, so Myles needs to read it and
confirm or correct. Anything he doesn't actually do should come out.

## 3. Local SEO — priority order

### First: Google Business Profile

I couldn't find one in search results, which means they're invisible for the
searches that actually convert. For a contractor, the map pack outranks the
website in importance. Before touching anything else:

1. Claim or create the profile at business.google.com.
2. Set the primary category to **Tile Contractor**. Add secondary categories:
   Bathroom Remodeler, Flooring Contractor, Countertop Contractor.
3. Since there's no storefront, set it as a **service-area business** and hide
   the address. List the towns from `serviceArea` in `src/lib/site.ts`.
4. Upload 20+ project photos. Geotagged, taken on site, not stock.
5. Add the website URL once it's live.
6. Post a project update every couple of weeks. It's a small ranking signal
   and a free channel.

### Second: reviews

There's a BBB profile, a Houzz profile, and a Yelp listing, but no visible
review volume anywhere. Reviews are the biggest single lever on map pack
ranking. A simple process:

- Text every finished customer a direct Google review link the day the job
  wraps, while they're still looking at a new bathroom.
- Aim for ten in the first ninety days, then a steady trickle.
- Reply to every one, including any negative ones.

### Third: the existing profiles

Make sure the business name, address, and phone are **byte-identical** across
Google, Facebook, BBB, Houzz, and Yelp. Inconsistent listings dilute the
signal. The Houzz profile already has project photos — link it from the site
once there's enough there to be worth sending traffic to.

### Fourth: the pages themselves

Already handled in the build:

- `HomeAndConstructionBusiness` structured data with service area, phone, and
  a service catalog
- Per-page titles and meta descriptions
- Generated `sitemap.xml` and `robots.txt`
- Semantic headings, real alt text, static generation for fast loads

### Terms worth targeting

Ordered roughly by how winnable they are for a small local shop:

| Term | Where it's targeted |
| --- | --- |
| tile installer Kenosha WI | Home, title tag |
| bathroom remodeling Kenosha | Home, services page |
| shower tile installation Kenosha | Services, blog post 1 |
| backsplash installation Kenosha | Services |
| bathroom remodel cost Kenosha | Blog post 2 |
| herringbone vs chevron tile | Blog post 3 |
| curbless shower Wisconsin | Services (bathroom remodeling) |
| natural stone contractor Racine County | Services |

The two commercial-intent terms at the top are the ones that pay. The blog
posts exist to catch people earlier in the process — someone googling what a
remodel costs is three months from hiring somebody.

## 4. Content cadence

One post a month is plenty and beats a burst of five followed by silence.
Topics that write themselves and fit the local angle:

- Heated bathroom floors in Wisconsin — worth it or not
- How long a bathroom remodel actually takes, week by week
- Grout: sanded vs. unsanded vs. epoxy
- Large-format tile in small bathrooms
- What to look for when hiring a tile installer (uncomfortable, good for trust)
- A single-project case study with before/after photos

The last one is the highest value per hour. Every finished job is a post.

## 5. Suggested launch sequence

1. Get real photos and the logo file from the owner.
2. Owner reviews all copy, corrects anything that isn't accurate.
3. Register the domain, update `site.url`.
4. Connect the form endpoint.
5. Push to GitHub, deploy to Vercel.
6. Set up Google Business Profile the same week.
7. Submit the sitemap in Google Search Console.
8. Add the website link to Facebook, Houzz, BBB, and Yelp.
9. Start asking for reviews.
