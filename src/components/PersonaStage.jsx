import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { PERSONA_DIALOGUE, SPEAKER } from '../data/personaDialogue'
import personaSprite0 from '../assets/persona/persona-0.webp'
import personaSprite1 from '../assets/persona/persona-1.webp'
import DialogueBox from './DialogueBox'

// The NPC only ever uses these two poses (working / looking up).
const SPRITE_MAP = {
  'persona-0': personaSprite0,
  'persona-1': personaSprite1,
}

const SILENT_BEAT_MS = 1100

export default function PersonaStage({ onComplete }) {
  const reducedMotion = useReducedMotion()
  const [lineIndex, setLineIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const typeIntervalRef = useRef(null)

  const line = PERSONA_DIALOGUE[lineIndex]

  // One-way sprite latch: scan every line visited so far. Once persona-1
  // ("looking up") has appeared it wins forever, so no later line, re-render
  // or skipped beat can restore persona-0 ("working").
  const activeSprite = useMemo(
    () =>
      PERSONA_DIALOGUE.slice(0, lineIndex + 1).some((entry) => entry.sprite === 'persona-1')
        ? 'persona-1'
        : 'persona-0',
    [lineIndex],
  )

  // Preload both poses so swaps never flash.
  useEffect(() => {
    Object.values(SPRITE_MAP).forEach((src) => {
      const img = new Image()
      img.src = src
    })
  }, [])

  // Typewriter: ~30ms per character. Skipped entirely under prefers-reduced-motion.
  useEffect(() => {
    if (line.silentBeat || reducedMotion) {
      return
    }

    const fullText = line.text
    let charIndex = 0
    const intervalId = setInterval(() => {
      charIndex += 1
      const isComplete = charIndex >= fullText.length
      setDisplayedText(fullText.slice(0, charIndex))
      if (isComplete) {
        clearInterval(intervalId)
        setIsTyping(false)
      }
    }, 30)

    typeIntervalRef.current = intervalId
    return () => clearInterval(intervalId)
  }, [lineIndex, line, reducedMotion])

  const handleAdvance = useCallback(() => {
    const currentLine = PERSONA_DIALOGUE[lineIndex]

    // Index 0 is the silent beat: no dialogue box yet, jump straight into line 1 on input.
    if (currentLine.silentBeat) {
      const nextLine = PERSONA_DIALOGUE[1]
      if (reducedMotion) {
        setDisplayedText(nextLine.text)
        setIsTyping(false)
      } else {
        setDisplayedText('')
        setIsTyping(true)
      }
      setLineIndex(1)
      return
    }

    // While typing, a click/keypress finishes the line instantly.
    if (isTyping) {
      if (typeIntervalRef.current) clearInterval(typeIntervalRef.current)
      setDisplayedText(currentLine.text)
      setIsTyping(false)
      return
    }

    // Line complete: advance to the next line.
    if (lineIndex === PERSONA_DIALOGUE.length - 1) {
      onComplete?.()
      return
    }

    const nextLine = PERSONA_DIALOGUE[lineIndex + 1]
    if (reducedMotion) {
      setDisplayedText(nextLine.text)
      setIsTyping(false)
    } else {
      setDisplayedText('')
      setIsTyping(true)
    }
    setLineIndex((current) => current + 1)
  }, [lineIndex, isTyping, reducedMotion, onComplete])

  // Silent beat auto-advance timer (zero-delayed under prefers-reduced-motion).
  useEffect(() => {
    if (lineIndex !== 0) {
      return
    }
    const timerId = setTimeout(() => handleAdvance(), reducedMotion ? 0 : SILENT_BEAT_MS)
    return () => clearTimeout(timerId)
  }, [lineIndex, reducedMotion, handleAdvance])

  const handleSkip = useCallback(() => {
    onComplete?.()
  }, [onComplete])

  // Enter / Space advance the dialogue.
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        handleAdvance()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleAdvance])

  const crossfadeTransition = reducedMotion ? { duration: 0 } : { duration: 0.15, ease: 'easeInOut' }

  const showTriangle = !line.silentBeat && !isTyping
  const showWaypointHint = Boolean(line.showWaypointHint) && !line.silentBeat && !isTyping

  return (
    <div
      className="relative w-screen h-screen overflow-hidden select-none bg-[radial-gradient(circle_at_50%_28%,#1B3438_0%,#132426_55%,#0B1A30_100%)]"
      onClick={handleAdvance}
    >
      {/* NPC sprite: centered horizontally and lifted off the bottom edge so it
          sits in the lower-middle composition, behind the dialogue box. */}
      <div className="fixed inset-0 z-10 pointer-events-none">
        <AnimatePresence>
          <motion.img
            key={activeSprite}
            src={SPRITE_MAP[activeSprite]}
            alt={SPEAKER}
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={crossfadeTransition}
            className="absolute bottom-24 sm:bottom-28 md:bottom-32 left-1/2 -translate-x-1/2 block h-[58vh] sm:h-[64vh] max-h-[540px] w-screen sm:w-auto max-w-none object-cover object-[74%_100%] sm:object-contain sm:object-center select-none"
          />
        </AnimatePresence>
      </div>

      {/* Dialogue box wrapper: centered, raised off the bottom edge. Its height
          comes from the SVG; the CSS variables (--box-bottom plus the
          --dialogue-* insets) live in src/index.css and can be overridden on
          this element. */}
      <div
        className="fixed inset-x-0 mx-auto w-[94vw] md:w-[min(92vw,1060px)] z-20"
        style={{ bottom: 'var(--box-bottom, 2.5rem)' }}
      >
        {!line.silentBeat && (
          <DialogueBox text={displayedText} showTriangle={showTriangle} />
        )}

        {/* Skip button: top-right corner of the box */}
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            handleSkip()
          }}
          onKeyDown={(event) => {
            event.stopPropagation()
          }}
          className="absolute top-[24%] right-[3%] sm:top-[44%] z-30 font-sans text-[10px] uppercase tracking-[0.2em] text-[#E2BA6F] bg-[#0B1A30] border border-[#E2BA6F]/50 rounded-sm px-2 py-1 cursor-pointer hover:bg-[#0B1A30]/80 select-none"
        >
          Skip
        </button>

        {/* Waypoint hint: pulsing gold location pin near the top-right of the box, final line only */}
        {showWaypointHint && (
          <motion.div
            className="absolute top-[24%] right-[27%] sm:top-[59%] sm:right-[3%] z-30 flex flex-col items-center gap-1 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.svg
              viewBox="0 0 24 24"
              fill="#F6E28C"
              className="h-5 w-5 sm:h-[26px] sm:w-[26px]"
              animate={{ scale: [1, 1.25, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13C19 5.13 15.87 2 12 2Z" />
            </motion.svg>
            <span className="font-sans text-[10px] uppercase tracking-[0.2em] sm:text-xs sm:tracking-[0.25em] text-[#F4EFE6]">
              Waypoints
            </span>
          </motion.div>
        )}
      </div>
    </div>
  )
}
