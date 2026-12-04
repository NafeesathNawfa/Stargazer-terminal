import deployingAiCertificate from '../assets/Workshops/deploying-ai.jpeg'
import vmedithonCertificate from '../assets/Projects/VIT/VIT-certificate.jpeg'

// Portfolio content for the floating island world map ("realms").
//
// Three floating islands are active realms (About Me, Projects, Connect). A
// fourth high peak is decorative scenery only; realm order here is travel order.

// Images are globbed from each asset folder below, so dropping a new file in
// (or removing one) publishes automatically, in natural filename order.
const naturalCompare = (a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' })

const isCertificateFile = (fileName, certificateLabels) =>
  Boolean(certificateLabels[fileName]) || /certificate|cert/i.test(fileName)

const isVideoFile = (fileName) => /\.(mp4|webm|ogg)$/i.test(fileName)

const loadProjectMedia = (modules, certificateLabels = {}) => {
  const entries = Object.entries(modules)
    .map(([path, src]) => {
      const fileName = path.split('/').pop() ?? path
      const isCertificate = isCertificateFile(fileName, certificateLabels)
      const isVideo = isVideoFile(fileName)
      const label = certificateLabels[fileName] ?? (isCertificate ? 'Certificate' : null)
      return { fileName, src, isCertificate, isVideo, label }
    })
    .sort((a, b) => {
      if (a.isCertificate !== b.isCertificate) {
        return a.isCertificate ? 1 : -1
      }
      if (a.isVideo !== b.isVideo) {
        return a.isVideo ? 1 : -1
      }
      return naturalCompare(a.fileName, b.fileName)
    })

  return {
    images: entries.map((entry) => entry.src),
    imageLabels: entries.map((entry) => entry.label),
  }
}

// Every certificate image in src/assets/Workshops becomes a gallery card. The
// event title is derived from the exact filename so new files publish by just
// dropping them into that folder.
const WORKSHOP_CERTIFICATE_MODULES = import.meta.glob(
  '../assets/Workshops/*.{png,jpg,jpeg,webp}',
  { eager: true, import: 'default' },
)

const formatWorkshopEventTitle = (fileName) =>
  fileName
    .replace(/\.[^.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .trim()
    .split(/\s+/)
    .map((word) =>
      /^[a-z]{1,3}$/i.test(word)
        ? word.toUpperCase()
        : word.charAt(0).toUpperCase() + word.slice(1),
    )
    .join(' ')

export const WORKSHOP_CERTIFICATES = Object.entries(WORKSHOP_CERTIFICATE_MODULES)
  .sort(([a], [b]) => naturalCompare(a, b))
  .map(([path, image]) => {
    const fileName = path.split('/').pop()
    return {
      id: fileName.replace(/\.[^.]+$/, ''),
      eventTitle: formatWorkshopEventTitle(fileName),
      image,
      fileName,
    }
  })

const TITANIUM_MEDIA = loadProjectMedia(
  import.meta.glob("../assets/Projects/Titanium'27/*.{png,jpg,jpeg,webp}", {
    eager: true,
    import: 'default',
  }),
)

const SPIRITED_ACRES_MEDIA = loadProjectMedia(
  import.meta.glob('../assets/Projects/Spirited-Acres/*.{png,jpg,jpeg,webp,mp4}', {
    eager: true,
    import: 'default',
  }),
)

const CARE_CONNECT_MEDIA = loadProjectMedia(
  import.meta.glob('../assets/Projects/CareConnect/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' }),
)

const DRIFT_CHECK_MEDIA = loadProjectMedia(
  import.meta.glob('../assets/Projects/VIT/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' }),
  { 'VIT-certificate.jpeg': 'Hackathon Certificate' },
)

const E_WASTE_MEDIA = loadProjectMedia(
  import.meta.glob('../assets/Projects/Second-life/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' }),
  { 'e-waste.jpeg': 'Hackathon Certificate' },
)

// Both the UI user flow and training certificate belong to the "Whisk & Wonder" dossier card.
const BAKERY_MEDIA = loadProjectMedia(
  import.meta.glob('../assets/Projects/UI/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' }),
  { 'Tek-Z.jpeg': 'Training Certificate' },
)

