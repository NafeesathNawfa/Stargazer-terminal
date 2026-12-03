export default function RealmHud({ realm, nextRealm, onBack, onNext }) {
  return (
    <div className="absolute inset-x-0 top-0 z-20 grid w-full max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-3 mx-auto px-4 sm:px-6 pt-3 pb-1">
      <button
        type="button"
        onClick={onBack}
        aria-label="Back to sky map"
        className="justify-self-start inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[#E2BA6F]/60 bg-[#0B1A30]/85 px-4 py-2 font-sans text-[10px] uppercase tracking-[0.2em] text-[#E2BA6F] backdrop-blur-md transition-colors hover:bg-[#0B1A30] hover:text-[#F6E28C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C]"
      >
        <span aria-hidden="true">←</span>
        <span className="hidden lg:inline">Sky Map</span>
      </button>

      <h2 className="justify-self-center text-center font-serif text-xl leading-tight tracking-wide text-[#F6E28C] whitespace-nowrap sm:text-2xl md:text-3xl">
        {realm.name}
        <span className="hidden md:inline"> • {realm.subtitle}</span>
      </h2>

      <button
        type="button"
        onClick={onNext}
        aria-label={`Next realm: ${nextRealm.name}`}
        className="justify-self-end inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[#E2BA6F]/60 bg-[#E2BA6F]/10 px-4 py-2 font-sans text-[10px] uppercase tracking-[0.2em] text-[#F6E28C] backdrop-blur-md transition-colors hover:bg-[#E2BA6F]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C]"
      >
        <span className="hidden lg:inline">Next: {nextRealm.name}</span>
        <span aria-hidden="true">→</span>
      </button>
    </div>
  )
}
