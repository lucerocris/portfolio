/**
 * The projects on the home page index, in display order, and the experience
 * list. Copy follows the CMS seed (backend/src/seed.ts) and the résumé
 * (~/personal/business/cv/resume.html); screenshots live in public/work/.
 *
 * The index is one screen and never scrolls: eight projects is the ceiling
 * (--display in index.css is sized for eight rows).
 */

export type Work = {
  slug: string
  /** Name as set in the index. Keep it short — it is shown at ~90px. */
  name: string
  /** Full name, used in the preview card and the case panel. */
  title: string
  /** One line under the name on phones. */
  tagline: string
  /** Two lines next to the preview card. */
  summary: string
  /** The line under the case-panel title. */
  subtitle: string
  body: string[]
  role: string
  stack: string
  stackShort: string
  status: string
  /** The case panel's button. `text` defaults to "Visit <label> ↗". */
  link?: { href: string; label: string; text?: string }
  /** More buttons beside `link`, for a case that covers several sites. */
  moreLinks?: { href: string; label: string; text?: string }[]
  image: { src: string; alt: string; caption: string; position?: string }
  /** Phone screens shown in the case panel instead of the web screenshot. */
  screens?: { src: string; alt: string }[]
  /** Caption under the phone screens. */
  screensCaption?: string
  /**
   * Desktop app screens. With `screens` too, the case panel shows the desktop
   * window with the phones laid over its corner; the first one is `image`.
   */
  desktop?: { src: string; alt: string; label: string }[]
}

