// ---------------------------------------------------------------------------
// Copy for the six service pages. build.js renders each one with
// src/templates/service.html. Business facts (name, phone, towns) still come
// from site.js; this file is page copy only.
//
// Strings may contain simple HTML (links, <strong>). FAQ ids point at the FAQ
// bank in site.js. Anything with a `confirm` note is written into the page as
// a <!-- [CONFIRM] --> comment and listed in CONFIRM.md.
// ---------------------------------------------------------------------------

module.exports = [
  {
    slug: 'showers-and-bathrooms',
    title: 'Bathroom Remodels & Showers in Kenosha, WI | Platinum Tile & Stone',
    metaDescription:
      'Bathroom remodels and custom tile showers in Kenosha and Racine County, built on proper waterproofing by a local owner. Request a free estimate today.',
    h1: 'Bathroom Remodels & Tile Showers in Kenosha & Racine County',
    intro: [
      'Whether you are replacing a tired tub surround or taking a bathroom down to the studs, we build showers and bathrooms that look sharp on day one and stay watertight for years.',
      'Myles is on every job, from the first walkthrough to the last bead of caulk, so the person who plans your shower is the person who builds it.',
    ],
    included: [
      'Demolition and haul-away of the old tile, backer board and fixtures',
      'Framing and substrate repairs, including flattening walls and fixing soft subfloor',
      'A bonded waterproofing system over the whole shower, with a pan sloped to the drain',
      'A flood test of the shower pan before any tile is set',
      'Niches, benches and shelves framed, waterproofed and lined up with the tile layout',
      'Tile set, grouted, caulked at the corners and sealed where the material needs it',
      'For full remodels: coordinating plumbing, electrical, vanity and fixture work so the project runs on one schedule',
    ],
    includedConfirm: 'Waterproofing system, flood test on every pan, and how plumbing/electrical/vanity work is handled on full remodels',
    optionsIntro:
      'Every bathroom starts with how you use it. These are the choices we talk through most often.',
    options: [
      {
        h: 'Walk-in and curbless showers',
        p: 'A walk-in shower with frameless glass makes a small bathroom feel bigger. Going curbless, with no step at all, means lowering the shower floor so it can slope to the drain. It takes framing work, and it is worth it for anyone planning to stay in the house long term.',
      },
      {
        h: 'Tub surrounds and tub-to-shower conversions',
        p: 'Keeping the tub? We retile the surround on a new waterproofed backer. Rarely use it? Converting a tub alcove to a walk-in shower is one of the most common projects we do in hall baths.',
      },
      {
        h: 'Niches and benches',
        p: 'A niche is planned with the tile layout, not cut in wherever the studs allow, so the grout lines frame it cleanly. In Wisconsin we keep niches off exterior walls when we can, because a cold outside wall is a poor place for a pocket of wet tile.',
      },
      {
        h: 'Tile choices',
        p: 'Porcelain is our default for shower floors and walls: dense, low-maintenance and available in almost any look, including convincing marble and wood. Large-format wall tile means fewer grout lines; small mosaic on the shower floor gives better grip and follows the slope to the drain.',
      },
    ],
    steps: [
      { h: 'Walkthrough', p: 'We look at the bathroom, check the framing and plumbing access, and talk through layout, tile and budget.' },
      { h: 'Demo and prep', p: 'Old tile comes out, debris goes away, and walls and floors are repaired and flattened.' },
      { h: 'Waterproof and test', p: 'The pan is sloped, the waterproofing goes on, and the pan is flood-tested before tile.' },
      { h: 'Set, grout and finish', p: 'Tile is set from a planned layout, grouted, caulked and sealed, and the room is cleaned.' },
    ],
    stepsConfirm: 'Flood test before tile on every shower',
    why: {
      title: 'Why the part you never see matters most',
      paragraphs: [
        'When a tile shower fails, the tile is almost never the problem. Water gets past a pan that was not sloped, a membrane that stopped short of the curb, or a niche that was never flashed, and it quietly rots the framing behind a wall that still looks fine.',
        'That is why most of the time on a shower goes into the layers under the tile. A flat wall, a pan that drains, a continuous waterproof layer and a test before anything is covered are what let a shower last twenty years instead of six.',
      ],
      confirm: 'Shower longevity framing (twenty years vs six) is illustrative; confirm Myles is comfortable with it',
    },
    faqs: ['cost', 'timeline', 'waterproofing', 'curbless', 'remodel', 'demo'],
  },

  {
    slug: 'kitchen-backsplashes',
    title: 'Kitchen Backsplash Installation in Kenosha, WI | Platinum Tile & Stone',
    metaDescription:
      'Kitchen backsplash installation in Kenosha and Racine County: subway, mosaic, herringbone and slab-look tile with clean edges. Request a free estimate.',
    h1: 'Kitchen Backsplash Installation in Kenosha & Racine County',
    intro: [
      'A new backsplash is one of the quickest ways to change how a kitchen feels, and one of the easiest places to spot rushed work. Crooked lines, slivers at the ends and gaps around outlets show up every time you cook.',
      'We plan the layout around your cabinets, windows and outlets first, so the finished wall looks like it was designed for the room.',
    ],
    included: [
      'Protecting counters, cabinets and appliances before work starts',
      'Removing an old backsplash and repairing the drywall, when needed',
      'Layout planned from the center of the range, sink or window so the ends balance',
      'Outlet extenders so switch and outlet covers sit flush on the new tile',
      'Clean cuts and trim at the cabinet ends, windows and countertop',
      'Grout, a flexible caulk joint at the countertop, and sealing where the material needs it',
      'Cleanup, so the kitchen is ready to use',
    ],
    optionsIntro:
      'The tile and the pattern set the tone. Here is how the most common choices compare.',
    options: [
      {
        h: 'Subway tile',
        p: 'Classic for a reason, and more flexible than it looks. A running bond is timeless; a vertical stack or a long 2x10 format feels more modern. Grout color makes a big difference: matching grout reads quiet, contrasting grout shows off the pattern.',
      },
      {
        h: 'Herringbone and chevron',
        p: 'Both add movement and both take longer to install than a straight lay, because nearly every piece at the edges is a cut and the layout has to start from the center. Our blog post on <a href="/blog/herringbone-vs-chevron/">herringbone vs. chevron</a> explains the difference.',
      },
      {
        h: 'Mosaics and natural stone',
        p: 'Marble and stone mosaics bring texture and a hand-made feel. Stone behind a range needs to be sealed and resealed, so we talk through the upkeep before you choose.',
      },
      {
        h: 'Large-format and slab-look tile',
        p: 'Big porcelain panels give an almost seamless wall with very few grout lines. They need a flat wall and careful handling, and they pair well with quartz and solid-surface counters.',
      },
    ],
    steps: [
      { h: 'Measure and plan', p: 'We measure the walls, mark outlets and windows, and plan where the pattern starts and ends.' },
      { h: 'Protect and prep', p: 'Counters and cabinets are covered, outlet covers come off, and the wall is repaired and flattened.' },
      { h: 'Set the tile', p: 'Tile goes on from the layout lines, with cuts made around every outlet and cabinet edge.' },
      { h: 'Grout and finish', p: 'Grout, a caulk joint at the counter, covers back on and a full cleanup.' },
    ],
    why: {
      title: 'Small wall, lots of details',
      paragraphs: [
        'A backsplash is a small area with a lot of edges: the underside of cabinets, the ends of the counter, windows, outlets and sometimes a range hood. Each one is a place where the layout either lands cleanly or ends in a thin sliver.',
        'The fix is planning before setting. We decide where the first tile goes based on what you look at most, usually the range or the sink, and work out from there so both ends match.',
      ],
    },
    faqs: ['backsplash-time', 'backsplash-prep', 'materials', 'grout', 'licensed'],
  },

  {
    slug: 'tile-flooring',
    title: 'Tile Flooring & Heated Floors in Kenosha, WI | Platinum Tile & Stone',
    metaDescription:
      'Porcelain, ceramic, large-format and heated tile floors in Kenosha and Racine County, set flat on a properly prepared base. Request a free estimate.',
    h1: 'Tile Flooring & Heated Floors in Kenosha & Racine County',
    intro: [
      'A tile floor should feel solid underfoot, stay flat and not crack. That comes down to what is under it: a stiff, flat base and the right setting materials for the tile you choose.',
      'We install porcelain, ceramic, large-format and natural stone floors in bathrooms, kitchens, entries, mudrooms and basements, with electric floor heat when you want it.',
    ],
    included: [
      'Removing old flooring and checking the subfloor for soft spots and movement',
      'Leveling and flattening, sized to the tile you choose',
      'Underlayment or uncoupling membrane suited to the subfloor',
      'Electric floor heating mat or cable system, when you want heat',
      'Layout planned so the rooms you see first get full tiles at the doorways',
      'Tile set with full coverage, grouted, and transitions to other flooring',
      'Movement joints at the edges, so the floor can expand and contract with the seasons',
    ],
    includedConfirm: 'Heated floor systems and electrician coordination; uncoupling membrane use',
    optionsIntro: 'Most floor decisions come down to size, finish and where the floor is.',
    options: [
      {
        h: 'Porcelain and ceramic',
        p: 'Porcelain is denser and absorbs very little water, which makes it the better pick for entries, mudrooms and anywhere wet boots land in a Wisconsin winter. Ceramic is fine in lower-traffic, dry rooms.',
      },
      {
        h: 'Large-format tile',
        p: 'Tiles 15 inches and up on any side give a clean, open look with fewer grout lines. They need a flatter floor than small tile, so leveling is usually part of the job.',
      },
      {
        h: 'Wood-look plank tile',
        p: 'The look of hardwood in rooms where real wood struggles, like bathrooms, laundry rooms and basements. A short offset between rows keeps the long planks flat.',
      },
      {
        h: 'Heated floors',
        p: 'A thin electric heating mat or cable goes under the tile and runs off a programmable thermostat. It is the upgrade people mention most once they have lived with it, especially in bathrooms and over cold basement slabs.',
      },
    ],
    steps: [
      { h: 'Check the base', p: 'We look for soft spots, bounce and dips, and plan the leveling and underlayment.' },
      { h: 'Prep and heat', p: 'Old flooring comes out, the floor is leveled, and heating is laid in and tested if you chose it.' },
      { h: 'Lay out and set', p: 'The layout is planned from the doorways, then tile is set with full coverage.' },
      { h: 'Grout and transitions', p: 'Grout, perimeter movement joints and clean transitions to the rooms next door.' },
    ],
    stepsConfirm: 'Heating system tested before tile is set',
    why: {
      title: 'Why tile floors crack, and how we prevent it',
      paragraphs: [
        'Cracked floor tile usually has nothing to do with the tile. The floor underneath flexed too much, the tile was not fully bedded in mortar, or there was no room left for the floor to move as the house heats and cools.',
        'We check the subfloor before quoting, flatten it to suit the tile, use an underlayment that fits the floor, and leave movement joints at the edges. Those steps do not show in the finished photo, and they are why the floor still looks the same years later.',
      ],
    },
    faqs: ['heated', 'large-format', 'demo', 'materials', 'grout'],
  },

  {
    slug: 'fireplaces-and-feature-walls',
    title: 'Fireplace Tile & Feature Walls in Kenosha, WI | Platinum Tile & Stone',
    metaDescription:
      'Tiled fireplace surrounds, stone accent walls and lit niches in Kenosha and Racine County, planned so every line lands cleanly. Request a free estimate.',
    h1: 'Fireplace Tile & Feature Walls in Kenosha & Racine County',
    intro: [
      'A fireplace surround or feature wall is the first thing people see when they walk into the room, so it has to be right. Every line is on display, and there are no cabinets or fixtures to hide an uneven edge.',
      'We tile fireplace surrounds and hearths, build accent walls in stone and porcelain, and create lit niches and other custom details that make a room feel finished.',
    ],
    included: [
      'Checking the fireplace unit and clearances before choosing materials',
      'Removing old tile, brick veneer or stone when needed',
      'Backer board or prep for heat and weight, depending on the material',
      'A layout centered on the firebox or the wall, so the edges balance',
      'Mitered or trimmed edges and corners',
      'Lit niches and shelves planned with the tile, with wiring by a licensed electrician',
      'Grout, sealing and cleanup',
    ],
    includedConfirm: 'Electrician handles wiring for lit niches; mitered corners offered',
    optionsIntro: 'A feature wall can be quiet or dramatic. These are the directions we see most.',
    options: [
      {
        h: 'Fireplace surrounds and hearths',
        p: 'From a simple porcelain surround to full-height tile up to the ceiling. Large-format and slab-look tile give a modern, continuous face; stacked stone and zellige-style tile give texture.',
      },
      {
        h: 'Stone accent walls',
        p: 'Slate, ledgestone and other natural stone bring real depth. Heavier stone needs the right backer and setting materials, and a tall wall needs a plan for how the pattern runs from floor to ceiling.',
      },
      {
        h: 'Lit niches and custom details',
        p: 'A backlit niche, a lit shelf or a tile inset in a stairway turns an ordinary wall into a focal point. These are planned with the layout from the start, so the lighting and the tile line up.',
      },
      {
        h: 'Bathroom and entry feature walls',
        p: 'An accent wall behind a vanity or a freestanding tub, or a tiled entry wall, is a smaller project with a big effect.',
      },
    ],
    steps: [
      { h: 'Plan the wall', p: 'We measure, check the fireplace clearances, and sketch where the pattern starts and how the edges finish.' },
      { h: 'Prep', p: 'Old material comes off and the wall gets the backer and flattening it needs.' },
      { h: 'Set', p: 'Tile or stone is set from the center out, with niches and lighting built in as we go.' },
      { h: 'Finish', p: 'Edges and corners are finished, then grout, sealing and cleanup.' },
    ],
    why: {
      title: 'On a feature wall, the layout is the work',
      paragraphs: [
        'On a floor, furniture hides a lot. On a fireplace or an accent wall, nothing does. A pattern that drifts out of level, an edge that ends in a thin sliver, or a corner that does not meet cleanly is visible from across the room.',
        'So we plan from the center of the fireplace or the wall, decide how every edge and corner will finish before the first piece is set, and check level as the wall goes up.',
      ],
    },
    faqs: ['fireplace-tile', 'feature-lighting', 'materials', 'sealing', 'trade'],
  },

  {
    slug: 'natural-stone',
    title: 'Natural Stone Tile Installation in Kenosha, WI | Platinum Tile & Stone',
    metaDescription:
      'Marble, travertine and slate installed and sealed in Kenosha and Racine County, with the right setting materials for each stone. Request a free estimate.',
    h1: 'Natural Stone Tile Installation in Kenosha & Racine County',
    intro: [
      'Marble, travertine and slate have a depth that manufactured tile can only copy, and every piece is different. They also behave differently from porcelain, and installing them like porcelain is how stone gets stained, cracked or dull.',
      'We help you choose the right stone for the room, set it with the materials it calls for, and seal it so it looks good for years.',
    ],
    included: [
      'Helping you choose a stone that suits the room and how you use it',
      'Sorting and blending pieces so color and veining spread evenly',
      'Setting materials matched to the stone, including white mortar for light marble',
      'Flat, well-supported substrate to prevent cracking',
      'Sealing before grouting where the stone calls for it, then a final seal',
      'Care instructions for your specific stone',
    ],
    includedConfirm: 'Stone types offered (marble, travertine, slate) and sealing approach',
    optionsIntro: 'Each stone has its own strengths and its own upkeep.',
    options: [
      {
        h: 'Marble',
        p: 'Classic in bathrooms, on floors and on walls. It is softer than porcelain and etches from acidic cleaners, so it suits people who like the way it ages or are happy to keep up with sealing.',
      },
      {
        h: 'Travertine',
        p: 'Warm and textured, great on floors and walls. Its natural holes are filled at the factory or on site; we steer people away from it on shower floors, where filled holes can wear open and hold water.',
      },
      {
        h: 'Slate',
        p: 'Durable, slip-resistant and dramatic on feature walls and entry floors. It is naturally uneven, so it takes a careful setter to keep the surface comfortable underfoot.',
      },
      {
        h: 'Stone-look porcelain',
        p: 'If you love the look but not the upkeep, today’s porcelain copies marble and stone closely. We can show you both side by side so you can decide.',
      },
    ],
    steps: [
      { h: 'Choose and inspect', p: 'We help you pick the stone and check the delivery for damage and color range.' },
      { h: 'Prep and blend', p: 'The substrate is flattened, and pieces are laid out so color and veining spread naturally.' },
      { h: 'Set and seal', p: 'Stone is set with the right mortar, sealed before grouting if needed, then grouted.' },
      { h: 'Final seal', p: 'A final seal, a cleanup with stone-safe products, and care instructions.' },
    ],
    why: {
      title: 'Stone is a natural material, and it is installed like one',
      paragraphs: [
        'No two boxes of stone match exactly. Pulling tiles from several boxes at once and laying them out before setting keeps one corner of the room from ending up darker than the rest.',
        'Light marble can show a shadow from grey mortar underneath, so it gets white setting material. Porous stone can absorb grout pigment, so it is often sealed before grouting. Small details like these decide whether a stone floor looks rich or blotchy.',
      ],
    },
    faqs: ['sealing', 'stone-shower', 'materials', 'cost', 'warranty'],
  },

  {
    slug: 'tile-repair-and-regrouting',
    title: 'Tile Repair & Regrouting in Kenosha, WI | Platinum Tile & Stone',
    metaDescription:
      'Cracked tile replaced, worn grout refreshed and failed caulk redone in Kenosha and Racine County. Small jobs welcome. Call or request a free estimate.',
    h1: 'Tile Repair & Regrouting in Kenosha & Racine County',
    intro: [
      'Not every tile problem needs a remodel. A few cracked tiles, grout that is stained or crumbling, or a shower corner where the caulk has failed can often be fixed in a short visit.',
      'We take on small repair and regrout jobs, and we will tell you honestly if what we find points to a bigger problem behind the tile.',
    ],
    included: [
      'Replacing cracked or chipped tiles, matched as closely as possible',
      'Raking out worn, stained or cracked grout and regrouting',
      'Removing failed caulk and re-caulking tub, shower and counter joints',
      'Resetting loose tiles on a sound base',
      'Sealing grout and natural stone',
      'An honest look at whether water has gotten behind the tile',
    ],
    optionsIntro: 'Most repair calls fall into one of these.',
    options: [
      {
        h: 'Cracked or loose tiles',
        p: 'Single cracked tiles can usually be cut out and replaced. If several tiles crack in a line, the floor underneath is moving, and we look at why before replacing anything.',
      },
      {
        h: 'Regrouting',
        p: 'Old grout is raked out to a consistent depth and replaced. It refreshes a dingy shower or floor and closes gaps where water can get in. Changing grout color is possible as part of a regrout.',
      },
      {
        h: 'Caulk joints',
        p: 'The corners of a shower and the joint where tile meets the tub are meant to be flexible caulk, not grout. When that caulk peels or mildews, replacing it is quick and stops water at a weak spot.',
      },
      {
        h: 'Matching old tile',
        p: 'If you kept spare tiles from the original job, bring them out. If not, we look for a match, and when one does not exist we talk through options that still look intentional.',
      },
    ],
    steps: [
      { h: 'Look and diagnose', p: 'We check the damage and look for signs of water behind the tile.' },
      { h: 'Remove', p: 'Damaged tile, grout or caulk is cut out carefully so the surrounding tile stays intact.' },
      { h: 'Repair', p: 'New tile is set, joints are regrouted or re-caulked, and color is matched as closely as possible.' },
      { h: 'Seal and clean', p: 'Grout and stone are sealed where needed and the area is cleaned.' },
    ],
    why: {
      title: 'When a repair is enough, and when it is not',
      paragraphs: [
        'Grout and caulk wear out; that is normal, and replacing them is routine maintenance. A shower with worn grout but solid tile is a good candidate for a regrout.',
        'Hollow-sounding tiles, a wall that flexes when you press it, or stains on the other side of the wall mean water has already gotten past the tile. New grout would only hide that, so we will tell you, and explain what it would take to fix properly.',
      ],
    },
    galleryNote:
      'We do not have repair photos on the site yet, so these are recent bathrooms we built from the studs up.',
    faqs: ['repair', 'regrout-or-replace', 'caulk', 'match'],
  },
];
