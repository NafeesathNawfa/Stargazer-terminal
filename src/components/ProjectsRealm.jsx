import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { PROJECTS, REALMS } from '../data/portfolioData'
import projectsBg from '../assets/Projects/bg-project.jpeg'
import ProjectDetailModal from './ProjectDetailModal'
import RealmHud from './RealmHud'

const LERP_FACTOR = 0.14
const DRAG_THRESHOLD = 6
const DETENT_DELAY = 180

const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

function WingedDiamondCrest({ selected, positionClass }) {
  return (
    <div
      className={`absolute left-1/2 z-30 flex -translate-x-1/2 items-center gap-1 ${positionClass}`}
      aria-hidden="true"
    >
      <span className="h-0.5 w-3 bg-[#E2BA6F]" />
      <span
        className={`h-4 w-4 rotate-45 ${
          selected
            ? 'bg-[#F6E28C] shadow-[0_0_8px_rgba(246,226,140,0.45)]'
            : 'border border-[#E2BA6F] bg-[#0B1A30]'
        }`}
      />
      <span className="h-0.5 w-3 bg-[#E2BA6F]" />
    </div>
  )
}

function BottomDiamondAnchor({ selected }) {
  return (
    <div
      className={`absolute -bottom-1 left-1/2 z-30 h-3 w-3 -translate-x-1/2 rotate-45 ${
        selected ? 'bg-[#F6E28C]' : 'border border-[#E2BA6F] bg-[#0B1A30]'
      }`}
      aria-hidden="true"
    />
  )
}

