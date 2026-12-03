import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { PROJECTS, REALMS, WORKSHOP_CERTIFICATES } from '../data/portfolioData'
import projectsBg from '../assets/Projects/bg-project.jpeg'
import compassBadgeImg from '../assets/designs/compass-1.jpeg'
import compassBadgeAltImg from '../assets/designs/compass-2.jpeg'
import ProjectDetailModal from './ProjectDetailModal'
import RealmHud from './RealmHud'

const LERP_FACTOR = 0.12
const DRAG_THRESHOLD = 6
const DETENT_DELAY = 220

const COMPASS_BADGES = [compassBadgeImg, compassBadgeAltImg]
const pickCompassBadge = (index) => COMPASS_BADGES[Math.abs(index) % COMPASS_BADGES.length]

const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

const readMaxScroll = (track) => (track ? Math.max(0, track.scrollWidth - track.clientWidth) : 0)

const findNearestIndex = (track, cards) => {
  if (!track) return 0

  const trackCenter = track.scrollLeft + track.clientWidth / 2
  let nearest = 0
  let minDistance = Number.POSITIVE_INFINITY

  cards.forEach((card, index) => {
    if (!card) return
    const distance = Math.abs(card.offsetLeft + card.offsetWidth / 2 - trackCenter)
    if (distance < minDistance) {
      minDistance = distance
      nearest = index
    }
  })

  return nearest
}

const readCardCenterScroll = (track, cards, index) => {
  const card = cards[index]
  if (!track || !card) return 0
  return clamp(card.offsetLeft + card.offsetWidth / 2 - track.clientWidth / 2, 0, readMaxScroll(track))
}

function CompassCrest({ selected, positionClass, compassSrc }) {
  return (
    <div
      className={`absolute left-1/2 z-30 flex -translate-x-1/2 items-center ${positionClass}`}
      aria-hidden="true"
    >
      <span
        className={`flex h-5 w-5 items-center justify-center overflow-hidden rounded-full border bg-[#0B1A30] ${
          selected ? 'border-[#F6E28C] shadow-[0_0_8px_rgba(246,226,140,0.45)]' : 'border-[#E2BA6F]'
        }`}
      >
        <img
          src={compassSrc}
          alt=""
          className="h-full w-full object-cover mix-blend-lighten scale-110 [mask-image:radial-gradient(circle,black_62%,transparent_95%)]"
        />
      </span>
    </div>
  )
}

function ProjectCapsule({ project, index, selected, onCardClick, cardRef }) {
  const compassSrc = pickCompassBadge(index)

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut', delay: Math.min(index, 5) * 0.06 }}
      className={`relative flex w-[260px] shrink-0 sm:w-[276px] h-[min(56vh,430px)] transition-transform duration-300 hover:-translate-y-1.5 ${
        selected ? 'z-10 scale-[1.04] -translate-y-1' : 'md:scale-95'
      }`}
    >
      <button
        type="button"
        onClick={() => onCardClick(index, project)}
        aria-label={selected ? `Inspect ${project.title}` : `Center ${project.title}`}
        className="group relative flex w-full cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6E28C]"
      >
        <CompassCrest selected={selected} positionClass="-top-1" compassSrc={compassSrc} />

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
              className={`flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full border ${
                selected ? 'border-[#E2BA6F] bg-[#0B1A30]' : 'border-[#E2BA6F]/70 bg-[#0B1A30]'
              }`}
              aria-hidden="true"
            >
              <img
                src={compassSrc}
                alt=""
                className="h-full w-full object-cover mix-blend-lighten scale-110 [mask-image:radial-gradient(circle,black_62%,transparent_95%)]"
              />
            </span>
          </div>

          {/* Lower summary panel */}
          <div
            className={`flex min-h-0 flex-1 flex-col items-center justify-between gap-2.5 rounded-b-full bg-[#0B1A30]/90 px-5 pb-5 pt-6 text-center border ${
              selected ? 'border-[#F6E28C]/75' : 'border-[#E2BA6F]/45'
            }`}
          >
            <p className="line-clamp-3 text-[12.5px] leading-[17px] text-[#F4EFE6]">{project.shortSummary}</p>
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
      </button>
    </motion.article>
  )
}

function CertificateCard({ certificate, onOpen }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(certificate)}
      aria-label={`Enlarge ${certificate.eventTitle} certificate`}
      className="bg-[#132426]/90 backdrop-blur-md border border-[#E2BA6F]/75 hover:border-[#F6E28C] rounded-xl p-4 shadow-xl flex flex-col gap-3 transition cursor-pointer"
    >
      <img
        src={certificate.image}
        alt={`${certificate.eventTitle} certificate`}
        draggable={false}
        className="aspect-[4/3] w-full object-contain bg-[#0B1A30] rounded-lg border border-[#E2BA6F]/40"
      />
      <span className="block font-serif font-semibold text-lg text-[#F6E28C] text-center">
        {certificate.eventTitle}
      </span>
    </button>
  )
}

