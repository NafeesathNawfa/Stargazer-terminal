import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { CONNECT_DATA } from '../data/portfolioData'
import leftBgImage from '../assets/bg-1.webp'
import rightVector from '../assets/designs/bg-vector.webp'

/* Top HUD realm links. "connect" is the active page (no-op), "map" flies home. */
const REALM_LINKS = [
  { id: 'map', label: 'Sky Map' },
  { id: 'about', label: 'About Me' },
  { id: 'projects', label: 'Projects' },
  { id: 'connect', label: 'Connect' },
]

/* Celestial constellation nodes over the nocturnal left plane. */
const CONSTELLATION_NODES = [
  { x: 110, y: 128, r: 2.1, color: '#F6E28C' },
  { x: 232, y: 92, r: 1.5, color: '#5BD5EB' },
  { x: 318, y: 176, r: 1.8, color: '#F6E28C' },
  { x: 452, y: 138, r: 1.4, color: '#5BD5EB' },
  { x: 548, y: 214, r: 2, color: '#F6E28C' },
  { x: 170, y: 268, r: 1.5, color: '#5BD5EB' },
  { x: 356, y: 312, r: 1.7, color: '#F6E28C' },
  { x: 486, y: 356, r: 1.3, color: '#5BD5EB' },
  { x: 268, y: 430, r: 1.9, color: '#F6E28C' },
  { x: 96, y: 486, r: 1.4, color: '#5BD5EB' },
]

const CONSTELLATION_LINES = [
  'M110 128 L232 92 L318 176 L452 138 L548 214',
  'M170 268 L318 176',
  'M170 268 L356 312 L486 356',
  'M268 430 L356 312',
  'M96 486 L268 430',
  'M452 138 L486 356',
]

/* ------------------------------------------------------------------ */
/* Decorative pieces                                                   */
/* ------------------------------------------------------------------ */

