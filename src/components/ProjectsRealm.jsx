import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { PROJECTS, REALMS } from '../data/portfolioData'
import compassWatermark from '../assets/designs/compass.jpeg'
import ProjectDetailModal from './ProjectDetailModal'
import RealmHud from './RealmHud'

const DISPLAY_PROJECTS = PROJECTS.slice(0, 3)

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

function ProjectCapsule({ project, index, selected, onSelect, onInspect }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut', delay: index * 0.08 }}
      className={`relative flex ${selected ? 'z-10 md:scale-105' : 'md:scale-95'}`}
    >
      <button
        type="button"
        onClick={() => (selected ? onInspect(project) : onSelect(index))}
        aria-label={selected ? `Inspect ${project.title}` : `Select ${project.title}`}
        className="group relative flex w-full cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6E28C]"
      >
        <WingedDiamondCrest selected={selected} positionClass="-top-1" />

        {/* Outer triple-layered capsule shell - glow lives here, not on article */}
        <div
          className={`boon-shell relative flex w-full max-w-[300px] mx-auto flex-1 flex-col rounded-full bg-[#0B1A30] p-2.5 transition-all duration-300 ${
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
            className={`flex flex-1 flex-col items-center justify-between gap-4 rounded-b-full bg-[#0B1A30]/90 px-6 pb-6 pt-8 text-center border ${
              selected ? 'border-[#F6E28C]/75' : 'border-[#E2BA6F]/45'
            }`}
          >
            <p className="text-[13px] leading-[18px] text-[#F4EFE6]">
              {project.shortSummary}
            </p>
            <span className="rounded-full border border-[#E2BA6F] bg-[#0B1A30] px-3 py-1 text-[11px] uppercase tracking-widest text-[#F6E28C]">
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

  const nextRealm = REALMS[(REALMS.indexOf(realm) + 1) % REALMS.length]
  const activeProject = DISPLAY_PROJECTS[selectedIndex] ?? DISPLAY_PROJECTS[0]

  const openInspect = (project) => setInspectedProject(project)

  return (
    <div
      className="absolute inset-0 overflow-y-auto overflow-x-hidden bg-[#0B1A30]"
      style={{
        backgroundImage:
          'radial-gradient(circle at 50% 42%, rgba(19, 36, 38, 0.92) 0%, rgba(11, 26, 48, 0.98) 65%, #0B1A30 100%)',
      }}
    >
      {/* Subtle starlight dust */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 12% 18%, rgba(246,226,140,0.35) 0 1px, transparent 1px), radial-gradient(circle at 78% 22%, rgba(91,213,235,0.25) 0 1px, transparent 1px), radial-gradient(circle at 32% 72%, rgba(246,226,140,0.22) 0 1px, transparent 1px), radial-gradient(circle at 86% 68%, rgba(246,226,140,0.28) 0 1px, transparent 1px)',
          backgroundSize: '100% 100%',
        }}
      />

      {/* Centered compass watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex select-none items-center justify-center"
      >
        <img
          src={compassWatermark}
          alt=""
          className="h-auto w-[min(82vw,660px)] object-contain opacity-20 mix-blend-lighten [mask-image:radial-gradient(circle,black_55%,transparent_78%)]"
        />
      </div>

      <RealmHud
        realm={realm}
        nextRealm={nextRealm}
        onBack={() => onNavigate('map')}
        onNext={() => onNavigate(nextRealm.id)}
      />

      <div className="relative z-10 mx-auto flex min-h-full max-w-5xl flex-col px-6 pb-12 pt-28 sm:px-8 sm:pt-32">
        <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-3 lg:gap-10">
          {DISPLAY_PROJECTS.map((project, index) => (
            <ProjectCapsule
              key={project.id}
              project={project}
              index={index}
              selected={selectedIndex === index}
              onSelect={setSelectedIndex}
              onInspect={openInspect}
            />
          ))}
        </div>

        <div className="mt-12 flex justify-center pb-4">
          <button
            type="button"
            onClick={() => activeProject && openInspect(activeProject)}
            className="cursor-pointer rounded-full border-2 border-[#E2BA6F] bg-[#F4EFE6] px-8 py-3 font-serif text-xl font-bold text-[#132426] shadow-xl ring-1 ring-[#F6E28C]/60 transition hover:bg-[#F6E28C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C]"
          >
            ✦ Inspect Selected Project
          </button>
        </div>
      </div>

      <AnimatePresence>
        {inspectedProject && (
          <ProjectDetailModal
            key={inspectedProject.id}
            project={inspectedProject}
            projects={DISPLAY_PROJECTS}
            onSelectProject={setInspectedProject}
            onClose={() => setInspectedProject(null)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