export const work: Work[] = [
  {
    slug: 'nook',
    name: 'Nook',
    title: 'Nook',
    tagline: 'iOS & web — café discovery',
    summary: 'Café discovery: a Flutter app on the App Store, a web app, an admin console and an owner portal, all on one Supabase backend.',
    subtitle: 'Café discovery, from map search to loyalty stamps.',
    body: [
      'Nook answers one question: where should I go today? Map-based search, AI-assisted recommendations, and reviews from the people who actually work out of these places.',
      'Founder and project lead on a 3-person team. I wrote most of the code across the mobile app, web app, admin console and owner portal, with Row-Level Security as the authorization boundary. 50 cafés listed so far.',
    ],
    role: 'Founder, project lead\nMost of the code',
    stack: 'Flutter, Next.js\nSupabase, MapLibre',
    stackShort: 'Flutter · Next.js · Supabase',
    status: 'Live — App Store, Google Play',
    link: { href: 'https://apps.apple.com/ph/app/nook-cafe-finder/id6782604940', label: 'the App Store', text: 'Get it on the App Store ↗' },
    image: { src: '/work/nook.webp', alt: 'Nook web app: café search with filters and house picks', caption: 'nookph.app — home' },
    screens: [
      { src: '/work/nook-app-1.webp', alt: 'Nook iOS app: Featured cafés on the home screen' },
      { src: '/work/nook-app-2.webp', alt: 'Nook iOS app: map with a list of nearby cafés' },
      { src: '/work/nook-app-3.webp', alt: 'Nook iOS app: café detail with rating, hours and amenities' },
    ],
    screensCaption: 'iOS app — Featured, Map, Café',
  },
  {
    slug: 'loft',
    name: 'Loft',
    title: 'Loft',
    tagline: 'Desktop & Android — AI agent control',
    summary: 'One inbox for every Claude Code agent on my laptop: a desktop app, and an Android app to answer them by voice from anywhere.',
    subtitle: 'Mission control for background coding agents, on the desk and in the pocket.',
    body: [
      'I run many Claude Code agents at once, across two accounts with separate billing. Loft puts them all in one place: who is working, who needs an answer and what it asked, with an inbox and a board, projects, live usage limits per account, and a live terminal into any agent.',
      'The Android app pairs with the laptop over Tailscale using a revocable per-phone token, so nothing is open to the internet. Agents waiting on me arrive as notifications, questions come up as tappable choices, and I can answer by voice: speech streams to Whisper running on the laptop, with words appearing as I talk.',
    ],
    role: 'Design and build\nDesktop, Android, server',
    stack: 'Python, Tauri, xterm.js\nFlutter, Tailscale, Whisper',
    stackShort: 'Python · Tauri · Flutter · Whisper',
    status: 'In daily use',
    image: { src: '/work/loft.webp', alt: 'Loft desktop app: agents grouped by project, one asking how many times failed webhooks should retry', caption: 'Desktop app — Inbox' },
    desktop: [
      { src: '/work/loft.webp', alt: 'Loft desktop app: agents grouped by project, one asking how many times failed webhooks should retry', label: 'Inbox' },
      { src: '/work/loft-board.webp', alt: 'Loft desktop app: board view with Todo, Working, Needs you and Done columns per project', label: 'Board' },
    ],
    screens: [
      { src: '/work/loft-app-1.webp', alt: 'Loft Android app: inbox grouped by project with usage bars for two accounts' },
      { src: '/work/loft-app-2.webp', alt: 'Loft Android app: chat view with an agent question shown as tappable choices' },
      { src: '/work/loft-app-3.webp', alt: 'Loft Android app: Loft Assistant answering “What needs me?”' },
    ],
    screensCaption: 'Android — Inbox, Chat, Assistant',
  },
  {
    slug: 'picklerank',
    name: 'PickleRank',
    title: 'PickleRank PH',
    tagline: 'Ratings & tournaments, 2026',
    summary: 'The Philippine pickleball rating and tournament platform. I maintained it alone from July to September 2026.',
    subtitle: 'The Philippine pickleball rating and tournament ecosystem.',
    body: [
      'I took over a live production platform from its original developer and maintained it alone: the REST API, admin console and Expo mobile client, with Redis, Pusher realtime and S3.',
      'Work focused on holding up under real tournaments: seeding, walkovers and withdrawals, and tiebreaks. On tournament days I led the tech team, running live event operations and fixing issues on the spot.',
    ],
    role: 'Platform maintainer\nTech lead, events',
    stack: 'CodeIgniter 4, PHP 8.2\nMySQL, Redis, Pusher, Expo',
    stackShort: 'CodeIgniter 4 · MySQL · Redis · Pusher',
    status: 'Jul – Sep 2026',
    link: { href: 'https://prph.app', label: 'prph.app' },
    image: { src: '/work/picklerank.webp', alt: 'PickleRank PH home page: “Earn your rank.”', caption: 'prph.app — home' },
  },
  {
    slug: 'pocket-concerts',
    name: 'Pocket Concerts',
    title: 'Pocket Concerts',
    tagline: '600 registrants, one night',
    summary: 'Registration, QR tickets and door check-in for a live concert. Only engineer; it took 600 registrants without falling over.',
    subtitle: 'Event registration that held up on the night.',
    body: [
      'The whole event in one system: public registration, QR-code tickets sent by email, an in-browser QR scanner staff used at the door, a donation path, and an admin console for the organisers.',
      'It handled 600 registrants for a single event. The interface was kept deliberately plain, so the form stayed usable on whatever phone someone was holding in the queue.',
    ],
    role: 'Software developer\nOnly engineer',
    stack: 'Next.js, Firebase\nTailwind CSS, shadcn/ui',
    stackShort: 'Next.js · Firebase · QR check-in',
    status: 'Shipped — Oct 2025',
    link: { href: '/projects/pocket-concerts', label: 'full case study', text: 'Read the full case study →' },
    image: { src: '/work/pocket-concerts.webp', alt: 'Pocket Concerts admin: donations dashboard with totals and a donor table', caption: 'Admin console — donations', position: 'left top' },
  },
  {
    slug: 'bijou',
    name: 'Bijou',
    title: 'Bijou & Charms',
    tagline: 'Charm bracelets, built to order',
    summary: 'A custom charm-bracelet store with a drag-and-drop configurator. Led a 4-person team and owned the frontend.',
    subtitle: 'A charm-by-charm jewellery store with a canvas customiser.',
    body: [
      'The centrepiece is the create flow: a drag-and-drop configurator where shoppers place, arrange and preview charms on a bracelet before buying, with full undo history behind it.',
      'Project lead on a 4-person team. I owned the headless storefront end to end and built the Laravel 12 backend with the team: Sanctum auth, a Filament admin, queued jobs and Pest tests.',
    ],
    role: 'Project lead\nFrontend owner',
    stack: 'Next.js, Turborepo\nLaravel 12, Filament',
    stackShort: 'Next.js · Laravel 12 · Turborepo',
    status: 'Live',
    link: { href: 'https://bijouandcharms.com', label: 'bijouandcharms.com' },
    image: { src: '/work/bijou.webp', alt: 'Bijou & Charms home page: charm bracelets on pink, “Your daily dose of shine!”', caption: 'bijouandcharms.com — home' },
  },
  {
    slug: 'study-hub',
    name: 'Study Hub',
    title: 'Study Hub',
    tagline: 'CS practice with a C tracer',
    summary: 'Practice for every CS course, built from its own slides, with a step-through C tracer.',
    subtitle: 'Practice for every course, marked like the real checkpoint.',
    body: [
      'One study site for Programming 1 and 2, data structures, discrete maths, graph theory, automata and security, each built from its own course slides.',
      'Drills, mock exams that can swap in a fresh version of any question, and a C tracer that steps through code line by line with the memory beside it.',
    ],
    role: 'Design\nFull-stack',
    stack: 'Next.js, React\nTypeScript, Tailwind CSS',
    stackShort: 'Next.js · TypeScript · C tracer',
    status: 'Live',
    link: { href: 'https://studyhub.dcism.org', label: 'studyhub.dcism.org' },
    image: { src: '/work/studyhub.webp', alt: 'Study Hub home page: subjects grid with Programming 1 and 2 and Discrete Structures', caption: 'studyhub.dcism.org — subjects' },
  },
  {
    slug: 'nap-atlas',
    name: 'Nap Atlas',
    title: 'Nap Atlas',
    tagline: 'Shopify — travel brand',
    summary: 'Shopify store for a travel-pillow brand with collectible iron-on StoryPatches.',
    subtitle: 'Travel comfort, personalised for every journey.',
    body: [
      'A direct-to-consumer travel brand built on one product: a compact memory-foam pillow with a built-in carabiner, so it clips to a bag instead of eating packing space.',
      'StoryPatch iron-on emblems turn it into a record of every trip. I rebuilt the landing and product pages for conversion with custom sections and Liquid components on a Dawn theme.',
    ],
    role: 'Sole developer\nShopify, conversion',
    stack: 'Shopify, Liquid\nDawn theme',
    stackShort: 'Shopify · Liquid · Dawn',
    status: 'Pre-launch',
    image: { src: '/work/napatlas.webp', alt: 'Nap Atlas home page: “Travel Different. Rest Different.” with a red pillow clipped to a backpack', caption: 'Nap Atlas — home', position: 'center' },
  },
  {
    slug: 'motion-sites',
    name: 'Motion sites',
    title: 'Motion sites',
    tagline: 'Motion web — 3 demo sites',
    summary: 'Three scroll-driven sites for made-up businesses: a pottery studio in Next.js and three.js, and a ceramics shop and an architecture studio in WordPress.',
    subtitle: 'Scroll-driven sites with my own Blender 3D, built to stay fast on a phone.',
    body: [
      'Three made-up businesses, built to practise motion work: Tuyok, a pottery studio where scrolling throws a cup on the wheel and the drying shelf is real 3D; Hurno, a ceramics shop with a mug that turns as you scroll; and Silong, an architecture studio that moves the sun across the house. Every render is mine, made in Blender.',
      'Tuyok is Next.js with GSAP. The throw is a Blender frame sequence scrubbed by scroll, from a lump of clay to a fired celadon glaze. The shelf is a Cycles bake shown in three.js, so the camera glides along it as you scroll and the pieces lift when you point at them. It ends in a booking form for a wheel.',
      'Hurno and Silong are custom WordPress block themes, so every page stays editable. On all three, phones get lighter frame sets, the 3D only loads near its section and only on hardware that can draw it, and visitors who ask for reduced motion get still images. Tuyok scores 98–100 for performance on Lighthouse mobile.',
    ],
    role: 'Design and build\nMotion, 3D renders',
    stack: 'Next.js, GSAP, three.js\nWordPress, Blender',
    stackShort: 'Next.js · GSAP · three.js · WordPress',
    status: 'Demo sites — Nov–Dec 2026',
    link: { href: 'https://tuyok-six.vercel.app', label: 'tuyok-six.vercel.app', text: 'Visit Tuyok ↗' },
    moreLinks: [
      { href: 'https://hurno.vercel.app', label: 'hurno.vercel.app', text: 'Visit Hurno ↗' },
      { href: 'https://silong-architects.vercel.app', label: 'silong-architects.vercel.app', text: 'Visit Silong ↗' },
    ],
    image: { src: '/work/motion-tuyok.webp', alt: 'Tuyok: a celadon cup, just fired, on a spinning potter\'s wheel, with the caption Fire.', caption: 'Tuyok — the throw' },
    desktop: [
      { src: '/work/motion-tuyok.webp', alt: 'Tuyok: a celadon cup, just fired, on a spinning potter\'s wheel, with the caption Fire.', label: 'Tuyok' },
      { src: '/work/wordpress.webp', alt: 'Hurno home page: glossy 3D mugs, a plate, a bowl and a vase floating over a giant HURNO wordmark', label: 'Hurno' },
      { src: '/work/wordpress-silong.webp', alt: 'Silong Architects home page: a raised house rendered at 9 AM, with a dial to move the sun', label: 'Silong' },
    ],
    screens: [
      { src: '/work/motion-tuyok-app.webp', alt: 'Tuyok on a phone: the fired celadon cup on the wheel, with a Book a wheel bar' },
      { src: '/work/wordpress-app-1.webp', alt: 'Hurno on a phone: floating 3D pottery over the HURNO wordmark' },
      { src: '/work/wordpress-app-3.webp', alt: 'Silong Architects on a phone: the house at 9 AM with the sun dial' },
    ],
    screensCaption: 'Phones — Tuyok, Hurno, Silong',
  },
]

