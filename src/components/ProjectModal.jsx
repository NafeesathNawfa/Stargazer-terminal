import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'

function ArrowIcon({ outbound = false }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-3.5 w-3.5"
    >
      {outbound ? (
        <>
          <path d="M7 17 17 7" />
          <path d="M8 7h9v9" />
        </>
      ) : (
        <>
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </>
      )}
    </svg>
  )
}

export default function ProjectModal({
  project,
  onClose,
  onPrevious,
  onNext,
  currentIndex = 0,
  totalProjects = 4,
}) {
  const closeButtonRef = useRef(null)

  useEffect(() => {
    closeButtonRef.current?.focus()
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  if (!project) return null

  return (
    <motion.div
      className="fixed inset-0 z-[70] bg-[#040B16]/25 backdrop-blur-[1px]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="absolute right-6 top-1/2 z-10 flex max-h-[86vh] w-[min(92vw,440px)] -translate-y-1/2 flex-col overflow-hidden rounded-sm border border-[#E2BA6F]/80 bg-[#0B1A30]/[0.92] text-[#F4EFE6] shadow-[0_30px_80px_rgba(0,0,0,0.6)] backdrop-blur-md"
        initial={{ opacity: 0, x: 48 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 48 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={(event) => event.stopPropagation()}
      >
        {/* Inner hairline gold frame */}
        <div className="pointer-events-none absolute inset-2 border border-[#E2BA6F]/30" />

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm border border-[#E2BA6F]/40 bg-[#0B1A30]/70 text-[#F6E28C] transition-colors hover:bg-[#E2BA6F]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C]"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
            className="h-4 w-4"
          >
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        <motion.div
          key={project.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="relative min-h-0 flex-1 overflow-y-auto px-6 pb-7 pt-16 sm:px-9 sm:pb-8 sm:pt-20"
        >
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rotate-45 bg-[#5BD5EB]" />
            <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#E2BA6F]">
              {project.regionName}
            </span>
          </div>

          <h2
            id="project-modal-title"
            className="mt-3 font-serif text-3xl leading-tight text-[#F6E28C] sm:text-4xl"
          >
            {project.title}
          </h2>
          <p className="mt-2 font-sans text-sm italic text-[#CCDCF2]/90">
            {project.tagline}
          </p>

          <div className="my-5 h-px w-full bg-gradient-to-r from-transparent via-[#E2BA6F]/60 to-transparent" />

          <p className="font-sans text-sm leading-relaxed text-[#F4EFE6]/85">
            {project.description}
          </p>

          <div className="mt-6">
            <h3 className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#E2BA6F]">
              Tech Stack
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-[#5BD5EB]/40 bg-[#5BD5EB]/10 px-3 py-1 font-sans text-[11px] tracking-wide text-[#CCDCF2]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-sm border border-[#E2BA6F]/70 px-4 py-2 font-sans text-[10px] uppercase tracking-[0.2em] text-[#F6E28C] transition-colors hover:bg-[#E2BA6F]/10"
            >
              View Live
              <ArrowIcon outbound />
            </a>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-sm border border-[#5BD5EB]/50 px-4 py-2 font-sans text-[10px] uppercase tracking-[0.2em] text-[#CCDCF2] transition-colors hover:bg-[#5BD5EB]/10"
            >
              Source Code
              <ArrowIcon />
            </a>
          </div>
        </motion.div>

        {/* Step between all four islands without closing the card. */}
        <div className="relative z-10 flex shrink-0 items-center justify-between gap-2 border-t border-[#E2BA6F]/30 bg-[#0B1A30]/80 px-5 py-3 sm:px-9 sm:py-4">
          <button
            type="button"
            onClick={onPrevious}
            className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[#E2BA6F]/45 px-3 py-2 font-sans text-[10px] uppercase tracking-[0.16em] text-[#E2BA6F] transition-colors hover:bg-[#E2BA6F]/10 hover:text-[#F6E28C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C] sm:px-4"
          >
            <span aria-hidden="true">←</span> Previous Island
          </button>

          <span className="font-sans text-[10px] tracking-[0.2em] text-[#CCDCF2]/60">
            {String(currentIndex + 1).padStart(2, '0')} /{' '}
            {String(totalProjects).padStart(2, '0')}
          </span>

          <button
            type="button"
            onClick={onNext}
            className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[#F6E28C]/60 px-3 py-2 font-sans text-[10px] uppercase tracking-[0.16em] text-[#F6E28C] transition-colors hover:bg-[#F6E28C]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C] sm:px-4"
          >
            Next Island <span aria-hidden="true">→</span>
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}
