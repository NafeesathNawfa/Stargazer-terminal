// Stage 2 uses only the two full-scene persona paintings:
//   persona-0 -> working at the desk (silent opening beat)
//   persona-1 -> looking up and talking to the viewer
export const PERSONA_DIALOGUE = [
  { sprite: 'persona-0', text: null, silentBeat: true },
  { sprite: 'persona-1', text: "Didn't see you there." },
  { sprite: 'persona-1', text: 'Was busy building a new game.' },
  { sprite: 'persona-1', text: 'Oh! Where are my manners.' },
  { sprite: 'persona-1', text: "I'm Nafeesath, an Engineering student." },
  { sprite: 'persona-1', text: 'I build things to figure out what I love.' },
  { sprite: 'persona-1', text: 'I love portraying complex concepts through a fantasy' },
  {
    sprite: 'persona-1',
    text: 'Click on the waypoints to explore my projects.',
    showWaypointHint: true,
  },
]

export default PERSONA_DIALOGUE
