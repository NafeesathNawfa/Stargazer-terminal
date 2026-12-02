import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { PROJECTS } from '../data/portfolioData'

function CornerFlourish({ className = '' }) {
  return (
    <svg viewBox="0 0 28 28" className={`h-7 w-7 ${className}`} fill="none" aria-hidden="true">
      <path d="M2 26V2H26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M2 16C8 16 12 12 12 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M2 10C6 10 8 8 8 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}

function AstrolabeWatermark() {
  return (
    <svg viewBox="0 0 120 120" className="h-20 w-20" fill="none" aria-hidden="true">
      <circle cx="60" cy="60" r="54" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="60" cy="60" r="42" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="60" cy="60" r="30" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="60" cy="60" r="6" fill="currentColor" />
      <path d="M60 6V114M6 60H114" stroke="currentColor" strokeWidth="0.6" />
      <path d="M18 18L102 102M102 18L18 102" stroke="currentColor" strokeWidth="0.6" />
      <path d="M60 22L76 60L60 98L44 60Z" stroke="currentColor" strokeWidth="0.7" />
    </svg>
  )
}

function LaurelWatermark() {
  return (
    <svg viewBox="0 0 140 70" className="h-14 w-28" fill="none" aria-hidden="true">
      <path d="M12 58C30 34 62 22 120 26" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M128 58C110 34 78 22 20 26" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M28 48C34 40 44 36 58 36" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M112 48C106 40 96 36 82 36" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  )
}

function CompassWaxSeal() {
  return (
    <svg viewBox="0 0 120 120" className="h-24 w-24" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="waxGold" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#F6E28C" />
          <stop offset="55%" stopColor="#E2BA6F" />
          <stop offset="100%" stopColor="#C79A4A" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r="54" fill="url(#waxGold)" />
      <circle cx="60" cy="60" r="46" stroke="#132426" strokeOpacity="0.45" strokeWidth="1.2" />
      <circle cx="60" cy="60" r="36" stroke="#5BD5EB" strokeOpacity="0.9" strokeWidth="1.4" />
      <circle cx="60" cy="60" r="22" stroke="#132426" strokeOpacity="0.55" strokeWidth="1" />
      <path d="M60 18L68 52L60 58L52 52Z" fill="#132426" opacity="0.9" />
      <path d="M60 102L52 68L60 62L68 68Z" fill="#F4EFE6" opacity="0.95" />
      <path d="M18 60L52 52L58 60L52 68Z" fill="#132426" opacity="0.85" />
      <path d="M102 60L68 68L62 60L68 52Z" fill="#F4EFE6" opacity="0.95" />
      <circle cx="60" cy="60" r="6" fill="#5BD5EB" />
    </svg>
  )
}

export default function ProjectDetailModal({ project, onClose, projects = PROJECTS, onSelectProject }) {
  const closeButtonRef = useRef(null)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [activeImageIdx, setActiveImageIdx] = useState(0)

  const projectList = projects.length > 0 ? projects : PROJECTS
  const currentIndex = projectList.findIndex((p) => p.id === project?.id)
  const safeIndex = currentIndex >= 0 ? currentIndex : 0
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
  }

  const showNextImage = (e) => {
    e?.stopPropagation?.()
    setActiveImageIdx((i) => (i + 1) % images.length)
  }

  if (!project) return null

  const specs = project.specs ?? []
  const ribbonLabel = project.ribbonLabel ?? 'Architecture & Key Outcomes'
  const chronicleCode = project.chronicleCode ?? 'ARC-01'

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#0B1A30]/85 p-4 backdrop-blur-sm sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      onClick={onClose}
    >
      <div
        className="relative my-auto w-full max-w-5xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Backing layer 1 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 hidden rounded-md border border-[#E2BA6F]/80 bg-[#132426] shadow-2xl md:block"
          style={{ transform: 'rotate(-2deg)' }}
        />

        {/* Backing layer 2 - perforated stamp edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-5 top-10 bottom-12 hidden w-12 rounded-r-sm border-y border-l border-[#E2BA6F]/50 bg-[#D8CFC0] shadow-md md:block"
          style={{
            backgroundImage:
              'radial-gradient(circle at 100% 50%, #132426 5px, transparent 5.5px)',
            backgroundSize: '16px 16px',
            backgroundRepeat: 'repeat-y',
            backgroundPosition: 'right center',
          }}
        />

        {/* Backing layer 3 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-4 right-14 hidden h-12 w-64 -rotate-2 rounded-sm border border-[#E2BA6F]/40 bg-[#4E8B7C]/75 shadow-md md:block"
        />

        {/* Washi tape */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 left-1/3 z-30 h-8 w-28 -rotate-6 -translate-x-1/2 border border-[#F4EFE6]/40 bg-[#5BD5EB]/70 shadow-sm backdrop-blur-[1px]"
        />

        {/* Main parchment card */}
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-detail-title"
          className="relative z-10 w-full rounded-md border-2 border-[#E2BA6F] bg-[#F4EFE6] p-3 text-[#132426] shadow-2xl md:p-4"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative rounded-sm border border-[#E2BA6F]/80 p-5 md:p-8">
            <CornerFlourish className="absolute left-3 top-3 text-[#E2BA6F]" />
            <CornerFlourish className="absolute right-3 top-3 rotate-90 text-[#E2BA6F]" />
            <CornerFlourish className="absolute bottom-3 right-3 rotate-180 text-[#E2BA6F]" />
            <CornerFlourish className="absolute bottom-3 left-3 -rotate-90 text-[#E2BA6F]" />

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#132426]/20 bg-[#F4EFE6] text-2xl leading-none text-[#132426] transition-colors hover:bg-[#E2BA6F]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#132426]"
            >
              ×
            </button>

            {/* Upper two-column split */}
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
              {/* Left: image frame */}
              <div className="lg:col-span-5">
                <div className="relative rounded-sm border-2 border-[#E2BA6F] bg-[#0B1A30] p-3 shadow-lg">
                  <span aria-hidden="true" className="absolute left-2 top-2 text-xs text-[#F6E28C]">✦</span>
                  <span aria-hidden="true" className="absolute right-2 top-2 text-xs text-[#F6E28C]">✦</span>
                  <span aria-hidden="true" className="absolute bottom-2 left-2 text-xs text-[#F6E28C]">✦</span>
                  <span aria-hidden="true" className="absolute bottom-2 right-2 text-xs text-[#F6E28C]">✦</span>

                  <div className="aspect-video w-full overflow-hidden border border-[#E2BA6F]/40 bg-[#0B1A30]">
                    <img
                      src={activeImage}
                      alt={`${project.title} preview ${activeImageIdx + 1}`}
                      draggable={false}
                      className="h-full w-full select-none object-cover"
                    />
                  </div>

                  {hasMultipleImages && (
                    <>
                      <button
                        type="button"
                        onClick={showPrevImage}
                        aria-label="Previous image"
                        className="absolute left-5 top-1/2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#E2BA6F]/70 bg-[#0B1A30]/75 text-[#F6E28C] transition-colors hover:bg-[#0B1A30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C]"
                      >
                        ‹
                      </button>
                      <button
                        type="button"
                        onClick={showNextImage}
                        aria-label="Next image"
                        className="absolute right-5 top-1/2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#E2BA6F]/70 bg-[#0B1A30]/75 text-[#F6E28C] transition-colors hover:bg-[#0B1A30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C]"
                      >
                        ›
                      </button>
                      <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-1.5">
                        {images.map((_, i) => (
                          <button
                            key={`${project.id}-dot-${i}`}
                            type="button"
                            onClick={(e) => { e.stopPropagation(); setActiveImageIdx(i) }}
                            aria-label={`View image ${i + 1}`}
                            className={`h-1.5 w-1.5 cursor-pointer rounded-full border border-[#F6E28C]/70 transition-colors ${i === activeImageIdx ? 'bg-[#F6E28C]' : 'bg-transparent'}`}
                          />
                        ))}
                      </div>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="absolute bottom-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E2BA6F] bg-[#0B1A30]/80 text-[#F6E28C] transition-colors hover:bg-[#0B1A30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C]"
                    aria-label="Open image preview"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <path d="M15 3h6v6" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M9 21H3v-6" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M21 3l-7 7" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M3 21l7-7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Right: metadata */}
              <div className="flex flex-col gap-4 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-sm border border-[#E2BA6F] bg-[#0B1A30] px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#F6E28C]">
                    <span className="h-2 w-2 rounded-full bg-[#5BD5EB]" aria-hidden="true" />
                    {project.ribbon ?? project.category}
                  </span>
                  <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#132426]/70">
                    {chronicleCode} · {String(displayIndex).padStart(2, '0')} / {String(displayTotal).padStart(2, '0')}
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

                <p className="border-b border-[#E2BA6F]/50 pb-3 font-sans text-[15px] leading-relaxed text-[#132426]/90">
                  {project.summary ?? project.fullDescription}
                </p>

                <div className="flex flex-wrap gap-2 border-b border-[#E2BA6F]/40 pb-4">
                  {(project.techStack ?? []).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#E2BA6F] bg-[#0B1A30] px-3 py-1 text-xs text-[#F4EFE6]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Lower ribbon + specs */}
            <div className="mt-8">
              <div
                className="relative z-10 -mb-3 ml-3 inline-flex bg-[#0B1A30] px-4 py-1.5 pr-7 text-[11px] font-semibold uppercase tracking-widest text-[#F6E28C] shadow-md"
                style={{ clipPath: 'polygon(0 0, 100% 0, calc(100% - 10px) 50%, 100% 100%, 0 100%)' }}
              >
                {ribbonLabel}
              </div>
              <div className="rounded-sm border border-[#E2BA6F]/80 bg-[#FAF7F2]/70 px-5 pb-5 pt-6">
                <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                  <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-3">
                    {specs.slice(0, 3).map((spec) => (
                      <div key={spec.label} className="border-l border-[#E2BA6F]/60 pl-3">
                        <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#132426]/60">
                          {spec.label}
                        </p>
                        <p className="mt-2 font-sans text-sm leading-relaxed text-[#132426]/90">
                          {spec.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3 md:justify-end">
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
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#132426] bg-[#F4EFE6] px-5 py-2.5 font-sans text-[11px] uppercase tracking-[0.18em] text-[#132426] transition-colors hover:bg-[#E2BA6F]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#132426]"
                    >
                      GitHub ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom perforated tear-off strip */}
            <div className="mt-8 border-t border-dashed border-[#132426]/35 pt-4">
              <div className="relative flex flex-col items-center justify-between gap-4 sm:flex-row">
                <div className="flex items-center gap-2 text-[#8AA39F]/55">
                  <AstrolabeWatermark />
                  <LaurelWatermark />
                </div>

                <div className="flex items-center gap-3 text-[#132426]/80">
                  <button
                    type="button"
                    onClick={() => onSelectProject?.(prevProject)}
                    className="cursor-pointer font-sans text-[11px] uppercase tracking-[0.2em] transition-colors hover:text-[#132426] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#132426]"
                  >
                    Prev
                  </button>
                  <span className="flex items-center gap-1.5" aria-hidden="true">
                    {projectList.map((p, i) => (
                      <span
                        key={p.id}
                        className={`h-2 w-2 rotate-45 border border-[#132426]/40 ${
                          i === safeIndex ? 'bg-[#132426]' : 'bg-transparent'
                        }`}
                      />
                    ))}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectProject?.(nextProject)}
                    className="cursor-pointer font-sans text-[11px] uppercase tracking-[0.2em] transition-colors hover:text-[#132426] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#132426]"
                  >
                    Next
                  </button>
                </div>

                <div className="h-12 w-12 sm:hidden" aria-hidden="true" />

                <div className="pointer-events-none absolute -bottom-6 -right-3 z-30 md:-bottom-7 md:-right-4">
                  <CompassWaxSeal />
                </div>
              </div>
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
            className="max-h-[90vh] max-w-[94vw] rounded-sm border border-[#E2BA6F] object-contain shadow-2xl"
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
            </>
          )}
        </div>
      )}
    </motion.div>
  )
}
