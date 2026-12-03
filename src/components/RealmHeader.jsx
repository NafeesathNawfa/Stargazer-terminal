const REALM_LINKS = [
  { id: 'about', label: 'About Me' },
  { id: 'projects', label: 'Projects' },
  { id: 'connect', label: 'Connect' },
]

export default function RealmHeader({
  activeRealm,
  title,
  onNavigate,
  onClose,
  closeLabel = 'Back to Sky Map',
}) {
  return (
    <header className="relative z-20 flex flex-col gap-3 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-4">
      <nav
        aria-label="Realm navigation"
        className="flex flex-wrap items-center gap-2 pr-12 font-sans lg:justify-self-start lg:pr-0"
      >
        {REALM_LINKS.map((link) => {
          const isActive = link.id === activeRealm
          return (
            <button
              key={link.id}
              type="button"
              onClick={() => {
                if (!isActive) onNavigate?.(link.id)
              }}
              aria-current={isActive ? 'page' : undefined}
              className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm font-medium tracking-wider transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C] ${
                isActive
                  ? 'border-[#F6E28C] bg-[#132426]/95 text-[#F6E28C] ring-1 ring-[#E2BA6F]/50 shadow-[0_0_14px_rgba(246,226,140,0.22)]'
                  : 'border-[#E2BA6F]/45 bg-[#0B1A30]/75 text-[#E2BA6F]/85 hover:border-[#E2BA6F] hover:bg-[#132426]/80 hover:text-[#F6E28C]'
              }`}
            >
              {link.label}
            </button>
          )
        })}
      </nav>

      {/* Sculpted abyssal spruce & antique gold title plaque with cyan diamonds */}
      <div className="flex items-center justify-center lg:justify-self-center">
        <div className="inline-flex items-center gap-2.5 rounded-full border-2 border-[#E2BA6F] bg-[#132426] px-6 py-2 shadow-lg">
          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#5BD5EB]" />
          <span className="whitespace-nowrap font-serif text-base font-semibold tracking-wide text-[#F6E28C] sm:text-lg">
            {title}
          </span>
          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#5BD5EB]" />
        </div>
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label={closeLabel}
        className="absolute right-0 top-0 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-[#E2BA6F] bg-[#132426] text-[#F6E28C] shadow-md transition hover:bg-[#0B1A30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C] sm:h-10 sm:w-10 lg:static lg:justify-self-end"
      >
        <span aria-hidden="true" className="-mt-0.5 text-2xl leading-none">
          ×
        </span>
      </button>
    </header>
  )
}
