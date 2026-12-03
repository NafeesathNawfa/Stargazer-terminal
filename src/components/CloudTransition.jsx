import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import leftBgImage from '../assets/bg-1.webp'

// Diagonal split-curtain choreography (seconds):
//   Converge: 0.42s → Hold: 0.16s (destination mounts) → Part: 0.42s
const CLOSE_DURATION = 0.42
const HOLD_DURATION = 0.16
const OPEN_DURATION = 0.42
const REDUCED_DURATION = 0.22
const EASE = [0.22, 1, 0.36, 1]

function SplitCurtains({ phase, reducedMotion }) {
  const showCurtain = phase === 'close' || phase === 'hold'

  const panelDuration = reducedMotion
    ? REDUCED_DURATION
    : phase === 'hold'
      ? 0.01
      : phase === 'close'
        ? CLOSE_DURATION
        : OPEN_DURATION

  const leftMotion = reducedMotion
    ? {
        initial: { x: '0%', opacity: 0 },
        animate: { x: '0%', opacity: showCurtain ? 1 : 0 },
      }
    : {
        initial: { x: '-100%' },
        animate: { x: showCurtain ? '0%' : '-100%' },
      }

  const rightMotion = reducedMotion
    ? {
        initial: { x: '0%', opacity: 0 },
        animate: { x: '0%', opacity: showCurtain ? 1 : 0 },
      }
    : {
        initial: { x: '100%' },
        animate: { x: showCurtain ? '0%' : '100%' },
      }

  return (
    <>
      {/* Top-left curtain — nocturnal astral artwork on night-blue spruce */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
        style={{ clipPath: 'polygon(0 0, 64% 0, 36% 100%, 0 100%)' }}
        initial={leftMotion.initial}
        animate={leftMotion.animate}
        transition={{ duration: panelDuration, ease: EASE }}
      >
        <img
          src={leftBgImage}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(155deg, rgba(11, 26, 48, 0.72) 0%, rgba(19, 36, 38, 0.85) 100%)',
          }}
        />
      </motion.div>

      {/* Bottom-right curtain — celadon & dusty hijab-sage */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
        style={{ clipPath: 'polygon(64% 0, 100% 0, 100% 100%, 36% 100%)' }}
        initial={rightMotion.initial}
        animate={rightMotion.animate}
        transition={{ duration: panelDuration, ease: EASE }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ background: 'linear-gradient(155deg, #8AA39F 0%, #4E8B7C 100%)' }}
        />
      </motion.div>

      {/* Luminous gold seam — flashes in as the panels meet, fades as they part */}
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <motion.line
          x1="64"
          y1="0"
          x2="36"
          y2="100"
          vectorEffect="non-scaling-stroke"
          stroke="#F6E28C"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="drop-shadow-[0_0_12px_rgba(246,226,140,0.85)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: phase === 'hold' ? 1 : 0 }}
          transition={{
            duration: reducedMotion ? 0.01 : phase === 'hold' ? 0.08 : 0.24,
            ease: 'easeOut',
          }}
        />
      </svg>
    </>
  )
}

export default function CloudTransition({ isActive, onMidSwap, onComplete }) {
  const reducedMotion = useReducedMotion()
  const [phase, setPhase] = useState('close')

  const onMidSwapRef = useRef(onMidSwap)
  const onCompleteRef = useRef(onComplete)

  useEffect(() => {
    onMidSwapRef.current = onMidSwap
  }, [onMidSwap])

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  useEffect(() => {
    if (!isActive) return undefined

    const closeDuration = reducedMotion ? REDUCED_DURATION : CLOSE_DURATION
    const openDuration = reducedMotion ? REDUCED_DURATION : OPEN_DURATION

    // Panels meet — swap the destination screen underneath at peak coverage.
    const meetTimer = setTimeout(() => {
      setPhase('hold')
      onMidSwapRef.current?.()
    }, closeDuration * 1000)

    const openTimer = setTimeout(() => {
      setPhase('open')
    }, (closeDuration + HOLD_DURATION) * 1000)

    const doneTimer = setTimeout(() => {
      setPhase('done')
      onCompleteRef.current?.()
    }, (closeDuration + HOLD_DURATION + openDuration) * 1000)

    return () => {
      clearTimeout(meetTimer)
      clearTimeout(openTimer)
      clearTimeout(doneTimer)
    }
  }, [isActive, reducedMotion])

  if (!isActive) return null

  return <SplitCurtains phase={phase} reducedMotion={reducedMotion} />
}
