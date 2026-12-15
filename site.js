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
  prototype: false,

  // Cloudflare Web Analytics (free, no cookies). Paste the token from
  // Cloudflare → Analytics & Logs → Web Analytics → the site's JS snippet.
  analytics: { cloudflareToken: 'e5545a6fcca24ef28abea0076ef92ae2' },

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
  responseTime: '1–3 business days', // Myles, Dec 2026: larger designer/PM jobs are case by case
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

  licenseText: 'Fully insured & bonded', // Myles, Dec 2026. Not "licensed": he didn't say
  microTrust: ['Locally owned', 'Insured & bonded', 'Free in-home estimates'], // [CONFIRM] locally owned, free in-home

  owner: {
    name: 'Myles Pestka',
    firstName: 'Myles',
    title: 'Owner',
    photo: null, // e.g. 'img/myles-pestka-800w.webp' (4:5 portrait, ~900x1100) once provided
    avatar: 'img/myles-pestka-avatar.webp', // small round photo by the signoff (source is only 226px)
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
    showReviews: true,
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

  // Every project photo. featured: shown on the homepage. category: gallery filter.
  // services: which service pages show it in their gallery strip.
  // [CONFIRM] town and project type for every photo (carried over from the old site).
  galleryCategories: [
    { id: 'showers', label: 'Showers & Baths' },
    { id: 'backsplashes', label: 'Backsplashes' },
    { id: 'floors', label: 'Floors' },
    { id: 'walls', label: 'Fireplaces & Walls' },
    { id: 'stone', label: 'Natural Stone' },
  ],
  projects: [
    { image: 'frameless-walk-in-shower-pleasant-prairie', type: 'Walk-in shower', town: 'Pleasant Prairie', category: 'showers', services: ['showers-and-bathrooms', 'tile-flooring'], featured: true, w: 1200, h: 1600, alt: 'Walk-in shower in large-format grey porcelain with a marble mosaic floor and frameless glass' },
    { image: 'pebble-floor-walk-in-shower-racine', type: 'Walk-in shower with pebble floor', town: 'Racine', category: 'showers', services: ['showers-and-bathrooms', 'tile-flooring'], featured: true, w: 1200, h: 1595, alt: 'Walk-in shower in travertine-look subway tile with a pebble mosaic floor and a lit niche' },
    { image: 'marble-look-subway-backsplash-kenosha', type: 'Kitchen backsplash', town: 'Kenosha', category: 'backsplashes', services: ['kitchen-backsplashes'], featured: true, w: 1200, h: 651, alt: 'Grey marble-look subway tile backsplash with under-cabinet lighting' },
    { image: 'arabesque-accent-tile-bathroom-kenosha', type: 'Bathroom with arabesque band', town: 'Kenosha', category: 'showers', services: ['showers-and-bathrooms', 'tile-flooring'], featured: true, w: 1200, h: 1600, alt: 'Bathroom with a white subway tile shower, arabesque accent band and patterned floor' },
    { image: 'slate-feature-wall-lake-geneva', type: 'Slate feature wall', town: 'Lake Geneva', category: 'stone', services: ['natural-stone', 'fireplaces-and-feature-walls'], featured: true, w: 800, h: 1048, alt: 'Two-story slate feature wall set on the diagonal' },
    { image: 'penny-tile-accent-bathroom-mount-pleasant', type: 'Black hex floor', town: 'Mount Pleasant', category: 'floors', services: ['tile-flooring', 'showers-and-bathrooms'], featured: true, w: 1200, h: 1600, alt: 'Matte black hexagon tile floor with a penny-tile stripe running up the shower wall' },
    { image: 'wood-look-plank-tile-bathroom-somers', type: 'Wood-look plank bath', town: 'Somers', category: 'showers', services: ['showers-and-bathrooms', 'tile-flooring'], featured: true, w: 1200, h: 1600, alt: 'Bathroom with wood-look plank tile walls, a glass walk-in shower and a double vanity' },
    { image: 'backlit-stone-niche-kenosha', type: 'Backlit feature niche', town: 'Kenosha', category: 'walls', services: ['fireplaces-and-feature-walls'], featured: true, w: 800, h: 1048, alt: 'Tall backlit niche with a glowing textured panel' },
    { image: 'marble-mosaic-shower-bench-pleasant-prairie', type: 'Shower bench and niches', town: 'Pleasant Prairie', category: 'showers', services: ['showers-and-bathrooms'], featured: false, w: 1200, h: 1600, alt: 'Walk-in shower with large-format grey wall tile, a marble mosaic floor, built-in bench and recessed shelves' },
    { image: 'white-subway-tile-bathroom-kenosha', type: 'White subway tile bath', town: 'Kenosha', category: 'showers', services: ['showers-and-bathrooms'], featured: false, w: 1200, h: 1600, alt: 'White subway tile shower with a patterned tile floor' },
  ],

  // Real reviews only, with permission: { quote, name: 'First L.', town, project, source }.
  // Never write or edit review text beyond trimming for length.
  // From Google (Dec 8, 2026). Myles OK'd quoting them; Michael B. offered his own.
  reviews: [
    { quote: 'Myles did an excellent job installing mosaic marble tile on our bathroom floor. He was friendly, professional and efficient, and the finished floor looks fantastic. The layout is clean and the details are spot on.', name: 'Michael B.', project: 'Marble mosaic bathroom floor', source: 'Google' },
    { quote: 'We hired Myles for a custom 3D backsplash and floor tile installation, and his execution of the intricate layout was completely flawless. He was very transparent and fair in pricing with no hidden fees, and he clearly takes his time and does it right.', name: 'Eddie', project: '3D backsplash and tile floor', source: 'Google' },
    { quote: 'Myles did such an incredible job on my shower tile and flooring. Was respectful, punctual, great price, and very easy to communicate with! I will always refer him time and time again.', name: 'Rachael M.', project: 'Shower tile and flooring', source: 'Google' },
    { quote: 'Excellent job! Remodeled two of my bathrooms and they did a beautiful job of tiling. I highly recommend them and I would use them again.', name: 'Donna R.', project: 'Two bathroom remodels', source: 'Google' },
    { quote: 'His attention to detail is amazing and takes the time to make sure everything is done right and to the homeowners expectations.', name: 'Jo-onyx H.', project: 'Tile at home and a rental unit', source: 'Google' },
    { quote: 'Myles was awesome to work with! He was extremely patient on us selecting styles and the work was done promptly and was exactly what we had in mind. Would absolutely recommend him!', name: 'Adam Y.', project: 'Tile project', source: 'Google' },
  ],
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
      q: 'Are you insured?',
      a: 'Yes. Platinum Tile & Stone LLC is fully insured and bonded. On request we provide proof of insurance, and a certificate of insurance (COI) that can name your general contractor, designer or other contractors on the job.',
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
    {
      id: 'heated',
      q: 'Do you install heated tile floors?',
      a: 'Yes. Electric floor heat goes in under the tile as a thin mat or cable system, run by a wall thermostat. It needs its own circuit, and our remodel team handles that hookup as part of the job. Heated floors are most popular in bathrooms, mudrooms and basement rooms over cold slabs.',
          },
    {
      id: 'warranty',
      q: 'Do you warranty your work?',
      a: 'Yes. All of our installation and coating work carries a one-year warranty. We also like to use brands that back their own products with lifetime warranties. If something we installed is not right, call us and we will come back and look at it.',
    },
    {
      id: 'repair',
      q: 'Can you fix cracked tile or failing grout?',
      a: 'Yes, we take on small repair and regrout jobs. We can cut out and replace cracked tiles, rake out and replace worn or stained grout, and redo failed caulk joints. If you have spare tiles from the original job, save them: matching an older or discontinued tile is the hardest part of a repair.',
    },
    {
      id: 'regrout-or-replace',
      q: 'Should I regrout my shower or replace it?',
      a: 'Regrouting is a good fix when the grout is worn, stained or cracked but the tile is solid. If tiles sound hollow or move, the wall feels soft, or there are water stains on the ceiling or wall behind the shower, water has already gotten past the tile. New grout will not fix that, and the shower needs to be opened up. We will tell you which one you are looking at.',
    },
    {
      id: 'caulk',
      q: 'Why is there caulk in the corners instead of grout?',
      a: 'Corners and changes of plane, like where a wall meets the floor or tub, move slightly as the house heats and cools. Grout is rigid and cracks there. Tile industry guidelines call for a flexible sealant in those joints instead, color-matched to the grout so it looks the same.',
    },
    {
      id: 'match',
      q: 'Can you match my existing tile?',
      a: 'Sometimes. If you have leftover tiles from the original install, a repair can be close to invisible. If not, we will look for the same or a close match, but older tiles are often discontinued. When a match is not possible, we can talk through options like a deliberate accent band or redoing one full wall.',
    },
    {
      id: 'curbless',
      q: 'Can my bathroom have a curbless shower?',
      a: 'Often, yes. A curbless shower needs the floor inside the shower to sit lower than the bathroom floor so it can slope to the drain. On a wood-framed floor that usually means recessing the subfloor between the joists; on a concrete slab it means cutting and lowering the slab. We check your framing at the walkthrough and tell you what it would take.',
    },
    {
      id: 'large-format',
      q: 'Can large tiles go on my floor?',
      a: 'Large-format tile needs a flatter floor than small tile, because a long tile cannot follow dips and humps without the edges sticking up. Most floors need some leveling first, and we include that in the estimate when it is needed. Done right, large tiles mean fewer grout lines and a calmer, more open look.',
    },
    {
      id: 'grout',
      q: 'Cement grout or epoxy grout: which is better?',
      a: 'Both have a place. Modern cement grouts are durable and easy to repair. Epoxy and high-performance grouts resist stains and do not need sealing, which makes them a good fit for shower floors and busy kitchens, but they cost more and take longer to install. We will recommend one based on the room and how you use it.',
    },
    {
      id: 'backsplash-time',
      q: 'How long does a backsplash take to install?',
      a: 'Most kitchen backsplashes are set on one day and grouted on the next. Detailed patterns like herringbone, mosaics or full-height slab-look tile take longer. Your kitchen stays usable the whole time; you will just want the counters cleared.',
      confirm: 'Typical backsplash timeline (set day one, grout day two)',
    },
    {
      id: 'backsplash-prep',
      q: 'What do I need to do before my backsplash is installed?',
      a: 'Clear the counters and take down anything hanging on the walls being tiled. We protect the counters and cabinets, remove outlet covers and handle the outlet extenders so the covers sit flush on the new tile. If outlets or lighting need to move, that is electrician work, and we plan around it.',
    },
    {
      id: 'fireplace-tile',
      q: 'Can any tile go on a fireplace surround?',
      a: 'Not every tile. Around a firebox you need non-combustible materials and setting products rated for heat, and the clearances in the fireplace manufacturer instructions still apply. Porcelain, ceramic and most natural stone work well. We check the unit and the clearances before you pick a material.',
    },
    {
      id: 'feature-lighting',
      q: 'Can you build a lit niche or feature wall?',
      a: 'Yes. Lit niches and accent walls are planned with the tile layout from the start, so the lighting channel, the niche and the grout lines all line up. Our remodel team handles the wiring, so the tile and the lighting are planned and built together.',
    },
    {
      id: 'sealing',
      q: 'Does natural stone need to be sealed?',
      a: 'Most natural stone, including marble, travertine and slate, is porous and should be sealed after it is installed. How often it needs resealing depends on the stone and how hard the room is used; showers and kitchen floors need it more than a fireplace wall. We will leave you with care instructions for your stone.',
    },
    {
      id: 'stone-shower',
      q: 'Is marble a good idea in a shower?',
      a: 'It can be, as long as you go in knowing the upkeep. Marble etches from acidic cleaners and needs regular sealing. Travertine has natural holes that can hold water and soap, which makes it a poor fit for a shower floor. If you want the look without the maintenance, there are porcelain tiles that copy marble closely, and we can show you both side by side.',
    },
  ],
  homeFaqs: ['remodel', 'cost', 'timeline', 'materials', 'waterproofing', 'licensed', 'areas', 'trade'],

  // Routes that are not built yet get a simple stub page from build.js so
  // there are no broken links. Empty now that every page exists.
  stubs: [],
};

module.exports = site;
