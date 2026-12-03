import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { PROJECTS } from '../data/portfolioData'
import compassBadgeImg from '../assets/designs/compass-1.jpeg'
import compassBadgeAltImg from '../assets/designs/compass-2.jpeg'

const COMPASS_BADGES = [compassBadgeImg, compassBadgeAltImg]

function CornerFlourish({ className = '' }) {
  return (
    <svg viewBox="0 0 28 28" className={`h-7 w-7 ${className}`} fill="none" aria-hidden="true">
      <path d="M2 26V2H26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M2 16C8 16 12 12 12 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M2 10C6 10 8 8 8 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}

function CompassMedallion({ src = compassBadgeImg, className = '' }) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#E2BA6F] bg-[#0B1A30] ring-2 ring-[#F6E28C]/50 shadow-xl ${className}`}
      aria-hidden="true"
    >
      <img
        src={src}
        alt=""
        className="h-full w-full object-cover mix-blend-lighten scale-110"
      />
    </span>
  )
}

function LaurelWatermark() {
  return (
    <svg viewBox="0 0 140 70" className="h-6 w-12" fill="none" aria-hidden="true">
      <path d="M12 58C30 34 62 22 120 26" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M128 58C110 34 78 22 20 26" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M28 48C34 40 44 36 58 36" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M112 48C106 40 96 36 82 36" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  )
}

function CompassWaxSeal({ src = compassBadgeImg, className = '' }) {
  return (
    <span
      className={`pointer-events-none absolute z-30 flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-2 border-[#E2BA6F] bg-[#0B1A30] ring-2 ring-[#F6E28C]/50 shadow-xl sm:h-24 sm:w-24 ${className}`}
      aria-hidden="true"
    >
      <img
        src={src}
        alt=""
        className="h-full w-full object-cover mix-blend-lighten scale-110"
      />
    </span>
  )
}

function StarPin({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={`h-2.5 w-2.5 text-[#F6E28C] ${className}`} fill="currentColor" aria-hidden="true">
      <path d="M12 1.5L14.6 9.4L22.5 12L14.6 14.6L12 22.5L9.4 14.6L1.5 12L9.4 9.4Z" />
    </svg>
  )
}

export default function ProjectDetailModal({ project, onClose, projects = PROJECTS, onSelectProject }) {
  const closeButtonRef = useRef(null)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [activeImageIdx, setActiveImageIdx] = useState(0)
  const [isPortrait, setIsPortrait] = useState(() => project?.orientation === 'portrait')
  const [trackedProjectId, setTrackedProjectId] = useState(project?.id)

  // Reset dossier-local state synchronously during render when the parent swaps
  // projects, so no stale image or lightbox can flash between the two.
  if (project?.id !== trackedProjectId) {
    setTrackedProjectId(project?.id)
    setActiveImageIdx(0)
    setLightboxOpen(false)
    setIsPortrait(project?.orientation === 'portrait')
  }

  const projectList = projects.length > 0 ? projects : PROJECTS
  const currentIndex = projectList.findIndex((p) => p.id === project?.id)
  const safeIndex = currentIndex >= 0 ? currentIndex : 0
  const sealCompassSrc = COMPASS_BADGES[safeIndex % COMPASS_BADGES.length]
  const watermarkCompassSrc = COMPASS_BADGES[(safeIndex + 1) % COMPASS_BADGES.length]
  const prevProject = projectList[(safeIndex - 1 + projectList.length) % projectList.length]
  const nextProject = projectList[(safeIndex + 1) % projectList.length]
  const displayIndex = safeIndex + 1
  const displayTotal = projectList.length

  const images = project?.images?.length ? project.images : project?.previewImage ? [project.previewImage] : []
  const activeImage = images[activeImageIdx] ?? images[0]
  const hasMultipleImages = images.length > 1

  useEffect(() => {
    closeButtonRef.current?.focus()
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (lightboxOpen) {
          setLightboxOpen(false)
          return
        }
        onClose?.()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose, lightboxOpen])

  const showPrevImage = (e) => {
    e?.stopPropagation?.()
    setActiveImageIdx((i) => (i - 1 + images.length) % images.length)
    setIsPortrait(project?.orientation === 'portrait')
  }

  const showNextImage = (e) => {
    e?.stopPropagation?.()
    setActiveImageIdx((i) => (i + 1) % images.length)
    setIsPortrait(project?.orientation === 'portrait')
  }

  const selectProject = (next) => {
    setActiveImageIdx(0)
    setLightboxOpen(false)
    setIsPortrait(next?.orientation === 'portrait')
    onSelectProject?.(next)
  }

  const handleImageLoad = (e) => {
    if (project?.orientation === 'portrait' || project?.orientation === 'landscape') return
    const { naturalWidth, naturalHeight } = e.currentTarget
    if (naturalWidth && naturalHeight) {
      setIsPortrait(naturalHeight > naturalWidth)
    }
  }

  if (!project) return null

  const specs = project.specs ?? []
  const ribbonLabel = project.ribbonLabel ?? 'Architecture & Key Outcomes'
  const chronicleCode = project.chronicleCode ?? 'ARC-01'

  const imageNavControls = hasMultipleImages ? (
    <>
      <button
        type="button"
        onClick={showPrevImage}
        aria-label="Previous image"
        className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#E2BA6F] bg-[#0B1A30]/85 text-lg text-[#F6E28C] transition-colors hover:bg-[#0B1A30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C]"
      >
        ‹
      </button>
      <button
        type="button"
        onClick={showNextImage}
        aria-label="Next image"
        className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#E2BA6F] bg-[#0B1A30]/85 text-lg text-[#F6E28C] transition-colors hover:bg-[#0B1A30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C]"
      >
        ›
      </button>
      <div className="absolute bottom-3 left-3 rounded-full border border-[#E2BA6F]/70 bg-[#0B1A30]/85 px-3 py-1 font-sans text-[10px] uppercase tracking-[0.18em] text-[#F6E28C]">
        Image {activeImageIdx + 1} of {images.length}
      </div>
    </>
  ) : null

  const zoomButton = (
    <button
      type="button"
      onClick={() => setLightboxOpen(true)}
      className="absolute bottom-3 right-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E2BA6F] bg-[#F4EFE6]/90 text-[#132426] transition-colors hover:bg-[#F4EFE6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C]"
      aria-label="Open image preview"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="11" cy="11" r="6.5" />
        <path d="M16 16l4.5 4.5" strokeLinecap="round" />
        <path d="M11 8v6M8 11h6" strokeLinecap="round" />
      </svg>
    </button>
  )

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#0B1A30]/85 p-4 backdrop-blur-sm sm:p-6 lg:px-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      onClick={onClose}
    >
      <div
        className="relative my-auto flex max-h-[88vh] w-full max-w-5xl flex-col"
        onClick={(event) => event.stopPropagation()}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 hidden rounded-md border border-[#E2BA6F]/80 bg-[#132426] shadow-2xl md:block"
          style={{ transform: 'rotate(-2deg)' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-5 top-10 bottom-12 hidden w-12 rounded-r-sm border-y border-l border-[#E2BA6F]/50 bg-[#D8CFC0] shadow-md md:block"
          style={{
            backgroundImage: 'radial-gradient(circle at 100% 50%, #132426 5px, transparent 5.5px)',
            backgroundSize: '16px 16px',
            backgroundRepeat: 'repeat-y',
            backgroundPosition: 'right center',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-4 right-14 hidden h-12 w-64 -rotate-2 rounded-sm border border-[#E2BA6F]/40 bg-[#4E8B7C]/75 shadow-md md:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 left-1/3 z-30 h-8 w-28 -rotate-6 -translate-x-1/2 border border-[#F6E28C]/30 bg-[#5BD5EB]/45 shadow-sm backdrop-blur-[1px]"
        />

        {/* Side project navigation — cycles the dossier archive with wrap-around */}
        <button
          type="button"
          onClick={() => selectProject(prevProject)}
          aria-label="Previous project"
          className="absolute left-2 top-1/2 z-30 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-[#E2BA6F] bg-[#0B1A30]/95 text-[#F6E28C] shadow-[0_0_20px_rgba(11,26,48,0.65)] transition hover:scale-105 hover:border-[#F6E28C] hover:bg-[#132426] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C] sm:-left-6 sm:h-11 sm:w-11 lg:-left-14"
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
          onClick={() => selectProject(nextProject)}
          aria-label="Next project"
          className="absolute right-2 top-1/2 z-30 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-[#E2BA6F] bg-[#0B1A30]/95 text-[#F6E28C] shadow-[0_0_20px_rgba(11,26,48,0.65)] transition hover:scale-105 hover:border-[#F6E28C] hover:bg-[#132426] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C] sm:-right-6 sm:h-11 sm:w-11 lg:-right-14"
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

        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-detail-title"
          className="relative z-10 flex max-h-[88vh] w-full flex-col overflow-hidden rounded-md border-2 border-[#E2BA6F] bg-[#F4EFE6] p-3 text-[#132426] shadow-2xl md:p-4"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative flex min-h-0 flex-1 flex-col justify-between gap-4 overflow-hidden rounded-sm border border-[#E2BA6F]/80 p-4 sm:p-6">
            <CornerFlourish className="absolute left-3 top-3 text-[#E2BA6F]" />
            <CornerFlourish className="absolute right-3 top-3 rotate-90 text-[#E2BA6F]" />
            <CornerFlourish className="absolute bottom-3 right-3 rotate-180 text-[#E2BA6F]" />
            <CornerFlourish className="absolute bottom-3 left-3 -rotate-90 text-[#E2BA6F]" />

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-30 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#132426]/20 bg-[#F4EFE6] text-2xl leading-none text-[#132426] transition-colors hover:bg-[#E2BA6F]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#132426]"
            >
              ×
            </button>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={project.id}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="min-h-0 flex-1 overflow-y-auto pr-2"
              >
              {isPortrait ? (
                <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-7">
                  <div className="flex flex-col lg:col-span-4">
                    <div className="group relative flex flex-1 flex-col rounded-sm border-2 border-[#E2BA6F] bg-[#0B1A30] p-3.5 shadow-lg">
                      <StarPin className="absolute left-2 top-2 z-10" />
                      <StarPin className="absolute right-2 top-2 z-10" />
                      <StarPin className="absolute bottom-2 left-2 z-10" />
                      <StarPin className="absolute bottom-2 right-2 z-10" />

                      <div
                        className="relative min-h-[300px] flex-1 bg-[#E2BA6F] p-0.5"
                        style={{ clipPath: 'polygon(10px 0, calc(100% - 10px) 0, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0 calc(100% - 10px), 0 10px)' }}
                      >
                        <div
                          className="relative h-full w-full bg-[#132426]"
                          style={{ clipPath: 'polygon(10px 0, calc(100% - 10px) 0, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0 calc(100% - 10px), 0 10px)' }}
                        >
                          <img
                            src={activeImage}
                            alt={`${project.title} preview ${activeImageIdx + 1}`}
                            draggable={false}
                            onLoad={handleImageLoad}
                            className="h-full w-full select-none object-contain"
                          />
                          {imageNavControls}
                          {zoomButton}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between gap-5 lg:col-span-8">
                    <div className="flex flex-col gap-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 rounded-sm border border-[#E2BA6F] bg-[#0B1A30] px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#F6E28C]">
                          <span className="h-2 w-2 rounded-full bg-[#5BD5EB]" aria-hidden="true" />
                          {project.ribbon ?? project.category}
                        </span>
                        <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#132426]/70">
                          {chronicleCode} · {displayIndex} / {displayTotal}
                        </span>
                      </div>

                      <div>
                        <h2 id="project-detail-title" className="font-serif text-2xl font-bold text-[#132426] sm:text-3xl">
                          {project.title}
                        </h2>
                        {project.subtitle && (
                          <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.2em] text-[#132426]/60">
                            {project.subtitle}
                          </p>
                        )}
                      </div>

                      <p className="border-b border-[#E2BA6F]/60 pb-3 font-sans text-[15px] leading-relaxed text-[#132426]/90">
                        {project.summary ?? project.fullDescription}
                      </p>

                      <div className="flex flex-wrap items-center gap-2 border-b border-[#E2BA6F]/50 pb-3">
                        {(project.techStack ?? []).map((tech) => (
                          <span key={tech} className="rounded-full border border-[#E2BA6F] bg-[#0B1A30] px-3 py-1 text-xs text-[#F4EFE6]">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div
                        className="relative z-10 -mb-3 -ml-1 inline-flex bg-[#0B1A30] px-4 py-1.5 pr-7 text-[11px] font-semibold uppercase tracking-widest text-[#F6E28C] shadow-md"
                        style={{ clipPath: 'polygon(0 0, 100% 0, calc(100% - 10px) 50%, 100% 100%, 0 100%)' }}
                      >
                        {ribbonLabel}
                      </div>
                      <div className="rounded-sm border border-[#E2BA6F]/80 bg-[#FAF7F2]/60 p-1.5">
                        <div className="flex flex-col gap-5 rounded-[2px] border border-[#E2BA6F]/45 px-4 pb-4 pt-5">
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                            {specs.slice(0, 3).map((spec) => (
                              <div key={spec.label} className="border-l border-[#E2BA6F]/60 pl-3">
                                <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#132426]/60">{spec.label}</p>
                                <p className="mt-2 font-sans text-sm leading-relaxed text-[#132426]/90">{spec.value}</p>
                              </div>
                            ))}
                          </div>
                          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#E2BA6F]/30 pt-2">
                            {project.repoUrl && (
                              <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#132426] bg-[#F4EFE6] px-5 py-2.5 font-sans text-[11px] uppercase tracking-[0.18em] text-[#132426] transition-colors hover:bg-[#E2BA6F]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#132426]"
                              >
                                GitHub ↗
                              </a>
                            )}
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E2BA6F] bg-[#0B1A30] px-5 py-2.5 font-sans text-[11px] uppercase tracking-[0.18em] text-[#F6E28C] transition-colors hover:bg-[#132426] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1A30]"
                              >
                                Live Demo ↗
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {/* Top centered 16:9 showcase frame */}
                  <div className="group relative mx-auto w-full max-w-2xl rounded-sm border-2 border-[#E2BA6F] bg-[#0B1A30] p-2.5 shadow-lg">
                    <StarPin className="absolute left-1 top-1 z-10" />
                    <StarPin className="absolute right-1 top-1 z-10" />
                    <StarPin className="absolute bottom-1 left-1 z-10" />
                    <StarPin className="absolute bottom-1 right-1 z-10" />

                    <div className="relative aspect-video w-full overflow-hidden rounded-xs border border-[#E2BA6F]/80 bg-[#0B1A30]">
                      <img
                        src={activeImage}
                        alt={`${project.title} preview ${activeImageIdx + 1}`}
                        draggable={false}
                        onLoad={handleImageLoad}
                        className="h-full w-full select-none object-contain"
                      />
                      {imageNavControls}
                      {zoomButton}
                    </div>
                  </div>

                  {/* Compact editorial header, ruled summary & tech stack */}
                  <div className="flex flex-col gap-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-2 rounded-sm border border-[#E2BA6F] bg-[#0B1A30] px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#F6E28C]">
                          <span className="h-2 w-2 rounded-full bg-[#5BD5EB]" aria-hidden="true" />
                          {project.category}
                        </span>
                        <h2 id="project-detail-title" className="font-serif text-2xl font-bold text-[#132426] sm:text-[28px]">
                          {project.title}
                        </h2>
                      </div>
                      <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#132426]/70">
                        {chronicleCode} · {displayIndex} / {displayTotal}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 items-center gap-3 border-b border-[#E2BA6F]/50 pb-2.5 lg:grid-cols-12">
                      <p className="font-sans text-[15px] leading-snug text-[#132426]/90 lg:col-span-8">
                        {project.summary ?? project.fullDescription}
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5 lg:col-span-4 lg:justify-end">
                        {(project.techStack ?? []).map((tech) => (
                          <span key={tech} className="rounded-full border border-[#E2BA6F] bg-[#0B1A30] px-2.5 py-0.5 text-xs text-[#F4EFE6]">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Lower swallowtail ribbon & spec/action box */}
                  <div className="relative pt-1">
                    <div
                      className="relative z-10 -mb-2.5 ml-3 inline-flex bg-[#0B1A30] border border-[#E2BA6F] pl-4 pr-7 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#F6E28C] shadow-md"
                      style={{ clipPath: 'polygon(0 0, 100% 0, calc(100% - 10px) 50%, 100% 100%, 0 100%)' }}
                    >
                      {ribbonLabel}
                    </div>
                    <div className="flex flex-col justify-between gap-4 rounded-sm border border-[#E2BA6F]/80 bg-[#FAF7F2]/60 px-5 pt-4 pb-3.5 md:flex-row md:items-center">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:flex-1">
                        {specs.slice(0, 3).map((spec) => (
                          <div key={spec.label} className="border-l border-[#E2BA6F]/60 pl-3">
                            <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#132426]/60">{spec.label}</p>
                            <p className="mt-2 font-sans text-sm leading-relaxed text-[#132426]/90">{spec.value}</p>
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-3 md:justify-end">
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#132426] bg-[#F4EFE6] px-5 py-2.5 font-sans text-[11px] uppercase tracking-[0.18em] text-[#132426] transition-colors hover:bg-[#E2BA6F]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#132426]"
                          >
                            GitHub ↗
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E2BA6F] bg-[#0B1A30] px-5 py-2.5 font-sans text-[11px] uppercase tracking-[0.18em] text-[#F6E28C] transition-colors hover:bg-[#132426] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1A30]"
                          >
                            Live Demo ↗
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
              </motion.div>
            </AnimatePresence>

            <div className="relative flex w-full shrink-0 items-center justify-center border-t border-dashed border-[#132426]/35 pt-3">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-3 hidden items-center gap-2 text-[#8AA39F]/55 md:flex"
              >
                <CompassMedallion src={sealCompassSrc} className="h-9 w-9" />
                <LaurelWatermark />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-24 hidden items-center gap-2 text-[#8AA39F]/55 md:flex"
              >
                <CompassMedallion src={watermarkCompassSrc} className="h-9 w-9" />
                <LaurelWatermark />
              </div>

              <div className="relative z-20 mx-auto flex items-center justify-center gap-2.5">
                {projectList.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => selectProject(p)}
                    aria-label={`Go to ${p.title}`}
                    aria-current={i === safeIndex ? 'true' : undefined}
                    className="flex cursor-pointer items-center justify-center p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#132426]"
                  >
                    <span
                      className={`block h-2 w-2 rotate-45 border border-[#132426]/40 ${
                        i === safeIndex ? 'bg-[#132426]' : 'bg-transparent'
                      }`}
                    />
                  </button>
                ))}
              </div>

              {project.showSeal !== false && (
                <CompassWaxSeal src={sealCompassSrc} className="-bottom-5 -right-2 sm:-bottom-6 sm:-right-3" />
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#040B16]/80 p-4 backdrop-blur-sm"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Expanded project preview"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E2BA6F]/60 bg-[#0B1A30]/80 text-2xl text-[#F6E28C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C]"
            aria-label="Close preview"
          >
            ×
          </button>
          <img
            src={activeImage}
            alt={`${project.title} expanded preview`}
            onLoad={handleImageLoad}
            className="max-h-[90vh] max-w-[94vw] rounded-sm border border-[#E2BA6F] bg-[#0B1A30] object-contain shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          />
          {hasMultipleImages && (
            <>
              <button
                type="button"
                onClick={showPrevImage}
                aria-label="Previous image"
                className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#E2BA6F]/60 bg-[#0B1A30]/80 text-2xl text-[#F6E28C]"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={showNextImage}
                aria-label="Next image"
                className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#E2BA6F]/60 bg-[#0B1A30]/80 text-2xl text-[#F6E28C]"
              >
                ›
              </button>
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-[#E2BA6F]/70 bg-[#0B1A30]/85 px-3 py-1 font-sans text-[10px] uppercase tracking-[0.18em] text-[#F6E28C]">
                Image {activeImageIdx + 1} of {images.length}
              </div>
            </>
          )}
        </div>
      )}
    </motion.div>
  )
}
