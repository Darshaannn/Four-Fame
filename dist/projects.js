// Concept campaigns for private review. Every name, result, brand and brief is fictional/illustrative.
const services = [
  {
    slug: 'influencer-marketing',
    name: 'Influencer marketing',
    short: 'Creators',
    intro: 'Find the people your audience already listens to.',
    positioning: 'Creator-led campaigns built around cultural credibility, not scripted ad reads.',
    text: 'We map the communities around a product, shortlist creators and agree on a brief that leaves room for their own voice. We manage contracts, publishing and reporting.',
    problemsSolved: [
      'Low trust in traditional brand ads among Gen Z audiences',
      'Disconnected one-off sponsorships with no narrative thread',
      'Unclear attribution between creator views and actual product interest'
    ],
    out: ['Creator shortlist', 'Content briefs', 'Usage rights', 'Campaign reports'],
    process: [
      ['01', 'Community mapping', 'Identify micro and mid-tier voices whose audience overlaps with your buyer.'],
      ['02', 'Open-ended briefs', 'Give creators a clear hook and product truth, then let them speak in their own format.'],
      ['03', 'Coordinated drops', 'Stagger publishing windows so the product feels everywhere at once.'],
      ['04', 'Usage & reporting', 'Track saves, shares and click-throughs, then licence top performers for paid.']
    ],
    faqs: [
      ['How do you select creators?', 'We audit engagement quality, comment sentiment and audience geography rather than follower count alone.'],
      ['Do we get usage rights?', 'Yes. Every contract specifies whitelisting and paid usage windows upfront.']
    ],
    featuredSlug: 'offday'
  },
  {
    slug: 'films-and-reels',
    name: 'Films & reels',
    short: 'Film',
    intro: 'Start with a shot worth stopping for.',
    positioning: 'Short-form films and vertical reels engineered for the first three seconds.',
    text: 'We plan the first three seconds, write the script and storyboard the rest. Our team shoots or builds the visuals, then cuts a family of edits for each placement.',
    problemsSolved: [
      'High scroll-past rates in the first two seconds of video ads',
      'Sound-off mobile viewing habits that kill dialogue-heavy spots',
      'Single-aspect-ratio shoots that crop awkwardly on vertical feeds'
    ],
    out: ['Brand films', 'AI-assisted production', 'Product shoots', 'Reels'],
    process: [
      ['01', 'Hook architecture', 'Design visual and audio pattern-interrupts for sound-on and sound-off feeds.'],
      ['02', 'Storyboard & shot list', 'Plan modular scenes that can be re-cut into 15s, 30s and 6s variants.'],
      ['03', 'Production', 'Shoot on location or in studio with simultaneous 9:16 and 16:9 framing.'],
      ['04', 'Edit family', 'Deliver colour-graded masters, captions and platform-native aspect ratios.']
    ],
    faqs: [
      ['Can one shoot cover multiple platforms?', 'Yes. We frame and edit for Reels, Shorts, YouTube and landing page heroes in one production.'],
      ['Do you handle post-production?', 'Yes—editing, sound design, colour grading and motion typography are all in-house.']
    ],
    featuredSlug: 'sonar'
  },
  {
    slug: 'websites-and-apps',
    name: 'Websites & apps',
    short: 'Technology',
    intro: 'Make the next step obvious.',
    positioning: 'Fast, expressive web experiences that turn campaign attention into action.',
    text: 'We follow the journey from a search or a social post to a booking, purchase or sign-up. Then we prototype, design, build and test the experience on real devices.',
    problemsSolved: [
      'High bounce rates when social traffic lands on slow, generic pages',
      'Confusing mobile checkout or booking flows with too many steps',
      'Websites that look like templates and fail to express brand character'
    ],
    out: ['Research', 'UX and UI', 'Development', 'Analytics setup'],
    process: [
      ['01', 'Journey audit', 'Trace where visitors drop off between the ad click and the final action.'],
      ['02', 'Interactive prototype', 'Test layout, copy and micro-interactions on real phones before writing production code.'],
      ['03', 'Frontend engineering', 'Build lightweight, accessible, fast-loading pages with clean semantic markup.'],
      ['04', 'Device & speed QA', 'Verify Core Web Vitals, keyboard navigation and reduced-motion behaviour.']
    ],
    faqs: [
      ['What stack do you build with?', 'We choose the lightest tool for the job—from static HTML/CSS/JS to modern frameworks when needed.'],
      ['Do you optimise for mobile?', 'Mobile is our primary design surface, tested across mid-range Android and iOS viewports.']
    ],
    featuredSlug: 'tide-house'
  },
  {
    slug: 'social-and-paid-media',
    name: 'Social & paid media',
    short: 'Social & ads',
    intro: 'Turn the best organic ideas into campaigns.',
    positioning: 'Editorial social calendars paired with disciplined paid creative testing.',
    text: 'We build an editorial calendar, manage the community and test creative variations with a media budget. Weekly reviews decide what to scale and what to retire.',
    problemsSolved: [
      'Inconsistent posting with no clear brand voice or visual system',
      'Ad fatigue from running the same single creative for months',
      'Vanity impressions that never translate into saves, clicks or orders'
    ],
    out: ['Content strategy', 'Community management', 'Media buying', 'Reporting'],
    process: [
      ['01', 'Voice & calendar', 'Establish recurring content pillars timed to when your audience is actually active.'],
      ['02', 'Creative matrix', 'Produce multiple opening hooks and formats for every core message.'],
      ['03', 'Paid testing', 'Put small budgets behind organic winners to validate cost-per-action early.'],
      ['04', 'Weekly iteration', 'Retire fatigued ads, scale top performers and feed learnings back into production.']
    ],
    faqs: [
      ['Do you manage both organic and paid?', 'Yes. Keeping both under one roof lets winning organic posts become paid ads within days.'],
      ['How often do you report?', 'Weekly creative pulse checks and a monthly strategic review.']
    ],
    featuredSlug: 'peel'
  }
];

