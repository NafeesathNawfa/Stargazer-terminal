import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { PERSONA_DIALOGUE } from '../data/personaDialogue'
import personaWorking from '../assets/persona/persona-0.webp'
import personaLookingUp from '../assets/persona/persona-1.webp'
import DialogueBox from './DialogueBox'

// The stage only ever uses these two full-scene paintings:
//   persona-0 -> working at the desk on her laptop
//   persona-1 -> looking up and talking to the viewer
const SCENE_MAP = {
  'persona-0': personaWorking,
  'persona-1': personaLookingUp,
}

const SILENT_BEAT_MS = 1100
const TYPE_SPEED_MS = 30

export default function PersonaStage({ onComplete }) {
  const reducedMotion = useReducedMotion()
  const [lineIndex, setLineIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const typeIntervalRef = useRef(null)

  const line = PERSONA_DIALOGUE[lineIndex]

  // One-way scene latch: scan every line visited so far. Once persona-1
  // ("looking up") has appeared it wins forever, so no later line, re-render
  // or skipped beat can restore persona-0 ("working").
  const activeScene = useMemo(
    () =>
      PERSONA_DIALOGUE.slice(0, lineIndex + 1).some((entry) => entry.sprite === 'persona-1')
        ? 'persona-1'
        : 'persona-0',
    [lineIndex],
  )

  // Preload both full-scene paintings on mount so the crossfade never flashes.
  useEffect(() => {
    Object.values(SCENE_MAP).forEach((src) => {
      const image = new Image()
      image.src = src
    })
  }, [])

  // Move to a line and seed its visible text. Under prefers-reduced-motion the
  // full line is revealed immediately instead of animating.
  const goToLine = useCallback(
    (nextIndex) => {
      const nextLine = PERSONA_DIALOGUE[nextIndex]
      if (!nextLine) return

      if (nextLine.silentBeat || !nextLine.text) {
        setDisplayedText('')
        setIsTyping(false)
      } else if (reducedMotion) {
        setDisplayedText(nextLine.text)
        setIsTyping(false)
      } else {
        setDisplayedText('')
        setIsTyping(true)
      }

      setLineIndex(nextIndex)
    },
    [reducedMotion],
  )

  // Typewriter: ~30ms per character. The line's initial state is seeded by
  // goToLine, so this effect only ticks the interval.
  useEffect(() => {
    if (line.silentBeat || !line.text || reducedMotion) return

    const fullText = line.text
    let charIndex = 0

    const intervalId = setInterval(() => {
      charIndex += 1
      setDisplayedText(fullText.slice(0, charIndex))
      if (charIndex >= fullText.length) {
        clearInterval(intervalId)
        setIsTyping(false)
      }
    }, TYPE_SPEED_MS)

    typeIntervalRef.current = intervalId
    return () => clearInterval(intervalId)
  }, [line, reducedMotion])

  const handleAdvance = useCallback(() => {
    const currentLine = PERSONA_DIALOGUE[lineIndex]

    // Index 0 is the silent working beat: input jumps straight into line 1.
    if (currentLine.silentBeat) {
      goToLine(1)
      return
    }

    // While typing, a click/keypress finishes the current line instantly.
    if (isTyping) {
      if (typeIntervalRef.current) clearInterval(typeIntervalRef.current)
      setDisplayedText(currentLine.text)
      setIsTyping(false)
      return
    }

    // Line complete: advance, or finish the sequence after the final line.
    if (lineIndex === PERSONA_DIALOGUE.length - 1) {
      onComplete?.()
      return
    }

    goToLine(lineIndex + 1)
  }, [lineIndex, isTyping, onComplete, goToLine])

  // Silent working beat auto-advances after a short pause (instant under
  // prefers-reduced-motion).
  useEffect(() => {
    if (lineIndex !== 0) return
    const timerId = setTimeout(
      () => goToLine(1),
      reducedMotion ? 0 : SILENT_BEAT_MS,
    )
    return () => clearTimeout(timerId)
  }, [lineIndex, reducedMotion, goToLine])

  const handleSkip = useCallback(
    (event) => {
      event?.stopPropagation()
      onComplete?.()
    },
    [onComplete],
  )

  // Enter / Space complete or advance the dialogue.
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

  const crossfadeTransition = reducedMotion
    ? { duration: 0 }
    : { duration: 0.15, ease: 'easeInOut' }

  const showTriangle = !line.silentBeat && !isTyping
  const showWaypointHint =
    Boolean(line.showWaypointHint) && !line.silentBeat && !isTyping

  return (
    <div
      className="fixed inset-0 w-screen h-screen overflow-hidden select-none bg-[#0B1A30]"
      onClick={handleAdvance}
    >
      {/* Full-bleed game backdrop. The two paintings crossfade in place; the
          one-way latch above guarantees we never fade back to persona-0. */}
      <AnimatePresence initial={false}>
        <motion.img
          key={activeScene}
          src={SCENE_MAP[activeScene]}
          alt=""
          draggable={false}
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={crossfadeTransition}
          className="fixed inset-0 w-full h-full object-cover object-center pointer-events-none select-none z-10"
        />
      </AnimatePresence>

      {/* Game dialogue box anchored near the bottom of the screen. */}
      {!line.silentBeat && (
        <div className="fixed bottom-5 sm:bottom-7 inset-x-0 mx-auto w-[min(94vw,1040px)] z-20">
          <div className="drop-shadow-[0_18px_30px_rgba(0,0,0,0.55)]">
            <DialogueBox text={displayedText} showTriangle={showTriangle} />
          </div>

          {/* Waypoint hint: pulsing gold pin just above the painted panel on the
              final line, shown once the typewriter finishes. */}
          <AnimatePresence>
            {showWaypointHint && (
              <motion.div
                className="absolute left-1/2 top-[52%] z-30 flex -translate-x-1/2 -translate-y-full flex-col items-center gap-1 pb-2 pointer-events-none"
                initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={reducedMotion ? { duration: 0 } : { duration: 0.25 }}
              >
                <motion.svg
                  viewBox="0 0 24 24"
                  fill="#F6E28C"
                  className="h-5 w-5 sm:h-6 sm:w-6"
                  animate={reducedMotion ? undefined : { scale: [1, 1.22, 1] }}
                  transition={
                    reducedMotion
                      ? undefined
                      : { duration: 1.5, repeat: Infinity, ease: 'easeInOut' }
                  }
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13C19 5.13 15.87 2 12 2Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
                </motion.svg>
                <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#F4EFE6] sm:text-xs sm:tracking-[0.25em]">
                  Waypoints
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Skip: fixed to the top-right corner of the stage. */}
      <button
        type="button"
        onClick={handleSkip}
        onKeyDown={(event) => event.stopPropagation()}
        className="fixed top-5 right-5 sm:top-7 sm:right-7 z-30 cursor-pointer select-none rounded-sm border border-[#E2BA6F]/60 bg-[#0B1A30]/85 px-3 py-1.5 font-sans text-[10px] uppercase tracking-[0.2em] text-[#E2BA6F] backdrop-blur-sm transition-colors hover:bg-[#0B1A30] hover:text-[#F6E28C]"
      >
        Skip
      </button>
    </div>
  )
}