/**
 * The Design view (#design): app designs shown as a deck of phone screens.
 * Direction: docs/design-showcase-direction.md, Figma "Portfolio — Design
 * showcase", page "A — Deck". Screens are 600px-wide WebP exports of the
 * Showcase page of each app's Figma file, in public/design/.
 *
 * Privacy: only Showcase-page frames, each read before use. Bahin's Figma file
 * is never linked, and its "Today" screen stays out (it shows real amounts).
 */
export type DesignScreen = { src: string; title: string; note: string; alt: string }

export type DesignApp = {
  slug: string
  name: string
  /** Shown under the name and in the facts. Keep these exact. */
  status: string
  platform: string
  role: string
  /** Opens the full design. Only for apps whose file can be public. */
  figma?: string
  /** The case panel on the index, when the app has one. */
  caseHref?: string
  /** Shown instead of the Figma button when there is no public file. */
  privateNote?: string
  /** Width / height of this app's screens. */
  ratio: string
  screens: DesignScreen[]
}

export const design: DesignApp[] = [
  {
    slug: 'nook',
    name: 'Nook',
    status: 'Live — App Store, Google Play',
    platform: 'iOS and Android',
    role: 'Redesign, main developer',
    figma: 'https://www.figma.com/design/yKirT1JTohWLNxGNFXDTz7?node-id=3004-574',
    caseHref: '#work/nook',
    ratio: '600 / 1298',
    screens: [
      { src: '/design/nook-1-home.webp', title: 'Home', note: 'Featured cafés first, new ones underneath. One search bar, nothing above it.', alt: 'Nook home: a featured café card, then new cafés, with a search bar on top' },
      { src: '/design/nook-2-map.webp', title: 'Map', note: 'The list rides on the map as a sheet, so you never lose your place.', alt: 'Nook map: café pins on a map with a list of nearby cafés in a sheet' },
      { src: '/design/nook-3-cafe.webp', title: 'Café page', note: 'Been and Want to try sit under the name. Directions stays pinned at the bottom.', alt: 'Nook café page: photo, rating, open hours, Been and Want to try buttons, amenities' },
      { src: '/design/nook-4-rank.webp', title: 'Ranking', note: 'Two cafés at a time. Your answers order your list.', alt: 'Nook ranking: which did you like more, with two café cards side by side' },
      { src: '/design/nook-5-crawl.webp', title: 'Crawl', note: 'A set route of cafés to walk in one go, stops in order.', alt: 'Nook café crawl: a route of five stops in IT Park with a Start a run button' },
      { src: '/design/nook-6-complete.webp', title: 'Crawl complete', note: 'Every stop stamped, one screen to share.', alt: 'Nook crawl complete: five stamps, distance and time, and a Share button' },
    ],
  },
  {
    slug: 'loft',
    name: 'Loft',
    status: 'Personal tool — in daily use',
    platform: 'Android and desktop',
    role: 'Design and build',
    figma: 'https://www.figma.com/design/OhYLSLYpRKQGQCuqzaxvbn?node-id=2005-3',
    caseHref: '#work/loft',
    ratio: '600 / 1333',
    screens: [
      { src: '/design/loft-1-inbox.webp', title: 'Inbox, by project', note: 'Every agent in one list, grouped by project. The ones waiting on me show first.', alt: 'Loft inbox: agents grouped by project, with usage bars per account' },
      { src: '/design/loft-2-working.webp', title: 'Chat, working', note: 'An agent’s run reads like a chat: tool calls fold up, the answer stays readable.', alt: 'Loft chat: an agent fixing a rounding bug, with folded tool calls' },
      { src: '/design/loft-3-needs.webp', title: 'Needs you', note: 'When an agent asks a question, the choices come up as buttons.', alt: 'Loft chat: an agent asks whether webhooks should retry 3 or 5 times, with two choices' },
      { src: '/design/loft-4-voice.webp', title: 'Voice reply', note: 'Hold the mic and talk. Words appear as you speak.', alt: 'Loft voice reply: listening, with the spoken answer appearing in the input' },
      { src: '/design/loft-5-newtask.webp', title: 'New task', note: 'Pick the project first; the account and folder follow from it.', alt: 'Loft new task: project, account and folder chips, and a prompt box' },
      { src: '/design/loft-6-terminal.webp', title: 'Terminal', note: 'The live terminal of any agent, with the keys a phone keyboard lacks.', alt: 'Loft terminal: test output with Esc, Ctrl-C, Tab and arrow keys below' },
    ],
  },
  {
    slug: 'puwesto',
    name: 'Puwesto',
    status: 'Beta — not public',
    platform: 'Phone app (Flutter)',
    role: 'Design and build',
    privateNote: 'Beta. Design file not public.',
    ratio: '600 / 1298',
    screens: [
      { src: '/design/puwesto-1-welcome.webp', title: 'Welcome', note: 'Three promises, one button. Works offline, no account.', alt: 'Puwesto welcome: every sale counted, with Start selling and Import from Notes' },
      { src: '/design/puwesto-2-sell.webp', title: 'Sell', note: 'Tap an item or type an amount. The sale builds at the bottom, then Cash or QR.', alt: 'Puwesto sell: a grid of drinks with prices and a sale total with Cash and QR buttons' },
      { src: '/design/puwesto-3-keypad.webp', title: 'Keypad', note: 'For anything not on the list: type the amount and go.', alt: 'Puwesto keypad: type an amount, 250 pesos, with a number pad' },
      { src: '/design/puwesto-4-sales.webp', title: 'Sales', note: 'The day’s sales by the hour, cash and QR apart.', alt: 'Puwesto sales: today’s total and a list of sales grouped by hour' },
      { src: '/design/puwesto-5-summary.webp', title: 'Event summary', note: 'Close the event and see if the booth paid off, after fees and costs.', alt: 'Puwesto event summary: profit after the booth fee, sales per day and by hour' },
      { src: '/design/puwesto-6-year.webp', title: 'This year', note: 'Every bazaar of the year, month by month.', alt: 'Puwesto this year: gross sales and a bar per month' },
    ],
  },
  {
    slug: 'bahin',
    name: 'Bahin',
    status: 'Personal app — not published',
    platform: 'Android',
    role: 'Design and build',
    privateNote: 'Personal app. Design file kept private.',
    ratio: '600 / 1333',
    screens: [
      { src: '/design/bahin-3-spend.webp', title: 'Spend', note: 'Log a spend in one sheet: pick the bucket, type the amount, done. It shows what is left for today.', alt: 'Bahin spend sheet: bucket choice, amount, paid from, note and a number pad' },
      { src: '/design/bahin-5-moves.webp', title: 'Moves to make', note: 'After a pay period closes, the transfers to make in your banking apps, ready to tick.', alt: 'Bahin moves to make: one transfer to tick, and what stays where it is' },
      { src: '/design/bahin-4-close.webp', title: 'Close the period', note: 'What is left goes on by a rule you set, step one of three.', alt: 'Bahin close the period: leftover amount split between two buckets' },
      { src: '/design/bahin-6-gym.webp', title: 'Bucket', note: 'A bill with its due date and whether you are on track for it.', alt: 'Bahin gym bucket: a bill due on the 30th with an on-track note' },
      { src: '/design/bahin-1-welcome.webp', title: 'Welcome', note: 'Split every payday into shares, savings first. Everything stays on the phone.', alt: 'Bahin welcome screen with the app icon and a Set up my system button' },
    ],
  },
]

