import { useEffect, useState } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'
import { REALMS } from '../data/portfolioData'
import CloudTransition from './CloudTransition'
import ProjectsRealm from './ProjectsRealm'
import AboutMeRealm from './AboutMeRealm'
import ConnectRealm from './ConnectRealm'
import bgImage from '../assets/bg.png'
import lastIsland from '../assets/islands/last-island.png'
import midgroundIsland from '../assets/islands/midground.png'
import foregroundIsland from '../assets/islands/Foreground.png'
import frontIsland from '../assets/islands/Front island.png'
import cloudSea from '../assets/clouds/clouds-2.png'
import cloudsOne from '../assets/clouds/clouds-1.png'
import locationPin from '../assets/designs/location.svg'

const SPRING_CONFIG = { stiffness: 60, damping: 20 }

/**
 * One independently placed sky prop. The outer layer owns its position,
 * parallax shift and stacking order; the inner motion layer carries the
 * ambient float/drift so a waypoint pin rides along with its island.
 */
function ParallaxLayer({
  realm,
  onSelect,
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

  const isIsland = Boolean(realm)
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

        {isIsland && (
          <motion.button
            type="button"
            aria-label={`Travel to the ${realm.name} realm`}
            onClick={() => onSelect?.(realm.id)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocus={() => setIsHovered(true)}
            onBlur={() => setIsHovered(false)}
            style={{
              inset: realm.hitInset ?? '0%',
              transformOrigin: 'center center',
            }}
            className="pointer-events-auto absolute z-10 cursor-pointer rounded-sm border-0 bg-transparent p-0 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C]"
            whileHover={reducedMotion ? undefined : { scale: 1.03 }}
            whileTap={reducedMotion ? undefined : { scale: 0.99 }}
          />
        )}

        {children}
      </motion.div>
    </motion.div>
  )
}

function WaypointPin({ realm, isActive, onSelect }) {
  const reducedMotion = useReducedMotion()
  const [isOpen, setIsOpen] = useState(false)

  if (!realm) return null

  return (
    <div
      className="pointer-events-none absolute z-20"
      style={{
        top: realm.pinPos.top,
        left: realm.pinPos.left,
        transform: 'translate(-50%, -100%)',
        transformOrigin: 'bottom center',
      }}
    >
      <button
        type="button"
        aria-haspopup="dialog"
        aria-current={isActive ? 'location' : undefined}
        aria-label={`Travel to the ${realm.name} realm`}
        className="group pointer-events-auto relative flex cursor-pointer flex-col items-center border-0 bg-transparent p-0 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6E28C]"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        onFocus={() => setIsOpen(true)}
        onBlur={() => setIsOpen(false)}
        onClick={() => onSelect(realm.id)}
      >
        {isOpen && (
          <motion.div
            className={`absolute bottom-full left-1/2 z-20 mb-3 w-max max-w-[250px] rounded-sm border bg-[#0B1A30]/90 px-4 py-2.5 text-center shadow-[0_12px_28px_rgba(0,0,0,0.55)] backdrop-blur-md ${
              isActive ? 'border-[#F6E28C]' : 'border-[#E2BA6F]'
            }`}
            style={{ transformOrigin: 'bottom center' }}
            initial={{ opacity: 0, y: 6, scale: 0.96, x: '-50%' }}
            animate={{ opacity: 1, y: 0, scale: 1, x: '-50%' }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            <span className="block font-sans text-[9px] uppercase tracking-[0.28em] text-[#5BD5EB]">
              {realm.subtitle}
            </span>
            <span className="mt-1 block font-serif text-sm leading-snug text-[#F4EFE6]">
              {realm.name}
            </span>
          </motion.div>
        )}

        <motion.div
          animate={{ scale: isActive ? 1.12 : 1 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          style={{ transformOrigin: 'bottom center' }}
        >
          <div
            style={{
              transform: `scale(${realm.pinScale})`,
              transformOrigin: 'bottom center',
            }}
            className="relative flex items-center justify-center transition-transform duration-200 group-hover:-translate-y-1 group-focus-visible:-translate-y-1"
          >
            {/* Subtle ambient glow/pulse behind the location pin */}
            {!reducedMotion && (
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 m-auto h-12 w-12 rounded-full border border-[#5BD5EB]/70 bg-[#F6E28C]/20 blur-[1px] sm:h-14 sm:w-14"
                animate={
                  isActive
                    ? { scale: [0.95, 1.45, 0.95], opacity: [0.75, 0.15, 0.75] }
                    : { scale: [0.9, 1.35], opacity: [0.55, 0] }
                }
                transition={{
                  duration: isActive ? 2.2 : 2.4,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
              />
            )}
            <img
              src={locationPin}
              alt=""
              aria-hidden="true"
              draggable={false}
              className={`relative h-11 w-11 select-none object-contain transition-transform duration-300 group-hover:scale-115 sm:h-16 sm:w-16 md:h-[72px] md:w-[72px] ${
                isActive
                  ? 'drop-shadow-[0_0_16px_rgba(91,213,235,0.85)]'
                  : 'drop-shadow-[0_0_14px_rgba(246,226,140,0.65)]'
              }`}
            />
          </div>
        </motion.div>
      </button>
    </div>
  )
}



export default function WorldMap({ onReplayIntro }) {
  const reducedMotion = useReducedMotion()
  const [activeRealm, setActiveRealm] = useState('map')
  const [pendingRealm, setPendingRealm] = useState(null)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [lastArrived, setLastArrived] = useState(REALMS[0].id)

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

  const realmById = (id) => REALMS.find((realm) => realm.id === id)

  const handleNavigate = (realmId) => {
    if (isTransitioning) return
    setPendingRealm(realmId)
    setIsTransitioning(true)
  }

  const handleMidSwap = () => {
    // Swap the scene behind the parting clouds at peak coverage.
    setActiveRealm(pendingRealm)
  }

  const handleTransitionComplete = () => {
    setIsTransitioning(false)
    if (pendingRealm && pendingRealm !== 'map') {
      setLastArrived(pendingRealm)
    }
    setPendingRealm(null)
  }

  const sharedLayerProps = {
    springX,
    springY,
    reducedMotion,
    onSelect: handleNavigate,
  }

  return (
    <div
      className={`relative w-full max-w-full overflow-x-hidden select-none bg-[#8CCDF2] ${
        activeRealm === 'map' ? 'h-[100dvh] overflow-hidden' : 'min-h-[100dvh]'
      }`}
    >
      {activeRealm === 'map' ? (
        <>
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* 1. Full-bleed sky */}
            <ParallaxLayer
              {...sharedLayerProps}
              shift={4}
              zIndex={0}
              image={bgImage}
              imageClass="scale-[1.06]"
            />

            {/* 2. Island 4 — high center-right peak. Decorative scenery only:
                it floats for depth and is not clickable. */}
            <ParallaxLayer
              {...sharedLayerProps}
              shift={9}
              zIndex={10}
              image={lastIsland}
              layerClass="top-[7%] right-[6%] w-[46vw] min-w-[170px] max-w-[360px] aspect-[7/4] pointer-events-none sm:right-[20%] sm:w-[24vw] sm:min-w-[220px]"
              imageClass="opacity-90"
              floatY={[-4, 4, 7.5]}
            />

            {/* 3. clouds-2 — soft mid-sky mist behind the ruins and peak. */}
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

            {/* 3b. clouds-1 — mid-sky depth layer behind foreground/hero islands. */}
            <ParallaxLayer
              {...sharedLayerProps}
              shift={24}
              zIndex={25}
              image={cloudsOne}
              layerClass="bottom-[4%] -left-[3%] w-[106%]"
              imageClass="object-contain opacity-90"
              driftX={[-14, 14, 24]}
              naturalHeight
            />

            {/* 4. Island 3 — upper-left ruined arch (Connect). */}
            <ParallaxLayer
              {...sharedLayerProps}
              shift={22}
              zIndex={30}
              image={midgroundIsland}
              layerClass="top-[15%] left-[2%] w-[64vw] min-w-[230px] max-w-[520px] aspect-[7/4] sm:top-[14%] sm:left-[3%] sm:w-[36vw] sm:min-w-[300px]"
              floatY={[-7, 7, 5.8]}
              realm={realmById('connect')}
              isActive={lastArrived === 'connect'}
            >
              <WaypointPin
                realm={realmById('connect')}
                isActive={lastArrived === 'connect'}
                onSelect={handleNavigate}
              />
            </ParallaxLayer>

            {/* 5. A soft mist fade blends the lower frame into the sky. */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-45 h-20 bg-gradient-to-t from-[#F4FBFE]/75 to-transparent" />

            {/* 6. Island 2 — center-right waterfall hero (Projects). */}
            <ParallaxLayer
              {...sharedLayerProps}
              shift={35}
              zIndex={40}
              image={foregroundIsland}
              layerClass="top-[37%] right-[2%] w-[74vw] min-w-[260px] max-w-[640px] aspect-[7/4] sm:top-[30%] sm:right-[4%] sm:w-[44vw] sm:min-w-[360px]"
              floatY={[-9, 9, 4.8]}
              realm={realmById('projects')}
              isActive={lastArrived === 'projects'}
            >
              <WaypointPin
                realm={realmById('projects')}
                isActive={lastArrived === 'projects'}
                onSelect={handleNavigate}
              />
            </ParallaxLayer>

            {/* 7. Island 1 — closest, bottom-left overlook (About Me). Static, sealed to corner. */}
            <div
              className="pointer-events-none absolute bottom-0 left-0 aspect-[7/4] w-[74vw] min-w-[260px] max-w-[620px] overflow-visible sm:w-[44vw] sm:min-w-[340px]"
              style={{ zIndex: 50 }}
            >
              <img
                src={frontIsland}
                alt=""
                draggable={false}
                className="pointer-events-none absolute inset-0 h-full w-full -scale-x-100 select-none object-cover"
              />
              <button
                type="button"
                aria-label="Travel to the About Me realm"
                onClick={() => handleNavigate('about')}
                style={{ inset: realmById('about')?.hitInset ?? '0%' }}
                className="pointer-events-auto absolute z-10 cursor-pointer rounded-sm border-0 bg-transparent p-0 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C]"
              />
              <WaypointPin
                realm={realmById('about')}
                isActive={lastArrived === 'about'}
                onSelect={handleNavigate}
              />
            </div>
          </motion.div>
        </>
      ) : (
        <>
          {activeRealm === 'about' && (
            <AboutMeRealm
              onBackToMap={() => handleNavigate('map')}
              onNavigateRealm={handleNavigate}
            />
          )}
          {activeRealm === 'projects' && (
            <ProjectsRealm realm={realmById('projects')} onNavigate={handleNavigate} />
          )}
          {activeRealm === 'connect' && (
            <ConnectRealm
              onBackToMap={() => handleNavigate('map')}
              onNavigateRealm={handleNavigate}
            />
          )}
        </>
      )}

      {activeRealm === 'map' && (
        <button
          type="button"
          onClick={onReplayIntro}
          className="absolute left-5 top-5 z-40 inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[#E2BA6F]/60 bg-[#0B1A30]/80 px-3 py-1.5 font-sans text-[10px] uppercase tracking-[0.2em] text-[#E2BA6F] backdrop-blur-md transition-colors hover:bg-[#0B1A30] hover:text-[#F6E28C] sm:left-7 sm:top-7"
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
      )}

      {isTransitioning && (
        <CloudTransition
          isActive
          onMidSwap={handleMidSwap}
          onComplete={handleTransitionComplete}
        />
      )}
    </div>
  )
}