export default function ProjectsRealm({ realm, onNavigate }) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [inspectedProject, setInspectedProject] = useState(null)
  const [activeCertificate, setActiveCertificate] = useState(null)
  const stageRef = useRef(null)
  const trackRef = useRef(null)
  const cardRefs = useRef([])
  const progressRef = useRef(null)
  const targetScrollRef = useRef(0)
  const currentScrollRef = useRef(0)
  const selectedIndexRef = useRef(0)
  const pointerStartRef = useRef(null)
  const dragMovedRef = useRef(false)
  const isDraggingRef = useRef(false)
  const idleTimerRef = useRef(0)
  const lastProgressRef = useRef(-1)

  const nextRealm = REALMS[(REALMS.indexOf(realm) + 1) % REALMS.length]

  // The rAF loop is created once and never depends on React state, so hover and
  // selection changes can never restart or reset the scroll animation.
  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined

    currentScrollRef.current = track.scrollLeft
    targetScrollRef.current = track.scrollLeft

    let frame = 0

    const tick = () => {
      const maxScroll = readMaxScroll(track)
      const target = clamp(targetScrollRef.current, 0, maxScroll)
      const current = currentScrollRef.current
      const next = Math.abs(target - current) < 0.5 ? target : current + (target - current) * LERP_FACTOR

      currentScrollRef.current = next
      if (Math.abs(track.scrollLeft - next) > 0.5) {
        track.scrollLeft = next
      }

      const nearest = findNearestIndex(track, cardRefs.current)
      if (nearest !== selectedIndexRef.current) {
        selectedIndexRef.current = nearest
        setSelectedIndex(nearest)
      }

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

  // Wheel handling lives on the stage container (never on cards), so hovering a
  // card cannot interrupt the scroll. The listener is attached once.
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return undefined

    const scheduleDetent = () => {
      window.clearTimeout(idleTimerRef.current)
      idleTimerRef.current = window.setTimeout(() => {
        const track = trackRef.current
        if (!track || pointerStartRef.current || isDraggingRef.current) return
        targetScrollRef.current = readCardCenterScroll(
          track,
          cardRefs.current,
          findNearestIndex(track, cardRefs.current),
        )
      }, DETENT_DELAY)
    }

    const handleWheel = (event) => {
      const track = trackRef.current
      if (!track) return

      // Vertical wheel is reserved for page scrolling so the workshops section
      // below is reachable. Only horizontal intent drives the capsule track.
      const isHorizontal = event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)
      if (!isHorizontal) return

      event.preventDefault()
      const delta = event.shiftKey ? event.deltaY : event.deltaX
      targetScrollRef.current = clamp(targetScrollRef.current + delta, 0, readMaxScroll(track))
      scheduleDetent()
    }

    stage.addEventListener('wheel', handleWheel, { passive: false })
    return () => stage.removeEventListener('wheel', handleWheel)
  }, [])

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

      const track = trackRef.current
      if (track) {
        targetScrollRef.current = clamp(start.scroll - deltaX, 0, readMaxScroll(track))
      }
    }

    const handlePointerUp = () => {
      if (!pointerStartRef.current) return
      pointerStartRef.current = null
      if (!isDraggingRef.current) return

      isDraggingRef.current = false
      window.clearTimeout(idleTimerRef.current)
      idleTimerRef.current = window.setTimeout(() => {
        const track = trackRef.current
        if (!track || pointerStartRef.current || isDraggingRef.current) return
        targetScrollRef.current = readCardCenterScroll(
          track,
          cardRefs.current,
          findNearestIndex(track, cardRefs.current),
        )
      }, DETENT_DELAY)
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
  }, [])

  // Esc closes the certificate preview without disturbing the active project.
  useEffect(() => {
    if (!activeCertificate) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setActiveCertificate(null)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeCertificate])

  const commitSelectedIndex = (index) => {
    if (selectedIndexRef.current === index) return
    selectedIndexRef.current = index
    setSelectedIndex(index)
  }

  const scrollToCard = (index) => {
    const clamped = clamp(index, 0, PROJECTS.length - 1)
    commitSelectedIndex(clamped)

    const track = trackRef.current
    if (!track) return
    targetScrollRef.current = readCardCenterScroll(track, cardRefs.current, clamped)
  }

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

    if (index === selectedIndexRef.current) {
      setInspectedProject(project)
      return
    }

    scrollToCard(index)
  }

  const handleProgressClick = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    if (rect.width <= 0) return
    const ratio = clamp((event.clientX - rect.left) / rect.width, 0, 1)
    scrollToCard(Math.round(ratio * (PROJECTS.length - 1)))
  }

  return (
    <div className="relative w-full min-h-screen overflow-y-auto overflow-x-hidden bg-[#0B1A30]">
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

      {/* ---------- Top: capsule project gallery ---------- */}
      <section className="relative z-10 flex min-h-screen flex-col justify-between">
        <RealmHud
          realm={realm}
          nextRealm={nextRealm}
          onBack={() => onNavigate('map')}
          onNext={() => onNavigate(nextRealm.id)}
        />

        {/* Top progress scrubber */}
        <div className="relative z-20 flex shrink-0 justify-center pt-20">
          <button
            type="button"
            onClick={handleProgressClick}
            aria-label="Scroll through projects"
            className="w-56 sm:w-72 mx-auto mt-1.5 mb-0 z-20 h-1.5 rounded-full bg-[#F4EFE6]/15 border border-[#E2BA6F]/35 overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6E28C]"
          >
            <span
              ref={progressRef}
              className="block h-full rounded-full bg-gradient-to-r from-[#E2BA6F] via-[#F6E28C] to-[#5BD5EB]"
              style={{ width: '0%' }}
            />
          </button>
        </div>

        {/* Capsule stage */}
        <div ref={stageRef} className="relative z-10 flex min-h-0 flex-1 items-center">
          <div
            ref={trackRef}
            onPointerDown={handlePointerDown}
            onClickCapture={handleClickCapture}
            className="relative flex flex-nowrap items-center gap-6 overflow-x-auto overflow-y-hidden px-[calc(50vw-130px)] py-10 touch-pan-y [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-8 sm:px-[calc(50vw-138px)] sm:py-12 cursor-grab active:cursor-grabbing"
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

        {/* Scroll cue into the workshops archive */}
        <div className="relative z-20 flex shrink-0 justify-center pb-7 pt-2">
          <button
            type="button"
            onClick={() =>
              document
                .getElementById('workshops-certificates')
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }
            className="group inline-flex cursor-pointer flex-col items-center gap-1.5 font-sans text-[10px] uppercase tracking-[0.22em] text-[#E2BA6F]/85 transition-colors hover:text-[#F6E28C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6E28C]"
          >
            <span>↓ Scroll for Workshops &amp; Certificates</span>
            <span
              aria-hidden="true"
              className="h-5 w-px bg-gradient-to-b from-[#F6E28C]/80 to-transparent transition-colors group-hover:from-[#F6E28C]"
            />
          </button>
        </div>
      </section>

      {/* ---------- Lower: workshops & course certificates ---------- */}
      <section
        id="workshops-certificates"
        className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-20"
      >
        <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#F6E28C] text-center mb-2">
          Workshops &amp; Certificates
        </h2>
        <div className="mx-auto h-px w-24 bg-gradient-to-r from-transparent via-[#E2BA6F] to-transparent" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {WORKSHOP_CERTIFICATES.map((certificate) => (
            <CertificateCard
              key={certificate.id}
              certificate={certificate}
              onOpen={setActiveCertificate}
            />
          ))}
        </div>
      </section>

      <AnimatePresence>
        {inspectedProject && (
          <ProjectDetailModal
            project={inspectedProject}
            projects={PROJECTS}
            onSelectProject={setInspectedProject}
            onClose={() => setInspectedProject(null)}
          />
        )}
      </AnimatePresence>

      {/* Certificate lightbox */}
      <AnimatePresence>
        {activeCertificate && (
          <motion.div
            key={activeCertificate.id}
            className="fixed inset-0 z-50 bg-[#0B1A30]/90 backdrop-blur-md flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onClick={() => setActiveCertificate(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeCertificate.eventTitle} certificate preview`}
          >
            <button
              type="button"
              onClick={() => setActiveCertificate(null)}
              className="absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E2BA6F]/60 bg-[#0B1A30]/80 text-2xl text-[#F6E28C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C]"
              aria-label="Close certificate preview"
            >
              ×
            </button>
            <div
              className="flex max-h-full flex-col items-center gap-4"
              onClick={(event) => event.stopPropagation()}
            >
              <motion.img
                src={activeCertificate.image}
                alt={`${activeCertificate.eventTitle} certificate`}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="max-h-[82vh] max-w-[94vw] rounded-lg border border-[#E2BA6F] bg-[#0B1A30] object-contain shadow-2xl"
              />
              <p className="font-serif text-xl font-semibold text-[#F6E28C] text-center">
                {activeCertificate.eventTitle}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