export const PROJECTS = [
  {
    id: 'titanium-27',
    chronicleCode: 'ARC-01',
    title: "Titanium'27 Website",
    subtitle: 'National-Level College Tech Fest • Frontend Team',
    ribbon: 'Web & Design · Frontend Team',
    category: 'REACT • NODE.JS • TAILWIND',
    shortSummary:
      "Official website for our college's biggest national-level tech fest—built the Workshops page and shaped the futuristic spaceship visual direction.",
    summary:
      "Titanium'27 is the biggest national-level tech fest at my college. Working on the frontend team for its official website, I contributed to the overall design direction and built the Workshops page, allowing visitors to browse the workshops offered at the fest.",
    myRole:
      'Frontend Developer (Frontend Team) — Built the Workshops page and proposed game-inspired UI concepts (Genshin Impact four-door temple & Honkai: Star Rail star-constellation rocket) leading to the final futuristic spaceship theme.',
    highlight:
      'Proposed two game-inspired directions (Genshin Impact temple of four doors & Honkai: Star Rail rocket-ship constellation) before the team converged on a futuristic spaceship theme; live in production at titaniumfest.com.',
    ribbonLabel: 'Role & Design Direction',
    specs: [
      {
        label: 'My Role & Build',
        value: 'Frontend Developer — Built the Workshops Page & Contributed to Design Direction',
      },
      {
        label: 'Design Exploration',
        value: 'Proposed Genshin-Style 4-Door Temple & Honkai Star-Constellation Concepts → Futuristic Spaceship Theme',
      },
      {
        label: 'Scale & Context',
        value: 'Biggest National-Level College Tech Fest • Official Production Website',
      },
    ],
    techStack: ['React', 'Node.js', 'Tailwind CSS', 'CSS'],
    images: TITANIUM_MEDIA.images,
    imageLabels: TITANIUM_MEDIA.imageLabels,
    repoUrl: null,
    liveUrl: 'https://titaniumfest.com/',
    showSeal: true,
  },
  {
    id: 'spirited-acres',
    chronicleCode: 'ARC-02',
    title: 'Spirited-Acres',
    subtitle: '2D farming game, Godot 4',
    ribbon: 'Game Development · In progress',
    category: 'GODOT 4 • GDSCRIPT',
    shortSummary:
      'A 2D farming game built in Godot 4 covering the core loop of planting, growing, and harvesting crops.',
    summary: 'A 2D farming game built in Godot 4. It covers the core loop of planting, growing, and harvesting crops.',
    myRole: 'Solo Game Developer — Gameplay Loop, Tilemap Farming & Systems',
    highlight: 'Covers the core gameplay loop of planting, growing, and harvesting crops in Godot 4.',
    ribbonLabel: 'Role & Core Gameplay',
    specs: [
      { label: 'Engine & Language', value: 'Godot 4 & GDScript' },
      { label: 'Core Gameplay Loop', value: 'Planting, Growing & Harvesting Crops' },
      { label: 'Project Status', value: 'In Progress • 2D Farming Game' },
    ],
    techStack: ['Godot 4', 'GDScript'],
    images: SPIRITED_ACRES_MEDIA.images,
    imageLabels: SPIRITED_ACRES_MEDIA.imageLabels,
    repoUrl: 'https://github.com/NafeesathNawfa/Spirited-Acres',
    liveUrl: null,
    showSeal: true,
  },
  {
    id: 'careconnect',
    chronicleCode: 'ARC-03',
    title: 'CareConnect',
    subtitle: 'Java and DBMS course project',
    ribbon: 'Web and Software · Team project',
    category: 'JAVA • SWING • MYSQL 8',
    shortSummary:
      'Java Swing desktop app for managing free community clinic appointments, waitlists, doctor schedules, and outcomes.',
    summary:
      'A Java Swing desktop app for managing appointments at a free community clinic. Patients can register, book, cancel, and join a waitlist when a slot is full. Staff manage doctors, clinic days, and time slots, and record appointment outcomes.',
    myRole:
      'Built the SQL backend, including the database tables, the booking stored procedure, and the triggers that enforce the rules.',
    highlight:
      'Double-booking is prevented by three database safeguards: a row lock, a status check, and a unique constraint.',
    ribbonLabel: 'Role & Key Safeguard',
    specs: [
      {
        label: 'My Role',
        value: 'SQL Backend: Tables, Booking Stored Procedure & Rule Triggers',
      },
      {
        label: 'Key Safeguard',
        value: 'Triple Double-Booking Lock (Row Lock, Status Check & Unique Constraint)',
      },
      {
        label: 'Project Scope',
        value: 'Java & DBMS Course Project',
      },
    ],
    techStack: ['Java', 'Swing', 'JDBC', 'MySQL 8'],
    images: CARE_CONNECT_MEDIA.images,
    imageLabels: CARE_CONNECT_MEDIA.imageLabels,
    repoUrl: 'https://github.com/NafeesathNawfa/CareConnect',
    liveUrl: null,
    showSeal: true,
  },
  {
    id: 'driftcheck',
    chronicleCode: 'ARC-04',
    title: 'DriftCheck',
    subtitle: 'VIT 24-Hour Hackathon Build',
    ribbon: '24-Hour Hackathon · Web & Health Tech',
    category: 'REACT • RECHARTS',
    shortSummary:
      '24-hour hackathon React web app comparing biomarker readings against normal ranges to flag sudden changes or gradual drift.',
    summary:
      "A 24-hour hackathon prototype built in React that compares a person's biomarker readings against population-normal ranges and flags sudden changes or gradual drift. It frames the result as a reason to talk to a doctor, not a diagnosis.",
    myRole:
      'Built the input and result screens, the per-biomarker settings, and the trend chart with the normal-range band.',
    highlight:
      'Built in 24 hours to track longitudinal biomarker drift with normal-range bands and encourage informed doctor conversations.',
    ribbonLabel: 'Role & Clinical Design',
    specs: [
      {
        label: 'My Role',
        value: 'Input & Result Screens, Biomarker Settings & Trend Band Chart',
      },
      {
        label: 'Core Signal',
        value: 'Flags Sudden Spikes & Gradual Drift vs. Population Ranges',
      },
      {
        label: 'Hackathon Format',
        value: 'Built in 24 Hours at VIT Hackathon',
      },
    ],
    techStack: ['React', 'Recharts'],
    images: DRIFT_CHECK_MEDIA.images,
    imageLabels: DRIFT_CHECK_MEDIA.imageLabels,
    repoUrl: 'https://github.com/NafeesathNawfa/DriftCheck-VIT',
    liveUrl: null,
    showSeal: true,
  },
  {
    id: 'ewaste-reuse',
    chronicleCode: 'ARC-05',
    title: 'E-Waste Reuse Platform',
    subtitle: 'Hackathon Project • Top 15 out of ~2,000 participants',
    ribbon: 'Hackathon · Top 15 out of ~2,000 participants',
    featuredHighlight: 'Top 15 out of ~2,000 participants',
    category: 'REACT • NODE.JS',
    shortSummary:
      'Matches spare electronic components to reuse projects with feasibility scores and estimated waste reduction.',
    summary:
      'A web app that helps reduce e-waste by letting people list spare electronic components, matching them to reuse projects, and showing a feasibility score and estimated waste reduction.',
    myRole: 'Built the React and Node.js front end.',
    highlight: 'Top 15 out of ~2,000 participants.',
    ribbonLabel: 'Role & Hackathon Result',
    specs: [
      {
        label: 'Hackathon Result',
        value: 'Top 15 out of ~2,000 participants',
      },
      {
        label: 'My Role',
        value: 'React & Node.js Front End',
      },
      {
        label: 'Core Feature',
        value: 'Component-to-Project Matching, Feasibility Score & Waste Metrics',
      },
    ],
    techStack: ['React', 'Node.js'],
    images: E_WASTE_MEDIA.images,
    imageLabels: E_WASTE_MEDIA.imageLabels,
    repoUrl: 'https://github.com/NafeesathNawfa/cookies-and-code',
    liveUrl: null,
    showSeal: true,
  },
  {
    id: 'whisk-and-wonder',
    chronicleCode: 'ARC-06',
    title: 'Whisk & Wonder',
    subtitle: 'Online booking app for working professionals and young adults',
    ribbon: 'UI/UX Design · Course project (solo)',
    category: 'FIGMA • UI/UX DESIGN',
    shortSummary:
      'UI/UX design for an online booking app crafted for working professionals and young adults who want a simple, quick booking flow.',
    summary:
      'A UI/UX design for an online booking app for working professionals and young adults who prefer to book online. The goal was to keep the booking process simple and quick for people with busy schedules.',
    myRole: 'Solo designer, responsible for research, user flow, layout, and visual design.',
    highlight:
      'Simplified each screen to essentials, mapped the end-to-end booking flow, and tested CTA placement and color hierarchy (Dribbble & Pinterest used for reference only).',
    ribbonLabel: 'Role & Design Process',
    specs: [
      {
        label: 'My Role',
        value: 'Solo Designer: Research, User Flow, Layout & Visual Design',
      },
      {
        label: 'Process & Flow',
        value: 'User Research, Screen Simplification & End-to-End Booking Flow',
      },
      {
        label: 'CTA & Visuals',
        value: 'CTA Placement & Focused Color Scheme (Dribbble & Pinterest Reference)',
      },
    ],
    techStack: ['Figma', 'UI/UX Design', 'User Flow'],
    images: BAKERY_MEDIA.images,
    imageLabels: BAKERY_MEDIA.imageLabels,
    repoUrl: null,
    liveUrl: null,
    pdfUrl: '/Bakery_UI_UX.pdf',
    showSeal: false,
  },
]

