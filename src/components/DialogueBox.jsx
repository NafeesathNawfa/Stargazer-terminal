import { motion } from 'motion/react'
import dialogueBoxDesktop from '../assets/dialogue box/Dialogue-box(desktop).svg'

/**
 * Geometry of Dialogue-box(desktop).svg (viewBox 1337x517):
 *   inner night-blue panel  x 104-1336, y 288-455  (55.8% - 88.1%)
 *   crest tab (carries "Nafeesath Nawfa")  y 271-303
 *
 * The text overlay is centered both ways inside the content area, which spans
 * the middle of the night-blue panel — clear of the crest and the bobbing
 * triangle. Tune the insets in src/index.css:
 *   --dialogue-top / --dialogue-right / --dialogue-bottom / --dialogue-left
 */
const CONTENT_INSETS = {
  top: 'var(--dialogue-top, 44%)',
  right: 'var(--dialogue-right, 9%)',
  bottom: 'var(--dialogue-bottom, 8%)',
  left: 'var(--dialogue-left, 9%)',
}

export default function DialogueBox({ text, showTriangle }) {
  return (
    /* The artwork defines the box height (h-auto), so the percentage insets map
       onto the rendered SVG rather than a separate aspect-ratio guess. */
    <div className="relative w-full">
      <img
        src={dialogueBoxDesktop}
        alt=""
        className="block w-full h-auto select-none pointer-events-none"
      />

      {/* Dialogue text area: strictly inside the inner panel. No HTML speaker label —
          the name lives in the SVG crest, so rendering it again would duplicate it. */}
      <div
        aria-live="polite"
        className="absolute flex items-center justify-center overflow-hidden px-6 pb-4 text-center sm:px-10 sm:pb-6 md:px-12"
        style={CONTENT_INSETS}
      >
        <p className="font-sans text-[14px] leading-snug sm:text-xl sm:leading-snug md:text-2xl md:leading-snug lg:leading-relaxed text-[#F4EFE6]">
          {text}
        </p>
      </div>

      {/* Bobbing gold triangle, bottom-right inside the panel, once the line is complete */}
      {showTriangle && (
        <motion.div
          className="absolute"
          style={{ right: '3.5%', bottom: '13%' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.svg
            viewBox="0 0 12 20"
            width="12"
            height="20"
            fill="#F6E28C"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path d="M6 0 L12 20 L0 20 Z" />
          </motion.svg>
        </motion.div>
      )}
    </div>
  )
}