function ProjectCapsule({ project, index, selected, onCardClick, cardRef }) {
  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut', delay: Math.min(index, 5) * 0.06 }}
      className={`relative flex w-[270px] shrink-0 sm:w-[290px] h-[min(62vh,460px)] ${
        selected ? 'z-10 md:scale-105' : 'md:scale-95'
      }`}
    >
      <button
        type="button"
        onClick={() => onCardClick(index, project)}
        aria-label={selected ? `Inspect ${project.title}` : `Center ${project.title}`}
        className="group relative flex w-full cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6E28C]"
      >
        <WingedDiamondCrest selected={selected} positionClass="-top-1" />

        {/* Outer triple-layered capsule shell - glow lives here, not on article */}
        <div
          className={`boon-shell relative flex h-full w-full max-w-[300px] mx-auto flex-1 flex-col overflow-hidden rounded-full bg-[#0B1A30] p-2.5 transition-all duration-300 ${
            selected
              ? 'border-2 border-[#F6E28C] ring-2 ring-[#E2BA6F]/80 shadow-[0_0_42px_rgba(246,226,140,0.34),0_0_80px_rgba(226,186,111,0.16),0_18px_40px_rgba(11,26,48,0.75)]'
              : 'border border-[#E2BA6F]/45 ring-1 ring-[#E2BA6F]/25 shadow-xl'
          }`}
        >
          {/* Upper semicircular arch window */}
          <div className="relative aspect-square w-full overflow-hidden rounded-t-full border border-[#E2BA6F] bg-[#132426]">
            <img
              src={project.images?.[0] ?? project.previewImage}
              alt={`${project.title} preview`}
              draggable={false}
              className="h-full w-full select-none object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B1A30]/5 via-transparent to-[#0B1A30]/20" />
          </div>

          {/* Overlapping center title ribbon */}
          <div
            className={`relative z-20 -mx-5 -my-4 flex items-center justify-between gap-2 px-4 py-2.5 shadow-lg transition-colors duration-300 ${
              selected
                ? 'border-2 border-[#E2BA6F] bg-[#F4EFE6] ring-1 ring-[#F6E28C]/70'
                : 'border border-[#E2BA6F] bg-[#0B1A30]'
            }`}
          >
            <span
              className={`flex-1 pl-6 text-center font-serif text-xl font-bold ${
                selected ? 'text-[#132426]' : 'text-[#F6E28C]'
              }`}
            >
              {project.title}
            </span>
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center border text-xs ${
                selected
                  ? 'border-[#E2BA6F] bg-[#0B1A30] text-[#F6E28C]'
                  : 'border-[#E2BA6F]/70 bg-[#132426] text-[#E2BA6F]'
              }`}
              aria-hidden="true"
            >
              ✦
            </span>
          </div>

          {/* Lower summary panel */}
          <div
            className={`flex min-h-0 flex-1 flex-col items-center justify-between gap-3 rounded-b-full bg-[#0B1A30]/90 px-5 pb-5 pt-5 text-center border ${
              selected ? 'border-[#F6E28C]/75' : 'border-[#E2BA6F]/45'
            }`}
          >
            <p className="line-clamp-4 text-[12.5px] leading-[17px] text-[#F4EFE6]">{project.shortSummary}</p>
            <span
              className={`transition-all duration-300 ${
                selected
                  ? 'px-3.5 py-1 rounded-full bg-gradient-to-r from-[#F6E28C] via-[#E2BA6F] to-[#F6E28C] text-[#132426] font-bold text-[11px] tracking-[0.16em] uppercase border border-[#F4EFE6] shadow-[0_0_16px_rgba(246,226,140,0.55)]'
                  : 'px-3.5 py-1 rounded-full bg-[#132426] text-[#5BD5EB] font-semibold text-[11px] tracking-[0.16em] uppercase border border-[#5BD5EB]/70 shadow-[0_0_12px_rgba(91,213,235,0.25)]'
              }`}
            >
              {project.category}
            </span>
          </div>
        </div>

        <BottomDiamondAnchor selected={selected} />
      </button>
    </motion.article>
  )
}

export default function ProjectsRealm({ realm, onNavigate }) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [inspectedProject, setInspectedProject] = useState(null)
  const trackRef = useRef(null)
  const cardRefs = useRef([])
  const progressRef = useRef(null)
  const targetScrollRef = useRef(0)
  const currentScrollRef = useRef(0)
  const pointerStartRef = useRef(null)
  const dragMovedRef = useRef(false)
  const isDraggingRef = useRef(false)
  const idleTimerRef = useRef(0)
  const lastProgressRef = useRef(-1)

  const nextRealm = REALMS[(REALMS.indexOf(realm) + 1) % REALMS.length]

  const getMaxScroll = useCallback(() => {
    const track = trackRef.current
    return track ? Math.max(0, track.scrollWidth - track.clientWidth) : 0
  }, [])

  const getCardCenterScroll = useCallback(
    (index) => {
      const track = trackRef.current
      const card = cardRefs.current[index]
      if (!track || !card) return 0
      return clamp(card.offsetLeft + card.offsetWidth / 2 - track.clientWidth / 2, 0, getMaxScroll())
    },
    [getMaxScroll],
  )

  const getClosestIndex = useCallback(() => {
    const track = trackRef.current
    if (!track) return 0

    const trackCenter = track.scrollLeft + track.clientWidth / 2
    let closest = 0
    let minDistance = Number.POSITIVE_INFINITY

    cardRefs.current.forEach((card, index) => {
      if (!card) return
      const distance = Math.abs(card.offsetLeft + card.offsetWidth / 2 - trackCenter)
      if (distance < minDistance) {
        minDistance = distance
        closest = index
      }
    })

    return closest
  }, [])

  const scheduleDetent = useCallback(() => {
    window.clearTimeout(idleTimerRef.current)
    idleTimerRef.current = window.setTimeout(() => {
      if (pointerStartRef.current || isDraggingRef.current) return
      targetScrollRef.current = getCardCenterScroll(getClosestIndex())
    }, DETENT_DELAY)
  }, [getCardCenterScroll, getClosestIndex])

  // Single rAF lerp loop: interpolates scroll position, updates the top
  // progress bar and keeps the centered card highlighted.
  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined

    currentScrollRef.current = track.scrollLeft
    targetScrollRef.current = track.scrollLeft

    let frame = 0

    const tick = () => {
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth)
      const target = clamp(targetScrollRef.current, 0, maxScroll)
      const current = currentScrollRef.current
      const next = Math.abs(target - current) < 0.5 ? target : current + (target - current) * LERP_FACTOR

      currentScrollRef.current = next
      if (Math.abs(track.scrollLeft - next) > 0.5) {
        track.scrollLeft = next
      }

      const trackCenter = next + track.clientWidth / 2
      let closest = 0
      let minDistance = Number.POSITIVE_INFINITY

      cardRefs.current.forEach((card, index) => {
        if (!card) return
        const distance = Math.abs(card.offsetLeft + card.offsetWidth / 2 - trackCenter)
        if (distance < minDistance) {
          minDistance = distance
          closest = index
        }
      })

      setSelectedIndex((previous) => (previous === closest ? previous : closest))

      if (progressRef.current) {
        const percent = maxScroll > 0 ? clamp((next / maxScroll) * 100, 2, 100) : 100
        if (Math.abs(percent - lastProgressRef.current) > 0.1) {
          lastProgressRef.current = percent
          progressRef.current.style.width = `${percent}%`
        }
      }

      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  // Non-passive wheel listener so vertical wheel input glides the track.
  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined

    const handleWheel = (event) => {
      event.preventDefault()
      window.clearTimeout(idleTimerRef.current)
      targetScrollRef.current = clamp(
        targetScrollRef.current + event.deltaY + event.deltaX,
        0,
        getMaxScroll(),
      )
      scheduleDetent()
    }

    track.addEventListener('wheel', handleWheel, { passive: false })
    return () => track.removeEventListener('wheel', handleWheel)
  }, [getMaxScroll, scheduleDetent])

  // Window-level drag tracking keeps clicks intact (no pointer capture) while
  // still allowing pointer drags that travel outside the track.
  useEffect(() => {
    const handlePointerMove = (event) => {
      const start = pointerStartRef.current
      if (!start) return

      const deltaX = event.clientX - start.x
      if (!dragMovedRef.current && Math.abs(deltaX) < DRAG_THRESHOLD) return

      dragMovedRef.current = true
      isDraggingRef.current = true
      targetScrollRef.current = clamp(start.scroll - deltaX, 0, getMaxScroll())
    }

    const handlePointerUp = () => {
      if (!pointerStartRef.current) return
      pointerStartRef.current = null

      if (isDraggingRef.current) {
        isDraggingRef.current = false
        scheduleDetent()
      }
    }

    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerup', handlePointerUp)
    window.addEventListener('pointercancel', handlePointerUp)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', handlePointerUp)
      window.removeEventListener('pointercancel', handlePointerUp)
      window.clearTimeout(idleTimerRef.current)
    }
  }, [getMaxScroll, scheduleDetent])

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    pointerStartRef.current = { x: event.clientX, scroll: targetScrollRef.current }
    dragMovedRef.current = false
    window.clearTimeout(idleTimerRef.current)
  }

  const handleClickCapture = (event) => {
    if (!dragMovedRef.current) return
    event.preventDefault()
    event.stopPropagation()
    dragMovedRef.current = false
  }

  const handleCardClick = (index, project) => {
    if (dragMovedRef.current) return

    if (index === selectedIndex) {
      setInspectedProject(project)
      return
    }

    targetScrollRef.current = getCardCenterScroll(index)
    scheduleDetent()
  }

  const handleProgressClick = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    if (rect.width <= 0) return
    const ratio = clamp((event.clientX - rect.left) / rect.width, 0, 1)
    const index = Math.round(ratio * (PROJECTS.length - 1))
    targetScrollRef.current = getCardCenterScroll(index)
    scheduleDetent()
  }

  return (
    <div className="relative w-screen h-screen overflow-hidden flex flex-col justify-between select-none bg-[#0B1A30]">
      {/* Softly blurred nocturnal artwork backdrop */}
      <img
        src={projectsBg}
        alt=""
        aria-hidden="true"
        className="fixed inset-0 z-0 h-full w-full scale-[1.02] object-cover blur-[1.5px] pointer-events-none select-none"
      />
      <div aria-hidden="true" className="fixed inset-0 z-0 bg-[#0B1A30]/55 pointer-events-none" />

      {/* Astral spotlight behind the centered capsule */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[1] h-[78vh] bg-[radial-gradient(ellipse_34%_65%_at_50%_46%,rgba(91,213,235,0.16)_0%,rgba(246,226,140,0.08)_45%,transparent_75%)]"
      />

      {/* Subtle starlight dust */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 12% 18%, rgba(246,226,140,0.35) 0 1px, transparent 1px), radial-gradient(circle at 78% 22%, rgba(91,213,235,0.25) 0 1px, transparent 1px), radial-gradient(circle at 32% 72%, rgba(246,226,140,0.22) 0 1px, transparent 1px), radial-gradient(circle at 86% 68%, rgba(246,226,140,0.28) 0 1px, transparent 1px)',
          backgroundSize: '100% 100%',
        }}
      />

      <RealmHud
        realm={realm}
        nextRealm={nextRealm}
        onBack={() => onNavigate('map')}
        onNext={() => onNavigate(nextRealm.id)}
      />

      {/* Top progress scrubber */}
      <div className="relative z-20 flex shrink-0 justify-center pt-20 sm:pt-24">
        <button
          type="button"
          onClick={handleProgressClick}
          aria-label="Scroll through projects"
          className="w-56 sm:w-72 mx-auto mt-2 mb-1 z-20 h-1.5 rounded-full bg-[#F4EFE6]/15 border border-[#E2BA6F]/35 overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6E28C]"
        >
          <span
            ref={progressRef}
            className="block h-full rounded-full bg-gradient-to-r from-[#E2BA6F] via-[#F6E28C] to-[#5BD5EB]"
            style={{ width: '0%' }}
          />
        </button>
      </div>

      {/* Capsule stage */}
      <div className="relative z-10 flex min-h-0 flex-1 items-center">
        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onClickCapture={handleClickCapture}
          className="relative flex flex-nowrap items-center gap-6 overflow-x-auto overflow-y-hidden px-[calc(50vw-135px)] py-2 touch-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-8 sm:px-[calc(50vw-145px)] cursor-grab active:cursor-grabbing"
        >
          {PROJECTS.map((project, index) => (
            <ProjectCapsule
              key={project.id}
              project={project}
              index={index}
              selected={selectedIndex === index}
              onCardClick={handleCardClick}
              cardRef={(el) => {
                cardRefs.current[index] = el
              }}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {inspectedProject && (
          <ProjectDetailModal
            key={inspectedProject.id}
            project={inspectedProject}
            projects={PROJECTS}
            onSelectProject={setInspectedProject}
            onClose={() => setInspectedProject(null)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
