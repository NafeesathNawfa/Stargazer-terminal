import { CONNECT_DATA, REALMS } from '../data/portfolioData'
import RealmHud from './RealmHud'

export default function ConnectRealm({ realm, onNavigate }) {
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
            stroke="#F6E28C" strokeWidth="0.6"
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
          {CONNECT_DATA.description}
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href={`mailto:${CONNECT_DATA.email}`}
            className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[#F6E28C]/70 bg-[#F6E28C]/10 px-6 py-3 font-sans text-[10px] uppercase tracking-[0.2em] text-[#F6E28C] transition-colors hover:bg-[#F6E28C]/20"
          >
            Send a Dispatch
          </a>
          {CONNECT_DATA.socials.map((social) => (
            <a
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[#E2BA6F]/60 px-6 py-3 font-sans text-[10px] uppercase tracking-[0.2em] text-[#E2BA6F] transition-colors hover:bg-[#E2BA6F]/10"
            >
              {social.label}
            </a>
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
