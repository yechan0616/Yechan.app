type ProjectContent = {
  slug: string
  title: string
  tagline: string
  status: 'in-progress' | 'completed'
  isFeatured: boolean
  year: string
  scope?: string
  summary: string
  stack: string[]
  repository?: string
  website?: string
  stackNote?: string
  processSteps?: { title: string; description: string }[]
  designFocus?: string
}

type TimelineContent = {
  year: string
  title: string
  description: string
  type:
    | 'work'
    | 'education'
    | 'award'
    | 'hackathon'
    | 'competition'
    | 'certification'
    | 'project'
    | 'milestone'
  isHighlighted?: boolean
}

export const site = {
  name: 'Yechan Moon',
  description:
    'Portfolio of Yechan Moon, a frontend developer keeping only what matters and building better experiences.',
}

export const profile = {
  name: 'Yechan Moon',
  tagline: 'Keeping only what matters, building better experiences.',
  email: 'business@yechan.app',
  bio: [
    'Frontend developer who keeps only what matters.',
    'I build clear interfaces for finance, AI, and hardware projects.',
  ],
  socialLinks: [
    { type: 'github', label: 'GitHub', url: 'https://github.com/yechan0616' },
    { type: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/ych.x2' },
  ],
} as const

export const projects: ProjectContent[] = [
  {
    slug: 'audionce',
    title: 'Audionce.io',
    tagline: 'Broadcast, Refined. A setup copilot for streamers.',
    status: 'in-progress',
    isFeatured: false,
    year: '2026',
    scope: 'Frontend & backend',
    summary:
      'Find the right settings for your gear and streaming platform. Build your setup checklist, measure your upload speed, and get your OBS profile in the audionce app. Now in beta.',
    stack: [],
    website: 'https://www.audionce.io',
    processSteps: [
      { title: '01 · Pick', description: 'Pick your gear, your platform, and your PC.' },
      {
        title: '02 · Set up',
        description: 'Follow a step-by-step checklist with the exact values to enter.',
      },
      { title: '03 · Import', description: 'Import the OBS profile the copilot prepares.' },
    ],
    designFocus:
      'Keep every step concrete: exact values instead of vague advice, and a clear label on anything that has not been reviewed yet.',
  },
  {
    slug: 'nextai',
    title: 'NextAI',
    tagline: 'Catch equipment anomalies early with AI.',
    status: 'completed',
    isFeatured: true,
    year: '2026',
    scope: 'Team Next · 2026 AI Youth Challenge',
    summary:
      'An AI-powered predictive maintenance platform, built with team Next for the 2026 AI Youth Challenge.',
    stack: [
      'Next.js',
      'TypeScript',
      'Emotion',
      'React Native',
      'Spring Boot',
      'Kotlin',
      'PostgreSQL',
      'Python',
    ],
    stackNote: 'Web dashboard, mobile app, Spring Boot API & Python models',
    processSteps: [
      { title: '01 · Collect', description: 'Gather sensor data from equipment on site.' },
      { title: '02 · Detect', description: 'Spot anomalies with AI before they become failures.' },
      { title: '03 · Act', description: 'Alert the team so maintenance happens early.' },
    ],
    designFocus:
      'Show what needs attention first, and explain every alert in plain language so the next action is obvious.',
  },
  {
    slug: 'toast-acs',
    title: 'Toast ACS',
    tagline: 'An access control system that makes tickets impossible to hand over.',
    status: 'completed',
    isFeatured: true,
    year: '2026',
    scope: '6th Jeonnam Student SW Convergence Hackathon',
    summary:
      'An access control system where tickets cannot be handed over. Instead of showing a QR code on screen, the visitor’s phone asks the server for entry directly, and each ticket stays locked to the device it was first registered on.',
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Emotion',
      'Framer Motion',
      'Spring Boot',
      'Java',
      'PostgreSQL',
      'ESP32',
      'Docker',
    ],
    stackNote: 'Visitor & admin apps, Spring Boot API, ESP32 gate hardware',
    repository: 'https://github.com/yechan0616/Toast-ACS',
    processSteps: [
      {
        title: '01 · Register',
        description: 'Request a ticket and register the phone with an auth code.',
      },
      {
        title: '02 · Enter',
        description: 'The phone asks the server for entry at each gate checkpoint.',
      },
      {
        title: '03 · Manage',
        description: 'Admins watch live occupancy, approve requests, and open gates.',
      },
    ],
    designFocus:
      'Make every state obvious at the gate: ready to enter, waiting for approval, or denied, with the reason shown right away.',
  },
  {
    slug: 'yechan-app',
    title: 'Yechan.app',
    tagline: 'Simple is Best',
    status: 'completed',
    isFeatured: false,
    year: '2026',
    scope: 'Personal portfolio',
    summary:
      'My personal portfolio. Every page, project, and history entry is managed from a CMS, so updates go live without a rebuild.',
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Emotion',
      'Framer Motion',
      'Payload CMS',
      'PostgreSQL',
      'Turborepo',
      'Docker',
    ],
    stackNote: 'Turborepo monorepo · public site and Payload CMS studio',
    repository: 'https://github.com/yechan0616/Yechan.app',
    website: 'https://www.yechan.app',
    processSteps: [
      { title: '01 · Write', description: 'Edit pages, projects, and history in the studio.' },
      { title: '02 · Save', description: 'Saving clears only the cached pages that changed.' },
      { title: '03 · Publish', description: 'The next visit shows the update, with no rebuild.' },
    ],
    designFocus:
      'Keep only what matters: one quiet column, plain type, and motion that never gets in the way.',
  },
  {
    slug: 'oneday',
    title: 'Oneday',
    tagline: 'A simpler way to manage your finances.',
    status: 'in-progress',
    isFeatured: true,
    year: '2025',
    scope: 'Personal project',
    summary: 'A personal project: designing and building a simpler personal finance app on my own.',
    stack: ['Expo', 'React Native', 'TypeScript', 'Emotion'],
    stackNote: 'Mobile app built with Expo',
    processSteps: [
      { title: '01 · Record', description: 'Log an expense in a few taps.' },
      { title: '02 · Review', description: 'See the day’s spending at a glance.' },
      { title: '03 · Reflect', description: 'Check monthly totals by category.' },
    ],
    designFocus:
      'Fast entry comes first. Numbers stay large and readable, and fixing a mistake is always one tap away.',
  },
  {
    slug: 'toast-meal',
    title: 'Toast Meal',
    tagline: 'School menus, visualized with AI.',
    status: 'completed',
    isFeatured: false,
    year: '2025',
    scope: 'Team project · SNU SCSC Hackathon',
    summary:
      'A team project built at the SNU SCSC hackathon. It shows school menus with AI-generated meal images, so students can see what is for lunch at a glance.',
    stack: [],
    processSteps: [
      { title: '01 · Choose', description: 'Pick a school and a date.' },
      { title: '02 · Browse', description: 'See the menu with an AI-generated meal image.' },
      { title: '03 · Check', description: 'Read the written menu for the exact dishes.' },
    ],
    designFocus:
      'Keep the school and date visible, and make it clear which images are AI previews rather than real photos.',
  },
  {
    slug: 'e-drive',
    title: 'E-Drive',
    tagline: 'Road monitoring with the CCTV that is already there.',
    status: 'completed',
    isFeatured: false,
    year: '2025',
    scope: 'Jeonnam SW·AI Coding Robot Competition',
    summary:
      'Turns existing security CCTV into a road-management ecosystem that detects road conditions without new hardware, built for the Jeonnam SW·AI Coding Robot Competition.',
    stack: [],
    processSteps: [
      { title: '01 · Connect', description: 'Use the security CCTV that is already installed.' },
      { title: '02 · Detect', description: 'Read road conditions from the video feed.' },
      { title: '03 · Report', description: 'Share what was found with the people who fix roads.' },
    ],
    designFocus:
      'No new hardware: the value comes from cameras that are already on the street, so it can spread quickly.',
  },
  {
    slug: 'animal-emotion-translator',
    title: 'Animal Emotion Translator',
    tagline: 'Reads animal feelings from their sounds.',
    status: 'completed',
    isFeatured: false,
    year: '2025',
    scope: '5th Jeonnam Student SW Convergence Hackathon',
    summary:
      'An emotion translator that reads animal feelings from their sounds, built at the 5th Jeonnam Student SW Convergence Hackathon.',
    stack: [],
    processSteps: [
      { title: '01 · Listen', description: 'Record the sound an animal makes.' },
      { title: '02 · Analyze', description: 'Classify the sound to estimate the feeling.' },
      { title: '03 · Translate', description: 'Show the result as a short, friendly message.' },
    ],
    designFocus:
      'Turn a technical guess into something anyone can understand at a glance, without overstating how sure it is.',
  },
  {
    slug: 'naju-travel',
    title: 'Naju Travel',
    tagline: 'A travel app for Naju with an event calendar and QR stamps.',
    status: 'completed',
    isFeatured: false,
    year: '2024',
    scope: 'Team project',
    summary:
      'A travel app for Naju with an event calendar and a QR stamp challenge for historic sites.',
    stack: ['Next.js', 'TypeScript', 'Prisma'],
    repository: 'https://github.com/The-Toast-Dev/naju_client',
    processSteps: [
      { title: '01 · Explore', description: 'Browse Naju’s sights and upcoming events.' },
      { title: '02 · Plan', description: 'Check the event calendar for your travel dates.' },
      { title: '03 · Collect', description: 'Scan QR codes at historic sites to collect stamps.' },
    ],
    designFocus:
      'Make exploring feel like a game, while keeping dates, places, and directions easy to find on the go.',
  },
]

