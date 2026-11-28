type ProjectContent = {
  slug: string
  title: string
  tagline: string
  status: 'in-progress' | 'completed'
  isFeatured: boolean
  date: string
  endDate?: string
  scope: string
  summary: string
  stack: string[]
  stackNote: string
  repository?: string
  website?: string
  processSteps: { title: string; description: string }[]
  designFocus: string
}

type TimelineContent = {
  year: string
  title: string
  description: string
  type: 'work' | 'education' | 'award' | 'project' | 'activity' | 'learning' | 'certification'
  organization?: string
  isHighlighted?: boolean
}

export const site = {
  name: 'Alex Morgan',
  description:
    'Portfolio of Alex Morgan, a frontend developer building calm, focused interfaces for everyday tools.',
  footer: '© {year} Alex Morgan',
}

export const profile = {
  name: 'Alex Morgan',
  role: 'Frontend developer',
  email: 'hello@example.com',
  bio: [
    'Frontend developer who designs calm tools for busy days.',
    'I build the smallest useful version first, then refine the details.',
  ],
  socialLinks: [
    { type: 'github', label: 'GitHub', url: 'https://github.com/example' },
    { type: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/example' },
  ],
} as const

export const skills = [
  'TypeScript',
  'React',
  'Next.js',
  'React Native',
  'Node.js',
  'PostgreSQL',
  'Supabase',
  'Prisma',
  'Figma',
  'Vitest',
  'Playwright',
  'Mapbox',
  'Service Workers',
  'WebSocket',
]

export const projects: ProjectContent[] = [
  {
    slug: 'parcel-point',
    title: 'Parcel Point',
    tagline: 'Smart lockers for apartment deliveries.',
    status: 'completed',
    isFeatured: true,
    date: '2026-01-01',
    endDate: '2026-04-01',
    scope: 'Locker booking, pickup codes & courier view',
    summary:
      'A delivery flow for shared apartment lockers. Couriers reserve a free locker that fits the parcel, residents receive a one-time pickup code, and building managers can see which lockers are in use without walking down to the lobby.',
    stack: ['TypeScript', 'React', 'Next.js', 'PostgreSQL', 'Prisma', 'Playwright'],
    stackNote: 'Resident web app, courier view & locker API',
    repository: 'https://github.com/example/parcel-point',
    processSteps: [
      { title: '01 · Reserve', description: 'Find a free locker that fits the parcel size.' },
      { title: '02 · Deliver', description: 'Drop off the parcel and confirm the door is closed.' },
      { title: '03 · Pick up', description: 'Open the locker with a one-time pickup code.' },
    ],
    designFocus:
      'Make the pickup code impossible to miss and easy to share with a neighbour. Show clearly when a parcel is waiting, when it was collected, and what to do if a locker will not open.',
  },
  {
    slug: 'plant-pal',
    title: 'Plant Pal',
    tagline: 'Watering reminders that adapt to the season.',
    status: 'in-progress',
    isFeatured: true,
    date: '2026-03-01',
    scope: 'Plant profiles, seasonal reminders & care log',
    summary:
      'Keep track of houseplants without a spreadsheet. Each plant has a simple profile with light and pot size, and reminders shift with the season instead of repeating on a fixed schedule. A short care log shows what worked last time.',
    stack: ['TypeScript', 'React Native', 'Supabase'],
    stackNote: 'Mobile app with local notifications',
    repository: 'https://github.com/example/plant-pal',
    processSteps: [
      { title: '01 · Add', description: 'Add a plant and choose how much light it gets.' },
      { title: '02 · Remind', description: 'Get a reminder when it is likely to need water.' },
      { title: '03 · Adjust', description: 'Snooze or log watering to tune the next reminder.' },
    ],
    designFocus:
      'Keep reminders gentle and easy to dismiss. Explain why a reminder moved, and never shame a missed day. A plant that is doing fine should feel quiet.',
  },
  {
    slug: 'trail-notes',
    title: 'Trail Notes',
    tagline: 'A field journal for weekend hikers.',
    status: 'in-progress',
    isFeatured: true,
    date: '2025-09-01',
    scope: 'Offline notes, photo pins & route summaries',
    summary:
      'Write short notes and save photos along a trail, even without signal. Everything is stored on the device first and synced later. After the hike, the notes turn into a simple route summary you can revisit or share with friends.',
    stack: ['TypeScript', 'React', 'Service Workers', 'Mapbox'],
    stackNote: 'Installable web app that works offline',
    repository: 'https://github.com/example/trail-notes',
    processSteps: [
      { title: '01 · Start', description: 'Start a hike and keep writing while offline.' },
      { title: '02 · Capture', description: 'Pin notes and photos to points on the route.' },
      { title: '03 · Review', description: 'Read the route summary once you are home.' },
    ],
    designFocus:
      'Large touch targets for cold hands, readable text in bright sunlight, and a clear sign of what has been saved on the device and what is still waiting to sync.',
  },
  {
    slug: 'quiet-hours',
    title: 'Quiet Hours',
    tagline: 'Focus sessions shared with your study group.',
    status: 'in-progress',
    isFeatured: false,
    date: '2026-05-01',
    scope: 'Shared timers, presence & session history',
    summary:
      'A shared focus timer for small study groups. Everyone joins the same session from a short link, sees who is still focusing, and gets a short recap at the end with the time each person spent and what they planned to finish.',
    stack: ['TypeScript', 'Next.js', 'WebSocket', 'PostgreSQL', 'Vitest'],
    stackNote: 'Realtime sessions over WebSocket',
    repository: 'https://github.com/example/quiet-hours',
    processSteps: [
      { title: '01 · Join', description: 'Join a group session with a short link.' },
      { title: '02 · Focus', description: 'Work together on one shared, quiet timer.' },
      { title: '03 · Recap', description: 'See the time each person spent focusing.' },
    ],
    designFocus:
      'Stay out of the way during a session. Keep presence subtle, avoid noisy notifications, and make leaving early feel normal rather than like failing the group.',
  },
  {
    slug: 'recipe-box',
    title: 'Recipe Box',
    tagline: 'Save and scale family recipes.',
    status: 'in-progress',
    isFeatured: false,
    date: '2025-11-01',
    scope: 'Recipe import, serving sizes & cooking view',
    summary:
      'Collect family recipes in one place. Paste a recipe from anywhere or type it in, and it is cleaned into ingredients and steps. Scale any recipe for a different number of servings without doing the math by hand.',
    stack: ['TypeScript', 'Next.js', 'Supabase', 'Vitest'],
    stackNote: 'Web app with a parser for pasted recipes',
    repository: 'https://github.com/example/recipe-box',
    processSteps: [
      { title: '01 · Save', description: 'Paste or type a recipe into a clean format.' },
      { title: '02 · Scale', description: 'Change servings and update every ingredient.' },
      { title: '03 · Cook', description: 'Follow the steps in a large, readable view.' },
    ],
    designFocus:
      'Keep the cooking view readable from across the counter. Show converted amounts clearly, keep the original recipe one tap away, and never lock the screen mid-step.',
  },
  {
    slug: 'ledger-lite',
    title: 'Ledger Lite',
    tagline: 'Shared expenses for flatmates, settled in one tap.',
    status: 'completed',
    isFeatured: false,
    date: '2025-04-01',
    endDate: '2025-08-01',
    scope: 'Expense splitting & monthly settle-up',
    summary:
      'Track shared bills in a flat without awkward reminders. Add an expense, choose who it is split between, and at the end of the month Ledger Lite shows the fewest payments needed to settle everything.',
    stack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'],
    stackNote: 'Web app & REST API',
    repository: 'https://github.com/example/ledger-lite',
    processSteps: [
      { title: '01 · Add', description: 'Add a bill and pick who shares it.' },
      { title: '02 · Track', description: 'See running balances for everyone in the flat.' },
      { title: '03 · Settle', description: 'Settle up with the fewest possible payments.' },
    ],
    designFocus:
      'Money screens should feel neutral, not tense. Use plain wording for who owes what, show the reason behind every number, and make mistakes easy to fix.',
  },
  {
    slug: 'transit-board',
    title: 'Transit Board',
    tagline: 'Live departures for a hallway screen.',
    status: 'completed',
    isFeatured: false,
    date: '2024-10-01',
    endDate: '2025-01-01',
    scope: 'Departure board & service alerts',
    summary:
      'A wall display for an office hallway that shows the next buses and trains from nearby stops. It updates every thirty seconds, highlights delays, and stays readable from several metres away.',
    stack: ['TypeScript', 'React', 'Node.js'],
    stackNote: 'Kiosk web app with a small data proxy',
    repository: 'https://github.com/example/transit-board',
    processSteps: [
      { title: '01 · Choose', description: 'Choose the nearby stops to show on the board.' },
      { title: '02 · Display', description: 'Show the next departures in large type.' },
      { title: '03 · Alert', description: 'Highlight delays and service changes.' },
    ],
    designFocus:
      'Readable at a glance from across a hallway. High contrast, few words, and a clear difference between a delayed train and one that is simply far away.',
  },
  {
    slug: 'pocket-tutor',
    title: 'Pocket Tutor',
    tagline: 'Five-minute vocabulary practice between classes.',
    status: 'in-progress',
    isFeatured: false,
    date: '2026-02-01',
    scope: 'Spaced repetition & progress overview',
    summary:
      'Short vocabulary sessions that fit between classes. Cards come back at growing intervals, sessions end after five minutes, and a weekly overview shows which words are sticking.',
    stack: ['TypeScript', 'React Native', 'Supabase', 'Figma'],
    stackNote: 'Mobile app, designs prototyped in Figma',
    processSteps: [
      { title: '01 · Pick', description: 'Pick a word list or create your own.' },
      { title: '02 · Practice', description: 'Answer a short set of cards in five minutes.' },
      { title: '03 · Repeat', description: 'Review words again just before you forget them.' },
    ],
    designFocus:
      'Sessions should end on a win. Keep the pace steady, show progress without streak pressure, and make it easy to stop at any point.',
  },
  {
    slug: 'studio-booking',
    title: 'Studio Booking',
    tagline: 'Room reservations for a community music studio.',
    status: 'completed',
    isFeatured: false,
    date: '2024-03-01',
    endDate: '2024-07-01',
    scope: 'Room calendar, booking rules & reminders',
    summary:
      'A booking page for a small community music studio. Members see free rooms on a weekly calendar, book within the studio’s rules, and get a reminder before their session.',
    stack: ['TypeScript', 'Next.js', 'Prisma', 'PostgreSQL', 'Playwright'],
    stackNote: 'Web app with role-based admin',
    repository: 'https://github.com/example/studio-booking',
    processSteps: [
      { title: '01 · Browse', description: 'See which rooms are free this week.' },
      { title: '02 · Book', description: 'Reserve a slot within the studio’s rules.' },
      { title: '03 · Play', description: 'Get a reminder and the door code before the session.' },
    ],
    designFocus:
      'Explain booking rules before someone hits them. Show why a slot is unavailable, and keep cancelling as easy as booking.',
  },
]

export const timeline: TimelineContent[] = [
  {
    year: '2026',
    title: 'Quiet Hours',
    description: 'Founder & Frontend Developer',
    type: 'work',
    isHighlighted: true,
  },
  {
    year: '2026',
    title: 'Northwind Studio',
    description: 'Frontend developer',
    type: 'work',
    isHighlighted: true,
  },
  {
    year: '2026',
    title: 'Design systems workshop (Example)',
    description: 'Ran a half-day workshop on tokens, component states, and documentation.',
    type: 'activity',
  },
  {
    year: '2025',
    title: 'Northwind Studio',
    description: 'Frontend intern · client dashboards and internal tools',
    type: 'work',
  },
  {
    year: '2025',
    title: 'Design system starter (Example)',
    description: 'Built tokens, form components, and documented loading, empty, and error states.',
    type: 'project',
  },
  {
    year: '2025',
    title: 'Open-source translations (Example)',
    description: 'Translated getting-started guides and kept examples in sync with releases.',
    type: 'activity',
  },
  {
    year: '2025',
    title: 'City hackathon · 2nd place (Example)',
    description: 'Built a transit delay tracker in 24 hours with a team of three.',
    type: 'award',
  },
  {
    year: '2024',
    title: 'Accessibility course (Example)',
    description: 'Practiced keyboard navigation, focus management, and accessible form errors.',
    type: 'learning',
  },
  {
    year: '2024',
    title: 'Local meetup talks (Example)',
    description: 'Gave short talks on layout techniques and reviewing component APIs.',
    type: 'activity',
  },
  {
    year: '2024',
    title: 'Cloud practitioner certificate (Example)',
    description: 'Covered core cloud services, pricing models, and shared responsibility.',
    type: 'certification',
  },
  {
    year: '2023',
    title: 'Weather dashboard (Example)',
    description: 'Combined forecast data, saved locations, and a responsive card layout.',
    type: 'project',
  },
  {
    year: '2023',
    title: 'TypeScript fundamentals (Example)',
    description: 'Learned types, generics, and narrowing through small daily exercises.',
    type: 'learning',
  },
  {
    year: '2023',
    title: 'Campus web team (Example)',
    description: 'Maintained the student union site and rebuilt the events calendar.',
    type: 'activity',
  },
  {
    year: '2022',
    title: 'Computer Science',
    description: 'Example University',
    type: 'education',
    isHighlighted: true,
  },
  {
    year: '2021',
    title: 'Habit tracker prototype (Example)',
    description: 'Prototyped streaks, reminders, and a weekly overview with simple charts.',
    type: 'project',
  },
  {
    year: '2021',
    title: 'Team web project (Example)',
    description: 'Worked in a small team with branches, code reviews, and shared tasks.',
    type: 'learning',
  },
  {
    year: '2020',
    title: 'First portfolio page (Example)',
    description: 'Built a single-page introduction with HTML and CSS, then made it responsive.',
    type: 'project',
  },
  {
    year: '2020',
    title: 'Intro to programming (Example)',
    description: 'Wrote small games and tools to learn loops, functions, and debugging.',
    type: 'learning',
  },
]

export const now = [
  'Building Quiet Hours, a shared focus timer for small study groups, and refining reusable form patterns with TypeScript, React, and Next.js.',
]