const projects = [
  {
    slug: 'offday',
    legacySlug: 'offday',
    type: 'influencer',
    name: 'Offday',
    word: 'OFFDAY',
    line: 'Out of office',
    client: 'Offday Apparel (Concept)',
    sector: 'Streetwear',
    year: '2026',
    category: 0,
    photo: 'fashion',
    other: 'head',
    bg: '#003e49',
    ink: '#f8f0dd',
    secondaryInk: '#b9d8dc',
    accent: '#ff5b48',
    navBg: '#003e49',
    ctaBg: '#f8f0dd',
    ctaInk: '#003e49',
    pale: false,
    alt: 'Model in red and yellow sunglasses against a teal sky',
    title: 'The weekend starts on Friday.',
    overview: 'Offday is a concept streetwear label built around the transition from studio desks to late-evening plans. Before its first capsule drop, the brand needed cultural proof—not just studio lookbooks.',
    challenge: 'A new streetwear label needed its first collection to feel familiar before it hit the racks. A lookbook alone couldn’t show how the pieces moved between work and weekends.',
    insight: 'Young creatives don’t dress in separate "work" and "weekend" wardrobes anymore—they style one hero piece that survives both.',
    bigIdea: 'Show the exact minute you clock out, with one piece of clothing bridging both worlds.',
    execution: 'We gave twelve creators the same prompt: show us where you go the minute you clock out. Each reel starts at a desk and cuts to a real Friday plan, with one item of clothing linking the two worlds.',
    detail: 'Twelve creator films, three city edits and a shoppable launch page',
    deliverables: ['Creator casting & contracts', '12 vertical launch reels', '3 city cutdowns', 'Shoppable drop page'],
    stats: [['12', 'Creators (sample)'], ['2.4M', 'Video views (sample)'], ['6.8%', 'Engagement rate (sample)']],
    caseExtra: {
      objective: 'Build pre-drop demand and 500+ launch weekend RSVPs.',
      audience: 'Designers, music heads and young professionals aged 20–28 in metro cities.',
      creatorStrategy: 'Paired 8 micro-creators (15K–60K) with 4 cultural anchors across fashion, DJing and skate.',
      creators: [
        ['@kavya.edits', 'Motion designer · Mumbai', 'Desk-to-rooftop transition'],
        ['@arjun.wav', 'Bedroom producer · Bengaluru', 'Studio-to-vinyl bar cut'],
        ['@neha.runs', 'Illustrator · Delhi', 'Sketchbook-to-night market']
      ],
      timeline: '3-week teaser → Friday 6 PM simultaneous drop → 10-day paid whitelist',
      platforms: 'Instagram Reels, YouTube Shorts'
    }
  },
  {
    slug: 'sonar',
    legacySlug: 'sonar',
    type: 'video',
    name: 'Sonar',
    word: 'SONAR',
    line: 'Turn it up',
    client: 'Sonar Audio (Concept)',
    sector: 'Audio',
    year: '2026',
    category: 1,
    photo: 'audio',
    other: 'club',
    bg: '#ffcd36',
    ink: '#1d140e',
    secondaryInk: '#5c411e',
    accent: '#833000',
    navBg: '#ffcd36',
    ctaBg: '#1d140e',
    ctaInk: '#ffcd36',
    pale: true,
    alt: 'Black over-ear headphones on yellow',
    title: 'A gig for one.',
    overview: 'Sonar is a concept wireless headphone brand designed for deep focus and bass-heavy listening. Launching in a crowded hardware category meant selling a feeling, not a spec sheet.',
    challenge: 'How do you sell the feeling of a live show when most people watch ads on mute?',
    insight: 'Visual rhythm—hard cuts, light strobes and physical movement—triggers the memory of live sound even when a phone is muted.',
    bigIdea: 'Cut from the curve of a headphone to a stage light on every beat.',
    execution: 'Each beat changes the room, taking a listener from an empty desk to a packed venue and back in fifteen seconds.',
    detail: 'One launch film, six vertical edits and a set of product stills',
    deliverables: ['15s hero launch film', '6 vertical social cutdowns', 'Product macro stills', 'Sound-off caption system'],
    stats: [['1.1M', 'Plays (sample)'], ['42%', 'Completion rate (sample)'], ['8.4K', 'Saves (sample)']],
    caseExtra: {
      storyboard: [
        ['01 · 0–3s', 'Macro curve of matte black earcup against warm yellow'],
        ['02 · 3–8s', 'Match-cut to club strobe; listener’s posture shifts'],
        ['03 · 8–15s', 'Snap back to quiet desk; product lockup & "Turn it up"']
      ],
      productionApproach: 'Shot in a single studio day using practical tungsten lights, a probe lens and sync-locked camera moves.',
      btsNote: 'Zero CGI—all light flares and room transitions were captured in-camera.'
    }
  },
  {
    slug: 'tide-house',
    legacySlug: 'tide',
    type: 'web',
    name: 'Tide House',
    word: 'Tide House',
    line: 'Stay a little longer',
    client: 'Tide House Coastal Stays (Concept)',
    sector: 'Hospitality',
    year: '2026',
    category: 2,
    photo: 'sea',
    other: 'resort',
    bg: '#d8e8e9',
    ink: '#123841',
    secondaryInk: '#3a626b',
    accent: '#216676',
    navBg: '#d8e8e9',
    ctaBg: '#123841',
    ctaInk: '#d8e8e9',
    pale: true,
    alt: 'A quiet beach at sunrise',
    title: 'From daydream to reservation.',
    overview: 'Tide House is a boutique coastal stay discovered primarily through travel reels. Their previous site forced mobile visitors through a desktop-era booking table.',
    challenge: 'Mobile guests were finding the resort through travel reels but leaving when they couldn’t compare sea views, prices and dates together.',
    insight: 'Group trips stall in chat threads because one person can’t easily share two room options with dates and total cost in one link.',
    bigIdea: 'Keep selected dates pinned while guests swipe between rooms, and let friends vote on a shared itinerary.',
    execution: 'We designed a mobile booking flow that keeps the selected dates in view as guests explore each suite. A shared itinerary lets friends settle on a room before one person pays.',
    detail: 'Booking website, room comparison tool and mobile guest guide',
    deliverables: ['UX research & flow mapping', 'Mobile-first booking UI', 'Room comparison component', 'Lightweight frontend build'],
    stats: [['31%', 'More direct bookings (sample)'], ['3', 'Steps to checkout (sample)'], ['1.8s', 'Median load time (sample)']],
    caseExtra: {
      uxStrategy: 'Eliminated date re-entry across room pages and replaced multi-tab PDFs with an inline amenity & tide-time drawer.',
      techStack: 'Semantic HTML, fluid CSS Grid, vanilla JS state persistence, WebP responsive imagery.',
      interfaceDetails: 'Sticky date-and-guest pill, swipeable room cards and 1-tap shareable shortlist.'
    }
  },
  {
    slug: 'peel',
    legacySlug: 'peel',
    type: 'social',
    name: 'Peel',
    word: 'Peel!',
    line: 'Freshly squeezed',
    client: 'Peel Cold-Pressed (Concept)',
    sector: 'Beverages',
    year: '2026',
    category: 3,
    photo: 'citrus',
    other: 'fruit',
    bg: '#ffdacc',
    ink: '#4e190b',
    secondaryInk: '#7d3a27',
    accent: '#a43300',
    navBg: '#ffdacc',
    ctaBg: '#4e190b',
    ctaInk: '#ffdacc',
    pale: true,
    alt: 'Sunlit pile of fresh oranges',
    title: 'A brighter three o’clock.',
    overview: 'Peel is a concept cold-pressed citrus brand trying to win the afternoon slump without leaning on clinical wellness clichés.',
    challenge: 'Peel wanted a share of the afternoon break. Its social posts had focused on ingredients, while customers were talking about getting through a long workday.',
    insight: '3 PM is when office workers look for a small, guilt-free reset—not a lecture on vitamin C.',
    bigIdea: 'Own 3:00 PM with playful desk-break rituals and rapid paid creative testing.',
    execution: 'We timed a series of playful desk-break posts for 3 pm. Short paid edits tested three opening shots, and the most saved recipe became a weekend sampling event.',
    detail: 'Four-week calendar, recipe photography and twelve paid variants',
    deliverables: ['4-week editorial calendar', 'Recipe & still-life photography', '12 paid social variants', 'Weekly media reporting'],
    stats: [['18K', 'Recipe saves (sample)'], ['24%', 'Lower CPC (sample)'], ['3.2×', 'Ad spend return (sample)']],
    caseExtra: {
      campaignStrategy: 'Scheduled organic drops at 2:55 PM IST; promoted top-saved posts within 48 hours.',
      targeting: 'Urban professionals 22–34 interested in specialty coffee, design and quick recipes.',
      creativeVariations: 'Tested 3 opening hooks: ASMR ice pour, desk-slump humour, and 10-second citrus tonic recipe.'
    }
  },
  {
    slug: 'relay',
    legacySlug: 'relay',
    type: 'influencer',
    name: 'Relay',
    word: 'RELAY',
    line: 'Before sunrise',
    client: 'Relay Run Club (Concept)',
    sector: 'Sport',
    year: '2026',
    category: 0,
    photo: 'run',
    other: 'run2',
    bg: '#122163',
    ink: '#f2f5ff',
    secondaryInk: '#b7c4f5',
    accent: '#bef871',
    navBg: '#122163',
    ctaBg: '#bef871',
    ctaInk: '#122163',
    pale: false,
    alt: 'A running club silhouetted against the early morning sky',
    title: 'No one runs alone.',
    overview: 'Relay is a neighbourhood running collective trying to welcome first-timers who felt intimidated by pace-obsessed club culture.',
    challenge: 'New runners felt they had to get fit before joining a run club. Relay needed a campaign that made the first kilometre feel possible.',
    insight: 'Seeing a real beginner breathe hard and smile at a conversational pace is more motivating than watching elite athletes.',
    bigIdea: 'Pass the camera to a different beginner every week.',
    execution: 'Local coaches handed a phone to a different beginner each week. Each participant filmed their first kilometre, shared their pace and invited the next person to join them.',
    detail: 'Coach partnerships, community reels and neighbourhood run sign-ups',
    deliverables: ['8 coach partnerships', 'Weekly beginner-POV reels', 'Neighbourhood RSVP flow'],
    stats: [['8', 'Coach partners (sample)'], ['640', 'New runners (sample)'], ['4', 'Neighbourhoods (sample)']],
    caseExtra: {
      objective: 'Grow weekly beginner turnouts across 4 city neighbourhoods.',
      audience: 'Casual walkers and first-time 5K runners aged 21–35.',
      creatorStrategy: 'Empowered local run captains and first-time attendees instead of fitness influencers.',
      creators: [
        ['@rohan.5am', 'Bandra 6:15 AM pace captain', 'First-kilometre POV'],
        ['@tara.steps', 'First-time runner', 'Zero-pressure pace diary']
      ],
      timeline: '8-week relay series',
      platforms: 'Instagram Reels, Strava club updates'
    }
  },
  {
    slug: 'common-grounds',
    legacySlug: 'grounds',
    type: 'web',
    name: 'Common Grounds',
    word: 'Common Grounds',
    line: 'The daily ritual',
    client: 'Common Grounds Roasters (Concept)',
    sector: 'Coffee',
    year: '2026',
    category: 2,
    photo: 'cafe',
    other: 'coffee',
    bg: '#352016',
    ink: '#f4ddbb',
    secondaryInk: '#cbb18f',
    accent: '#efb887',
    navBg: '#352016',
    ctaBg: '#f4ddbb',
    ctaInk: '#352016',
    pale: false,
    alt: 'Pour-over coffee being brewed at a café counter',
    title: 'Your usual, in two taps.',
    overview: 'Common Grounds is a specialty roaster whose repeat buyers were abandoning online reorders because every bag required re-selecting grind size and brew method.',
    challenge: 'Regulars kept re-entering their grind size and brewing method each time they ordered a bag of coffee.',
    insight: 'Coffee drinkers rarely change their brewer—they only want to swap the roast or push delivery by a week.',
    bigIdea: 'Turn a saved brew profile into a two-tap reorder ritual.',
    execution: 'We built a subscription storefront around a saved brew profile. A refill reminder opens the last order, ready for a quick change of roast or delivery date.',
    detail: 'Subscription store, brew finder and reorder interface',
    deliverables: ['Brew profile UX', 'Subscription storefront', '2-tap reorder flow'],
    stats: [['2×', 'Repeat orders (sample)'], ['38%', 'Profile completion (sample)'], ['19%', 'More subscriptions (sample)']],
    caseExtra: {
      uxStrategy: 'Saved grind + brewer preferences locally and in account state, cutting reorder steps from 7 to 2.',
      techStack: 'Lightweight storefront UI with instant roast-swap and delivery-date picker.',
      interfaceDetails: 'Quick-reorder drawer and visual grind-size guide.'
    }
  }
];

