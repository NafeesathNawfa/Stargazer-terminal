import { motion } from 'motion/react'
import { REALMS, WORKSHOPS_DATA } from '../data/portfolioData'
import RealmHud from './RealmHud'

export default function WorkshopsRealm({ realm, onNavigate }) {
  const nextRealm = REALMS[(REALMS.indexOf(realm) + 1) % REALMS.length]

  return (
    <div className="absolute inset-0 overflow-hidden bg-gradient-to-b from-[#0B1A30] via-[#132426] to-[#0B1A30]">
      {/* Celestial watermark geometry. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <svg viewBox="0 0 400 400" className="h-[70vh] w-[70vh] opacity-15">
          <circle cx="200" cy="200" r="150" fill="none" stroke="#F6E28C" strokeWidth="0.6" />
          <circle cx="200" cy="200" r="110" fill="none" stroke="#5BD5EB" strokeWidth="0.6" />
          <circle cx="200" cy="200" r="60" fill="none" stroke="#F6E28C" strokeWidth="0.6" />
          <path
            d="M200 50 L230 200 L200 350 L170 200 Z"
            fill="none"
            stroke="#F6E28C"
            strokeWidth="0.6"
          />
          <circle cx="200" cy="200" r="4" fill="#F6E28C" />
        </svg>
      </div>

      {/* Realm copy. */}
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-4xl flex-col justify-center px-6 py-32 sm:px-10">
        <p className="font-sans text-[10px] uppercase tracking-[0.35em] text-[#5BD5EB]">
          {realm.subtitle}
        </p>

        <p className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-[#F4EFE6]/85">
          {WORKSHOPS_DATA.description}
        </p>

        <div className="mt-10 space-y-4">
          {WORKSHOPS_DATA.workshops.map((workshop, index) => (
            <motion.div
              key={workshop.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: index * 0.12, ease: 'easeOut' }}
              className="rounded-2xl border border-[#E2BA6F]/40 bg-[#0B1A30]/70 p-5 backdrop-blur-md"
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-serif text-xl text-[#F6E28C]">{workshop.title}</h3>
                <span className="shrink-0 rounded-full border border-[#5BD5EB]/50 bg-[#5BD5EB]/10 px-3 py-1 font-sans text-[9px] uppercase tracking-[0.18em] text-[#5BD5EB]">
                  {workshop.kind}
                </span>
              </div>
              <p className="mt-2 font-sans text-sm leading-relaxed text-[#F4EFE6]/80">
                {workshop.summary}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <RealmHud
        realm={realm}
        nextRealm={nextRealm}
        onBack={() => onNavigate('map')}
        onNext={() => onNavigate(nextRealm.id)}
      />
    </div>
  )
}