function CornerFlourish({ className, rotation }) {
  return (
    <svg
      viewBox="0 0 72 72"
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 h-9 w-9 text-[#E2BA6F] ${className}`}
      style={{ transform: `rotate(${rotation}deg)` }}
      fill="none"
    >
      <path d="M2 32C2 14 14 2 32 2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M9 36C11 20 21 11 38 9" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1" />
      <path
        d="M15 21C21 12 32 9 43 13 35 21 24 25 15 21Z"
        fill="#8AA39F"
        fillOpacity="0.7"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M6 47C10 36 19 29 30 27"
        stroke="#5BD5EB"
        strokeOpacity="0.55"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <circle cx="35" cy="7" r="2" fill="#F6E28C" />
      <circle cx="7" cy="35" r="1.6" fill="#F6E28C" fillOpacity="0.8" />
    </svg>
  )
}

function StarDiamond() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-5 w-5 shrink-0 text-[#5BD5EB] drop-shadow-[0_0_8px_rgba(91,213,235,0.85)]"
      fill="currentColor"
    >
      <path d="M12 0 14.4 9.6 24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4Z" />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-7 w-7 shrink-0 text-[#F6E28C]"
      fill="currentColor"
    >
      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.66.41.35.78 1.05.78 2.12 0 1.53-.01 2.76-.01 3.14 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-7 w-7 shrink-0 text-[#5BD5EB]"
      fill="currentColor"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.12 20.45H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.22.79 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-7 w-7 shrink-0 text-[#E2BA6F]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="m3 6 9 7 9-7" />
    </svg>
  )
}

const CHANNEL_CARD_CLASSES =
  'rounded-full bg-[#0B1A30] border-2 border-[#E2BA6F] ring-1 ring-[#F6E28C]/35 px-6 sm:px-8 py-4 sm:py-5 shadow-[0_14px_34px_rgba(11,26,48,0.45)] hover:border-[#F6E28C] hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-between gap-4'

export default function ConnectRealm({ onBackToMap, onNavigateRealm }) {
  const reducedMotion = useReducedMotion()
  const [copied, setCopied] = useState(false)
  const copyTimer = useRef(null)

  // Esc returns to the sky map, matching the close button.
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onBackToMap?.()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onBackToMap])

  // Clear any pending "Copied ✓" reset when the realm unmounts.
  useEffect(() => {
    return () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current)
    }
  }, [])

  const handleRealmLink = (id) => {
    if (id === 'connect') return
    if (id === 'map') {
      onBackToMap?.()
      return
    }
    onNavigateRealm?.(id)
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONNECT_DATA.email)
      setCopied(true)
      if (copyTimer.current) window.clearTimeout(copyTimer.current)
      copyTimer.current = window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="relative flex min-h-screen w-full select-none flex-col justify-between overflow-hidden bg-[#0B1A30] p-3 sm:p-4 lg:h-screen lg:overflow-hidden lg:p-5">
      {/* ---------- Left plane: nocturnal astral artwork ---------- */}
      <img
        src={leftBgImage}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="absolute inset-0 z-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0"
        style={{
          background:
            'linear-gradient(155deg, rgba(11, 26, 48, 0.62) 0%, rgba(19, 36, 38, 0.78) 100%)',
        }}
      />

      {/* Celestial constellation nodes & connecting lines. */}
      <svg
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-35"
      >
        {CONSTELLATION_LINES.map((d) => (
          <path key={d} d={d} fill="none" stroke="#5BD5EB" strokeOpacity="0.4" strokeWidth="1" />
        ))}
        {CONSTELLATION_NODES.map((node, index) => (
          <motion.circle
            key={`${node.x}-${node.y}`}
            cx={node.x}
            cy={node.y}
            r={node.r}
            fill={node.color}
            animate={
              reducedMotion
                ? undefined
                : { opacity: [0.35, 0.95, 0.35], r: [node.r, node.r * 1.5, node.r] }
            }
            transition={{
              duration: 2.8 + (index % 4) * 0.45,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: index * 0.18,
            }}
          />
        ))}
      </svg>

      {/* Oversized faint serif watermark, tucked behind the top navigation. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-2 top-16 z-0 select-none whitespace-nowrap font-serif text-7xl font-bold uppercase tracking-[0.18em] text-[#E2BA6F]/[0.07] sm:left-4 sm:top-20 sm:text-8xl"
      >
        CONNECT
      </span>

      {/* ---------- Right plane: diagonal hijab-sage & celadon split ---------- */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0"
        style={{
          clipPath: 'polygon(62% 0, 100% 0, 100% 100%, 35% 100%)',
          background:
            'linear-gradient(155deg, rgba(138, 163, 159, 0.96) 0%, rgba(78, 139, 124, 0.65) 100%), #8AA39F',
        }}
      >
        <img
          src={rightVector}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute bottom-0 right-0 h-auto w-[62%] max-w-[720px] select-none object-contain opacity-35 mix-blend-soft-light"
        />
      </div>

      {/* ---------- Ornate double-hairline Genshin frame ---------- */}
      <div className="relative z-10 flex flex-1 flex-col justify-between rounded-md border-2 border-[#E2BA6F] p-1.5">
        <CornerFlourish className="left-0 top-0" rotation={0} />
        <CornerFlourish className="right-0 top-0" rotation={90} />
        <CornerFlourish className="bottom-0 right-0" rotation={180} />
        <CornerFlourish className="bottom-0 left-0" rotation={270} />

        <div className="relative flex flex-1 flex-col justify-between rounded-sm border border-[#E2BA6F]/60 p-4 sm:p-5 lg:p-6">
          {/* ---------- Top HUD ---------- */}
          <header className="relative z-20 flex flex-col gap-3 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-4">
            <nav
              aria-label="Realm navigation"
              className="flex flex-wrap items-center gap-4 pr-12 font-sans text-xs sm:text-sm lg:justify-self-start lg:pr-0"
            >
              {REALM_LINKS.map((link) => {
                const isActive = link.id === 'connect'
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleRealmLink(link.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`cursor-pointer bg-transparent transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6E28C] ${
                      isActive
                        ? 'border-b border-[#F6E28C] text-[#F6E28C]'
                        : 'text-[#E2BA6F]/80 hover:text-[#F6E28C]'
                    }`}
                  >
                    {link.label}
                  </button>
                )
              })}
            </nav>

            {/* Sculpted abyssal spruce & antique gold banner plaque. */}
            <div className="flex items-center justify-center lg:justify-self-center">
              <div className="inline-flex items-center gap-2.5 rounded-full border-2 border-[#E2BA6F] bg-[#132426] px-6 py-2 shadow-lg">
                <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#5BD5EB]" />
                <span className="whitespace-nowrap font-serif text-base font-semibold tracking-wide text-[#F6E28C] sm:text-lg">
                  Connect With Me
                </span>
                <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#5BD5EB]" />
              </div>
            </div>

            <button
              type="button"
              onClick={onBackToMap}
              aria-label="Close Connect"
              className="absolute right-0 top-0 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-[#E2BA6F] bg-[#132426] text-[#F6E28C] shadow-md transition hover:bg-[#0B1A30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C] sm:h-10 sm:w-10 lg:static lg:justify-self-end"
            >
              <span aria-hidden="true" className="-mt-0.5 text-2xl leading-none">
                ×
              </span>
            </button>
          </header>

          {/* ---------- Main two-column content ---------- */}
          <motion.main
            initial={reducedMotion ? undefined : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="relative z-10 my-auto grid min-h-0 grid-cols-1 items-center gap-8 lg:grid-cols-12"
          >
            {/* Left column — heading, status & intro */}
            <section className="flex flex-col items-start gap-3.5 pl-2 sm:pl-4 lg:col-span-5">
              <h1 className="flex items-center gap-2.5 font-serif text-3xl font-bold tracking-wide text-[#F6E28C] drop-shadow-[0_2px_10px_rgba(11,26,48,0.8)] sm:text-4xl lg:text-[42px]">
                LET’S CONNECT
                <StarDiamond />
              </h1>

              <div className="inline-flex items-center gap-2 rounded-full border border-[#E2BA6F]/80 bg-[#132426]/95 px-3.5 py-1 shadow-md">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full bg-[#5BD5EB] shadow-[0_0_8px_rgba(91,213,235,0.95)]"
                />
                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F6E28C]">
                  OPEN TO COLLABORATIONS &amp; INTERNSHIPS
                </span>
              </div>

              <p className="max-w-md font-sans text-sm leading-relaxed text-[#F4EFE6]/90 sm:text-[15px]">
                Always happy to chat about frontend design, Godot game worlds, or new projects. Pick a
                channel below and say hello.
              </p>
            </section>

            {/* Right column — sculpted channel pills */}
            <section className="flex flex-col items-end justify-center gap-4 pr-2 sm:gap-5 sm:pr-6 lg:col-span-7">
              <div className="flex w-full max-w-lg flex-col gap-4">
                <a
                  href={CONNECT_DATA.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group ${CHANNEL_CARD_CLASSES} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6E28C]`}
                >
                  <GitHubIcon />
                  <span className="min-w-0 flex-1">
                    <span className="block font-serif text-xl font-bold leading-tight text-[#F6E28C] sm:text-2xl">
                      GitHub
                    </span>
                    <span className="block truncate font-sans text-xs text-[#F4EFE6]/85 sm:text-sm">
                      github.com/NafeesathNawfa
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-lg text-[#F6E28C] transition-transform group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </a>

                <a
                  href={CONNECT_DATA.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group ${CHANNEL_CARD_CLASSES} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6E28C]`}
                >
                  <LinkedInIcon />
                  <span className="min-w-0 flex-1">
                    <span className="block font-serif text-xl font-bold leading-tight text-[#F6E28C] sm:text-2xl">
                      LinkedIn
                    </span>
                    <span className="block truncate font-sans text-xs text-[#F4EFE6]/85 sm:text-sm">
                      linkedin.com/in/nafeesathnawfalhf
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-lg text-[#F6E28C] transition-transform group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </a>

                <div className={CHANNEL_CARD_CLASSES}>
                  <MailIcon />
                  <a
                    href={`mailto:${CONNECT_DATA.email}`}
                    className="min-w-0 flex-1 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6E28C]"
                  >
                    <span className="block font-serif text-xl font-bold leading-tight text-[#F6E28C] sm:text-2xl">
                      Email
                    </span>
                    <span className="block truncate font-sans text-xs text-[#F4EFE6]/85 sm:text-sm">
                      {CONNECT_DATA.email}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="shrink-0 cursor-pointer rounded-full border border-[#E2BA6F] bg-[#132426] px-4 py-1.5 font-sans text-xs font-semibold tracking-wider text-[#F6E28C] transition hover:bg-[#F6E28C] hover:text-[#132426] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C]"
                  >
                    {copied ? 'Copied ✓' : 'Copy'}
                  </button>
                </div>
              </div>
            </section>
          </motion.main>

          {/* ---------- Bottom realm switchers ---------- */}
          <footer className="relative z-20 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onNavigateRealm?.('about')}
              className="cursor-pointer whitespace-nowrap rounded-full border border-[#E2BA6F] bg-[#0B1A30]/90 px-5 py-2 font-sans text-xs font-medium text-[#F6E28C] shadow-md transition hover:bg-[#132426] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C]"
            >
              ← About Me
            </button>

            <button
              type="button"
              onClick={() => onNavigateRealm?.('projects')}
              className="cursor-pointer whitespace-nowrap rounded-full border border-[#E2BA6F] bg-[#0B1A30]/90 px-5 py-2 font-sans text-xs font-medium text-[#F6E28C] shadow-md transition hover:bg-[#132426] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C]"
            >
              Projects Realm →
            </button>
          </footer>
        </div>
      </div>
    </div>
  )
}
