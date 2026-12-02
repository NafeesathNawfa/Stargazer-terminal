export default function RealmHud({ realm, nextRealm, onBack, onNext }) {
  return (
    <div className="absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-4 px-5 pt-5 sm:px-8 sm:pt-7">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E2BA6F]/60 bg-[#0B1A30]/85 px-4 py-2 font-sans text-[10px] uppercase tracking-[0.2em] text-[#E2BA6F] backdrop-blur-md transition-colors hover:bg-[#0B1A30] hover:text-[#F6E28C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C]"
      >
        <span aria-hidden="true">←</span> Sky Map
      </button>

      <div className="text-center">
        <h2 className="font-serif text-3xl leading-tight text-[#F6E28C] sm:text-4xl">
          {realm.name} • {realm.subtitle}
        </h2>
      </div>

      <button
        type="button"
        onClick={onNext}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E2BA6F]/60 bg-[#E2BA6F]/10 px-4 py-2 font-sans text-[10px] uppercase tracking-[0.2em] text-[#F6E28C] backdrop-blur-md transition-colors hover:bg-[#E2BA6F]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6E28C]"
      >
        Next: {nextRealm.name} <span aria-hidden="true">→</span>
      </button>
    </div>
  )
}