const conceptBrands = [
  {
    slug: 'offday',
    name: 'OFFDAY',
    concept: true,
    color: '#FF5B48',
    svg: `<svg viewBox="0 0 180 40" aria-hidden="true"><text x="90" y="30" text-anchor="middle" font-family="'Clash Display',sans-serif" font-weight="700" font-size="30" letter-spacing="-0.04em" transform="skewX(-10)" fill="currentColor">OFFDAY</text></svg>`
  },
  {
    slug: 'sonar',
    name: 'SONAR',
    concept: true,
    color: '#833000',
    svg: `<svg viewBox="0 0 180 40" aria-hidden="true"><circle cx="24" cy="20" r="8" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="24" cy="20" r="3" fill="currentColor"/><text x="106" y="28" text-anchor="middle" font-family="'Satoshi',sans-serif" font-weight="700" font-size="23" letter-spacing="0.18em" fill="currentColor">SONAR</text></svg>`
  },
  {
    slug: 'tide-house',
    name: 'Tide House',
    concept: true,
    color: '#216676',
    svg: `<svg viewBox="0 0 190 40" aria-hidden="true"><text x="95" y="28" text-anchor="middle" font-family="'Instrument Serif',serif" font-style="italic" font-size="32" letter-spacing="-0.01em" fill="currentColor">Tide House</text></svg>`
  },
  {
    slug: 'peel',
    name: 'Peel!',
    concept: true,
    color: '#A43300',
    svg: `<svg viewBox="0 0 150 40" aria-hidden="true"><text x="75" y="30" text-anchor="middle" font-family="'Instrument Serif',serif" font-style="italic" font-size="34" letter-spacing="-0.03em" transform="rotate(-4 75 20)" fill="currentColor">Peel!</text></svg>`
  },
  {
    slug: 'relay',
    name: 'RELAY',
    concept: true,
    color: '#122163',
    svg: `<svg viewBox="0 0 170 40" aria-hidden="true"><path d="M12 28h18M16 14h18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><text x="100" y="29" text-anchor="middle" font-family="'Clash Display',sans-serif" font-weight="600" font-size="26" letter-spacing="0.06em" transform="skewX(-12)" fill="currentColor">RELAY</text></svg>`
  },
  {
    slug: 'common-grounds',
    name: 'Common Grounds',
    concept: true,
    color: '#6F3E22',
    svg: `<svg viewBox="0 0 210 44" aria-hidden="true"><text x="105" y="20" text-anchor="middle" font-family="'Instrument Serif',serif" font-size="21" letter-spacing="0.03em" fill="currentColor">Common</text><text x="105" y="39" text-anchor="middle" font-family="'Satoshi',sans-serif" font-weight="500" font-size="14" letter-spacing="0.16em" fill="currentColor">GROUNDS</text></svg>`
  }
];

