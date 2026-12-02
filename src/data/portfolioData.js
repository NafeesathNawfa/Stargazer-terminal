// Portfolio content for the floating island world map ("realms").
//
// Four floating islands = four portfolio realms. The sky map pairs each
// island with one realm below; realm order here is travel order (1 -> 4).

import careConnect1 from '../assets/Projects/CareConnect/od-1.webp'
import careConnect2 from '../assets/Projects/CareConnect/od-2.webp'
import careConnect3 from '../assets/Projects/CareConnect/od-3.webp'
import careConnect4 from '../assets/Projects/CareConnect/od-4.webp'
import driftCheck1 from '../assets/Projects/VIT/cc-1.webp'
import driftCheck2 from '../assets/Projects/VIT/cc-2.webp'
import driftCheck3 from '../assets/Projects/VIT/cc-3.webp'
import eWaste1 from '../assets/Projects/Second-life/2life.webp'
import eWaste2 from '../assets/Projects/Second-life/2nd_life.webp'

export const PROJECTS = [
  {
    id: 'careconnect',
    chronicleCode: 'ARC-01',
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
    images: [careConnect1, careConnect2, careConnect3, careConnect4],
    repoUrl: 'https://github.com/NafeesathNawfa/CareConnect',
    liveUrl: null,
  },
  {
    id: 'driftcheck',
    chronicleCode: 'ARC-02',
    title: 'DriftCheck',
    subtitle: 'VIT Hackathon',
    ribbon: 'Web and Software · Hackathon project',
    category: 'REACT • RECHARTS',
    shortSummary:
      'React web app comparing biomarker readings against normal ranges to flag sudden changes or gradual drift.',
    summary:
      "A React web app that compares a person's biomarker readings against population-normal ranges and flags sudden changes or gradual drift. It frames the result as a reason to talk to a doctor, not a diagnosis.",
    myRole:
      'Built the input and result screens, the per-biomarker settings, and the trend chart with the normal-range band.',
    highlight:
      'Tracks longitudinal biomarker drift with normal-range bands to encourage informed doctor conversations rather than automated diagnosis.',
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
        label: 'Build Context',
        value: 'VIT Hackathon Project',
      },
    ],
    techStack: ['React', 'Recharts'],
    images: [driftCheck1, driftCheck2, driftCheck3],
    repoUrl: 'https://github.com/NafeesathNawfa/DriftCheck-VIT',
    liveUrl: null,
  },
  {
    id: 'ewaste-reuse',
    chronicleCode: 'ARC-03',
    title: 'E-Waste Reuse Platform',
    subtitle: 'Hackathon Project • Top 15 of ~2,000 Teams',
    ribbon: 'Web and Software · Hackathon project',
    category: 'REACT • NODE.JS',
    shortSummary:
      'Matches spare electronic components to reuse projects with feasibility scores and estimated waste reduction.',
    summary:
      'A web app that helps reduce e-waste by letting people list spare electronic components, matching them to reuse projects, and showing a feasibility score and estimated waste reduction.',
    myRole: 'Built the React and Node.js front end.',
    highlight: 'Top 15 out of about 2,000 teams.',
    ribbonLabel: 'Role & Hackathon Result',
    specs: [
      {
        label: 'Hackathon Result',
        value: 'Top 15 out of ~2,000 Teams',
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
    images: [eWaste1, eWaste2],
    repoUrl: 'https://github.com/NafeesathNawfa/cookies-and-code',
    liveUrl: null,
  },
]

export const ABOUT_DATA = {
  name: 'About Me',
  subtitle: 'Origin & Philosophy',
  location: 'Engineering Student · Building Worlds in Code',
  greeting: 'Hey, I am Nafeesath.',
  story: [
    'I did not set out to become a developer. I became one the way other people become cartographers: by getting gloriously lost on purpose, then drawing the map. Games were my first map. Building them in Godot taught me that every screen is a small world someone has to find their way through. Design and frontend development are how I make that world easy to enter.',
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
  name: 'Workshops',
  subtitle: 'Guilds & Hackathons',
  description:
    'A chronicle of the guilds, study circles, and hackathons where I turn craft into community — and where the next generation of builders learns to make worlds with code.',
  workshops: [
    {
      id: 'guild-cloud',
      title: 'The Cloud-Cutting Guild',
      kind: 'Guild · Monthly',
      summary:
        'Cut through complexity together: design reviews, handoff rituals, and shared vocabularies for fantasy-grade frontends.',
    },
    {
      id: 'guild-motion',
      title: 'Motion & Meaning Guild',
      kind: 'Guild · Biweekly',
      summary:
        'Practices for easing curves and animation as narrative — how to make pixels breathe without begging for attention.',
    },
    {
      id: 'hack-night',
      title: 'Hacknight: Realm Makers',
      kind: 'Hackathon · Annual',
      summary:
        'A 24-hour sprint where teams ship a tiny interactive realm from napkin sketch to glowing demo.',
    },
  ],
}

export const CONNECT_DATA = {
  name: 'Connect',
  subtitle: 'Astral Dispatch',
  description:
    'Signals, letters, and ideas that slip past the edge of the map. Send a dispatch and I will answer from the next island over.',
  email: 'nafeesath@stargazer.dev',
  socials: [
    { label: 'GitHub', url: 'https://github.com/' },
    { label: 'Live Demo', url: 'https://example.com' },
  ],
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
    id: 'workshops',
    name: 'Workshops',
    subtitle: 'Guilds & Hackathons',
    islandKey: 'ruins-island',
    accentTheme: 'cyan',
    pinPos: { top: '36%', left: '64%' },
    pinScale: 0.82,
    hitInset: '14% 3% 34% 37%',
  },
  {
    id: 'connect',
    name: 'Connect',
    subtitle: 'Astral Dispatch',
    islandKey: 'distant-peak',
    accentTheme: 'emerald',
    pinPos: { top: '44%', left: '50%' },
    pinScale: 0.7,
    hitInset: '44% 37% 0% 38%',
  },
]
