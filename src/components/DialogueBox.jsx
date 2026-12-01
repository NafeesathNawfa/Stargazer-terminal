import { motion, useReducedMotion } from 'motion/react'
import dialogueBoxDesktop from '../assets/dialogue box/Dialogue-box(desktop).svg'

/**
 * Geometry of Dialogue-box(desktop).svg (viewBox 1337x517):
 *   inner night-blue panel  x 104-1336, y 288-455
 *   crest tab (carries "Nafeesath Nawfa")  y 271-303
 *
 * The overlay below is pinned exactly to that painted panel. The text insets
 * are then tuned inside the panel with the four custom properties requested
 * for this stage, so the copy always stays on the night-blue surface:
 *   --dialogue-top / --dialogue-right / --dialogue-bottom / --dialogue-left
 */
const PANEL_BOUNDS = {
  top: '55.8%',
  right: '0%',
  bottom: '11.9%',
  left: '7.8%',
}

const DIALOGUE_INSETS = {
  top: 'var(--dialogue-top, 38%)',
  right: 'var(--dialogue-right, 10%)',
  bottom: 'var(--dialogue-bottom, 16%)',
  left: 'var(--dialogue-left, 10%)',
}

export default function DialogueBox({ text, showTriangle }) {
  const reducedMotion = useReducedMotion()

  return (
    /* The artwork defines the box height (h-auto), so the percentage insets map
       onto the rendered SVG rather than a separate aspect-ratio guess. */
    <div
      className="relative w-full"
      style={{
        '--dialogue-top': '38%',
        '--dialogue-right': '10%',
        '--dialogue-bottom': '16%',
        '--dialogue-left': '10%',
      }}
    >
      <img
        src={dialogueBoxDesktop}
        alt=""
        aria-hidden="true"
        className="block w-full h-auto select-none pointer-events-none"
      />

      {/* Inner night-blue panel overlay. No HTML speaker header is rendered —
          "Nafeesath Nawfa" is already baked into the SVG crest. */}
      <div className="absolute pointer-events-none" style={PANEL_BOUNDS}>
        <div
          aria-live="polite"
          className="absolute flex items-center justify-center text-center px-6 sm:px-10 pb-3 sm:pb-5 overflow-hidden"
          style={DIALOGUE_INSETS}
        >
          <p className="font-sans text-base sm:text-xl md:text-2xl leading-relaxed text-[#F4EFE6]">
            {text}
          </p>
        </div>

        {/* Bobbing gold triangle in the panel's bottom-right corner once the
            line finishes typing. It is withheld entirely when the viewer asks
            for reduced motion. */}
        {showTriangle && !reducedMotion && (
          <motion.svg
            viewBox="0 0 12 20"
            width="12"
            height="20"
            fill="#F6E28C"
            className="absolute"
            style={{ right: '3.5%', bottom: '8%' }}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path d="M6 0 L12 20 L0 20 Z" />
          </motion.svg>
        )}
      </div>
    </div>
  )
}
