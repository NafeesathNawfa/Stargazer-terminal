import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'

// Cloud-veil choreography (seconds):
//   Phase 1 — Sweep In:  0.42s (easeOut)
//   Phase 2 — Swap Scene: at ~0.42s (peak coverage)
//   Phase 3 — Part Open: 0.52s (easeInOut)
const SWEEP_DURATION = 0.42
const PART_DURATION = 0.52
const REDUCED_DURATION = 0.25

function CloudBank({ side, phase, reducedMotion }) {
  const isLeft = side === 'left'
  const isSweep = phase === 'sweep'
  const isPart = phase === 'part'

  const x = reducedMotion
    ? '0%'
    : isSweep
      ? [isLeft ? '-85%' : '85%', '0%']
      : isPart
        ? ['0%', isLeft ? '-90%' : '90%']
        : '0%'

  const opacity = reducedMotion
    ? isSweep
      ? [0, 1]
      : isPart
        ? [1, 0]
        : 1
    : isSweep
      ? [0, 1]
      : isPart
        ? [1, 0]
        : 1

  const duration = reducedMotion ? REDUCED_DURATION : isSweep ? SWEEP_DURATION : PART_DURATION
  const ease = isSweep ? 'easeOut' : 'easeInOut'

  return (
    <motion.div
      className={`absolute -top-[15vh] h-[130vh] w-[75vw] ${isLeft ? '-left-[10vw]' : '-right-[10vw]'}`}
      initial={false}
      animate={{ x, opacity }}
      transition={{ duration, ease }}
    >
      <div
        className="absolute inset-0 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, #F4FBFE 0%, #BEE6FA 42%, rgba(140,205,242,0.55) 68%, transparent 82%)',
        }}
      />
      <div
        className={`absolute top-[10%] h-[80%] w-[80%] blur-2xl ${isLeft ? 'left-[5%]' : 'right-[5%]'}`}
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(244,251,254,0.98) 0%, rgba(190,230,250,0.85) 45%, rgba(140,205,242,0.35) 72%, transparent 85%)',
        }}
      />
      <div
        className={`absolute top-[15%] h-[70%] w-[55%] blur-2xl ${isLeft ? 'right-[-5%]' : 'left-[-5%]'}`}
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(244,251,254,0.95) 0%, rgba(190,230,250,0.75) 50%, transparent 78%)',
        }}
      />
      <div
        className={`absolute -top-[5%] h-[45%] w-[60%] blur-3xl ${isLeft ? 'right-[10%]' : 'left-[10%]'}`}
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(244,251,254,0.9) 0%, rgba(190,230,250,0.6) 55%, transparent 80%)',
        }}
      />
      <div
        className={`absolute bottom-[0%] h-[45%] w-[65%] blur-3xl ${isLeft ? 'right-[5%]' : 'left-[5%]'}`}
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(190,230,250,0.9) 0%, rgba(140,205,242,0.5) 55%, transparent 82%)',
        }}
      />
      <div
        className={`absolute top-[25%] h-[50%] w-[45%] blur-2xl ${isLeft ? '-right-[15%]' : '-left-[15%]'}`}
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(244,251,254,0.85) 0%, rgba(190,230,250,0.5) 60%, transparent 85%)',
        }}
      />
    </motion.div>
  )
}

export default function CloudTransition({ isActive, onMidSwap, onComplete }) {
  const reducedMotion = useReducedMotion()
  const [phase, setPhase] = useState('sweep')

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

    const midDelay = (reducedMotion ? REDUCED_DURATION : SWEEP_DURATION) * 1000
    const doneDelay =
      (reducedMotion ? REDUCED_DURATION : SWEEP_DURATION + PART_DURATION) * 1000

    const midTimer = setTimeout(() => {
      if (reducedMotion) {
        onMidSwapRef.current?.()
        return
      }
      setPhase('part')
      onMidSwapRef.current?.()
    }, midDelay)

    const doneTimer = setTimeout(() => {
      setPhase('done')
      onCompleteRef.current?.()
    }, doneDelay)

    return () => {
      clearTimeout(midTimer)
      clearTimeout(doneTimer)
    }
  }, [isActive, reducedMotion])

  if (!isActive) return null

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      aria-hidden="true"
    >
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={{
          opacity: phase === 'sweep' ? [0, 1] : phase === 'part' ? [1, 0] : 0,
        }}
        transition={{
          duration: reducedMotion ? REDUCED_DURATION : phase === 'sweep' ? SWEEP_DURATION : PART_DURATION,
          ease: phase === 'sweep' ? 'easeOut' : 'easeInOut',
        }}
        style={{
          background:
            'radial-gradient(ellipse 80% 70% at 50% 50%, rgba(244,251,254,0.95) 0%, rgba(190,230,250,0.75) 45%, rgba(140,205,242,0.35) 75%, transparent 100%)',
        }}
      />

      <CloudBank side="left" phase={phase} reducedMotion={reducedMotion} />
      <CloudBank side="right" phase={phase} reducedMotion={reducedMotion} />
    </div>
  )
}
