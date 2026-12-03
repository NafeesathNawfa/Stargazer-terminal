import { motion, useReducedMotion } from 'motion/react'
import dialogueBoxDesktop from '../assets/dialogue box/Dialogue-box(desktop).svg'
import dialogueBoxMobile from '../assets/dialogue box/Dialogue-box_mobile.svg'

/**
 * Geometry of Dialogue-box(desktop).svg (viewBox 1337x517):
 *   inner night-blue panel  x 104-1336, y 288-455  (top 55.8%, left 7.8%, bottom 11.9%, right 0%)
 *   crest tab (carries "Nafeesath Nawfa")  y 271-303
 *
 * Geometry of Dialogue-box_mobile.svg (viewBox 358x275):
 *   inner night-blue panel  x 23-337, y 30-247     (top 11%, left 6%, bottom 10%, right 6%)
 *   crest tab (carries "Nafeesath Nawfa")  y 0.625-28.625
 *
 * The text insets are tuned inside the panel via CSS custom properties in
 * src/index.css (--dialogue-top / --dialogue-right / --dialogue-bottom / --dialogue-left).
 */
const DIALOGUE_INSETS = {
  top: 'var(--dialogue-top, 8%)',
  right: 'var(--dialogue-right, 8%)',
  bottom: 'var(--dialogue-bottom, 14%)',
  left: 'var(--dialogue-left, 8%)',
}

export default function DialogueBox({ text, showTriangle }) {
  const reducedMotion = useReducedMotion()

  return (
    /* The artwork defines the box height (h-auto), so the percentage insets map
       onto the rendered SVG rather than a separate aspect-ratio guess. */
    <div className="relative w-full">
      <img
        src={dialogueBoxMobile}
        alt=""
        aria-hidden="true"
        className="block md:hidden w-full h-auto select-none pointer-events-none"
      />
      <img
        src={dialogueBoxDesktop}
        alt=""
        aria-hidden="true"
        className="hidden md:block w-full h-auto select-none pointer-events-none"
      />

      {/* Inner night-blue panel overlay. No HTML speaker header is rendered —
          "Nafeesath Nawfa" is already baked into both SVG crests. */}
      <div className="absolute pointer-events-none top-[11%] right-[6%] bottom-[10%] left-[6%] md:top-[55.8%] md:right-0 md:bottom-[11.9%] md:left-[7.8%]">
        <div
          aria-live="polite"
          className="absolute flex items-center justify-center text-center px-3 sm:px-6 md:px-10 pb-2 md:pb-5 overflow-hidden"
          style={DIALOGUE_INSETS}
        >
          <p className="font-sans text-sm sm:text-base md:text-2xl leading-relaxed text-[#F4EFE6]">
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
            className="absolute right-[3.5%] bottom-[4%] md:bottom-[8%]"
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
