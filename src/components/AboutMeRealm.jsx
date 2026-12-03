import { useEffect } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ABOUT_DATA } from '../data/portfolioData'
import characterPhoto from '../assets/photo.png'
import leftBgImage from '../assets/bg-1.webp'
import greenSideVector from '../assets/designs/bg-vector.webp'

/* Top HUD realm links. "about" is the active page (no-op).
   The map link lives only in the bottom-left corner, not in this breadcrumb row. */
const REALM_LINKS = [
  { id: 'about', label: 'About Me' },
  { id: 'projects', label: 'Projects' },
  { id: 'connect', label: 'Connect' },
]

/* Floating starlight dust over the nocturnal left plane. */
const STARLIGHT_DUST = [
  { left: '7%', top: '14%', size: 5, color: '#F6E28C', delay: 0 },
  { left: '18%', top: '26%', size: 4, color: '#5BD5EB', delay: 0.5 },
  { left: '30%', top: '10%', size: 5, color: '#F6E28C', delay: 1.1 },
  { left: '44%', top: '22%', size: 4, color: '#F6E28C', delay: 0.3 },
  { left: '12%', top: '42%', size: 6, color: '#5BD5EB', delay: 0.8 },
  { left: '26%', top: '54%', size: 4, color: '#F6E28C', delay: 1.4 },
  { left: '40%', top: '46%', size: 5, color: '#F6E28C', delay: 0.2 },
  { left: '52%', top: '34%', size: 4, color: '#5BD5EB', delay: 1 },
  { left: '9%', top: '68%', size: 5, color: '#F6E28C', delay: 0.6 },
  { left: '33%', top: '72%', size: 4, color: '#5BD5EB', delay: 1.6 },
  { left: '47%', top: '64%', size: 5, color: '#F6E28C', delay: 0.9 },
  { left: '21%', top: '84%', size: 4, color: '#F6E28C', delay: 1.2 },
  { left: '55%', top: '78%', size: 4, color: '#5BD5EB', delay: 0.4 },
  { left: '60%', top: '16%', size: 4, color: '#F6E28C', delay: 1.5 },
]

const TRAITS = [
  '#Cartographer_Mindset',
  '#Godot_Worldbuilder',
  '#Frontend_Architect',
  '#Systems_Thinker',
  '#Visual_Storyteller',
]

/* ------------------------------------------------------------------ */
/* Tool brand logos (authentic inline SVG marks)                       */
/* ------------------------------------------------------------------ */

function ReactLogo() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 shrink-0">
      <g fill="none" stroke="#5BD5EB" strokeWidth="1.5">
        <ellipse cx="12" cy="12" rx="10.5" ry="4" />
        <ellipse cx="12" cy="12" rx="10.5" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10.5" ry="4" transform="rotate(120 12 12)" />
      </g>
      <circle cx="12" cy="12" r="2.1" fill="#5BD5EB" />
    </svg>
  )
}

function GodotLogo() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 shrink-0">
      <path
        d="M12 4.6c-4.4 0-7.9 2.1-8.9 5.6a1.4 1.4 0 0 0 0 .3v3.9c0 2.2 1.8 4 4 4h1.6c.5 0 .9-.4.9-.9v-1.2c0-.5.4-.9.9-.9h2c.5 0 .9.4.9.9v1.2c0 .5.4.9.9.9H16c2.2 0 4-1.8 4-4v-3.9a1.4 1.4 0 0 0 0-.3c-1-3.5-4.5-5.6-8-5.6Z"
        fill="#5BD5EB"
      />
      <path d="M12 1.8v2.4" stroke="#5BD5EB" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="12" cy="1.6" r="1.1" fill="#5BD5EB" />
      <circle cx="8.6" cy="11.2" r="1.7" fill="#0B1A30" />
      <circle cx="15.4" cy="11.2" r="1.7" fill="#0B1A30" />
      <path
        d="M9 14.6c1.8 1.3 4.2 1.3 6 0"
        stroke="#0B1A30"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}