export const ABOUT_DATA = {
  name: 'About Me',
  subtitle: 'Origin & Philosophy',
  location: 'Engineering Student · Building Worlds in Code',
  greeting: 'Hey, I am Nafeesath.',
  story: [
    'I did not set out to become a developer. I became one the way other people become cartographers: by getting lost on purpose, then drawing the map. Games were my first map. Building them in Godot taught me that every screen is a small world someone has to find their way through. Design and frontend development are how I make that world easy to enter.',
  ],
  pillars: [
    {
      title: 'Craft',
      text: 'Every screen earns its motion. Ease curves, timing, and restraint are part of the story, not decoration.',
    },
    {
      title: 'Wonder',
      text: 'Fantasy framing lets people touch big ideas gently — through journeys, maps, and small glowing details.',
    },
    {
      title: 'Play',
      text: 'The best tools feel like games. I prototype in realms, quests, and secrets before I ever ship a feature.',
    },
  ],
}

export const WORKSHOPS_DATA = {
  name: 'Workshops & Certificates',
  subtitle: 'Guilds, Hackathons & Coursework',
  description:
    'A chronicle of the workshops, hackathons, and hands-on programs where I turn craft into community — and where the next generation of builders learns to make worlds with code.',
  workshops: [
    {
      id: 'deploying-ai-edge',
      title: 'Deploying AI at the Edge',
      kind: 'Hands-on Workshop',
      issuer: 'Rajalakshmi Engineering College · Dept. of CSE',
      date: '27 Jul – 3 Aug 2026',
      summary:
        'A two-session hands-on workshop on taking AI models from development all the way to edge deployment.',
      takeaway:
        'Model deployment workflow, edge constraints, and shipping inference beyond the notebook.',
      image: deployingAiCertificate,
    },
    {
      id: 'vmedithon-3',
      title: 'VMediThon 3.0',
      kind: 'Hackathon · Team BioForge',
      issuer: 'VIT Chennai · School of Computer Science and Engineering',
      date: '15 – 16 Sep 2026',
      summary:
        'A healthcare-focused hackathon building technology at the intersection of health and innovation.',
      takeaway:
        'Rapid prototyping, team collaboration, and pitching impactful healthcare solutions.',
      image: vmedithonCertificate,
    },
  ],
}