const founders = [
  ['Aarav Shah', 'Creator partnerships', 'Finds the right voices for a brief and manages creator relationships from first call to final report.'],
  ['Mira Desai', 'Creative direction', 'Shapes the visual language of a campaign and leads film production.'],
  ['Kabir Rao', 'Design & technology', 'Turns campaign ideas into websites and apps, then tests how people use them.'],
  ['Sana Kapoor', 'Media strategy', 'Plans channel budgets and measures which creative ideas turn into enquiries.']
];

// Centralized Worth Watching film gallery data (concept/placeholder entries for internal review).
const worthWatchingFilms = [
  { id: 'ww-offday', brand: 'OFFDAY', category: 'Creator Campaigns', title: 'Offday Creator Launch', desc: 'Friday starts whenever you say it does.', poster: 'images/fashion.webp', previewVideo: null, fullVideo: null, duration: null, aspect: '16 / 9', focal: 'center 20%', featured: true, projectUrl: '/work/offday', concept: true },
  { id: 'ww-sonar', brand: 'SONAR', category: 'Brand Films', title: 'Sonar Brand Film', desc: 'What does silence sound like?', poster: 'images/audio.webp', previewVideo: 'videos/sonar.mp4', fullVideo: 'videos/sonar.mp4', duration: null, aspect: '16 / 9', focal: 'center center', featured: false, projectUrl: '/work/sonar', concept: true },
  { id: 'ww-peel', brand: 'PEEL!', category: 'Reels', title: 'Peel! Afternoon Reel', desc: 'A little chaos in every sip.', poster: 'images/citrus.webp', previewVideo: 'videos/peel.mp4', fullVideo: 'videos/peel.mp4', duration: null, aspect: '9 / 16', focal: 'center center', featured: false, projectUrl: '/work/peel', concept: true },
  { id: 'ww-relay', brand: 'RELAY', category: 'Creator Campaigns', title: 'Relay First Kilometre', desc: 'The race before the race.', poster: 'images/run.webp', previewVideo: null, fullVideo: null, duration: null, aspect: '9 / 16', focal: 'center center', featured: false, projectUrl: '/work/relay', concept: true },
  { id: 'ww-tide', brand: 'Tide House', category: 'Brand Films', title: 'Tide House Escape', desc: 'Somewhere between staying and escaping.', poster: 'images/sea.webp', previewVideo: null, fullVideo: null, duration: null, aspect: '16 / 9', focal: 'center center', featured: false, projectUrl: '/work/tide-house', concept: true },
  { id: 'ww-grounds', brand: 'Common Grounds', category: 'Reels', title: 'Common Grounds Morning', desc: 'Before the city wakes up.', poster: 'images/cafe.webp', previewVideo: null, fullVideo: null, duration: null, aspect: '9 / 16', focal: 'center center', featured: false, projectUrl: '/work/common-grounds', concept: true },
  { id: 'ww-aura', brand: 'AURA', category: 'AI Commercials', title: 'AURA Concept Spot', desc: 'An impossible world, bottled.', poster: 'images/head.webp', previewVideo: null, fullVideo: null, duration: null, aspect: '4 / 5', focal: 'center 25%', featured: false, projectUrl: null, concept: true },
  { id: 'ww-afterhours', brand: 'AFTERHOURS', category: 'AI Commercials', title: 'AFTERHOURS Spec Film', desc: 'What happens after the lights go out?', poster: 'images/club.webp', previewVideo: null, fullVideo: null, duration: null, aspect: '16 / 9', focal: 'center center', featured: false, projectUrl: null, concept: true }
];
