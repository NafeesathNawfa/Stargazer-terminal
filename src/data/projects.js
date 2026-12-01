// Project chronicles for the floating island world map.
// The map, waypoint pins, island hit-boxes, sky compass, project cards and
// camera fly-in all read from this array — island order is travel order (1 → 4).
export const WORLD_PROJECTS = [
  {
    id: 'astral-atlas',
    islandKey: 'front-island',
    regionName: 'Verdant Overlook',
    title: 'Astral Atlas',
    tagline: 'An interactive star-chart for curious wanderers.',
    techStack: ['React', 'Vite', 'Tailwind CSS', 'Motion'],
    description:
      'A flagship exploration interface that turns a dense constellation of ideas into a calm, navigable atlas. Hover states, animated waypoints, and layered scenes guide visitors through the story one discovery at a time.',
    liveUrl: 'https://example.com/astral-atlas',
    repoUrl: 'https://github.com/',
    // Pin coordinates are relative to the island's own positioned box.
    pinPos: { top: '42%', left: '54%' },
    pinScale: 1.05,
    stopLabel: 'Overlook',
    shortLabel: 'Overlook',
    // Tight hit-box (top right bottom left) keeps transparent PNG corners
    // from swallowing clicks meant for neighbouring islands.
    hitInset: '6% 32% 4% 2%',
    // Camera destination when flying in: zoom and pan toward this island.
    focusTransform: { scale: 1.5, x: '24%', y: '-18%' },
  },
  {
    id: 'mistfall-notes',
    islandKey: 'waterfall-island',
    regionName: 'Mistfall Basin',
    title: 'Mistfall Notes',
    tagline: 'A quiet place to collect loud ideas.',
    techStack: ['React', 'TypeScript', 'IndexedDB', 'Motion'],
    description:
      'A local-first writing sanctuary built around gentle motions and a distraction-free canvas. Notes can be sorted into flowing collections, searched instantly, and kept entirely on the device.',
    liveUrl: 'https://example.com/mistfall-notes',
    repoUrl: 'https://github.com/',
    pinPos: { top: '34%', left: '48%' },
    pinScale: 0.95,
    stopLabel: 'Waterfall Isle',
    shortLabel: 'Falls',
    hitInset: '8% 3% 2% 3%',
    focusTransform: { scale: 1.55, x: '-22%', y: '-4%' },
  },
  {
    id: 'echo-archive',
    islandKey: 'ruins-island',
    regionName: 'Archive of Echoes',
    title: 'The Echo Archive',
    tagline: 'Old stories, rebuilt for the modern web.',
    techStack: ['React', 'Vite', 'MDX', 'CSS Grid'],
    description:
      'A living archive of short fiction and design notes, presented as a walk through an ancient library. Each chamber is generated from structured content, with reading progress and ambient soundscapes.',
    liveUrl: 'https://example.com/echo-archive',
    repoUrl: 'https://github.com/',
    pinPos: { top: '36%', left: '64%' },
    pinScale: 0.82,
    stopLabel: 'Ruined Arch',
    shortLabel: 'Arch',
    hitInset: '14% 3% 34% 37%',
    focusTransform: { scale: 1.6, x: '24%', y: '18%' },
  },
  {
    id: 'horizon-signal',
    islandKey: 'distant-peak',
    regionName: 'Horizon Spire',
    title: 'Horizon Signal',
    tagline: 'A tiny beacon for far-off experiments.',
    techStack: ['React', 'Canvas API', 'Web Audio', 'Tailwind CSS'],
    description:
      'A small experimental toy that broadcasts generative signals across a procedural horizon. It combines canvas animation, audio-reactive visuals, and a minimal control surface for late-night tinkering.',
    liveUrl: 'https://example.com/horizon-signal',
    repoUrl: 'https://github.com/',
    pinPos: { top: '44%', left: '50%' },
    pinScale: 0.7,
    stopLabel: 'Celestia Peak',
    shortLabel: 'Peak',
    hitInset: '44% 37% 0% 38%',
    focusTransform: { scale: 1.75, x: '-12%', y: '24%' },
  },
]

export const PROJECT_BY_ISLAND = Object.fromEntries(
  WORLD_PROJECTS.map((project) => [project.islandKey, project]),
)

export default WORLD_PROJECTS