export type Role = {
  when: string
  title: string
  org: string
  note: string
  /** Optional link to the matching case panel or page. */
  href?: string
}

/** Experience, newest first. Evo Tech wording stays general (NDA). */
export const experience: Role[] = [
  {
    when: 'Aug 2026 — now',
    title: 'Software Engineer Intern',
    org: 'Evo Tech Software Solutions · Cebu, hybrid',
    note: 'Automations that replace repetitive manual work for an operations team: monitoring that catches issues and turns each into a ready-to-work ticket.',
  },
  {
    when: 'Jul — Sep 2026',
    title: 'Platform Maintainer & Tech Lead',
    org: 'PickleRank PH · part-time',
    note: 'Maintained a live rating and tournament platform alone, and led the tech team on tournament days.',
    href: '#work/picklerank',
  },
  {
    when: 'Jun 2026 — now',
    title: 'Independent Developer',
    org: 'Self-employed · Cebu',
    note: 'Websites, software and automation for small businesses, including a Shopify storefront rebuilt for conversion.',
  },
  {
    when: 'Oct 2025',
    title: 'Software Developer',
    org: 'Pocket Concerts',
    note: 'Only engineer on registration and door check-in for a concert with 600 registrants.',
    href: '#work/pocket-concerts',
  },
]
