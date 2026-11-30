export const SPEAKER = "Nafeesath";

// The NPC starts in the "working" pose (persona-0) and switches once to the
// "looking up" pose (persona-1). Nothing here ever points back to persona-0.
export const PERSONA_DIALOGUE = [
  { sprite: 'persona-0', text: null, silentBeat: true },
  { sprite: 'persona-1', text: "Didn't see you there." },
  { sprite: 'persona-1', text: "Was busy building a new game." },
  { sprite: 'persona-1', text: "Oh! Where are my manners." },
  { sprite: 'persona-1', text: "I'm Nafeesath, an Engineering student." },
  { sprite: 'persona-1', text: "I build things to figure out what I love." },
  { sprite: 'persona-1', text: "I love portraying complex concepts through a fantasy" },
  { sprite: 'persona-1', text: "Click on the waypoints to explore my projects.", showWaypointHint: true },
];

export default PERSONA_DIALOGUE;
