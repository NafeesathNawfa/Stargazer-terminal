import { useEffect, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'
import WORLD_PROJECTS, { PROJECT_BY_ISLAND } from '../data/projects'
import ProjectModal from './ProjectModal'
import bgImage from '../assets/bg.png'
import lastIsland from '../assets/islands/last-island.png'
import midgroundIsland from '../assets/islands/midground.png'
import foregroundIsland from '../assets/islands/Foreground.png'
import frontIsland from '../assets/islands/Front island.png'
import cloudSea from '../assets/clouds/clouds-2.png'

const SPRING_CONFIG = { stiffness: 60, damping: 20 }
const CAMERA_TRANSITION = { duration: 0.85, ease: [0.22, 1, 0.36, 1] }
const OVERVIEW_CAMERA = { scale: 1, x: '0%', y: '0%' }

// Screen-space fractions through the island pins: bottom-left overlook →
// center-right waterfall → upper-left ruins → high center-right peak.
const SKY_PATHS = [
  'M 20 79 C 36 71, 55 64, 73 44',
  'M 73 44 C 58 33, 42 32, 25 22',
  'M 25 22 C 39 11, 53 10, 67 12',
]

// Endpoints of each wind-current segment (used to light up the active hop).
const PATH_NODES = [
  [
    [20, 79],
    [73, 44],
  ],
  [
    [73, 44],
    [25, 22],
  ],
  [
    [25, 22],
    [67, 12],
  ],
]

// Tiny 4-point starlight diamonds scattered along and around the S-arc.
const STARLIGHT_MOTES = [
  { x: 18, y: 76, size: 9, color: '#F6E28C', delay: 0 },
  { x: 29, y: 69, size: 6, color: '#5BD5EB', delay: 0.4 },
  { x: 40, y: 62, size: 7, color: '#F6E28C', delay: 0.9 },
  { x: 53, y: 57, size: 5, color: '#5BD5EB', delay: 0.2 },
  { x: 64, y: 50, size: 8, color: '#F6E28C', delay: 1.3 },
  { x: 70, y: 41, size: 6, color: '#F6E28C', delay: 0.6 },
  { x: 59, y: 35, size: 7, color: '#5BD5EB', delay: 1.1 },
  { x: 46, y: 30, size: 5, color: '#F6E28C', delay: 0.3 },
  { x: 34, y: 25, size: 8, color: '#5BD5EB', delay: 1.5 },
  { x: 24, y: 20, size: 6, color: '#F6E28C', delay: 0.8 },
  { x: 30, y: 15, size: 5, color: '#5BD5EB', delay: 1.7 },
  { x: 43, y: 12, size: 7, color: '#F6E28C', delay: 0.5 },
  { x: 56, y: 10, size: 6, color: '#5BD5EB', delay: 1.2 },
]

const MOTE_DIAMOND = 'M 6 0 L 7.2 4.8 L 12 6 L 7.2 7.2 L 6 12 L 4.8 7.2 L 0 6 L 4.8 4.8 Z'

/**
 * One independently placed sky prop. The outer layer owns its position,
 * parallax shift and stacking order; the inner motion layer carries the
 * ambient float/drift so a waypoint pin rides along with its island.
 */
function ParallaxLayer({
  springX,
  springY,
  shift,
  reducedMotion,
  zIndex,
  image,
  layerClass = 'inset-0',
  imageClass = '',
  floatY,
  driftX,
  naturalHeight = false,
  islandProject,
  onSelect,
  isActive,
  children,
}) {
  const [isHovered, setIsHovered] = useState(false)

  const x = useTransform(
    springX,
    [-0.5, 0.5],
    reducedMotion ? [0, 0] : [-shift, shift],
  )
  const y = useTransform(
    springY,
    [-0.5, 0.5],
    reducedMotion ? [0, 0] : [-shift, shift],
  )

  const loop = floatY ?? driftX
  const loopAnimation = reducedMotion
    ? undefined
    : floatY
      ? { y: [floatY[0], floatY[1], floatY[0]] }
      : driftX
        ? { x: [driftX[0], driftX[1], driftX[0]] }
        : undefined

  const isIsland = Boolean(islandProject)
  const highlighted = isIsland && (isHovered || isActive)

  return (
    <motion.div
      className={`pointer-events-none absolute overflow-visible ${layerClass}`}
      style={{ x, y, zIndex }}
    >
      <motion.div
        className="absolute inset-0 overflow-visible"
        animate={loopAnimation}
        transition={
          loopAnimation
            ? {
                duration: loop?.[2] ?? 6,
                repeat: Infinity,
                ease: 'easeInOut',
              }
            : undefined
        }
      >
        <motion.div
          className="absolute inset-0 overflow-visible"
          animate={
            isIsland && !reducedMotion
              ? { scale: highlighted ? 1.03 : 1 }
              : undefined
          }
          transition={{ duration: 0.25, ease: 'easeOut' }}
          style={{ transformOrigin: 'center center' }}
        >
          <img
            src={image}
            alt=""
            draggable={false}
            className={
              naturalHeight
                ? `pointer-events-none absolute inset-x-0 bottom-0 h-auto w-full select-none ${imageClass}`
                : `pointer-events-none absolute inset-0 h-full w-full select-none object-cover ${
                    highlighted
                      ? 'drop-shadow-[0_0_22px_rgba(246,226,140,0.45)]'
                      : ''
                  } ${imageClass}`
            }
          />
        </motion.div>

        {/* The whole island is touchable. Its inset keeps the transparent PNG
            corners from capturing clicks meant for neighbouring islands. */}
        {isIsland && (
          <motion.button
            type="button"
            aria-label={`Fly near ${islandProject.title}`}
            onClick={() => onSelect?.(islandProject)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocus={() => setIsHovered(true)}
            onBlur={() => setIsHovered(false)}
            style={{
              inset: islandProject.hitInset ?? '0%',
              transformOrigin: 'center center',
            }}
            className="pointer-events-auto absolute z-10 cursor-pointer rounded-sm border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C]"
            whileHover={reducedMotion ? undefined : { scale: 1.03 }}
            whileTap={reducedMotion ? undefined : { scale: 0.99 }}
          />
        )}

        {children}
      </motion.div>
    </motion.div>
  )
}

/**
 * Anemo-cyan & starlight-gold wind stream: a blurred magic aura, streaming
 * current ribbons, twinkling diamonds, and a brighter glow on the active hop.
 */
function SkyPaths({ reducedMotion, activeIndex }) {
  const activeSegment =
    activeIndex >= 0 && activeIndex < SKY_PATHS.length ? activeIndex : -1

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{ zIndex: 25 }}
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="wind-stream-gradient" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#5BD5EB" />
            <stop offset="55%" stopColor="#F6E28C" />
            <stop offset="100%" stopColor="#5BD5EB" />
          </linearGradient>
          <filter id="magicalGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>

        {SKY_PATHS.map((d, index) => {
          const isLit = activeSegment === index
          const isVisited = activeSegment > index
          const ribbonOpacity = isLit ? 0.95 : isVisited ? 0.7 : 0.55

          return (
            <g key={d}>
              {/* Layer A — wide, soft magical wind aura */}
              <path
                d={d}
                fill="none"
                stroke="url(#wind-stream-gradient)"
                strokeWidth="14"
                strokeOpacity={isLit ? 0.34 : 0.22}
                filter="url(#magicalGlow)"
                vectorEffect="non-scaling-stroke"
              />

              {/* Layer B — flowing dual-tone wind currents */}
              <motion.path
                d={d}
                fill="none"
                stroke="url(#wind-stream-gradient)"
                strokeWidth={isLit ? 2.2 : 1.5}
                strokeOpacity={ribbonOpacity}
                strokeLinecap="round"
                strokeDasharray="10 8"
                vectorEffect="non-scaling-stroke"
                animate={reducedMotion ? undefined : { strokeDashoffset: [0, -36] }}
                transition={{
                  duration: isLit ? 3.2 : 6,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
              <motion.path
                d={d}
                fill="none"
                stroke="#F6E28C"
                strokeWidth="0.9"
                strokeOpacity={isLit ? 0.9 : 0.5}
                strokeDasharray="2 14"
                vectorEffect="non-scaling-stroke"
                animate={reducedMotion ? undefined : { strokeDashoffset: [0, 32] }}
                transition={{
                  duration: isLit ? 4 : 8,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />

              {/* Brighter glow nodes on the segment being travelled */}
              {isLit &&
                PATH_NODES[index].map(([x, y]) => (
                  <g key={`${x}-${y}`}>
                    <circle
                      cx={x}
                      cy={y}
                      r="2.6"
                      fill="#F6E28C"
                      filter="url(#magicalGlow)"
                    />
                    <motion.circle
                      cx={x}
                      cy={y}
                      r="1"
                      fill="#F6E28C"
                      animate={
                        reducedMotion ? undefined : { r: [1, 1.8, 1], opacity: [0.6, 1, 0.6] }
                      }
                      transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  </g>
                ))}
            </g>
          )
        })}
      </svg>

      {/* Layer C — scattered starlight motes, positioned in screen space so
          their 4-point diamonds never stretch with the SVG viewBox. */}
      <div className="pointer-events-none absolute inset-0">
        {STARLIGHT_MOTES.map((mote, index) => (
          <motion.div
            key={`${mote.x}-${mote.y}`}
            className="absolute"
            style={{
              left: `${mote.x}%`,
              top: `${mote.y}%`,
              translate: '-50% -50%',
            }}
            animate={
              reducedMotion
                ? undefined
                : { opacity: [0.25, 0.95, 0.25], scale: [0.7, 1.2, 0.7] }
            }
            transition={{
              duration: 2.4 + (index % 4) * 0.35,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: mote.delay,
            }}
          >
            <svg
              width={mote.size}
              height={mote.size}
              viewBox="0 0 12 12"
              className="overflow-visible"
            >
              <circle cx="6" cy="6" r="4.4" fill={mote.color} opacity="0.18" />
              <path d={MOTE_DIAMOND} fill={mote.color} />
            </svg>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function WaypointPin({ project, isActive, onSelect }) {
  const reducedMotion = useReducedMotion()
  const [isOpen, setIsOpen] = useState(false)

  if (!project) return null

  const gradientId = `waypoint-glow-${project.id}`

  return (
    <div
      className="pointer-events-none absolute z-20"
      style={{
        top: project.pinPos.top,
        left: project.pinPos.left,
        transform: 'translate(-50%, -100%)',
        transformOrigin: 'bottom center',
      }}
    >
      <button
        type="button"
        aria-haspopup="dialog"
        aria-current={isActive ? 'location' : undefined}
        aria-label={`Open ${project.title} project details`}
        className="group pointer-events-auto relative flex cursor-pointer flex-col items-center border-0 bg-transparent p-0 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6E28C]"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        onFocus={() => setIsOpen(true)}
        onBlur={() => setIsOpen(false)}
        onClick={() => onSelect(project)}
      >
        <AnimatePresence>
          {isOpen && (
            <motion.div
              key="waypoint-pill"
              className={`absolute bottom-full left-1/2 z-20 mb-3 w-max max-w-[250px] rounded-sm border bg-[#0B1A30]/90 px-4 py-2.5 text-center shadow-[0_12px_28px_rgba(0,0,0,0.55)] backdrop-blur-md ${
                isActive ? 'border-[#F6E28C]' : 'border-[#E2BA6F]'
              }`}
              style={{ transformOrigin: 'bottom center' }}
              initial={{ opacity: 0, y: 6, scale: 0.96, x: '-50%' }}
              animate={{ opacity: 1, y: 0, scale: 1, x: '-50%' }}
              exit={{ opacity: 0, y: 6, scale: 0.96, x: '-50%' }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
            >
              <span className="block font-sans text-[9px] uppercase tracking-[0.28em] text-[#5BD5EB]">
                {project.regionName}
              </span>
              <span className="mt-1 block font-serif text-sm leading-snug text-[#F4EFE6]">
                {project.title}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          animate={{ scale: isActive ? 1.12 : 1 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          style={{ transformOrigin: 'bottom center' }}
        >
          <div
            style={{
              transform: `scale(${project.pinScale})`,
              transformOrigin: 'bottom center',
            }}
            className="transition-transform duration-200 group-hover:-translate-y-1 group-focus-visible:-translate-y-1"
          >
            <svg
              viewBox="0 0 48 60"
              aria-hidden="true"
              className={`h-12 w-10 overflow-visible sm:h-14 sm:w-12 ${
                isActive
                  ? 'drop-shadow-[0_0_14px_rgba(91,213,235,0.9)]'
                  : 'drop-shadow-[0_0_8px_rgba(246,226,140,0.45)]'
              }`}
            >
              <defs>
                <radialGradient id={gradientId} cx="50%" cy="35%" r="62%">
                  <stop offset="0%" stopColor="#F6E28C" stopOpacity="0.9" />
                  <stop offset="55%" stopColor="#E2BA6F" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#5BD5EB" stopOpacity="0" />
                </radialGradient>
              </defs>

              <circle
                cx="24"
                cy="24"
                r="23"
                fill={`url(#${gradientId})`}
                opacity={isActive ? 0.85 : 0.5}
              />

              {reducedMotion ? (
                <circle
                  cx="24"
                  cy="24"
                  r={isActive ? 22 : 18}
                  fill="none"
                  stroke="#5BD5EB"
                  strokeWidth="1.2"
                  opacity="0.4"
                />
              ) : (
                <motion.circle
                  cx="24"
                  cy="24"
                  r="15"
                  fill="none"
                  stroke="#5BD5EB"
                  strokeWidth="1.5"
                  animate={
                    isActive
                      ? { r: [20, 30, 20], opacity: [0.75, 0, 0.75] }
                      : { r: [14, 24], opacity: [0.6, 0] }
                  }
                  transition={{
                    duration: isActive ? 2.2 : 2.4,
                    repeat: Infinity,
                    ease: 'easeOut',
                  }}
                />
              )}

              {isActive && (
                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  fill="none"
                  stroke="#F6E28C"
                  strokeWidth="1.5"
                  opacity="0.95"
                />
              )}

              <path
                d="M24 3 L39 23 L24 49 L9 23 Z"
                fill="#0B1A30"
                stroke={isActive ? '#F6E28C' : '#E2BA6F'}
                strokeWidth={isActive ? 2.6 : 2}
              />
              <path
                d="M24 8 L34 23 L24 44 L14 23 Z"
                fill={isActive ? '#F6E28C' : '#E2BA6F'}
                opacity="0.95"
              />
              <path d="M24 13 L30 23 L24 37 L18 23 Z" fill="#F6E28C" />
              <path d="M24 19 L27 23 L24 30 L21 23 Z" fill="#5BD5EB" />

              <ellipse cx="24" cy="54" rx="8" ry="2.4" fill="#5BD5EB" opacity="0.45" />
              <path d="M19 47 L24 57 L29 47 L24 50 Z" fill="#E2BA6F" />
            </svg>
          </div>
        </motion.div>
      </button>
    </div>
  )
}

function SkyCompass({ activeId, onSelect, onNext }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-4 z-[60] flex justify-center px-3 sm:bottom-6">
      <nav
        aria-label="Island navigation"
        className="pointer-events-auto flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full border border-[#E2BA6F]/60 bg-[#0B1A30]/85 px-2 py-1.5 shadow-[0_10px_32px_rgba(0,0,0,0.5)] backdrop-blur-md"
      >
        {WORLD_PROJECTS.map((project, index) => {
          const isActive = project.id === activeId
          return (
            <div key={project.id} className="flex shrink-0 items-center">
              <button
                type="button"
                onClick={() => onSelect(project)}
                aria-label={`Travel to island ${index + 1}: ${project.stopLabel}`}
                aria-current={isActive ? 'step' : undefined}
                className={`flex items-center gap-1.5 rounded-full px-2 py-1 font-sans text-[10px] tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#F6E28C] ${
                  isActive ? 'bg-[#F6E28C]/15' : 'hover:bg-[#E2BA6F]/10'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 shrink-0 rotate-45 rounded-[1px] border transition-colors ${
                    isActive
                      ? 'border-[#F6E28C] bg-[#F6E28C] shadow-[0_0_8px_#5BD5EB]'
                      : 'border-[#E2BA6F] bg-[#0B1A30]'
                  }`}
                />
                <span
                  className={`whitespace-nowrap ${isActive ? 'text-[#F6E28C]' : 'text-[#CCDCF2]/80'}`}
                >
                  <span className="text-[#E2BA6F]">{index + 1}</span>
                  <span className="mx-1 text-[#E2BA6F]/50">•</span>
                  <span className="hidden sm:inline">{project.stopLabel}</span>
                  <span className="sm:hidden">{project.shortLabel}</span>
                </span>
              </button>
              {index < WORLD_PROJECTS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="mx-0.5 h-px w-3 shrink-0 bg-[#E2BA6F]/55 sm:w-5"
                />
              )}
            </div>
          )
        })}

        <button
          type="button"
          onClick={onNext}
          className="ml-1 flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E2BA6F]/60 bg-[#E2BA6F]/10 px-3 py-1.5 font-sans text-[10px] uppercase tracking-[0.16em] text-[#F6E28C] transition-colors hover:bg-[#E2BA6F]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C]"
        >
          Next Island <span aria-hidden="true">→</span>
        </button>
      </nav>
    </div>
  )
}

export default function WorldMap({ onReplayIntro }) {
  const reducedMotion = useReducedMotion()
  const [selectedProject, setSelectedProject] = useState(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, SPRING_CONFIG)
  const springY = useSpring(mouseY, SPRING_CONFIG)

  // Normalise the pointer to -0.5..0.5 around the viewport centre.
  useEffect(() => {
    if (reducedMotion) {
      mouseX.set(0)
      mouseY.set(0)
      return
    }

    const handlePointerMove = (event) => {
      mouseX.set(event.clientX / window.innerWidth - 0.5)
      mouseY.set(event.clientY / window.innerHeight - 0.5)
    }

    const resetPointer = () => {
      mouseX.set(0)
      mouseY.set(0)
    }

    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('blur', resetPointer)
    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('blur', resetPointer)
    }
  }, [mouseX, mouseY, reducedMotion])

  const frontProject = PROJECT_BY_ISLAND['front-island']
  const waterfallProject = PROJECT_BY_ISLAND['waterfall-island']
  const ruinsProject = PROJECT_BY_ISLAND['ruins-island']
  const distantProject = PROJECT_BY_ISLAND['distant-peak']

  const currentIndex = selectedProject
    ? WORLD_PROJECTS.findIndex((project) => project.id === selectedProject.id)
    : -1

  const stepProject = (direction) => {
    setSelectedProject((current) => {
      if (!current) {
        return direction > 0
          ? WORLD_PROJECTS[0]
          : WORLD_PROJECTS[WORLD_PROJECTS.length - 1]
      }

      const index = WORLD_PROJECTS.findIndex(
        (project) => project.id === current.id,
      )
      const nextIndex =
        (index + direction + WORLD_PROJECTS.length) % WORLD_PROJECTS.length
      return WORLD_PROJECTS[nextIndex]
    })
  }

  const cameraFocus = selectedProject?.focusTransform ?? OVERVIEW_CAMERA
  const sharedLayerProps = { springX, springY, reducedMotion, onSelect: setSelectedProject }

  return (
    <div className="relative h-screen w-screen select-none overflow-hidden bg-[#8CCDF2]">
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        {/* Flying to an island zooms the whole sky toward its focusTransform;
            closing the card eases the camera back to the overview. */}
        <motion.div
          className="absolute inset-0"
          animate={{
            scale: cameraFocus.scale,
            x: cameraFocus.x,
            y: cameraFocus.y,
          }}
          transition={reducedMotion ? { duration: 0 } : CAMERA_TRANSITION}
        >
          {/* 1. Full-bleed sky */}
          <ParallaxLayer
            {...sharedLayerProps}
            shift={4}
            zIndex={0}
            image={bgImage}
            imageClass="scale-[1.06]"
          />

          {/* Winding sky-paths sit above the sky but below every island. */}
          <SkyPaths reducedMotion={reducedMotion} activeIndex={currentIndex} />

          {/* 2. Island 4 — farthest horizon peak (z-10) */}
          <ParallaxLayer
            {...sharedLayerProps}
            shift={9}
            zIndex={10}
            image={lastIsland}
            layerClass="top-[7%] right-[20%] w-[24vw] min-w-[220px] max-w-[360px] aspect-[7/4]"
            imageClass="opacity-90"
            floatY={[-4, 4, 7.5]}
            islandProject={distantProject}
            isActive={selectedProject?.id === distantProject?.id}
          >
            <WaypointPin
              project={distantProject}
              isActive={selectedProject?.id === distantProject?.id}
              onSelect={setSelectedProject}
            />
          </ParallaxLayer>

          {/* 3. clouds-2 — soft mid-sky mist behind the ruins and peak (z-20) */}
          <ParallaxLayer
            {...sharedLayerProps}
            shift={22}
            zIndex={20}
            image={cloudSea}
            layerClass="bottom-[6%] inset-x-0 w-full"
            imageClass="object-contain opacity-85"
            driftX={[-14, 14, 22]}
            naturalHeight
          />

          {/* 4. Island 3 — upper-left ruined arch (z-30) */}
          <ParallaxLayer
            {...sharedLayerProps}
            shift={22}
            zIndex={30}
            image={midgroundIsland}
            layerClass="top-[14%] left-[3%] w-[36vw] min-w-[300px] max-w-[520px] aspect-[7/4]"
            floatY={[-7, 7, 5.8]}
            islandProject={ruinsProject}
            isActive={selectedProject?.id === ruinsProject?.id}
          >
            <WaypointPin
              project={ruinsProject}
              isActive={selectedProject?.id === ruinsProject?.id}
              onSelect={setSelectedProject}
            />
          </ParallaxLayer>

          {/* 5. A soft mist fade blends the lower frame into the sky (z-45) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-45 h-20 bg-gradient-to-t from-[#F4FBFE]/75 to-transparent" />

          {/* 6. Island 2 — center-right waterfall hero (z-40), completely
              unobstructed now that the foreground cloud bank is gone */}
          <ParallaxLayer
            {...sharedLayerProps}
            shift={35}
            zIndex={40}
            image={foregroundIsland}
            layerClass="top-[30%] right-[4%] w-[44vw] min-w-[360px] max-w-[640px] aspect-[7/4]"
            floatY={[-9, 9, 4.8]}
            islandProject={waterfallProject}
            isActive={selectedProject?.id === waterfallProject?.id}
          >
            <WaypointPin
              project={waterfallProject}
              isActive={selectedProject?.id === waterfallProject?.id}
              onSelect={setSelectedProject}
            />
          </ParallaxLayer>

          {/* 7. Island 1 — closest, bottom-left overlook (mirrored art only, z-50) */}
          <ParallaxLayer
            {...sharedLayerProps}
            shift={54}
            zIndex={50}
            image={frontIsland}
            layerClass="bottom-0 left-[-2%] w-[44vw] min-w-[340px] max-w-[620px] aspect-[7/4]"
            imageClass="-scale-x-100"
            islandProject={frontProject}
            isActive={selectedProject?.id === frontProject?.id}
          >
            <WaypointPin
              project={frontProject}
              isActive={selectedProject?.id === frontProject?.id}
              onSelect={setSelectedProject}
            />
          </ParallaxLayer>
        </motion.div>
      </motion.div>

      {/* Replay the persona introduction */}
      <button
        type="button"
        onClick={onReplayIntro}
        className="absolute left-5 top-5 z-[60] inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[#E2BA6F]/60 bg-[#0B1A30]/80 px-3 py-1.5 font-sans text-[10px] uppercase tracking-[0.2em] text-[#E2BA6F] backdrop-blur-md transition-colors hover:bg-[#0B1A30] hover:text-[#F6E28C] sm:left-7 sm:top-7"
      >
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
          <path d="M4 10a8 8 0 1 1 2.3 5.7" />
          <path d="M4 4v6h6" />
        </svg>
        Replay Intro
      </button>

      <AnimatePresence>
        {selectedProject && (
          <motion.button
            key="sky-overview"
            type="button"
            onClick={() => setSelectedProject(null)}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="absolute left-5 top-14 z-[60] inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[#5BD5EB]/60 bg-[#0B1A30]/85 px-3 py-1.5 font-sans text-[10px] uppercase tracking-[0.2em] text-[#CCDCF2] backdrop-blur-md transition-colors hover:bg-[#0B1A30] hover:text-[#F6E28C] sm:left-7 sm:top-16"
          >
            <span aria-hidden="true">←</span> Sky Overview
          </motion.button>
        )}
      </AnimatePresence>

      <SkyCompass
        activeId={selectedProject?.id}
        onSelect={setSelectedProject}
        onNext={() => stepProject(1)}
      />

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            key="project-modal"
            project={selectedProject}
            currentIndex={Math.max(currentIndex, 0)}
            totalProjects={WORLD_PROJECTS.length}
            onClose={() => setSelectedProject(null)}
            onPrevious={() => stepProject(-1)}
            onNext={() => stepProject(1)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
