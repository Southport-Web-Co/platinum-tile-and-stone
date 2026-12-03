// ---------------------------------------------------------------------------
// Platinum Tile & Stone — single source of business data.
// Pages never hard-code phone numbers, emails, towns or services: build.js
// reads this file and fills {{tokens}} and generated sections from it.
// Anything marked confirm: '...' is a draft claim Myles must approve; the build
// writes it into the HTML as a <!-- [CONFIRM] --> comment. See CONFIRM.md.
// ---------------------------------------------------------------------------

const site = {
  // Prototype mode: adds noindex, blocks robots, and shows "Placeholder" tags.
  // Set to false at launch.
  prototype: true,

  name: 'Platinum Tile & Stone',
  legalName: 'Platinum Tile & Stone LLC',
  url: 'https://platinumtileandstone.com',
  description:
    'Bathroom remodels, custom tile showers, backsplashes and floors in Kenosha, Racine and nearby. Locally owned. Request a free estimate today.',
  shortDescription:
    'Tile, stone and remodeling for homes in Kenosha and Racine County. Kitchens, bathrooms, showers, floors, backsplashes and more.',

  phone: '(262) 945-7568',
  phoneHref: 'tel:+12629457568',
  email: 'platinumtileandstonellc@gmail.com',
  formRecipient: 'platinumtileandstonellc@gmail.com', // [CONFIRM] set in Netlify dashboard, not in code
  responseTime: '1 business day', // [CONFIRM] typical response time
  // From the Google Business Profile (Dec 2026). Keep in sync with GBP.
  hours: [
    { days: 'Monday–Wednesday', open: '07:00', close: '17:00', label: '7am–5pm', dayCodes: ['Monday', 'Tuesday', 'Wednesday'] },
    { days: 'Thursday', open: '07:00', close: '19:00', label: '7am–7pm', dayCodes: ['Thursday'] },
    { days: 'Friday', open: '07:00', close: '17:00', label: '7am–5pm', dayCodes: ['Friday'] },
    { days: 'Saturday', open: '09:00', close: '17:00', label: '9am–5pm', dayCodes: ['Saturday'] },
    { days: 'Sunday', label: 'Closed', dayCodes: [] },
  ],

  city: 'Kenosha',
  state: 'WI',

  licenseText: 'Licensed & insured', // [CONFIRM] exact wording
  microTrust: ['Locally owned', 'Licensed & insured', 'Free in-home estimates'], // [CONFIRM] each

  owner: {
    name: 'Myles Pestka',
    firstName: 'Myles',
    title: 'Owner',
    photo: null, // e.g. 'img/myles-pestka-800w.webp' (4:5 portrait) once provided
  },

  socials: {
    facebook: 'https://www.facebook.com/profile.php?id=100076524662418',
    houzz: 'https://www.houzz.com/professionals/tile-and-stone/platinum-tile-and-stone-llc-pfvwus-pf~188823806',
    yelp: 'https://www.yelp.com/biz/platinum-tile-and-stone-kenosha',
    bbb: 'https://www.bbb.org/us/wi/kenosha/profile/flooring-contractors/platinum-tile-stone-llc-0694-1000046129',
    google: 'https://share.google/3uTXlNX88hJx9tUjj', // Google Business Profile
    googleReview: null, // [CONFIRM] the GBP "Ask for reviews" link (g.page/r/.../review); powers /review
  },

  sister: {
    name: 'Platinum Restoration & Remediation',
    url: null, // not live yet: the band and footer show the name without a link until this is set
  },

  flags: {
    showLakeCounty: false,
    showReviews: false, // turn on once real reviews are in site.reviews
    showRating: true, // real Google rating below
  },

  // Service area: the 12 towns from the old site plus Bristol from the brief.
  // No street address is ever shown.
  towns: [
    { name: 'Kenosha', slug: 'kenosha', county: 'Kenosha County', state: 'WI' },
    { name: 'Pleasant Prairie', slug: 'pleasant-prairie', county: 'Kenosha County', state: 'WI' },
    { name: 'Somers', slug: 'somers', county: 'Kenosha County', state: 'WI' },
    { name: 'Bristol', slug: 'bristol', county: 'Kenosha County', state: 'WI' },
    { name: 'Paddock Lake', slug: 'paddock-lake', county: 'Kenosha County', state: 'WI' },
    { name: 'Salem Lakes', slug: 'salem-lakes', county: 'Kenosha County', state: 'WI' },
    { name: 'Twin Lakes', slug: 'twin-lakes', county: 'Kenosha County', state: 'WI' },
    { name: 'Racine', slug: 'racine', county: 'Racine County', state: 'WI' },
    { name: 'Mount Pleasant', slug: 'mount-pleasant', county: 'Racine County', state: 'WI' },
    { name: 'Sturtevant', slug: 'sturtevant', county: 'Racine County', state: 'WI' },
    { name: 'Union Grove', slug: 'union-grove', county: 'Racine County', state: 'WI' },
    { name: 'Burlington', slug: 'burlington', county: 'Racine County', state: 'WI' },
    { name: 'Lake Geneva', slug: 'lake-geneva', county: 'Walworth County', state: 'WI' },
    { name: 'Lake County, IL', slug: 'lake-county-il', county: 'Lake County', state: 'IL', flag: 'showLakeCounty' },
  ],

  services: [
    {
      name: 'Bathroom Remodels & Showers',
      slug: 'showers-and-bathrooms',
      formLabel: 'Shower / bathroom',
      blurb: 'Full bathroom remodels and custom tile showers, from curbless walk-ins to niches, benches and tub surrounds.',
      image: 'marble-mosaic-shower-bench-pleasant-prairie',
      alt: 'Walk-in shower with large-format grey wall tile, a marble mosaic floor, built-in bench and recessed shelves',
    },
    {
      name: 'Kitchen Backsplashes',
      slug: 'kitchen-backsplashes',
      formLabel: 'Kitchen backsplash',
      blurb: 'Subway, mosaic and slab-look backsplashes with clean edges around every outlet and cabinet.',
      image: 'marble-look-subway-backsplash-kenosha',
      alt: 'Kitchen with a grey marble-look subway tile backsplash behind a stainless range',
    },
    {
      name: 'Tile Flooring',
      slug: 'tile-flooring',
      formLabel: 'Flooring',
      blurb: 'Porcelain, ceramic, large-format and heated tile floors, set flat on a properly prepared base.',
      image: 'penny-tile-accent-bathroom-mount-pleasant',
      alt: 'Bathroom with a matte black hexagon tile floor and a white tile shower with a penny-tile stripe',
    },
    {
      name: 'Fireplaces & Feature Walls',
      slug: 'fireplaces-and-feature-walls',
      formLabel: 'Fireplace / feature wall',
      blurb: 'Fireplace surrounds, accent walls and lit niches that become the focal point of a room.',
      image: 'backlit-stone-niche-kenosha',
      alt: 'Tall backlit niche with a glowing textured panel set into a two-story wall',
    },
    {
      name: 'Natural Stone',
      slug: 'natural-stone',
      formLabel: 'Natural stone',
      blurb: 'Marble, travertine and slate, sealed and set with the materials each stone calls for.',
      image: 'slate-feature-wall-lake-geneva',
      alt: 'Two-story natural slate feature wall set on the diagonal in an open great room',
      confirm: 'Stone types: marble, travertine, slate',
    },
    {
      name: 'Tile Repair & Regrouting',
      slug: 'tile-repair-and-regrouting',
      formLabel: 'Repair / regrout',
      blurb: 'Cracked tile replaced and tired grout refreshed, so a good installation lasts longer.',
      image: 'white-subway-tile-bathroom-kenosha',
      alt: 'White subway tile shower with a patterned tile floor',
      placeholder: true, // no repair photo yet
    },
  ],

  // Extra project-type options in the estimate forms (on top of the services).
  extraProjectTypes: ['Full bathroom remodel', 'Kitchen remodel'],

  timelines: ['As soon as possible', 'Within 1–3 months', '3–6 months', 'Just planning / getting prices'],

  // Featured on the homepage. town + type form the caption.
  // [CONFIRM] town and project type for every photo (carried over from the old site).
  projects: [
    { image: 'frameless-walk-in-shower-pleasant-prairie', type: 'Walk-in shower', town: 'Pleasant Prairie', category: 'showers', w: 1200, h: 1600, alt: 'Walk-in shower in large-format grey porcelain with a marble mosaic floor and frameless glass' },
    { image: 'pebble-floor-walk-in-shower-racine', type: 'Walk-in shower with pebble floor', town: 'Racine', category: 'showers', w: 1200, h: 1595, alt: 'Walk-in shower in travertine-look subway tile with a pebble mosaic floor and a lit niche' },
    { image: 'marble-look-subway-backsplash-kenosha', type: 'Kitchen backsplash', town: 'Kenosha', category: 'backsplashes', w: 1200, h: 711, alt: 'Grey marble-look subway tile backsplash with under-cabinet lighting' },
    { image: 'arabesque-accent-tile-bathroom-kenosha', type: 'Bathroom with arabesque band', town: 'Kenosha', category: 'showers', w: 1200, h: 1600, alt: 'Bathroom with a white subway tile shower, arabesque accent band and patterned floor' },
    { image: 'slate-feature-wall-lake-geneva', type: 'Slate feature wall', town: 'Lake Geneva', category: 'stone', w: 800, h: 1048, alt: 'Two-story slate feature wall set on the diagonal' },
    { image: 'penny-tile-accent-bathroom-mount-pleasant', type: 'Black hex floor', town: 'Mount Pleasant', category: 'floors', w: 1200, h: 1600, alt: 'Matte black hexagon tile floor with a penny-tile stripe running up the shower wall' },
    { image: 'wood-look-plank-tile-bathroom-somers', type: 'Wood-look plank bath', town: 'Somers', category: 'showers', w: 1200, h: 1600, alt: 'Bathroom with wood-look plank tile walls, a glass walk-in shower and a double vanity' },
    { image: 'backlit-stone-niche-kenosha', type: 'Backlit feature niche', town: 'Kenosha', category: 'walls', w: 800, h: 1048, alt: 'Tall backlit niche with a glowing textured panel' },
  ],

  // Real reviews only, with permission: { quote, name: 'First L.', town, project, source }.
  // Never write or edit review text beyond trimming for length.
  reviews: [],
  // Real Google rating from the Business Profile (checked Dec 3, 2026). Update the count as it grows.
  rating: { value: 5.0, count: 17, source: 'Google', url: 'https://share.google/3uTXlNX88hJx9tUjj' },

  // FAQ bank. Homepage uses the ids in homeFaqs; service pages pull by tag later.
  faqs: [
    {
      id: 'cost',
      q: 'How much does a tile shower cost in Kenosha?',
      a: 'It depends on the size of the shower, whether there is demolition, the tile you choose, and extras like niches, benches or a curbless entry. Large-format and natural stone take longer to set than standard porcelain. After we see the space, you get a written, itemized estimate, so you know exactly what is included.',
      confirm: 'Add honest price ranges only if Myles provides them',
    },
    {
      id: 'timeline',
      q: 'How long does a shower or bathroom tile project take?',
      a: 'A tile shower usually takes longer than people expect, because the steps you never see need time: demolition, framing fixes, waterproofing, cure time and a flood test before any tile goes on. Your estimate includes a realistic schedule for your project, and we keep you posted if anything changes.',
      confirm: 'Typical durations, if Myles wants to state them',
    },
    {
      id: 'materials',
      q: 'Do you supply the tile, or can I buy my own?',
      a: 'Either works. We can help you choose tile, trim and grout, or install material you have already picked out. If you buy your own, we will tell you how much to order, including extra for cuts and future repairs.',
      confirm: 'Myles is fine installing customer-supplied tile',
    },
    {
      id: 'demo',
      q: 'Do you handle demolition and disposal?',
      a: 'Yes. We tear out old tile and backer board, haul away the debris, and fix what we find underneath before building back up.',
      confirm: 'Demolition and disposal included',
    },
    {
      id: 'waterproofing',
      q: 'What waterproofing do you use?',
      a: 'Every shower is built on a bonded waterproofing system with a properly sloped pan, and we flood-test the pan for 24 hours before tile goes on. We are happy to walk you through the system we will use in your shower.',
      confirm: 'Waterproofing system (e.g. Schluter KERDI or RedGard) and 24-hour flood test',
    },
    {
      id: 'licensed',
      q: 'Are you licensed and insured?',
      a: 'Yes. Platinum Tile & Stone LLC is licensed and insured, and we can provide proof of insurance before work starts.',
      confirm: 'License and insurance details and wording',
    },
    {
      id: 'areas',
      q: 'What areas do you serve?',
      a: 'We work throughout Kenosha and Racine County and out to Lake Geneva, including {{townListText}}. If you are just outside that area, call us and ask.',
    },
    {
      id: 'remodel',
      q: 'Do you do full bathroom and kitchen remodels, or just tile?',
      a: 'Both. We take on full bathroom and kitchen remodels as well as tile-only projects like a new shower, backsplash or floor. Either way, Myles is on the job from the first walkthrough to the final cleanup.',
    },
    {
      id: 'trade',
      q: 'Do you work with general contractors and designers?',
      a: 'Yes. We work closely with designers and local builders as their tile installer, and we are glad to work from your drawings, selections and schedule.',
    },
  ],
  homeFaqs: ['remodel', 'cost', 'timeline', 'materials', 'waterproofing', 'licensed', 'areas', 'trade'],

  // Pages not built yet in this phase. build.js generates a simple stub for
  // each so the prototype has no broken links.
  stubs: [
    { path: '/services/', title: 'Services', phase: 2 },
    { path: '/gallery/', title: 'Gallery', phase: 2 },
    { path: '/about/', title: 'About Myles', phase: 2 },
    { path: '/contact/', title: 'Contact', phase: 2 },
    { path: '/service-areas/', title: 'Service Areas', phase: 3 },
    { path: '/blog/', title: 'Blog', phase: 3 },
    { path: '/privacy/', title: 'Privacy', phase: 3 },
  ],
};

module.exports = site;
