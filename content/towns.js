// ---------------------------------------------------------------------------
// Copy for the town pages (/service-areas/<slug>/). The town list itself
// (name, county, state) lives in site.js; this file adds unique local copy.
// build.js renders each with src/templates/town.html.
//
// Keep every page genuinely local: housing stock, the projects that come up
// there, and real project photos when we have them. No find-and-replace pages.
//   blurb:    one line for the /service-areas/ hub
//   intro:    lead paragraph under the H1
//   homes:    paragraphs about local homes and the tile work they need
//   projects: paragraph introducing the project photos
//   nearbyPhotos: towns to borrow photos from when this town has none
//   faqs:     3–4 local questions, plain text
//   nearby:   slugs of neighboring towns to link to
// ---------------------------------------------------------------------------

module.exports = {
  kenosha: {
    blurb: 'Our home base: lakefront homes, older neighborhoods and newer builds on the west side.',
    intro:
      'Kenosha is home for Platinum Tile & Stone. We tile showers, bathrooms, kitchens and floors across the city, from older homes near downtown and the lakefront to newer houses west of the interstate.',
    homes: [
      'A lot of Kenosha’s housing is older: bungalows, two-stories and duplexes built in the first half of the last century, many near downtown, the lakefront and Uptown. Bathrooms in these homes are often small, with original tile, plaster walls and plumbing that has been patched more than once. Opening one up usually means some framing and subfloor repair before the new shower or floor can go in, and we plan for that from the first walkthrough instead of treating it as a surprise.',
      'Farther west, toward the newer subdivisions, the projects change. Builder-grade bathrooms from the 1990s and 2000s are ready for an upgrade: fiberglass tub units replaced with tiled walk-in showers, dated floors swapped for large-format porcelain, and plain kitchen walls finished with a backsplash.',
    ],
    projects:
      'These are projects we have finished in Kenosha. Tap any photo to see it larger.',
    faqs: [
      {
        q: 'Can you tile over the plaster walls in my older Kenosha home?',
        a: 'Sometimes, but rarely in a shower. Plaster that is sound and flat can take tile in a dry area like a backsplash. In a shower, we take the walls down to the studs so we can install a proper backer and waterproofing, which also lets us check for old leaks and fix the framing.',
      },
      {
        q: 'My old bathroom floor is uneven. Can it still get tile?',
        a: 'Usually, yes. Older floors often sag or have layers of past flooring. We check how much the floor moves and how far out of flat it is, then plan the subfloor repair and leveling so the new tile stays flat and does not crack.',
      },
      {
        q: 'Do you come out to give estimates in Kenosha?',
        a: 'Yes. Kenosha is our home base. We come to your house, look at the space and talk through the project, and you get a written estimate.',
      },
    ],
    nearby: ['pleasant-prairie', 'somers', 'bristol', 'racine'],
  },

  'pleasant-prairie': {
    blurb: 'Newer subdivisions and lake-area homes just south of Kenosha.',
    intro:
      'Pleasant Prairie sits between Kenosha and the Illinois line, and much of its housing is newer, built in the last few decades. We do a lot of shower upgrades, primary bath remodels and kitchen backsplashes here.',
    homes: [
      'Many Pleasant Prairie homes were built with builder-grade bathrooms: a fiberglass shower insert, a basic tub surround and vinyl or small ceramic floors. The structure is usually in good shape, which makes these bathrooms great candidates for a real upgrade. Swapping a fiberglass insert for a tiled walk-in shower with a bench, a niche and frameless glass is one of the most common projects we do in the village.',
      'Open-plan kitchens are common here too, and a full-height or slab-look backsplash can make a builder kitchen feel custom. Basements are another big one: finished lower levels with a full bath, where porcelain floors and heated tile make a cold slab comfortable.',
    ],
    projects:
      'Here are a few of our projects in Pleasant Prairie, including the frameless walk-in shower at the top of our homepage.',
    faqs: [
      {
        q: 'Can you replace the fiberglass shower in my newer home with tile?',
        a: 'Yes. We remove the insert, check the framing and plumbing, and build a tiled shower on a waterproofed base. Since the walls are open, it is a good time to add a niche or bench, and if you want a larger walk-in or a curbless entry, we will tell you what the framing allows.',
      },
      {
        q: 'Do you work on basement bathrooms?',
        a: 'Yes. Basement baths are built on concrete, so floor prep and moisture are what we focus on. Porcelain is the right tile for a slab, and electric floor heat makes a big difference on a cold basement floor.',
      },
      {
        q: 'Do you work around HOA rules?',
        a: 'Most interior tile work does not involve an HOA, but if yours has rules about work hours, parking or dumpsters, tell us at the walkthrough and we will plan around them.',
      },
    ],
    nearby: ['kenosha', 'bristol', 'somers', 'salem-lakes'],
  },

  somers: {
    blurb: 'Between Kenosha and Racine: established homes, newer neighborhoods and rural properties.',
    intro:
      'Somers sits between Kenosha and Racine, with established neighborhoods, newer subdivisions and plenty of rural properties. We take on bathroom remodels, tile showers, floors and backsplashes across the village.',
    homes: [
      'Somers has a real mix of houses. There are ranch homes from the 1960s and 70s with original or once-updated bathrooms, newer two-story homes with builder-grade finishes, and farmhouses and rural homes where a mudroom or laundry floor takes a beating every winter.',
      'In older ranches, the projects tend to be full bathroom remodels: tub-to-shower conversions, new floors and updated layouts. In rural homes, durable porcelain floors in entries, mudrooms and laundry rooms are a common request, because they stand up to boots, salt and wet dogs far better than vinyl or wood.',
    ],
    projects:
      'One of our favorite Somers projects is this bathroom finished in wood-look plank tile, with a glass walk-in shower and a double vanity.',
    faqs: [
      {
        q: 'What is the best floor tile for a mudroom or entry?',
        a: 'Porcelain. It absorbs very little water, holds up to road salt and grit, and does not chip through to a different color. A textured or matte finish adds grip when the floor is wet.',
      },
      {
        q: 'Do you work on homes with a well or septic system?',
        a: 'Yes. Tile work is the same either way. If your project moves plumbing, we coordinate with a plumber who knows how to work with your system.',
      },
      {
        q: 'Can you convert our tub to a walk-in shower?',
        a: 'Yes. Tub-to-shower conversions are one of our most common projects. We remove the tub, adjust the drain and valve, build a waterproofed shower base and tile it, usually within the same footprint.',
      },
    ],
    nearby: ['kenosha', 'racine', 'mount-pleasant', 'sturtevant'],
  },

  bristol: {
    blurb: 'Western Kenosha County: newer subdivisions and country homes.',
    intro:
      'Bristol is in western Kenosha County, with newer subdivisions, country homes and acreage. We work throughout the village on showers, bathroom remodels, floors and kitchen backsplashes.',
    homes: [
      'A lot of Bristol’s housing has been built in the last thirty years, so many of the bathrooms we see here are in solid shape but dated: cultured-marble vanity tops, fiberglass tub units and small floor tile. These homes are well suited to a focused upgrade, like a new tiled shower or a primary bath remodel, without the surprises that come with older framing.',
      'Country homes and larger lots bring their own projects: big mudrooms, laundry rooms and entries that need tough floors, and basements finished into living space. Heated porcelain floors are a popular request out here, especially in bathrooms and lower levels.',
    ],
    projects:
      'We do not have Bristol photos on the site yet. Here is recent work from nearby towns.',
    nearbyPhotos: ['Pleasant Prairie', 'Kenosha'],
    faqs: [
      {
        q: 'Do you travel out to Bristol?',
        a: 'Yes. Bristol is part of our regular service area, and estimates are free.',
      },
      {
        q: 'Is heated floor tile worth it?',
        a: 'For bathrooms and basements in Wisconsin, most people who have it say yes. Electric heat under the tile takes the chill off a cold floor, runs on a thermostat, and adds little height. It does need its own circuit, which an electrician connects.',
      },
      {
        q: 'Can you help pick tile for a new build or addition?',
        a: 'Yes. We can work from your builder’s schedule and plans, help you choose tile that suits each room, and make sure the framing and floor are ready for it.',
      },
    ],
    nearby: ['pleasant-prairie', 'kenosha', 'salem-lakes', 'paddock-lake'],
  },

  'paddock-lake': {
    blurb: 'Lake village in western Kenosha County, with cottages and year-round homes.',
    intro:
      'Paddock Lake is a small village in western Kenosha County, built around its lake. We work on bathrooms, showers, floors and kitchens in homes of every age here.',
    homes: [
      'Many homes around Paddock Lake started out as smaller lake houses and cottages and have been added on to and converted for year-round living over the years. That history shows in the bathrooms: tight layouts, low ceilings, floors at slightly different heights and framing that was not built with heavy tile in mind.',
      'Those are solvable problems. We check the framing and the floor before quoting, plan the leveling and support the tile needs, and make the most of a small footprint with choices like a walk-in shower instead of a tub, a niche instead of a shelf unit, and large-format tile that makes a small room feel bigger.',
    ],
    projects:
      'We do not have Paddock Lake photos on the site yet. Here is recent work from nearby towns.',
    nearbyPhotos: ['Kenosha', 'Pleasant Prairie'],
    faqs: [
      {
        q: 'My bathroom is tiny. What makes a small bathroom feel bigger?',
        a: 'A walk-in shower with clear glass instead of a tub and curtain, larger tiles with fewer grout lines, and running the floor tile into the shower so the room reads as one space. A recessed niche also frees up room that a shelf would take.',
      },
      {
        q: 'Can you tile in a home that was originally a cottage?',
        a: 'Yes. We check the floor framing and walls first, because older or seasonal construction sometimes needs reinforcing to carry tile without cracking. That work is planned and included in the estimate.',
      },
      {
        q: 'Do you serve Paddock Lake?',
        a: 'Yes. Paddock Lake is in our regular service area, and estimates are free.',
      },
    ],
    nearby: ['salem-lakes', 'bristol', 'twin-lakes', 'kenosha'],
  },

  'salem-lakes': {
    blurb: 'Lakes, cottages and newer homes around Salem and Silver Lake.',
    intro:
      'Salem Lakes covers the Salem and Silver Lake area and the lakes around them. We take on bathroom remodels, showers, tile floors and backsplashes in homes across the village.',
    homes: [
      'Housing in Salem Lakes ranges from older lake cottages to newer homes in subdivisions away from the water. Converted cottages often have small, oddly shaped bathrooms and floors that need work before tile; the newer homes tend to have builder-grade bathrooms that are ready for an upgrade.',
      'Lake living also means a lot of traffic through the back door: wet feet in summer, snow and salt in winter. Porcelain floors in entries, mudrooms and laundry rooms are a practical upgrade, and so are tiled showers built to handle heavy use when the house is full of guests.',
    ],
    projects:
      'We do not have Salem Lakes photos on the site yet. Here is recent work from nearby towns.',
    nearbyPhotos: ['Kenosha', 'Pleasant Prairie'],
    faqs: [
      {
        q: 'What tile holds up best by the lake?',
        a: 'Porcelain, especially in entries, mudrooms and bathrooms. It handles water, sand and grit, and a textured finish helps with grip when floors are wet. Natural stone works too, but it needs sealing.',
      },
      {
        q: 'Can you work on a lake home we only use part of the year?',
        a: 'Yes. Let us know your schedule at the walkthrough. We can plan the work for when the house is empty and keep you posted with photos as it goes.',
      },
      {
        q: 'Do you serve the Salem and Silver Lake area?',
        a: 'Yes. All of Salem Lakes is in our regular service area, and estimates are free.',
      },
    ],
    nearby: ['paddock-lake', 'twin-lakes', 'bristol', 'pleasant-prairie'],
  },

  'twin-lakes': {
    blurb: 'Lake Mary and Lake Elizabeth homes along the Illinois line.',
    intro:
      'Twin Lakes sits on Lake Mary and Lake Elizabeth in the southwest corner of Kenosha County. We tile showers, bathrooms, floors and kitchens in lake homes and year-round houses throughout the village.',
    homes: [
      'Twin Lakes has a lot of homes that began as lake cottages and have been expanded over the years, along with newer year-round houses. Older bathrooms here are often small and showing their age: tub surrounds with failing caulk, floors that have shifted, and tile that has been patched rather than replaced.',
      'The most common projects we see in lake homes are tub-to-shower conversions, small bathroom remodels that make the most of tight space, and durable floors for the entry and the path from the lake to the house. When a home has been added on to, we also check where the old and new floors meet, because tile needs a consistent, solid base across both.',
    ],
    projects:
      'We do not have Twin Lakes photos on the site yet. Here is recent work from nearby towns.',
    nearbyPhotos: ['Kenosha', 'Lake Geneva'],
    faqs: [
      {
        q: 'Our house has an addition. Can tile run across both floors?',
        a: 'Yes, if the floors are brought to the same height and stiffness first. Where the old and new framing meet is a common place for tile to crack, so we level the floor, use an uncoupling underlayment where it makes sense, and plan a movement joint if needed.',
      },
      {
        q: 'Is a tiled shower a good idea in a lake cottage?',
        a: 'Yes, as long as it is built on proper waterproofing and the room is ventilated. A good bath fan matters in any shower and especially in a smaller, older home.',
      },
      {
        q: 'Do you serve Twin Lakes?',
        a: 'Yes. Twin Lakes is in our regular service area, and estimates are free.',
      },
    ],
    nearby: ['salem-lakes', 'paddock-lake', 'lake-geneva', 'bristol'],
  },

  racine: {
    blurb: 'Older homes near downtown and the lakefront, and established neighborhoods across the city.',
    intro:
      'Racine has some of the most interesting older homes in the area, and plenty of established neighborhoods. We do bathroom remodels, tile showers, backsplashes and floors throughout the city.',
    homes: [
      'Many Racine homes near downtown and along the lakefront date back a century or more, with original bathrooms, plaster walls, and tile that has been there since the house was built. Some of that old tile is worth matching in spirit: hex floors, subway walls and simple, solid details that suit the house. A remodel can bring in modern waterproofing and a better shower while keeping a look that belongs in an older home.',
      'Older framing is the other part of the story. Floors sag, walls are out of plumb, and past repairs did not always follow any rules. We check all of that before quoting so the new tile has a flat, stiff base, and the estimate reflects the real work instead of a surprise halfway through.',
    ],
    projects:
      'This walk-in shower with a pebble floor and lit niche is one of our Racine projects.',
    faqs: [
      {
        q: 'Can you make a new bathroom look right in an older Racine home?',
        a: 'Yes. Classic choices like white subway tile, small hex or penny tile floors, and simple trim suit older homes and never look dated. We can build a modern, waterproofed shower behind that look.',
      },
      {
        q: 'What if you find rot or old leaks when the walls come out?',
        a: 'It happens often in older homes. We show you what we found, explain what it takes to fix, and agree on any change before we do the work. You will not find a surprise on the final bill.',
      },
      {
        q: 'Do you serve all of Racine?',
        a: 'Yes. Racine and the surrounding villages are part of our regular service area, and estimates are free.',
      },
    ],
    nearby: ['mount-pleasant', 'sturtevant', 'somers', 'kenosha'],
  },

  'mount-pleasant': {
    blurb: 'Established ranch neighborhoods and newer subdivisions around Racine.',
    intro:
      'Mount Pleasant wraps around Racine, with established neighborhoods of ranch and split-level homes and a growing number of newer subdivisions. We tile showers, bathrooms, floors and backsplashes across the village.',
    homes: [
      'A lot of Mount Pleasant’s housing is mid-century: ranch homes and split-levels with one or two bathrooms that have been updated once, if at all. These bathrooms are often a good size with a simple layout, which makes them great candidates for a full remodel: a walk-in shower in place of the tub, a new floor and a fresh vanity wall.',
      'Newer homes in the village bring the usual builder-grade upgrades, like fiberglass showers replaced with tile, plus kitchen backsplashes and large-format floors in open living areas.',
    ],
    projects:
      'This bathroom in Mount Pleasant pairs a matte black hex floor with a penny-tile stripe that runs up the shower wall.',
    faqs: [
      {
        q: 'What can we do with a dated bathroom in a ranch home?',
        a: 'Quite a lot within the same footprint. The most popular upgrade is replacing the tub with a walk-in shower with a niche or bench, plus a new floor and better lighting. If the layout really does not work, we can talk through moving things, though moving plumbing adds cost.',
      },
      {
        q: 'Can a bold floor tile work in a small bathroom?',
        a: 'Yes. A patterned or dark floor gives a small bathroom character, as long as the walls stay calmer. Carrying one accent, like a stripe or a niche, from the floor into the shower ties it together.',
      },
      {
        q: 'Do you serve Mount Pleasant?',
        a: 'Yes. Mount Pleasant is part of our regular service area, and estimates are free.',
      },
    ],
    nearby: ['racine', 'sturtevant', 'union-grove', 'somers'],
  },

  sturtevant: {
    blurb: 'Small village west of Racine with mid-century and newer homes.',
    intro:
      'Sturtevant is a small village just west of Racine. We work on bathrooms, showers, floors and kitchen backsplashes in homes throughout the village.',
    homes: [
      'Sturtevant’s homes are a mix of older houses near the center of the village, mid-century ranches and newer construction. That means the projects vary too: some bathrooms need a full gut and framing work, others just need a dated shower or floor replaced.',
      'Kitchen backsplashes and laundry or mudroom floors are common smaller projects here. They are a good way to see how we work before trusting us with a bigger remodel, and they make a big difference for the size of the job.',
    ],
    projects:
      'We do not have Sturtevant photos on the site yet. Here is recent work from nearby Racine and Mount Pleasant.',
    nearbyPhotos: ['Racine', 'Mount Pleasant'],
    faqs: [
      {
        q: 'Do you take on smaller jobs like a backsplash or one floor?',
        a: 'Yes. Backsplashes, single floors, and repair or regrout jobs are all welcome, not just full remodels.',
      },
      {
        q: 'How do I know if my bathroom needs a full gut?',
        a: 'Signs include soft spots in the floor, loose or hollow tiles, stains on the ceiling below or the wall behind the shower, and a musty smell that does not go away. We can tell you at the walkthrough whether a targeted repair will do or the room needs to be opened up.',
      },
      {
        q: 'Do you serve Sturtevant?',
        a: 'Yes. Sturtevant is part of our regular service area, and estimates are free.',
      },
    ],
    nearby: ['mount-pleasant', 'racine', 'union-grove', 'somers'],
  },

  'union-grove': {
    blurb: 'Small-town homes and newer subdivisions in western Racine County.',
    intro:
      'Union Grove is a small village in western Racine County, with older homes near downtown and newer subdivisions around the edges. We take on bathroom remodels, showers, floors and backsplashes here.',
    homes: [
      'Older homes near the center of the village often have small original bathrooms and floors that have settled over the years. Newer homes on the outskirts usually have sound framing and builder-grade finishes that are ready for an upgrade.',
      'With plenty of country properties around the village, durable floors for mudrooms, laundry rooms and entries are a regular request, along with tiled showers to replace aging fiberglass units.',
    ],
    projects:
      'We do not have Union Grove photos on the site yet. Here is recent work from around Racine County.',
    nearbyPhotos: ['Mount Pleasant', 'Racine'],
    faqs: [
      {
        q: 'Do you make the trip out to Union Grove?',
        a: 'Yes. Union Grove is part of our regular service area, and estimates are free.',
      },
      {
        q: 'Can tile go on a floor over a crawl space?',
        a: 'Yes, if the floor is stiff enough. Floors over crawl spaces are sometimes springy or have moisture issues. We check the framing and, if needed, recommend reinforcing it before tile goes down.',
      },
      {
        q: 'What should I have ready for the estimate visit?',
        a: 'Just the space and your ideas. Photos of tile or rooms you like help, and so does a rough budget. If you have already bought tile, have a box handy so we can see it.',
      },
    ],
    nearby: ['sturtevant', 'burlington', 'mount-pleasant', 'racine'],
  },

  burlington: {
    blurb: 'Historic downtown homes and newer neighborhoods along the Fox River.',
    intro:
      'Burlington sits on the Fox River in western Racine County, with a historic downtown, older homes around it and newer neighborhoods beyond. We tile showers, bathrooms, floors and fireplaces throughout the city.',
    homes: [
      'Burlington’s older homes near downtown have the character and the challenges of their age: small bathrooms, original plaster, and floors that have moved over the decades. A remodel here often starts with straightening out what is behind the tile, and we plan that work up front.',
      'In newer neighborhoods, the projects are upgrades: tiled walk-in showers in place of fiberglass, primary bath remodels, kitchen backsplashes, and fireplace surrounds refreshed with porcelain or stone.',
    ],
    projects:
      'We do not have Burlington photos on the site yet. Here is recent work from nearby Lake Geneva and Racine County.',
    nearbyPhotos: ['Lake Geneva', 'Mount Pleasant'],
    faqs: [
      {
        q: 'Can you update an old fireplace surround?',
        a: 'Yes. We can remove old tile, brick veneer or stone, prepare the surface and tile it with porcelain or natural stone, keeping the clearances the fireplace requires.',
      },
      {
        q: 'What if my walls are not square?',
        a: 'In older homes they rarely are. We flatten and plumb shower walls during prep, and plan the layout so any out-of-square corner falls where it will not be noticed.',
      },
      {
        q: 'Do you serve Burlington?',
        a: 'Yes. Burlington is part of our regular service area, and estimates are free.',
      },
    ],
    nearby: ['union-grove', 'lake-geneva', 'twin-lakes', 'paddock-lake'],
  },

  'lake-geneva': {
    blurb: 'Lake homes, vacation properties and in-town houses in Walworth County.',
    intro:
      'Lake Geneva is the western edge of our service area. We take on bathrooms, showers, natural stone, fireplaces and feature walls in lake homes and in-town houses.',
    homes: [
      'Homes around Geneva Lake range from historic houses in town to large lake homes and vacation properties. Many of the projects here are about making a statement: stone feature walls, fireplace surrounds, spa-style showers and natural stone floors.',
      'Second homes come with their own planning. Owners are often away during the work, so clear communication, photo updates and a schedule that fits around visits matter as much as the tile itself. We plan the work with that in mind.',
    ],
    projects:
      'This two-story slate feature wall, set on the diagonal, is one of our Lake Geneva projects.',
    faqs: [
      {
        q: 'Do you work on vacation homes when the owners are away?',
        a: 'Yes. We agree on the plan, materials and schedule up front, then keep you updated with photos as the work goes. Let us know how you would like to handle access to the house.',
      },
      {
        q: 'Can you install natural stone on a large feature wall?',
        a: 'Yes. Tall stone walls need the right backer and setting materials for the weight, and a plan for how the pattern runs from bottom to top. Our slate wall in Lake Geneva is an example.',
      },
      {
        q: 'Is Lake Geneva in your service area?',
        a: 'Yes. Lake Geneva is the western edge of our regular service area, and estimates are free.',
      },
    ],
    nearby: ['burlington', 'twin-lakes', 'salem-lakes', 'paddock-lake'],
  },
};