function SqlLogo() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-6 w-6 shrink-0"
      fill="none"
      stroke="#E2BA6F"
      strokeWidth="1.6"
    >
      <ellipse cx="12" cy="5.8" rx="7.8" ry="3" />
      <path d="M4.2 5.8v12.4c0 1.7 3.5 3 7.8 3s7.8-1.3 7.8-3V5.8" />
      <path d="M4.2 12c0 1.7 3.5 3 7.8 3s7.8-1.3 7.8-3" strokeOpacity="0.7" />
    </svg>
  )
}

function FigmaLogo() {
  return (
    <svg viewBox="0 0 38 57" fill="none" aria-hidden="true" className="w-5 h-7 shrink-0">
      <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0Z" fill="#1ABCFE" />
      <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0Z" fill="#0ACF83" />
      <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" fill="#FF7262" />
      <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" fill="#F24E1E" />
      <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" fill="#A259FF" />
    </svg>
  )
}

const PRIMARY_TOOLS = [
  { id: 'react', label: 'React', Logo: ReactLogo },
  { id: 'godot', label: 'Godot', Logo: GodotLogo },
  { id: 'sql', label: 'SQL', Logo: SqlLogo },
  { id: 'figma', label: 'Figma', Logo: FigmaLogo },
]

/* ------------------------------------------------------------------ */
/* Decorative pieces                                                   */
/* ------------------------------------------------------------------ */

