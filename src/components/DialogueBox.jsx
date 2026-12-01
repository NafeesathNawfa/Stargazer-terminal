import { motion, useReducedMotion } from 'motion/react'
import dialogueBoxDesktop from '../assets/dialogue box/Dialogue-box(desktop).svg'

// Dialogue-box(desktop).svg has viewBox 1337x517; its painted night-blue inner
// panel sits at roughly x 104-1336, y 288-455. The overlay is pinned to that
// panel, then inset by the four CSS custom properties below.
const PANEL_BOUNDS = {
  top: '55.8%',
  right: '0%',
  bottom: '11.9%',
  left: '7.8%',
}

export default function DialogueBox({ text, showTriangle }) {
  const reducedMotion = useReducedMotion()

  return (
    <div
      className="relative mx-auto w-[min(94vw,1060px)]"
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
        draggable={false}
        className="w-full h-auto block select-none pointer-events-none"
      />

      <div className="absolute pointer-events-none" style={PANEL_BOUNDS}>
        <div
          aria-live="polite"
          className="absolute flex items-center justify-center text-center px-6 sm:px-10 pb-3 sm:pb-5 overflow-hidden"
          style={{
            top: 'var(--dialogue-top)',
            right: 'var(--dialogue-right)',
            bottom: 'var(--dialogue-bottom)',
            left: 'var(--dialogue-left)',
          }}
        >
          {/* No duplicate speaker label: "Nafeesath Nawfa" is in the artwork. */}
          <p className="font-sans text-base sm:text-xl md:text-2xl leading-relaxed text-[#F4EFE6]">
            {text}
          </p>
        </div>

        {/* Small gold advance marker once the line has finished typing. */}
        {showTriangle && (
          <motion.svg
            viewBox="0 0 12 20"
            width="12"
            height="20"
            fill="#F6E28C"
            aria-hidden="true"
            className="absolute"
            style={{ right: '3.5%', bottom: '8%' }}
            animate={reducedMotion ? undefined : { y: [0, -6, 0] }}
            transition={
              reducedMotion
                ? undefined
                : { duration: 1.4, repeat: Infinity, ease: 'easeInOut' }
            }
          >
            <path d="M6 0 L12 20 L0 20 Z" />
          </motion.svg>
        )}
      </div>
    </div>
  )
}
