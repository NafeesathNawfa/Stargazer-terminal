import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { PROJECTS, WORKSHOP_CERTIFICATES } from '../data/portfolioData'
import projectsBg from '../assets/Projects/bg-project.jpeg'
import compassBadgeImg from '../assets/designs/compass-1.jpeg'
import compassBadgeAltImg from '../assets/designs/compass-2.jpeg'
import ProjectDetailModal from './ProjectDetailModal'
import RealmHeader from './RealmHeader'

const WHEEL_COOLDOWN_MS = 260
const WHEEL_DELTA_THRESHOLD = 14
const PAN_SWIPE_THRESHOLD = 45

const COMPASS_BADGES = [compassBadgeImg, compassBadgeAltImg]
const pickCompassBadge = (index) => COMPASS_BADGES[Math.abs(index) % COMPASS_BADGES.length]

const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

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

function ProjectCapsule({ project, index, selected, onCardClick }) {
  const compassSrc = pickCompassBadge(index)

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut', delay: Math.min(index, 5) * 0.06 }}
      className={`relative flex w-[252px] shrink-0 sm:w-[280px] h-[395px] sm:h-[430px] translate-y-0 transition-all duration-300 ${
        selected ? 'z-10 scale-[1.03] opacity-100' : 'scale-[0.96] opacity-80 hover:opacity-95'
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
          className={`boon-shell relative flex h-full w-full max-w-[300px] mx-auto flex-1 flex-col overflow-hidden rounded-t-full rounded-b-[120px] sm:rounded-b-[130px] bg-[#0B1A30] p-2.5 transition-all duration-300 ${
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
            className={`relative z-20 -mx-3 -my-4 flex items-center justify-between gap-2 px-3 py-2 shadow-lg transition-colors duration-300 sm:-mx-5 sm:px-4 sm:py-2.5 ${
              selected
                ? 'border-2 border-[#E2BA6F] bg-[#F4EFE6] ring-1 ring-[#F6E28C]/70'
                : 'border border-[#E2BA6F] bg-[#0B1A30]'
            }`}
          >
            <span
              className={`flex-1 pl-4 text-center font-serif text-lg font-bold sm:pl-6 sm:text-xl ${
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

          {/* Lower badge panel — sculpted arch-shield bottom */}
          <div
            className={`flex min-h-0 flex-1 flex-col items-center justify-center rounded-b-[110px] sm:rounded-b-[120px] bg-[#0B1A30]/90 px-5 pt-6 pb-7 text-center border ${
              selected ? 'border-[#F6E28C]/75' : 'border-[#E2BA6F]/45'
            }`}
          >
            {project.featuredHighlight ? (
              <span className="inline-flex items-center justify-center text-center max-w-[195px] sm:max-w-[215px] px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-bold leading-snug whitespace-normal break-words uppercase tracking-wide bg-[#F6E28C] text-[#0B1A30] border-2 border-[#5BD5EB] shadow-[0_0_16px_rgba(246,226,140,0.5)]">
                ★ {project.featuredHighlight}
              </span>
            ) : (
              <span
                className={`inline-flex items-center justify-center text-center max-w-[195px] sm:max-w-[215px] px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-bold leading-snug whitespace-normal break-words uppercase tracking-[0.12em] transition-all duration-300 ${
                  selected
                    ? 'border border-[#F4EFE6] bg-gradient-to-r from-[#F6E28C] via-[#E2BA6F] to-[#F6E28C] text-[#132426] shadow-[0_0_16px_rgba(246,226,140,0.55)]'
                    : 'border border-[#5BD5EB]/70 bg-[#132426] font-semibold text-[#5BD5EB] shadow-[0_0_12px_rgba(91,213,235,0.25)]'
                }`}
              >
                {project.category}
              </span>
            )}
          </div>
        </div>
      </button>
    </motion.article>
  )
}

function CertificateOrnamentalFrame() {
  const uid = useId()
  const iceTL = `${uid}-iceTL`
  const iceTop = `${uid}-iceTop`
  const iceSide = `${uid}-iceSide`

  return (
    <div className="pointer-events-none absolute inset-[14px] z-10" aria-hidden="true">
      {/* Outer & Inner hairline frame */}
      <div className="absolute inset-0 rounded-[6px] border-[2px] border-[#7cc4fa]/85" />
      <div className="absolute inset-[8px] rounded-[4px] border border-[#5ba3e0]/55" />

      {/* Top-Left Corner Bracket & Sparkle */}
      <svg className="absolute -left-[6px] -top-[6px] h-[72px] w-[72px]" viewBox="0 0 76 76" fill="none">
        <defs>
          <linearGradient id={iceTL} x1="0" y1="0" x2="76" y2="76" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#e2f3ff" />
            <stop offset="50%" stopColor="#7cc4fa" />
            <stop offset="100%" stopColor="#3f7ec2" />
          </linearGradient>
        </defs>
        <path d="M6 66 V22 L22 6 H66" stroke={`url(#${iceTL})`} strokeWidth="2.5" strokeLinecap="square" />
        <path d="M14 60 V26 L26 14 H60" stroke={`url(#${iceTL})`} strokeWidth="1.5" strokeOpacity="0.85" />
        <path d="M6 38 L14 30 M38 6 L30 14" stroke={`url(#${iceTL})`} strokeWidth="2" />
        <path d="M36 32 L38.5 37.5 L44 40 L38.5 42.5 L36 48 L33.5 42.5 L28 40 L33.5 37.5 Z" fill="#9fd4ff" fillOpacity="0.85" />
      </svg>

      {/* Top-Right Corner Bracket & Sparkle */}
      <svg className="absolute -right-[6px] -top-[6px] h-[72px] w-[72px]" viewBox="0 0 76 76" fill="none">
        <path d="M70 66 V22 L54 6 H10" stroke={`url(#${iceTL})`} strokeWidth="2.5" strokeLinecap="square" />
        <path d="M62 60 V26 L50 14 H16" stroke={`url(#${iceTL})`} strokeWidth="1.5" strokeOpacity="0.85" />
        <path d="M70 38 L62 30 M38 6 L46 14" stroke={`url(#${iceTL})`} strokeWidth="2" />
        <path d="M40 32 L42.5 37.5 L48 40 L42.5 42.5 L40 48 L37.5 42.5 L32 40 L37.5 37.5 Z" fill="#9fd4ff" fillOpacity="0.85" />
      </svg>

      {/* Bottom-Left Corner Bracket & Sparkle */}
      <svg className="absolute -bottom-[6px] -left-[6px] h-[72px] w-[72px]" viewBox="0 0 76 76" fill="none">
        <path d="M6 10 V54 L22 70 H66" stroke={`url(#${iceTL})`} strokeWidth="2.5" strokeLinecap="square" />
        <path d="M14 16 V50 L26 62 H60" stroke={`url(#${iceTL})`} strokeWidth="1.5" strokeOpacity="0.85" />
        <path d="M6 38 L14 46 M38 70 L30 62" stroke={`url(#${iceTL})`} strokeWidth="2" />
        <path d="M36 28 L38.5 33.5 L44 36 L38.5 38.5 L36 44 L33.5 38.5 L28 36 L33.5 33.5 Z" fill="#9fd4ff" fillOpacity="0.85" />
      </svg>

      {/* Bottom-Right Corner Bracket & Sparkle */}
      <svg className="absolute -bottom-[6px] -right-[6px] h-[72px] w-[72px]" viewBox="0 0 76 76" fill="none">
        <path d="M70 10 V54 L54 70 H10" stroke={`url(#${iceTL})`} strokeWidth="2.5" strokeLinecap="square" />
        <path d="M62 16 V50 L50 62 H16" stroke={`url(#${iceTL})`} strokeWidth="1.5" strokeOpacity="0.85" />
        <path d="M70 38 L62 46 M38 70 L46 62" stroke={`url(#${iceTL})`} strokeWidth="2" />
        <path d="M40 28 L42.5 33.5 L48 36 L42.5 38.5 L40 44 L37.5 38.5 L32 36 L37.5 33.5 Z" fill="#9fd4ff" fillOpacity="0.85" />
      </svg>

      {/* Top Center Greek-Key Spiral & Arch Flourish */}
      <svg className="absolute -top-[10px] left-1/2 h-[42px] w-[78%] max-w-[300px] -translate-x-1/2" viewBox="0 0 340 44" fill="none">
        <defs>
          <linearGradient id={iceTop} x1="0" y1="0" x2="340" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#5ba3e0" />
            <stop offset="50%" stopColor="#e2f3ff" />
            <stop offset="100%" stopColor="#5ba3e0" />
          </linearGradient>
        </defs>
        <path d="M12 14 C48 26, 84 26, 118 12" stroke={`url(#${iceTop})`} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M328 14 C292 26, 256 26, 222 12" stroke={`url(#${iceTop})`} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M118 12 H142 V30 H126 V20 H134" stroke={`url(#${iceTop})`} strokeWidth="2.8" strokeLinecap="square" />
        <path d="M222 12 H198 V30 H214 V20 H206" stroke={`url(#${iceTop})`} strokeWidth="2.8" strokeLinecap="square" />
        <path d="M170 6 L176 14 L170 22 L164 14 Z" fill="#e2f3ff" stroke="#5ba3e0" strokeWidth="1" />
      </svg>

      {/* Bottom Center Greek-Key Spiral & Arch Flourish */}
      <svg className="absolute -bottom-[10px] left-1/2 h-[42px] w-[78%] max-w-[300px] -translate-x-1/2" viewBox="0 0 340 44" fill="none">
        <path d="M12 30 C48 18, 84 18, 118 32" stroke={`url(#${iceTop})`} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M328 30 C292 18, 256 18, 222 32" stroke={`url(#${iceTop})`} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M118 32 H142 V14 H126 V24 H134" stroke={`url(#${iceTop})`} strokeWidth="2.8" strokeLinecap="square" />
        <path d="M222 32 H198 V14 H214 V24 H206" stroke={`url(#${iceTop})`} strokeWidth="2.8" strokeLinecap="square" />
        <path d="M170 22 L176 30 L170 38 L164 30 Z" fill="#e2f3ff" stroke="#5ba3e0" strokeWidth="1" />
      </svg>

      {/* Left Side Crescent Bracket */}
      <svg className="absolute -left-[10px] top-1/2 h-[65%] max-h-[180px] w-[32px] -translate-y-1/2" viewBox="0 0 34 220" fill="none">
        <defs>
          <linearGradient id={iceSide} x1="0" y1="0" x2="0" y2="220" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#5ba3e0" />
            <stop offset="50%" stopColor="#e2f3ff" />
            <stop offset="100%" stopColor="#5ba3e0" />
          </linearGradient>
        </defs>
        <path d="M10 10 L22 34 V82 C30 98, 30 122, 22 138 V186 L10 210" stroke={`url(#${iceSide})`} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M10 46 L18 56 M10 174 L18 164" stroke={`url(#${iceSide})`} strokeWidth="2" />
        <circle cx="14" cy="110" r="3" fill="#e2f3ff" />
      </svg>

      {/* Right Side Crescent Bracket */}
      <svg className="absolute -right-[10px] top-1/2 h-[65%] max-h-[180px] w-[32px] -translate-y-1/2" viewBox="0 0 34 220" fill="none">
        <path d="M24 10 L12 34 V82 C4 98, 4 122, 12 138 V186 L24 210" stroke={`url(#${iceSide})`} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M24 46 L16 56 M24 174 L16 164" stroke={`url(#${iceSide})`} strokeWidth="2" />
        <circle cx="20" cy="110" r="3" fill="#e2f3ff" />
      </svg>
    </div>
  )
}

function CertificateCard({ certificate, onOpen }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(certificate)}
      aria-label={`Enlarge ${certificate.eventTitle} certificate`}
      style={{
        background:
          'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(116, 185, 255, 0.06) 0%, transparent 60%), radial-gradient(ellipse 80% 60% at 50% 100%, rgba(74, 144, 226, 0.05) 0%, transparent 60%), linear-gradient(180deg, #0b0e14 0%, #07090d 50%, #0a0d13 100%)',
      }}
      className="group relative w-full cursor-pointer overflow-hidden rounded-[20px] p-5 shadow-2xl transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7cc4fa]"
    >
      <CertificateOrnamentalFrame />
      <div className="relative z-0 flex flex-col items-center gap-3 p-3 sm:p-4">
        <img
          src={certificate.image}
          alt={`${certificate.eventTitle} certificate`}
          draggable={false}
          className="aspect-[16/10] w-full rounded-[6px] bg-[#0B1A30]/70 object-contain"
        />
        <span className="block text-center font-serif text-base font-semibold text-[#F6E28C] sm:text-lg">
          {certificate.eventTitle}
        </span>
      </div>
    </button>
  )
}

export default function ProjectsRealm({ onNavigate }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [inspectedProject, setInspectedProject] = useState(null)
  const [selectedCertIndex, setSelectedCertIndex] = useState(null)
  const [isDesktopCard, setIsDesktopCard] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 640px)').matches : true,
  )

  const activeCertificate =
    selectedCertIndex !== null ? WORKSHOP_CERTIFICATES[selectedCertIndex] ?? null : null

  const heroRef = useRef(null)
  const activeIndexRef = useRef(0)
  const wheelLockRef = useRef(false)
  const wheelTimerRef = useRef(0)
  const panMovedRef = useRef(false)
  const modalOpenRef = useRef(false)

  useEffect(() => {
    activeIndexRef.current = activeIndex
  }, [activeIndex])

  useEffect(() => {
    modalOpenRef.current = Boolean(inspectedProject || selectedCertIndex !== null)
  }, [inspectedProject, selectedCertIndex])

  useEffect(() => {
    const media = window.matchMedia('(min-width: 640px)')
    const sync = () => setIsDesktopCard(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  // Wheel & trackpad navigation on the top Projects hero section:
  // steps cleanly through the 5 projects with a 260ms cooldown, then hands off
  // to native vertical scrolling once the last project is reached.
  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return undefined

    const lockWheel = () => {
      wheelLockRef.current = true
      window.clearTimeout(wheelTimerRef.current)
      wheelTimerRef.current = window.setTimeout(() => {
        wheelLockRef.current = false
      }, WHEEL_COOLDOWN_MS)
    }

    const handleWheel = (event) => {
      if (modalOpenRef.current) return

      const isHorizontal = event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)
      const delta = isHorizontal ? (event.shiftKey ? event.deltaY : event.deltaX) : event.deltaY

      if (isHorizontal) {
        event.preventDefault()
        if (Math.abs(delta) <= WHEEL_DELTA_THRESHOLD || wheelLockRef.current) return
        const direction = delta > 0 ? 1 : -1
        setActiveIndex((i) => clamp(i + direction, 0, PROJECTS.length - 1))
        lockWheel()
        return
      }

      if (delta > 0) {
        if (window.scrollY <= 12 && activeIndexRef.current < PROJECTS.length - 1) {
          event.preventDefault()
          if (Math.abs(delta) <= WHEEL_DELTA_THRESHOLD || wheelLockRef.current) return
          setActiveIndex((i) => Math.min(PROJECTS.length - 1, i + 1))
          lockWheel()
        }
        return
      }

      if (delta < 0) {
        if (window.scrollY > 12) return
        if (activeIndexRef.current > 0) {
          event.preventDefault()
          if (Math.abs(delta) <= WHEEL_DELTA_THRESHOLD || wheelLockRef.current) return
          setActiveIndex((i) => Math.max(0, i - 1))
          lockWheel()
        }
      }
    }

    hero.addEventListener('wheel', handleWheel, { passive: false })
    return () => {
      hero.removeEventListener('wheel', handleWheel)
      window.clearTimeout(wheelTimerRef.current)
    }
  }, [])

  // Keyboard navigation (ArrowLeft / ArrowRight) for projects and certificate lightbox.
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (selectedCertIndex !== null) {
        if (event.key === 'Escape') {
          setSelectedCertIndex(null)
        } else if (event.key === 'ArrowRight') {
          event.preventDefault()
          setSelectedCertIndex((i) => (i + 1) % WORKSHOP_CERTIFICATES.length)
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault()
          setSelectedCertIndex((i) => (i - 1 + WORKSHOP_CERTIFICATES.length) % WORKSHOP_CERTIFICATES.length)
        }
        return
      }
      if (modalOpenRef.current) return

      if (event.key === 'ArrowRight') {
        event.preventDefault()
        setActiveIndex((i) => Math.min(PROJECTS.length - 1, i + 1))
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        setActiveIndex((i) => Math.max(0, i - 1))
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedCertIndex])

  const cardWidth = isDesktopCard ? 280 : 252
  const cardGap = isDesktopCard ? 32 : 24
  const stride = cardWidth + cardGap
  const trackX = -(activeIndex * stride + cardWidth / 2)
  const progressPercent = ((activeIndex + 1) / PROJECTS.length) * 100

  const handlePanStart = () => {
    panMovedRef.current = false
  }

  const handlePan = (_, info) => {
    if (Math.abs(info.offset.x) > 8) {
      panMovedRef.current = true
    }
  }

  const handlePanEnd = (_, info) => {
    if (info.offset.x < -PAN_SWIPE_THRESHOLD) {
      setActiveIndex((i) => Math.min(PROJECTS.length - 1, i + 1))
    } else if (info.offset.x > PAN_SWIPE_THRESHOLD) {
      setActiveIndex((i) => Math.max(0, i - 1))
    }
    window.setTimeout(() => {
      panMovedRef.current = false
    }, 0)
  }

  const handleCardClick = (index, project) => {
    if (panMovedRef.current) return
    if (index === activeIndex) {
      setInspectedProject(project)
      return
    }
    setActiveIndex(index)
  }

  const handleProgressClick = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    if (rect.width <= 0) return
    const ratio = clamp((event.clientX - rect.left) / rect.width, 0, 1)
    setActiveIndex(Math.round(ratio * (PROJECTS.length - 1)))
  }

  const scrollToWorkshops = () => {
    document
      .getElementById('workshops-section')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="relative min-h-[100dvh] w-full max-w-full overflow-x-hidden bg-[#0B1A30] select-none">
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
      <section
        ref={heroRef}
        className="relative z-10 flex min-h-[100dvh] flex-col justify-between p-3 sm:p-6 lg:p-8"
      >
        <RealmHeader
          activeRealm="projects"
          title="Projects • Forged Realms"
          onNavigate={onNavigate}
          onClose={() => onNavigate('map')}
          closeLabel="Close Projects"
        />

        {/* Top progress scrubber */}
        <div className="relative z-20 flex shrink-0 justify-center pt-3">
          <button
            type="button"
            onClick={handleProgressClick}
            aria-label="Scroll through projects"
            className="h-1.5 w-56 cursor-pointer overflow-hidden rounded-full border border-[#E2BA6F]/35 bg-[#F4EFE6]/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6E28C] sm:w-72"
          >
            <motion.span
              className="block h-full rounded-full bg-gradient-to-r from-[#E2BA6F] via-[#F6E28C] to-[#5BD5EB]"
              animate={{ width: `${progressPercent}%` }}
              transition={{ type: 'spring', stiffness: 280, damping: 30, mass: 0.85 }}
            />
          </button>
        </div>

        {/* Flat, GPU-accelerated horizontal capsule stage */}
        <div className="relative z-10 flex min-h-0 w-full max-w-full flex-1 items-center overflow-hidden py-4 sm:py-6">
          <button
            type="button"
            onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
            disabled={activeIndex === 0}
            aria-label="Previous project"
            className="absolute left-2 sm:left-6 md:left-10 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#0B1A30]/92 text-[#F6E28C] border-2 border-[#E2BA6F] hover:border-[#F6E28C] hover:bg-[#132426] hover:scale-105 active:scale-95 flex items-center justify-center shadow-[0_0_20px_rgba(11,26,48,0.85)] transition cursor-pointer disabled:opacity-35 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C]"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 5 8 12l7 7" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => setActiveIndex((i) => Math.min(PROJECTS.length - 1, i + 1))}
            disabled={activeIndex === PROJECTS.length - 1}
            aria-label="Next project"
            className="absolute right-2 sm:right-6 md:right-10 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#0B1A30]/92 text-[#F6E28C] border-2 border-[#E2BA6F] hover:border-[#F6E28C] hover:bg-[#132426] hover:scale-105 active:scale-95 flex items-center justify-center shadow-[0_0_20px_rgba(11,26,48,0.85)] transition cursor-pointer disabled:opacity-35 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C]"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <motion.div
            onPanStart={handlePanStart}
            onPan={handlePan}
            onPanEnd={handlePanEnd}
            animate={{ x: trackX }}
            transition={{ type: 'spring', stiffness: 280, damping: 30, mass: 0.85 }}
            style={{ touchAction: 'pan-y' }}
            className="relative left-1/2 flex flex-nowrap items-center gap-6 py-6 cursor-grab active:cursor-grabbing sm:gap-8 sm:py-10"
          >
            {PROJECTS.map((project, index) => (
              <ProjectCapsule
                key={project.id}
                project={project}
                index={index}
                selected={activeIndex === index}
                onCardClick={handleCardClick}
              />
            ))}
          </motion.div>
        </div>

        {/* Bottom realm switchers & workshops scroll cue */}
        <footer className="relative z-20 flex flex-wrap items-center justify-between gap-2 sm:flex-nowrap sm:gap-3">
          <button
            type="button"
            onClick={() => onNavigate('map')}
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E2BA6F] bg-[#0B1A30]/90 px-3.5 py-1.5 font-sans text-xs font-medium text-[#F6E28C] shadow-md transition hover:bg-[#132426] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C] sm:gap-2 sm:px-5 sm:py-2"
          >
            <span aria-hidden="true">←</span> Sky Map
          </button>

          <button
            type="button"
            onClick={scrollToWorkshops}
            className="order-last w-full pt-1 group inline-flex cursor-pointer flex-col items-center gap-1 font-sans text-[10px] uppercase tracking-[0.2em] text-[#E2BA6F]/85 transition-colors hover:text-[#F6E28C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6E28C] sm:order-none sm:w-auto sm:pt-0 sm:tracking-[0.22em]"
          >
            <span>↓ Scroll for Workshops &amp; Certificates</span>
            <span
              aria-hidden="true"
              className="h-4 w-px bg-gradient-to-b from-[#F6E28C]/80 to-transparent transition-colors group-hover:from-[#F6E28C]"
            />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('connect')}
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E2BA6F] bg-[#0B1A30]/90 px-3.5 py-1.5 font-sans text-xs font-medium text-[#F6E28C] shadow-md transition hover:bg-[#132426] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C] sm:gap-2 sm:px-5 sm:py-2"
          >
            Connect Realm <span aria-hidden="true">→</span>
          </button>
        </footer>
      </section>

      {/* ---------- Lower: workshops & course certificates ---------- */}
      <section
        id="workshops-section"
        className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-20"
      >
        <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#F6E28C] text-center mb-2">
          Workshops &amp; Certificates
        </h2>
        <div className="mx-auto h-px w-24 bg-gradient-to-r from-transparent via-[#E2BA6F] to-transparent" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 px-4 mt-8 sm:px-0">
          {WORKSHOP_CERTIFICATES.map((certificate, index) => (
            <CertificateCard
              key={certificate.id}
              certificate={certificate}
              onOpen={() => setSelectedCertIndex(index)}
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
            key="certificate-lightbox"
            className="fixed inset-0 z-50 bg-[#0B1A30]/90 backdrop-blur-md flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onClick={() => setSelectedCertIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeCertificate.eventTitle} certificate preview`}
          >
            <button
              type="button"
              onClick={() => setSelectedCertIndex(null)}
              className="absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E2BA6F]/60 bg-[#0B1A30]/80 text-2xl text-[#F6E28C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C]"
              aria-label="Close certificate preview"
            >
              ×
            </button>
            {WORKSHOP_CERTIFICATES.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation()
                    setSelectedCertIndex(
                      (i) => (i - 1 + WORKSHOP_CERTIFICATES.length) % WORKSHOP_CERTIFICATES.length,
                    )
                  }}
                  aria-label="Previous certificate"
                  className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-[#E2BA6F] bg-[#0B1A30]/95 text-[#F6E28C] shadow-xl transition hover:scale-105 hover:border-[#F6E28C] hover:bg-[#132426] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C] sm:left-6 sm:h-12 sm:w-12"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M15 5 8 12l7 7" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation()
                    setSelectedCertIndex((i) => (i + 1) % WORKSHOP_CERTIFICATES.length)
                  }}
                  aria-label="Next certificate"
                  className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-[#E2BA6F] bg-[#0B1A30]/95 text-[#F6E28C] shadow-xl transition hover:scale-105 hover:border-[#F6E28C] hover:bg-[#132426] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C] sm:right-6 sm:h-12 sm:w-12"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </>
            )}
            <div
              className="flex max-h-full flex-col items-center gap-4"
              onClick={(event) => event.stopPropagation()}
            >
              <motion.img
                key={activeCertificate.id}
                src={activeCertificate.image}
                alt={`${activeCertificate.eventTitle} certificate`}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="max-h-[76vh] max-w-[92vw] rounded-lg border border-[#E2BA6F] bg-[#0B1A30] object-contain shadow-2xl"
              />
              <p className="font-serif text-xl font-semibold text-[#F6E28C] text-center">
                {activeCertificate.eventTitle}
              </p>
              {WORKSHOP_CERTIFICATES.length > 1 && (
                <span className="rounded-full border border-[#E2BA6F]/50 bg-[#0B1A30]/85 px-3.5 py-1.5 font-sans text-[11px] uppercase tracking-[0.18em] text-[#F6E28C]">
                  Certificate {selectedCertIndex + 1} of {WORKSHOP_CERTIFICATES.length}
                </span>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