function CornerFlourish({ className, rotation }) {
  return (
    <svg
      viewBox="0 0 72 72"
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 h-14 w-14 ${className}`}
      style={{ transform: `rotate(${rotation}deg)` }}
      fill="none"
    >
      <path d="M2 32C2 14 14 2 32 2" stroke="#E2BA6F" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M9 36C11 20 21 11 38 9" stroke="#E2BA6F" strokeOpacity="0.65" strokeWidth="1" />
      <path
        d="M15 21C21 12 32 9 43 13 35 21 24 25 15 21Z"
        fill="#8AA39F"
        fillOpacity="0.6"
        stroke="#E2BA6F"
        strokeWidth="0.8"
      />
      <path
        d="M6 47C10 36 19 29 30 27"
        stroke="#5BD5EB"
        strokeOpacity="0.5"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <circle cx="35" cy="7" r="2" fill="#F6E28C" />
      <circle cx="7" cy="35" r="1.6" fill="#F6E28C" fillOpacity="0.8" />
    </svg>
  )
}

function WaxSeal() {
  return (
    <svg
      viewBox="0 0 44 44"
      aria-hidden="true"
      className="h-10 w-10 drop-shadow-[0_3px_8px_rgba(11,26,48,0.55)]"
    >
      <circle cx="22" cy="22" r="14" fill="#5BD5EB" />
      <circle cx="22" cy="22" r="14" fill="none" stroke="#0B1A30" strokeOpacity="0.35" strokeWidth="1.4" />
      <circle
        cx="22"
        cy="22"
        r="17"
        fill="none"
        stroke="#5BD5EB"
        strokeWidth="3"
        strokeDasharray="2.6 3.6"
        strokeLinecap="round"
      />
      <path
        d="M22 13l1.7 7.3L31 22l-7.3 1.7L22 31l-1.7-7.3L13 22l7.3-1.7Z"
        fill="#0B1A30"
        fillOpacity="0.7"
      />
    </svg>
  )
}

function StarCrystalSigil() {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      className="h-11 w-11 overflow-visible drop-shadow-[0_0_10px_rgba(91,213,235,0.55)]"
    >
      <circle cx="24" cy="24" r="21" fill="#0B1A30" stroke="#E2BA6F" strokeWidth="1.6" />
      <circle
        cx="24"
        cy="24"
        r="16"
        fill="none"
        stroke="#5BD5EB"
        strokeOpacity="0.6"
        strokeWidth="1"
        strokeDasharray="3 4"
      />
      <path d="M24 7l2.9 14.1L41 24l-14.1 2.9L24 41l-2.9-14.1L7 24l14.1-2.9Z" fill="#F6E28C" />
      <path d="M24 15l1.6 7.4L33 24l-7.4 1.6L24 33l-1.6-7.4L15 24l7.4-1.6Z" fill="#5BD5EB" />
    </svg>
  )
}

function CharacterHalo({ reducedMotion }) {
  const spinStyle = { transformOrigin: '180px 180px', transformBox: 'view-box' }

  return (
    <svg
      viewBox="0 0 360 360"
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2"
    >
      <defs>
        <radialGradient id="character-halo-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F6E28C" stopOpacity="0.32" />
          <stop offset="45%" stopColor="#5BD5EB" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#5BD5EB" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="180" cy="180" r="176" fill="url(#character-halo-glow)" />

      <motion.g
        animate={reducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 72, repeat: Infinity, ease: 'linear' }}
        style={spinStyle}
      >
        <circle
          cx="180"
          cy="180"
          r="150"
          fill="none"
          stroke="#5BD5EB"
          strokeOpacity="0.55"
          strokeWidth="1.4"
          strokeDasharray="14 10"
        />
        <circle
          cx="180"
          cy="180"
          r="132"
          fill="none"
          stroke="#F6E28C"
          strokeOpacity="0.35"
          strokeWidth="0.8"
        />
      </motion.g>

      <motion.g
        animate={reducedMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        style={spinStyle}
      >
        <circle
          cx="180"
          cy="180"
          r="112"
          fill="none"
          stroke="#F6E28C"
          strokeOpacity="0.6"
          strokeWidth="1.2"
          strokeDasharray="2 12"
          strokeLinecap="round"
        />
        <path d="M180 54l4 22 22 4-22 4-4 22-4-22-22-4 22-4Z" fill="#F6E28C" fillOpacity="0.9" />
        <path
          d="M180 254l4 22 22 4-22 4-4 22-4-22-22-4 22-4Z"
          fill="#5BD5EB"
          fillOpacity="0.85"
        />
        <rect x="74" y="174" width="12" height="12" transform="rotate(45 80 180)" fill="#F6E28C" />
        <rect x="274" y="174" width="12" height="12" transform="rotate(45 280 180)" fill="#5BD5EB" />
      </motion.g>

      <circle cx="180" cy="180" r="96" fill="none" stroke="#E2BA6F" strokeOpacity="0.4" strokeWidth="0.9" />
    </svg>
  )
}

export default function AboutMeRealm({ onBackToMap, onNavigateRealm }) {
  const reducedMotion = useReducedMotion()

  // Esc returns to the sky map, matching the close button.
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onBackToMap?.()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onBackToMap])

  const handleRealmLink = (id) => {
    if (id === 'about') return
    onNavigateRealm?.(id)
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between bg-[#0B1A30] p-3 select-none sm:p-4 lg:h-screen lg:overflow-hidden lg:p-5">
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
            'linear-gradient(155deg, rgba(11, 26, 48, 0.58) 0%, rgba(19, 36, 38, 0.72) 100%)',
        }}
      />

      {/* ---------- Right plane: diagonal hijab-sage celadon ---------- */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0"
        style={{
          clipPath: 'polygon(64% 0, 100% 0, 100% 100%, 36% 100%)',
          background:
            'radial-gradient(circle at 74% 36%, rgba(246, 226, 140, 0.16) 0%, transparent 52%), linear-gradient(155deg, rgba(138, 163, 159, 0.96) 0%, rgba(78, 139, 124, 0.55) 100%), #8AA39F',
        }}
      >
        <img
          src={greenSideVector}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute bottom-0 right-0 h-auto w-[58%] max-w-[680px] select-none object-contain opacity-45 contrast-125 mix-blend-soft-light sm:opacity-55"
        />
      </div>

      {/* Hairline seam where the two planes meet. */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
      >
        <line x1="64" y1="0" x2="36" y2="100" stroke="#5BD5EB" strokeOpacity="0.3" strokeWidth="0.34" />
        <line x1="64" y1="0" x2="36" y2="100" stroke="#E2BA6F" strokeOpacity="0.65" strokeWidth="0.16" />
      </svg>

      {/* Faint oversized serif watermark. */}
      <svg
        viewBox="0 0 900 160"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[3%] left-0 z-0 w-[min(74%,780px)]"
      >
        <text
          x="4"
          y="130"
          fill="#E2BA6F"
          fillOpacity="0.08"
          fontSize="140"
          fontWeight="700"
          textLength="890"
          lengthAdjust="spacing"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          NAFEESATH
        </text>
      </svg>

      {/* Floating starlight dust. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        {STARLIGHT_DUST.map((dot, index) => (
          <motion.span
            key={`${dot.left}-${dot.top}`}
            className="absolute rounded-full"
            style={{
              left: dot.left,
              top: dot.top,
              width: dot.size,
              height: dot.size,
              backgroundColor: dot.color,
              boxShadow: `0 0 ${dot.size * 2}px ${dot.color}`,
              opacity: 0.6,
            }}
            animate={
              reducedMotion ? undefined : { opacity: [0.25, 0.9, 0.25], scale: [0.7, 1.2, 0.7] }
            }
            transition={{
              duration: 2.6 + (index % 4) * 0.4,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: dot.delay,
            }}
          />
        ))}
      </div>

      {/* Viewport-anchored close — stays in the top-right corner at every size */}
      <button
        type="button"
        onClick={onBackToMap}
        aria-label="Close About Me"
        className="fixed right-4 top-4 z-50 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E2BA6F]/75 bg-[#0B1A30]/85 text-[#F6E28C] shadow-lg backdrop-blur-md transition hover:border-[#F6E28C] hover:bg-[#132B4F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C] sm:right-6 sm:top-6 sm:h-11 sm:w-11"
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        >
          <path d="M6.5 6.5 17.5 17.5M17.5 6.5 6.5 17.5" />
        </svg>
      </button>

      {/* ---------- Ornate double-hairline Genshin frame ---------- */}
      <div className="relative z-10 flex min-h-0 flex-1 flex-col rounded-md border-2 border-[#E2BA6F] p-1.5 shadow-[0_0_45px_rgba(11,26,48,0.7)]">
        <CornerFlourish className="left-0 top-0" rotation={0} />
        <CornerFlourish className="right-0 top-0" rotation={90} />
        <CornerFlourish className="bottom-0 right-0" rotation={180} />
        <CornerFlourish className="bottom-0 left-0" rotation={270} />

        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex h-full min-h-0 flex-col justify-between gap-3 rounded-sm border border-[#E2BA6F]/60 p-3 sm:p-4 lg:gap-4 lg:p-5"
        >
          {/* ---------- Top HUD ---------- */}
          <header className="relative z-20 flex flex-wrap items-center gap-2 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-3">
            <nav
              aria-label="Realm navigation"
              className="order-1 flex w-full flex-wrap items-center gap-1.5 pr-12 lg:w-auto lg:justify-self-start lg:pr-0"
            >
              {REALM_LINKS.map((link) => {
                const isActive = link.id === 'about'
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleRealmLink(link.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`cursor-pointer rounded-full border px-2.5 py-1 font-sans text-[9px] uppercase tracking-[0.18em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C] sm:text-[10px] ${
                      isActive
                        ? 'border-[#F6E28C] bg-[#F6E28C]/15 text-[#F6E28C] shadow-[0_0_12px_rgba(246,226,140,0.35)]'
                        : 'border-[#E2BA6F]/45 bg-[#0B1A30]/75 text-[#E2BA6F] hover:border-[#E2BA6F] hover:text-[#F6E28C]'
                    }`}
                  >
                    {link.label}
                  </button>
                )
              })}
            </nav>

            {/* Sculpted rounded-rectangle title badge — no wing flourishes */}
            <div className="order-2 flex w-full justify-center lg:order-2 lg:w-auto lg:justify-self-center">
              <p className="inline-flex items-center gap-2.5 rounded-xl border-2 border-[#E2BA6F] bg-[#132426]/95 px-5 py-2 font-serif text-base font-semibold tracking-wide text-[#F6E28C] ring-1 ring-[#F6E28C]/30 shadow-[0_8px_24px_rgba(0,0,0,0.45)] sm:text-lg">
                Character Archive • About Me
              </p>
            </div>

            <span aria-hidden="true" className="hidden lg:order-3 lg:block" />
          </header>

          {/* ---------- Three-column stage ---------- */}
          <main className="relative z-10 flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto [scrollbar-width:none] lg:grid lg:grid-cols-12 lg:items-stretch lg:gap-4 lg:overflow-hidden [&::-webkit-scrollbar]:hidden">
            {/* Left column — title & glassmorphic bio */}
            <section className="flex min-w-0 shrink-0 flex-col gap-4 p-3 lg:col-span-5 lg:min-h-0 lg:overflow-y-auto [&::-webkit-scrollbar]:hidden">
              <div>
                <h1 className="flex items-center gap-2.5 font-serif font-bold text-3xl text-[#F6E28C] drop-shadow-[0_2px_10px_rgba(11,26,48,0.85)] sm:text-4xl">
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-6 w-6 shrink-0 text-[#5BD5EB] drop-shadow-[0_0_9px_rgba(91,213,235,0.85)]"
                    fill="currentColor"
                  >
                    <path d="M12 0 14.4 9.6 24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4Z" />
                  </svg>
                  NAFEESATH NAWFA
                </h1>
                <p className="mt-2.5 inline-flex items-center rounded-full border border-[#5BD5EB]/55 bg-[#0B1A30]/75 px-3 py-1 font-sans text-[9px] uppercase tracking-[0.2em] text-[#5BD5EB] backdrop-blur-sm sm:text-[10px] sm:tracking-[0.22em]">
                  Architect of Astral Realms • Engineering Student
                </p>
              </div>

              {/* Enchanted glassmorphic bio card */}
              <article className="relative overflow-hidden rounded-xl border border-[#F6E28C]/45 bg-[#0B1A30]/45 p-5 shadow-[0_18px_45px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(244,239,230,0.18)] backdrop-blur-xl sm:p-6">
                {/* Very faint astrolabe watermark behind the text */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2 right-2 z-0 h-40 w-40 text-[#5BD5EB] opacity-[0.06]"
                >
                  <svg viewBox="0 0 200 200" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <circle cx="100" cy="100" r="94" />
                    <circle cx="100" cy="100" r="68" strokeDasharray="3 6" />
                    <circle cx="100" cy="100" r="40" />
                    <path d="M100 6v188M6 100h188" />
                    <ellipse cx="100" cy="100" rx="94" ry="34" />
                  </svg>
                </div>

                {/* Delicate inner hairline border */}
                <div className="relative rounded-lg border border-[#E2BA6F]/30 p-4 pt-11 sm:p-5 sm:pt-12">
                  <span className="absolute right-2 top-2 h-1.5 w-1.5 rotate-45 bg-[#F6E28C]" />
                  <span className="absolute bottom-2 left-2 h-1.5 w-1.5 rotate-45 bg-[#F6E28C]" />
                  <span className="absolute bottom-2 right-2 h-1.5 w-1.5 rotate-45 bg-[#F6E28C]" />

                  <h2 className="mb-2.5 font-serif text-2xl font-bold text-[#F6E28C] sm:text-3xl">
                    {ABOUT_DATA.greeting}
                  </h2>
                  <p className="font-sans text-sm leading-relaxed text-[#F4EFE6]/95 sm:text-[15px]">
                    {ABOUT_DATA.story[0]}
                  </p>
                </div>

                {/* Luminous cyan-aqua wax-seal pin */}
                <span className="absolute left-3 top-3 z-10">
                  <WaxSeal />
                </span>
              </article>
            </section>

            {/* Center column — hero character over the seam */}
            <section className="relative flex min-w-0 w-full shrink-0 flex-col items-center justify-center lg:col-span-3">
              <div className="relative flex h-full min-h-0 w-full items-center justify-center">
                <CharacterHalo reducedMotion={reducedMotion} />
                <img
                  src={characterPhoto}
                  alt="Nafeesath Nawfa"
                  draggable={false}
                  className="relative z-10 h-auto max-h-[460px] w-64 max-w-full select-none object-contain drop-shadow-2xl sm:w-72 md:w-80"
                />
              </div>
            </section>

            {/* Right column — trait relics & primary tools, vertically centered */}
            <section className="z-20 my-auto flex h-full min-w-0 shrink-0 flex-col items-end justify-center gap-5 p-3 lg:col-span-4 lg:min-h-0 lg:overflow-y-auto [&::-webkit-scrollbar]:hidden">
              {/* Trait relic card */}
              <div className="relative w-full max-w-sm rounded-[26px] border-2 border-[#E2BA6F]/85 bg-[#132426]/95 p-4 shadow-xl backdrop-blur-md">
                <motion.span
                  className="absolute -right-3 -top-3 z-10 block"
                  animate={reducedMotion ? undefined : { y: [0, -5, 0], rotate: [0, 8, 0] }}
                  transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <StarCrystalSigil />
                </motion.span>

                <p className="font-sans text-[9px] font-semibold uppercase tracking-[0.28em] text-[#5BD5EB]">
                  Trait Relics
                </p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {TRAITS.map((trait) => (
                    <li
                      key={trait}
                      className="rounded-full border border-[#5BD5EB]/45 bg-[#5BD5EB]/10 px-2.5 py-1 font-sans text-[10px] font-medium tracking-[0.04em] text-[#5BD5EB]"
                    >
                      {trait}
                    </li>
                  ))}
                </ul>
              </div>

              {/* PRIMARY TOOLS relic card */}
              <div className="w-full max-w-sm self-end rounded-xl border-2 border-[#E2BA6F] bg-[#0B1A30]/85 p-4 shadow-xl backdrop-blur-md sm:p-5">
                <p className="mb-3 flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#F6E28C]">
                  <span aria-hidden="true" className="h-2 w-2 shrink-0 rotate-45 bg-[#5BD5EB]" />
                  Primary Tools
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {PRIMARY_TOOLS.map((tool) => (
                    <span
                      key={tool.id}
                      className="flex items-center gap-3 rounded-lg border border-[#E2BA6F]/70 bg-[#132426]/95 px-4 py-3 shadow-md transition hover:border-[#F6E28C]"
                    >
                      <tool.Logo />
                      <span className="text-sm font-medium text-[#F4EFE6] sm:text-base">
                        {tool.label}
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            </section>
          </main>

          {/* ---------- Bottom realm switchers ---------- */}
          <footer className="relative z-20 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBackToMap}
              className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[#E2BA6F] bg-[#0B1A30]/90 px-5 py-2 font-sans text-xs font-medium text-[#F6E28C] shadow-md transition hover:bg-[#132426] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C]"
            >
              <span aria-hidden="true">←</span> Sky Map
            </button>

            <span aria-hidden="true" className="hidden flex-1 items-center gap-3 sm:flex">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#E2BA6F]/50" />
              <svg viewBox="0 0 16 16" className="h-3 w-3 text-[#E2BA6F]" fill="currentColor">
                <path d="M8 0 9.6 6.4 16 8l-6.4 1.6L8 16 6.4 9.6 0 8l6.4-1.6Z" />
              </svg>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#E2BA6F]/50" />
            </span>

            <button
              type="button"
              onClick={() => onNavigateRealm?.('projects')}
              className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[#E2BA6F] bg-[#0B1A30]/90 px-5 py-2 font-sans text-xs font-medium text-[#F6E28C] shadow-md transition hover:bg-[#132426] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C]"
            >
              Projects Realm <span aria-hidden="true">→</span>
            </button>
          </footer>
        </motion.div>
      </div>
    </div>
  )
}
