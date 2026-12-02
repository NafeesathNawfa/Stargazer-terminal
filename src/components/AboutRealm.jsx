import { motion } from 'motion/react'
import { ABOUT_DATA, REALMS } from '../data/portfolioData'
import RealmHud from './RealmHud'

export default function AboutRealm({ realm, onNavigate }) {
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

        <p className="mt-6 font-serif text-2xl text-[#F4EFE6]">{ABOUT_DATA.greeting}</p>

        {ABOUT_DATA.story.map((paragraph, index) => (
          <motion.p
            key={paragraph}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 + index * 0.12, ease: 'easeOut' }}
            className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-[#F4EFE6]/85"
          >
            {paragraph}
          </motion.p>
        ))}

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {ABOUT_DATA.pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.35 + index * 0.12, ease: 'easeOut' }}
              className="rounded-2xl border border-[#E2BA6F]/40 bg-[#0B1A30]/70 p-5 backdrop-blur-md"
            >
              <h3 className="font-serif text-xl text-[#F6E28C]">{pillar.title}</h3>
              <p className="mt-2 font-sans text-xs leading-relaxed text-[#F4EFE6]/80">
                {pillar.text}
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