export const skills = [...new Set(projects.flatMap((project) => project.stack))]

export const timeline: TimelineContent[] = [
  {
    year: '2026',
    title: 'Audionce.io',
    description: 'Frontend & Backend Developer',
    type: 'work',
    isHighlighted: true,
  },
  {
    year: '2026',
    title: 'LINECT Tech',
    description: 'Frontend developer',
    type: 'work',
  },
  {
    year: '2026',
    title: '2026 AI Youth Challenge',
    description: 'Built NextAI, an AI-powered predictive maintenance platform, with team Next.',
    type: 'competition',
  },
  {
    year: '2026',
    title: '6th Jeonnam Student SW Convergence Hackathon',
    description: 'Built Toast ACS, a non-transferable access control system.',
    type: 'hackathon',
  },
  {
    year: '2026',
    title: 'Yechan.app',
    description: 'Built my personal portfolio.',
    type: 'project',
  },
  {
    year: '2026',
    title: 'Craftsman Electricity',
    description: 'Earned the national technical certification.',
    type: 'certification',
  },
  {
    year: '2025',
    title: 'Oneday',
    description: 'Designing and building a simpler personal finance app on my own.',
    type: 'project',
  },
  {
    year: '2025',
    title: 'SNU SCSC Hackathon',
    description: 'Built Toast Meal as a team project.',
    type: 'hackathon',
  },
  {
    year: '2025',
    title: '5th Jeonnam Student SW Convergence Hackathon',
    description: 'Built an emotion translator that reads animal feelings from their sounds.',
    type: 'hackathon',
  },
  {
    year: '2025',
    title: 'Jeonnam SW·AI Coding Robot Competition',
    description:
      'Built E-Drive, turning existing security CCTV into a road-management ecosystem that detects road conditions without new hardware.',
    type: 'competition',
  },
  {
    year: '2025',
    title: 'Ultralight Vehicle Pilot',
    description: 'Earned the license for unmanned multicopters, Class 1.',
    type: 'certification',
  },
  {
    year: '2025',
    title: 'Craftsman Forklift Truck Operator',
    description: 'Earned the national technical certification.',
    type: 'certification',
  },
  {
    year: '2024',
    title: 'Naju Travel',
    description:
      'A team project: a travel app for Naju with an event calendar and a QR stamp challenge for historic sites.',
    type: 'project',
  },
  {
    year: '2022',
    title: 'Information Security Gifted Education',
    description:
      'Completed the Middle School Basic B course at Mokpo National University and received an excellence award.',
    type: 'education',
  },
  {
    year: '2022',
    title: 'Mokpo National University Information Security Hackathon',
    description: 'Placed 3rd with my team, competing against university and external students.',
    type: 'award',
  },
  {
    year: '2020',
    title: 'Minister of Science and ICT Award',
    description: 'Science Day award',
    type: 'award',
    isHighlighted: true,
  },
  {
    year: '2017',
    title: 'Started coding',
    description: 'Wrote my first lines of code in the third grade.',
    type: 'milestone',
    isHighlighted: true,
  },
]

export const now = [
  'Building Audionce.io, a setup copilot for streamers, and Oneday, a simpler way to manage my finances.',
]