export const CONNECT_DATA = {
  name: 'Connect',
  subtitle: 'Astral Dispatch',
  description:
    'Signals, letters, and ideas that slip past the edge of the map. Send a dispatch and I will answer from the next island over.',
  email: 'nafeesathnawfa@gmail.com',
  githubUrl: 'https://github.com/NafeesathNawfa',
  linkedinUrl: 'https://www.linkedin.com/in/nafeesathnawfalhf',
}

export const REALMS = [
  {
    id: 'about',
    name: 'About Me',
    subtitle: 'Origin & Philosophy',
    islandKey: 'front-island',
    accentTheme: 'gold',
    pinPos: { top: '42%', left: '54%' },
    pinScale: 1.05,
    hitInset: '6% 32% 4% 2%',
  },
  {
    id: 'projects',
    name: 'Projects',
    subtitle: 'Forged Realms & Builds',
    islandKey: 'waterfall-island',
    accentTheme: 'gold',
    pinPos: { top: '34%', left: '48%' },
    pinScale: 0.95,
    hitInset: '8% 3% 2% 3%',
  },
  {
    id: 'connect',
    name: 'Connect',
    subtitle: 'Astral Dispatch',
    islandKey: 'ruins-island',
    accentTheme: 'emerald',
    pinPos: { top: '36%', left: '64%' },
    pinScale: 0.82,
    hitInset: '14% 3% 34% 37%',
  },
]
